// Generated from Flatfile's OpenAPI spec (https://reference.flatfile.com/openapi.json,
// fetched 2026-12-11); flatfile-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type FlatfileJsonValue =
	| null
	| boolean
	| number
	| string
	| FlatfileJsonValue[]
	| { [key: string]: FlatfileJsonValue | undefined };

export const FLATFILE_OPERATION_IDS = [
	'accounts.get',
	'environments.create',
	'environments.delete',
	'environments.get',
	'environments.list',
	'environments.update',
	'files.delete',
	'files.download',
	'files.get',
	'files.list',
	'files.upload',
	'jobs.execute',
	'jobs.get',
	'jobs.list',
	'jobs.retry',
	'records.deleteMany',
	'records.insert',
	'records.list',
	'records.update',
	'sheets.counts',
	'sheets.delete',
	'sheets.get',
	'sheets.list',
	'sheets.update',
	'spaces.archive',
	'spaces.create',
	'spaces.delete',
	'spaces.get',
	'spaces.list',
	'spaces.unarchive',
	'spaces.update',
	'workbooks.create',
	'workbooks.delete',
	'workbooks.get',
	'workbooks.list',
	'workbooks.update',
] as const;

export type FlatfileOperationId = (typeof FLATFILE_OPERATION_IDS)[number];

export type FlatfileCommonsActionInput = {
	/** **This is deprecated. Use `operation` instead.** */
	slug?: string;
	/** This will become the job operation that is triggered */
	operation?: string;
	/** Foreground and toolbarBlocking action mode will prevent interacting with the resource until complete */
	mode?: FlatfileCommonsActionModeInput;
	/** A tooltip that appears when hovering the action button */
	tooltip?: string;
	messages?: Array<FlatfileCommonsActionMessageInput>;
	/** **This is deprecated.** */
	type?: string;
	/** The text that appears in the dialog after the action is clicked. */
	description?: string;
	/** Determines if the action should happen on a regular cadence. */
	schedule?: FlatfileCommonsActionScheduleInput;
	/** A primary action will be more visibly present, whether in Sheet or Workbook. */
	primary?: boolean;
	/** Whether to show a modal to confirm the action */
	confirm?: boolean;
	/** Icon will work on primary actions. It will only accept an already existing Flatfile design system icon. */
	icon?: string;
	/** **This is deprecated. Use `constraints` instead.** */
	requireAllValid?: boolean;
	/** **This is deprecated. Use `constraints` instead.** */
	requireSelection?: boolean;
	/** Adds an input form for this action after it is clicked. */
	inputForm?: FlatfileCommonsInputFormInput;
	/** A limitation or restriction on the action. */
	constraints?: Array<FlatfileCommonsActionConstraintInput>;
	mount?: FlatfileCommonsActionMountInput;
	guide?: FlatfileCommonsGuideInput;
	guardrail?: FlatfileCommonsGuardrailInput;
	/** The action that this action was cloned from */
	createdFrom?: FlatfileCommonsActionIdInput;
	/** The last time this action was propagated to a workbook */
	lastPropagatedAt?: string;
	/** The time this action was deleted */
	deletedAt?: string;
	/** When enabled, shows dynamic confirmation messages based on record validation status instead of the static description */
	invalidConditionalMessaging?: boolean;
	/** Custom message to show when all records are valid (only used when invalidConditionalMessaging is true) */
	validRecordsMessage?: string;
	/** Custom message to show when there are invalid records (only used when invalidConditionalMessaging is true) */
	invalidRecordsMessage?: string;
	/** The text on the Button itself */
	label: string;
};

export type FlatfileCommonsActionConstraintInput =
	| {
			/** Discriminator value: hasAllValid */
			type: 'hasAllValid';
			ignoreSelection?: boolean;
	  }
	| {
			/** Discriminator value: hasSelection */
			type: 'hasSelection';
	  }
	| {
			/** Discriminator value: hasData */
			type: 'hasData';
	  }
	| {
			/** Discriminator value: hasColumnEnabled */
			type: 'hasColumnEnabled';
	  };

/** Action ID */
export type FlatfileCommonsActionIdInput = string;

export type FlatfileCommonsActionMessageInput = {
	type: FlatfileCommonsActionMessageTypeInput;
	content: string;
};

export type FlatfileCommonsActionMessageTypeInput = 'error' | 'info';

/** Foreground actions will prevent interacting with the resource until complete */
export type FlatfileCommonsActionModeInput =
	| 'foreground'
	| 'background'
	| 'toolbarBlocking';

export type FlatfileCommonsActionMountInput =
	| {
			/** Discriminator value: sheet */
			type: 'sheet';
			slugs?: Array<string>;
	  }
	| {
			/** Discriminator value: workbook */
			type: 'workbook';
			slugs?: Array<string>;
	  }
	| {
			/** Discriminator value: field */
			type: 'field';
			keys?: Array<string>;
	  }
	| {
			/** Discriminator value: document */
			type: 'document';
	  }
	| {
			/** Discriminator value: file */
			type: 'file';
	  };

export type FlatfileCommonsActionScheduleInput = 'weekly' | 'daily' | 'hourly';

/** App ID */
export type FlatfileCommonsAppIdInput = string;

/** Commit ID */
export type FlatfileCommonsCommitIdInput = string;

/** Environment ID */
export type FlatfileCommonsEnvironmentIdInput = string;

/** Event ID */
export type FlatfileCommonsEventIdInput = string;

/** File ID */
export type FlatfileCommonsFileIdInput = string;

/** Options to filter records */
export type FlatfileCommonsFilterInput = 'valid' | 'error' | 'all' | 'none';

/** Use this to narrow the valid/error filter results to a specific field */
export type FlatfileCommonsFilterFieldInput = string;

export type FlatfileCommonsGuardrailInput = {
	/** Markdown guardrail for this action */
	content: string;
};

export type FlatfileCommonsGuideInput = {
	/** Markdown guidance for this action */
	content: string;
};

export type FlatfileCommonsInputConfigInput = {
	options: Array<FlatfileCommonsInputEnumPropertyOptionInput>;
};

export type FlatfileCommonsInputConstraintInput = {
	type: FlatfileCommonsInputConstraintTypeInput;
};

export type FlatfileCommonsInputConstraintTypeInput = 'required';

export type FlatfileCommonsInputEnumPropertyOptionInput = {
	/** A visual label for this option, defaults to value if not provided */
	label?: string;
	/** A short description for this option */
	description?: string;
	/** An optional color to assign this option */
	color?: string;
	/** A reference pointer to a previously registered icon */
	icon?: string;
	/** An arbitrary JSON object to be associated with this option and made available to hooks */
	meta?: Record<string, FlatfileJsonValue>;
	/** The value or ID of this option. This value will be sent in egress. The type is a string | integer | boolean. */
	value: FlatfileJsonValue;
};

export type FlatfileCommonsInputFieldInput = {
	/** Unique key for a Field. */
	key: string;
	/** Visible name of a Field. */
	label: string;
	/** Brief description below the name of the Field. */
	description?: string;
	/** Field Types inform the user interface how to sort and display data. */
	type: string;
	/** Default value for a Field. */
	defaultValue?: FlatfileJsonValue;
	/** Additional configuration for enum Fields. */
	config?: FlatfileCommonsInputConfigInput;
	/** Indicate additional validations that will be applied to the Field. */
	constraints?: Array<FlatfileCommonsInputConstraintInput>;
};

export type FlatfileCommonsInputFormInput = {
	type: FlatfileCommonsInputFormTypeInput;
	fields: Array<FlatfileCommonsInputFieldInput>;
};

export type FlatfileCommonsInputFormTypeInput = 'simple';

/** A JSONPath string - https://www.rfc-editor.org/rfc/rfc9535 */
export type FlatfileCommonsJSONPathStringInput = string;

/** Pipeline Job ID */
export type FlatfileCommonsJobIdInput = string;

/** Record ID */
export type FlatfileCommonsRecordIdInput = string;

/** Use this to narrow the searchValue results to a specific field */
export type FlatfileCommonsSearchFieldInput = string;

/** Search for the given value, returning matching rows. For exact matches, wrap the value in double quotes ("Bob"). To search for null values, send empty double quotes ("") */
export type FlatfileCommonsSearchValueInput = string;

/** Sheet ID */
export type FlatfileCommonsSheetIdInput = string;

/** Sort direction - asc (ascending) or desc (descending) */
export type FlatfileCommonsSortDirectionInput = 'asc' | 'desc';

/** Name of field by which to sort records */
export type FlatfileCommonsSortFieldInput = string;

/** Space Config ID */
export type FlatfileCommonsSpaceConfigIdInput = string;

/** Space ID */
export type FlatfileCommonsSpaceIdInput = string;

/** Version ID */
export type FlatfileCommonsVersionIdInput = string;

/** Workbook ID */
export type FlatfileCommonsWorkbookIdInput = string;

/** The type of authentication to use for guests */
export type FlatfileEnvironmentsGuestAuthenticationEnumInput =
	| 'shared_link'
	| 'magic_link';

export type FlatfileFilesFileOriginInput =
	| 'filesystem'
	| 'googledrive'
	| 'box'
	| 'onedrive';

export type FlatfileFilesHeaderDetectionAlgorithmInput =
	| 'aiDetection'
	| 'default'
	| 'explicitHeaders'
	| 'specificRows'
	| 'dataRowAndSubHeaderDetection';

export type FlatfileFilesHeaderDetectionOptionsInput = {
	algorithm: FlatfileFilesHeaderDetectionAlgorithmInput;
	rowsToSearch?: number;
	skip?: number;
	headers?: Array<string>;
	rowNumbers?: Array<number>;
};

export type FlatfileFilesModeInput = 'import' | 'export';

export type FlatfilePropertyBooleanPropertyConfigInput = {
	/** Allow a neither true or false state to be stored as `null` */
	allowIndeterminate: boolean;
};

export type FlatfilePropertyConstraintInput =
	| {
			/** Discriminator value: required */
			type: 'required';
			config?: FlatfilePropertyRequiredConstraintConfigInput;
	  }
	| {
			/** Discriminator value: unique */
			type: 'unique';
			config?: FlatfilePropertyUniqueConstraintConfigInput;
	  }
	| {
			/** Discriminator value: computed */
			type: 'computed';
	  }
	| {
			/** Discriminator value: external */
			type: 'external';
			validator: string;
			/** A full description of what this constraint configuration does */
			description?: string;
			/** A short description of what this constraint constraint should do, example - values between 1 and 100 */
			label?: string;
			/** Any type */
			config?: FlatfileJsonValue;
	  }
	| {
			/** Discriminator value: stored */
			type: 'stored';
			/** Must match the constraint validator name. */
			validator: string;
			/** The version of the stored constraint to use. (Defaults to version 1.) */
			version?: number;
			/** A full description of what this constraint configuration does */
			description?: string;
			/** A short description of what this constraint constraint should do, example - values between 1 and 100 */
			label?: string;
			/** Any type */
			config?: FlatfileJsonValue;
	  };

export type FlatfilePropertyEnumPropertyConfigInput = {
	/** Permit the user to create new options for this specific field. */
	allowCustom?: boolean;
	options: Array<FlatfilePropertyEnumPropertyOptionInput>;
	/** Sort the options by the value of this property. Defaults to `label`. */
	sortBy?: FlatfilePropertyEnumPropertySortByInput;
};

export type FlatfilePropertyEnumPropertyOptionInput = {
	/** A visual label for this option */
	label?: string;
	/** A short description for this option */
	description?: string;
	/** An optional color to assign this option */
	color?: string;
	/** A reference pointer to a previously registered icon */
	icon?: string;
	/** An arbitrary JSON object to be associated with this option and made available to hooks */
	meta?: Record<string, FlatfileJsonValue>;
	/** The value or ID of this option. This value will be sent in egress. The type is a string | integer | boolean. */
	value: FlatfileJsonValue;
	/** Alternative names to match this enum option to */
	alternativeNames?: Array<string>;
	/** The order of this option in the list. SortBy must be set to `ordinal` to use this. */
	ordinal?: number;
};

export type FlatfilePropertyEnumPropertySortByInput =
	| 'label'
	| 'value'
	| 'ordinal';

/** Control the appearance of this field when it's displayed in a table or input */
export type FlatfilePropertyFieldAppearanceInput = {
	size?: FlatfilePropertyFieldSizeInput;
};

/** The default visual sizing. This sizing may be overridden by a user */
export type FlatfilePropertyFieldSizeInput = 'xs' | 's' | 'm' | 'l' | 'xl';

export type FlatfilePropertyNumberConfigInput = {
	/** Number of decimal places to round data to */
	decimalPlaces?: number;
};

export type FlatfilePropertyPropertyInput =
	| {
			/** Discriminator value: string */
			type: 'string';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			config?: FlatfilePropertyStringConfigInput;
	  }
	| {
			/** Discriminator value: number */
			type: 'number';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean;
			config?: FlatfilePropertyNumberConfigInput;
	  }
	| {
			/** Discriminator value: boolean */
			type: 'boolean';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			config?: FlatfilePropertyBooleanPropertyConfigInput;
	  }
	| {
			/** Discriminator value: date */
			type: 'date';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
	  }
	| {
			/** Discriminator value: enum */
			type: 'enum';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean;
			/** Will allow multiple values and store / provide the values in an array if set. Not all field types support arrays. Use enum-list type instead. */
			multi?: boolean;
			config: FlatfilePropertyEnumPropertyConfigInput;
	  }
	| {
			/** Discriminator value: reference */
			type: 'reference';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean;
			config: FlatfilePropertyReferencePropertyConfigInput;
	  }
	| {
			/** Discriminator value: reference-list */
			type: 'reference-list';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean;
			config: FlatfilePropertyReferenceListPropertyConfigInput;
	  }
	| {
			/** Discriminator value: string-list */
			type: 'string-list';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
	  }
	| {
			/** Discriminator value: enum-list */
			type: 'enum-list';
			key: string;
			/** User friendly field name */
			label?: string;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraintInput>;
			readonly?: boolean;
			appearance?: FlatfilePropertyFieldAppearanceInput;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsActionInput>;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string>;
			alternativeNames?: Array<string>;
			config: FlatfilePropertyEnumPropertyConfigInput;
	  };

/** If provided, the reference filter will narrow the set of records in the reference sheet used as the set of valid values for the record. Only rows where the value in the reference sheet's refField matches the value in this record's recordField will be used. */
export type FlatfilePropertyReferenceFilterInput = {
	/** The field key of the reference sheet to filter with */
	refField: string;
	/** The field key of the record used to filter the reference field */
	recordField: string;
};

export type FlatfilePropertyReferenceListPropertyConfigInput = {
	/** Full path reference to a sheet configuration. Must be in the same workbook. */
	ref: string;
	/** Key of the property to use as the reference key. Defaults to `id` */
	key: string;
	/** Optional filter to narrow the set of records in the reference sheet used as valid values */
	filter?: FlatfilePropertyReferenceFilterInput;
};

export type FlatfilePropertyReferencePropertyConfigInput = {
	/** Full path reference to a sheet configuration. Must be in the same workbook. */
	ref: string;
	/** Key of the property to use as the reference key. Defaults to `id` */
	key: string;
	/** Optional filter to narrow the set of records in the reference sheet used as valid values */
	filter?: FlatfilePropertyReferenceFilterInput;
	/** The type of relationship this defines */
	relationship?: FlatfilePropertyReferencePropertyRelationshipInput;
};

export type FlatfilePropertyReferencePropertyRelationshipInput =
	| 'has-one'
	| 'has-many';

export type FlatfilePropertyRequiredConstraintConfigInput = {
	/** Custom validation message to display when the constraint fails */
	message?: string;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationTypeInput;
};

export type FlatfilePropertyStringConfigInput = {
	size: FlatfilePropertyStringConfigOptionsInput;
};

/** How much text should be storeable in this field */
export type FlatfilePropertyStringConfigOptionsInput =
	| 'tiny'
	| 'normal'
	| 'medium'
	| 'long';

export type FlatfilePropertyUniqueConstraintConfigInput = {
	/** Ignore casing when determining uniqueness */
	caseSensitive?: boolean;
	/** Do not flag empty values as duplicate */
	ignoreEmpty?: boolean;
	/** Custom validation message to display when the constraint fails */
	message?: string;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationTypeInput;
};

/** CellConfig */
export type FlatfileRecordsCellConfigInput = {
	readonly?: boolean;
};

export type FlatfileRecordsCellValueInput = {
	valid?: boolean;
	messages?: Array<FlatfileRecordsValidationMessageInput>;
	/** Deprecated, use record level metadata instead. */
	metadata?: Record<string, FlatfileJsonValue>;
	value?: FlatfileRecordsCellValueUnionInput;
	layer?: string;
	updatedAt?: string;
};

export type FlatfileRecordsCellValueUnionInput =
	| string
	| number
	| boolean
	| Array<string>;

/** A single row of data in a Sheet */
export type FlatfileRecordsRecordInput = {
	id: FlatfileCommonsRecordIdInput;
	/** Deprecated, use `commitId` instead. */
	versionId?: FlatfileCommonsVersionIdInput;
	commitId?: FlatfileCommonsCommitIdInput;
	/** Auto-generated value based on whether the record contains a field with an error message. Cannot be set via the API. */
	valid?: boolean;
	/** This record level `messages` property is deprecated and no longer stored or used. Use the `messages` property on the individual cell values instead. This property will be removed in a future release. */
	messages?: Array<FlatfileRecordsValidationMessageInput>;
	metadata?: Record<string, FlatfileJsonValue>;
	config?: FlatfileRecordsRecordConfigInput;
	values: FlatfileRecordsRecordDataInput;
};

/** Configuration of a record or specific fields in the record */
export type FlatfileRecordsRecordConfigInput = {
	readonly?: boolean;
	fields?: Record<string, FlatfileRecordsCellConfigInput>;
	markedForDeletion?: boolean;
};

/** A single row of data in a Sheet */
export type FlatfileRecordsRecordDataInput = Record<
	string,
	FlatfileRecordsCellValueInput
>;

/** List of Record objects */
export type FlatfileRecordsRecordsInput = Array<FlatfileRecordsRecordInput>;

/** Record data validation messages */
export type FlatfileRecordsValidationMessageInput = {
	field?: string;
	type?: FlatfileRecordsValidationTypeInput;
	source?: FlatfileRecordsValidationSourceInput;
	message?: string;
	/** This JSONPath is based on the root of mapped cell object. */
	path?: FlatfileCommonsJSONPathStringInput;
};

export type FlatfileRecordsValidationSourceInput =
	| 'required-constraint'
	| 'unique-constraint'
	| 'custom-logic'
	| 'unlinked'
	| 'invalid-option'
	| 'is-artifact';

export type FlatfileRecordsValidationTypeInput = 'error' | 'warn' | 'info';

export type FlatfileSheetsCompositeUniqueConstraintConfigInput = {
	/** Custom validation message to display when the constraint fails */
	message?: string;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationTypeInput;
};

export type FlatfileSheetsCompositeUniqueConstraintStrategyInput =
	| 'hash'
	| 'concat';

export type FlatfileSheetsSheetAccessInput =
	| '*'
	| 'add'
	| 'edit'
	| 'delete'
	| 'import';

/** Describes shape of data as well as behavior */
export type FlatfileSheetsSheetConfigInput = {
	/** The name of your Sheet as it will appear to your end users. */
	name: string;
	/** A sentence or two describing the purpose of your Sheet. */
	description?: string;
	/** A unique identifier for your Sheet. */
	slug?: string;
	/** A boolean specifying whether or not this sheet is read only. Read only sheets are not editable by end users. */
	readonly?: boolean;
	/** Allow end users to add fields during mapping. */
	allowAdditionalFields?: boolean;
	/** The minimum confidence required to automatically map a field */
	mappingConfidenceThreshold?: number;
	/** Control Sheet-level access for all users. */
	access?: Array<FlatfileSheetsSheetAccessInput>;
	/** Where you define your Sheet's data schema. */
	fields: Array<FlatfilePropertyPropertyInput>;
	/** An array of actions that end users can perform on this Sheet. */
	actions?: Array<FlatfileCommonsActionInput>;
	/** Useful for any contextual metadata regarding the schema. Store any valid json */
	metadata?: FlatfileJsonValue;
	/** An array of constraints that end users can perform on this Sheet. */
	constraints?: Array<FlatfileSheetsSheetConstraintInput>;
	/** An array of treatments that define the behavior of the sheet. */
	treatments?: Array<FlatfileSheetsSheetTreatmentsInput>;
	/** Collection in which to group the sheet */
	collection?: string;
};

export type FlatfileSheetsSheetConfigOrUpdateInput = {
	/** The name of your Sheet as it will appear to your end users. */
	name?: string;
	/** A sentence or two describing the purpose of your Sheet. */
	description?: string;
	/** A unique identifier for your Sheet. **Required when updating a Workbook.** */
	slug?: string;
	/** A boolean specifying whether or not this sheet is read only. Read only sheets are not editable by end users. */
	readonly?: boolean;
	/** Allow end users to add fields during mapping. */
	allowAdditionalFields?: boolean;
	/** The minimum confidence required to automatically map a field */
	mappingConfidenceThreshold?: number;
	/** Control Sheet-level access for all users. */
	access?: Array<FlatfileSheetsSheetAccessInput>;
	/** Where you define your Sheet's data schema. */
	fields?: Array<FlatfilePropertyPropertyInput>;
	/** An array of actions that end users can perform on this Sheet. */
	actions?: Array<FlatfileCommonsActionInput>;
	/** An array of treatments that define the behavior of the sheet. */
	treatments?: Array<FlatfileSheetsSheetTreatmentsInput>;
	/** Collection in which to group the sheet */
	collection?: string;
	/** The ID of the Sheet. */
	id?: FlatfileCommonsSheetIdInput;
	/** The ID of the Workbook. */
	workbookId?: FlatfileCommonsWorkbookIdInput;
	/** Describes shape of data as well as behavior. */
	config?: FlatfileSheetsSheetConfigInput;
	/** Useful for any contextual metadata regarding the sheet. Store any valid json */
	metadata?: FlatfileJsonValue;
	/** The scoped namespace of the Sheet. */
	namespace?: string;
	/** Date the sheet was last updated */
	updatedAt?: string;
	/** Date the sheet was created */
	createdAt?: string;
};

export type FlatfileSheetsSheetConstraintInput =
	| {
			/** Discriminator value: unique */
			type: 'unique';
			/** The name of the constraint */
			name: string;
			/** The fields that must be unique together */
			fields: Array<string>;
			/** Fields that, when empty, will cause this unique constraint to be ignored */
			requiredFields?: Array<string>;
			strategy: FlatfileSheetsCompositeUniqueConstraintStrategyInput;
			/** Configuration options for the composite unique constraint */
			config?: FlatfileSheetsCompositeUniqueConstraintConfigInput;
	  }
	| {
			/** Discriminator value: external */
			type: 'external';
			validator: string;
			/** The fields that must be unique together */
			fields?: Array<string>;
			/** Any type */
			config?: FlatfileJsonValue;
	  };

export type FlatfileSheetsSheetTreatmentsInput =
	| 'CLIPPED_FROM_SHEET'
	| 'ENUM_REFERENCE';

export type FlatfileSpacesGetSpacesSortFieldInput =
	| 'name'
	| 'workbooksCount'
	| 'filesCount'
	| 'environmentId'
	| 'createdByUserName'
	| 'createdAt'
	| 'lastActivityAt';

export type FlatfileSpacesSpaceAccessInput = '*' | 'upload';

/** Settings for a space */
export type FlatfileSpacesSpaceSettingsInput = {
	/** The sidebar configuration for the space. (This will eventually replace metadata.sidebarconfig) */
	sidebarConfig?: FlatfileSpacesSpaceSidebarConfigInput;
	/** The name of the job that needs to complete before navigating to file mapping */
	filesMappedAfterJob?: string;
	/** The extraction options for CSV files. */
	extractionOptions?: FlatfileFilesHeaderDetectionOptionsInput;
	/** List of action names to omit from the space interface (e.g., 'file.import', 'records.delete', 'records.download') */
	omitActions?: Array<string>;
	/** Whether to hide the floating toolbar at the bottom that appears when rows are selected */
	omitRowSelectionToolbar?: boolean;
};

export type FlatfileSpacesSpaceSidebarConfigInput = {
	/** Used to set the order of workbooks in the sidebar. This will not affect workbooks that are pinned and workbooks that are not specified here will be sorted alphabetically. */
	workbookSidebarOrder?: Array<FlatfileCommonsWorkbookIdInput>;
};

export type FlatfileWorkbooksStorageStrategyInput =
	| 'RAINBOW_TABLES'
	| 'CELL_HISTORY'
	| 'HYPERCUBE'
	| 'QUICKSTORE'
	| 'DUCKDB'
	| 'FOREIGNDB'
	| 'MEMCSV';

/** Settings for a workbook */
export type FlatfileWorkbooksWorkbookConfigSettingsInput = {
	/** Whether to track changes for this workbook. Defaults to false. Tracking changes on a workbook allows for disabling workbook and sheet actions while data in the workbook is still being processed. You must run a recordHook listener if you enable this feature. */
	trackChanges?: boolean;
	/** When noMappingRedirect is set to true, dragging a file into a sheet will not redirect to the mapping screen. Defaults to false. */
	noMappingRedirect?: boolean;
	/** Used to set the order of sheets in the sidebar. Sheets that are not specified will be shown after those listed. */
	sheetSidebarOrder?: Array<FlatfileCommonsSheetIdInput>;
	/** Whether to automatically run analysis on the workbook when the inlineTransform feature is enabled. Defaults to true. */
	autoRunAnalysis?: boolean;
};

/** Available treatments for a workbook */
export type FlatfileWorkbooksWorkbookTreatmentsInput =
	| 'EXTRACTED_FROM_SOURCE'
	| 'SMALL_DATA';

/** An account */
export type FlatfileAccountsAccount = {
	id?: FlatfileCommonsAccountId | null;
	name?: string | null;
	primaryDomain?: string | null;
	subdomain?: string | null;
	vanityDomainDashboard?: string | null;
	vanityDomainSpaces?: string | null;
	embeddedDomainWhitelist?: Array<string> | null;
	customFromEmail?: string | null;
	stripeCustomerId?: string | null;
	metadata?: Record<string, FlatfileJsonValue> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	defaultAppId?: FlatfileCommonsAppId | null;
	dashboard?: number | null;
};

export type FlatfileAccountsAccountResponse = {
	data?: FlatfileAccountsAccount | null;
};

/** The different export type formats available. */
export type FlatfileAgentExportsAgentExportType = string;

/** Account ID */
export type FlatfileCommonsAccountId = string;

export type FlatfileCommonsAction = {
	/** **This is deprecated. Use `operation` instead.** */
	slug?: string | null;
	/** This will become the job operation that is triggered */
	operation?: string | null;
	/** Foreground and toolbarBlocking action mode will prevent interacting with the resource until complete */
	mode?: FlatfileCommonsActionMode | null;
	/** A tooltip that appears when hovering the action button */
	tooltip?: string | null;
	messages?: Array<FlatfileCommonsActionMessage> | null;
	/** **This is deprecated.** */
	type?: string | null;
	/** The text that appears in the dialog after the action is clicked. */
	description?: string | null;
	/** Determines if the action should happen on a regular cadence. */
	schedule?: FlatfileCommonsActionSchedule | null;
	/** A primary action will be more visibly present, whether in Sheet or Workbook. */
	primary?: boolean | null;
	/** Whether to show a modal to confirm the action */
	confirm?: boolean | null;
	/** Icon will work on primary actions. It will only accept an already existing Flatfile design system icon. */
	icon?: string | null;
	/** **This is deprecated. Use `constraints` instead.** */
	requireAllValid?: boolean | null;
	/** **This is deprecated. Use `constraints` instead.** */
	requireSelection?: boolean | null;
	/** Adds an input form for this action after it is clicked. */
	inputForm?: FlatfileCommonsInputForm | null;
	/** A limitation or restriction on the action. */
	constraints?: Array<FlatfileCommonsActionConstraint> | null;
	mount?: FlatfileCommonsActionMount | null;
	guide?: FlatfileCommonsGuide | null;
	guardrail?: FlatfileCommonsGuardrail | null;
	/** The action that this action was cloned from */
	createdFrom?: FlatfileCommonsActionId | null;
	/** The last time this action was propagated to a workbook */
	lastPropagatedAt?: string | null;
	/** The time this action was deleted */
	deletedAt?: string | null;
	/** When enabled, shows dynamic confirmation messages based on record validation status instead of the static description */
	invalidConditionalMessaging?: boolean | null;
	/** Custom message to show when all records are valid (only used when invalidConditionalMessaging is true) */
	validRecordsMessage?: string | null;
	/** Custom message to show when there are invalid records (only used when invalidConditionalMessaging is true) */
	invalidRecordsMessage?: string | null;
	/** The text on the Button itself */
	label?: string | null;
};

export type FlatfileCommonsActionConstraint =
	| {
			/** Discriminator value: hasAllValid */
			type?: string | null;
			ignoreSelection?: boolean | null;
	  }
	| {
			/** Discriminator value: hasSelection */
			type?: string | null;
	  }
	| {
			/** Discriminator value: hasData */
			type?: string | null;
	  }
	| {
			/** Discriminator value: hasColumnEnabled */
			type?: string | null;
	  };

/** Action ID */
export type FlatfileCommonsActionId = string;

export type FlatfileCommonsActionMessage = {
	type?: FlatfileCommonsActionMessageType | null;
	content?: string | null;
};

export type FlatfileCommonsActionMessageType = string;

/** Foreground actions will prevent interacting with the resource until complete */
export type FlatfileCommonsActionMode = string;

export type FlatfileCommonsActionMount =
	| {
			/** Discriminator value: sheet */
			type?: string | null;
			slugs?: Array<string> | null;
	  }
	| {
			/** Discriminator value: workbook */
			type?: string | null;
			slugs?: Array<string> | null;
	  }
	| {
			/** Discriminator value: field */
			type?: string | null;
			keys?: Array<string> | null;
	  }
	| {
			/** Discriminator value: document */
			type?: string | null;
	  }
	| {
			/** Discriminator value: file */
			type?: string | null;
	  };

export type FlatfileCommonsActionSchedule = string;

/** Actor ID */
export type FlatfileCommonsActorId = string;

/** App ID */
export type FlatfileCommonsAppId = string;

/** Commit ID */
export type FlatfileCommonsCommitId = string;

/** Data Clip ID */
export type FlatfileCommonsDataClipId = string;

/** Environment ID */
export type FlatfileCommonsEnvironmentId = string;

/** File ID */
export type FlatfileCommonsFileId = string;

/** Options to filter records */
export type FlatfileCommonsFilter = string;

/** Use this to narrow the valid/error filter results to a specific field */
export type FlatfileCommonsFilterField = string;

export type FlatfileCommonsGuardrail = {
	/** Markdown guardrail for this action */
	content?: string | null;
};

export type FlatfileCommonsGuide = {
	/** Markdown guidance for this action */
	content?: string | null;
};

export type FlatfileCommonsInputConfig = {
	options?: Array<FlatfileCommonsInputEnumPropertyOption> | null;
};

export type FlatfileCommonsInputConstraint = {
	type?: FlatfileCommonsInputConstraintType | null;
};

export type FlatfileCommonsInputConstraintType = string;

export type FlatfileCommonsInputEnumPropertyOption = {
	/** A visual label for this option, defaults to value if not provided */
	label?: string | null;
	/** A short description for this option */
	description?: string | null;
	/** An optional color to assign this option */
	color?: string | null;
	/** A reference pointer to a previously registered icon */
	icon?: string | null;
	/** An arbitrary JSON object to be associated with this option and made available to hooks */
	meta?: Record<string, FlatfileJsonValue> | null;
	/** The value or ID of this option. This value will be sent in egress. The type is a string | integer | boolean. */
	value?: FlatfileJsonValue | null;
};

export type FlatfileCommonsInputField = {
	/** Unique key for a Field. */
	key?: string | null;
	/** Visible name of a Field. */
	label?: string | null;
	/** Brief description below the name of the Field. */
	description?: string | null;
	/** Field Types inform the user interface how to sort and display data. */
	type?: string | null;
	/** Default value for a Field. */
	defaultValue?: FlatfileJsonValue | null;
	/** Additional configuration for enum Fields. */
	config?: FlatfileCommonsInputConfig | null;
	/** Indicate additional validations that will be applied to the Field. */
	constraints?: Array<FlatfileCommonsInputConstraint> | null;
};

export type FlatfileCommonsInputForm = {
	type?: FlatfileCommonsInputFormType | null;
	fields?: Array<FlatfileCommonsInputField> | null;
};

export type FlatfileCommonsInputFormType = string;

/** A JSONPath string - https://www.rfc-editor.org/rfc/rfc9535 */
export type FlatfileCommonsJSONPathString = string;

/** Pipeline Job ID */
export type FlatfileCommonsJobId = string;

/** pagination info */
export type FlatfileCommonsPagination = {
	/** current page of results */
	currentPage?: number | null;
	/** total number of pages of results */
	pageCount?: number | null;
	/** total available results */
	totalCount?: number | null;
};

/** Record ID */
export type FlatfileCommonsRecordId = string;

/** Runbook ID */
export type FlatfileCommonsRunbookId = string;

/** Use this to narrow the searchValue results to a specific field */
export type FlatfileCommonsSearchField = string;

/** Search for the given value, returning matching rows. For exact matches, wrap the value in double quotes ("Bob"). To search for null values, send empty double quotes ("") */
export type FlatfileCommonsSearchValue = string;

/** Sheet ID */
export type FlatfileCommonsSheetId = string;

/** Sort direction - asc (ascending) or desc (descending) */
export type FlatfileCommonsSortDirection = string;

/** Name of field by which to sort records */
export type FlatfileCommonsSortField = string;

/** Space Config ID */
export type FlatfileCommonsSpaceConfigId = string;

/** Space ID */
export type FlatfileCommonsSpaceId = string;

/** Informs whether or not a request was successful */
export type FlatfileCommonsSuccess = {
	data?: FlatfileCommonsSuccessData | null;
};

export type FlatfileCommonsSuccessData = {
	success?: boolean | null;
};

/** User ID */
export type FlatfileCommonsUserId = string;

/** Version ID */
export type FlatfileCommonsVersionId = string;

/** Workbook ID */
export type FlatfileCommonsWorkbookId = string;

export type FlatfileDataClipsRemovedFromMainResolution = string;

export type FlatfileDataClipsResolveTo = string;

export type FlatfileEnvironmentsEnvironment = {
	id?: FlatfileCommonsEnvironmentId | null;
	accountId?: FlatfileCommonsAccountId | null;
	/** The name of the environment */
	name?: string | null;
	/** Whether or not the environment is a production environment */
	isProd?: boolean | null;
	guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnum> | null;
	features?: Record<string, FlatfileJsonValue> | null;
	metadata?: Record<string, FlatfileJsonValue> | null;
	translationsPath?: string | null;
	namespaces?: Array<string> | null;
	languageOverride?: string | null;
};

export type FlatfileEnvironmentsEnvironmentResponse = {
	data?: FlatfileEnvironmentsEnvironment | null;
};

/** The type of authentication to use for guests */
export type FlatfileEnvironmentsGuestAuthenticationEnum = string;

export type FlatfileEnvironmentsListEnvironmentsResponse = {
	data?: Array<FlatfileEnvironmentsEnvironment> | null;
	pagination?: FlatfileCommonsPagination | null;
};

/** Any uploaded file of any type */
export type FlatfileFilesFile = {
	id?: FlatfileCommonsFileId | null;
	/** Original filename */
	name?: string | null;
	/** Description of the file */
	description?: string | null;
	/** Extension of the file */
	ext?: string | null;
	/** MIME Type of the file */
	mimetype?: string | null;
	/** Text encoding of the file */
	encoding?: string | null;
	status?: FlatfileFilesModelFileStatusEnum | null;
	/** The storage mode of file */
	mode?: FlatfileFilesMode | null;
	/** Size of file in bytes */
	size?: number | null;
	/** Number of bytes that have been uploaded so far (useful for progress tracking) */
	bytesReceived?: number | null;
	/** Date the file was created */
	createdAt?: string | null;
	/** Date the file was last updated */
	updatedAt?: string | null;
	/** Date the file was expired */
	expiredAt?: string | null;
	spaceId?: FlatfileCommonsSpaceId | null;
	workbookId?: FlatfileCommonsWorkbookId | null;
	sheetId?: FlatfileCommonsSheetId | null;
	actions?: Array<FlatfileCommonsAction> | null;
	origin?: FlatfileFilesFileOrigin | null;
	treatments?: Array<FlatfileFilesFileTreatments> | null;
};

export type FlatfileFilesFileOrigin = string;

export type FlatfileFilesFileResponse = {
	data?: FlatfileFilesFile | null;
};

export type FlatfileFilesFileTreatments = string;

export type FlatfileFilesHeaderDetectionAlgorithm = string;

export type FlatfileFilesHeaderDetectionOptions = {
	algorithm?: FlatfileFilesHeaderDetectionAlgorithm | null;
	rowsToSearch?: number | null;
	skip?: number | null;
	headers?: Array<string> | null;
	rowNumbers?: Array<number> | null;
};

export type FlatfileFilesListFilesResponse = {
	pagination?: FlatfileCommonsPagination | null;
	data?: Array<FlatfileFilesFile> | null;
};

export type FlatfileFilesMode = string;

/** Status of the file. Partial: File is uploaded but not yet processed. Analyzing: Smart Extract is running. Analyzed: Smart Extract has finished running. Complete: File has been extracted and is ready to be used. Archived: File has been archived. Purged: File has been purged. Failed: File has… */
export type FlatfileFilesModelFileStatusEnum = string;

/** The type of flag operation to perform */
export type FlatfileFlagsFlagOperation = string;

/** The configuration for an add records to DataClip job */
export type FlatfileJobsAddRecordsToDataClipJobConfig = {
	dataClipId?: FlatfileCommonsDataClipId | null;
	sheetId?: FlatfileCommonsSheetId | null;
};

/** The configuration for an agent export job */
export type FlatfileJobsAgentExportJobConfig = {
	exportType?: FlatfileAgentExportsAgentExportType | null;
};

/** The configuration for an agent promotion job */
export type FlatfileJobsAgentPromotionJobConfig = {
	/** The environment ID where the agent should be promoted */
	targetEnvironmentId?: FlatfileCommonsEnvironmentId | null;
	/** The space ID where the agent is being promoted from */
	spaceId?: FlatfileCommonsSpaceId | null;
};

export type FlatfileJobsAiGenerateBlueprintConstraintsJobConfig = {
	spaceId?: FlatfileCommonsSpaceId | null;
	workbookId?: FlatfileCommonsWorkbookId | null;
};

export type FlatfileJobsAiGenerateBlueprintJobConfig = {
	spaceId?: FlatfileCommonsSpaceId | null;
	appId?: FlatfileCommonsAppId | null;
};

export type FlatfileJobsAiGenerateConstraintJobConfig = {
	spaceId?: FlatfileCommonsSpaceId | null;
	constraints?: Array<FlatfilePropertyStoredConstraint> | null;
	/** A description of what the constraint to be generated should do */
	description?: string | null;
};

export type FlatfileJobsAiGenerateSampleDataJobConfig = {
	spaceId?: FlatfileCommonsSpaceId | null;
	appId?: FlatfileCommonsAppId | null;
};

/** Configuration for AI-powered rule creation jobs that generate or replace field constraints */
export type FlatfileJobsAiRuleCreationJobConfig = {
	/** Display name for the rule to be created */
	label?: string | null;
	/** The natural language description of the rule to be created */
	prompt?: string | null;
	/** The ID of the sheet containing the field to create/update the rule for */
	sheetId?: FlatfileCommonsSheetId | null;
	/** The key of the field to create/update the rule for */
	fieldKey?: string | null;
	/** To edit an existing rule, provide the index of the constraint in the constraints array for the field and that constraint will be replaced. */
	index?: number | null;
};

/** The configuration for a bulk flag mutation job */
export type FlatfileJobsBulkMutateFlagsJobConfig = {
	/** The workbook to perform flag mutations on */
	workbookId?: FlatfileCommonsWorkbookId | null;
	/** Record IDs to exclude from the operation */
	exceptions?: Array<string> | null;
	/** Query string to filter records */
	query?: string | null;
	/** Filter object to apply to records */
	filter?: FlatfileJsonValue | null;
	/** Field to filter on */
	filterField?: string | null;
	/** Value to search for */
	searchValue?: string | null;
	/** Field to search in */
	searchField?: string | null;
	/** General search query */
	q?: string | null;
	/** Specific record IDs to target */
	ids?: Array<string> | null;
	/** Label for snapshot before mutation */
	snapshotLabel?: string | null;
	/** The flag mutation configuration */
	mutation?: FlatfileJobsFlagMutationConfig | null;
};

export type FlatfileJobsCaptureRoutineJobConfig = {
	sourceJobId?: FlatfileCommonsJobId | null;
	runbookId?: FlatfileCommonsRunbookId | null;
};

/** The configuration for a company research job */
export type FlatfileJobsCompanyResearchJobConfig = {
	/** The onboarding id */
	onboardingId?: string | null;
	/** The url of the company to research */
	url?: string | null;
	/** The name of the company to research */
	companyName?: string | null;
};

/** The configuration for an onboarding job */
export type FlatfileJobsConfigureDemoJobConfig = {
	/** The name of the company */
	companyName?: string | null;
};

/** The configuration for a delete job */
export type FlatfileJobsDeleteRecordsJobConfig = {
	/** Options to filter records (default=none) */
	filter?: FlatfileCommonsFilter | null;
	/** Use this to narrow the valid/error filter results to a specific field (Requires filter to be set) */
	filterField?: FlatfileCommonsFilterField | null;
	searchValue?: FlatfileCommonsSearchValue | null;
	searchField?: FlatfileCommonsSearchField | null;
	/** FFQL query to filter records */
	q?: string | null;
	sheet?: FlatfileCommonsSheetId | null;
	/** List of record ids to exclude from deletion */
	exceptions?: Array<FlatfileCommonsRecordId> | null;
	/** If specified, a snapshot will be generated with this label */
	snapshotLabel?: string | null;
};

/** The driver to use for extracting data from the file */
export type FlatfileJobsDriver = string;

export type FlatfileJobsEmptyObject = Record<string, FlatfileJsonValue>;

export type FlatfileJobsExportJobConfig = {
	options?: FlatfileJobsExportOptions | null;
};

export type FlatfileJobsExportOptions = {
	/** Deprecated, use `commitId` instead */
	versionId?: FlatfileCommonsVersionId | null;
	/** If provided, the snapshot version of the workbook will be used for the export */
	commitId?: FlatfileCommonsCommitId | null;
	/** The field to sort the records on */
	sortField?: FlatfileCommonsSortField | null;
	/** The direction to sort the records */
	sortDirection?: FlatfileCommonsSortDirection | null;
	/** The filter to apply to the records */
	filter?: FlatfileCommonsFilter | null;
	/** The field to filter on */
	filterField?: FlatfileCommonsFilterField | null;
	/** The value to search for */
	searchValue?: FlatfileCommonsSearchValue | null;
	/** The field to search for the search value in */
	searchField?: FlatfileCommonsSearchField | null;
	/** The FFQL query to filter records */
	q?: string | null;
	/** The Record Ids param (ids) is a list of record ids that can be passed to several record endpoints allowing the user to identify specific records to INCLUDE in the query, or specific records to EXCLUDE, depending on whether or not filters are being applied. When passing a query param that filters… */
	ids?: Array<FlatfileCommonsRecordId> | null;
};

export type FlatfileJobsFileJobConfig = {
	/** The driver to use for extracting data from the file */
	driver?: FlatfileJobsDriver | null;
	/** The options to use for extracting data from the file */
	options?: Record<string, FlatfileJsonValue> | null;
	/** The row number of the header row detected at extraction time */
	detectedHeaderRow?: number | null;
};

export type FlatfileJobsFindAndReplaceJobConfig = {
	/** The filter to apply to the records */
	filter?: FlatfileCommonsFilter | null;
	/** The field to filter on */
	filterField?: FlatfileCommonsFilterField | null;
	/** The value to search for */
	searchValue?: FlatfileCommonsSearchValue | null;
	/** The field to search for the search value in */
	searchField?: FlatfileCommonsSearchField | null;
	/** The FFQL query to filter records */
	q?: string | null;
	/** The Record Ids param (ids) is a list of record ids that can be passed to several record endpoints allowing the user to identify specific records to INCLUDE in the query, or specific records to EXCLUDE, depending on whether or not filters are being applied. When passing a query param that filters… */
	ids?: Array<FlatfileCommonsRecordId> | null;
	/** A value to find for a given field in a sheet. Wrap the value in "" for exact match */
	find?: FlatfileRecordsCellValueUnion | null;
	/** The value to replace found values with */
	replace?: FlatfileRecordsCellValueUnion | null;
	/** A unique key used to identify a field in a sheet */
	fieldKey?: string | null;
	/** If specified, a snapshot will be generated with this label */
	snapshotLabel?: string | null;
};

/** Configuration for flag mutation operations */
export type FlatfileJobsFlagMutationConfig = {
	/** The type of mutation (always "flag") */
	type?: string | null;
	/** The operation to perform */
	operation?: FlatfileFlagsFlagOperation | null;
	/** The flag data for the operation */
	flag?: FlatfileJobsFlagMutationConfigData | null;
	/** Array of flag slugs for delete operation */
	flags?: Array<string> | null;
};

/** Flag data for mutation operations */
export type FlatfileJobsFlagMutationConfigData = {
	/** The flag slug */
	slug?: string | null;
	/** The flag label */
	label?: string | null;
	/** The flag color in hex format */
	colorHex?: string | null;
};

/** A single unit of work that will execute asynchronously */
export type FlatfileJobsJob = {
	/** The type of job */
	type?: FlatfileJobsJobType | null;
	/** the type of operation to perform on the data. For example, "export". */
	operation?: string | null;
	source?: FlatfileJobsJobSource | null;
	destination?: FlatfileJobsJobDestination | null;
	config?: FlatfileJobsJobUpdateConfig | null;
	/** the type of trigger to use for this job */
	trigger?: FlatfileJobsTrigger | null;
	/** the status of the job */
	status?: FlatfileJobsJobStatus | null;
	/** the progress of the job. Whole number between 0 and 100 */
	progress?: number | null;
	fileId?: FlatfileCommonsFileId | null;
	/** the mode of the job */
	mode?: FlatfileJobsJobMode | null;
	/** Input parameters for this job type. */
	input?: Record<string, FlatfileJsonValue> | null;
	/** Subject parameters for this job type. */
	subject?: FlatfileJobsJobSubject | null;
	/** Outcome summary of job. */
	outcome?: Record<string, FlatfileJsonValue> | null;
	/** Information computed during job execution can be stored here */
	result?: Record<string, FlatfileJsonValue> | null;
	/** Current status of job in text */
	info?: string | null;
	/** Indicates if Flatfile is managing the control flow of this job or if it is being manually tracked. */
	managed?: boolean | null;
	/** The id of the environment this job belongs to */
	environmentId?: FlatfileCommonsEnvironmentId | null;
	/** The part number of this job */
	part?: number | null;
	/** The data for this part of the job */
	partData?: Record<string, FlatfileJsonValue> | null;
	/** The execution mode for this part of the job */
	partExecution?: FlatfileJobsJobPartExecution | null;
	/** The id of the parent job */
	parentId?: FlatfileCommonsJobId | null;
	/** The ids of the jobs that must complete before this job can start */
	predecessorIds?: Array<FlatfileCommonsJobId> | null;
	/** Additional metadata for the job */
	metadata?: Record<string, FlatfileJsonValue> | null;
	id?: FlatfileCommonsJobId | null;
	/** The user, guest, or agent who created the job */
	createdBy?: FlatfileCommonsActorId | null;
	/** Date the item was created */
	createdAt?: string | null;
	/** Date the item was last updated */
	updatedAt?: string | null;
	/** the time that the job started at */
	startedAt?: string | null;
	/** the time that the job finished at */
	finishedAt?: string | null;
	/** the time that the job's outcome has been acknowledged by a user */
	outcomeAcknowledgedAt?: string | null;
	/** The id of the space this job belongs to */
	spaceId?: FlatfileCommonsSpaceId | null;
};

/** The id of the workbook where extracted file data will be sent */
export type FlatfileJobsJobDestination = FlatfileCommonsWorkbookId;

/** the mode of the job */
export type FlatfileJobsJobMode = string;

export type FlatfileJobsJobPartExecution = string;

export type FlatfileJobsJobResponse = {
	data?: FlatfileJobsJob | null;
};

/** The id of a file, workbook, sheet, or app */
export type FlatfileJobsJobSource = string;

/** the status of the job */
export type FlatfileJobsJobStatus = string;

/** Subject parameters for this job type */
export type FlatfileJobsJobSubject =
	| {
			/** Discriminator value: resource */
			type?: string | null;
			id?: string | null;
	  }
	| {
			/** Discriminator value: collection */
			type?: string | null;
			resource?: string | null;
			params?: Record<string, FlatfileJsonValue> | null;
			query?: Record<string, FlatfileJsonValue> | null;
	  };

/** The type of job */
export type FlatfileJobsJobType = string;

export type FlatfileJobsJobUpdateConfig =
	| FlatfileJobsDeleteRecordsJobConfig
	| FlatfileJobsFileJobConfig
	| FlatfileJobsPipelineJobConfig
	| FlatfileJobsExportJobConfig
	| FlatfileJobsMutateJobConfig
	| FlatfileJobsFindAndReplaceJobConfig
	| FlatfileJobsMappingProgramJobConfig
	| FlatfileJobsAiGenerateBlueprintJobConfig
	| FlatfileJobsAiGenerateSampleDataJobConfig
	| FlatfileJobsAiGenerateBlueprintConstraintsJobConfig
	| FlatfileJobsAiGenerateConstraintJobConfig
	| FlatfileJobsAiRuleCreationJobConfig
	| FlatfileJobsCaptureRoutineJobConfig
	| FlatfileJobsRunRunbookJobConfig
	| FlatfileJobsMappingFromPreprocessingJobConfig
	| FlatfileJobsEmptyObject
	| FlatfileJobsAddRecordsToDataClipJobConfig
	| FlatfileJobsUpdateDataClipResolutionsJobConfig
	| FlatfileJobsAgentExportJobConfig
	| FlatfileJobsAgentPromotionJobConfig
	| FlatfileJobsCompanyResearchJobConfig
	| FlatfileJobsConfigureDemoJobConfig
	| FlatfileJobsBulkMutateFlagsJobConfig;

export type FlatfileJobsListJobsResponse = {
	pagination?: FlatfileCommonsPagination | null;
	data?: Array<FlatfileJobsJob> | null;
};

export type FlatfileJobsMappingFromPreprocessingJobConfig = {
	/** Any type */
	proposal?: FlatfileJsonValue | null;
	mappingJobId?: FlatfileCommonsJobId | null;
};

export type FlatfileJobsMappingProgramJobConfig = {
	sourceSheetId?: FlatfileCommonsSheetId | null;
	destinationSheetId?: FlatfileCommonsSheetId | null;
	mappingRules?: Array<Record<string, FlatfileJsonValue>> | null;
	canRecompute?: boolean | null;
};

export type FlatfileJobsMutateJobConfig = {
	sheetId?: FlatfileCommonsSheetId | null;
	/** A JavaScript function that will be run on each record in the sheet, it should return a mutated record. */
	mutateRecord?: string | null;
	/** If the mutation was generated through some sort of id-ed process, this links this job and that process. */
	mutationId?: string | null;
	/** If specified, a snapshot will be generated with this label */
	snapshotLabel?: string | null;
	/** The generated snapshotId will be stored here */
	snapshotId?: string | null;
	filter?: FlatfileCommonsFilter | null;
	filterField?: FlatfileCommonsFilterField | null;
	searchValue?: FlatfileCommonsSearchValue | null;
	searchField?: FlatfileCommonsSearchField | null;
	q?: string | null;
	/** The Record Ids param (ids) is a list of record ids that can be passed to several record endpoints allowing the user to identify specific records to INCLUDE in the query, or specific records to EXCLUDE, depending on whether or not filters are being applied. When passing a query param that filters… */
	ids?: Array<FlatfileCommonsRecordId> | null;
};

export type FlatfileJobsPipelineJobConfig = {
	sourceSheetId?: FlatfileCommonsSheetId | null;
	destinationSheetId?: FlatfileCommonsSheetId | null;
	runbookId?: FlatfileCommonsRunbookId | null;
};

export type FlatfileJobsRunRunbookJobConfig = {
	sourceSheetId?: FlatfileCommonsSheetId | null;
	runbookId?: FlatfileCommonsRunbookId | null;
};

/** The type of trigger to use for this job */
export type FlatfileJobsTrigger = string;

/** Configuration for a data clip resolution job */
export type FlatfileJobsUpdateDataClipResolutionsJobConfig = {
	/** The ID of the data clip to resolve */
	clipId?: FlatfileCommonsDataClipId | null;
	/** The ID of the sheet that contains the data clip */
	clippedSheetId?: FlatfileCommonsSheetId | null;
	resolveTo?: FlatfileDataClipsResolveTo | null;
	removedFromMainResolution?: FlatfileDataClipsRemovedFromMainResolution | null;
	/** Optional. If provided, only this column will be resolved. */
	columnField?: string | null;
	/** Optional. If provided, this value in the column will be replaced with the resolution target. */
	columnValue?: string | null;
};

export type FlatfilePropertyBooleanPropertyConfig = {
	/** Allow a neither true or false state to be stored as `null` */
	allowIndeterminate?: boolean | null;
};

export type FlatfilePropertyConstraint =
	| {
			/** Discriminator value: required */
			type?: string | null;
			config?: FlatfilePropertyRequiredConstraintConfig | null;
	  }
	| {
			/** Discriminator value: unique */
			type?: string | null;
			config?: FlatfilePropertyUniqueConstraintConfig | null;
	  }
	| {
			/** Discriminator value: computed */
			type?: string | null;
	  }
	| {
			/** Discriminator value: external */
			type?: string | null;
			validator?: string | null;
			/** A full description of what this constraint configuration does */
			description?: string | null;
			/** A short description of what this constraint constraint should do, example - values between 1 and 100 */
			label?: string | null;
			/** Any type */
			config?: FlatfileJsonValue | null;
	  }
	| {
			/** Discriminator value: stored */
			type?: string | null;
			/** Must match the constraint validator name. */
			validator?: string | null;
			/** The version of the stored constraint to use. (Defaults to version 1.) */
			version?: number | null;
			/** A full description of what this constraint configuration does */
			description?: string | null;
			/** A short description of what this constraint constraint should do, example - values between 1 and 100 */
			label?: string | null;
			/** Any type */
			config?: FlatfileJsonValue | null;
	  };

export type FlatfilePropertyEnumPropertyConfig = {
	/** Permit the user to create new options for this specific field. */
	allowCustom?: boolean | null;
	options?: Array<FlatfilePropertyEnumPropertyOption> | null;
	/** Sort the options by the value of this property. Defaults to `label`. */
	sortBy?: FlatfilePropertyEnumPropertySortBy | null;
};

export type FlatfilePropertyEnumPropertyOption = {
	/** A visual label for this option */
	label?: string | null;
	/** A short description for this option */
	description?: string | null;
	/** An optional color to assign this option */
	color?: string | null;
	/** A reference pointer to a previously registered icon */
	icon?: string | null;
	/** An arbitrary JSON object to be associated with this option and made available to hooks */
	meta?: Record<string, FlatfileJsonValue> | null;
	/** The value or ID of this option. This value will be sent in egress. The type is a string | integer | boolean. */
	value?: FlatfileJsonValue | null;
	/** Alternative names to match this enum option to */
	alternativeNames?: Array<string> | null;
	/** The order of this option in the list. SortBy must be set to `ordinal` to use this. */
	ordinal?: number | null;
};

export type FlatfilePropertyEnumPropertySortBy = string;

/** Control the appearance of this field when it's displayed in a table or input */
export type FlatfilePropertyFieldAppearance = {
	size?: FlatfilePropertyFieldSize | null;
};

/** The default visual sizing. This sizing may be overridden by a user */
export type FlatfilePropertyFieldSize = string;

export type FlatfilePropertyNumberConfig = {
	/** Number of decimal places to round data to */
	decimalPlaces?: number | null;
};

export type FlatfilePropertyProperty =
	| {
			/** Discriminator value: string */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			config?: FlatfilePropertyStringConfig | null;
	  }
	| {
			/** Discriminator value: number */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean | null;
			config?: FlatfilePropertyNumberConfig | null;
	  }
	| {
			/** Discriminator value: boolean */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			config?: FlatfilePropertyBooleanPropertyConfig | null;
	  }
	| {
			/** Discriminator value: date */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
	  }
	| {
			/** Discriminator value: enum */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean | null;
			/** Will allow multiple values and store / provide the values in an array if set. Not all field types support arrays. Use enum-list type instead. */
			multi?: boolean | null;
			config?: FlatfilePropertyEnumPropertyConfig | null;
	  }
	| {
			/** Discriminator value: reference */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean | null;
			config?: FlatfilePropertyReferencePropertyConfig | null;
	  }
	| {
			/** Discriminator value: reference-list */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			/** Will allow multiple values and store as an array. Use enum-list type instead. */
			isArray?: boolean | null;
			config?: FlatfilePropertyReferenceListPropertyConfig | null;
	  }
	| {
			/** Discriminator value: string-list */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
	  }
	| {
			/** Discriminator value: enum-list */
			type?: string | null;
			key?: string | null;
			/** User friendly field name */
			label?: string | null;
			/** A short description of the field. Markdown syntax is supported. */
			description?: string | null;
			/** A list of constraints that should be applied to this field. This is limited to a maximum of 10 constraints and all external and stored constraints must have unique validator values. */
			constraints?: Array<FlatfilePropertyConstraint> | null;
			readonly?: boolean | null;
			appearance?: FlatfilePropertyFieldAppearance | null;
			/** An array of actions that end users can perform on this Column. */
			actions?: Array<FlatfileCommonsAction> | null;
			/** Useful for any contextual metadata regarding the schema. Store any valid json here. */
			metadata?: FlatfileJsonValue | null;
			/** A unique presentation for a field in the UI. */
			treatments?: Array<string> | null;
			alternativeNames?: Array<string> | null;
			config?: FlatfilePropertyEnumPropertyConfig | null;
	  };

/** If provided, the reference filter will narrow the set of records in the reference sheet used as the set of valid values for the record. Only rows where the value in the reference sheet's refField matches the value in this record's recordField will be used. */
export type FlatfilePropertyReferenceFilter = {
	/** The field key of the reference sheet to filter with */
	refField?: string | null;
	/** The field key of the record used to filter the reference field */
	recordField?: string | null;
};

export type FlatfilePropertyReferenceListPropertyConfig = {
	/** Full path reference to a sheet configuration. Must be in the same workbook. */
	ref?: string | null;
	/** Key of the property to use as the reference key. Defaults to `id` */
	key?: string | null;
	/** Optional filter to narrow the set of records in the reference sheet used as valid values */
	filter?: FlatfilePropertyReferenceFilter | null;
};

export type FlatfilePropertyReferencePropertyConfig = {
	/** Full path reference to a sheet configuration. Must be in the same workbook. */
	ref?: string | null;
	/** Key of the property to use as the reference key. Defaults to `id` */
	key?: string | null;
	/** Optional filter to narrow the set of records in the reference sheet used as valid values */
	filter?: FlatfilePropertyReferenceFilter | null;
	/** The type of relationship this defines */
	relationship?: FlatfilePropertyReferencePropertyRelationship | null;
};

export type FlatfilePropertyReferencePropertyRelationship = string;

export type FlatfilePropertyRequiredConstraintConfig = {
	/** Custom validation message to display when the constraint fails */
	message?: string | null;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationType | null;
};

export type FlatfilePropertyStoredConstraint = {
	/** Must match the constraint validator name. */
	validator?: string | null;
	/** The version of the stored constraint to use. (Defaults to version 1.) */
	version?: number | null;
	/** A full description of what this constraint configuration does */
	description?: string | null;
	/** A short description of what this constraint constraint should do, example - values between 1 and 100 */
	label?: string | null;
	/** Any type */
	config?: FlatfileJsonValue | null;
};

export type FlatfilePropertyStringConfig = {
	size?: FlatfilePropertyStringConfigOptions | null;
};

/** How much text should be storeable in this field */
export type FlatfilePropertyStringConfigOptions = string;

export type FlatfilePropertyUniqueConstraintConfig = {
	/** Ignore casing when determining uniqueness */
	caseSensitive?: boolean | null;
	/** Do not flag empty values as duplicate */
	ignoreEmpty?: boolean | null;
	/** Custom validation message to display when the constraint fails */
	message?: string | null;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationType | null;
};

/** CellConfig */
export type FlatfileRecordsCellConfig = {
	readonly?: boolean | null;
};

export type FlatfileRecordsCellValue = {
	valid?: boolean | null;
	messages?: Array<FlatfileRecordsValidationMessage> | null;
	/** Deprecated, use record level metadata instead. */
	metadata?: Record<string, FlatfileJsonValue> | null;
	value?: FlatfileRecordsCellValueUnion | null;
	layer?: string | null;
	updatedAt?: string | null;
};

export type FlatfileRecordsCellValueUnion =
	| string
	| number
	| boolean
	| Array<string>;

export type FlatfileRecordsCellValueWithLinks = {
	valid?: boolean | null;
	messages?: Array<FlatfileRecordsValidationMessage> | null;
	/** Deprecated, use record level metadata instead. */
	metadata?: Record<string, FlatfileJsonValue> | null;
	value?: FlatfileRecordsCellValueUnion | null;
	layer?: string | null;
	updatedAt?: string | null;
	links?: FlatfileRecordsRecords | null;
};

export type FlatfileRecordsFieldRecordCounts = {
	total?: number | null;
	valid?: number | null;
	error?: number | null;
	empty?: number | null;
};

export type FlatfileRecordsGetRecordsResponse = {
	data?: FlatfileRecordsGetRecordsResponseData | null;
};

/** A list of records with optional record counts */
export type FlatfileRecordsGetRecordsResponseData = {
	success?: boolean | null;
	records?: FlatfileRecordsRecordsWithLinks | null;
	counts?: FlatfileRecordsRecordCounts | null;
	/** Deprecated, use `commitId` instead. */
	versionId?: FlatfileCommonsVersionId | null;
	commitId?: FlatfileCommonsCommitId | null;
};

/** A single row of data in a Sheet */
export type FlatfileRecordsRecord = {
	id?: FlatfileCommonsRecordId | null;
	/** Deprecated, use `commitId` instead. */
	versionId?: FlatfileCommonsVersionId | null;
	commitId?: FlatfileCommonsCommitId | null;
	/** Auto-generated value based on whether the record contains a field with an error message. Cannot be set via the API. */
	valid?: boolean | null;
	/** This record level `messages` property is deprecated and no longer stored or used. Use the `messages` property on the individual cell values instead. This property will be removed in a future release. */
	messages?: Array<FlatfileRecordsValidationMessage> | null;
	metadata?: Record<string, FlatfileJsonValue> | null;
	config?: FlatfileRecordsRecordConfig | null;
	values?: FlatfileRecordsRecordData | null;
};

/** Configuration of a record or specific fields in the record */
export type FlatfileRecordsRecordConfig = {
	readonly?: boolean | null;
	fields?: Record<string, FlatfileRecordsCellConfig> | null;
	markedForDeletion?: boolean | null;
};

export type FlatfileRecordsRecordCounts = {
	total?: number | null;
	valid?: number | null;
	error?: number | null;
	errorsByField?: Record<string, number> | null;
	/** Counts for valid, error, and total records grouped by field key */
	byField?: Record<string, FlatfileRecordsFieldRecordCounts> | null;
};

/** A single row of data in a Sheet */
export type FlatfileRecordsRecordData = Record<
	string,
	FlatfileRecordsCellValue
>;

/** A single row of data in a Sheet, including links to related rows */
export type FlatfileRecordsRecordDataWithLinks = Record<
	string,
	FlatfileRecordsCellValueWithLinks
>;

/** A single row of data in a Sheet, including links to related rows */
export type FlatfileRecordsRecordWithLinks = {
	id?: FlatfileCommonsRecordId | null;
	values?: FlatfileRecordsRecordDataWithLinks | null;
	valid?: boolean | null;
	messages?: Array<FlatfileRecordsValidationMessage> | null;
	metadata?: Record<string, FlatfileJsonValue> | null;
	config?: FlatfileRecordsRecordConfig | null;
};

/** List of Record objects */
export type FlatfileRecordsRecords = Array<FlatfileRecordsRecord>;

export type FlatfileRecordsRecordsResponse = {
	data?: FlatfileRecordsRecordsResponseData | null;
};

export type FlatfileRecordsRecordsResponseData = {
	success?: boolean | null;
	records?: FlatfileRecordsRecordsWithLinks | null;
	counts?: FlatfileRecordsRecordCounts | null;
	/** Deprecated, use `commitId` instead. */
	versionId?: FlatfileCommonsVersionId | null;
	commitId?: FlatfileCommonsCommitId | null;
};

/** List of Record objects, including links to related rows */
export type FlatfileRecordsRecordsWithLinks =
	Array<FlatfileRecordsRecordWithLinks>;

/** Record data validation messages */
export type FlatfileRecordsValidationMessage = {
	field?: string | null;
	type?: FlatfileRecordsValidationType | null;
	source?: FlatfileRecordsValidationSource | null;
	message?: string | null;
	/** This JSONPath is based on the root of mapped cell object. */
	path?: FlatfileCommonsJSONPathString | null;
};

export type FlatfileRecordsValidationSource = string;

export type FlatfileRecordsValidationType = string;

export type FlatfileSheetsCompositeUniqueConstraintConfig = {
	/** Custom validation message to display when the constraint fails */
	message?: string | null;
	/** Validation level (error, warn, info). Defaults to error. */
	level?: FlatfileRecordsValidationType | null;
};

export type FlatfileSheetsCompositeUniqueConstraintStrategy = string;

export type FlatfileSheetsListSheetsResponse = {
	data?: Array<FlatfileSheetsSheet> | null;
};

export type FlatfileSheetsRecordCountsResponse = {
	data?: FlatfileSheetsRecordCountsResponseData | null;
};

export type FlatfileSheetsRecordCountsResponseData = {
	counts?: FlatfileRecordsRecordCounts | null;
	success?: boolean | null;
};

/** A place to store tabular data */
export type FlatfileSheetsSheet = {
	/** The ID of the Sheet. */
	id?: FlatfileCommonsSheetId | null;
	/** The ID of the Workbook. */
	workbookId?: FlatfileCommonsWorkbookId | null;
	/** The name of the Sheet. */
	name?: string | null;
	/** The slug of the Sheet. */
	slug?: string | null;
	/** Describes shape of data as well as behavior */
	config?: FlatfileSheetsSheetConfig | null;
	/** Useful for any contextual metadata regarding the sheet. Store any valid json */
	metadata?: FlatfileJsonValue | null;
	/** The scoped namespace of the Sheet. */
	namespace?: string | null;
	/** The actor who locked the Sheet. */
	lockedBy?: string | null;
	/** Date the sheet was last updated */
	updatedAt?: string | null;
	/** Date the sheet was created */
	createdAt?: string | null;
	/** The time the Sheet was locked. */
	lockedAt?: string | null;
	/** The precomputed counts of records in the Sheet (may not exist). */
	recordCounts?: FlatfileRecordsRecordCounts | null;
	/** The sheet id of the template that was used to create this sheet */
	createdFrom?: FlatfileCommonsSheetId | null;
	/** The last time the sheet template configuration was propagated to this sheet */
	lastPropagatedAt?: string | null;
	/** An array of treatments that define the behavior of the sheet. */
	treatments?: Array<FlatfileSheetsSheetTreatments> | null;
	/** Collection in which to group the sheet */
	collection?: string | null;
};

export type FlatfileSheetsSheetAccess = string;

/** Describes shape of data as well as behavior */
export type FlatfileSheetsSheetConfig = {
	/** The name of your Sheet as it will appear to your end users. */
	name?: string | null;
	/** A sentence or two describing the purpose of your Sheet. */
	description?: string | null;
	/** A unique identifier for your Sheet. */
	slug?: string | null;
	/** A boolean specifying whether or not this sheet is read only. Read only sheets are not editable by end users. */
	readonly?: boolean | null;
	/** Allow end users to add fields during mapping. */
	allowAdditionalFields?: boolean | null;
	/** The minimum confidence required to automatically map a field */
	mappingConfidenceThreshold?: number | null;
	/** Control Sheet-level access for all users. */
	access?: Array<FlatfileSheetsSheetAccess> | null;
	/** Where you define your Sheet's data schema. */
	fields?: Array<FlatfilePropertyProperty> | null;
	/** An array of actions that end users can perform on this Sheet. */
	actions?: Array<FlatfileCommonsAction> | null;
	/** Useful for any contextual metadata regarding the schema. Store any valid json */
	metadata?: FlatfileJsonValue | null;
	/** An array of constraints that end users can perform on this Sheet. */
	constraints?: Array<FlatfileSheetsSheetConstraint> | null;
	/** An array of treatments that define the behavior of the sheet. */
	treatments?: Array<FlatfileSheetsSheetTreatments> | null;
	/** Collection in which to group the sheet */
	collection?: string | null;
};

export type FlatfileSheetsSheetConstraint =
	| {
			/** Discriminator value: unique */
			type?: string | null;
			/** The name of the constraint */
			name?: string | null;
			/** The fields that must be unique together */
			fields?: Array<string> | null;
			/** Fields that, when empty, will cause this unique constraint to be ignored */
			requiredFields?: Array<string> | null;
			strategy?: FlatfileSheetsCompositeUniqueConstraintStrategy | null;
			/** Configuration options for the composite unique constraint */
			config?: FlatfileSheetsCompositeUniqueConstraintConfig | null;
	  }
	| {
			/** Discriminator value: external */
			type?: string | null;
			validator?: string | null;
			/** The fields that must be unique together */
			fields?: Array<string> | null;
			/** Any type */
			config?: FlatfileJsonValue | null;
	  };

export type FlatfileSheetsSheetResponse = {
	data?: FlatfileSheetsSheet | null;
};

export type FlatfileSheetsSheetTreatments = string;

/** List of Space objects */
export type FlatfileSpacesListSpacesResponse = {
	pagination?: FlatfileCommonsPagination | null;
	data?: Array<FlatfileSpacesSpace> | null;
};

/** A place to store your workbooks */
export type FlatfileSpacesSpace = {
	spaceConfigId?: FlatfileCommonsSpaceConfigId | null;
	environmentId?: FlatfileCommonsEnvironmentId | null;
	/** The ID of the primary workbook for the space. This should not be included in create space requests. */
	primaryWorkbookId?: FlatfileCommonsWorkbookId | null;
	/** Metadata for the space */
	metadata?: FlatfileJsonValue | null;
	/** The Space settings. */
	settings?: FlatfileSpacesSpaceSettings | null;
	actions?: Array<FlatfileCommonsAction> | null;
	access?: Array<FlatfileSpacesSpaceAccess> | null;
	/** Only used during creation - will be ignored on update */
	autoConfigure?: boolean | null;
	namespace?: string | null;
	labels?: Array<string> | null;
	translationsPath?: string | null;
	languageOverride?: string | null;
	/** Date when space was archived */
	archivedAt?: string | null;
	/** The ID of the App that space is associated with */
	appId?: FlatfileCommonsAppId | null;
	/** Whether the space is an app template. Only one space per app can be an app template. */
	isAppTemplate?: boolean | null;
	id?: FlatfileCommonsSpaceId | null;
	/** Amount of workbooks in the space */
	workbooksCount?: number | null;
	/** Amount of files in the space */
	filesCount?: number | null;
	createdByUserId?: FlatfileCommonsUserId | null;
	/** User name who created space */
	createdByUserName?: string | null;
	/** Date when space was created */
	createdAt?: string | null;
	/** Date when space was updated */
	updatedAt?: string | null;
	/** Date when space was expired */
	expiredAt?: string | null;
	/** This date marks the most recent activity within the space, tracking actions to the second. Activities include creating or updating records in a sheet, uploading files, or modifying a workbook's configuration. */
	lastActivityAt?: string | null;
	/** Guest link to the space */
	guestLink?: string | null;
	/** The name of the space */
	name?: string | null;
	/** The display order */
	displayOrder?: number | null;
	/** Access token for the space */
	accessToken?: string | null;
	/** Flag for collaborative (project) spaces */
	isCollaborative?: boolean | null;
	/** Size information for the space */
	size?: FlatfileSpacesSpaceSize | null;
	/** Date when the space was upgraded */
	upgradedAt?: string | null;
	/** Type of guest authentication */
	guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnum> | null;
	/** The space id of the template that was used to create this space */
	createdFrom?: FlatfileCommonsSpaceId | null;
	/** The last time the space template configuration was propagated to this space */
	lastPropagatedAt?: string | null;
};

export type FlatfileSpacesSpaceAccess = string;

export type FlatfileSpacesSpaceResponse = {
	data?: FlatfileSpacesSpace | null;
};

/** Settings for a space */
export type FlatfileSpacesSpaceSettings = {
	/** The sidebar configuration for the space. (This will eventually replace metadata.sidebarconfig) */
	sidebarConfig?: FlatfileSpacesSpaceSidebarConfig | null;
	/** The name of the job that needs to complete before navigating to file mapping */
	filesMappedAfterJob?: string | null;
	/** The extraction options for CSV files. */
	extractionOptions?: FlatfileFilesHeaderDetectionOptions | null;
	/** List of action names to omit from the space interface (e.g., 'file.import', 'records.delete', 'records.download') */
	omitActions?: Array<string> | null;
	/** Whether to hide the floating toolbar at the bottom that appears when rows are selected */
	omitRowSelectionToolbar?: boolean | null;
};

export type FlatfileSpacesSpaceSidebarConfig = {
	/** Used to set the order of workbooks in the sidebar. This will not affect workbooks that are pinned and workbooks that are not specified here will be sorted alphabetically. */
	workbookSidebarOrder?: Array<FlatfileCommonsWorkbookId> | null;
};

/** The size of a space */
export type FlatfileSpacesSpaceSize = {
	name?: string | null;
	id?: string | null;
	numUsers?: number | null;
	pdv?: number | null;
	numFiles?: number | null;
};

export type FlatfileVersionsVersion = {
	versionId?: FlatfileCommonsVersionId | null;
};

export type FlatfileVersionsVersionResponse = {
	data?: FlatfileVersionsVersion | null;
};

export type FlatfileWorkbooksListWorkbooksResponse = {
	data?: Array<FlatfileWorkbooksWorkbook> | null;
};

export type FlatfileWorkbooksStorageStrategy = string;

/** A collection of one or more sheets */
export type FlatfileWorkbooksWorkbook = {
	/** ID of the Workbook. */
	id?: FlatfileCommonsWorkbookId | null;
	/** Name of the Workbook. */
	name?: string | null;
	/** Associated Space ID of the Workbook. */
	spaceId?: FlatfileCommonsSpaceId | null;
	/** Associated Environment ID of the Workbook. */
	environmentId?: FlatfileCommonsEnvironmentId | null;
	/** A list of Sheets associated with the Workbook. */
	sheets?: Array<FlatfileSheetsSheet> | null;
	/** A list of labels for the Workbook. */
	labels?: Array<string> | null;
	/** A list of Actions associated with the Workbook. */
	actions?: Array<FlatfileCommonsAction> | null;
	/** The Workbook settings. */
	settings?: FlatfileWorkbooksWorkbookConfigSettings | null;
	/** Metadata for the workbook */
	metadata?: FlatfileJsonValue | null;
	/** Treatments for the workbook */
	treatments?: Array<FlatfileWorkbooksWorkbookTreatments> | null;
	namespace?: string | null;
	/** Date the workbook was last updated */
	updatedAt?: string | null;
	/** Date the workbook was created */
	createdAt?: string | null;
	/** Date the workbook was created */
	expiredAt?: string | null;
	/** The storage type of the workbook */
	storageType?: string | null;
	/** The storage strategy of the workbook */
	storageStrategy?: FlatfileWorkbooksStorageStrategy | null;
	/** The workbook id of the template that was used to create this workbook */
	createdFrom?: FlatfileCommonsWorkbookId | null;
	/** The last time the workbook template configuration was propagated to this workbook */
	lastPropagatedAt?: string | null;
	/** The folder to group the workbook in */
	folder?: string | null;
};

/** Settings for a workbook */
export type FlatfileWorkbooksWorkbookConfigSettings = {
	/** Whether to track changes for this workbook. Defaults to false. Tracking changes on a workbook allows for disabling workbook and sheet actions while data in the workbook is still being processed. You must run a recordHook listener if you enable this feature. */
	trackChanges?: boolean | null;
	/** When noMappingRedirect is set to true, dragging a file into a sheet will not redirect to the mapping screen. Defaults to false. */
	noMappingRedirect?: boolean | null;
	/** Used to set the order of sheets in the sidebar. Sheets that are not specified will be shown after those listed. */
	sheetSidebarOrder?: Array<FlatfileCommonsSheetId> | null;
	/** Whether to automatically run analysis on the workbook when the inlineTransform feature is enabled. Defaults to true. */
	autoRunAnalysis?: boolean | null;
};

export type FlatfileWorkbooksWorkbookResponse = {
	data?: FlatfileWorkbooksWorkbook | null;
};

/** Available treatments for a workbook */
export type FlatfileWorkbooksWorkbookTreatments = string;

export type FlatfileOperationInputs = {
	'accounts.get': Record<string, never>;
	'environments.create': {
		/** The name of the environment */
		name: string;
		/** Whether or not the environment is a production environment */
		isProd: boolean;
		guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnumInput>;
		metadata?: Record<string, FlatfileJsonValue>;
		translationsPath?: string;
		namespaces?: Array<string>;
		languageOverride?: string;
	};
	'environments.delete': {
		/** ID of the environment to delete */
		environmentId: string;
	};
	'environments.get': {
		/** ID of the environment to return. To fetch the current environment, pass `current` */
		environmentId: string;
	};
	'environments.list': {
		/** Number of environments to return in a page (default 10) */
		pageSize?: number;
		/** Based on pageSize, which page of environments to return */
		pageNumber?: number;
	};
	'environments.update': {
		/** ID of the environment to update */
		environmentId: string;
		/** The name of the environment */
		name?: string;
		/** Whether or not the environment is a production environment */
		isProd?: boolean;
		guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnumInput>;
		metadata?: Record<string, FlatfileJsonValue>;
		translationsPath?: string;
		namespaces?: Array<string>;
		languageOverride?: string;
	};
	'files.delete': {
		fileId: string;
	};
	'files.download': {
		fileId: FlatfileCommonsFileIdInput;
	};
	'files.get': {
		fileId: string;
	};
	'files.list': {
		spaceId?: string;
		/** Number of files to return in a page (default 20) */
		pageSize?: number;
		/** Based on pageSize, which page of files to return */
		pageNumber?: number;
		/** The storage mode of file to fetch, defaults to "import" */
		mode?: FlatfileFilesModeInput;
	};
	'files.upload': {
		spaceId: FlatfileCommonsSpaceIdInput;
		environmentId: FlatfileCommonsEnvironmentIdInput;
		/** The storage mode of file to insert, defaults to "import" */
		mode?: FlatfileFilesModeInput;
		/** A binary payload containing the file contents */
		file: FileInput;
		/** The actions attached to the file */
		actions?: Array<FlatfileCommonsActionInput>;
		/** The origin of the file, ie filesystem */
		origin?: FlatfileFilesFileOriginInput;
	};
	'jobs.execute': {
		/** ID of job to return */
		jobId: string;
	};
	'jobs.get': {
		/** The id of the job to return */
		jobId: FlatfileCommonsJobIdInput;
	};
	'jobs.list': {
		/** When provided, only jobs for the given environment will be returned */
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** When provided, only jobs for the given space will be returned */
		spaceId?: FlatfileCommonsSpaceIdInput;
		/** When provided, only jobs for the given workbook will be returned */
		workbookId?: FlatfileCommonsWorkbookIdInput;
		/** When provided, only jobs for the given file will be returned */
		fileId?: FlatfileCommonsFileIdInput;
		/** When provided, only jobs that are parts of the given job will be returned */
		parentId?: FlatfileCommonsJobIdInput;
		/** Number of jobs to return in a page (default 20) */
		pageSize?: number;
		/** Based on pageSize, which page of jobs to return */
		pageNumber?: number;
		/** Sort direction - asc (ascending) or desc (descending) */
		sortDirection?: FlatfileCommonsSortDirectionInput;
		/** When true, only top-level jobs will be returned unless a parentId is specified */
		excludeChildJobs?: boolean;
		/** When provided, only jobs with the given source will be returned */
		source?: string;
	};
	'jobs.retry': {
		/** ID of job to return */
		jobId: FlatfileCommonsJobIdInput;
	};
	'records.deleteMany': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		/** A list of record IDs to delete. Maximum of 100 allowed. */
		ids: FlatfileCommonsRecordIdInput;
	};
	'records.insert': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		body: Array<FlatfileRecordsRecordDataInput>;
	};
	'records.list': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		/** Deprecated, use `commitId` instead. */
		versionId?: FlatfileCommonsVersionIdInput;
		commitId?: FlatfileCommonsCommitIdInput;
		/** Deprecated, use `sinceCommitId` instead. */
		sinceVersionId?: FlatfileCommonsVersionIdInput;
		sinceCommitId?: FlatfileCommonsCommitIdInput;
		sortField?: FlatfileCommonsSortFieldInput;
		sortDirection?: FlatfileCommonsSortDirectionInput;
		filter?: FlatfileCommonsFilterInput;
		/** Name of field by which to filter records */
		filterField?: FlatfileCommonsFilterFieldInput;
		searchValue?: FlatfileCommonsSearchValueInput;
		searchField?: FlatfileCommonsSearchFieldInput;
		/** The Record Ids param (ids) is a list of record ids that can be passed to several record endpoints allowing the user to identify specific records to INCLUDE in the query, or specific records to EXCLUDE, depending on whether or not filters are being applied. When passing a query param that filters… */
		ids?: FlatfileCommonsRecordIdInput;
		/** Number of records to return in a page (default 10,000) */
		pageSize?: number;
		/** Based on pageSize, which page of records to return (Note - numbers start at 1) */
		pageNumber?: number;
		/** **DEPRECATED** Use GET /sheets/:sheetId/counts */
		includeCounts?: boolean;
		/** The length of the record result set, returned as counts.total */
		includeLength?: boolean;
		/** If true, linked records will be included in the results. Defaults to false. */
		includeLinks?: boolean;
		/** Include error messages, defaults to false. */
		includeMessages?: boolean;
		/** A list of field keys to include in the response. If not provided, all fields will be included. */
		fields?: string;
		/** if "for" is provided, the query parameters will be pulled from the event payload */
		for?: FlatfileCommonsEventIdInput;
		/** An FFQL query used to filter the result set */
		q?: string;
	};
	'records.update': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		body: FlatfileRecordsRecordsInput;
	};
	'sheets.counts': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		/** Returns records that were changed in that version and only those records. */
		versionId?: string;
		/** Deprecated, use `sinceCommitId` instead. */
		sinceVersionId?: FlatfileCommonsVersionIdInput;
		/** Returns records that were changed in that version in addition to any records from versions after that version. */
		commitId?: FlatfileCommonsCommitIdInput;
		/** Listing a commit ID here will return all records since the specified commit. */
		sinceCommitId?: FlatfileCommonsCommitIdInput;
		/** Options to filter records */
		filter?: FlatfileCommonsFilterInput;
		/** The field to filter the data on. */
		filterField?: FlatfileCommonsFilterFieldInput;
		/** The value to search for data on. */
		searchValue?: FlatfileCommonsSearchValueInput;
		/** The field to search for data on. */
		searchField?: FlatfileCommonsSearchFieldInput;
		/** If true, the counts for each field will also be returned */
		byField?: boolean;
		/** An FFQL query used to filter the result set to be counted */
		q?: string;
	};
	'sheets.delete': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
	};
	'sheets.get': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
	};
	'sheets.list': {
		/** ID of workbook */
		workbookId: FlatfileCommonsWorkbookIdInput;
	};
	'sheets.update': {
		/** ID of sheet */
		sheetId: FlatfileCommonsSheetIdInput;
		/** The name of the Sheet. */
		name?: string;
		/** The slug of the Sheet. */
		slug?: string;
		/** Useful for any contextual metadata regarding the sheet. Store any valid json */
		metadata?: FlatfileJsonValue;
	};
	'spaces.archive': {
		/** ID of space to archive */
		spaceId: FlatfileCommonsSpaceIdInput;
	};
	'spaces.create': {
		spaceConfigId?: FlatfileCommonsSpaceConfigIdInput;
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** Metadata for the space */
		metadata?: FlatfileJsonValue;
		/** The Space settings. */
		settings?: FlatfileSpacesSpaceSettingsInput;
		actions?: Array<FlatfileCommonsActionInput>;
		access?: Array<FlatfileSpacesSpaceAccessInput>;
		/** Only used during creation - will be ignored on update */
		autoConfigure?: boolean;
		namespace?: string;
		labels?: Array<string>;
		translationsPath?: string;
		languageOverride?: string;
		/** Date when space was archived */
		archivedAt?: string;
		/** The ID of the App that space is associated with */
		appId?: FlatfileCommonsAppIdInput;
		/** Whether the space is an app template. Only one space per app can be an app template. */
		isAppTemplate?: boolean;
		/** The name of the space */
		name?: string;
		/** The display order */
		displayOrder?: number;
		guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnumInput>;
	};
	'spaces.delete': {
		/** ID of space to delete */
		spaceId: FlatfileCommonsSpaceIdInput;
	};
	'spaces.get': {
		/** ID of space to return */
		spaceId: FlatfileCommonsSpaceIdInput;
	};
	'spaces.list': {
		/** The ID of the environment. */
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** Number of spaces to return in a page (default 10) */
		pageSize?: number;
		/** Based on pageSize, which page of records to return */
		pageNumber?: number;
		/** Filter by appId */
		app?: FlatfileCommonsAppIdInput;
		/** Search query for spaces */
		search?: string;
		/** Search by namespace */
		namespace?: string;
		/** Flag to include archived spaces */
		archived?: boolean;
		/** Field to sort spaces by; requires `sortDirection` if provided. */
		sortField?: FlatfileSpacesGetSpacesSortFieldInput;
		/** Direction of sorting; requires `sortField` if provided. */
		sortDirection?: FlatfileCommonsSortDirectionInput;
		/** Flag for collaborative (project) spaces */
		isCollaborative?: boolean;
		/** (Deprecated!) Use `app` query parameter */
		appId?: FlatfileCommonsAppIdInput;
		/** Flag for app templates */
		isAppTemplate?: boolean;
	};
	'spaces.unarchive': {
		/** ID of space to unarchive */
		spaceId: FlatfileCommonsSpaceIdInput;
	};
	'spaces.update': {
		/** ID of space to update */
		spaceId: FlatfileCommonsSpaceIdInput;
		spaceConfigId?: FlatfileCommonsSpaceConfigIdInput;
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** The ID of the primary workbook for the space. This should not be included in create space requests. */
		primaryWorkbookId?: FlatfileCommonsWorkbookIdInput;
		/** Metadata for the space */
		metadata?: FlatfileJsonValue;
		/** The Space settings. */
		settings?: FlatfileSpacesSpaceSettingsInput;
		actions?: Array<FlatfileCommonsActionInput>;
		access?: Array<FlatfileSpacesSpaceAccessInput>;
		/** Only used during creation - will be ignored on update */
		autoConfigure?: boolean;
		namespace?: string;
		labels?: Array<string>;
		translationsPath?: string;
		languageOverride?: string;
		/** Date when space was archived */
		archivedAt?: string;
		/** The ID of the App that space is associated with */
		appId?: FlatfileCommonsAppIdInput;
		/** Whether the space is an app template. Only one space per app can be an app template. */
		isAppTemplate?: boolean;
		/** The name of the space */
		name?: string;
		/** The display order */
		displayOrder?: number;
		guestAuthentication?: Array<FlatfileEnvironmentsGuestAuthenticationEnumInput>;
	};
	'workbooks.create': {
		/** The name of the Workbook. */
		name: string;
		/** An optional list of labels for the Workbook. */
		labels?: Array<string>;
		/** Space to associate with the Workbook. */
		spaceId?: FlatfileCommonsSpaceIdInput;
		/** Environment to associate with the Workbook */
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** Optional namespace to apply to the Workbook. */
		namespace?: string;
		/** Sheets to create on the Workbook. */
		sheets?: Array<FlatfileSheetsSheetConfigInput>;
		/** Actions to create on the Workbook. */
		actions?: Array<FlatfileCommonsActionInput>;
		/** The Workbook settings. */
		settings?: FlatfileWorkbooksWorkbookConfigSettingsInput;
		/** Metadata for the workbook */
		metadata?: FlatfileJsonValue;
		/** Treatments for the workbook */
		treatments?: Array<FlatfileWorkbooksWorkbookTreatmentsInput>;
		/** Storage strategy for the workbook. Defaults to QUICKSTORE. */
		storageStrategy?: FlatfileWorkbooksStorageStrategyInput;
		/** The folder to group the workbook in */
		folder?: string;
	};
	'workbooks.delete': {
		/** ID of workbook to delete */
		workbookId: FlatfileCommonsWorkbookIdInput;
	};
	'workbooks.get': {
		/** ID of workbook to return */
		workbookId: FlatfileCommonsWorkbookIdInput;
	};
	'workbooks.list': {
		/** The associated Space ID of the Workbook. */
		spaceId?: FlatfileCommonsSpaceIdInput;
		/** Filter by name. Precede with - to negate the filter */
		name?: string;
		/** Filter by namespace. Precede with - to negate the filter */
		namespace?: string;
		/** Filter by label. Precede with - to negate the filter */
		label?: string;
		/** Filter by treatment. */
		treatment?: string;
		/** Include sheets for the workbook (default true) */
		includeSheets?: boolean;
		/** Include counts for the workbook. **DEPRECATED** Counts will return 0s. Use GET /sheets/:sheetId/counts */
		includeCounts?: boolean;
	};
	'workbooks.update': {
		/** ID of workbook to update */
		workbookId: FlatfileCommonsWorkbookIdInput;
		/** The name of the Workbook. */
		name?: string;
		/** An optional list of labels for the Workbook. */
		labels?: Array<string>;
		/** The Space Id associated with the Workbook. */
		spaceId?: FlatfileCommonsSpaceIdInput;
		/** The Environment Id associated with the Workbook. */
		environmentId?: FlatfileCommonsEnvironmentIdInput;
		/** The namespace of the Workbook. */
		namespace?: string;
		/** Describes shape of data as well as behavior */
		sheets?: Array<FlatfileSheetsSheetConfigOrUpdateInput>;
		actions?: Array<FlatfileCommonsActionInput>;
		/** Metadata for the workbook */
		metadata?: FlatfileJsonValue;
		/** The Workbook settings. */
		settings?: FlatfileWorkbooksWorkbookConfigSettingsInput;
		/** The folder to group the workbook in */
		folder?: string;
	};
};

type FlatfileProviderOutputs = {
	'accounts.get': FlatfileAccountsAccountResponse;
	'environments.create': FlatfileEnvironmentsEnvironmentResponse;
	'environments.delete': FlatfileCommonsSuccess;
	'environments.get': FlatfileEnvironmentsEnvironmentResponse;
	'environments.list': FlatfileEnvironmentsListEnvironmentsResponse;
	'environments.update': FlatfileEnvironmentsEnvironment;
	'files.delete': FlatfileCommonsSuccess;
	'files.download': FileOutput;
	'files.get': FlatfileFilesFileResponse;
	'files.list': FlatfileFilesListFilesResponse;
	'files.upload': FlatfileFilesFileResponse;
	'jobs.execute': FlatfileCommonsSuccess;
	'jobs.get': FlatfileJobsJobResponse;
	'jobs.list': FlatfileJobsListJobsResponse;
	'jobs.retry': FlatfileJobsJobResponse;
	'records.deleteMany': FlatfileCommonsSuccess;
	'records.insert': FlatfileRecordsRecordsResponse;
	'records.list': FlatfileRecordsGetRecordsResponse;
	'records.update': FlatfileVersionsVersionResponse;
	'sheets.counts': FlatfileSheetsRecordCountsResponse;
	'sheets.delete': FlatfileCommonsSuccess;
	'sheets.get': FlatfileSheetsSheetResponse;
	'sheets.list': FlatfileSheetsListSheetsResponse;
	'sheets.update': FlatfileSheetsSheetResponse;
	'spaces.archive': FlatfileCommonsSuccess;
	'spaces.create': FlatfileSpacesSpaceResponse;
	'spaces.delete': FlatfileCommonsSuccess;
	'spaces.get': FlatfileSpacesSpaceResponse;
	'spaces.list': FlatfileSpacesListSpacesResponse;
	'spaces.unarchive': FlatfileCommonsSuccess;
	'spaces.update': FlatfileSpacesSpaceResponse;
	'workbooks.create': FlatfileWorkbooksWorkbookResponse;
	'workbooks.delete': FlatfileCommonsSuccess;
	'workbooks.get': FlatfileWorkbooksWorkbookResponse;
	'workbooks.list': FlatfileWorkbooksListWorkbooksResponse;
	'workbooks.update': FlatfileWorkbooksWorkbookResponse;
};

export type FlatfileAcknowledgement = {
	ok: true;
	status: number;
	response?: FlatfileJsonValue;
};

export type FlatfileOperationOutputs = {
	[Id in keyof FlatfileProviderOutputs]: FlatfileProviderOutputs[Id] extends FileOutput
		? FlatfileProviderOutputs[Id]
		: FlatfileProviderOutputs[Id] | FlatfileAcknowledgement;
};
