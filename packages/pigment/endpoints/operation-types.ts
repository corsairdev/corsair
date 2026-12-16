// Generated from Pigment's OpenAPI spec (https://pigment.app/api/swagger/external-api.swagger.json,
// fetched 2026-12-11); pigment-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type PigmentJsonValue =
	| null
	| boolean
	| number
	| string
	| PigmentJsonValue[]
	| { [key: string]: PigmentJsonValue | undefined };

export const PIGMENT_OPERATION_IDS = [
	'dataFlows.getStatus',
	'dataFlows.list',
	'dataFlows.trigger',
	'exports.downloadList',
	'exports.downloadMetric',
	'exports.downloadTable',
	'exports.downloadView',
	'files.download',
	'files.list',
	'files.upload',
	'imports.getStatus',
	'imports.trigger',
	'imports.triggerLooker',
	'imports.uploadCsv',
	'metadata.listApplications',
	'metadata.listBlocks',
	'metadata.listImportConfigurations',
	'metadata.listSnapshots',
	'metadata.listViews',
] as const;

export type PigmentOperationId = (typeof PIGMENT_OPERATION_IDS)[number];

/** Filter on a dimension. Only rows where the target dimension is defined will be filtered by this. */
export type PigmentDimensionFilterInput = {
	dimensionId: string;
	/** Modalities of the dimension to filter in. Behaviour when empty is undefined - omit the filter instead to allow all values. */
	modalityIds: Array<string>;
};

export type PigmentExportCsvDelimiterInput = 'Semicolon' | 'Comma';

/** Defines how Date values in the response should be formatted. Usage of the 'Legacy' option is not recommended, the format will either be '01/21/2054', in other cases '10/12/2024 00:00:00 +00:00'. 'Iso8601' will format dates like '2054-01-21'. */
export type PigmentExportDateFormatInput = 'Legacy' | 'Iso8601';

export type PigmentExportDecimalSeparatorInput = 'Comma' | 'Dot';

export type PigmentExportFieldInput = {
	/** MetricId if Type = Value, DimensionId if Type = DimensionPivot, null if Type = ScenarioPivot. If the value is a MetricId, it should be the id of the metric in the live application (i.e. not an id from a snapshot, even if only snapshot scenarios are included in this export request) */
	sourceId: string | null;
	/** Defines the type of field. */
	type: PigmentExportFieldTypeInput;
	/** Optional display name override for the field. When set will be placed in the csv headers. */
	displayName?: string | null;
	/** Optional technical name of the dimension property whose values are exported for this field. When not set, the dimension's default property is used. For a DimensionField, the property belongs to that dimension. For a ValueField, the metric must be of type dimension, and the property belongs to… */
	displayPropertyTechnicalName?: string | null;
};

export type PigmentExportFieldTypeInput =
	| 'DimensionField'
	| 'ScenarioField'
	| 'ValueField';

export type PigmentExportFileEncodingInput = 'Utf8WithBom' | 'Utf8WithoutBom';

/** Recursive filter object which supports combining dimension and value filters */
export type PigmentExportFilterInput = {
	/** Discriminator for the filter type. Must be set, along with the corresponding field */
	type: PigmentExportFilterTypeInput;
	/** List of filters to combine with an AND. Must be set if Type is And. Should not be empty if not null - empty behaviour is undefined. */
	and?: Array<PigmentExportFilterInput> | null;
	/** List of filters to combine with an OR. Must be set if Type is Or. Should not be empty if not null - empty behaviour is undefined. */
	or?: Array<PigmentExportFilterInput> | null;
	/** Filter on a dimension. Only rows where the target dimension is defined will be filtered by this. */
	dimension?: PigmentDimensionFilterInput | null;
	/** Filter on a metric value. Only rows where that metric could be defined (i.e. all of the metric's dimensions are defined) will be filtered by an instance of this. */
	value?: PigmentValueFilterInput | null;
};

export type PigmentExportFilterTypeInput = 'And' | 'Or' | 'Dimension' | 'Value';

/** Filter condition for export filtering. Important: - The 'value' field is required for types: LessThan, LessThanOrEqual, Equal, NotEqual, GreaterThan, GreaterThanOrEqual - The 'values' field is required for types: In, NotIn - Both must be omitted for type: IsNotBlank - 'value' and 'values' must… */
export type PigmentFilterConditionInput = {
	type: PigmentFilterConditionTypeInput;
	/** Value to compare to. Must be the same type as the property being filtered. */
	value?: string | number | boolean;
	values?: Array<PigmentFilterConditionValueInput> | null;
};

export type PigmentFilterConditionTypeInput =
	| 'LessThan'
	| 'LessThanOrEqual'
	| 'Equal'
	| 'NotEqual'
	| 'GreaterThan'
	| 'GreaterThanOrEqual'
	| 'IsNotBlank'
	| 'In'
	| 'NotIn';

/** Value to compare to. Must be the same type as the property being filtered. */
export type PigmentFilterConditionValueInput = string | number | boolean;

export type PigmentPropertyFilterInput = {
	propertyTechnicalName: string;
	modalityIds: Array<string>;
};

/** Filter on a metric value. Only rows where that metric could be defined (i.e. all of the metric's dimensions are defined) will be filtered by an instance of this. */
export type PigmentValueFilterInput = {
	metricId: string;
	condition: PigmentFilterConditionInput;
};

export type PigmentApiAutoCreatedDimensionModality = {
	blockId?: string | null;
	count?: number | null;
};

export type PigmentApiDataFlow = {
	dataFlowId?: string | null;
	name?: string | null;
	description?: string | null;
	applicationId?: string | null;
	steps?: Array<PigmentApiDataFlowStep> | null;
};

export type PigmentApiDataFlowExecution = {
	dataFlowExecutionId?: string | null;
	dataFlowId?: string | null;
	status?: PigmentApiDataFlowStatus | null;
	createdAt?: string | null;
	completedAt?: string | null;
	steps?: Array<PigmentApiDataFlowExecutionStep> | null;
};

export type PigmentApiDataFlowExecutionStep = {
	executionOrder?: number | null;
	status?: PigmentApiDataFlowStepStatus | null;
	configurationId?: string | null;
	executionId?: string | null;
};

export type PigmentApiDataFlowStatus = string;

export type PigmentApiDataFlowStep = {
	executionOrder?: number | null;
	configurationId?: string | null;
};

export type PigmentApiDataFlowStepStatus = string;

export type PigmentApiDataFlowTriggerResult = {
	dataFlowExecutionId?: string | null;
};

export type PigmentApiDetailedImportReport = {
	blockType?: PigmentApiImportBlockType | null;
	summary?: PigmentApiImportStatisticsSummary | null;
	impactedBlocks?: Array<PigmentApiMainTargetReport> | null;
	autoCreatedDimensionModalities?: Array<PigmentApiAutoCreatedDimensionModality> | null;
};

export type PigmentApiImportBlockType = string;

export type PigmentApiImportErrorDto = {
	name?: string | null;
	description?: string | null;
};

export type PigmentApiImportReportDto = {
	importId?: string | null;
	createdAt?: string | null;
	completedAt?: string | null;
	importStatus?: PigmentApiImportStatus | null;
	errorsDetails?: Array<PigmentApiImportErrorDto> | null;
	detailedReport?: PigmentApiDetailedImportReport | null;
};

export type PigmentApiImportResultDto = {
	importId?: string | null;
};

export type PigmentApiImportStatisticsSummary = {
	insertedCount?: number | null;
	updatedCount?: number | null;
	deletedCount?: number | null;
	skippedCount?: number | null;
};

export type PigmentApiImportStatus = string;

export type PigmentApiMainTargetReport = {
	blockId?: string | null;
	scenarioId?: string | null;
	insertedCount?: number | null;
	updatedCount?: number | null;
	skippedData?: Array<PigmentApiSkippedData> | null;
	deletedCount?: number | null;
};

export type PigmentApiSkippedData = {
	count?: number | null;
	reason?: PigmentApiSkippedDataReason | null;
	sourceColumnName?: string | null;
	samples?: Array<string> | null;
};

export type PigmentApiSkippedDataReason = string;

export type PigmentApplicationMetadata = {
	id?: string | null;
	name?: string | null;
};

export type PigmentApplicationSnapshotMetadata = {
	id?: string | null;
	name?: string | null;
	status?: PigmentApplicationSnapshotStatus | null;
	date?: string | null;
	applications?: Array<PigmentSnapshotApplication> | null;
	dependencyApplications?: Array<PigmentSnapshotDependencyApplication> | null;
	description?: string | null;
};

export type PigmentApplicationSnapshotStatus = string;

export type PigmentBlockMetadata = {
	id?: string | null;
	name?: string | null;
	type?: PigmentBlockMetadataType | null;
};

export type PigmentBlockMetadataType = string;

export type PigmentDocumentMetadataForPublicApiPresenter = {
	organizationId?: string | null;
	applicationId?: string | null;
	id?: string | null;
	displayFilename?: string | null;
	contentType?: string | null;
	mimeType?: string | null;
	sizeBytes?: number | null;
	uploadedBy?: string | null;
	uploadedAt?: string | null;
};

export type PigmentImportConfiguration = {
	id?: string | null;
	name?: string | null;
};

export type PigmentListDocumentForPublicApiPresenter = {
	items?: Array<PigmentDocumentMetadataForPublicApiPresenter> | null;
	nextCursor?: string | null;
	hasMore?: boolean | null;
};

export type PigmentSnapshotApplication = {
	seedApplicationId?: string | null;
	cloneApplicationId?: string | null;
	name?: string | null;
};

export type PigmentSnapshotDependencyApplication = {
	seedApplicationId?: string | null;
	cloneApplicationId?: string | null;
	name?: string | null;
};

export type PigmentViewMetadata = {
	id?: string | null;
	name?: string | null;
	type?: PigmentViewMetadataType | null;
};

export type PigmentViewMetadataType = string;

export type PigmentOperationInputs = {
	'dataFlows.getStatus': {
		/** The execution ID returned by the trigger Data Flow endpoint */
		dataFlowExecutionId: string;
	};
	'dataFlows.list': {
		/** The application whose Data Flows are listed */
		applicationId: string;
	};
	'dataFlows.trigger': {
		/** The unique identifier of the Data Flow to trigger */
		dataFlowId: string;
	};
	'exports.downloadList': {
		/** The ID of the list to export */
		listId: string;
		/** List of the property technical to be exported. The properties will be exported in that order. If null, all properties of the list will be exported ordered by their technical name. */
		propertyTechnicalNames?: Array<string> | null;
		/** List of modalities of the list to filter in. Empty or null means all. */
		listFilter?: Array<string> | null;
		/** List of property filters. */
		propertyFilters?: Array<PigmentPropertyFilterInput> | null;
		/** If true, the exported CSV header will display list and properties friendly names. If null or false, it will display technical names. */
		friendlyHeaders?: boolean | null;
		/** Defines how Date values in the response should be formatted. In the /v1/ endpoints will default to Iso8601 if not provided. */
		dateFormat?: PigmentExportDateFormatInput | null;
		/** Field separator, defaults to semicolon (;) */
		fieldDelimiter?: PigmentExportCsvDelimiterInput | null;
		/** The decimal separator to use in the csv export. Defaults to dot (.). */
		decimalSeparator?: PigmentExportDecimalSeparatorInput | null;
		encoding?: PigmentExportFileEncodingInput | null;
	};
	'exports.downloadMetric': {
		/** The ID of the metric to export */
		metricId: string;
		/** IDs of scenarios to be exported. If null or empty, only the default scenario will be exported and the export won"t have a scenario column. */
		scenarios?: Array<string> | null;
		/** Deprecated - use the ExportFilter field instead. If both this and ExportFilter are not null, they are combined with an implicit AND. Empty filters are treated as including all values. */
		filters?: Array<PigmentDimensionFilterInput> | null;
		/** Recursive filter object which supports combining dimension and value filters */
		exportFilter?: PigmentExportFilterInput | null;
		/** If true, the exported CSV header will display metric friendly names. If null or not provided, it will display technical names. */
		friendlyHeaders?: boolean | null;
		/** Defines how Date values in the response should be formatted. In legacy endpoints, defaults to Legacy if not provided. In the /v1/ endpoints defaults to Iso8601 if not provided. */
		dateFormat?: PigmentExportDateFormatInput | null;
		/** The field delimiter to use in the csv export. Defaults to semicolon (;). */
		fieldDelimiter?: PigmentExportCsvDelimiterInput | null;
		/** The decimal separator to use in the csv export. Defaults to dot (.). */
		decimalSeparator?: PigmentExportDecimalSeparatorInput | null;
		encoding?: PigmentExportFileEncodingInput | null;
	};
	'exports.downloadTable': {
		/** The ID of the table to export */
		tableId: string;
		metrics?: Array<string> | null;
		/** IDs of scenarios to be exported. If null or empty, only the default scenario will be exported and the export won't have a scenario column. */
		scenarios?: Array<string> | null;
		/** Deprecated - use the ExportFilter field instead. If both this and ExportFilter are not null, they are combined with an implicit AND. Empty filters are treated as including all values. */
		filters?: Array<PigmentDimensionFilterInput> | null;
		/** Recursive filter object which supports combining dimension and value filters */
		exportFilter?: PigmentExportFilterInput | null;
		/** If true, the exported CSV header will display metric friendly names. If null or not provided, it will display technical names. */
		friendlyHeaders?: boolean | null;
		/** Defines how Date values in the response should be formatted. In legacy endpoints, defaults to Legacy if not provided. In the /v1/ endpoints defaults to Iso8601 if not provided. */
		dateFormat?: PigmentExportDateFormatInput | null;
		/** The field delimiter to use in the csv export. Defaults to semicolon (;). */
		fieldDelimiter?: PigmentExportCsvDelimiterInput | null;
		/** The decimal separator to use in the csv export. Defaults to dot (.). */
		decimalSeparator?: PigmentExportDecimalSeparatorInput | null;
		/** List of fields to be included in the output csv, each as a single column. When not provided, one column for each metric and one column for each metric dimension is generated, in a fixed order. */
		fields?: Array<PigmentExportFieldInput> | null;
		encoding?: PigmentExportFileEncodingInput | null;
	};
	'exports.downloadView': {
		/** The ID of the view to export */
		viewId: string;
		/** The field delimiter to use in csv exports. Defaults to semicolon (;). */
		fieldDelimiter?: PigmentExportCsvDelimiterInput;
	};
	'files.download': {
		/** The ID of the file on Pigment to download. */
		fileId: string;
		/** The ID of the Pigment application where the file is located. */
		applicationId: string;
	};
	'files.list': {
		/** The ID of the application to list files from. */
		applicationId: string;
		/** The cursor used to retrieve the next page of file metadata. */
		cursor?: string;
	};
	'files.upload': {
		/** The ID of the Pigment application the file should be uploaded to */
		applicationId: string;
		file: FileInput;
	};
	'imports.getStatus': {
		/** The ID of the import, list data copy or metric data copy pipeline */
		importId: string;
		/** Include detailed report with summary statistics (inserted, updated, deleted, skipped counts) and block type information. Defaults to false for performance reasons. */
		includedDetailedReport?: boolean;
	};
	'imports.trigger': {
		/** The unique identifier of the import configuration to trigger */
		configurationId: string;
	};
	'imports.triggerLooker': {
		/** The import configuration ID */
		configurationId: string;
	};
	'imports.uploadCsv': {
		/** The import configuration ID */
		configurationId: string;
		/** The file to upload. */
		file: FileInput;
	};
	'metadata.listApplications': Record<string, never>;
	'metadata.listBlocks': {
		/** The ID of the application ID to retrieve from.Í */
		applicationId: string;
	};
	'metadata.listImportConfigurations': {
		applicationId: string;
		blockId: string;
	};
	'metadata.listSnapshots': Record<string, never>;
	'metadata.listViews': {
		applicationId: string;
		blockId: string;
	};
};

/** A confirmed successful write whose response body differs from its contract. */
export type PigmentWriteCompletion = {
	success: true;
	status: number;
	body?: unknown;
};

export type PigmentOperationOutputs = {
	'dataFlows.getStatus': PigmentApiDataFlowExecution;
	'dataFlows.list': Array<PigmentApiDataFlow>;
	'dataFlows.trigger': PigmentApiDataFlowTriggerResult | PigmentWriteCompletion;
	'exports.downloadList': FileOutput;
	'exports.downloadMetric': FileOutput;
	'exports.downloadTable': FileOutput;
	'exports.downloadView': FileOutput;
	'files.download': FileOutput;
	'files.list': PigmentListDocumentForPublicApiPresenter;
	'files.upload':
		| PigmentDocumentMetadataForPublicApiPresenter
		| PigmentWriteCompletion;
	'imports.getStatus': PigmentApiImportReportDto;
	'imports.trigger': PigmentApiImportResultDto | PigmentWriteCompletion;
	'imports.triggerLooker': PigmentApiImportResultDto | PigmentWriteCompletion;
	'imports.uploadCsv': PigmentApiImportResultDto | PigmentWriteCompletion;
	'metadata.listApplications': Array<PigmentApplicationMetadata>;
	'metadata.listBlocks': Array<PigmentBlockMetadata>;
	'metadata.listImportConfigurations': Array<PigmentImportConfiguration>;
	'metadata.listSnapshots': Array<PigmentApplicationSnapshotMetadata>;
	'metadata.listViews': Array<PigmentViewMetadata>;
};
