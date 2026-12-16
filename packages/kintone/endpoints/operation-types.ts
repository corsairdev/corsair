// Generated from Kintone's OpenAPI spec (https://raw.githubusercontent.com/kintone/openapi-spec/main/openapi.json,
// fetched 2026-12-08); kintone-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type KintoneJsonValue =
	| null
	| boolean
	| number
	| string
	| KintoneJsonValue[]
	| { [key: string]: KintoneJsonValue | undefined };

export const KINTONE_OPERATION_IDS = [
	'appPreview.addFields',
	'appPreview.addPlugins',
	'appPreview.create',
	'appPreview.deleteFields',
	'appPreview.deploy',
	'appPreview.getAcl',
	'appPreview.getActions',
	'appPreview.getAdminNotes',
	'appPreview.getCustomize',
	'appPreview.getDeployStatus',
	'appPreview.getFieldAcl',
	'appPreview.getFields',
	'appPreview.getForm',
	'appPreview.getGeneralNotifications',
	'appPreview.getLayout',
	'appPreview.getPlugins',
	'appPreview.getProcess',
	'appPreview.getRecordAcl',
	'appPreview.getRecordNotifications',
	'appPreview.getReminderNotifications',
	'appPreview.getReports',
	'appPreview.getSettings',
	'appPreview.getViews',
	'appPreview.updateAcl',
	'appPreview.updateActions',
	'appPreview.updateAdminNotes',
	'appPreview.updateCustomize',
	'appPreview.updateFieldAcl',
	'appPreview.updateFields',
	'appPreview.updateGeneralNotifications',
	'appPreview.updateLayout',
	'appPreview.updateProcess',
	'appPreview.updateRecordAcl',
	'appPreview.updateRecordNotifications',
	'appPreview.updateReminderNotifications',
	'appPreview.updateReports',
	'appPreview.updateSettings',
	'appPreview.updateViews',
	'apps.get',
	'apps.getAcl',
	'apps.getActions',
	'apps.getAdminNotes',
	'apps.getCustomize',
	'apps.getFieldAcl',
	'apps.getFields',
	'apps.getForm',
	'apps.getGeneralNotifications',
	'apps.getLayout',
	'apps.getPlugins',
	'apps.getProcess',
	'apps.getRecordAcl',
	'apps.getRecordNotifications',
	'apps.getReminderNotifications',
	'apps.getReports',
	'apps.getSettings',
	'apps.getStatistics',
	'apps.getViews',
	'apps.list',
	'apps.move',
	'apps.updateAcl',
	'apps.updateFieldAcl',
	'apps.updateRecordAcl',
	'bulk.run',
	'comments.create',
	'comments.delete',
	'comments.list',
	'cursors.create',
	'cursors.delete',
	'cursors.getRecords',
	'files.download',
	'files.upload',
	'guests.add',
	'guests.deleteMany',
	'plugins.install',
	'plugins.list',
	'plugins.listApps',
	'plugins.listRequired',
	'plugins.uninstall',
	'plugins.update',
	'records.create',
	'records.createMany',
	'records.deleteMany',
	'records.evaluateAcl',
	'records.get',
	'records.list',
	'records.update',
	'records.updateAssignees',
	'records.updateMany',
	'records.updateStatus',
	'records.updateStatuses',
	'search.run',
	'spaces.createFromTemplate',
	'spaces.delete',
	'spaces.get',
	'spaces.getStatistics',
	'spaces.listMembers',
	'spaces.update',
	'spaces.updateBody',
	'spaces.updateMembers',
	'threads.addComment',
	'threads.create',
	'threads.update',
] as const;

export type KintoneOperationId = (typeof KINTONE_OPERATION_IDS)[number];

export type KintoneAppAclPutRightInput = {
	/** The file import permission of the entity. The record add permissions must also be enabled to set this value as `true`. - `true`: Files will be importable - `false`: Files will not be importable If ignored, this value is false. */
	recordImportable?: boolean;
	/** The App management permission of the entity. - The App's settings will be accessible. - The App's settings will not be accessible. If ignored, this value is false. */
	appEditable?: boolean;
	/** The file export permission of the entity. - `true`: Files will be exportable - `false`: Files will not be exportable If ignored, this value is false. */
	recordExportable?: boolean;
	/** The record add permission of the entity - `true`: Records can be added. - `false`: Records cannot be added. If ignored, this value is false. */
	recordAddable?: boolean;
	/** The record view permission of the entity. - `true`: Records will be viewable. - `false`: Records will not be viewable. If ignored, this value is false. */
	recordViewable?: boolean;
	/** The record edit permission of the entity. The record view permissions must also be enabled to set this value as `true`. - `true`: Records will be editable. - `false`: Records will not be editable. If ignored, this value is false. */
	recordEditable?: boolean;
	/** The record delete permission of the entity. The record view permissions must also be enabled to set this value as `true`. - `true`: Records will be deletable. - `false`: Records will not be deletable. If ignored, this value is false. */
	recordDeletable?: boolean;
	/** The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter. - `true`: Permissions will be inherited. - `false`: Permissions will not be inherited. If ignored, this value… */
	includeSubs?: boolean;
	/** An object containing data of the entity the permission is granted to. */
	entity: {
		/** The code of the entity the permission is granted to. To specify guest space users, add the string "guest/" before the guest's log in name. If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete. If "CREATOR" is specified for the… */
		code?: string;
		/** The type of the entity the permission will be granted to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **CREATOR**: The creator of the App */
		type: 'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR';
	};
};

export type KintoneBulkRequestPostRecordAssigneesPutFormInput = {
	app: number;
	assignees: Array<string>;
	id: number;
	revision?: number;
};

export type KintoneBulkRequestPostRecordFormInput = {
	updateKey?: KintoneBulkRequestPostUpdateKeyInput;
	record?: Record<string, KintoneRecordWritableObjectInput>;
	id?: number;
	revision?: number;
};

export type KintoneBulkRequestPostRecordPostFormInput = {
	app: number;
	record: Record<string, KintoneRecordWritableObjectInput>;
};

export type KintoneBulkRequestPostRecordPutFormInput = {
	app: number;
	updateKey?: KintoneBulkRequestPostUpdateKeyInput;
	record?: Record<string, KintoneRecordWritableObjectInput>;
	id?: number;
	revision?: number;
};

export type KintoneBulkRequestPostRecordStatusPutFormInput = {
	app: number;
	action: string;
	id: number;
	assignee?: string;
	revision?: number;
};

export type KintoneBulkRequestPostRecordsDeleteFormInput = {
	app: number;
	ids: Array<number>;
	revisions?: Array<number>;
};

export type KintoneBulkRequestPostRecordsPostFormInput = {
	app: number;
	records: Array<Record<string, KintoneRecordWritableObjectInput>>;
};

export type KintoneBulkRequestPostRecordsPutFormInput = {
	app: number;
	records: Array<KintoneBulkRequestPostRecordFormInput>;
	upsert?: boolean;
};

export type KintoneBulkRequestPostRecordsStatusPutFormInput = {
	app: number;
	records: Array<KintoneBulkRequestPostRecordsStatusPutFormRecordInput>;
};

export type KintoneBulkRequestPostRecordsStatusPutFormRecordInput = {
	action: string;
	id: number;
	assignee?: string;
	revision?: number;
};

export type KintoneBulkRequestPostRequestFormInput = {
	/** The API method for the request. */
	method: string;
	/** The parameters to be passed onto the API of the request. Contents and formats will change depending on the API. */
	payload:
		| KintoneBulkRequestPostRecordPostFormInput
		| KintoneBulkRequestPostRecordPutFormInput
		| KintoneBulkRequestPostRecordStatusPutFormInput
		| KintoneBulkRequestPostRecordAssigneesPutFormInput
		| KintoneBulkRequestPostRecordsDeleteFormInput
		| KintoneBulkRequestPostRecordsPostFormInput
		| KintoneBulkRequestPostRecordsPutFormInput
		| KintoneBulkRequestPostRecordsStatusPutFormInput;
	/** The path of the API for the request. */
	api: string;
};

export type KintoneBulkRequestPostUpdateKeyInput = {
	field: string;
	value: string;
};

export type KintoneFieldAclPutFieldRightEntityInput = {
	/** The permission to grant to the entity. - `READ`: Permissions to view only. - `WRITE`: Permissions to view and edit. - `NONE`: No permissions to view and edit */
	accessibility: 'WRITE' | 'READ' | 'NONE';
	/** The permission inheritance settings of the department the permissions are granted to. - `true`: Permissions are inherited. - `false`: Permissions are not inherited. If ignored, this value is false. */
	includeSubs?: boolean;
	/** An object containing data of the entity the permission is granted to. */
	entity: {
		/** The code of the entity the permission is granted to. If the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete. To specify guest space users, add the string `guest/` before the guest's log in name. */
		code?: string;
		/** The type of the entity the permission is granted to. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department - `FIELD_ENTITY`: User field */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintoneFieldAclPutRightInput = {
	/** The field code of the field to set permissions around. */
	code: string;
	/** An array listing the entities the permissions are granted to. List in order of priority. The `Everyone` group will be treated with the lowest priority, wherever it is placed in the list. */
	entities: Array<KintoneFieldAclPutFieldRightEntityInput>;
};

export type KintoneGroupEntitySimpleValueInput = {
	code: string;
	name?: string;
};

export type KintoneGuestsPostGuestUserFormInput = {
	/** The Department name to display on the Guest User's profile. The maximum limit is 100 characters. */
	division?: string;
	/** The Skype Name of the Guest user. The maximum limit is 256 characters. */
	callto?: string;
	/** The profile image of the Guest user. Specify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article. If ignored, a default image will… */
	image?: string;
	/** The log in password of the Guest user. */
	password: string;
	/** The email address (log in name) of the Guest user. */
	code: string;
	/** The Phone number to display on the Guest User's profile. The maximum limit is 100 characters. */
	phone?: string;
	/** The timezone of the Guest user. */
	timezone: string;
	/** The display name of the user. Must be between 1 - 128 characters. */
	name: string;
	/** The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters. */
	surNameReading?: string;
	/** The Company name to display on the Guest User's profile. The maximum limit is 100 characters. */
	company?: string;
	locale?: string;
	/** The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters. */
	givenNameReading?: string;
};

export type KintoneOrganizationEntitySimpleValueInput = {
	code: string;
	name?: string;
};

export type KintonePreviewAppAclPutRightInput = {
	/** The file import permission of the entity. The record add permissions must also be enabled to set this value as `true`. - `true`: Files will be importable - `false`: Files will not be importable If ignored, this value is false. */
	recordImportable?: boolean;
	/** The App management permission of the entity. - The App's settings will be accessible. - The App's settings will not be accessible. If ignored, this value is false. */
	appEditable?: boolean;
	/** The file export permission of the entity. - `true`: Files will be exportable - `false`: Files will not be exportable If ignored, this value is false. */
	recordExportable?: boolean;
	/** The record add permission of the entity - `true`: Records can be added. - `false`: Records cannot be added. If ignored, this value is false. */
	recordAddable?: boolean;
	/** The record view permission of the entity. - `true`: Records will be viewable. - `false`: Records will not be viewable. If ignored, this value is false. */
	recordViewable?: boolean;
	/** The record edit permission of the entity. The record view permissions must also be enabled to set this value as `true`. - `true`: Records will be editable. - `false`: Records will not be editable. If ignored, this value is false. */
	recordEditable?: boolean;
	/** The record delete permission of the entity. The record view permissions must also be enabled to set this value as `true`. - `true`: Records will be deletable. - `false`: Records will not be deletable. If ignored, this value is false. */
	recordDeletable?: boolean;
	/** The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter. - `true`: Permissions will be inherited. - `false`: Permissions will not be inherited. If ignored, this value… */
	includeSubs?: boolean;
	/** An object containing data of the entity the permission is granted to. */
	entity: {
		/** The code of the entity the permission is granted to. To specify guest space users, add the string "guest/" before the guest's log in name. If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete. If "CREATOR" is specified for the… */
		code?: string;
		/** The type of the entity the permission will be granted to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **CREATOR**: The creator of the App */
		type: 'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR';
	};
};

/** An object listing `Action` information of 1 `Action`. If _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object. If _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the… */
export type KintonePreviewAppActionsPutActionInput = {
	/** An array of objects containing the **Field Mappings** options. If the array is empty, the `Action` will not have **Field Mappings** options set. Required when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`. */
	mappings?: Array<
		| KintonePreviewAppActionsPutFieldMappingInput
		| KintonePreviewAppActionsPutUrlMappingInput
	>;
	/** An array of objects containing the entities the `Action` is granted to. This reflects the **Available To** options. If the array is empty, the `Action` will not be available to any users/departments/groups. Required when creating a new `Action`. */
	entities?: Array<KintonePreviewAppActionsPutEntityInput>;
	/** The name of the `Action`. 1 to 32 characters can be specified. When creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`. Required when updating an existing `Action`, or creating a new `Action`. */
	name?: string;
	/** The order of the `Actions`. The `Action` is sorted in ascending order, starting from 0. The request will fail if there are duplicate values. Required when updating an existing `Action`, or creating a new `Action`. */
	index: number;
	/** The query string that App Action can be used. If ignored, the condition will not be changed. If an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`. For more information on query string, refer to the [Query… */
	filterCond?: string;
	/** An object containing the Target option that specifies the destination App where data is to be copied. Required when creating a new `Action`. */
	destApp?: {
		/** The App ID of the copy destination App. Required if the `actions.{actionname}.destApp.code` is not specified. */
		app?: number;
		/** The App Code of the copy destination App. Required if the `actions.{actionname}.destApp.app` is not specified. If both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence. */
		code?: string;
	};
};

export type KintonePreviewAppActionsPutEntityInput = {
	/** The code of the entity the `Action` is granted to. For guest users, add `guest/` before the login name. Required when specifying the `actions.{actionname}.entities` parameter. */
	code: string;
	/** The type of the entity the `Action` is granted to. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department For Apps in a guest space, specifying a Department will result in an error. Required when specifying the `actions.{actionname}.entities` parameter. */
	type: 'USER' | 'GROUP' | 'ORGANIZATION';
};

export type KintonePreviewAppActionsPutFieldMappingInput = {
	/** The field code of the field specified in the **Field Mappings** options as the destination. Required when specifying the `actions.{actionname}.mappings` parameter. */
	destField: string;
	/** The type of source data that is to be copied. - `FIELD`: Data stored in the source App's field - `RECORD_URL`: The Record's permalink Required when specifying the `actions.{actionname}.mappings` parameter. */
	srcType: 'FIELD';
	/** The field code of the field specified in the **Field Mappings** options as the source. Required when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`. */
	srcField: string;
};

export type KintonePreviewAppActionsPutUrlMappingInput = {
	/** The field code of the field specified in the **Field Mappings** options as the destination. Required when specifying the `actions.{actionname}.mappings` parameter. */
	destField: string;
	/** The type of source data that is to be copied. - `FIELD`: Data stored in the source App's field - `RECORD_URL`: The Record's permalink Required when specifying the `actions.{actionname}.mappings` parameter. */
	srcType: 'RECORD_URL';
};

export type KintonePreviewAppCustomizePutFileContentFormInput = {
	/** An Object containing data of CSS file uploads. Specify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified. */
	file: {
		size?: string;
		name?: string;
		/** The fileKey of the CSS file. To attach a file, specify the fileKey that is responded when using the following API: [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) To keep the current CSS files that are attached to the App, specify the fileKeys that are responded… */
		fileKey: string;
		contentType?: string;
	};
	/** The endpoint type of the CSS file: - `URL`: the CSS file is specified with a URL. - `FILE`: the CSS file is uploaded to the App. */
	type: 'URL' | 'FILE';
};

export type KintonePreviewAppCustomizePutUrlContentFormInput = {
	/** The endpoint type of the CSS file: - `URL`: the CSS file is specified with a URL. - `FILE`: the CSS file is uploaded to the App. */
	type: 'URL' | 'FILE';
	/** The URL of the CSS file. Specify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified. */
	url: string;
};

export type KintonePreviewAppDeployPostAppFormInput = {
	/** The App ID. */
	app: number;
	/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or -1 is specified. */
	revision?: number;
};

export type KintonePreviewAppFormFieldsPostCalcFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The Currency settings of the field. */
	unit?: string;
	/** The formula expression used in the field. Required in the Calculated field. */
	expression?: string;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The display format for fields with calculations: - `NUMBER`: Number (e.g.: 1000) - `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000) - `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM) - `DATE`: Date (e.g.: Aug 06, 2012) - `TIME`: Time (e.g.: 2:03 PM) - `HOUR_MINUTE`: Hours &… */
	format?:
		| 'NUMBER'
		| 'NUMBER_DIGIT'
		| 'DATETIME'
		| 'DATE'
		| 'TIME'
		| 'HOUR_MINUTE'
		| 'DAY_HOUR_MINUTE';
	/** The display position of the Currency. - `BEFORE`: The currency will be displayed before the field value. - `AFTER`: The currency will be displayed after the field value. If ignored, `BEFORE` will be set. */
	unitPosition?: 'BEFORE' | 'AFTER';
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The number of decimal places to display for the field. */
	displayScale?: number;
	/** The **Hide formula** settings for the field. - `true`: The formula will be hidden. - `false`: The formula will be displayed. If ignored, `false` will be set. */
	hideExpression?: boolean;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostCategoryFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPostDateFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. If ignored, `false` will be set. */
	unique?: boolean;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. If ignored, `false` will be set. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostDatetimeFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. If ignored, `false` will be set. */
	unique?: boolean;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. If ignored, `false` will be set. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostDecimalFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The maximum number of characters for the field. */
	maxValue?: number;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The display position of the Currency. - `BEFORE`: The currency will be displayed before the field value. - `AFTER`: The currency will be displayed after the field value. If ignored, `BEFORE` will be set. */
	unitPosition?: 'BEFORE' | 'AFTER';
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
	/** The minimum number of characters for the field. */
	minValue?: number;
	/** The Currency settings of the field. */
	unit?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. If ignored, `false` will be set. */
	unique?: boolean;
	/** The number of decimal places to display for the field. */
	displayScale?: number;
	/** The **Use thousands separators** option. - `true`: Thousands separators will be displayed for the number. - `false`: Thousands separators will not be displayed for the number. If ignored, `false` will be set. */
	digit?: boolean;
};

export type KintonePreviewAppFormFieldsPostEditorFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostEntityFormInput = {
	/** The code for the default value of User selection, Group selection, or Department selection field. Required if setting the `defaultValue` parameter. - For User selection field, one of the following values can be specified: - User code (log-in name) - Group code - Department code - Function name… */
	code: string;
	/** The type of the default value of the User selection, Group selection, or Department selection field. Required if setting the `defaultValue` parameter. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department - `FUNCTION`: Function */
	type: 'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION';
};

export type KintonePreviewAppFormFieldsPostFieldMappingFormInput = {
	/** The field code of the field set for the mapping source. Required if setting the `lookup.fieldMappings[]` parameter. */
	relatedField?: string;
	/** The field code of the field set for the mapping endpoint. Required if setting the `lookup.fieldMappings[]` parameter. */
	field?: string;
};

export type KintonePreviewAppFormFieldsPostFileFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The size of the image thumbnail in pixels. Specify one of the following: - `50` - `150` - `250` - `500` */
	thumbnailSize?: number;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostGroupFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Show fields in this group** option. - `true`: The Group field will be displayed open by default. - `false`: The Group field will be displayed closed by default. If ignored, `false` will be set. */
	openGroup?: boolean;
};

export type KintonePreviewAppFormFieldsPostGroupSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** An array listing the preset users for the User selection, Group selection, and Department selection field. */
	entities?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostLinkFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The Link type settings for the field. Required in the Link field. - `WEB`: URL - `CALL`: Telephone number - `MAIL`: E-mail address */
	protocol?: 'WEB' | 'CALL' | 'MAIL';
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The minimum number of digits for the field. */
	minLength?: number;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. If ignored, `false` will be set. */
	unique?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The maximum number of digits for the field. */
	maxLength?: number;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostLookupFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** An object containing the settings of the **Lookup** field. Required if adding a Lookup field. */
	lookup?: {
		/** A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting. */
		lookupPickerFields?: Array<string>;
		/** The field code of the **Lookup** field. Required if setting the `lookup` parameter. */
		relatedKeyField?: string;
		/** An object containing the settings of the related App of the **Lookup** field. Required if setting the `lookup` parameter. */
		relatedApp?: {
			/** The App ID of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority. */
			app?: number;
			/** The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority. */
			code?: string;
		};
		/** A list of data set for the **Field Mappings** setting. */
		fieldMappings?: Array<KintonePreviewAppFormFieldsPostFieldMappingFormInput>;
		/** The default sort order for the **Filter** setting. Specify in query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
		sort?: string;
		/** The default filter query for the **Filter** setting. Specify in query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available… */
		filterCond?: string;
	};
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostModifiedAtFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPostModifierFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPostMultipleCheckFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: Array<string>;
	/** An object including data of the field's options. Required for fields that allow selections, such as Radio button. */
	options?: Record<string, KintonePreviewAppFormFieldsPostOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The layout of the options. - `HORIZONTAL`: The options will be listed horizontally. - `VERTICAL`: The options will be listed vertically. If ignored, `HORIZONTAL` will be set. */
	align?: 'HORIZONTAL' | 'VERTICAL';
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostMultipleLineTextFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostMultipleSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: Array<string>;
	/** An object including data of the field's options. Required for fields that allow selections, such as Radio button. */
	options?: Record<string, KintonePreviewAppFormFieldsPostOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

/** An object with data of the settings of the options. Specify the current option names for this parameter. Options that are not specified will be deleted. Required if setting the `properties.{fieldcode}.options` parameter. If a new option is specified for this parameter, it will be treated as a… */
export type KintonePreviewAppFormFieldsPostOptionFormInput = {
	/** The display order (ascending) of the option, when listed with the other options. Required if setting the `properties.{fieldcode}.options` parameter. */
	index: number;
	/** The display name of the option. Specify the same value as `{optionname}`. Required if setting the `properties.{fieldcode}.options` parameter. */
	label?: string;
};

export type KintonePreviewAppFormFieldsPostOrganizationSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** An array listing the preset users for the User selection, Group selection, and Department selection field. */
	entities?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostRecordIdFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPostReferenceTableFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** An object containing the settings of the Related Records field. Required when adding a Related Records field. */
	referenceTable?: {
		/** An object containing data of the **Fetch Criteria** setting. Required if setting the `referenceTable` parameter. */
		condition?: {
			/** The field code of the field selected for **Field in datasource app**. Required if setting the `referenceTable` parameter. */
			relatedField?: string;
			/** The field code of the field selected for **Field in this app**. Required if setting the `referenceTable` parameter. */
			field?: string;
		};
		/** The **Max Records to Display at a Time** setting. Specify one of the following: - `1` - `3` - `5` - `10` - `20` - `30` - `40` - `50` If ignored, `5` will be set. */
		size?: number;
		/** An object containing data of the **Datasource App** setting. If this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings. Required if setting the `referenceTable` parameter. */
		relatedApp?: {
			/** The App ID of the **Datasource App**. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required. If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority. */
			app?: number;
			/** The App Code of the **Datasource App**. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required. If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority. */
			code?: string;
		};
		/** The **Display Order** setting, in a query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
		sort?: string;
		/** The **Filter** setting, in a query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
		filterCond?: string;
		/** A list of field codes of fields specified in the **Datasource App Fields to Display** setting. Required if setting the `referenceTable` parameter. */
		displayFields?: Array<string>;
	};
};

export type KintonePreviewAppFormFieldsPostSingleCheckFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** An object including data of the field's options. Required for fields that allow selections, such as Radio button. */
	options?: Record<string, KintonePreviewAppFormFieldsPostOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The layout of the options. - `HORIZONTAL`: The options will be listed horizontally. - `VERTICAL`: The options will be listed vertically. If ignored, `HORIZONTAL` will be set. */
	align?: 'HORIZONTAL' | 'VERTICAL';
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostSingleLineTextFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The formula expression used in the field. Required in the Calculated field. */
	expression?: string;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The minimum number of digits for the field. */
	minLength?: number;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. If ignored, `false` will be set. */
	unique?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The maximum number of digits for the field. */
	maxLength?: number;
	/** The **Hide formula** settings for the field. - `true`: The formula will be hidden. - `false`: The formula will be displayed. If ignored, `false` will be set. */
	hideExpression?: boolean;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostSingleSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** An object including data of the field's options. Required for fields that allow selections, such as Radio button. */
	options?: Record<string, KintonePreviewAppFormFieldsPostOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostStatusAssigneeFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPostStatusFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPostTableFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The field name. */
	label?: string;
	/** An object containing data of fields in a table. The parameters of this object are the same as the `properties` parameter. Required when adding a table. */
	fields?: Record<
		string,
		| KintonePreviewAppFormFieldsPostCalcFieldFormInput
		| KintonePreviewAppFormFieldsPostCategoryFieldFormInput
		| KintonePreviewAppFormFieldsPostDateFieldFormInput
		| KintonePreviewAppFormFieldsPostDatetimeFieldFormInput
		| KintonePreviewAppFormFieldsPostDecimalFieldFormInput
		| KintonePreviewAppFormFieldsPostEditorFieldFormInput
		| KintonePreviewAppFormFieldsPostFileFieldFormInput
		| KintonePreviewAppFormFieldsPostGroupFieldFormInput
		| KintonePreviewAppFormFieldsPostGroupSelectFieldFormInput
		| KintonePreviewAppFormFieldsPostLinkFieldFormInput
		| KintonePreviewAppFormFieldsPostLookupFieldFormInput
		| KintonePreviewAppFormFieldsPostModifiedAtFieldFormInput
		| KintonePreviewAppFormFieldsPostModifierFieldFormInput
		| KintonePreviewAppFormFieldsPostMultipleCheckFieldFormInput
		| KintonePreviewAppFormFieldsPostMultipleLineTextFieldFormInput
		| KintonePreviewAppFormFieldsPostMultipleSelectFieldFormInput
		| KintonePreviewAppFormFieldsPostOrganizationSelectFieldFormInput
		| KintonePreviewAppFormFieldsPostRecordIdFieldFormInput
		| KintonePreviewAppFormFieldsPostReferenceTableFieldFormInput
		| KintonePreviewAppFormFieldsPostSingleCheckFieldFormInput
		| KintonePreviewAppFormFieldsPostSingleLineTextFieldFormInput
		| KintonePreviewAppFormFieldsPostSingleSelectFieldFormInput
		| KintonePreviewAppFormFieldsPostStatusAssigneeFieldFormInput
		| KintonePreviewAppFormFieldsPostStatusFieldFormInput
		| KintonePreviewAppFormFieldsPostTableFormInput
		| KintonePreviewAppFormFieldsPostTimeFieldFormInput
		| KintonePreviewAppFormFieldsPostUserSelectFieldFormInput
	>;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPostTimeFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: string;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. If ignored, `false` will be set. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPostUserSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. If ignored, `false` will be set. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128 - Duplicate field codes cannot exist - _ is the only symbol that can be used - Numbers cannot be used to start a field code */
	code?: string;
	/** An array listing the preset users for the User selection, Group selection, and Department selection field. */
	entities?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it is also specified. For the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is… */
	defaultValue?: Array<KintonePreviewAppFormFieldsPostEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MULTI_LINE_TEXT`: Text Area - `MULTI_SELECT`: Multi-choice - `NUMBER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. If ignored, `false` will be set. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutCalcFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The Currency settings of the field. */
	unit?: string;
	/** The formula expression used in the field. */
	expression?: string;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The display format for fields with calculations: - `NUMBER`: Number (1000) - `NUMBER_DIGIT`: Number with thousands separator (1,000) - `DATETIME`: Date & time (Aug 06, 2012 2:03 PM) - `DATE`: Date (Aug 06, 2012) - `TIME`: Time (2:03 PM) - `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes) -… */
	format?:
		| 'NUMBER'
		| 'NUMBER_DIGIT'
		| 'DATETIME'
		| 'DATE'
		| 'TIME'
		| 'HOUR_MINUTE'
		| 'DAY_HOUR_MINUTE';
	/** The display position of the Currency. - `BEFORE`: The currency will be displayed before the field value. - `AFTER`: The currency will be displayed after the field value. */
	unitPosition?: 'BEFORE' | 'AFTER';
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The number of decimal places to display for the field. */
	displayScale?: number;
	/** The **Hide formula** settings for the field. - `true`: The formula will be hidden. - `false`: The formula will be displayed. */
	hideExpression?: boolean;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutCategoryFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPutDateFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. */
	unique?: boolean;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutDatetimeFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. */
	unique?: boolean;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutDecimalFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The maximum number of characters for the field. */
	maxValue?: number;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The display position of the Currency. - `BEFORE`: The currency will be displayed before the field value. - `AFTER`: The currency will be displayed after the field value. */
	unitPosition?: 'BEFORE' | 'AFTER';
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
	/** The minimum number of characters for the field. */
	minValue?: number;
	/** The Currency settings of the field. */
	unit?: string;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. */
	unique?: boolean;
	/** The number of decimal places to display for the field. */
	displayScale?: number;
	/** The **Use thousands separators** option. - `true`: Thousands separators will be displayed for the number. - `false`: Thousands separators will not be displayed for the number. */
	digit?: boolean;
};

export type KintonePreviewAppFormFieldsPutEditorFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutEntityFormInput = {
	/** The code of the default value for User/Group/Department selection fields. Required, if setting the `defaultValue` parameter. - For User selection fields, specify one of: - User login name - Group code - Department code - Function name (`LOGINUSER()` only) For Apps in Guest Spaces, only User,… */
	code: string;
	/** The type of the default value for User/Group/Department selection fields. Required, if setting the `defaultValue` parameter. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department - `FUNCTION`: Function */
	type: 'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION';
};

export type KintonePreviewAppFormFieldsPutFieldMappingFormInput = {
	/** The field code of the field set for the mapping source. Required, if setting the `lookup` parameter. */
	relatedField?: string;
	/** The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter. */
	field?: string;
};

export type KintonePreviewAppFormFieldsPutFileFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The size of the image thumbnail in pixels. Specify one of the following: 50, 150, 250, 500 */
	thumbnailSize?: number;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutGroupFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Show fields in this group** option. - `true`: The Group field will be displayed open by default. - `false`: The Group field will be displayed closed by default. */
	openGroup?: boolean;
};

export type KintonePreviewAppFormFieldsPutGroupSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** An array listing the preset users for the field. */
	entities?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutLinkFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The Link type settings for the field. - `WEB`: URL - `CALL`: Telephone number - `MAIL`: E-mail address */
	protocol?: 'WEB' | 'CALL' | 'MAIL';
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The minimum number of digits for the field. */
	minLength?: number;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. */
	unique?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The maximum number of digits for the field. */
	maxLength?: number;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutLookupFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** An object containing the settings of the Lookup field. */
	lookup?: {
		/** A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting. */
		lookupPickerFields?: Array<string>;
		relatedKeyField?: string;
		relatedApp?: {
			app?: number;
			code?: string;
		};
		/** A list of data set for the **Field Mappings** setting. */
		fieldMappings?: Array<KintonePreviewAppFormFieldsPutFieldMappingFormInput>;
		/** The default sort order for the **Filter** setting. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
		sort?: string;
		/** The default filter query for the **Filter** setting. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for… */
		filterCond?: string;
	};
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutModifiedAtFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPutModifierFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPutMultipleCheckFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: Array<string>;
	/** An object including data of the field's options. */
	options?: Record<string, KintonePreviewAppFormFieldsPutOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The layout of the options. - `HORIZONTAL`: The options will be listed horizontally. - `VERTICAL`: The options will be listed vertically. */
	align?: 'HORIZONTAL' | 'VERTICAL';
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutMultipleLineTextFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutMultipleSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: Array<string>;
	/** An object including data of the field's options. */
	options?: Record<string, KintonePreviewAppFormFieldsPutOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

/** An object with data of the settings of the options. Specify the current option names for this parameter. Options that are not specified will be deleted. If a new option is specified for this parameter, it will be treated as a new option. */
export type KintonePreviewAppFormFieldsPutOptionFormInput = {
	/** The display order (ascending) of the option, when listed with the other options. Required, if setting the `properties.{fieldcode}.options` parameter. */
	index: number;
	/** The display name of the option. If a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter. */
	label?: string;
};

export type KintonePreviewAppFormFieldsPutOrganizationSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** An array listing the preset users for the field. */
	entities?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutRecordIdFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPutReferenceTableFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** An object containing the settings of the Related Records field. */
	referenceTable?: {
		/** An object containing data of the **Fetch Criteria** setting. */
		condition?: {
			/** The field code of the field selected for **Field in datasource app**. */
			relatedField?: string;
			/** The field code of the field selected for **Field in this app**. */
			field?: string;
		};
		/** The **Max Records to Display at a Time** setting. Specify one of the following: 1, 3, 5, 10, 20, 30, 40, 50 */
		size?: number;
		/** An object containing data of the **Datasource App** setting. If this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings. */
		relatedApp?: {
			/** The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required. If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority. */
			app?: number;
			/** The App Code of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required. If both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority. */
			code?: string;
		};
		/** The **Display Order** setting, in a query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
		sort?: string;
		/** The **Filter** setting, in a query format. For more data on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
		filterCond?: string;
		/** A list of field codes of fields specified in the **Datasource App Fields to Display** setting. */
		displayFields?: Array<string>;
	};
};

export type KintonePreviewAppFormFieldsPutSingleCheckFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** An object including data of the field's options. */
	options?: Record<string, KintonePreviewAppFormFieldsPutOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The layout of the options. - `HORIZONTAL`: The options will be listed horizontally. - `VERTICAL`: The options will be listed vertically. */
	align?: 'HORIZONTAL' | 'VERTICAL';
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutSingleLineTextFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The formula expression used in the field. */
	expression?: string;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The minimum number of digits for the field. */
	minLength?: number;
	/** The **Prohibit duplicate values** option. - `true`: Duplicate values will be prohibited. - `false`: Duplicate values will not be prohibited. */
	unique?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The maximum number of digits for the field. */
	maxLength?: number;
	/** The **Hide formula** settings for the field. - `true`: The formula will be hidden. - `false`: The formula will be displayed. */
	hideExpression?: boolean;
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutSingleSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** An object including data of the field's options. */
	options?: Record<string, KintonePreviewAppFormFieldsPutOptionFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutStatusAssigneeFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPutStatusFieldFormInput = {
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	enabled?: boolean;
};

export type KintonePreviewAppFormFieldsPutTableFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The field name. */
	label?: string;
	/** An object containing data of fields in a table. The parameters of this object are the same as the properties parameter. */
	fields?: Record<
		string,
		| KintonePreviewAppFormFieldsPutCalcFieldFormInput
		| KintonePreviewAppFormFieldsPutCategoryFieldFormInput
		| KintonePreviewAppFormFieldsPutDateFieldFormInput
		| KintonePreviewAppFormFieldsPutDatetimeFieldFormInput
		| KintonePreviewAppFormFieldsPutDecimalFieldFormInput
		| KintonePreviewAppFormFieldsPutEditorFieldFormInput
		| KintonePreviewAppFormFieldsPutFileFieldFormInput
		| KintonePreviewAppFormFieldsPutGroupFieldFormInput
		| KintonePreviewAppFormFieldsPutGroupSelectFieldFormInput
		| KintonePreviewAppFormFieldsPutLinkFieldFormInput
		| KintonePreviewAppFormFieldsPutLookupFieldFormInput
		| KintonePreviewAppFormFieldsPutModifiedAtFieldFormInput
		| KintonePreviewAppFormFieldsPutModifierFieldFormInput
		| KintonePreviewAppFormFieldsPutMultipleCheckFieldFormInput
		| KintonePreviewAppFormFieldsPutMultipleLineTextFieldFormInput
		| KintonePreviewAppFormFieldsPutMultipleSelectFieldFormInput
		| KintonePreviewAppFormFieldsPutOrganizationSelectFieldFormInput
		| KintonePreviewAppFormFieldsPutRecordIdFieldFormInput
		| KintonePreviewAppFormFieldsPutReferenceTableFieldFormInput
		| KintonePreviewAppFormFieldsPutSingleCheckFieldFormInput
		| KintonePreviewAppFormFieldsPutSingleLineTextFieldFormInput
		| KintonePreviewAppFormFieldsPutSingleSelectFieldFormInput
		| KintonePreviewAppFormFieldsPutStatusAssigneeFieldFormInput
		| KintonePreviewAppFormFieldsPutStatusFieldFormInput
		| KintonePreviewAppFormFieldsPutTableFormInput
		| KintonePreviewAppFormFieldsPutTimeFieldFormInput
		| KintonePreviewAppFormFieldsPutUserSelectFieldFormInput
	>;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
};

export type KintonePreviewAppFormFieldsPutTimeFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: string;
	/** The **Default to the record creation date** option. - `true`: The record creation date will be used as the default value. - `false`: The record creation date will not be used as the default value. */
	defaultNowValue?: boolean;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormFieldsPutUserSelectFieldFormInput = {
	/** The **Hide field name** option. - `true`: The field's name will be hidden. - `false`: The field's name will be displayed. */
	noLabel?: boolean;
	/** The field code of the field. Field codes have the following limitations: - The maximum character limit is 128. - Duplicate field codes cannot exist. - `_` is the only symbol that can be used. - Numbers cannot be used to start a field code. */
	code?: string;
	/** An array listing the preset users for the field. */
	entities?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The default value. For fields that can set multiple default values, specify the value as an array. The `defaultNowValue` will take priority if it also specified. For User/Group/Department fields, an array of objects that include `code` and `type` are required. */
	defaultValue?: Array<KintonePreviewAppFormFieldsPutEntityFormInput>;
	/** The field name. */
	label?: string;
	/** The field type. - `GROUP`: Group - `GROUP_SELECT`: Group selection - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `LINK`: Link - `MODIFIER`:… */
	type:
		| 'CALC'
		| 'CATEGORY'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'GROUP'
		| 'GROUP_SELECT'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'ORGANIZATION_SELECT'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'STATUS'
		| 'STATUS_ASSIGNEE'
		| 'SUBTABLE'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT';
	/** The **Required field** option. - `true`: The field will be a required field. - `false`: The field will not be a required field. */
	required?: boolean;
};

export type KintonePreviewAppFormLayoutPutCalcFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutCreatedAtFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutCreatorFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutDateFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutDatetimeFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutDecimalFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutEditorFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The height of the field in pixels, excluding the height of the field name. Only the following fields can use this parameter: - Text Area - Rich text */
		innerHeight?: number;
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutFileFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutGroupRowInput = {
	/** A list of field layouts for each row inside a Group field. The parameters for this are the same for the `layout` property. */
	layout?: Array<KintonePreviewAppFormLayoutPutRowInput>;
	/** The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group. */
	code: string;
	/** The type of row. - `ROW`: A normal row of fields. - `SUBTABLE`: A Table. - `GROUP`: A Group field. */
	type: 'ROW' | 'SUBTABLE' | 'GROUP';
};

export type KintonePreviewAppFormLayoutPutHrFieldInput = {
	/** The element ID to set to the following field: - Label - Blank space - Border Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`. If ignored, an empty string is set. */
	elementId?: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutLabelFieldInput = {
	/** The element ID to set to the following field: - Label - Blank space - Border Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`. If ignored, an empty string is set. */
	elementId?: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The text to set into the Label field. Only specify for Label fields. If ignored, an empty string is set. */
	label?: string;
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutLinkFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutLookupFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutModifiedAtFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutModifierFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutMultipleCheckFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutMultipleLineTextFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The height of the field in pixels, excluding the height of the field name. Only the following fields can use this parameter: - Text Area - Rich text */
		innerHeight?: number;
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutMultipleSelectFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutRecordIdFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutReferenceTableFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutRowInput = {
	/** The list of fields in the row. */
	fields: Array<
		| KintonePreviewAppFormLayoutPutLabelFieldInput
		| KintonePreviewAppFormLayoutPutSingleLineTextFieldInput
		| KintonePreviewAppFormLayoutPutMultipleLineTextFieldInput
		| KintonePreviewAppFormLayoutPutEditorFieldInput
		| KintonePreviewAppFormLayoutPutDecimalFieldInput
		| KintonePreviewAppFormLayoutPutCalcFieldInput
		| KintonePreviewAppFormLayoutPutMultipleCheckFieldInput
		| KintonePreviewAppFormLayoutPutSingleCheckFieldInput
		| KintonePreviewAppFormLayoutPutSingleSelectFieldInput
		| KintonePreviewAppFormLayoutPutMultipleSelectFieldInput
		| KintonePreviewAppFormLayoutPutFileFieldInput
		| KintonePreviewAppFormLayoutPutDateFieldInput
		| KintonePreviewAppFormLayoutPutDatetimeFieldInput
		| KintonePreviewAppFormLayoutPutTimeFieldInput
		| KintonePreviewAppFormLayoutPutUserSelectFieldInput
		| KintonePreviewAppFormLayoutPutLinkFieldInput
		| KintonePreviewAppFormLayoutPutLookupFieldInput
		| KintonePreviewAppFormLayoutPutReferenceTableFieldInput
		| KintonePreviewAppFormLayoutPutSpacerFieldInput
		| KintonePreviewAppFormLayoutPutHrFieldInput
		| KintonePreviewAppFormLayoutPutRecordIdFieldInput
		| KintonePreviewAppFormLayoutPutCreatorFieldInput
		| KintonePreviewAppFormLayoutPutCreatedAtFieldInput
		| KintonePreviewAppFormLayoutPutModifierFieldInput
		| KintonePreviewAppFormLayoutPutModifiedAtFieldInput
	>;
	/** The type of row. - `ROW`: A normal row of fields. - `SUBTABLE`: A Table. - `GROUP`: A Group field. */
	type: 'ROW' | 'SUBTABLE' | 'GROUP';
};

export type KintonePreviewAppFormLayoutPutSingleCheckFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutSingleLineTextFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutSingleSelectFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutSpacerFieldInput = {
	/** The element ID to set to the following field: - Label - Blank space - Border Specify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`. If ignored, an empty string is set. */
	elementId?: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
		/** The height of the field in pixels, including the height of the field name. Only Blank space fields can use this parameter. */
		height?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutSubtableRowInput = {
	/** The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group. */
	code: string;
	/** The list of fields in the row. */
	fields: Array<
		| KintonePreviewAppFormLayoutPutLabelFieldInput
		| KintonePreviewAppFormLayoutPutSingleLineTextFieldInput
		| KintonePreviewAppFormLayoutPutMultipleLineTextFieldInput
		| KintonePreviewAppFormLayoutPutEditorFieldInput
		| KintonePreviewAppFormLayoutPutDecimalFieldInput
		| KintonePreviewAppFormLayoutPutCalcFieldInput
		| KintonePreviewAppFormLayoutPutMultipleCheckFieldInput
		| KintonePreviewAppFormLayoutPutSingleCheckFieldInput
		| KintonePreviewAppFormLayoutPutSingleSelectFieldInput
		| KintonePreviewAppFormLayoutPutMultipleSelectFieldInput
		| KintonePreviewAppFormLayoutPutFileFieldInput
		| KintonePreviewAppFormLayoutPutDateFieldInput
		| KintonePreviewAppFormLayoutPutDatetimeFieldInput
		| KintonePreviewAppFormLayoutPutTimeFieldInput
		| KintonePreviewAppFormLayoutPutUserSelectFieldInput
		| KintonePreviewAppFormLayoutPutLinkFieldInput
		| KintonePreviewAppFormLayoutPutLookupFieldInput
		| KintonePreviewAppFormLayoutPutReferenceTableFieldInput
		| KintonePreviewAppFormLayoutPutSpacerFieldInput
		| KintonePreviewAppFormLayoutPutHrFieldInput
		| KintonePreviewAppFormLayoutPutRecordIdFieldInput
		| KintonePreviewAppFormLayoutPutCreatorFieldInput
		| KintonePreviewAppFormLayoutPutCreatedAtFieldInput
		| KintonePreviewAppFormLayoutPutModifierFieldInput
		| KintonePreviewAppFormLayoutPutModifiedAtFieldInput
	>;
	/** The type of row. - `ROW`: A normal row of fields. - `SUBTABLE`: A Table. - `GROUP`: A Group field. */
	type: 'ROW' | 'SUBTABLE' | 'GROUP';
};

export type KintonePreviewAppFormLayoutPutTimeFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppFormLayoutPutUserSelectFieldInput = {
	/** The field code of the field. Ignore, if the field is a Label, Blank space or a Border. */
	code: string;
	/** An object with data of the field's size. Depending on how the field is placed, the field may not become the size that you specified. */
	size?: {
		/** The width of the field in pixels. The width can be set for the following fields: - Attachment - Blank space - Border - Calculated - Check box - Created by - Created datetime - Date and time - Date - Drop-down - Label - Link - Lookup - Multi-choice - Number - Radio button - Record number - Rich… */
		width?: number;
	};
	/** The type of field. - `CALC`: Calculated - `CHECK_BOX`: Check box - `CREATED_TIME`: Created datetime - `CREATOR`: Created by - `DATE`: Date - `DATETIME`: Date and time - `DROP_DOWN`: Drop-down - `FILE`: Attachment - `HR`: Border - `LABEL`: Label - `LINK`: Link - `MODIFIER`: Updated by -… */
	type:
		| 'CALC'
		| 'CHECK_BOX'
		| 'CREATED_TIME'
		| 'CREATOR'
		| 'DATE'
		| 'DATETIME'
		| 'DROP_DOWN'
		| 'FILE'
		| 'HR'
		| 'LABEL'
		| 'LINK'
		| 'MODIFIER'
		| 'MULTI_LINE_TEXT'
		| 'MULTI_SELECT'
		| 'NUMBER'
		| 'RADIO_BUTTON'
		| 'RECORD_NUMBER'
		| 'REFERENCE_TABLE'
		| 'RICH_TEXT'
		| 'SINGLE_LINE_TEXT'
		| 'SPACER'
		| 'TIME'
		| 'UPDATED_TIME'
		| 'USER_SELECT'
		| 'ORGANIZATION_SELECT'
		| 'GROUP_SELECT';
};

export type KintonePreviewAppNotificationsGeneralPutNotificationInput = {
	/** Option to notify the entity when a record is edited. - `true`: Notify when a record is edited - `false`: Do not notify when a record is edited If ignored, this value is false. */
	recordEdited?: boolean;
	/** Option to notify the entity when a record is added. - `true`: Notify when a record is added - `false`: Do not notify when a record is added If ignored, this value is false. */
	recordAdded?: boolean;
	/** Option to notify the entity when a status is changed. - `true`: Notify when a status is changed - `false`: Do not notify when a status is changed If ignored, this value is false. */
	statusChanged?: boolean;
	/** The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**. - `true`: Affiliated departments do inherit the General Notification settings - `false`: Affiliated… */
	includeSubs?: boolean;
	/** An object containing data of the entity the General Notification settings are configured to. Required when specifying the **notifications** parameter. */
	entity: {
		/** The code of the entity the General Notification settings are configured to. Specify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**. For guest users, add **guest/** before the login name. Required when specifying the **entity** parameter. */
		code: string;
		/** The type of the entity the General Notification settings are configured to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields Required when specifying the **entity**… */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
	/** Option to notify the entity when a file is imported. - `true`: Notify when a file is imported - `false`: Do not notify when a file is imported If ignored, this value is false. */
	fileImported?: boolean;
	/** Option to notify the entity when a comment is posted. - `true`: Notify when a comment is posted - `false`: Do not notify when a comment is posted If ignored, this value is false. */
	commentAdded?: boolean;
};

export type KintonePreviewAppNotificationsPerRecordPutNotificationInput = {
	/** The record's filter condition in query string format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and… */
	filterCond: string;
	/** The notification subject saved under "Summary". If ignored, the notification subject will be an empty string. */
	title?: string;
	/** An array of objects containing the recipients of the Per Record Notification. If the array is empty, the Per Record Notification will not have a recipient. Required when specifying the **notifications** parameter. */
	targets: Array<KintonePreviewAppNotificationsPerRecordPutTargetInput>;
};

export type KintonePreviewAppNotificationsPerRecordPutTargetInput = {
	/** The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**. - `true`: Affiliated departments do inherit the Per Record Notification settings - `false`:… */
	includeSubs?: boolean;
	/** An object containing entity details per recipient of the Per Record Notification. Required when specifying the **notifications** parameter. */
	entity: {
		/** The code of the entity the Per Record Notification settings are configured to. Specify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**. For guest users, add **guest/** before the login name. Required when specifying the **entity** parameter. */
		code: string;
		/** The type of the entity the Per Record Notification settings are configured to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields Required when specifying the **entity**… */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintonePreviewAppNotificationsReminderPutNotificationInput = {
	/** An object containing the Reminder notification's timing. Required when specifying the **notifications** parameter. */
	timing:
		| KintonePreviewAppNotificationsReminderPutTimingRelativeInput
		| KintonePreviewAppNotificationsReminderPutTimingAbsoluteInput;
	/** The record's filter condition in query string format. For more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article. There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
	filterCond?: string;
	/** The notification subject that is saved under "Summary". The maximum limit is 100 characters. If ignored, the notification subject will be an empty string. */
	title?: string;
	/** An array of objects containing the recipients of the Reminder Notification. Required when specifying the **notifications** parameter. */
	targets: Array<KintonePreviewAppNotificationsReminderPutTargetInput>;
};

export type KintonePreviewAppNotificationsReminderPutTargetInput = {
	/** The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**. - `true`: Affiliated departments do inherit the Reminder Notification settings - `false`:… */
	includeSubs?: boolean;
	/** An object containing entity details per recipient of the Reminder Notification. Required when specifying the **notifications[].targets** parameter. */
	entity: {
		/** The code of the entity the Reminder Notification settings are configured to. Specify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**. For guest users, the login name is preceded by **guest/**. Required when specifying the… */
		code: string;
		/** The type of the entity the Reminder Notification settings are configured to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields For Apps in a guest space, specifying a… */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintonePreviewAppNotificationsReminderPutTimingAbsoluteInput = {
	/** The field code of the field used to determine the Reminder notification's timing. The field code of the following fields can be used: - Created datetime - Updated datetime - Date - Date and time Required when specifying the **notifications[].timing** parameter. */
	code: string;
	/** The time when the Reminder notification is sent. Input the time in **HH:MM** format. MM must be "00", "10", "20", "30", "40" or "50". Examples: "09:00", "14:30", or "23:50" Required when specifying the **notifications[].timing** parameter and not specifying the… */
	time: string;
	/** The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent. Input a negative value for the number of days before the **notifications[].timing.code** date/datetime. The value must be between -10000 and 10000. Required when specifying the… */
	daysLater: number;
};

export type KintonePreviewAppNotificationsReminderPutTimingRelativeInput = {
	/** The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent. Input a negative value for the number of hours before the **notifications[].timing.code** datetime. The value must be between -10000 and 10000. Required when… */
	hoursLater: number;
	/** The field code of the field used to determine the Reminder notification's timing. The field code of the following fields can be used: - Created datetime - Updated datetime - Date - Date and time Required when specifying the **notifications[].timing** parameter. */
	code: string;
	/** The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent. Input a negative value for the number of days before the **notifications[].timing.code** date/datetime. The value must be between -10000 and 10000. Required when specifying the… */
	daysLater: number;
};

export type KintonePreviewAppReportsPutFieldAggregationInput = {
	/** The field code of the field to be used in the "Function" option. Elements with **type** set to **SUM** or **AVERAGE** can specify the following fields: - **Number** fields - **Calculated** fields (Number) - **Calculated** fields (Number with thousands separator) - **Calculated** fields (Hours &… */
	code: string;
	/** The type of the "Function" option. - **COUNT**: number of records - **SUM**: Total - **AVERAGE**: Average - **MAX**: Maximum - **MIN**: Minimum Required when specifying the **reports.{graphname}.aggregations** parameter. */
	type: 'SUM' | 'AVERAGE' | 'MAX' | 'MIN';
};

export type KintonePreviewAppReportsPutGroupInput = {
	/** The field code of the field used to determine the "Group by" option. Required when specifying the **reports.{graphname}.groups** parameter. */
	code: string;
	/** The time unit used for the "Group by" option. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour - **MINUTE**: by the minute The following time units ​​can be specified for each field type set to… */
	per?: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE';
};

export type KintonePreviewAppReportsPutPeriodDayInput = {
	/** The time when the Periodic Report will be generated. Input the time in **HH:MM** format. Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**. */
	time: string;
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
};

export type KintonePreviewAppReportsPutPeriodHourInput = {
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
	/** The minute when the hourly Periodic Report will be generated. Set as "0", "10", "20", "30", "40" or "50". Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**. */
	minute: number;
};

export type KintonePreviewAppReportsPutPeriodMonthInput = {
	/** The day when the Periodic Report will be generated. - Integers from 1 to 31: The specific day of the month - **END_OF_MONTH**: The last day of the month* *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**. Required when the… */
	dayOfMonth: string;
	/** The time when the Periodic Report will be generated. Input the time in **HH:MM** format. Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**. */
	time: string;
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
};

export type KintonePreviewAppReportsPutPeriodQuarterInput = {
	/** The day when the Periodic Report will be generated. - Integers from 1 to 31: The specific day of the month - **END_OF_MONTH**: The last day of the month* *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**. Required when the… */
	dayOfMonth: string;
	/** The months when the quarterly Periodic Report will be generated. - **JAN_APR_JUL_OCT**: January, April, July, October - **FEB_MAY_AUG_NOV**: February, May, August, November - **MAR_JUN_SEP_DEC**: March, June, September, December Required when the… */
	pattern: 'JAN_APR_JUL_OCT' | 'FEB_MAY_AUG_NOV' | 'MAR_JUN_SEP_DEC';
	/** The time when the Periodic Report will be generated. Input the time in **HH:MM** format. Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**. */
	time: string;
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
};

export type KintonePreviewAppReportsPutPeriodWeekInput = {
	/** The day of the week when the Periodic Report will be generated. - **SUNDAY** - **MONDAY** - **TUESDAY** - **WEDNESDAY** - **THURSDAY** - **FRIDAY** - **SATURDAY** Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**. */
	dayOfWeek:
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
	/** The time when the Periodic Report will be generated. Input the time in **HH:MM** format. Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**. */
	time: string;
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
};

export type KintonePreviewAppReportsPutPeriodYearInput = {
	/** The month when the Periodic Report will be generated. Specify the month as an integer, ranging from 1 (January) to 12 (December). Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**. */
	month: number;
	/** The day when the Periodic Report will be generated. - Integers from 1 to 31: The specific day of the month - **END_OF_MONTH**: The last day of the month* *Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**. Required when the… */
	dayOfMonth: number;
	/** The time when the Periodic Report will be generated. Input the time in **HH:MM** format. Required when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**. */
	time: string;
	/** The time interval type used to determine when to generate the Periodic Reports. - **YEAR**: by the year - **QUARTER**: by the quarter - **MONTH**: by the month - **WEEK**: by the week - **DAY**: by the day - **HOUR**: by the hour Required when specifying the… */
	every: 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR';
};

/** An object containing the "Periodic Reports" options. If the "Periodic Reports" option is active, no graph settings can be updated except for the following: - **reports.{graphname}.name** - **reports.{graphname}.index** - **reports.{graphname}.periodicReport.active** If this parameter is ignored,… */
export type KintonePreviewAppReportsPutPeriodicReportInput = {
	/** An object containing the "Period" options. When updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned. Required when adding a new graph. */
	period?:
		| KintonePreviewAppReportsPutPeriodYearInput
		| KintonePreviewAppReportsPutPeriodQuarterInput
		| KintonePreviewAppReportsPutPeriodMonthInput
		| KintonePreviewAppReportsPutPeriodWeekInput
		| KintonePreviewAppReportsPutPeriodDayInput
		| KintonePreviewAppReportsPutPeriodHourInput;
	/** The activation status of the "Periodic Reports" option. - `true`: Active - `false`: Inactive If this parameter is ignored when creating a new Periodic Report, this value is set to true. If this parameter is ignored when updating an existing Periodic Report, this value is not updated. */
	active?: boolean;
};

export type KintonePreviewAppReportsPutRecordAggregationInput = {
	/** The type of the "Function" option. - **COUNT**: number of records - **SUM**: Total - **AVERAGE**: Average - **MAX**: Maximum - **MIN**: Minimum Required when specifying the **reports.{graphname}.aggregations** parameter. */
	type: 'COUNT';
};

export type KintonePreviewAppReportsPutReportInput = {
	periodicReport?: KintonePreviewAppReportsPutPeriodicReportInput;
	/** The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article. - **BAR**: Bar chart - **COLUMN**: Column chart - **PIE**: Pie chart - **LINE**: Line chart - **PIVOT_TABLE**: Pivot Table - **TABLE**: Table - **AREA**:… */
	chartType:
		| 'PIE'
		| 'LINE'
		| 'SPLINE'
		| 'TABLE'
		| 'PIVOT_TABLE'
		| 'BAR'
		| 'COLUMN'
		| 'AREA'
		| 'SPLINE_AREA';
	/** The name of the graph. 1 to 64 characters can be specified. When adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**. Required when adding a new graph. */
	name?: string;
	/** The order of the graphs. The graph is sorted in ascending order, starting from 0. The request will fail if there are duplicate values. Required when updating an existing graph, or creating a new graph. */
	index: number;
	/** An array of objects containing the "Group by" options. The order of the objects are in the order of "Level 1", "Level 2", and "Level 3". The request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.… */
	groups?: Array<KintonePreviewAppReportsPutGroupInput>;
	/** The record's filter condition in query string format that reflects the "Filter" option. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be… */
	filterCond?: string;
	/** An array of objects containing the "Function" options. The maximum limit is 10 elements in the array. If the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array. Required when adding a new graph. */
	aggregations?: Array<
		| KintonePreviewAppReportsPutRecordAggregationInput
		| KintonePreviewAppReportsPutFieldAggregationInput
	>;
	/** An array of objects containing the "Sort by" options. The maximum limit is 3 elements in the array. Required when adding a new graph. */
	sorts?: Array<KintonePreviewAppReportsPutSortInput>;
};

export type KintonePreviewAppReportsPutReportWithChartModeInput = {
	periodicReport?: KintonePreviewAppReportsPutPeriodicReportInput;
	/** The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article. - **BAR**: Bar chart - **COLUMN**: Column chart - **PIE**: Pie chart - **LINE**: Line chart - **PIVOT_TABLE**: Pivot Table - **TABLE**: Table - **AREA**:… */
	chartType:
		| 'PIE'
		| 'LINE'
		| 'SPLINE'
		| 'TABLE'
		| 'PIVOT_TABLE'
		| 'BAR'
		| 'COLUMN'
		| 'AREA'
		| 'SPLINE_AREA';
	/** The name of the graph. 1 to 64 characters can be specified. When adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**. Required when adding a new graph. */
	name?: string;
	/** The order of the graphs. The graph is sorted in ascending order, starting from 0. The request will fail if there are duplicate values. Required when updating an existing graph, or creating a new graph. */
	index: number;
	/** An array of objects containing the "Group by" options. The order of the objects are in the order of "Level 1", "Level 2", and "Level 3". The request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.… */
	groups?: Array<KintonePreviewAppReportsPutGroupInput>;
	/** The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article. - **NORMAL**: Clustered graph or Non-stacked graph - **STACKED**: Stacked graph - **PERCENTAGE**: 100% stacked graph If the… */
	chartMode: 'NORMAL' | 'STACKED' | 'PERCENTAGE';
	/** The record's filter condition in query string format that reflects the "Filter" option. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be… */
	filterCond?: string;
	/** An array of objects containing the "Function" options. The maximum limit is 10 elements in the array. If the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array. Required when adding a new graph. */
	aggregations?: Array<
		| KintonePreviewAppReportsPutRecordAggregationInput
		| KintonePreviewAppReportsPutFieldAggregationInput
	>;
	/** An array of objects containing the "Sort by" options. The maximum limit is 3 elements in the array. Required when adding a new graph. */
	sorts?: Array<KintonePreviewAppReportsPutSortInput>;
};

export type KintonePreviewAppReportsPutSortInput = {
	/** How the graph is sorted. - **TOTAL**: Total - **GROUP1**: Level 1 - **GROUP2**: Level 2 - **GROUP3**: Level 3 Required when specifying the **reports.{graphname}.sorts** parameter. */
	by: 'TOTAL' | 'GROUP1' | 'GROUP2' | 'GROUP3';
	/** The order of sorting. - **ASC**: Ascending order - **DESC**: Descending order Required when specifying the **reports.{graphname}.sorts** parameter. */
	order: 'ASC' | 'DESC';
};

export type KintonePreviewAppSettingsPutIconFileFormInput = {
	/** An object containing information of uploaded icon files. Required, if the `icon.type` parameter is set as `FILE`. */
	file: {
		size?: string;
		name?: string;
		/** The fileKey of the icon. To attach a file, specify the fileKey responded when using the following API: [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) The maximum file size limit is 800KB. Required, if the `icon.type` parameter is set as `FILE`. */
		fileKey: string;
		contentType?: string;
	};
	/** The icon type. Specify one of the following: - `FILE`: An uploaded image. - `PRESET`: A preset icon within Kintone. Required, if the `icon` parameter will be set. */
	type: 'FILE' | 'PRESET';
};

export type KintonePreviewAppSettingsPutIconPresetFormInput = {
	/** The icon type. Specify one of the following: - `FILE`: An uploaded image. - `PRESET`: A preset icon within Kintone. Required, if the `icon` parameter will be set. */
	type: 'FILE' | 'PRESET';
	/** The key identifier of the icon. Required, if the `icon.type` parameter is set as `PRESET`. Preset icons have key identifiers that can be obtained using the following API: [Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/) */
	key:
		| 'APP1'
		| 'APP2'
		| 'APP3'
		| 'APP4'
		| 'APP5'
		| 'APP6'
		| 'APP7'
		| 'APP8'
		| 'APP9'
		| 'APP10'
		| 'APP11'
		| 'APP12'
		| 'APP13'
		| 'APP14'
		| 'APP15'
		| 'APP16'
		| 'APP17'
		| 'APP18'
		| 'APP19'
		| 'APP20'
		| 'APP21'
		| 'APP22'
		| 'APP23'
		| 'APP24'
		| 'APP25'
		| 'APP26'
		| 'APP27'
		| 'APP28'
		| 'APP29'
		| 'APP30'
		| 'APP31'
		| 'APP32'
		| 'APP33'
		| 'APP34'
		| 'APP35'
		| 'APP36'
		| 'APP37'
		| 'APP38'
		| 'APP39'
		| 'APP40'
		| 'APP41'
		| 'APP42'
		| 'APP43'
		| 'APP44'
		| 'APP45'
		| 'APP46'
		| 'APP47'
		| 'APP48'
		| 'APP49'
		| 'APP50'
		| 'APP51'
		| 'APP52'
		| 'APP53'
		| 'APP54'
		| 'APP55'
		| 'APP56'
		| 'APP57'
		| 'APP58'
		| 'APP59'
		| 'APP60'
		| 'APP61'
		| 'APP62'
		| 'APP63'
		| 'APP64'
		| 'APP65'
		| 'APP66'
		| 'APP67'
		| 'APP68'
		| 'APP69'
		| 'APP70'
		| 'APP71'
		| 'APP72'
		| 'APP73'
		| 'APP74'
		| 'APP75'
		| 'APP76'
		| 'APP77'
		| 'APP78'
		| 'APP79'
		| 'APP80'
		| 'APP81'
		| 'APP82'
		| 'APP83'
		| 'APP84'
		| 'APP85'
		| 'APP86'
		| 'APP87'
		| 'APP88'
		| 'APP89'
		| 'APP90';
};

export type KintonePreviewAppSettingsPutNumberPrecisionInput = {
	/** The **Rounding** setting - `HALF_EVEN`: Round to nearest even number - `UP`: Round up - `DOWN`: Round down */
	roundingMode?: 'HALF_EVEN' | 'UP' | 'DOWN';
	/** The **Number of Decimal Places to Round** setting. Specify an integer from 0 to 10. */
	decimalPlaces?: number;
	/** The **Total Number of Digits** setting. Specify an integer from 1 to 30. */
	digits?: number;
};

export type KintonePreviewAppSettingsPutTitleFieldInput = {
	/** The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter. */
	code?: string;
	/** The option of **The field to be used as the record title** settings. - `AUTO`: The **Set automatically** option. - `MANUAL`: The **Set manually** option. Required if `titleField` is specified. */
	selectionMode: 'AUTO' | 'MANUAL';
};

export type KintonePreviewAppStatusPutActionFormInput = {
	/** The Action name. The maximum length is 64 characters. Required, if setting the `actions` parameter. */
	name: string;
	executableUser?: {
		entities: Array<KintonePreviewAppStatusPutExecutableUserEntityFormInput>;
	};
	/** The Status name before taking action. If you are renaming the status, specify the new name. Required, if setting the `actions` parameter. */
	from: string;
	/** The Status name after taking action. If you are renaming the status, specify the new name. Required, if setting the `actions` parameter. */
	to: string;
	/** The branch criteria of the action, specified as a query. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/) There are restrictions on the conditions that can be specified: [Available Operators and Functions… */
	filterCond?: string;
	type?: 'PRIMARY' | 'SECONDARY';
};

export type KintonePreviewAppStatusPutAssigneeEntityFormInput = {
	/** The **Include affiliated departments** settings of the department. - `true`: Affiliated departments are included as Assignees - `false`: Affiliated departments are not included as Assignees If omitted, this value is false. */
	includeSubs?: boolean;
	/** An object containing user data of the Assignees. Required, if setting the `entities` parameter. */
	entity: {
		/** The code of the Assignee. To specify guest space users, add the string `guest/` before the guest's log in name. If `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields: - Created by - Updated by - User selection - Department selection - Group selection… */
		code?: string;
		/** The entity type of the Assignee. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department - `FIELD_ENTITY`: User/Group/Department selection field - `CREATOR`: Created by field - `CUSTOM_FIELD`: A Custom Field For more information, refer to the [Adding Fields in User Information (Custom… */
		type:
			| 'USER'
			| 'GROUP'
			| 'ORGANIZATION'
			| 'FIELD_ENTITY'
			| 'CREATOR'
			| 'CUSTOM_FIELD';
	};
};

export type KintonePreviewAppStatusPutExecutableUserEntityFormInput = {
	includeSubs?: boolean;
	entity: {
		code?: string;
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

/** An object containing the settings of each status. - To add a new status, specify a status name that does not exist. - To update a status, specify the name of the status to be updated. - To delete a status, omit it from `states`. A new status cannot be added as the first status. To change the… */
export type KintonePreviewAppStatusPutStateFormInput = {
	/** The assignee instructions of the status. The maximum limit is 10,000 characters. If ignored, the following applies: - Updating an existing status: The current instructions are not changed. - Adding a new status: An empty string is set. */
	instructions?: string;
	/** The status name. The maximum length is 64 characters. Required, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`. */
	name?: string;
	/** The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter. */
	index: number;
	/** An object containing data of the Assignee settings. */
	assignee?: {
		/** An array listing data of the Assignees. Required, if setting the `{status_name}.assignee` parameter. */
		entities: Array<KintonePreviewAppStatusPutAssigneeEntityFormInput>;
		/** The Assignee List type of the Status. - `ONE` : User chooses one assignee from the list to take action - `ALL` : All Assignees in the list must take action - `ANY` : One assignee in the list must take action Required, if setting the `{status_name}.assignee` parameter. */
		type: 'ONE' | 'ALL' | 'ANY';
	};
};

export type KintonePreviewAppViewsPutCalendarViewFormInput = {
	/** Used for Calendar Views. The field to be used as the **Date Field** of the Calendar View. Specify a date type field by their field code. If ignored, the Updated datetime field will be set. */
	date?: string;
	/** The name of the View. The maximum character limit is 64. Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter. */
	name?: string;
	/** The display order of the View. In the list of views, specified with a number. The list of views will be displayed in ascending order. */
	index: number;
	/** The sort order in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
	sort?: string;
	/** Used for Calendar views. The field to be used as the **Title Field** of the Calendar View. Specify a text type field by their field code. If ignored, the Record number field will be set. */
	title?: string;
	/** The type of View. - `LIST`: List View - `CALENDAR`: Calendar View - `CUSTOM`: Custom View */
	type: 'LIST' | 'CALENDAR' | 'CUSTOM';
	/** The filter condition in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
	filterCond?: string;
	builtinType?: 'ASSIGNEE';
};

export type KintonePreviewAppViewsPutCustomViewFormInput = {
	/** Used for Custom Views. The pagination settings. Specify one of the following: - `true`: Enable (default) - `false`: Disable */
	pager?: boolean;
	/** The name of the View. The maximum character limit is 64. Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter. */
	name?: string;
	/** The display order of the View. In the list of views, specified with a number. The list of views will be displayed in ascending order. */
	index: number;
	/** Used for Custom Views. The HTML code to set for the Custom View. */
	html?: string;
	/** The sort order in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
	sort?: string;
	/** The type of View. - `LIST`: List View - `CALENDAR`: Calendar View - `CUSTOM`: Custom View */
	type: 'LIST' | 'CALENDAR' | 'CUSTOM';
	/** The filter condition in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
	filterCond?: string;
	/** Used for Custom Views. The scope of where the view is displayed. If this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change. - `DESKTOP`: Display only on desktop - `ANY`: Display on both desktop and… */
	device?: 'DESKTOP' | 'ANY';
	builtinType?: 'ASSIGNEE';
};

export type KintonePreviewAppViewsPutListViewFormInput = {
	/** The name of the View. The maximum character limit is 64. Required, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter. */
	name?: string;
	/** The display order of the View. In the list of views, specified with a number. The list of views will be displayed in ascending order. */
	index: number;
	/** The sort order in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) */
	sort?: string;
	/** Used for List Views. The list of fields to be displayed in the list. Specify fields by their field codes. This parameter is required, if adding a new List View. */
	fields?: Array<string>;
	/** The type of View. - `LIST`: List View - `CALENDAR`: Calendar View - `CUSTOM`: Custom View */
	type: 'LIST' | 'CALENDAR' | 'CUSTOM';
	/** The filter condition in a query format. For more information on query formats refer to the following document: [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) There are restrictions on the conditions that can be specified: [Available Operators and Functions for Each… */
	filterCond?: string;
	builtinType?: 'ASSIGNEE';
};

export type KintonePreviewFieldAclPutFieldRightEntityInput = {
	/** The permission to grant to the entity. - `READ`: Permissions to view only. - `WRITE`: Permissions to view and edit. - `NONE`: No permissions to view and edit */
	accessibility: 'WRITE' | 'READ' | 'NONE';
	/** The permission inheritance settings of the department the permissions are granted to. - `true`: Permissions are inherited. - `false`: Permissions are not inherited. If ignored, this value is false. */
	includeSubs?: boolean;
	/** An object containing data of the entity the permission is granted to. */
	entity: {
		/** The code of the entity the permission is granted to. If the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete. To specify guest space users, add the string `guest/` before the guest's log in name. */
		code?: string;
		/** The type of the entity the permission is granted to. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department - `FIELD_ENTITY`: User field */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintonePreviewFieldAclPutRightInput = {
	/** The field code of the field to set permissions around. */
	code: string;
	/** An array listing the entities the permissions are granted to. List in order of priority. The `Everyone` group will be treated with the lowest priority, wherever it is placed in the list. */
	entities: Array<KintonePreviewFieldAclPutFieldRightEntityInput>;
};

export type KintonePreviewRecordAclPutEntityRightFormInput = {
	/** The view permission of the entity. - `true`: Grant view permission - `false`: Deny view permission If ignored, the value is false. */
	viewable?: boolean;
	/** The edit permission of the entity. - `true`: Grant edit permission - `false`: Deny edit permission If ignored, this value is false. If the entity has no permission to view the record, this value is false. */
	editable?: boolean;
	/** The delete permission of the entity. - `true`: Grant delete permission - `false`: Deny delete permission If ignored, this value is false. If the entity has no permission to view the record, this value is false. */
	deletable?: boolean;
	/** The permission inheritance settings of the department the permissions are granted to. - `true`: Permissions are inherited. - `false`: Permissions are not inherited. If ignored, this value is false. */
	includeSubs?: boolean;
	/** An object containing data of the entity the permissions are granted to. */
	entity: {
		/** The code of the entity the permissions are granted to. If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete. To specify guest space users, add the string "guest/" before the guest's log in name. */
		code?: string;
		/** The type of the entity the permissions are granted to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **FIELD_ENTITY**: User field */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintonePreviewRecordAclPutRightFormInput = {
	/** An array listing the entities the permissions are granted to. List in order of priority. The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list. */
	entities: Array<KintonePreviewRecordAclPutEntityRightFormInput>;
	/** The filter condition in a query format. For more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article. For more information on the limitations regarding filter conditions, refer to the following section: Limitations If this… */
	filterCond?: string;
};

export type KintoneRecordAclPutEntityRightFormInput = {
	/** The view permission of the entity. - `true`: Grant view permission - `false`: Deny view permission If ignored, the value is false. */
	viewable?: boolean;
	/** The edit permission of the entity. - `true`: Grant edit permission - `false`: Deny edit permission If ignored, this value is false. If the entity has no permission to view the record, this value is false. */
	editable?: boolean;
	/** The delete permission of the entity. - `true`: Grant delete permission - `false`: Deny delete permission If ignored, this value is false. If the entity has no permission to view the record, this value is false. */
	deletable?: boolean;
	/** The permission inheritance settings of the department the permissions are granted to. - `true`: Permissions are inherited. - `false`: Permissions are not inherited. If ignored, this value is false. */
	includeSubs?: boolean;
	/** An object containing data of the entity the permissions are granted to. */
	entity: {
		/** The code of the entity the permissions are granted to. If the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete. To specify guest space users, add the string "guest/" before the guest's log in name. */
		code?: string;
		/** The type of the entity the permissions are granted to. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department - **FIELD_ENTITY**: User field */
		type: 'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY';
	};
};

export type KintoneRecordAclPutRightFormInput = {
	/** An array listing the entities the permissions are granted to. List in order of priority. The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list. */
	entities: Array<KintoneRecordAclPutEntityRightFormInput>;
	/** The filter condition in a query format. For more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article. For more information on the limitations regarding filter conditions, refer to the following section: Limitations If this… */
	filterCond?: string;
};

export type KintoneRecordCommentPostMentionFormInput = {
	/** The code of the user, group or organization that will be mentioned. The maximum number of mentions is 10. Mentioned users will be displayed at the start of the comment text when the API succeeds. When specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/`… */
	code: string;
	/** The type of the mentioned target. - `USER`: User - `GROUP`: Group - `ORGANIZATION`: Department */
	type: 'USER' | 'ORGANIZATION' | 'GROUP';
};

export type KintoneRecordPutUpdateKeyInput = {
	/** The field code of the unique key. Required, if _updateKey_ will be specified. */
	field: string;
	/** The value of the unique key. Required, if _updateKey_ will be specified. */
	value: string;
};

/** The value of a single field when writing a record. **Always an object with a `value` property, never a bare value.** ``` correct: { "fieldCode": { "value": "ABC" } } wrong: { "fieldCode": "ABC" } ``` Sending a bare value returns HTTP 400. `type` is optional; when omitted, the App's field… */
export type KintoneRecordWritableObjectInput =
	| {
			type?: 'CHECK_BOX';
			value: Array<string>;
	  }
	| {
			type?: 'DATE';
			value?: string | null;
	  }
	| {
			type?: 'DATETIME';
			value?: string | null;
	  }
	| {
			type?: 'NUMBER';
			value?: string;
	  }
	| {
			type?: 'RICH_TEXT';
			value?: string;
	  }
	| {
			type?: 'FILE';
			value: Array<KintoneSingleFileSimpleValueInput>;
	  }
	| {
			type?: 'GROUP_SELECT';
			value: Array<KintoneGroupEntitySimpleValueInput>;
	  }
	| {
			type?: 'LINK';
			value?: string;
	  }
	| {
			type?: 'MULTI_LINE_TEXT';
			value?: string;
	  }
	| {
			type?: 'MULTI_SELECT';
			value: Array<string>;
	  }
	| {
			type?: 'ORGANIZATION_SELECT';
			value: Array<KintoneOrganizationEntitySimpleValueInput>;
	  }
	| {
			type?: 'RADIO_BUTTON';
			value?: string;
	  }
	| {
			type?: 'SUBTABLE';
			value?: Array<KintoneSimpleRowWritableValueInput>;
	  }
	| {
			type?: 'SINGLE_LINE_TEXT';
			value?: string;
	  }
	| {
			type?: 'DROP_DOWN';
			value?: string | null;
	  }
	| {
			type?: 'TIME';
			value?: string | null;
	  }
	| {
			type?: 'USER_SELECT';
			value: Array<KintoneUserEntitySimpleValueInput>;
	  };

export type KintoneRecordsPutRecordFormInput = {
	updateKey?: KintoneRecordsPutUpdateKeyInput;
	/** Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article. */
	record?: Record<string, KintoneRecordWritableObjectInput>;
	/** The Record ID of the record to be updated. Required, if `updateKey` will not be specified. If `upsert` is set to `true`: - If the record exists, the record will be updated - If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set… */
	id?: number;
	/** The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked. */
	revision?: number;
};

/** The unique key of the record to be updated. Required, if `id` will not be specified. Fields that can be specified: - Text fields, with the **Prohibit duplicate values** option turned on - Number fields, with the **Prohibit duplicate values** option turned on If `upsert` is set to `true`: - If… */
export type KintoneRecordsPutUpdateKeyInput = {
	/** The field code of the unique key. Required, if `updateKey` will be specified. */
	field: string;
	/** The value of the unique key. Required, if `updateKey` will be specified. */
	value: string;
};

export type KintoneRecordsStatusPutRecordsStatusPutFormRecordInput = {
	/** The Action name of the action to run. If the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System… */
	action: string;
	/** The Record ID. */
	id: number;
	/** The next Assignee. Specify the Assignee's log in name. */
	assignee?: string;
	/** The revision number of the record before updating the status. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified. */
	revision?: number;
};

export type KintoneSearchPostQueryFormInput = {
	/** An array of keywords. Specify between 1 and 20 keywords. Each keyword must be between 1 and 50 characters. The maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded. */
	keywords: Array<string>;
	/** How the search condition is evaluated. Specify one of the following values: - `AND`: Returns data that contains all keywords. - `OR`: Returns data that contains any of the keywords. - `NOT`: Returns data that does not contain the keywords. The search result will be empty if `query` contains no… */
	operator: 'AND' | 'OR' | 'NOT';
};

export type KintoneSearchPostScopeFormInput = {
	/** The log in names of users. The maximum limit is 20 log in names. If `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched. This… */
	codes?: Array<string>;
	/** The type of search scope. Specify one of the following values: - `APP`: Apps - `SPACE`: Spaces - `PEOPLE`: People - `MESSAGE`: Messages Required if `scopes` is specified. */
	scope: 'SPACE' | 'APP' | 'PEOPLE' | 'MESSAGE';
	/** The App IDs or Space IDs. The maximum limit is 20 IDs. If `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched. This parameter cannot be specified if `scopes[].scope` is `PEOPLE` or… */
	ids?: Array<number>;
};

/** One row of a table when writing a record. Include the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted. `value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field. */
export type KintoneSimpleRowWritableValueInput = {
	id?: string;
	value?: Record<string, KintoneRecordWritableObjectInput>;
};

export type KintoneSingleFileSimpleValueInput = {
	size?: string;
	name?: string;
	fileKey: string;
	contentType?: string;
};

export type KintoneSpaceMembersPutMemberFormInput = {
	/** The Space Administration settings of the user. - `true`: The member will be the Administrator of the Space. - `false`: The member will not be the Administrator of the Space. At least 1 Space Administrator is required to be set in the API call. If ignored, this value is false. */
	isAdmin?: boolean;
	/** The "Include Affiliated Departments" settings of the department. - `true`: Affiliated departments will be included. - `false`: Affiliated departments will not be included. If ignored, this value is false. */
	includeSubs?: boolean;
	/** The entity information of the Space member. Guest users cannot be specified. */
	entity: {
		/** The code of the entity. */
		code: string;
		/** The entity type of the Space member. - **USER**: User - **Group**: Group - **ORGANIZATION**: Department */
		type: 'USER' | 'GROUP' | 'ORGANIZATION';
	};
};

export type KintoneSpaceThreadCommentPostFileFormInput = {
	/** A width can be specified if the attachment file is an image. The minimum is 100, and the maximum is 750. If this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is… */
	width?: string;
	/** The fileKey of the attachment file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article. */
	fileKey: string;
};

export type KintoneSpaceThreadCommentPostMentionFormInput = {
	/** The code of the user, group or department that will be mentioned. The maximum number of mentions is 10. The mentioned users will be placed in front of the comment text in the output. */
	code: string;
	/** The entity type of the mentioned target. - **USER**: User - **GROUP**: Group - **ORGANIZATION**: Department */
	type: 'USER' | 'ORGANIZATION' | 'GROUP';
};

export type KintoneTemplateSpacePostMemberFormInput = {
	/** The Space Administration settings of the user. - `true`: The member will be the Administrator of the Space. - `false`: The member will not be the Administrator of the Space. At least 1 Space Administrator is required to be set in the API call. If ignored, this value is `false`. */
	isAdmin?: boolean;
	/** The "**Include Affiliated Departments**" settings of the department. - `true`: Affiliated departments will be included. - `false`: Affiliated departments will not be included. If ignored, this value is `false`. */
	includeSubs?: boolean;
	/** The entity information of the Space member. Guest users cannot be specified. */
	entity: {
		/** The code of the entity. */
		code: string;
		/** The entity type of the Space member. - **USER**: User - **Group**: Group - **ORGANIZATION**: Department */
		type: 'USER' | 'GROUP' | 'ORGANIZATION';
	};
};

export type KintoneUserEntitySimpleValueInput = {
	code: string;
	name?: string;
};

export type KintoneAppAclGetRight = {
	recordImportable?: boolean | null;
	appEditable?: boolean | null;
	recordExportable?: boolean | null;
	recordAddable?: boolean | null;
	recordViewable?: boolean | null;
	recordEditable?: boolean | null;
	includeSubs?: boolean | null;
	recordDeletable?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneAppActionsGetAction = {
	mappings?: Array<
		KintoneAppActionsGetUrlMapping | KintoneAppActionsGetFieldMapping
	> | null;
	entities?: Array<KintoneAppActionsGetEntity> | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	filterCond?: string | null;
	destApp?: {
		app?: (number | string) | null;
		code?: string | null;
	} | null;
};

export type KintoneAppActionsGetEntity = {
	code?: string | null;
	type?: string | null;
};

export type KintoneAppActionsGetFieldMapping = {
	destField?: string | null;
	srcType?: string | null;
	srcField?: string | null;
};

export type KintoneAppActionsGetUrlMapping = {
	destField?: string | null;
	srcType?: string | null;
};

export type KintoneAppCustomizeGetFileContentForm = {
	file?: {
		size?: string | null;
		name?: string | null;
		fileKey?: string | null;
		contentType?: string | null;
	} | null;
	type?: string | null;
};

export type KintoneAppCustomizeGetUrlContentForm = {
	type?: string | null;
	url?: string | null;
};

export type KintoneAppFormFieldsGetCalcFieldForm = {
	noLabel?: boolean | null;
	unit?: string | null;
	expression?: string | null;
	code?: string | null;
	format?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	displayScale?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetCategoryFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintoneAppFormFieldsGetDateFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	unique?: boolean | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetDatetimeFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	unique?: boolean | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetDecimalFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	maxValue?: (number | string) | null;
	defaultValue?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
	minValue?: (number | string) | null;
	unit?: string | null;
	unique?: boolean | null;
	displayScale?: (number | string) | null;
	digit?: boolean | null;
};

export type KintoneAppFormFieldsGetEditorFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetEntityForm = {
	code?: string | null;
	type?: string | null;
};

export type KintoneAppFormFieldsGetFieldMappingForm = {
	relatedField?: string | null;
	field?: string | null;
};

export type KintoneAppFormFieldsGetFileFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	thumbnailSize?: (number | string) | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetGroupFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	openGroup?: boolean | null;
};

export type KintoneAppFormFieldsGetGroupSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetLinkFieldForm = {
	noLabel?: boolean | null;
	protocol?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetLookupFieldForm = {
	noLabel?: boolean | null;
	lookup?: {
		lookupPickerFields?: Array<string> | null;
		relatedKeyField?: string | null;
		relatedApp?: {
			app?: (number | string) | null;
			code?: string | null;
		} | null;
		fieldMappings?: Array<KintoneAppFormFieldsGetFieldMappingForm> | null;
		sort?: string | null;
		filterCond?: string | null;
	} | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetModifiedAtFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneAppFormFieldsGetModifierFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneAppFormFieldsGetMultipleCheckFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Record<string, KintoneAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	align?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetMultipleLineTextFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetMultipleSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Record<string, KintoneAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetOptionForm = {
	index?: (number | string) | null;
	label?: string | null;
};

export type KintoneAppFormFieldsGetOrganizationSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetRecordIdFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneAppFormFieldsGetReferenceTableFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	referenceTable?: {
		condition?: {
			relatedField?: string | null;
			field?: string | null;
		} | null;
		size?: (number | string) | null;
		relatedApp?: {
			app?: (number | string) | null;
			code?: string | null;
		} | null;
		sort?: string | null;
		filterCond?: string | null;
		displayFields?: Array<string> | null;
	} | null;
};

export type KintoneAppFormFieldsGetSingleCheckFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Record<string, KintoneAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	align?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetSingleLineTextFieldForm = {
	noLabel?: boolean | null;
	expression?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetSingleSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Record<string, KintoneAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetStatusAssigneeFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintoneAppFormFieldsGetStatusFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintoneAppFormFieldsGetTableForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	fields?: Record<
		string,
		| KintoneAppFormFieldsGetCalcFieldForm
		| KintoneAppFormFieldsGetCategoryFieldForm
		| KintoneAppFormFieldsGetDateFieldForm
		| KintoneAppFormFieldsGetDatetimeFieldForm
		| KintoneAppFormFieldsGetDecimalFieldForm
		| KintoneAppFormFieldsGetEditorFieldForm
		| KintoneAppFormFieldsGetFileFieldForm
		| KintoneAppFormFieldsGetGroupFieldForm
		| KintoneAppFormFieldsGetGroupSelectFieldForm
		| KintoneAppFormFieldsGetLinkFieldForm
		| KintoneAppFormFieldsGetLookupFieldForm
		| KintoneAppFormFieldsGetModifiedAtFieldForm
		| KintoneAppFormFieldsGetModifierFieldForm
		| KintoneAppFormFieldsGetMultipleCheckFieldForm
		| KintoneAppFormFieldsGetMultipleLineTextFieldForm
		| KintoneAppFormFieldsGetMultipleSelectFieldForm
		| KintoneAppFormFieldsGetOrganizationSelectFieldForm
		| KintoneAppFormFieldsGetRecordIdFieldForm
		| KintoneAppFormFieldsGetReferenceTableFieldForm
		| KintoneAppFormFieldsGetSingleCheckFieldForm
		| KintoneAppFormFieldsGetSingleLineTextFieldForm
		| KintoneAppFormFieldsGetSingleSelectFieldForm
		| KintoneAppFormFieldsGetStatusAssigneeFieldForm
		| KintoneAppFormFieldsGetStatusFieldForm
		| KintoneAppFormFieldsGetTableForm
		| KintoneAppFormFieldsGetTimeFieldForm
		| KintoneAppFormFieldsGetUserSelectFieldForm
	> | null;
	type?: string | null;
};

export type KintoneAppFormFieldsGetTimeFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormFieldsGetUserSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintoneAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneAppFormLayoutGetCalcField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetCreatedAtField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetCreatorField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetDateField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetDatetimeField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetDecimalField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetEditorField = {
	code?: string | null;
	size?: {
		innerHeight?: (number | string) | null;
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetFileField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetGroupRow = {
	layout?: Array<KintoneAppFormLayoutGetRow> | null;
	code?: string | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetHrField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetLabelField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetLinkField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetLookupField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetModifiedAtField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetModifierField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetMultipleCheckField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetMultipleLineTextField = {
	code?: string | null;
	size?: {
		innerHeight?: (number | string) | null;
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetMultipleSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetRecordIdField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetReferenceTableField = {
	code?: string | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetRow = {
	fields?: Array<
		| KintoneAppFormLayoutGetLabelField
		| KintoneAppFormLayoutGetSingleLineTextField
		| KintoneAppFormLayoutGetMultipleLineTextField
		| KintoneAppFormLayoutGetEditorField
		| KintoneAppFormLayoutGetDecimalField
		| KintoneAppFormLayoutGetCalcField
		| KintoneAppFormLayoutGetMultipleCheckField
		| KintoneAppFormLayoutGetSingleCheckField
		| KintoneAppFormLayoutGetSingleSelectField
		| KintoneAppFormLayoutGetMultipleSelectField
		| KintoneAppFormLayoutGetFileField
		| KintoneAppFormLayoutGetDateField
		| KintoneAppFormLayoutGetDatetimeField
		| KintoneAppFormLayoutGetTimeField
		| KintoneAppFormLayoutGetUserSelectField
		| KintoneAppFormLayoutGetLinkField
		| KintoneAppFormLayoutGetLookupField
		| KintoneAppFormLayoutGetReferenceTableField
		| KintoneAppFormLayoutGetSpacerField
		| KintoneAppFormLayoutGetHrField
		| KintoneAppFormLayoutGetRecordIdField
		| KintoneAppFormLayoutGetCreatorField
		| KintoneAppFormLayoutGetCreatedAtField
		| KintoneAppFormLayoutGetModifierField
		| KintoneAppFormLayoutGetModifiedAtField
	> | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetSingleCheckField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetSingleLineTextField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetSingleSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetSpacerField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
		height?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetSubtableRow = {
	code?: string | null;
	fields?: Array<
		| KintoneAppFormLayoutGetLabelField
		| KintoneAppFormLayoutGetSingleLineTextField
		| KintoneAppFormLayoutGetMultipleLineTextField
		| KintoneAppFormLayoutGetEditorField
		| KintoneAppFormLayoutGetDecimalField
		| KintoneAppFormLayoutGetCalcField
		| KintoneAppFormLayoutGetMultipleCheckField
		| KintoneAppFormLayoutGetSingleCheckField
		| KintoneAppFormLayoutGetSingleSelectField
		| KintoneAppFormLayoutGetMultipleSelectField
		| KintoneAppFormLayoutGetFileField
		| KintoneAppFormLayoutGetDateField
		| KintoneAppFormLayoutGetDatetimeField
		| KintoneAppFormLayoutGetTimeField
		| KintoneAppFormLayoutGetUserSelectField
		| KintoneAppFormLayoutGetLinkField
		| KintoneAppFormLayoutGetLookupField
		| KintoneAppFormLayoutGetReferenceTableField
		| KintoneAppFormLayoutGetSpacerField
		| KintoneAppFormLayoutGetHrField
		| KintoneAppFormLayoutGetRecordIdField
		| KintoneAppFormLayoutGetCreatorField
		| KintoneAppFormLayoutGetCreatedAtField
		| KintoneAppFormLayoutGetModifierField
		| KintoneAppFormLayoutGetModifiedAtField
	> | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetTimeField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppFormLayoutGetUserSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintoneAppNotificationsGeneralGetNotification = {
	recordEdited?: boolean | null;
	recordAdded?: boolean | null;
	statusChanged?: boolean | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
	fileImported?: boolean | null;
	commentAdded?: boolean | null;
};

export type KintoneAppNotificationsPerRecordGetNotification = {
	filterCond?: string | null;
	title?: string | null;
	targets?: Array<KintoneAppNotificationsPerRecordGetTarget> | null;
};

export type KintoneAppNotificationsPerRecordGetTarget = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneAppNotificationsReminderGetNotification = {
	timing?:
		| (
				| KintoneAppNotificationsReminderGetTimingRelative
				| KintoneAppNotificationsReminderGetTimingAbsolute
		  )
		| null;
	filterCond?: string | null;
	title?: string | null;
	targets?: Array<KintoneAppNotificationsReminderGetTarget> | null;
};

export type KintoneAppNotificationsReminderGetTarget = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneAppNotificationsReminderGetTimingAbsolute = {
	code?: string | null;
	time?: string | null;
	daysLater?: (number | string) | null;
};

export type KintoneAppNotificationsReminderGetTimingRelative = {
	hoursLater?: (number | string) | null;
	code?: string | null;
	daysLater?: (number | string) | null;
};

export type KintoneAppPluginsGetPluginForm = {
	name?: string | null;
	id?: string | null;
	enabled?: boolean | null;
};

export type KintoneAppReportsGetFieldAggregation = {
	code?: string | null;
	type?: string | null;
};

export type KintoneAppReportsGetGroup = {
	code?: string | null;
};

export type KintoneAppReportsGetGroupDate = {
	code?: string | null;
	per?: string | null;
};

export type KintoneAppReportsGetGroupDateTime = {
	code?: string | null;
	per?: string | null;
};

export type KintoneAppReportsGetGroupTime = {
	code?: string | null;
	per?: string | null;
};

export type KintoneAppReportsGetPeriodDay = {
	time?: string | null;
	every?: string | null;
};

export type KintoneAppReportsGetPeriodHour = {
	every?: string | null;
	minute?: (number | string) | null;
};

export type KintoneAppReportsGetPeriodMonth = {
	dayOfMonth?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintoneAppReportsGetPeriodQuarter = {
	dayOfMonth?: string | null;
	pattern?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintoneAppReportsGetPeriodWeek = {
	dayOfWeek?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintoneAppReportsGetPeriodYear = {
	month?: (number | string) | null;
	dayOfMonth?: (number | string) | null;
	time?: string | null;
	every?: string | null;
};

export type KintoneAppReportsGetRecordAggregation = {
	type?: string | null;
};

export type KintoneAppReportsGetReport = {
	periodicReport?: {
		period?:
			| (
					| KintoneAppReportsGetPeriodYear
					| KintoneAppReportsGetPeriodQuarter
					| KintoneAppReportsGetPeriodMonth
					| KintoneAppReportsGetPeriodWeek
					| KintoneAppReportsGetPeriodDay
					| KintoneAppReportsGetPeriodHour
			  )
			| null;
		active?: boolean | null;
	} | null;
	chartType?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	groups?: Array<
		| KintoneAppReportsGetGroup
		| KintoneAppReportsGetGroupDateTime
		| KintoneAppReportsGetGroupDate
		| KintoneAppReportsGetGroupTime
	> | null;
	id?: (number | string) | null;
	filterCond?: string | null;
	aggregations?: Array<
		KintoneAppReportsGetRecordAggregation | KintoneAppReportsGetFieldAggregation
	> | null;
	sorts?: Array<KintoneAppReportsGetSort> | null;
};

export type KintoneAppReportsGetReportWithChartMode = {
	periodicReport?: {
		period?:
			| (
					| KintoneAppReportsGetPeriodYear
					| KintoneAppReportsGetPeriodQuarter
					| KintoneAppReportsGetPeriodMonth
					| KintoneAppReportsGetPeriodWeek
					| KintoneAppReportsGetPeriodDay
					| KintoneAppReportsGetPeriodHour
			  )
			| null;
		active?: boolean | null;
	} | null;
	chartType?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	groups?: Array<
		| KintoneAppReportsGetGroup
		| KintoneAppReportsGetGroupDateTime
		| KintoneAppReportsGetGroupDate
		| KintoneAppReportsGetGroupTime
	> | null;
	id?: (number | string) | null;
	chartMode?: string | null;
	filterCond?: string | null;
	aggregations?: Array<
		KintoneAppReportsGetRecordAggregation | KintoneAppReportsGetFieldAggregation
	> | null;
	sorts?: Array<KintoneAppReportsGetSort> | null;
};

export type KintoneAppReportsGetSort = {
	by?: string | null;
	order?: string | null;
};

export type KintoneAppSettingsGetIconFileForm = {
	file?: {
		size?: string | null;
		name?: string | null;
		fileKey?: string | null;
		contentType?: string | null;
	} | null;
	type?: string | null;
};

export type KintoneAppSettingsGetIconPresetForm = {
	type?: string | null;
	key?: string | null;
};

export type KintoneAppSettingsGetNumberPrecision = {
	roundingMode?: string | null;
	decimalPlaces?: string | null;
	digits?: string | null;
};

export type KintoneAppSettingsGetTitleField = {
	code?: string | null;
	selectionMode?: string | null;
};

export type KintoneAppStatusGetActionForm = {
	name?: string | null;
	executableUser?: {
		entities?: Array<KintoneAppStatusGetExecutableUserEntityForm> | null;
	} | null;
	from?: string | null;
	to?: string | null;
	filterCond?: string | null;
	type?: string | null;
};

export type KintoneAppStatusGetAssigneeEntityForm = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneAppStatusGetExecutableUserEntityForm = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneAppStatusGetStateForm = {
	instructions?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	assignee?: {
		entities?: Array<KintoneAppStatusGetAssigneeEntityForm> | null;
		type?: string | null;
	} | null;
};

export type KintoneAppViewsGetBuiltinCalendarViewOutputForm = {
	date?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	title?: string | null;
	type?: string | null;
	filterCond?: string | null;
	builtinType?: string | null;
};

export type KintoneAppViewsGetBuiltinListViewOutputForm = {
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	fields?: Array<string> | null;
	type?: string | null;
	filterCond?: string | null;
	builtinType?: string | null;
};

export type KintoneAppViewsGetCalendarViewOutputForm = {
	date?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	title?: string | null;
	type?: string | null;
	filterCond?: string | null;
};

export type KintoneAppViewsGetCustomViewOutputForm = {
	pager?: boolean | null;
	name?: string | null;
	index?: (number | string) | null;
	html?: string | null;
	id?: (number | string) | null;
	sort?: string | null;
	type?: string | null;
	filterCond?: string | null;
	device?: string | null;
};

export type KintoneAppViewsGetListViewOutputForm = {
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	fields?: Array<string> | null;
	type?: string | null;
	filterCond?: string | null;
};

export type KintoneAppsGetAppWithSpaceIdForm = {
	threadId?: string | null;
	spaceId?: string | null;
	createdAt?: string | null;
	creator?: {
		code?: string | null;
		name?: string | null;
	} | null;
	code?: string | null;
	modifiedAt?: string | null;
	appId?: string | null;
	modifier?: {
		code?: string | null;
		name?: string | null;
	} | null;
	name?: string | null;
	description?: string | null;
};

export type KintoneAppsStatisticsGetAppForm = {
	fieldCount?: (number | string) | null;
	creator?: {
		code?: string | null;
		name?: string | null;
	} | null;
	customized?: boolean | null;
	modifiedAt?: string | null;
	recordCount?: (number | string) | null;
	modifier?: {
		code?: string | null;
		name?: string | null;
	} | null;
	apiTokenCount?: (number | string) | null;
	space?: {
		name?: string | null;
		id?: (number | string) | null;
	} | null;
	recordUpdatedAt?: string | null;
	createdAt?: string | null;
	webhookCount?: (number | string) | null;
	dailyRequestCount?: (number | string) | null;
	appGroup?: string | null;
	storageUsage?: (number | string) | null;
	name?: string | null;
	id?: (number | string) | null;
	status?: string | null;
};

export type KintoneBulkRequestPostRecordAssigneesPutOutputForm = {
	revision?: string | null;
};

export type KintoneBulkRequestPostRecordBean = {
	id?: (number | string) | null;
	revision?: string | null;
};

export type KintoneBulkRequestPostRecordPostOutputForm = {
	id?: (number | string) | null;
	revision?: string | null;
};

export type KintoneBulkRequestPostRecordPutOutputForm = {
	revision?: string | null;
};

export type KintoneBulkRequestPostRecordStatusPutOutputForm = {
	revision?: string | null;
};

export type KintoneBulkRequestPostRecordsDeleteOutputForm = KintoneJsonValue;

export type KintoneBulkRequestPostRecordsPostOutputForm = {
	ids?: Array<number | string> | null;
	revisions?: Array<number | string> | null;
};

export type KintoneBulkRequestPostRecordsPutOutputForm = {
	records?:
		| (
				| Array<KintoneBulkRequestPostRecordBean>
				| Array<KintoneBulkRequestPostUpsertRecordBean>
		  )
		| null;
};

export type KintoneBulkRequestPostRecordsStatusPutOutputForm = {
	records?: Array<KintoneBulkRequestPostRecordsStatusPutOutputFormRecord> | null;
};

export type KintoneBulkRequestPostRecordsStatusPutOutputFormRecord = {
	id?: (number | string) | null;
	revision?: string | null;
};

export type KintoneBulkRequestPostUpsertRecordBean = {
	id?: (number | string) | null;
	operation?: string | null;
	revision?: string | null;
};

/** Calculated */
export type KintoneCalcSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Categories */
export type KintoneCategorySimpleValue = {
	type?: string | null;
	value?: Array<string> | null;
};

/** Check box */
export type KintoneCheckBoxSimpleValue = {
	type?: string | null;
	value?: Array<string> | null;
};

/** Created datetime */
export type KintoneCreatedTimeSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Created by */
export type KintoneCreatorSimpleValue = {
	type?: string | null;
	value?: KintoneUserEntitySimpleValue | null;
};

/** Date */
export type KintoneDateSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Date and time */
export type KintoneDatetimeSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Number */
export type KintoneDecimalSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Rich text */
export type KintoneEditorSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneFieldAclGetEntityRight = {
	accessibility?: string | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneFieldAclGetRight = {
	code?: string | null;
	entities?: Array<KintoneFieldAclGetEntityRight> | null;
};

/** Attachment */
export type KintoneFileSimpleValue = {
	type?: string | null;
	value?: Array<KintoneSingleFileSimpleValue> | null;
};

export type KintoneFormGetBultinProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneFormGetCalcSimpleProperties = {
	noLabel?: boolean | null;
	unit?: string | null;
	expression?: string | null;
	code?: string | null;
	format?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	displayScale?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintoneFormGetDateSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetDatetimeSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetDecimalSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	maxValue?: (number | string) | null;
	defaultValue?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
	minValue?: (number | string) | null;
	unit?: string | null;
	unique?: boolean | null;
	displayScale?: (number | string) | null;
	digit?: boolean | null;
};

export type KintoneFormGetEditorSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetFileSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetGroupSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetLabelProperties = {
	label?: string | null;
	type?: string | null;
};

export type KintoneFormGetLayoutProperties = {
	type?: string | null;
};

export type KintoneFormGetLinkSimpleProperties = {
	noLabel?: boolean | null;
	protocol?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	required?: boolean | null;
};

export type KintoneFormGetLookupSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	relatedApp?: (number | string) | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetMultipleLineTextSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetMultipleSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Array<string> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetOrganizationSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetReferenceTableLayoutProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	relatedApp?: (number | string) | null;
	label?: string | null;
	type?: string | null;
};

export type KintoneFormGetSingleLineTextSimpleProperties = {
	noLabel?: boolean | null;
	expression?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintoneFormGetSingleSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Array<string> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetSpacerProperties = {
	elementId?: string | null;
	type?: string | null;
};

export type KintoneFormGetSubTableLayoutProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	fields?: Array<
		| KintoneFormGetLayoutProperties
		| KintoneFormGetLabelProperties
		| KintoneFormGetBultinProperties
		| KintoneFormGetCalcSimpleProperties
		| KintoneFormGetDateSimpleProperties
		| KintoneFormGetDatetimeSimpleProperties
		| KintoneFormGetDecimalSimpleProperties
		| KintoneFormGetEditorSimpleProperties
		| KintoneFormGetFileSimpleProperties
		| KintoneFormGetLinkSimpleProperties
		| KintoneFormGetMultipleLineTextSimpleProperties
		| KintoneFormGetMultipleSelectSimpleProperties
		| KintoneFormGetSingleLineTextSimpleProperties
		| KintoneFormGetSingleSelectSimpleProperties
		| KintoneFormGetTimeSimpleProperties
		| KintoneFormGetUserSelectSimpleProperties
		| KintoneFormGetOrganizationSelectSimpleProperties
		| KintoneFormGetGroupSelectSimpleProperties
		| KintoneFormGetLookupSimpleProperties
		| KintoneFormGetReferenceTableLayoutProperties
		| KintoneFormGetSubTableLayoutProperties
		| KintoneFormGetSpacerProperties
	> | null;
	type?: string | null;
};

export type KintoneFormGetTimeSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneFormGetUserSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintoneGroupEntitySimpleValue = {
	code?: string | null;
	name?: string | null;
};

/** Group Selection */
export type KintoneGroupSelectSimpleValue = {
	type?: string | null;
	value?: Array<KintoneGroupEntitySimpleValue> | null;
};

/** Link */
export type KintoneLinkSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Updated datetime */
export type KintoneModifiedAtSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Updated by */
export type KintoneModifierSimpleValue = {
	type?: string | null;
	value?: {
		code?: string | null;
		name?: string | null;
	} | null;
};

/** Text area */
export type KintoneMultipleLineTextSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Multi-choice */
export type KintoneMultipleSelectSimpleValue = {
	type?: string | null;
	value?: Array<string> | null;
};

export type KintoneOrganizationEntitySimpleValue = {
	code?: string | null;
	name?: string | null;
};

/** Department Selection */
export type KintoneOrganizationSelectSimpleValue = {
	type?: string | null;
	value?: Array<KintoneOrganizationEntitySimpleValue> | null;
};

export type KintonePluginAppsGetAppDto = {
	name?: string | null;
	id?: string | null;
};

export type KintonePluginsGetPluginDto = {
	isMarketPlugin?: boolean | null;
	name?: string | null;
	description?: string | null;
	id?: string | null;
	version?: string | null;
};

export type KintonePluginsRequiredGetPluginDto = {
	isMarketPlugin?: boolean | null;
	name?: string | null;
	id?: string | null;
};

export type KintonePreviewAppAclGetRight = {
	recordImportable?: boolean | null;
	appEditable?: boolean | null;
	recordExportable?: boolean | null;
	recordAddable?: boolean | null;
	recordViewable?: boolean | null;
	recordEditable?: boolean | null;
	includeSubs?: boolean | null;
	recordDeletable?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppActionsGetAction = {
	mappings?: Array<
		| KintonePreviewAppActionsGetUrlMapping
		| KintonePreviewAppActionsGetFieldMapping
	> | null;
	entities?: Array<KintonePreviewAppActionsGetEntity> | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	filterCond?: string | null;
	destApp?: {
		app?: (number | string) | null;
		code?: string | null;
	} | null;
};

export type KintonePreviewAppActionsGetEntity = {
	code?: string | null;
	type?: string | null;
};

export type KintonePreviewAppActionsGetFieldMapping = {
	destField?: string | null;
	srcType?: string | null;
	srcField?: string | null;
};

export type KintonePreviewAppActionsGetUrlMapping = {
	destField?: string | null;
	srcType?: string | null;
};

export type KintonePreviewAppActionsPutActionResult = {
	id?: (number | string) | null;
};

export type KintonePreviewAppCustomizeGetFileContentForm = {
	file?: {
		size?: string | null;
		name?: string | null;
		fileKey?: string | null;
		contentType?: string | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppCustomizeGetUrlContentForm = {
	type?: string | null;
	url?: string | null;
};

export type KintonePreviewAppDeployGetAppForm = {
	app?: (number | string) | null;
	status?: string | null;
};

export type KintonePreviewAppFormFieldsGetCalcFieldForm = {
	noLabel?: boolean | null;
	unit?: string | null;
	expression?: string | null;
	code?: string | null;
	format?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	displayScale?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetCategoryFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetDateFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	unique?: boolean | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetDatetimeFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	unique?: boolean | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetDecimalFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	maxValue?: (number | string) | null;
	defaultValue?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
	minValue?: (number | string) | null;
	unit?: string | null;
	unique?: boolean | null;
	displayScale?: (number | string) | null;
	digit?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetEditorFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetEntityForm = {
	code?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormFieldsGetFieldMappingForm = {
	relatedField?: string | null;
	field?: string | null;
};

export type KintonePreviewAppFormFieldsGetFileFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	thumbnailSize?: (number | string) | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetGroupFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	openGroup?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetGroupSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetLinkFieldForm = {
	noLabel?: boolean | null;
	protocol?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetLookupFieldForm = {
	noLabel?: boolean | null;
	lookup?: {
		lookupPickerFields?: Array<string> | null;
		relatedKeyField?: string | null;
		relatedApp?: {
			app?: (number | string) | null;
			code?: string | null;
		} | null;
		fieldMappings?: Array<KintonePreviewAppFormFieldsGetFieldMappingForm> | null;
		sort?: string | null;
		filterCond?: string | null;
	} | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetModifiedAtFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormFieldsGetModifierFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormFieldsGetMultipleCheckFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Record<string, KintonePreviewAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	align?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetMultipleLineTextFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetMultipleSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Record<string, KintonePreviewAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetOptionForm = {
	index?: (number | string) | null;
	label?: string | null;
};

export type KintonePreviewAppFormFieldsGetOrganizationSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetRecordIdFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormFieldsGetReferenceTableFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	referenceTable?: {
		condition?: {
			relatedField?: string | null;
			field?: string | null;
		} | null;
		size?: (number | string) | null;
		relatedApp?: {
			app?: (number | string) | null;
			code?: string | null;
		} | null;
		sort?: string | null;
		filterCond?: string | null;
		displayFields?: Array<string> | null;
	} | null;
};

export type KintonePreviewAppFormFieldsGetSingleCheckFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Record<string, KintonePreviewAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	align?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetSingleLineTextFieldForm = {
	noLabel?: boolean | null;
	expression?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetSingleSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Record<string, KintonePreviewAppFormFieldsGetOptionForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetStatusAssigneeFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetStatusFieldForm = {
	code?: string | null;
	label?: string | null;
	type?: string | null;
	enabled?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetTableForm = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	fields?: Record<
		string,
		| KintonePreviewAppFormFieldsGetCalcFieldForm
		| KintonePreviewAppFormFieldsGetCategoryFieldForm
		| KintonePreviewAppFormFieldsGetDateFieldForm
		| KintonePreviewAppFormFieldsGetDatetimeFieldForm
		| KintonePreviewAppFormFieldsGetDecimalFieldForm
		| KintonePreviewAppFormFieldsGetEditorFieldForm
		| KintonePreviewAppFormFieldsGetFileFieldForm
		| KintonePreviewAppFormFieldsGetGroupFieldForm
		| KintonePreviewAppFormFieldsGetGroupSelectFieldForm
		| KintonePreviewAppFormFieldsGetLinkFieldForm
		| KintonePreviewAppFormFieldsGetLookupFieldForm
		| KintonePreviewAppFormFieldsGetModifiedAtFieldForm
		| KintonePreviewAppFormFieldsGetModifierFieldForm
		| KintonePreviewAppFormFieldsGetMultipleCheckFieldForm
		| KintonePreviewAppFormFieldsGetMultipleLineTextFieldForm
		| KintonePreviewAppFormFieldsGetMultipleSelectFieldForm
		| KintonePreviewAppFormFieldsGetOrganizationSelectFieldForm
		| KintonePreviewAppFormFieldsGetRecordIdFieldForm
		| KintonePreviewAppFormFieldsGetReferenceTableFieldForm
		| KintonePreviewAppFormFieldsGetSingleCheckFieldForm
		| KintonePreviewAppFormFieldsGetSingleLineTextFieldForm
		| KintonePreviewAppFormFieldsGetSingleSelectFieldForm
		| KintonePreviewAppFormFieldsGetStatusAssigneeFieldForm
		| KintonePreviewAppFormFieldsGetStatusFieldForm
		| KintonePreviewAppFormFieldsGetTableForm
		| KintonePreviewAppFormFieldsGetTimeFieldForm
		| KintonePreviewAppFormFieldsGetUserSelectFieldForm
	> | null;
	type?: string | null;
};

export type KintonePreviewAppFormFieldsGetTimeFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultNowValue?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormFieldsGetUserSelectFieldForm = {
	noLabel?: boolean | null;
	code?: string | null;
	entities?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	defaultValue?: Array<KintonePreviewAppFormFieldsGetEntityForm> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewAppFormLayoutGetCalcField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetCreatedAtField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetCreatorField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetDateField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetDatetimeField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetDecimalField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetEditorField = {
	code?: string | null;
	size?: {
		innerHeight?: (number | string) | null;
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetFileField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetGroupRow = {
	layout?: Array<KintonePreviewAppFormLayoutGetRow> | null;
	code?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetHrField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetLabelField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetLinkField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetLookupField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetModifiedAtField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetModifierField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetMultipleCheckField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetMultipleLineTextField = {
	code?: string | null;
	size?: {
		innerHeight?: (number | string) | null;
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetMultipleSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetRecordIdField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetReferenceTableField = {
	code?: string | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetRow = {
	fields?: Array<
		| KintonePreviewAppFormLayoutGetLabelField
		| KintonePreviewAppFormLayoutGetSingleLineTextField
		| KintonePreviewAppFormLayoutGetMultipleLineTextField
		| KintonePreviewAppFormLayoutGetEditorField
		| KintonePreviewAppFormLayoutGetDecimalField
		| KintonePreviewAppFormLayoutGetCalcField
		| KintonePreviewAppFormLayoutGetMultipleCheckField
		| KintonePreviewAppFormLayoutGetSingleCheckField
		| KintonePreviewAppFormLayoutGetSingleSelectField
		| KintonePreviewAppFormLayoutGetMultipleSelectField
		| KintonePreviewAppFormLayoutGetFileField
		| KintonePreviewAppFormLayoutGetDateField
		| KintonePreviewAppFormLayoutGetDatetimeField
		| KintonePreviewAppFormLayoutGetTimeField
		| KintonePreviewAppFormLayoutGetUserSelectField
		| KintonePreviewAppFormLayoutGetLinkField
		| KintonePreviewAppFormLayoutGetLookupField
		| KintonePreviewAppFormLayoutGetReferenceTableField
		| KintonePreviewAppFormLayoutGetSpacerField
		| KintonePreviewAppFormLayoutGetHrField
		| KintonePreviewAppFormLayoutGetRecordIdField
		| KintonePreviewAppFormLayoutGetCreatorField
		| KintonePreviewAppFormLayoutGetCreatedAtField
		| KintonePreviewAppFormLayoutGetModifierField
		| KintonePreviewAppFormLayoutGetModifiedAtField
	> | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetSingleCheckField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetSingleLineTextField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetSingleSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetSpacerField = {
	elementId?: string | null;
	size?: {
		width?: (number | string) | null;
		height?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetSubtableRow = {
	code?: string | null;
	fields?: Array<
		| KintonePreviewAppFormLayoutGetLabelField
		| KintonePreviewAppFormLayoutGetSingleLineTextField
		| KintonePreviewAppFormLayoutGetMultipleLineTextField
		| KintonePreviewAppFormLayoutGetEditorField
		| KintonePreviewAppFormLayoutGetDecimalField
		| KintonePreviewAppFormLayoutGetCalcField
		| KintonePreviewAppFormLayoutGetMultipleCheckField
		| KintonePreviewAppFormLayoutGetSingleCheckField
		| KintonePreviewAppFormLayoutGetSingleSelectField
		| KintonePreviewAppFormLayoutGetMultipleSelectField
		| KintonePreviewAppFormLayoutGetFileField
		| KintonePreviewAppFormLayoutGetDateField
		| KintonePreviewAppFormLayoutGetDatetimeField
		| KintonePreviewAppFormLayoutGetTimeField
		| KintonePreviewAppFormLayoutGetUserSelectField
		| KintonePreviewAppFormLayoutGetLinkField
		| KintonePreviewAppFormLayoutGetLookupField
		| KintonePreviewAppFormLayoutGetReferenceTableField
		| KintonePreviewAppFormLayoutGetSpacerField
		| KintonePreviewAppFormLayoutGetHrField
		| KintonePreviewAppFormLayoutGetRecordIdField
		| KintonePreviewAppFormLayoutGetCreatorField
		| KintonePreviewAppFormLayoutGetCreatedAtField
		| KintonePreviewAppFormLayoutGetModifierField
		| KintonePreviewAppFormLayoutGetModifiedAtField
	> | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetTimeField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppFormLayoutGetUserSelectField = {
	code?: string | null;
	size?: {
		width?: (number | string) | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppNotificationsGeneralGetNotification = {
	recordEdited?: boolean | null;
	recordAdded?: boolean | null;
	statusChanged?: boolean | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
	fileImported?: boolean | null;
	commentAdded?: boolean | null;
};

export type KintonePreviewAppNotificationsPerRecordGetNotification = {
	filterCond?: string | null;
	title?: string | null;
	targets?: Array<KintonePreviewAppNotificationsPerRecordGetTarget> | null;
};

export type KintonePreviewAppNotificationsPerRecordGetTarget = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppNotificationsReminderGetNotification = {
	timing?:
		| (
				| KintonePreviewAppNotificationsReminderGetTimingRelative
				| KintonePreviewAppNotificationsReminderGetTimingAbsolute
		  )
		| null;
	filterCond?: string | null;
	title?: string | null;
	targets?: Array<KintonePreviewAppNotificationsReminderGetTarget> | null;
};

export type KintonePreviewAppNotificationsReminderGetTarget = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppNotificationsReminderGetTimingAbsolute = {
	code?: string | null;
	time?: string | null;
	daysLater?: (number | string) | null;
};

export type KintonePreviewAppNotificationsReminderGetTimingRelative = {
	hoursLater?: (number | string) | null;
	code?: string | null;
	daysLater?: (number | string) | null;
};

export type KintonePreviewAppPluginsGetPluginForm = {
	name?: string | null;
	id?: string | null;
	enabled?: boolean | null;
};

export type KintonePreviewAppReportsGetFieldAggregation = {
	code?: string | null;
	type?: string | null;
};

export type KintonePreviewAppReportsGetGroup = {
	code?: string | null;
};

export type KintonePreviewAppReportsGetGroupDate = {
	code?: string | null;
	per?: string | null;
};

export type KintonePreviewAppReportsGetGroupDateTime = {
	code?: string | null;
	per?: string | null;
};

export type KintonePreviewAppReportsGetGroupTime = {
	code?: string | null;
	per?: string | null;
};

export type KintonePreviewAppReportsGetPeriodDay = {
	time?: string | null;
	every?: string | null;
};

export type KintonePreviewAppReportsGetPeriodHour = {
	every?: string | null;
	minute?: (number | string) | null;
};

export type KintonePreviewAppReportsGetPeriodMonth = {
	dayOfMonth?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintonePreviewAppReportsGetPeriodQuarter = {
	dayOfMonth?: string | null;
	pattern?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintonePreviewAppReportsGetPeriodWeek = {
	dayOfWeek?: string | null;
	time?: string | null;
	every?: string | null;
};

export type KintonePreviewAppReportsGetPeriodYear = {
	month?: (number | string) | null;
	dayOfMonth?: (number | string) | null;
	time?: string | null;
	every?: string | null;
};

export type KintonePreviewAppReportsGetRecordAggregation = {
	type?: string | null;
};

export type KintonePreviewAppReportsGetReport = {
	periodicReport?: {
		period?:
			| (
					| KintonePreviewAppReportsGetPeriodYear
					| KintonePreviewAppReportsGetPeriodQuarter
					| KintonePreviewAppReportsGetPeriodMonth
					| KintonePreviewAppReportsGetPeriodWeek
					| KintonePreviewAppReportsGetPeriodDay
					| KintonePreviewAppReportsGetPeriodHour
			  )
			| null;
		active?: boolean | null;
	} | null;
	chartType?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	groups?: Array<
		| KintonePreviewAppReportsGetGroup
		| KintonePreviewAppReportsGetGroupDateTime
		| KintonePreviewAppReportsGetGroupDate
		| KintonePreviewAppReportsGetGroupTime
	> | null;
	id?: (number | string) | null;
	filterCond?: string | null;
	aggregations?: Array<
		| KintonePreviewAppReportsGetRecordAggregation
		| KintonePreviewAppReportsGetFieldAggregation
	> | null;
	sorts?: Array<KintonePreviewAppReportsGetSort> | null;
};

export type KintonePreviewAppReportsGetReportWithChartMode = {
	periodicReport?: {
		period?:
			| (
					| KintonePreviewAppReportsGetPeriodYear
					| KintonePreviewAppReportsGetPeriodQuarter
					| KintonePreviewAppReportsGetPeriodMonth
					| KintonePreviewAppReportsGetPeriodWeek
					| KintonePreviewAppReportsGetPeriodDay
					| KintonePreviewAppReportsGetPeriodHour
			  )
			| null;
		active?: boolean | null;
	} | null;
	chartType?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	groups?: Array<
		| KintonePreviewAppReportsGetGroup
		| KintonePreviewAppReportsGetGroupDateTime
		| KintonePreviewAppReportsGetGroupDate
		| KintonePreviewAppReportsGetGroupTime
	> | null;
	id?: (number | string) | null;
	chartMode?: string | null;
	filterCond?: string | null;
	aggregations?: Array<
		| KintonePreviewAppReportsGetRecordAggregation
		| KintonePreviewAppReportsGetFieldAggregation
	> | null;
	sorts?: Array<KintonePreviewAppReportsGetSort> | null;
};

export type KintonePreviewAppReportsGetSort = {
	by?: string | null;
	order?: string | null;
};

export type KintonePreviewAppReportsPutReportResult = {
	id?: (number | string) | null;
};

export type KintonePreviewAppSettingsGetIconFileForm = {
	file?: {
		size?: string | null;
		name?: string | null;
		fileKey?: string | null;
		contentType?: string | null;
	} | null;
	type?: string | null;
};

export type KintonePreviewAppSettingsGetIconPresetForm = {
	type?: string | null;
	key?: string | null;
};

export type KintonePreviewAppSettingsGetNumberPrecision = {
	roundingMode?: string | null;
	decimalPlaces?: string | null;
	digits?: string | null;
};

export type KintonePreviewAppSettingsGetTitleField = {
	code?: string | null;
	selectionMode?: string | null;
};

export type KintonePreviewAppStatusGetActionForm = {
	name?: string | null;
	executableUser?: {
		entities?: Array<KintonePreviewAppStatusGetExecutableUserEntityForm> | null;
	} | null;
	from?: string | null;
	to?: string | null;
	filterCond?: string | null;
	type?: string | null;
};

export type KintonePreviewAppStatusGetAssigneeEntityForm = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppStatusGetExecutableUserEntityForm = {
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppStatusGetStateForm = {
	instructions?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	assignee?: {
		entities?: Array<KintonePreviewAppStatusGetAssigneeEntityForm> | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewAppViewsGetBuiltinCalendarViewOutputForm = {
	date?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	title?: string | null;
	type?: string | null;
	filterCond?: string | null;
	builtinType?: string | null;
};

export type KintonePreviewAppViewsGetBuiltinListViewOutputForm = {
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	fields?: Array<string> | null;
	type?: string | null;
	filterCond?: string | null;
	builtinType?: string | null;
};

export type KintonePreviewAppViewsGetCalendarViewOutputForm = {
	date?: string | null;
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	title?: string | null;
	type?: string | null;
	filterCond?: string | null;
};

export type KintonePreviewAppViewsGetCustomViewOutputForm = {
	pager?: boolean | null;
	name?: string | null;
	index?: (number | string) | null;
	html?: string | null;
	id?: (number | string) | null;
	sort?: string | null;
	type?: string | null;
	filterCond?: string | null;
	device?: string | null;
};

export type KintonePreviewAppViewsGetListViewOutputForm = {
	name?: string | null;
	index?: (number | string) | null;
	id?: (number | string) | null;
	sort?: string | null;
	fields?: Array<string> | null;
	type?: string | null;
	filterCond?: string | null;
};

export type KintonePreviewAppViewsPutResult = {
	id?: (number | string) | null;
};

export type KintonePreviewFieldAclGetEntityRight = {
	accessibility?: string | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewFieldAclGetRight = {
	code?: string | null;
	entities?: Array<KintonePreviewFieldAclGetEntityRight> | null;
};

export type KintonePreviewFormGetBultinProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewFormGetCalcSimpleProperties = {
	noLabel?: boolean | null;
	unit?: string | null;
	expression?: string | null;
	code?: string | null;
	format?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	displayScale?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetDateSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetDatetimeSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetDecimalSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	maxValue?: (number | string) | null;
	defaultValue?: string | null;
	unitPosition?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
	minValue?: (number | string) | null;
	unit?: string | null;
	unique?: boolean | null;
	displayScale?: (number | string) | null;
	digit?: boolean | null;
};

export type KintonePreviewFormGetEditorSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetFileSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetGroupSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetLabelProperties = {
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewFormGetLayoutProperties = {
	type?: string | null;
};

export type KintonePreviewFormGetLinkSimpleProperties = {
	noLabel?: boolean | null;
	protocol?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetLookupSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	relatedApp?: (number | string) | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetMultipleLineTextSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetMultipleSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: Array<string> | null;
	options?: Array<string> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetOrganizationSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetReferenceTableLayoutProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	relatedApp?: (number | string) | null;
	label?: string | null;
	type?: string | null;
};

export type KintonePreviewFormGetSingleLineTextSimpleProperties = {
	noLabel?: boolean | null;
	expression?: string | null;
	code?: string | null;
	defaultValue?: string | null;
	minLength?: (number | string) | null;
	unique?: boolean | null;
	label?: string | null;
	type?: string | null;
	maxLength?: (number | string) | null;
	hideExpression?: boolean | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetSingleSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	options?: Array<string> | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetSpacerProperties = {
	elementId?: string | null;
	type?: string | null;
};

export type KintonePreviewFormGetSubTableLayoutProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	fields?: Array<
		| KintonePreviewFormGetLayoutProperties
		| KintonePreviewFormGetLabelProperties
		| KintonePreviewFormGetBultinProperties
		| KintonePreviewFormGetCalcSimpleProperties
		| KintonePreviewFormGetDateSimpleProperties
		| KintonePreviewFormGetDatetimeSimpleProperties
		| KintonePreviewFormGetDecimalSimpleProperties
		| KintonePreviewFormGetEditorSimpleProperties
		| KintonePreviewFormGetFileSimpleProperties
		| KintonePreviewFormGetLinkSimpleProperties
		| KintonePreviewFormGetMultipleLineTextSimpleProperties
		| KintonePreviewFormGetMultipleSelectSimpleProperties
		| KintonePreviewFormGetSingleLineTextSimpleProperties
		| KintonePreviewFormGetSingleSelectSimpleProperties
		| KintonePreviewFormGetTimeSimpleProperties
		| KintonePreviewFormGetUserSelectSimpleProperties
		| KintonePreviewFormGetOrganizationSelectSimpleProperties
		| KintonePreviewFormGetGroupSelectSimpleProperties
		| KintonePreviewFormGetLookupSimpleProperties
		| KintonePreviewFormGetReferenceTableLayoutProperties
		| KintonePreviewFormGetSubTableLayoutProperties
		| KintonePreviewFormGetSpacerProperties
	> | null;
	type?: string | null;
};

export type KintonePreviewFormGetTimeSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	defaultValue?: string | null;
	defaultExpression?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewFormGetUserSelectSimpleProperties = {
	noLabel?: boolean | null;
	code?: string | null;
	label?: string | null;
	type?: string | null;
	required?: boolean | null;
};

export type KintonePreviewRecordAclGetEntityRight = {
	viewable?: boolean | null;
	editable?: boolean | null;
	deletable?: boolean | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintonePreviewRecordAclGetRight = {
	entities?: Array<KintonePreviewRecordAclGetEntityRight> | null;
	filterCond?: string | null;
};

/** Radio button */
export type KintoneRadioButtonSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Record ID */
export type KintoneRawRecordIdSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneRecordAclGetEntityRight = {
	viewable?: boolean | null;
	editable?: boolean | null;
	deletable?: boolean | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneRecordAclGetRight = {
	entities?: Array<KintoneRecordAclGetEntityRight> | null;
	filterCond?: string | null;
};

export type KintoneRecordCommentsGetCommentOutputForm = {
	createdAt?: string | null;
	creator?: {
		code?: string | null;
		name?: string | null;
	} | null;
	mentions?: Array<KintoneRecordCommentsGetMentionOutputForm> | null;
	id?: (number | string) | null;
	text?: string | null;
};

export type KintoneRecordCommentsGetMentionOutputForm = {
	code?: string | null;
	type?: string | null;
};

/** Record number */
export type KintoneRecordIdSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneRecordObject =
	| KintoneCalcSimpleValue
	| KintoneCategorySimpleValue
	| KintoneCheckBoxSimpleValue
	| KintoneCreatedTimeSimpleValue
	| KintoneCreatorSimpleValue
	| KintoneDateSimpleValue
	| KintoneDatetimeSimpleValue
	| KintoneDecimalSimpleValue
	| KintoneEditorSimpleValue
	| KintoneFileSimpleValue
	| KintoneGroupSelectSimpleValue
	| KintoneLinkSimpleValue
	| KintoneModifiedAtSimpleValue
	| KintoneModifierSimpleValue
	| KintoneMultipleLineTextSimpleValue
	| KintoneMultipleSelectSimpleValue
	| KintoneOrganizationSelectSimpleValue
	| KintoneRadioButtonSimpleValue
	| KintoneRawRecordIdSimpleValue
	| KintoneRecordIdSimpleValue
	| KintoneRevisionSimpleValue
	| KintoneSimpleTableValue
	| KintoneSingleLineTextSimpleValue
	| KintoneSingleSelectSimpleValue
	| KintoneStatusAssigneeSimpleValue
	| KintoneStatusSimpleValue
	| KintoneTimeSimpleValue
	| KintoneUserSelectSimpleValue;

export type KintoneRecordsAclEvaluateGetField = {
	viewable?: boolean | null;
	editable?: boolean | null;
};

export type KintoneRecordsAclEvaluateGetRight = {
	record?: {
		viewable?: boolean | null;
		editable?: boolean | null;
		deletable?: boolean | null;
	} | null;
	id?: (number | string) | null;
	fields?: Record<string, KintoneRecordsAclEvaluateGetField> | null;
};

export type KintoneRecordsPutRecordBean = {
	id?: (number | string) | null;
	revision?: string | null;
};

export type KintoneRecordsPutUpsertRecordBean = {
	id?: (number | string) | null;
	operation?: string | null;
	revision?: string | null;
};

export type KintoneRecordsStatusPutRecordsStatusPutOutputFormRecord = {
	id?: (number | string) | null;
	revision?: string | null;
};

/** Revision */
export type KintoneRevisionSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneSearchPostField = {
	code?: string | null;
	label?: string | null;
};

export type KintoneSearchPostHit = {
	messageComment?: {
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		recipient?: {
			code?: string | null;
			name?: string | null;
		} | null;
		commentId?: string | null;
	} | null;
	attachment?: {
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		name?: string | null;
		fileKey?: string | null;
		attachedTo?: string | null;
	} | null;
	snippets?: Array<string> | null;
	record?: {
		recordId?: string | null;
		spaceName?: string | null;
		recordTitle?: string | null;
		createdAt?: string | null;
		spaceId?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		matchedFields?: Array<KintoneSearchPostField> | null;
		appName?: string | null;
		appId?: string | null;
	} | null;
	threadComment?: {
		spaceName?: string | null;
		threadId?: string | null;
		spaceId?: string | null;
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		replyId?: string | null;
		commentId?: string | null;
		threadName?: string | null;
	} | null;
	peopleComment?: {
		owner?: {
			code?: string | null;
			name?: string | null;
		} | null;
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		replyId?: string | null;
		commentId?: string | null;
	} | null;
	recordComment?: {
		recordId?: string | null;
		spaceName?: string | null;
		recordTitle?: string | null;
		createdAt?: string | null;
		spaceId?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		appName?: string | null;
		appId?: string | null;
		commentId?: string | null;
	} | null;
	thread?: {
		spaceName?: string | null;
		threadId?: string | null;
		spaceId?: string | null;
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		threadName?: string | null;
	} | null;
	type?: string | null;
	url?: string | null;
	space?: {
		spaceName?: string | null;
		spaceId?: string | null;
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
	} | null;
};

export type KintoneSimpleRowValue = {
	id?: string | null;
	value?: Record<string, KintoneRecordObject> | null;
};

/** Table */
export type KintoneSimpleTableValue = {
	type?: string | null;
	value?: Array<KintoneSimpleRowValue> | null;
};

export type KintoneSingleFileSimpleValue = {
	size?: string | null;
	name?: string | null;
	fileKey?: string | null;
	contentType?: string | null;
};

/** Text */
export type KintoneSingleLineTextSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Drop-down */
export type KintoneSingleSelectSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneSpaceGetAttachedApp = {
	threadId?: string | null;
	createdAt?: string | null;
	creator?: {
		code?: string | null;
		name?: string | null;
	} | null;
	code?: string | null;
	modifiedAt?: string | null;
	appId?: string | null;
	modifier?: {
		code?: string | null;
		name?: string | null;
	} | null;
	name?: string | null;
	description?: string | null;
};

export type KintoneSpaceMembersGetGroupBean = {
	isAdmin?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneSpaceMembersGetOrganizationBean = {
	isAdmin?: boolean | null;
	includeSubs?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneSpaceMembersGetUserBean = {
	isImplicit?: boolean | null;
	isAdmin?: boolean | null;
	entity?: {
		code?: string | null;
		type?: string | null;
	} | null;
};

export type KintoneSpacesStatisticsGetSpaceForm = {
	createdAt?: string | null;
	creator?: {
		code?: string | null;
		name?: string | null;
	} | null;
	isGuest?: boolean | null;
	modifiedAt?: string | null;
	memberCount?: (number | string) | null;
	modifier?: {
		code?: string | null;
		name?: string | null;
	} | null;
	name?: string | null;
	id?: (number | string) | null;
	isPrivate?: boolean | null;
	administratorCount?: (number | string) | null;
};

/** Assignee (Assignee of the process management status) */
export type KintoneStatusAssigneeSimpleValue = {
	type?: string | null;
	value?: Array<KintoneUserEntitySimpleValue> | null;
};

/** Status (Process management status) */
export type KintoneStatusSimpleValue = {
	type?: string | null;
	value?: string | null;
};

/** Time */
export type KintoneTimeSimpleValue = {
	type?: string | null;
	value?: string | null;
};

export type KintoneUserEntitySimpleValue = {
	code?: string | null;
	name?: string | null;
};

/** User selection */
export type KintoneUserSelectSimpleValue = {
	type?: string | null;
	value?: Array<KintoneUserEntitySimpleValue> | null;
};

export type KintoneOperationInputs = {
	'appPreview.addFields': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object with data of the field settings. */
		properties: Record<
			string,
			| KintonePreviewAppFormFieldsPostCalcFieldFormInput
			| KintonePreviewAppFormFieldsPostCategoryFieldFormInput
			| KintonePreviewAppFormFieldsPostDateFieldFormInput
			| KintonePreviewAppFormFieldsPostDatetimeFieldFormInput
			| KintonePreviewAppFormFieldsPostDecimalFieldFormInput
			| KintonePreviewAppFormFieldsPostEditorFieldFormInput
			| KintonePreviewAppFormFieldsPostFileFieldFormInput
			| KintonePreviewAppFormFieldsPostGroupFieldFormInput
			| KintonePreviewAppFormFieldsPostGroupSelectFieldFormInput
			| KintonePreviewAppFormFieldsPostLinkFieldFormInput
			| KintonePreviewAppFormFieldsPostLookupFieldFormInput
			| KintonePreviewAppFormFieldsPostModifiedAtFieldFormInput
			| KintonePreviewAppFormFieldsPostModifierFieldFormInput
			| KintonePreviewAppFormFieldsPostMultipleCheckFieldFormInput
			| KintonePreviewAppFormFieldsPostMultipleLineTextFieldFormInput
			| KintonePreviewAppFormFieldsPostMultipleSelectFieldFormInput
			| KintonePreviewAppFormFieldsPostOrganizationSelectFieldFormInput
			| KintonePreviewAppFormFieldsPostRecordIdFieldFormInput
			| KintonePreviewAppFormFieldsPostReferenceTableFieldFormInput
			| KintonePreviewAppFormFieldsPostSingleCheckFieldFormInput
			| KintonePreviewAppFormFieldsPostSingleLineTextFieldFormInput
			| KintonePreviewAppFormFieldsPostSingleSelectFieldFormInput
			| KintonePreviewAppFormFieldsPostStatusAssigneeFieldFormInput
			| KintonePreviewAppFormFieldsPostStatusFieldFormInput
			| KintonePreviewAppFormFieldsPostTableFormInput
			| KintonePreviewAppFormFieldsPostTimeFieldFormInput
			| KintonePreviewAppFormFieldsPostUserSelectFieldFormInput
		>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.addPlugins': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The Plug-in IDs that will be added to the App. */
		ids: Array<string>;
		/** Specify the expected current revision number for the App. The request will fail if the stated revision number is not the latest revision. The revision will not be checked if this parameter is ignored or `-1` is specified. */
		revision?: number;
	};
	'appPreview.create': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App name. The maximum length is 64 characters. */
		name: string;
		/** The Thread ID of the thread in the Space where the App will be created. *It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations… */
		thread?: number;
		/** The Space ID of where the App will be created. */
		space?: number;
	};
	'appPreview.deleteFields': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The list of field codes of the fields to delete. Up to 100 field codes can be specified. */
		fields: Array<string>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.deploy': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app. */
		revert?: boolean;
		/** The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300. If Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space. */
		apps: Array<KintonePreviewAppDeployPostAppFormInput>;
	};
	'appPreview.getAcl': {
		/** The App ID */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getActions': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getAdminNotes': {
		/** The App ID. */
		app: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getCustomize': {
		/** The app ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getDeployStatus': {
		/** The list of Apps to check the deploy statuses of. The Maximum limit is 300. If Apps in Guest Spaces are specified, all Apps specified in the request must belong to that Guest Space. */
		apps: Array<string>;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getFieldAcl': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getFields': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getForm': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getGeneralNotifications': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getLayout': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getPlugins': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `es`: retrieves the localized Spanish names If ignored, the default names will be retrieved. */
		lang?: 'JA' | 'EN' | 'ZH' | 'ES';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getProcess': {
		/** The App ID. */
		app: number;
		/** The language of the names to retrieve. Specify this when localized names are set for status names, action names, and similar items. - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getRecordAcl': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getRecordNotifications': {
		/** The App ID. */
		app: number;
		/** Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the [Setting Localized Names](https://us.kintone.help/k/en/id/040557) article. The response parameter… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getReminderNotifications': {
		/** The App ID. */
		app: number;
		/** Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the [Setting Localized Names](https://us.kintone.help/k/en/id/040557) article. The localized language to retrieve the data in:… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getReports': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getSettings': {
		/** The app ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.getViews': {
		/** The App ID */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'appPreview.updateAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An array listing data of App permissions, in order of priority. The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list. */
		rights: Array<KintonePreviewAppAclPutRightInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateActions': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object listing `Action` settings. The object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings. The values of the key are the various `Action` settings associated with that `Action`. */
		actions: Record<string, KintonePreviewAppActionsPutActionInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored or `-1` is specified. */
		revision?: number;
	};
	'appPreview.updateAdminNotes': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The content of the notes. The content must be between 0 to 10000 characters. If the parameter is omitted, the content will not change. */
		content?: string;
		/** The revision number of the App settings. If the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated. The revision will not be checked if this parameter is ignored or `-1` is specified. */
		revision?: number;
		/** The permission settings to include this note in app templates or duplicates - `true`: include - `false`: do not include If the parameter is omitted, the content will not change. */
		includeInTemplateAndDuplicates?: string;
	};
	'appPreview.updateCustomize': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object containing data of JavaScript and CSS files for the desktop. */
		desktop?: {
			/** An array listing data of CSS files for desktop. */
			css?: Array<
				| KintonePreviewAppCustomizePutUrlContentFormInput
				| KintonePreviewAppCustomizePutFileContentFormInput
			>;
			/** An array listing data of JavaScript files. */
			js?: Array<
				| KintonePreviewAppCustomizePutUrlContentFormInput
				| KintonePreviewAppCustomizePutFileContentFormInput
			>;
		};
		/** The scope of customization - `ALL`: Affect all users - `ADMIN`: Affect only App administrators - `NONE`: Disable */
		scope?: 'ALL' | 'ADMIN' | 'NONE';
		/** An object containing data of JavaScript and CSS files for the mobile. */
		mobile?: {
			/** An array listing data of CSS files for mobile. */
			css?: Array<
				| KintonePreviewAppCustomizePutUrlContentFormInput
				| KintonePreviewAppCustomizePutFileContentFormInput
			>;
			/** An array listing data of JavaScript files. */
			js?: Array<
				| KintonePreviewAppCustomizePutUrlContentFormInput
				| KintonePreviewAppCustomizePutFileContentFormInput
			>;
		};
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.updateFieldAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app?: number;
		/** An array listing data of field permissions. List in order of priority. */
		rights: Array<KintonePreviewFieldAclPutRightInput>;
		id?: number;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.updateFields': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object with data of the field settings. */
		properties: Record<
			string,
			| KintonePreviewAppFormFieldsPutCalcFieldFormInput
			| KintonePreviewAppFormFieldsPutCategoryFieldFormInput
			| KintonePreviewAppFormFieldsPutDateFieldFormInput
			| KintonePreviewAppFormFieldsPutDatetimeFieldFormInput
			| KintonePreviewAppFormFieldsPutDecimalFieldFormInput
			| KintonePreviewAppFormFieldsPutEditorFieldFormInput
			| KintonePreviewAppFormFieldsPutFileFieldFormInput
			| KintonePreviewAppFormFieldsPutGroupFieldFormInput
			| KintonePreviewAppFormFieldsPutGroupSelectFieldFormInput
			| KintonePreviewAppFormFieldsPutLinkFieldFormInput
			| KintonePreviewAppFormFieldsPutLookupFieldFormInput
			| KintonePreviewAppFormFieldsPutModifiedAtFieldFormInput
			| KintonePreviewAppFormFieldsPutModifierFieldFormInput
			| KintonePreviewAppFormFieldsPutMultipleCheckFieldFormInput
			| KintonePreviewAppFormFieldsPutMultipleLineTextFieldFormInput
			| KintonePreviewAppFormFieldsPutMultipleSelectFieldFormInput
			| KintonePreviewAppFormFieldsPutOrganizationSelectFieldFormInput
			| KintonePreviewAppFormFieldsPutRecordIdFieldFormInput
			| KintonePreviewAppFormFieldsPutReferenceTableFieldFormInput
			| KintonePreviewAppFormFieldsPutSingleCheckFieldFormInput
			| KintonePreviewAppFormFieldsPutSingleLineTextFieldFormInput
			| KintonePreviewAppFormFieldsPutSingleSelectFieldFormInput
			| KintonePreviewAppFormFieldsPutStatusAssigneeFieldFormInput
			| KintonePreviewAppFormFieldsPutStatusFieldFormInput
			| KintonePreviewAppFormFieldsPutTableFormInput
			| KintonePreviewAppFormFieldsPutTimeFieldFormInput
			| KintonePreviewAppFormFieldsPutUserSelectFieldFormInput
		>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.updateGeneralNotifications': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox. - `true`: Notify all commenters of the record when a comment is posted - `false`: Do not notify all commenters of the record… */
		notifyToCommenter?: boolean;
		/** An array of objects consisting of "Recipients and Conditions" options. If an empty array is sent, all the recipients will be removed. If this parameter is ignored, no changes will be made to the "Recipients and Conditions" options. */
		notifications?: Array<KintonePreviewAppNotificationsGeneralPutNotificationInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateLayout': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** A list of field layouts for each row. */
		layout: Array<
			| KintonePreviewAppFormLayoutPutRowInput
			| KintonePreviewAppFormLayoutPutGroupRowInput
			| KintonePreviewAppFormLayoutPutSubtableRowInput
		>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'appPreview.updateProcess': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** Whether process management is enabled. - `true`: Process management is enabled. - `false`: Process management is disabled. */
		enable?: boolean;
		/** An array containing data of the Actions. */
		actions?: Array<KintonePreviewAppStatusPutActionFormInput>;
		/** The expected revision number of the App settings. If it does not match the actual revision number, the request fails and the settings are not changed. The revision number is not checked if this parameter is omitted or `-1` is specified. */
		revision?: number;
		/** An object containing data of the process management statuses. When adding or updating a status, specify the existing statuses in `states` as well. If not specified, the existing statuses will be deleted. */
		states?: Record<string, KintonePreviewAppStatusPutStateFormInput>;
	};
	'appPreview.updateRecordAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app?: number;
		/** An array listing data of record permissions. List in order of priority. */
		rights: Array<KintonePreviewRecordAclPutRightFormInput>;
		id?: number;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateRecordNotifications': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An array of objects containing data of the Per Record Notification settings. If the array is empty, all of the Per Record Notification settings will be deleted. If ignored, this setting will not be changed. */
		notifications: Array<KintonePreviewAppNotificationsPerRecordPutNotificationInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateReminderNotifications': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The timezone that determines the Reminder notification's timing. This reflects the "Reminder Time Zone" dropdown option. If the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used. */
		timezone?: string;
		/** An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients. If an empty array is sent, all the recipients will be removed. If this parameter is ignored, no changes will be made to the… */
		notifications?: Array<KintonePreviewAppNotificationsReminderPutNotificationInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateReports': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object listing Graph information. The key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph. */
		reports: Record<
			string,
			| KintonePreviewAppReportsPutReportInput
			| KintonePreviewAppReportsPutReportWithChartModeInput
		>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored or -1 is specified. */
		revision?: number;
	};
	'appPreview.updateSettings': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The **Enable comments** setting. */
		enableComments?: string;
		/** The record title. */
		titleField?: KintonePreviewAppSettingsPutTitleFieldInput;
		/** An object containing information of the App icon. */
		icon?:
			| KintonePreviewAppSettingsPutIconPresetFormInput
			| KintonePreviewAppSettingsPutIconFileFormInput;
		/** The App description. The maximum character limit is 10,000. HTML tags can be used. */
		description?: string;
		/** The **Show thumbnails** setting. */
		enableThumbnails?: string;
		/** The **Enable the feature to "duplicate record"** setting. */
		enableDuplicateRecord?: string;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
		/** The **Enable inline record editing** setting. */
		enableInlineRecordEditing?: string;
		/** The **Enable bulk deletion of records** setting. */
		enableBulkDeletion?: string;
		/** The App name. The maximum character limit is 64. */
		name?: string;
		/** The Color theme. The following can be specified: - `WHITE`: Default - `RED` - `BLUE` - `GREEN` - `YELLOW` - `BLACK` */
		theme?:
			| 'WHITE'
			| 'CLIPBOARD'
			| 'BINDER'
			| 'PENCIL'
			| 'CLIPS'
			| 'RED'
			| 'GREEN'
			| 'BLUE'
			| 'YELLOW'
			| 'BLACK';
		/** The **Precision of numbers and calculations** setting. For more information, refer to the following article on the Kintone Help site: [Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30) */
		numberPrecision?: KintonePreviewAppSettingsPutNumberPrecisionInput;
		/** The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month. */
		firstMonthOfFiscalYear?: string;
	};
	'appPreview.updateViews': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An object of data of Views. When adding or updating views, specify the existing views. If not specified, those views will be deleted. */
		views: Record<
			string,
			| KintonePreviewAppViewsPutListViewFormInput
			| KintonePreviewAppViewsPutCalendarViewFormInput
			| KintonePreviewAppViewsPutCustomViewFormInput
		>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'apps.get': {
		/** The App ID. */
		id: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getAcl': {
		/** The App ID */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getActions': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getAdminNotes': {
		/** The App ID. */
		app: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getCustomize': {
		/** The app ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getFieldAcl': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getFields': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getForm': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getGeneralNotifications': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getLayout': {
		/** The App ID. */
		app: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getPlugins': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `es`: retrieves the localized Spanish names If ignored, the default names will be retrieved. */
		lang?: 'JA' | 'EN' | 'ZH' | 'ES';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getProcess': {
		/** The App ID. */
		app: number;
		/** The language of the names to retrieve. Specify this when localized names are set for status names, action names, and similar items. - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getRecordAcl': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getRecordNotifications': {
		/** The App ID. */
		app: number;
		/** Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the [Setting Localized Names](https://us.kintone.help/k/en/id/040557) article. The response parameter… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getReminderNotifications': {
		/** The App ID. */
		app: number;
		/** Set this parameter if there are fields that contain multiple options, and the Localization Settings have been set for those option names. For more information, refer to the [Setting Localized Names](https://us.kintone.help/k/en/id/040557) article. The localized language to retrieve the data in:… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getReports': {
		/** The App ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getSettings': {
		/** The app ID. */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getStatistics': {
		offset?: string;
		limit?: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.getViews': {
		/** The App ID */
		app: number;
		/** The localized language to retrieve the data in: - `default`: retrieves the default names - `en`: retrieves the localized English names - `zh`: retrieves the localized Chinese names - `ja`: retrieves the localized Japanese names - `user`: retrieves the localized names, in the same language as the… */
		lang?: 'default' | 'user' | 'ja' | 'en' | 'zh';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.list': {
		/** The App Code. Up to 100 App Codes can be specified. Each App Code must be between 1 to 64 characters. An exact match search will be used, and will be case sensitive. If `null` or an empty array is specified, this parameter will be ignored. */
		codes?: Array<string>;
		/** The number of retrievals that will be skipped. Must be between 0 and 2,147,483,647. If nothing is specified, it will default to 0. */
		offset?: number;
		/** The App Name or a part of it. Each App Name must be specified within 64 characters. A partial search will be used, and the search will be case insensitive. The localized name of the App in the user's locale will also be included in the search. If `null` or an empty array is specified, this… */
		name?: string;
		/** The number of Apps to retrieve. Must be between 1 and 100. If nothing is specified, it will default to 100. */
		limit?: number;
		/** The App IDs. Integers from 1 to 9,223,372,036,854,775,807 can be specified. Up to 100 IDs can be specified. If `null` or an empty array is specified, this parameter will be ignored. */
		ids?: Array<string>;
		/** The Space ID of where the App resides in. Integers from 1 to 9,223,372,036,854,775,807 can be specified. Up to 100 IDs can be specified. If `null` or an empty array is specified, this parameter will be ignored. */
		spaceIds?: Array<string>;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'apps.move': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The Space ID of where the App will be moved to. To remove an App from its current space, `null` can be specified. */
		space?: number;
	};
	'apps.updateAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An array listing data of App permissions, in order of priority. The "Everyone" group will be treated with the lowest priority, wherever it is placed in the list. */
		rights: Array<KintoneAppAclPutRightInput>;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'apps.updateFieldAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app?: number;
		/** An array listing data of field permissions. List in order of priority. */
		rights: Array<KintoneFieldAclPutRightInput>;
		id?: number;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or `-1` is specified. */
		revision?: number;
	};
	'apps.updateRecordAcl': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app?: number;
		/** An array listing data of record permissions. List in order of priority. */
		rights: Array<KintoneRecordAclPutRightFormInput>;
		id?: number;
		/** Specify the revision number of the settings that will be deployed. The request will fail if the revision number is not the latest revision. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'bulk.run': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** An array of requests. The maximum number of requests is 20. */
		requests: Array<KintoneBulkRequestPostRequestFormInput>;
	};
	'comments.create': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The Record ID. */
		record: number;
		/** An object including comment details. */
		comment: {
			/** An array including information to mention other users. */
			mentions?: Array<KintoneRecordCommentPostMentionFormInput>;
			/** The comment text. The maximum length is 65,535 characters. */
			text: string;
		};
	};
	'comments.delete': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The Record ID. */
		record: number;
		/** The Comment ID. */
		comment: number;
	};
	'comments.list': {
		/** The App ID. */
		app: number;
		/** This skips the retrieval of the first number of comments. "offset": 30 skips the first 30 comments, and retrieves from the 31st comment. There is no maximum for this value. */
		offset?: number;
		/** The Record ID. */
		record: number;
		/** The number of records to retrieve. "limit": 5 will retrieve the first 5 comments. The default and maximum is 10 comments. */
		limit?: number;
		/** The sort order of the Comment ID. Specifying "asc" will sort the comments in ascending order, and "desc" will sort the comments in descending order. If ignored, "desc" will be set. */
		order?: 'asc' | 'desc';
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'cursors.create': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The maximum number of records the Get Cursor API can retrieve from this cursor with one request. The maximum number is 500 records. If ignored, the default number of records to be retrieved is 100. To retrieve all records, repeatedly call the Get Cursor API. For more information, refer to the… */
		size?: number;
		/** The search condition for the records the cursor will walk over, written in Kintone's own query syntax. The operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows. **`order by`, `limit`… */
		query?: string;
		/** The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document: [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) If ignored, all accessible fields in the app will be returned. */
		fields?: Array<string>;
	};
	'cursors.delete': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The cursor ID. */
		id: string;
	};
	'cursors.getRecords': {
		/** The cursor ID. */
		id: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'files.download': {
		/** The value that is set on the Attachment field in the response data returned when using the Get Record API. */
		fileKey: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'files.upload': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		file: FileInput;
	};
	'guests.add': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** A list of Guest user data. */
		guests: Array<KintoneGuestsPostGuestUserFormInput>;
	};
	'guests.deleteMany': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** A list of email addresses of Guest users. Up to 100 Guests can be deleted. */
		guests: Array<string>;
	};
	'plugins.install': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey: [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) */
		fileKey: string;
	};
	'plugins.list': {
		/** The number of plug-ins to skip from the list of installed plug-ins. If ignored, this value is 0. */
		offset?: string;
		/** The maximum number of plug-ins to retrieve. Must be between 1 and 100. The default number is 100. */
		limit?: string;
		/** The plug-in ids. The maximum limit of ids that can be specified is 100. If `null` or an empty array is specified, this parameter will be ignored, and a list of plug-ins will be returned. */
		ids?: Array<string>;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'plugins.listApps': {
		/** The number of plug-ins to skip from the list of plug-ins. If ignored, this value is 0. */
		offset?: string;
		/** The maximum number of plug-ins to retrieve. Must be between 1 and 500. The default number is 100. */
		limit?: string;
		/** The ID of the plug-in. */
		id: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'plugins.listRequired': {
		/** The number of plug-ins to skip from the list of required plug-ins. If ignored, this value is 0. */
		offset?: string;
		/** The maximum number of plug-ins to retrieve. Must be between 1 and 100. The default number is 100. */
		limit?: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'plugins.uninstall': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The ID of the plug-in. */
		id: string;
	};
	'plugins.update': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey: [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) */
		fileKey: string;
		/** The ID of the plug-in to be updated. */
		id: string;
	};
	'records.create': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** Field codes and values are specified in this object. The values that can be specified vary depending on the type of field. If ignored, the record will be added with default field values. If field codes that don't exist are specified, these will be ignored. For more information on field types,… */
		record: Record<string, KintoneRecordWritableObjectInput>;
	};
	'records.createMany': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** Holds an array of record objects, that contains field codes and their values. The values that can be specified vary depending on the type of field. Fields that are not included in the objects are added with their default value. Objects containing field codes that do not exist are ignored. For… */
		records: Array<Record<string, KintoneRecordWritableObjectInput>>;
	};
	'records.deleteMany': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The app ID. */
		app: number;
		/** Array of record IDs that will be deleted. Up to 100 records can be specified. */
		ids: Array<number>;
		/** The Expected revision number. The first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on. If the revision number does not match, an error will occur and no records will be deleted. If the revision number is left blank or… */
		revisions?: Array<number>;
	};
	'records.evaluateAcl': {
		/** The App ID. */
		app: number;
		/** An array of record IDs that will be evaluated. The maximum limit is 100 IDs. */
		ids: Array<string>;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'records.get': {
		/** The App ID. */
		app: number;
		/** The Record ID. */
		id: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'records.list': {
		/** The App ID. */
		app: number;
		/** The search condition, written in Kintone's own query syntax. This is **not** SQL and **not** OData. Ignoring this parameter returns all records that the credential can access. The authoritative reference is [Query Strings](https://kintone.dev/en/docs/kintone/overview/query-string/). Its rules… */
		query?: string;
		/** The field codes to be included in the response. Ignoring this parameter will return all accessible fields that exist in the App. When specifying this parameter in the request body, the number of field codes that can be specified is up to 1,000. When specifying this parameter in a query string,… */
		fields?: Array<string>;
		/** If set to `true`, the total count of records that match the query conditions will be included in the response. Ignoring this parameter will return `null`. */
		totalCount?: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'records.update': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on. */
		updateKey?: KintoneRecordPutUpdateKeyInput;
		/** Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article. */
		record?: Record<string, KintoneRecordWritableObjectInput>;
		/** The Record ID of the record to be updated. Required, if _updateKey_ will not be specified. */
		id?: number;
		/** The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked. */
		revision?: number;
	};
	'records.updateAssignees': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100. */
		assignees: Array<string>;
		/** The Record ID. */
		id: number;
		/** The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'records.updateMany': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects. */
		records: Array<KintoneRecordsPutRecordFormInput>;
		/** A mode where adding and updating records can be processed at the same time. */
		upsert?: boolean;
	};
	'records.updateStatus': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** The Action name of the action to run. If the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System… */
		action: string;
		/** The record ID. */
		id: number;
		/** The next Assignee. Specify the Assignee's log in name. Required if one of the following conditions are met: - if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists. - if the "_Assignee List_" of the… */
		assignee?: string;
		/** The revision number of the record before updating the status. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified. */
		revision?: number;
	};
	'records.updateStatuses': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The App ID. */
		app: number;
		/** An array including information of the record to be updated. Up to 100 records can be specified. Specifying more than 100 records will result in an error. */
		records: Array<KintoneRecordsStatusPutRecordsStatusPutFormRecordInput>;
	};
	'search.run': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The types of data to search. Specify any of the following values: - `RECORD`: Records - `RECORD_COMMENT`: Record comments - `SPACE`: Spaces - `THREAD`: Threads - `THREAD_COMMENT`: Thread comments - `PEOPLE_COMMENT`: People comments - `MESSAGE_COMMENT`: Message comments - `ATTACHMENT`:… */
		types?: Array<
			| 'RECORD'
			| 'RECORD_COMMENT'
			| 'SPACE'
			| 'THREAD'
			| 'THREAD_COMMENT'
			| 'PEOPLE_COMMENT'
			| 'MESSAGE_COMMENT'
			| 'ATTACHMENT'
		>;
		/** The scopes to exclude from the search. The maximum limit is 20 scopes. If multiple scopes are specified, data that meets all conditions is returned. If both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where… */
		excludeScopes?: Array<KintoneSearchPostScopeFormInput>;
		/** The log in names of the creators. The maximum limit is 20 log in names. */
		creators?: Array<string>;
		/** Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search. If ignored, this value is `false`. */
		includeSynonyms?: boolean;
		/** The search conditions. Specify between 1 and 20 conditions. If multiple conditions are specified, data that meets all conditions is returned. */
		query: Array<KintoneSearchPostQueryFormInput>;
		/** The maximum number of results to retrieve. Specify a value between 1 and 20. If ignored, this value is `20`. The response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains. */
		limit?: number;
		/** The search scopes. The maximum limit is 20 scopes. If multiple scopes are specified, data that meets any of the scopes is returned. */
		scopes?: Array<KintoneSearchPostScopeFormInput>;
		/** The latest created datetime. Returns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`. For more information on the datetime format, refer to the [Kintone REST API… */
		createdBefore?: string;
		/** The sort conditions. */
		sort?: {
			/** The sort criteria. Specify one of the following values: - `RELEVANCE`: Relevance to the keywords - `CREATED_AT`: Created datetime If ignored, this value is `RELEVANCE`. */
			by?: 'RELEVANCE' | 'CREATED_AT';
			/** The sort direction. Specify one of the following values: - `ASC`: Ascending order - `DESC`: Descending order If ignored, this value is `DESC`. `ASC` cannot be specified if `sort.by` is `RELEVANCE`. */
			order?: 'ASC' | 'DESC';
		};
		/** The token used to retrieve the next page of search results. Ignore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response. The token expires 30 minutes after it is issued. The request will fail if an expired token is specified. */
		pageToken?: string;
		/** The earliest created datetime. Returns data created on or after the specified datetime. This value cannot be later than `createdBefore`. For more information on the datetime format, refer to the [Kintone REST API… */
		createdAfter?: string;
	};
	'spaces.createFromTemplate': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space. - `true`: Users will not be able to join/leave the Space or follow/unfollow threads. - `false`: Users will be able to join/leave the Space and follow/unfollow threads. If… */
		fixedMember?: boolean;
		/** The Guest Space settings of the Space. - `true`: The Space will be a Guest Space - `false`: The Space will be a normal Space. If ignored, this value is `false`. */
		isGuest?: boolean;
		/** A list of members of the Space. At least one Space Administrator must be specified. Inactive and deleted users cannot be specified. */
		members?: Array<KintoneTemplateSpacePostMemberFormInput>;
		/** The new name of the Space. */
		name: string;
		/** The Space Template ID. For instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article. The Space Template ID is listed on the Space Templates list page, found under… */
		id: number;
		/** The "**Private**" settings of the Space. - `true`: The Space will be Private. - `false`: The Space will not be Private. If the **isGuest** parameter is set to `true`, this value is also `true`. If ignored, this value is `false`. */
		isPrivate?: boolean;
	};
	'spaces.delete': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The Space ID. */
		id: number;
	};
	'spaces.get': {
		/** The Space ID. The Space ID can be found in the URL of the Space. A Space with the URL of **https://{domainname}.kintone.com/k/#/space/111** has a Space ID of 111. */
		id: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'spaces.getStatistics': {
		offset?: string;
		limit?: string;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'spaces.listMembers': {
		/** The Space ID. */
		id: number;
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
	};
	'spaces.update': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting. `true`: Users cannot join/leave the Space or follow/unfollow threads. `false`: Users can join/leave the Space and follow/unfollow threads. */
		fixedMember?: boolean;
		/** An object containing information of the space's permission settings. */
		permissions?: {
			/** The option set for the **Only Allow Space Administrators to Create Apps** setting `EVERYONE`: all users can create apps. `ADMIN`: only administrators can create apps. */
			createApp?: 'EVERYONE' | 'ADMIN';
		};
		/** The new name of the Space. */
		name?: string;
		/** The **Enable multiple threads** setting. `true`: The Space is a Multi-threaded Space. `false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space. */
		useMultiThread?: boolean;
		/** The display status for the **People** widget. `true`: The **People** widget is displayed. `false`: The **People** widget is not displayed. */
		showMemberList?: boolean;
		/** The display status for the **Related Apps & Spaces** widget. `true`: The **Related Apps & Spaces** widget is displayed. `false`: The **Related Apps & Spaces** widget is not displayed. */
		showRelatedLinkList?: boolean;
		/** The Space ID. */
		id: number;
		/** The **Private** settings of the Space. `true`: The Space is private. `false`: The Space is not private. */
		isPrivate?: boolean;
		/** The display status for the **Announcement** widget. `true`: The **Announcement** widget is displayed. `false`: The **Announcement** widget is not displayed. */
		showAnnouncement?: boolean;
		/** The display status for the **Threads** widget. `true`: The **Threads** widget is displayed. `false`: The **Threads** widget is not displayed. */
		showThreadList?: boolean;
		/** The display status for the **Apps** widget. `true`: The **Apps** widget is displayed. `false`: The **Apps** widget is not displayed. */
		showAppList?: boolean;
	};
	'spaces.updateBody': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The Space ID. */
		id: number;
		/** The contents of the body as an HTML string. HTML tags that cannot be used will be automatically removed. HTML can be used to attach Apps, files and Emoji. The usage of the @ mark to mention a user will not notify that user. */
		body: string;
	};
	'spaces.updateMembers': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** A list of members of the Space. At least one Space Administrator must be specified. Inactive and deleted users cannot be specified. */
		members?: Array<KintoneSpaceMembersPutMemberFormInput>;
		/** The Space ID. */
		id: number;
	};
	'threads.addComment': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** An object including comment details. */
		comment: {
			/** An array including mentions, that notify other Kintone users. */
			mentions?: Array<KintoneSpaceThreadCommentPostMentionFormInput>;
			/** An array including data of attachment files. The maximum number of the files is 5. Required, if comment.text is not set. */
			files?: Array<KintoneSpaceThreadCommentPostFileFormInput>;
			/** The comment contents. A line break can be specified by LF. The maximum characters of the comment is 65535. If the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.… */
			text?: string;
		};
		/** The Thread ID. */
		thread: number;
		/** The Space ID. */
		space: number;
	};
	'threads.create': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The new name of the Thread. Must be between 1 - 128 characters. */
		name: string;
		/** The Space ID. */
		space: number;
	};
	'threads.update': {
		/** The guest space ID, for an App or Space inside a guest space. The call goes to /k/guest/<id>/v1/ instead of /k/v1/. */
		guestSpaceId?: number;
		/** The new name of the Thread. Must be between 1 - 128 characters. The name will not be updated if this parameter is ignored. The Thread name of single threaded Spaces cannot be updated. */
		name?: string;
		/** The Thread ID. The Thread ID can be found in the URL of the Thread. A Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222. */
		id: number;
		/** The contents of the Thread body. Write the contents as an HTML string, within 65535 characters. If the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters. The Thread… */
		body?: string;
	};
};

export type KintoneOperationOutputs = {
	'appPreview.addFields': {
		revision?: string | null;
	};
	'appPreview.addPlugins': {
		revision?: string | null;
	};
	'appPreview.create': {
		app?: string | null;
		revision?: string | null;
	};
	'appPreview.deleteFields': {
		revision?: string | null;
	};
	'appPreview.deploy': Record<string, KintoneJsonValue>;
	'appPreview.getAcl': {
		rights?: Array<KintonePreviewAppAclGetRight> | null;
		revision?: string | null;
	};
	'appPreview.getActions': {
		actions?: Record<string, KintonePreviewAppActionsGetAction> | null;
		revision?: string | null;
	};
	'appPreview.getAdminNotes': {
		content?: string | null;
		includeInTemplateAndDuplicates?: boolean | null;
		revision?: string | null;
	};
	'appPreview.getCustomize': {
		desktop?: {
			css?: Array<
				| KintonePreviewAppCustomizeGetUrlContentForm
				| KintonePreviewAppCustomizeGetFileContentForm
			> | null;
			js?: Array<
				| KintonePreviewAppCustomizeGetUrlContentForm
				| KintonePreviewAppCustomizeGetFileContentForm
			> | null;
		} | null;
		scope?: string | null;
		mobile?: {
			css?: Array<
				| KintonePreviewAppCustomizeGetUrlContentForm
				| KintonePreviewAppCustomizeGetFileContentForm
			> | null;
			js?: Array<
				| KintonePreviewAppCustomizeGetUrlContentForm
				| KintonePreviewAppCustomizeGetFileContentForm
			> | null;
		} | null;
		revision?: string | null;
	};
	'appPreview.getDeployStatus': {
		apps?: Array<KintonePreviewAppDeployGetAppForm> | null;
	};
	'appPreview.getFieldAcl': {
		rights?: Array<KintonePreviewFieldAclGetRight> | null;
		revision?: string | null;
	};
	'appPreview.getFields': {
		properties?: Record<
			string,
			| KintonePreviewAppFormFieldsGetCalcFieldForm
			| KintonePreviewAppFormFieldsGetCategoryFieldForm
			| KintonePreviewAppFormFieldsGetDateFieldForm
			| KintonePreviewAppFormFieldsGetDatetimeFieldForm
			| KintonePreviewAppFormFieldsGetDecimalFieldForm
			| KintonePreviewAppFormFieldsGetEditorFieldForm
			| KintonePreviewAppFormFieldsGetFileFieldForm
			| KintonePreviewAppFormFieldsGetGroupFieldForm
			| KintonePreviewAppFormFieldsGetGroupSelectFieldForm
			| KintonePreviewAppFormFieldsGetLinkFieldForm
			| KintonePreviewAppFormFieldsGetLookupFieldForm
			| KintonePreviewAppFormFieldsGetModifiedAtFieldForm
			| KintonePreviewAppFormFieldsGetModifierFieldForm
			| KintonePreviewAppFormFieldsGetMultipleCheckFieldForm
			| KintonePreviewAppFormFieldsGetMultipleLineTextFieldForm
			| KintonePreviewAppFormFieldsGetMultipleSelectFieldForm
			| KintonePreviewAppFormFieldsGetOrganizationSelectFieldForm
			| KintonePreviewAppFormFieldsGetRecordIdFieldForm
			| KintonePreviewAppFormFieldsGetReferenceTableFieldForm
			| KintonePreviewAppFormFieldsGetSingleCheckFieldForm
			| KintonePreviewAppFormFieldsGetSingleLineTextFieldForm
			| KintonePreviewAppFormFieldsGetSingleSelectFieldForm
			| KintonePreviewAppFormFieldsGetStatusAssigneeFieldForm
			| KintonePreviewAppFormFieldsGetStatusFieldForm
			| KintonePreviewAppFormFieldsGetTableForm
			| KintonePreviewAppFormFieldsGetTimeFieldForm
			| KintonePreviewAppFormFieldsGetUserSelectFieldForm
		> | null;
		revision?: string | null;
	};
	'appPreview.getForm': {
		properties?: Array<
			| KintonePreviewFormGetLayoutProperties
			| KintonePreviewFormGetLabelProperties
			| KintonePreviewFormGetBultinProperties
			| KintonePreviewFormGetCalcSimpleProperties
			| KintonePreviewFormGetDateSimpleProperties
			| KintonePreviewFormGetDatetimeSimpleProperties
			| KintonePreviewFormGetDecimalSimpleProperties
			| KintonePreviewFormGetEditorSimpleProperties
			| KintonePreviewFormGetFileSimpleProperties
			| KintonePreviewFormGetLinkSimpleProperties
			| KintonePreviewFormGetMultipleLineTextSimpleProperties
			| KintonePreviewFormGetMultipleSelectSimpleProperties
			| KintonePreviewFormGetSingleLineTextSimpleProperties
			| KintonePreviewFormGetSingleSelectSimpleProperties
			| KintonePreviewFormGetTimeSimpleProperties
			| KintonePreviewFormGetUserSelectSimpleProperties
			| KintonePreviewFormGetOrganizationSelectSimpleProperties
			| KintonePreviewFormGetGroupSelectSimpleProperties
			| KintonePreviewFormGetLookupSimpleProperties
			| KintonePreviewFormGetReferenceTableLayoutProperties
			| KintonePreviewFormGetSubTableLayoutProperties
			| KintonePreviewFormGetSpacerProperties
		> | null;
	};
	'appPreview.getGeneralNotifications': {
		notifyToCommenter?: boolean | null;
		notifications?: Array<KintonePreviewAppNotificationsGeneralGetNotification> | null;
		revision?: string | null;
	};
	'appPreview.getLayout': {
		layout?: Array<
			| KintonePreviewAppFormLayoutGetRow
			| KintonePreviewAppFormLayoutGetGroupRow
			| KintonePreviewAppFormLayoutGetSubtableRow
		> | null;
		revision?: string | null;
	};
	'appPreview.getPlugins': {
		plugins?: Array<KintonePreviewAppPluginsGetPluginForm> | null;
		revision?: string | null;
	};
	'appPreview.getProcess': {
		enable?: boolean | null;
		actions?: Array<KintonePreviewAppStatusGetActionForm> | null;
		states?: Record<string, KintonePreviewAppStatusGetStateForm> | null;
		revision?: string | null;
	};
	'appPreview.getRecordAcl': {
		rights?: Array<KintonePreviewRecordAclGetRight> | null;
		revision?: string | null;
	};
	'appPreview.getRecordNotifications': {
		notifications?: Array<KintonePreviewAppNotificationsPerRecordGetNotification> | null;
		revision?: string | null;
	};
	'appPreview.getReminderNotifications': {
		timezone?: string | null;
		notifications?: Array<KintonePreviewAppNotificationsReminderGetNotification> | null;
		revision?: string | null;
	};
	'appPreview.getReports': {
		reports?: Record<
			string,
			| KintonePreviewAppReportsGetReport
			| KintonePreviewAppReportsGetReportWithChartMode
		> | null;
		revision?: string | null;
	};
	'appPreview.getSettings': {
		enableComments?: boolean | null;
		titleField?: KintonePreviewAppSettingsGetTitleField | null;
		icon?:
			| (
					| KintonePreviewAppSettingsGetIconPresetForm
					| KintonePreviewAppSettingsGetIconFileForm
			  )
			| null;
		description?: string | null;
		enableThumbnails?: boolean | null;
		enableDuplicateRecord?: boolean | null;
		revision?: string | null;
		enableInlineRecordEditing?: boolean | null;
		enableBulkDeletion?: boolean | null;
		name?: string | null;
		theme?: string | null;
		numberPrecision?: KintonePreviewAppSettingsGetNumberPrecision | null;
		firstMonthOfFiscalYear?: string | null;
	};
	'appPreview.getViews': {
		views?: Record<
			string,
			| KintonePreviewAppViewsGetBuiltinListViewOutputForm
			| KintonePreviewAppViewsGetBuiltinCalendarViewOutputForm
			| KintonePreviewAppViewsGetListViewOutputForm
			| KintonePreviewAppViewsGetCalendarViewOutputForm
			| KintonePreviewAppViewsGetCustomViewOutputForm
		> | null;
		revision?: string | null;
	};
	'appPreview.updateAcl': {
		revision?: string | null;
	};
	'appPreview.updateActions': {
		actions?: Record<string, KintonePreviewAppActionsPutActionResult> | null;
		revision?: string | null;
	};
	'appPreview.updateAdminNotes': {
		revision?: string | null;
	};
	'appPreview.updateCustomize': {
		revision?: string | null;
	};
	'appPreview.updateFieldAcl': {
		revision?: string | null;
	};
	'appPreview.updateFields': {
		revision?: string | null;
	};
	'appPreview.updateGeneralNotifications': {
		revision?: string | null;
	};
	'appPreview.updateLayout': {
		revision?: string | null;
	};
	'appPreview.updateProcess': {
		revision?: string | null;
	};
	'appPreview.updateRecordAcl': {
		revision?: string | null;
	};
	'appPreview.updateRecordNotifications': {
		revision?: string | null;
	};
	'appPreview.updateReminderNotifications': {
		revision?: string | null;
	};
	'appPreview.updateReports': {
		reports?: Record<string, KintonePreviewAppReportsPutReportResult> | null;
		revision?: string | null;
	};
	'appPreview.updateSettings': {
		revision?: string | null;
	};
	'appPreview.updateViews': {
		views?: Record<string, KintonePreviewAppViewsPutResult> | null;
		revision?: string | null;
	};
	'apps.get': {
		threadId?: string | null;
		spaceId?: string | null;
		createdAt?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		code?: string | null;
		modifiedAt?: string | null;
		appId?: string | null;
		modifier?: {
			code?: string | null;
			name?: string | null;
		} | null;
		name?: string | null;
		description?: string | null;
	};
	'apps.getAcl': {
		rights?: Array<KintoneAppAclGetRight> | null;
		revision?: string | null;
	};
	'apps.getActions': {
		actions?: Record<string, KintoneAppActionsGetAction> | null;
		revision?: string | null;
	};
	'apps.getAdminNotes': {
		content?: string | null;
		includeInTemplateAndDuplicates?: boolean | null;
		revision?: string | null;
	};
	'apps.getCustomize': {
		desktop?: {
			css?: Array<
				| KintoneAppCustomizeGetUrlContentForm
				| KintoneAppCustomizeGetFileContentForm
			> | null;
			js?: Array<
				| KintoneAppCustomizeGetUrlContentForm
				| KintoneAppCustomizeGetFileContentForm
			> | null;
		} | null;
		scope?: string | null;
		mobile?: {
			css?: Array<
				| KintoneAppCustomizeGetUrlContentForm
				| KintoneAppCustomizeGetFileContentForm
			> | null;
			js?: Array<
				| KintoneAppCustomizeGetUrlContentForm
				| KintoneAppCustomizeGetFileContentForm
			> | null;
		} | null;
		revision?: string | null;
	};
	'apps.getFieldAcl': {
		rights?: Array<KintoneFieldAclGetRight> | null;
		revision?: string | null;
	};
	'apps.getFields': {
		properties?: Record<
			string,
			| KintoneAppFormFieldsGetCalcFieldForm
			| KintoneAppFormFieldsGetCategoryFieldForm
			| KintoneAppFormFieldsGetDateFieldForm
			| KintoneAppFormFieldsGetDatetimeFieldForm
			| KintoneAppFormFieldsGetDecimalFieldForm
			| KintoneAppFormFieldsGetEditorFieldForm
			| KintoneAppFormFieldsGetFileFieldForm
			| KintoneAppFormFieldsGetGroupFieldForm
			| KintoneAppFormFieldsGetGroupSelectFieldForm
			| KintoneAppFormFieldsGetLinkFieldForm
			| KintoneAppFormFieldsGetLookupFieldForm
			| KintoneAppFormFieldsGetModifiedAtFieldForm
			| KintoneAppFormFieldsGetModifierFieldForm
			| KintoneAppFormFieldsGetMultipleCheckFieldForm
			| KintoneAppFormFieldsGetMultipleLineTextFieldForm
			| KintoneAppFormFieldsGetMultipleSelectFieldForm
			| KintoneAppFormFieldsGetOrganizationSelectFieldForm
			| KintoneAppFormFieldsGetRecordIdFieldForm
			| KintoneAppFormFieldsGetReferenceTableFieldForm
			| KintoneAppFormFieldsGetSingleCheckFieldForm
			| KintoneAppFormFieldsGetSingleLineTextFieldForm
			| KintoneAppFormFieldsGetSingleSelectFieldForm
			| KintoneAppFormFieldsGetStatusAssigneeFieldForm
			| KintoneAppFormFieldsGetStatusFieldForm
			| KintoneAppFormFieldsGetTableForm
			| KintoneAppFormFieldsGetTimeFieldForm
			| KintoneAppFormFieldsGetUserSelectFieldForm
		> | null;
		revision?: string | null;
	};
	'apps.getForm': {
		properties?: Array<
			| KintoneFormGetLayoutProperties
			| KintoneFormGetLabelProperties
			| KintoneFormGetBultinProperties
			| KintoneFormGetCalcSimpleProperties
			| KintoneFormGetDateSimpleProperties
			| KintoneFormGetDatetimeSimpleProperties
			| KintoneFormGetDecimalSimpleProperties
			| KintoneFormGetEditorSimpleProperties
			| KintoneFormGetFileSimpleProperties
			| KintoneFormGetLinkSimpleProperties
			| KintoneFormGetMultipleLineTextSimpleProperties
			| KintoneFormGetMultipleSelectSimpleProperties
			| KintoneFormGetSingleLineTextSimpleProperties
			| KintoneFormGetSingleSelectSimpleProperties
			| KintoneFormGetTimeSimpleProperties
			| KintoneFormGetUserSelectSimpleProperties
			| KintoneFormGetOrganizationSelectSimpleProperties
			| KintoneFormGetGroupSelectSimpleProperties
			| KintoneFormGetLookupSimpleProperties
			| KintoneFormGetReferenceTableLayoutProperties
			| KintoneFormGetSubTableLayoutProperties
			| KintoneFormGetSpacerProperties
		> | null;
	};
	'apps.getGeneralNotifications': {
		notifyToCommenter?: boolean | null;
		notifications?: Array<KintoneAppNotificationsGeneralGetNotification> | null;
		revision?: string | null;
	};
	'apps.getLayout': {
		layout?: Array<
			| KintoneAppFormLayoutGetRow
			| KintoneAppFormLayoutGetGroupRow
			| KintoneAppFormLayoutGetSubtableRow
		> | null;
		revision?: string | null;
	};
	'apps.getPlugins': {
		plugins?: Array<KintoneAppPluginsGetPluginForm> | null;
		revision?: string | null;
	};
	'apps.getProcess': {
		enable?: boolean | null;
		actions?: Array<KintoneAppStatusGetActionForm> | null;
		states?: Record<string, KintoneAppStatusGetStateForm> | null;
		revision?: string | null;
	};
	'apps.getRecordAcl': {
		rights?: Array<KintoneRecordAclGetRight> | null;
		revision?: string | null;
	};
	'apps.getRecordNotifications': {
		notifications?: Array<KintoneAppNotificationsPerRecordGetNotification> | null;
		revision?: string | null;
	};
	'apps.getReminderNotifications': {
		timezone?: string | null;
		notifications?: Array<KintoneAppNotificationsReminderGetNotification> | null;
		revision?: string | null;
	};
	'apps.getReports': {
		reports?: Record<
			string,
			KintoneAppReportsGetReport | KintoneAppReportsGetReportWithChartMode
		> | null;
		revision?: string | null;
	};
	'apps.getSettings': {
		enableComments?: boolean | null;
		titleField?: KintoneAppSettingsGetTitleField | null;
		icon?:
			| (
					| KintoneAppSettingsGetIconPresetForm
					| KintoneAppSettingsGetIconFileForm
			  )
			| null;
		description?: string | null;
		enableThumbnails?: boolean | null;
		enableDuplicateRecord?: boolean | null;
		revision?: string | null;
		enableInlineRecordEditing?: boolean | null;
		enableBulkDeletion?: boolean | null;
		name?: string | null;
		theme?: string | null;
		numberPrecision?: KintoneAppSettingsGetNumberPrecision | null;
		firstMonthOfFiscalYear?: string | null;
	};
	'apps.getStatistics': {
		apps?: Array<KintoneAppsStatisticsGetAppForm> | null;
	};
	'apps.getViews': {
		views?: Record<
			string,
			| KintoneAppViewsGetBuiltinListViewOutputForm
			| KintoneAppViewsGetBuiltinCalendarViewOutputForm
			| KintoneAppViewsGetListViewOutputForm
			| KintoneAppViewsGetCalendarViewOutputForm
			| KintoneAppViewsGetCustomViewOutputForm
		> | null;
		revision?: string | null;
	};
	'apps.list': {
		apps?: Array<KintoneAppsGetAppWithSpaceIdForm> | null;
	};
	'apps.move': Record<string, KintoneJsonValue>;
	'apps.updateAcl': {
		revision?: string | null;
	};
	'apps.updateFieldAcl': {
		revision?: string | null;
	};
	'apps.updateRecordAcl': {
		revision?: string | null;
	};
	'bulk.run': {
		results?: Array<
			| KintoneBulkRequestPostRecordPostOutputForm
			| KintoneBulkRequestPostRecordPutOutputForm
			| KintoneBulkRequestPostRecordStatusPutOutputForm
			| KintoneBulkRequestPostRecordAssigneesPutOutputForm
			| KintoneBulkRequestPostRecordsDeleteOutputForm
			| KintoneBulkRequestPostRecordsPostOutputForm
			| KintoneBulkRequestPostRecordsPutOutputForm
			| KintoneBulkRequestPostRecordsStatusPutOutputForm
		> | null;
	};
	'comments.create': {
		id?: string | null;
	};
	'comments.delete': Record<string, KintoneJsonValue>;
	'comments.list': {
		newer?: boolean | null;
		comments?: Array<KintoneRecordCommentsGetCommentOutputForm> | null;
		older?: boolean | null;
	};
	'cursors.create': {
		id?: string | null;
		totalCount?: string | null;
	};
	'cursors.delete': Record<string, KintoneJsonValue>;
	'cursors.getRecords': {
		next?: boolean | null;
		records?: Array<Record<string, KintoneRecordObject>> | null;
	};
	'files.download': FileOutput;
	'files.upload': {
		fileKey?: string | null;
	};
	'guests.add': Record<string, KintoneJsonValue>;
	'guests.deleteMany': Record<string, KintoneJsonValue>;
	'plugins.install': {
		id?: string | null;
		version?: string | null;
	};
	'plugins.list': {
		plugins?: Array<KintonePluginsGetPluginDto> | null;
	};
	'plugins.listApps': {
		apps?: Array<KintonePluginAppsGetAppDto> | null;
	};
	'plugins.listRequired': {
		plugins?: Array<KintonePluginsRequiredGetPluginDto> | null;
	};
	'plugins.uninstall': Record<string, KintoneJsonValue>;
	'plugins.update': {
		id?: string | null;
		version?: string | null;
	};
	'records.create': {
		id?: string | null;
		revision?: string | null;
	};
	'records.createMany': {
		ids?: Array<string> | null;
		revisions?: Array<string> | null;
	};
	'records.deleteMany': Record<string, KintoneJsonValue>;
	'records.evaluateAcl': {
		rights?: Array<KintoneRecordsAclEvaluateGetRight> | null;
	};
	'records.get': {
		record?: Record<string, KintoneRecordObject> | null;
	};
	'records.list': {
		records?: Array<Record<string, KintoneRecordObject>> | null;
		totalCount?: string | null;
	};
	'records.update': {
		revision?: string | null;
	};
	'records.updateAssignees': {
		revision?: string | null;
	};
	'records.updateMany': {
		records?:
			| (
					| Array<KintoneRecordsPutRecordBean>
					| Array<KintoneRecordsPutUpsertRecordBean>
			  )
			| null;
	};
	'records.updateStatus': {
		revision?: string | null;
	};
	'records.updateStatuses': {
		records?: Array<KintoneRecordsStatusPutRecordsStatusPutOutputFormRecord> | null;
	};
	'search.run': {
		hits?: Array<KintoneSearchPostHit> | null;
		nextPageToken?: string | null;
	};
	'spaces.createFromTemplate': {
		id?: string | null;
	};
	'spaces.delete': Record<string, KintoneJsonValue>;
	'spaces.get': {
		coverKey?: string | null;
		creator?: {
			code?: string | null;
			name?: string | null;
		} | null;
		isGuest?: boolean | null;
		modifier?: {
			code?: string | null;
			name?: string | null;
		} | null;
		memberCount?: string | null;
		attachedApps?: Array<KintoneSpaceGetAttachedApp> | null;
		isPrivate?: boolean | null;
		body?: string | null;
		showAppList?: boolean | null;
		coverUrl?: string | null;
		coverType?: string | null;
		fixedMember?: boolean | null;
		permissions?: {
			createApp?: string | null;
		} | null;
		name?: string | null;
		useMultiThread?: boolean | null;
		showMemberList?: boolean | null;
		showRelatedLinkList?: boolean | null;
		id?: string | null;
		showAnnouncement?: boolean | null;
		showThreadList?: boolean | null;
		defaultThread?: string | null;
	};
	'spaces.getStatistics': {
		spaces?: Array<KintoneSpacesStatisticsGetSpaceForm> | null;
	};
	'spaces.listMembers': {
		members?: Array<
			| KintoneSpaceMembersGetUserBean
			| KintoneSpaceMembersGetOrganizationBean
			| KintoneSpaceMembersGetGroupBean
		> | null;
	};
	'spaces.update': Record<string, KintoneJsonValue>;
	'spaces.updateBody': Record<string, KintoneJsonValue>;
	'spaces.updateMembers': Record<string, KintoneJsonValue>;
	'threads.addComment': {
		id?: string | null;
	};
	'threads.create': {
		id?: string | null;
	};
	'threads.update': Record<string, KintoneJsonValue>;
};
