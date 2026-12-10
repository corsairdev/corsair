import type { NutrientRequestUsage } from './usage';
// Generated from Nutrient's OpenAPI spec (https://cdn.cloud.nutrient.io/dws/assets/specs/public@2026-05-25-fe1e301085ad0712ca96c4a67737f2c8.yml,
// fetched 2026-12-09); nutrient-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type NutrientJsonValue =
	| null
	| boolean
	| number
	| string
	| NutrientJsonValue[]
	| { [key: string]: NutrientJsonValue | undefined };

export const NUTRIENT_OPERATION_IDS = [
	'accessibility.autotag',
	'accessibility.validate',
	'account.getRequestUsage',
	'account.getUsage',
	'batches.cancel',
	'batches.get',
	'batches.list',
	'batches.query',
	'batches.start',
	'builds.analyze',
	'builds.download',
	'builds.get',
	'builds.start',
	'extraction.classify',
	'extraction.extract',
	'extraction.parse',
	'extraction.split',
	'extraction.startClassify',
	'extraction.startExtract',
	'extraction.startParse',
	'extraction.startSplit',
	'processor.convertToPdf',
	'processor.htmlToPdf',
	'processor.markdownToPdf',
	'processor.ocr',
	'processor.populateTemplate',
	'processor.redact',
	'processor.redactSensitive',
	'processor.sign',
	'processor.watermark',
	'processors.create',
	'processors.createVersion',
	'processors.delete',
	'processors.get',
	'processors.getVersion',
	'processors.list',
	'processors.publishVersion',
	'processors.rename',
	'runs.cancel',
	'runs.delete',
	'runs.downloadAsset',
	'runs.get',
	'runs.list',
	'runs.query',
	'shares.create',
	'shares.list',
	'shares.revoke',
	'translations.download',
	'translations.get',
	'translations.start',
] as const;

export type NutrientOperationId = (typeof NUTRIENT_OPERATION_IDS)[number];

/** Represents a PDF action. There are many different action types. You can learn more about their semantics [here](https://www.nutrient.io/guides/ios/annotations/pdf-actions/). All actions have a `type` property. Depending on the type, the action object includes additional properties. */
export type NutrientActionInput =
	| NutrientGoToActionInput
	| NutrientGoToRemoteActionInput
	| NutrientGoToEmbeddedActionInput
	| NutrientLaunchActionInput
	| NutrientURIActionInput
	| NutrientHideActionInput
	| NutrientJavaScriptActionInput
	| NutrientSubmitFormActionInput
	| NutrientResetFormActionInput
	| NutrientNamedActionInput;

/** Bounding box of the annotation within the page in a form [left, top, width, height]. */
export type NutrientAnnotationBboxInput = Array<number>;

/** Object of arbitrary properties attached to the annotations. PSPDFKit won't modify this data when processing annotations. */
export type NutrientAnnotationCustomDataInput = Record<
	string,
	NutrientJsonValue
> | null;

/** Text of an annotation note. */
export type NutrientAnnotationNoteInput = string;

/** Annotation opacity. 0 is fully transparent, 1 is fully opaque. */
export type NutrientAnnotationOpacityInput = number;

export type NutrientAnnotationReferenceInput = {
	fieldName?: string;
	pdfObjectId?: number;
};

/** Counterclockwise annotation rotation in degrees. */
export type NutrientAnnotationRotationInput = 0 | 90 | 180 | 270;

export type NutrientApplyInstantJsonActionInput = {
	/** Apply the Instant JSON to the document to import annotations or forms to a document. */
	type: 'applyInstantJson';
	file: NutrientFileHandleInput;
};

export type NutrientApplyRedactionsActionInput = {
	/** Applies the redactions created by an earlier `createRedactions` action. */
	type: 'applyRedactions';
};

export type NutrientApplyXfdfActionInput = {
	/** Apply the XFDF to the document to import annotations to a document. */
	type: 'applyXfdf';
	file: NutrientFileHandleInput;
	/** If `true`, ignores page rotation when applying XFDF data. */
	ignorePageRotation?: boolean;
	/** If `true`, plain text annotations will be converted to rich text annotations. If `false`, all text annotations will be plain text annotations. */
	richTextEnabled?: boolean;
};

export type NutrientBaseActionInput = {
	/** Sub-action to execute after the action has been executed. */
	subAction?: Record<string, NutrientJsonValue>;
};

export type NutrientBaseAnnotationInput = {
	/** The specification version that the record is compliant to. */
	v: 2;
	/** The type of the annotation. */
	type: string;
	pageIndex: NutrientPageIndexInput;
	bbox: NutrientAnnotationBboxInput;
	action?: NutrientActionInput;
	opacity?: NutrientAnnotationOpacityInput;
	pdfObjectId?: NutrientPdfObjectIdInput;
	/** The unique Instant JSON identifier of the annotation. */
	id?: string;
	/** Array of annotation flags. | Flag | Description | | ---- | ----------- | | noPrint | Don't print. | | noZoom | Don't zoom with page. | | noRotate | Don't rotate. | | noView | Don't display, can be still printed. | | hidden | Don't display, don't print, disable any interaction with user. | |… */
	flags?: Array<
		| 'noPrint'
		| 'noZoom'
		| 'noRotate'
		| 'noView'
		| 'hidden'
		| 'invisible'
		| 'readOnly'
		| 'locked'
		| 'toggleNoView'
		| 'lockedContents'
	>;
	/** The date of the annotation creation. ISO 8601 with full date, time, and time zone information */
	createdAt?: string;
	/** The date of the last annotation update. ISO 8601 with full date, time, and time zone information */
	updatedAt?: string;
	/** The name of the annotation used to identify the annotation. */
	name?: string;
	/** The name of the creator of the annotation. */
	creatorName?: string;
	customData?: NutrientAnnotationCustomDataInput;
};

/** Object representing PDF output. */
export type NutrientBasePDFOutputInput = {
	metadata?: NutrientMetadataInput;
	labels?: Array<NutrientLabelInput>;
	/** Defines the password which allows to open a file with defined permissions */
	user_password?: string;
	/** Defines the password which allows to manage the permissions for the file */
	owner_password?: string;
	/** Defines the permissions which are granted when a file is opened with user password */
	user_permissions?: Array<NutrientPDFUserPermissionInput>;
	optimize?: NutrientOptimizePdfInput;
};

/** Shared Vision parsing options. */
export type NutrientBaseParseOptionsInput = {
	options?: NutrientProcessingOptionsInput;
};

export type NutrientBaseWatermarkActionInput = {
	/** Watermark all pages with text watermark. */
	type: 'watermark';
	/** Width of the watermark in PDF points. */
	width: NutrientWatermarkDimensionInput;
	/** Height of the watermark in PDF points. */
	height: NutrientWatermarkDimensionInput;
	/** Offset of the watermark from the top edge of a page. */
	top?: NutrientWatermarkDimensionInput;
	/** Offset of the watermark from the right edge of a page. */
	right?: NutrientWatermarkDimensionInput;
	/** Offset of the watermark from the bottom edge of a page. */
	bottom?: NutrientWatermarkDimensionInput;
	/** Offset of the watermark from the left edge of a page. */
	left?: NutrientWatermarkDimensionInput;
	/** Rotation of the watermark in counterclockwise degrees. */
	rotation?: number;
	/** Watermark opacity. 0 is fully transparent, 1 is fully opaque. */
	opacity?: number;
};

/** The operation every document in the batch runs. */
export type NutrientBatchOperationInput =
	| 'parse'
	| 'extract'
	| 'split'
	| 'classify';

export type NutrientBuildActionInput =
	| NutrientApplyInstantJsonActionInput
	| NutrientApplyXfdfActionInput
	| NutrientFlattenActionInput
	| NutrientOcrActionInput
	| NutrientRotateActionInput
	| NutrientWatermarkActionInput
	| NutrientCreateRedactionsActionInput
	| NutrientApplyRedactionsActionInput;

export type NutrientBuildOutputInput =
	| NutrientPDFOutputInput
	| NutrientPDFAOutputInput
	| NutrientImageOutputInput
	| NutrientJSONContentOutputInput
	| NutrientOfficeOutputInput
	| NutrientHTMLOutputInput
	| NutrientMarkdownOutputInput;

/** A built-in template identifier. When specified, the template's CSS and layout are used as the base styling. Use the `css` parameter to override specific styles on top of the template and `layout` to override default page layout. When omitted, `built-in:default` is used. **Report templates** —… */
export type NutrientBuiltInTemplateInput =
	| 'built-in:default'
	| 'built-in:minimal'
	| 'built-in:corporate'
	| 'built-in:elegant'
	| 'built-in:executive'
	| 'built-in:nordic'
	| 'built-in:nordic-report'
	| 'built-in:technical'
	| 'built-in:elegant-presentation'
	| 'built-in:nordic-executive'
	| 'built-in:nordic-presentation';

export type NutrientCandidateLabelInput = {
	/** The candidate class name. */
	label: string;
	/** Optional natural-language description to help disambiguate the class. */
	description?: string;
};

export type NutrientClassifyInstructionsInput = {
	/** Run against a stored classifier instead of inline configuration. The value is the classifier's id (the `proc_…` shown in the studio's classifier list). Mutually exclusive with inline configuration — when set, send only `processor` (optionally with `version`, `url`, and `storeRun`), not `labels`… */
	processor?: string;
	/** The stored classifier version to run. A positive integer pins a published version, or `"latest"` (the default) for the newest published version. Ignored without `processor`. */
	version?: number | 'latest';
	/** Store this request as a processing run. When `true`, the response includes `runId` and the `X-Nutrient-Run-Id` header. `POST /extraction/classify` honors it only with `processor`; an inline request ignores it. `/async` routes always store the run: omit it or send `true`, because `false` returns… */
	storeRun?: boolean;
	/** Candidate classes to score the document against (at least two — a single label trivially wins). */
	labels?: Array<NutrientCandidateLabelInput>;
	/** Maximum number of ranked predictions to return (0 = all). Defaults to all. */
	topK?: number;
	/** Ignored. Classification uses the document decision model, which reads text and images together, so there are no separate text and image scores to weight. Still accepted, as a number from 0 to 1, so existing requests keep working. */
	textWeight?: number;
	/** Ignored. Classification uses the document decision model, which reads text and images together, so there are no separate text and image scores to weight. Still accepted, as a number from 0 to 1, so existing requests keep working. */
	imageWeight?: number;
	/** Whether each label gets its own independent 0–1 confidence (`true`, several can be high or none — the default) or the document is scored as one distribution across the labels that sums to 1 (`false`). The response shape is unchanged either way. With `false`, at most 26 labels are accepted. */
	multiLabel?: boolean;
};

export type NutrientCreateDigitalSignatureInput = {
	/** Controls whether to flatten the document before signing it. This is useful when you want the document's appearance to remain stable before signing and to ensure there's no indication that the document can be edited after signing. Note that the resulting document's records (annotations and form… */
	flatten?: boolean;
	/** Name of the signature field to sign. If the document has a field with this name, it is signed, and `position` must be omitted (sending both returns 400). Otherwise a new field with this name is created: at `position` for a visible signature, or invisible without it. */
	formFieldName?: string;
	/** The appearance settings for the visible signature. Omit if you want an invisible signature to be created. */
	appearance?: {
		/** Specifies what will be rendered in the signature appearance: graphics, description, or both. Visit the [Configure Digital Signature Appearance guide](https://www.nutrient.io/guides/web/signatures/digital-signatures/signature-lifecycle/configure-digital-signature-appearance/) for a detailed… */
		mode?: 'signatureOnly' | 'signatureAndDescription' | 'descriptionOnly';
		/** Not used. The type of each image is detected from the file. PNG, JPEG and PDF are supported. */
		contentType?: string;
		/** Controls whether a watermark is drawn behind the signature appearance. The watermark is the image sent in the `image` part. Without one, the Nutrient logo is used. */
		showWatermark?: boolean;
		/** Controls whether to show the signing date and time in the signature appearance. When `true`, the date and time will be shown in ISO 8601 format. Example: 2023-06-15 13:57:31 */
		showSignDate?: boolean;
		/** Controls whether to include the timezone in the signing date. Only applies when `showSignDate` is `true`. */
		showDateTimezone?: boolean;
	};
	/** Position of a new visible signature field. Omit it for an invisible signature, or when `formFieldName` names an existing field. */
	position?: {
		/** The index of the page where the signature appearance will be rendered. */
		pageIndex: number;
		/** An array of 4 numbers (points) representing the bounding box where the signature appearance will be rendered on the specified `pageIndex`. [left, top, width, height] The unit is PDF points (1 PDF point equals 1⁄72 of an inch). The first two numbers describe the [left,top] coordinates of the top… */
		rect: Array<number>;
	};
};

export type NutrientCreateRedactionsActionInput = {
	/** Creates redactions according to the given strategy. Once redactions are created, they need to be applied using the `applyRedactions` action. You can configure some visual aspects of the redaction annotation, including its background color, overlay text, and so on, by passing an optional… */
	type: 'createRedactions';
	content?: NutrientRedactionAnnotationInput;
} & (
	| {
			strategy: 'preset';
			strategyOptions: NutrientCreateRedactionsStrategyOptionsPresetInput;
	  }
	| {
			strategy: 'regex';
			strategyOptions: NutrientCreateRedactionsStrategyOptionsRegexInput;
	  }
	| {
			strategy: 'text';
			strategyOptions: NutrientCreateRedactionsStrategyOptionsTextInput;
	  }
	| {
			strategy: 'word_based';
			strategyOptions: NutrientCreateRedactionsStrategyOptionsWordBasedInput;
	  }
);

/** How the created redactions look: the `content` object of the Build API's `createRedactions` action. Each redaction's position comes from the search, so only the properties below are used. */
export type NutrientCreateRedactionsContentInput = {
	/** Background color of the area once the redaction is applied. */
	fillColor?: string;
	/** Border color of the redaction annotation before it's applied. */
	outlineColor?: string;
	/** Text printed on top of the area once the redaction is applied. */
	overlayText?: string;
	/** Repeats `overlayText` to fill the area. */
	repeatOverlayText?: boolean;
	/** Color of `overlayText`. */
	color?: string;
	/** Name of the creator stored on each redaction annotation. */
	creatorName?: string;
	customData?: NutrientAnnotationCustomDataInput;
};

export type NutrientCreateRedactionsStrategyOptionsPresetInput = {
	preset: NutrientSearchPresetInput;
	/** Determines if redaction annotations are created on top of annotations whose content match the provided preset. */
	includeAnnotations?: boolean;
	/** The index of the page from where you want to start the search. */
	start?: number;
	/** Starting from start, the number of pages to search. Default is to the end of the document. */
	limit?: number;
};

export type NutrientCreateRedactionsStrategyOptionsRegexInput = {
	/** Regex search term used for searching for text to redact. */
	regex: string;
	/** Determines if redaction annotations are created on top of annotations whose content matches the regular expression. */
	includeAnnotations?: boolean;
	/** Determines if the search will be case sensitive. */
	caseSensitive?: boolean;
	/** The index of the page from where you want to start the search. */
	start?: number;
	/** Starting from start, the number of pages to search. Default is to the end of the document. */
	limit?: number;
};

export type NutrientCreateRedactionsStrategyOptionsTextInput = {
	/** Search term used for searching for text to redact. */
	text: string;
	/** Determines if redaction annotations are created on top of annotations whose content matches the search term. */
	includeAnnotations?: boolean;
	/** Determines if the search will be case sensitive. */
	caseSensitive?: boolean;
	/** The index of the page from where you want to start the search. */
	start?: number;
	/** Starting from start, the number of pages to search. Default is to the end of the document. */
	limit?: number;
};

export type NutrientCreateRedactionsStrategyOptionsWordBasedInput = {
	/** Search term used for word-based search to redact. Whitespace between characters (line breaks, tabs, Unicode space variants) is ignored when matching, so phrases that wrap across lines, tables, or columns can be matched as a single hit. Punctuation must still match exactly. */
	word_based: string;
	/** Determines if redaction annotations are created on top of annotations whose content match the provided query. */
	includeAnnotations?: boolean;
	/** Determines if the search will be case sensitive. */
	caseSensitive?: boolean;
	/** The index of the page from where you want to start the search. */
	start?: number;
	/** Starting from start, the number of pages to search. Default is to the end of the document. */
	limit?: number;
};

/** The ID of the document. */
export type NutrientDocumentIdInput = string;

/** This allows to reference a document stored on Document Engine. It is also possible to refer to currently scoped file by using special ID: ``` {"document": {"id": "#self"}} ``` */
export type NutrientDocumentPartInput = {
	document: {
		id: NutrientDocumentIdInput | '#self';
		/** The name of the layer to be used. */
		layer?: string;
	};
	/** The password for the input file */
	password?: string;
	pages?: NutrientPageRangeInput;
	actions?: Array<NutrientBuildActionInput>;
};

export type NutrientExtractInstructionsInput = {
	/** Run against a stored extract processor instead of inline configuration. The value is the processor's id (the `proc_…` shown in the studio's processor list). Mutually exclusive with inline configuration — when set, send only `processor` (optionally with `version`, `url`/`file`, and `storeRun`),… */
	processor?: string;
	/** Published version to pin when `processor` is set. A positive integer, or `"latest"` (the default) for the newest published version. Ignored without `processor`. */
	version?: number | 'latest';
	schema?: NutrientExtractJsonSchemaInput;
	/** Free-text guidance for the extraction model, at most 10,000 characters. */
	instructions?: string;
	parseConfig?: NutrientExtractParseConfigInput;
	storeRun?: NutrientStoreRunInput;
	/** Extract-specific response options. */
	options?: {
		/** Include per-field citation metadata, such as bounding boxes, confidence values, and source block references. Defaults to `true`. */
		includeCitations?: boolean;
		/** Deprecated and ignored. Extraction always runs strict structured output: the model is constrained to emit JSON with the structure of the supplied schema. Requests that still send this option are accepted. */
		strict?: boolean;
		/** Send rendered page images to the extraction model alongside the parsed text so it can reason over the document's visual layout (multimodal extraction). Increases processing cost and latency. Defaults to `false`. */
		multimodal?: boolean;
		/** Compute measured NLI groundedness for each cited field and surface it as `citation.confidence.groundedness` — "does the cited source text actually support the extracted value?". This runs an extra model pass over the cited fields, so it adds latency; set it to `false` to skip the pass. Defaults… */
		includeGroundedness?: boolean;
	};
};

/** JSON Schema describing the data to extract. The root must have `type: "object"`. Fields support primitive, object and array types, nullable two-entry `type` arrays, and `anyOf` with one typed branch and one `{ "type": "null" }` branch. Local `#/$defs/name` references resolve against root… */
export type NutrientExtractJsonSchemaInput = {
	type: 'object';
	description?: string;
	title?: string;
	properties?: Record<string, NutrientExtractJsonSchemaPropertyInput>;
	required?: Array<string>;
	additionalProperties?: false;
	$schema?: 'https://json-schema.org/draft/2020-12/schema';
	$defs?: Record<string, NutrientExtractJsonSchemaPropertyInput>;
};

export type NutrientExtractJsonSchemaArrayPropertyInput = {
	type: 'array' | Array<'array' | 'null'>;
	description?: string;
	title?: string;
	items: NutrientExtractJsonSchemaPropertyInput;
};

export type NutrientExtractJsonSchemaNullPropertyInput = {
	type: 'null';
};

export type NutrientExtractJsonSchemaNullablePropertyInput = {
	description?: string;
	title?: string;
	/** Exactly one typed branch and one null branch, in either order. */
	anyOf: Array<
		| NutrientExtractJsonSchemaTypedPropertyInput
		| NutrientExtractJsonSchemaReferencePropertyInput
		| NutrientExtractJsonSchemaNullPropertyInput
	>;
};

export type NutrientExtractJsonSchemaObjectPropertyInput = {
	type: 'object' | Array<'object' | 'null'>;
	description?: string;
	title?: string;
	properties?: Record<string, NutrientExtractJsonSchemaPropertyInput>;
	required?: Array<string>;
	additionalProperties?: false;
};

export type NutrientExtractJsonSchemaPrimitivePropertyInput =
	NutrientJsonValue &
		NutrientJsonValue & {
			type:
				| 'string'
				| 'number'
				| 'integer'
				| 'boolean'
				| Array<'string' | 'number' | 'integer' | 'boolean' | 'null'>;
			description?: string;
			title?: string;
			/** String fields only; nullable strings may include null. */
			enum?: Array<string | null>;
			/** String fields only. */
			format?: 'date';
			/** String fields only; at most 4,096 characters. Passed as extraction guidance, not evaluated by DWS. */
			pattern?: string;
			/** Number and integer fields only. */
			minimum?: number;
			/** Number and integer fields only. */
			maximum?: number;
		};

export type NutrientExtractJsonSchemaPropertyInput =
	| NutrientExtractJsonSchemaTypedPropertyInput
	| NutrientExtractJsonSchemaReferencePropertyInput
	| NutrientExtractJsonSchemaNullablePropertyInput;

export type NutrientExtractJsonSchemaReferencePropertyInput = {
	/** A local root definition, using JSON Pointer escaping (~0 and ~1). */
	$ref: string;
	description?: string;
	title?: string;
};

export type NutrientExtractJsonSchemaTypedPropertyInput =
	| NutrientExtractJsonSchemaPrimitivePropertyInput
	| NutrientExtractJsonSchemaArrayPropertyInput
	| NutrientExtractJsonSchemaObjectPropertyInput;

/** Vision pipeline mode. - `structure` — OCR-backed structured extraction. - `understand` — ICR-backed document understanding. - `agentic` — VLM-enhanced analysis for complex documents. - `auto` — Routes each page to the engine its complexity needs (structure, understand, or agentic) and bills each… */
export type NutrientExtractModeInput =
	| 'structure'
	| 'understand'
	| 'agentic'
	| 'auto';

/** Vision parsing configuration used before schema-driven extraction. */
export type NutrientExtractParseConfigInput = NutrientBaseParseOptionsInput & {
	mode?: NutrientExtractModeInput;
};

/** `count` counts the matching runs. `sum`, `avg`, `min` and `max` read `path` on each matching run and skip a run where the value is missing or not a JSON number. */
export type NutrientExtractionQueryAggregateInput = {
	/** The key of this aggregate in the response. Unique within the request. */
	name: string;
	op: 'count' | 'sum' | 'avg' | 'min' | 'max';
	/** JSON Pointer path of the value. Required for every `op` except `count`. */
	path?: string;
	/** JSON Pointer path of an ISO 4217 code such as `USD`. When set, every contributing run needs a valid code, and all codes must be the same; otherwise the query answers `422`. */
	currencyPath?: string;
};

/** - `gt`, `gte`, `lt`, `lte`: compare numbers. `value` is an `ExtractionQueryNumber`. A value that is a string, missing or `null` never matches. - `eq`, `neq`: equal or not equal. `value` is a number, `{"$decimal": "…"}`, a string, a boolean or `null`. A string compares as a string, so `"150"`… */
export type NutrientExtractionQueryFilterInput = {
	/** JSON Pointer path into `output.data`. */
	path: string;
	op:
		| 'eq'
		| 'neq'
		| 'in'
		| 'gt'
		| 'gte'
		| 'lt'
		| 'lte'
		| 'contains'
		| 'isNull'
		| 'isMissing';
	/** The operand; its form depends on `op`. */
	value?:
		| (
				| NutrientExtractionQueryNumberInput
				| boolean
				| Array<(NutrientExtractionQueryNumberInput | boolean) | null>
		  )
		| null;
};

/** An exact number, written as a JSON number, as a numeric string (comparisons only), or as `{"$decimal": "…"}`. A number takes part when it has at most 30 significant digits, at most 18 digits after the point, and its leading digit at or below 10^47. */
export type NutrientExtractionQueryNumberInput =
	| number
	| string
	| {
			$decimal: string;
	  };

export type NutrientFileHandleInput = NutrientUrlFileHandleInput;

export type NutrientFilePartInput = {
	file: NutrientFileHandleInput;
	/** The password for a password-protected PDF input file. Password-protected Office documents (for example DOCX, XLSX, or PPTX) are not supported yet and are rejected with a `400` response, whether or not a password is provided. */
	password?: string;
	pages?: NutrientPageRangeInput;
	layout?: Record<string, NutrientJsonValue> & NutrientPageLayoutInput;
	/** The content type of the file. Used to determine the file type when the file content type is not available and can't be inferred. */
	content_type?: string;
	/** Controls how markup (comments, tracked changes) is preserved when converting Word documents. Supported for Office Open XML Word documents (.docx, .docm, .dotx, .dotm). Requests that set it for other inputs, including DOC, RTF, and ODT, are rejected with a `400` response. - `noMarkup` — Render… */
	markup_mode?: 'noMarkup' | 'original' | 'simpleMarkup' | 'allMarkup';
	/** BCP 47 language tag used for email (EML and MSG) conversion. Controls email date/time formatting and header label translations. When omitted for email conversion, Document Engine uses `en-US`. */
	email_language?: string;
	/** IANA timezone name used for email (EML and MSG) conversion. Controls the timezone used when rendering email timestamps. Document Engine validates the value against the system timezone database. When omitted for email conversion, Document Engine uses `UTC`. */
	email_timezone?: string;
	/** Renders headers and footers as half-transparent when converting Word documents to PDF. Only applicable to Word documents (.doc, .docx, .odt, .rtf). Default: false */
	half_transparent_header_footer?: boolean;
	/** Specifies whether to render only the print area for spreadsheet files. Only relevant for spreadsheet files (e.g., XLSX, XLS). When true, only the defined print area is rendered. When false, the entire spreadsheet content is rendered. */
	render_only_print_area?: boolean;
	actions?: Array<NutrientBuildActionInput>;
};

export type NutrientFlattenActionInput = {
	/** Flatten the annotations in the document. */
	type: 'flatten';
	/** Annotation IDs to flatten. These can be annotation IDs or `pdfObjectId`s. If not specified, all annotations will be flattened. */
	annotationIds?: Array<string | number>;
};

export type NutrientGoToActionInput = NutrientBaseActionInput & {
	type: 'goTo';
	/** Page index to navigate to. 0 is the first page. */
	pageIndex: number;
};

export type NutrientGoToEmbeddedActionInput = NutrientBaseActionInput & {
	type: 'goToEmbedded';
	/** The relative path to the embedded file. */
	relativePath: string;
	/** Whether to open the file in a new window. */
	newWindow?: boolean;
	targetType?: 'parent' | 'child';
};

export type NutrientGoToRemoteActionInput = NutrientBaseActionInput & {
	type: 'goToRemote';
	/** The relative path of the file to open. */
	relativePath: string;
	namedDestination?: string;
};

export type NutrientHTMLOutputInput = {
	type: 'html';
	/** The layout type to use for conversion to HTML: * `page` layout keeps the original structure of the document, segmented by page. * `reflow` layout converts the document into a continuous flow of text, without page breaks. */
	layout?: 'page' | 'reflow';
};

/** Generates PDF pages from an HTML file. When `html` is a URL and the part has no `assets`, relative URLs in the HTML (stylesheets, images, fonts, scripts, and links) resolve against the URL the HTML was downloaded from, after redirects, like they do in a browser. A `<base>` element in the HTML is… */
export type NutrientHTMLPartInput = {
	html: NutrientFileHandleInput;
	/** List of asset names imported in the HTML. References the name passed in the multipart request. When `html` is a URL and `assets` is provided, relative URLs in the HTML refer to these assets instead of resolving against the URL of the HTML. */
	assets?: Array<string>;
	layout?: NutrientPageLayoutInput;
	rendering?: NutrientHTMLRenderingInput;
	actions?: Array<NutrientBuildActionInput>;
};

/** Controls how the HTML is loaded and printed. Running headers, footers, and page numbers can also be set with CSS `@page` margin boxes, for example `@page { @bottom-right { content: "Page " counter(page) " of " counter(pages); } }`. They are rendered in a single pass and keep the document… */
export type NutrientHTMLRenderingInput = {
	/** The CSS media type used while rendering. Use `print` to apply `@media print` rules. */
	emulatedMediaType?: 'screen' | 'print';
	/** A CSS selector that is checked every 100 ms after the page loads. Printing starts once an element matches it. Use it for content that renders after the `load` event, such as charts: have the page's script add a marker when it's done, for example `document.body.dataset.pdfReady = "true"`, and… */
	waitForSelector?: string;
	/** How long to wait for `waitForSelector`, in milliseconds. The wait runs on each render pass, and HTML with form fields or with the `pspdfkit-header` or `pspdfkit-footer` elements is rendered in more than one pass. Every pass shares the request's overall time limit, so a wait is cut short when… */
	waitTimeout?: number;
	/** Extra time to wait before printing, in milliseconds. Like `waitTimeout`, it applies to each render pass. Prefer `waitForSelector`, which doesn't wait longer than needed. Defaults to 0. Accepts 0 to 10000. */
	waitDelay?: number;
	/** When `true`, a page size declared with CSS `@page { size: ... }` takes precedence over `layout.size`. Can't be used with the `pspdfkit-header` or `pspdfkit-footer` elements. */
	preferCssPageSize?: boolean;
	/** When `true`, the headings in the HTML become PDF bookmarks. The outline isn't kept when the HTML uses the `pspdfkit-header` or `pspdfkit-footer` elements; use CSS `@page` margin boxes for headers and footers instead. */
	generateDocumentOutline?: boolean;
	/** The scale of the rendered page content. Values other than `1` can't be used with the `pspdfkit-header` or `pspdfkit-footer` elements. Defaults to 1. Accepts 0.1 to 2. */
	scale?: number;
	/** When `true`, the request fails with a `400` error if a resource the page loads, such as an image, stylesheet, font, or script, responds with an HTTP status of 400 or above, fails to load, or is blocked. `failingPaths` lists the resources, with at most 20 resource and console errors listed in… */
	failOnResourceError?: boolean;
	/** When `true`, the request fails with a `400` error if a script on the page throws an uncaught exception or calls `console.error`. `failingPaths` lists the messages, with at most 20 resource and console errors listed in all. By default, the PDF is produced regardless. */
	failOnConsoleError?: boolean;
};

export type NutrientHideActionInput = NutrientBaseActionInput & {
	type: 'hide';
	hide: boolean;
	annotationReferences: Array<NutrientAnnotationReferenceInput>;
};

/** Render the document as an image. */
export type NutrientImageOutputInput = {
	type: 'image';
	/** The format of the rendered image. */
	format?: 'png' | 'jpeg' | 'jpg' | 'webp';
	pages?: NutrientPageRangeInput;
	/** The width of the rendered image in pixels. You must specify at least one of either width, height or dpi */
	width?: number;
	/** The height of the rendered image in pixels. You must specify at least one of either width, height or dpi */
	height?: number;
	/** The resolution of the rendered image in dots per inch. You must specify at least one of either width, height or dpi */
	dpi?: number;
};

export type NutrientImageWatermarkActionInput =
	NutrientBaseWatermarkActionInput & {
		image: NutrientFileHandleInput;
	};

/** JSON with document contents. Returned for `json-content` output type. */
export type NutrientJSONContentOutputInput = {
	type: 'json-content';
	/** When set to true, extracts document text. Text is extracted via OCR process. */
	plainText?: boolean;
	/** When set to true, extracts structured document text. This includes text words, characters, lines and paragraphs. */
	structuredText?: boolean;
	/** When set to true, extracts key-value pairs detected within the document contents. Example of detected values are phone numbers, email addresses, currencies, numbers, dates, etc. */
	keyValuePairs?: boolean;
	/** When set to true, extracts tabular data from the document. */
	tables?: boolean;
	language?: NutrientOcrLanguageInput | Array<NutrientOcrLanguageInput>;
};

export type NutrientJavaScriptActionInput = NutrientBaseActionInput & {
	type: 'javascript';
	script: string;
};

export type NutrientLabelInput = {
	/** Array of page numbers (0-based indexing) */
	pages: Array<number>;
	/** The label to apply to specified pages. */
	label: string;
};

export type NutrientLaunchActionInput = NutrientBaseActionInput & {
	type: 'launch';
	/** The file path to launch. */
	filePath: string;
};

/** Options controlling Markdown parsing, rendering, and syntax highlighting. All sub-objects are optional — when omitted, defaults are applied. See individual sections for defaults. */
export type NutrientMarkdownOptionsInput = {
	/** Syntax highlighting configuration for fenced code blocks. Set to `false` to disable highlighting entirely, or provide a configuration object. When omitted, highlighting is enabled with the `onedark` theme. */
	syntax_highlight?: NutrientSyntaxHighlightConfigInput | false;
};

export type NutrientMarkdownOutputInput = {
	type: 'markdown';
};

export type NutrientMetadataInput = {
	title?: NutrientTitleInput;
	/** The document author. */
	author?: string;
};

/** Processing pipeline. - `text` — Plain text extraction powered by Document Engine. Only supports `markdown` output format. - `structure` — OCR-backed structured extraction with spatial element output. - `understand` — Deeper document analysis with structured extraction and semantic enrichment. -… */
export type NutrientModeInput =
	| 'text'
	| 'structure'
	| 'understand'
	| 'agentic'
	| 'auto';

/** Specifies the name of multipart part containing a file */
export type NutrientMultipartFileHandleInput = string;

export type NutrientNamedActionInput = NutrientBaseActionInput & {
	type: 'named';
	action:
		| 'nextPage'
		| 'prevPage'
		| 'firstPage'
		| 'lastPage'
		| 'goBack'
		| 'goForward'
		| 'goToPage'
		| 'find'
		| 'print'
		| 'outline'
		| 'search'
		| 'brightness'
		| 'zoomIn'
		| 'zoomOut'
		| 'saveAs'
		| 'info';
};

export type NutrientNewPagePartInput = {
	page: 'new';
	/** Number of pages to be added. */
	pageCount?: number;
	layout?: NutrientPageLayoutInput;
	actions?: Array<NutrientBuildActionInput>;
};

export type NutrientOcrActionInput = {
	/** Perform optical character recognition (OCR) in the document. */
	type: 'ocr';
	language: NutrientOcrLanguageInput | Array<NutrientOcrLanguageInput>;
	/** When true, OCR is skipped for pages that already contain text (born-digital pages). This option is only supported by GdPicture OCR. Core OCR is deprecated and returns an error when this option is enabled. */
	skipOcrForSearchableDocuments?: boolean;
};

/** OCR dictionary to be used for the OCR text extraction. You can specify either the full language name for supported languages (e.g., `english`, `german`), the ISO 639-2 language code (e.g., `eng`, `deu`) or use one of special dictionaries such as `chi_sim_vert` for Simplified Chinese vertical… */
export type NutrientOcrLanguageInput =
	| 'croatian'
	| 'czech'
	| 'danish'
	| 'dutch'
	| 'english'
	| 'finnish'
	| 'french'
	| 'german'
	| 'indonesian'
	| 'italian'
	| 'malay'
	| 'norwegian'
	| 'polish'
	| 'portuguese'
	| 'serbian'
	| 'slovak'
	| 'slovenian'
	| 'spanish'
	| 'swedish'
	| 'turkish'
	| 'afr'
	| 'amh'
	| 'ara'
	| 'asm'
	| 'aze'
	| 'aze_cyrl'
	| 'bel'
	| 'ben'
	| 'bod'
	| 'bos'
	| 'bre'
	| 'bul'
	| 'cat'
	| 'ceb'
	| 'ces'
	| 'chi_sim'
	| 'chi_sim_vert'
	| 'chi_tra'
	| 'chi_tra_vert'
	| 'chr'
	| 'cos'
	| 'cym'
	| 'dan'
	| 'dan_frak'
	| 'deu'
	| 'deu_frak'
	| 'digits'
	| 'div'
	| 'dzo'
	| 'ell'
	| 'eng'
	| 'enm'
	| 'epo'
	| 'equ'
	| 'est'
	| 'eus'
	| 'fao'
	| 'fas'
	| 'fil'
	| 'fin'
	| 'fra'
	| 'frk'
	| 'frm'
	| 'fry'
	| 'gla'
	| 'gle'
	| 'glg'
	| 'grc'
	| 'guj'
	| 'hat'
	| 'heb'
	| 'hin'
	| 'hrv'
	| 'hun'
	| 'hye'
	| 'iku'
	| 'ind'
	| 'isl'
	| 'ita'
	| 'ita_old'
	| 'jav'
	| 'jpn'
	| 'jpn_vert'
	| 'kan'
	| 'kat'
	| 'kat_old'
	| 'kaz'
	| 'khm'
	| 'kir'
	| 'kmr'
	| 'kor'
	| 'kor_vert'
	| 'kur'
	| 'lao'
	| 'lat'
	| 'lav'
	| 'lit'
	| 'ltz'
	| 'mal'
	| 'mar'
	| 'mkd'
	| 'mlt'
	| 'mon'
	| 'mri'
	| 'msa'
	| 'mya'
	| 'nep'
	| 'nld'
	| 'nor'
	| 'oci'
	| 'ocrb'
	| 'ori'
	| 'osd'
	| 'pan'
	| 'pol'
	| 'por'
	| 'pus'
	| 'que'
	| 'ron'
	| 'rus'
	| 'san'
	| 'sin'
	| 'slk'
	| 'slk_frak'
	| 'slv'
	| 'snd'
	| 'spa'
	| 'spa_old'
	| 'sqi'
	| 'srp'
	| 'srp_latn'
	| 'sun'
	| 'swa'
	| 'swe'
	| 'syr'
	| 'tam'
	| 'tat'
	| 'tel'
	| 'tgk'
	| 'tgl'
	| 'tha'
	| 'tir'
	| 'ton'
	| 'tur'
	| 'uig'
	| 'ukr'
	| 'urd'
	| 'uzb'
	| 'uzb_cyrl'
	| 'vie'
	| 'yid'
	| 'yor';

export type NutrientOfficeOutputInput = {
	/** The output office file type. */
	type: 'docx' | 'xlsx' | 'pptx';
};

/** Full office template payload for the multipart `model` request part. The preferred shape is `{ "config": { ... }, "model": { ... } }`. The API also accepts legacy bare model objects for backward compatibility. */
export type NutrientOfficeTemplateModelInput = {
	/** Configuration for Office template processing. */
	config?: {
		/** Pair of delimiters that encloses a template marker. The `model` object associates a template marker with the corresponding substitution in the produced document. */
		delimiter?: {
			start?: string;
			end?: string;
			/** Separator used to navigate nested model properties. Set this to another character to treat dots in template markers as literal key characters. */
			objectDelimiter?: string;
		};
	};
	/** The object that contains placeholder substitutions, loops, nested objects, and image marker values. */
	model?: Record<
		string,
		| (
				| string
				| number
				| boolean
				| Array<Record<string, NutrientJsonValue>>
				| Record<string, NutrientJsonValue>
				| (
						| {
								source?: 'base64' | 'dataUrl';
						  }
						| {
								source?: 'url';
						  }
				  )
		  )
		| null
	>;
};

export type NutrientOptimizePdfInput = {
	grayscaleText?: boolean;
	grayscaleGraphics?: boolean;
	grayscaleImages?: boolean;
	grayscaleFormFields?: boolean;
	grayscaleAnnotations?: boolean;
	disableImages?: boolean;
	mrcCompression?: boolean;
	imageOptimizationQuality?: number;
	/** If set to `true`, the resulting PDF file will be linearized. This means that the document will be optimized in a special way that allows it to be loaded faster over the network. You need the `Linearization` feature to be enabled in your Nutrient Document Engine license in order to use this option. */
	linearize?: boolean;
};

export type NutrientOutputCommonOptionsInput = {
	/** Include word-level OCR data nested inside paragraph and table cell elements. Only applicable when `spatial` output is requested. */
	includeWords?: boolean;
	/** Render tables as raw HTML (preserving rowspan/colspan) instead of pipe-style Markdown tables. Only affects markdown output; supplying it for spatial-only output returns HTTP 400. */
	useHtmlTables?: boolean;
	/** Emit footnotes/captions with semantic markers and pictures as `[Figure]` / `![alt]`. When false, these become plain paragraphs (or are dropped). Only affects markdown output. */
	enableSemanticBlockFormatting?: boolean;
	/** Emit running page headers and footers as plain paragraphs. Only affects markdown output. */
	includeHeadersAndFooters?: boolean;
	/** Emit detected words inside Picture zones as plain text instead of a `[Figure]` placeholder. Only affects markdown output. */
	extractWordsFromPictures?: boolean;
	/** Render inline text styles detected on words: `**bold**`, `*italic*`, `~~strikethrough~~`, `<u>underline</u>`, `<mark>highlight</mark>`, `<sup>superscript</sup>`, and `<sub>subscript</sub>`. Only affects markdown output; supplying it for spatial-only output returns HTTP 400. */
	enableInlineFormatting?: boolean;
};

export type NutrientOutputFormatSelectorInput =
	| {
			/** A single output format. Mutually exclusive with `formats`. - `spatial` — Flat typed elements with bounding boxes, confidence scores, reading order, and page references. Not available with `text` mode. - `markdown` — Whole-document markdown representation. */
			format: 'spatial' | 'markdown';
	  }
	| {
			/** Request multiple outputs from a single processing pass. Mutually exclusive with `format` (supplying both returns HTTP 400). The response carries each requested output (e.g. both `elements` and `markdown`). Billed the same as a single-format request — there is no extra credit cost for additional… */
			formats: Array<'spatial' | 'markdown'>;
	  };

/** Output configuration. Specify the output(s) with **either** `format` (a single output) **or** `formats` (multiple outputs in one pass) — exactly one is required when `output` is provided, and supplying both returns HTTP 400. The remaining options (`includeWords`, the markdown-tuning switches)… */
export type NutrientOutputOptionsInput = NutrientOutputFormatSelectorInput &
	NutrientOutputCommonOptionsInput;

export type NutrientPDFAOutputInput = NutrientBasePDFOutputInput & {
	type: 'pdfa';
	/** Defines the conformance level of the output file. - PDF/A-1: `pdfa-1a`, `pdfa-1b` - PDF/A-2: `pdfa-2a`, `pdfa-2b`, `pdfa-2u` - PDF/A-3: `pdfa-3a`, `pdfa-3b`, `pdfa-3u` - PDF/A-4: `pdfa-4`, `pdfa-4e`, `pdfa-4f` */
	conformance?:
		| 'pdfa-1a'
		| 'pdfa-1b'
		| 'pdfa-2a'
		| 'pdfa-2b'
		| 'pdfa-2u'
		| 'pdfa-3a'
		| 'pdfa-3b'
		| 'pdfa-3u'
		| 'pdfa-4'
		| 'pdfa-4e'
		| 'pdfa-4f';
	/** When set to true, produces vector based graphic elements where applicable. For example: fonts and paths. */
	vectorization?: boolean;
	/** When set to true, produces raster based graphic elements where applicable. For example: images. */
	rasterization?: boolean;
};

export type NutrientPDFOutputInput = NutrientBasePDFOutputInput & {
	type?: 'pdf';
};

export type NutrientPDFUserPermissionInput =
	| 'printing'
	| 'modification'
	| 'extract'
	| 'annotations_and_forms'
	| 'fill_forms'
	| 'extract_accessibility'
	| 'assemble'
	| 'print_high_quality';

/** Page index of the annotation. 0 is the first page. */
export type NutrientPageIndexInput = number;

/** Defines the layout of the generated pages. */
export type NutrientPageLayoutInput = {
	/** The orientation of generated pages. */
	orientation?: 'portrait' | 'landscape';
	size?:
		| 'A0'
		| 'A1'
		| 'A2'
		| 'A3'
		| 'A4'
		| 'A5'
		| 'A6'
		| 'A7'
		| 'A8'
		| 'Letter'
		| 'Legal'
		| {
				/** The width of pages in mm. */
				width?: number;
				/** The height of pages in mm. */
				height?: number;
		  };
	/** The margins of generated pages. All dimensions are in mm. */
	margin?: {
		left?: number;
		top?: number;
		right?: number;
		bottom?: number;
	};
};

/** Defines the range of pages in a document. The indexing starts from 0. It is possible to use negative numbers to refer to pages from the last page. For example, `-1` refers to the last page. */
export type NutrientPageRangeInput = {
	start?: number;
	end?: number;
};

/** Parse API processing configuration. */
export type NutrientParseConfigInput = NutrientBaseParseOptionsInput &
	NutrientParseOptionsInput & {
		mode?: NutrientModeInput;
		/** Run against a stored parse processor instead of inline configuration. The value is the processor's id (the `proc_…` shown in the studio's processor list). Mutually exclusive with inline configuration — when set, send only `processor` (optionally with `version`, `url`/`file`, and `storeRun`), not… */
		processor?: string;
		/** Published version to pin when `processor` is set. A positive integer, or `"latest"` (the default) for the newest published version. Ignored without `processor`. */
		version?: number | 'latest';
		storeRun?: NutrientStoreRunInput;
	};

/** Parse-only processing options. */
export type NutrientParseOptionsInput = {
	output?: NutrientOutputOptionsInput;
};

export type NutrientPartInput =
	| NutrientFilePartInput
	| NutrientHTMLPartInput
	| NutrientNewPagePartInput
	| NutrientDocumentPartInput;

/** The PDF object ID of the annotation from the source PDF. */
export type NutrientPdfObjectIdInput = number;

/** Additional processing options. */
export type NutrientProcessingOptionsInput = {
	/** OCR language hint. Only supported for `structure`, `understand`, `agentic`, and `auto` modes. Omitting this field — or passing the literal `"auto"` — lets the engine detect the document's OCR language automatically (a multilingual/mixed-script document should use `"auto"` together with… */
	language?: string | Array<string>;
	/** Maximum number of distinct languages the automatic detector may return per page. Only consulted when `language` is `"auto"`. Defaults to `2`, so a page mixing two languages resolves both; raise it for documents that mix more. */
	maxLanguages?: number;
	/** Maximum number of distinct writing scripts the automatic detector may consider per page. Only consulted when `language` is `"auto"`. Defaults to `2`, so a page mixing two scripts (e.g. Latin and Han) resolves both; raise it for documents that mix more. */
	maxScripts?: number;
};

export type NutrientProcessingRunModeInput =
	| 'text'
	| 'structure'
	| 'understand'
	| 'agentic'
	| 'auto';

export type NutrientProcessingRunModeFilterInput =
	| NutrientProcessingRunModeInput
	| Array<NutrientProcessingRunModeInput>;

export type NutrientProcessingRunOperationInput =
	| 'extraction_parse'
	| 'extraction_extract'
	| 'extraction_classify'
	| 'extraction_split';

export type NutrientProcessingRunOperationFilterInput =
	| NutrientProcessingRunOperationInput
	| Array<NutrientProcessingRunOperationInput>;

/** Public run-list ordering. `file_name_*` orders case-insensitively by `metadata.fileName`, then `label`, then public run ID. `processing_time_*` orders numerically by `metadata.metrics.processingTimeMs`; runs without processing-time metrics sort last in both directions. */
export type NutrientProcessingRunOrderInput =
	| 'created_at_desc'
	| 'created_at_asc'
	| 'file_name_asc'
	| 'file_name_desc'
	| 'processing_time_asc'
	| 'processing_time_desc';

/** Lifecycle status of a run. - `idle`: created but not started. - `queued`: accepted and stored, waiting for a worker to execute it. - `running`: being executed. - `done`: finished with a result. - `error`: finished with an error. - `canceled`: canceled before it finished; any result was discarded. */
export type NutrientProcessingRunStatusInput =
	| 'idle'
	| 'queued'
	| 'running'
	| 'done'
	| 'error'
	| 'canceled';

export type NutrientProcessingRunStatusFilterInput =
	| NutrientProcessingRunStatusInput
	| Array<NutrientProcessingRunStatusInput>;

export type NutrientProcessingRunSurfaceInput = 'api' | 'studio' | 'evaluation';

export type NutrientProcessingRunSurfaceFilterInput =
	| NutrientProcessingRunSurfaceInput
	| Array<NutrientProcessingRunSurfaceInput>;

export type NutrientProcessingRunUiStatusInput = 'processed' | 'error';

export type NutrientProcessingRunUiStatusFilterInput =
	| NutrientProcessingRunUiStatusInput
	| Array<NutrientProcessingRunUiStatusInput>;

/** Frozen processing configuration for a version. Its shape matches the inline `instructions` of the processor's kind — see `ParseConfig` for `parse` processors, `ExtractInstructions` for `extract` processors, `ClassifyInstructions` for `classify` processors, and `SplitInstructions` for `split`… */
export type NutrientProcessorConfigInput = Record<string, NutrientJsonValue>;

/** Which operation a processor configures. A processor is bound to one kind and can only be referenced by the matching endpoint (`parse` by `POST /extraction/parse`, `extract` by `POST /extraction/extract`, `classify` by `POST /extraction/classify`, `split` by `POST /extraction/split`). */
export type NutrientProcessorKindInput =
	| 'parse'
	| 'extract'
	| 'classify'
	| 'split';

/** Rectangle in a form [left, top, width, height] in PDF points (pt). */
export type NutrientRectInput = Array<number>;

export type NutrientRedactDataInput = {
	/** The document to redact. Send exactly one item. In multipart, set `file` to the name of the part that holds the PDF; in JSON, set `file` to `{ "url": "…" }`. */
	documents: Array<{
		file:
			| string
			| {
					/** A URL pointing to a document to redact. */
					url: string;
			  };
		/** Limits the AI analysis to these 0-based pages. The whole document is returned, and only the analyzed pages get redactions. */
		pages?:
			| Array<number>
			| {
					/** Starting page index (0-based). */
					start: number;
					/** Ending page index (0-based, inclusive). A negative number counts back from the last page: `-1` is the page before the last one, unlike page ranges in the Build API. */
					end: number;
			  };
	}>;
	/** The redaction criteria such as "Redact all PII", or "All personal names and addresses", etc. */
	criteria: string;
	/** When set to "stage", marks locations for redaction; when set to "apply", marks and removes content permanently. Optional, defaults to "stage". */
	redaction_state?: 'stage' | 'apply';
	/** Optional configuration for the redaction process. */
	options?: {
		/** Configuration for confidence-based filtering of redactions. */
		confidence?: {
			/** Keeps only terms scored at or above this value (1–10). */
			threshold: number;
		};
	};
};

export type NutrientRedactionAnnotationInput = NutrientBaseAnnotationInput & {
	type: 'pspdfkit/markup/redaction';
	/** Bounding boxes of the marked text. */
	rects?: Array<NutrientRectInput>;
	/** Outline color is the border color of a redaction annotation when it hasn't yet been applied to the document */
	outlineColor?: string;
	/** Fill color is the background color that a redaction will have when applied to the document. */
	fillColor?: string;
	/** The text that will be printed on top of an applied redaction annotation. */
	overlayText?: string;
	/** Specifies whether or not the overlay text will be repeated multiple times to fill the boundaries of the redaction annotation. */
	repeatOverlayText?: boolean;
	/** Color of the overlay text (if any). */
	color?: string;
	rotation?: NutrientAnnotationRotationInput;
	note?: NutrientAnnotationNoteInput;
};

export type NutrientResetFormActionInput = NutrientBaseActionInput & {
	type: 'resetForm';
	flags?: 'includeExclude';
	fields?: Array<NutrientAnnotationReferenceInput>;
};

export type NutrientRotateActionInput = {
	/** Rotate all pages by the angle specified. */
	type: 'rotate';
	/** The angle by which the pages should be rotated, clockwise. */
	rotateBy: 90 | 180 | 270;
};

/** - `credit-card-number` — matches a number with 13 to 19 digits that begins with 1—6. Spaces and `-` are allowed anywhere in the number. - `date` — matches date formats such as `mm/dd/yyyy`, `mm/dd/yy`, `dd/mm/yyyy`, and `dd/mm/yy`. It rejects any days greater than 31 or months greater than 12… */
export type NutrientSearchPresetInput =
	| 'credit-card-number'
	| 'date'
	| 'email-address'
	| 'international-phone-number'
	| 'ipv4'
	| 'ipv6'
	| 'mac-address'
	| 'north-american-phone-number'
	| 'social-security-number'
	| 'time'
	| 'url'
	| 'us-zip-code'
	| 'vin';

/** Inline split options or a reference to a stored split preset. */
export type NutrientSplitInstructionsInput = {
	/** Run against a stored split preset instead of inline configuration. The value is the preset's id (the `proc_…` shown in the studio's preset list). Mutually exclusive with inline configuration — when set, send only `processor` (optionally with `version`, `url`, and `storeRun`), not `options`. The… */
	processor?: string;
	/** The stored preset version to run. A positive integer pins a published version, or `"latest"` (the default) selects the newest published version. Ignored without `processor`. */
	version?: number | 'latest';
	/** Store this request as a processing run. When `true`, the response includes `runId` and the `X-Nutrient-Run-Id` header. `POST /extraction/split` honors it only with `processor`; an inline request ignores it. The `zip` and `both` output modes always store the run. `/async` routes always store the… */
	storeRun?: boolean;
	options?: {
		/** Per-page boundary confidence (0..1) at or above which a page starts a new sub-document. Higher values split more conservatively. Defaults to `0.5`. */
		boundaryThreshold?: number;
		/** Also return the calibrated per-page boundary confidences. */
		includePageConfidences?: boolean;
		/** The response form: `json` returns page ranges only; `zip` returns a downloadable ZIP with one PDF per detected segment; `both` returns page ranges plus the ZIP download URL. */
		output?: 'json' | 'zip' | 'both';
	};
};

/** Store this request as a processing run. When `true`, the response includes `runId` and the `X-Nutrient-Run-Id` header, and the run can be retrieved through the `/extraction/runs` API while it remains available. */
export type NutrientStoreRunInput = boolean;

export type NutrientSubmitFormActionInput = NutrientBaseActionInput & {
	type: 'submitForm';
	uri: string;
	flags: Array<
		| 'includeExclude'
		| 'includeNoValueFields'
		| 'exportFormat'
		| 'getMethod'
		| 'submitCoordinated'
		| 'xfdf'
		| 'includeAppendSaves'
		| 'includeAnnotations'
		| 'submitPDF'
		| 'canonicalFormat'
		| 'excludeNonUserAnnotations'
		| 'excludeFKey'
		| 'embedForm'
	>;
	fields?: Array<NutrientAnnotationReferenceInput>;
};

/** Configuration for syntax highlighting of fenced code blocks. */
export type NutrientSyntaxHighlightConfigInput = {
	/** Color theme name. Available themes: **Dark:** `onedark` (default), `dracula`, `monokai`, `nord`, `github-dark`, `github-dark-dimmed`, `gruvbox-dark`, `catppuccin-mocha`, `base16-ocean-dark`, `ayu-dark`, `ayu-mirage`, `solarized-dark`, `visual-studio-dark`, `material-dark`, `night-owl`,… */
	theme?: string;
};

export type NutrientTextWatermarkActionInput =
	NutrientBaseWatermarkActionInput & {
		/** Text used for watermarking */
		text: string;
		/** The font used to render the text. The server draws the watermark, so use a font available on the server. If it isn't found, the first available font that can render the text is used. */
		fontFamily?: string;
		/** Size of the text in points. */
		fontSize?: number;
		/** A foreground color of the text. */
		fontColor?: string;
		/** Text style. Can be only italic, only bold, italic and bold, or none of these. */
		fontStyle?: Array<'bold' | 'italic'>;
	};

/** The document title. */
export type NutrientTitleInput = string | null;

export type NutrientURIActionInput = NutrientBaseActionInput & {
	type: 'uri';
	uri: string;
};

/** Object pointing to remote file */
export type NutrientUrlFileHandleInput = {
	/** Specifies the URL from a file can be downloaded */
	url: string;
	/** Optional parameter to verify a downloaded file using provided SHA256 hash. It is expected to be base16 encoded using lowercase. */
	sha256?: string;
};

export type NutrientWatermarkActionInput =
	| NutrientTextWatermarkActionInput
	| NutrientImageWatermarkActionInput;

export type NutrientWatermarkDimensionInput =
	| number
	| string
	| {
			/** Dimension value */
			value: number;
			/** Dimension unit */
			unit: 'pt' | '%';
	  };

/** List of asset names imported in the HTML. References the name passed in the multipart request. When `html` is a URL and `assets` is provided, relative URLs in the HTML refer to these assets instead of resolving against the URL of the HTML. */
export type NutrientAssetsInput = Array<string>;

/** The content type of the file. Used to determine the file type when the file content type is not available and can't be inferred. */
export type NutrientContentTypeInput = string;

/** BCP 47 language tag used for email (EML and MSG) conversion. Controls email date/time formatting and header label translations. When omitted for email conversion, Document Engine uses `en-US`. */
export type NutrientEmailLanguageInput = string;

/** IANA timezone name used for email (EML and MSG) conversion. Controls the timezone used when rendering email timestamps. Document Engine validates the value against the system timezone database. When omitted for email conversion, Document Engine uses `UTC`. */
export type NutrientEmailTimezoneInput = string;

/** A foreground color of the text. */
export type NutrientFontColorInput = string;

/** The font used to render the text. The server draws the watermark, so use a font available on the server. If it isn't found, the first available font that can render the text is used. */
export type NutrientFontFamilyInput = string;

/** Size of the text in points. */
export type NutrientFontSizeInput = number;

/** Text style. Can be only italic, only bold, italic and bold, or none of these. */
export type NutrientFontStyleInput = Array<'bold' | 'italic'>;

export type NutrientLayoutInput = Record<string, NutrientJsonValue> &
	NutrientPageLayoutInput;

/** Controls how markup (comments, tracked changes) is preserved when converting Word documents. Supported for Office Open XML Word documents (.docx, .docm, .dotx, .dotm). Requests that set it for other inputs, including DOC, RTF, and ODT, are rejected with a `400` response. - `noMarkup` — Render… */
export type NutrientMarkupModeInput =
	| 'noMarkup'
	| 'original'
	| 'simpleMarkup'
	| 'allMarkup';

/** Watermark opacity. 0 is fully transparent, 1 is fully opaque. */
export type NutrientOpacityInput = number;

/** The password for a password-protected PDF input file. Password-protected Office documents (for example DOCX, XLSX, or PPTX) are not supported yet and are rejected with a `400` response, whether or not a password is provided. */
export type NutrientPasswordInput = string;

/** Rotation of the watermark in counterclockwise degrees. */
export type NutrientRotationInput = number;

/** Text used for watermarking */
export type NutrientTextInput = string;

/** Specifies the URL from a file can be downloaded */
export type NutrientUrlInput = string;

/** USD cost estimate in billing.estimatedCost, or legacy credit estimates when applicable. */
export type NutrientAnalyzeBuildResponse = {
	/** Monetary cost estimate, when applicable. */
	billing?: {
		currency?: string | null;
		/** Null when a page-priced component cannot be quantified before processing. */
		estimatedCost?: string | null;
		components?: Array<{
			product?: string | null;
			operation?: string | null;
			unit?: string | null;
			quantity?: number | null;
			/** USD per natural unit. */
			unitPrice?: string | null;
			cost?: string | null;
		}> | null;
	} | null;
	/** Legacy estimated cost in credits, when applicable. USD accounts use billing.estimatedCost instead. */
	cost?: number | null;
	/** Legacy estimated cost in credits per credit kind, such as `processing`. */
	costs?: Record<string, number> | null;
	/** The legacy `costs` as a list sorted by `kind`. */
	cost_breakdown?: Array<{
		/** The credit kind, such as `processing`. */
		kind?: string | null;
		cost?: number | null;
	}> | null;
	/** Usage statistics for all features required to execute the request. */
	required_features?: Record<
		string,
		{
			/** Credits cost per use of the feature. */
			unit_cost?: number | null;
			/** Type of the unit used for billing. Possible values: * `per_use` - `units` field represent number of uses of this particular feature in a Build request. * `per_output_page` - `units` field represents number of pages of the Build request output. */
			unit_type?: string | null;
			/** Number of billed units. For `per_use`, how many times the instructions use the feature. For `per_output_page`, the number of output pages; analysis can't count pages before processing, so it uses 1. */
			units?: number | null;
			/** The credit kind the feature is charged to, such as `processing`. */
			kind?: string | null;
			/** Cost for feature uses in the request. */
			cost?: number | null;
			/** JSON paths to the parts of instructions where the feature was used. */
			usage?: Array<string> | null;
		}
	> | null;
};

export type NutrientAsyncJobAccepted = {
	data?: {
		/** The identifier of the async job. */
		job_id?: string | null;
		status?: string | null;
		/** URL for polling async job status. */
		status_url?: string | null;
		/** URL for downloading the result after the job completes. */
		result_url?: string | null;
		/** Signed token required to poll the job status or download the result. Values are prefixed with `jat_`. */
		job_access_token?: string | null;
		/** Time when result assets expire. */
		expires_at?: string | null;
	} | null;
};

/** Known machine-readable reasons for async jobs that reached `failed` status. New async job types may add more reason values. - `payment_required` - Usage or licensing checks rejected the operation. - `build_failed` - Async Build API processing failed after admission. - `source_unavailable` - A… */
export type NutrientAsyncJobFailureReason = string;

export type NutrientAsyncJobStatus = {
	/** `status` indicates the state of the job. Failed jobs include normalized failure information in `error`. */
	data?: {
		/** The identifier of the async job. */
		job_id?: string | null;
		status?: string | null;
		/** Time when the async job record was created. */
		created_at?: string | null;
		/** Time when the async job record was last updated. */
		updated_at?: string | null;
		/** Time when result assets expire, if the job has result retention metadata. */
		expires_at?: string | null;
		/** URL for downloading the async job result. Present only for completed jobs with result metadata. */
		result_url?: string | null;
		/** Result metadata for completed async jobs. */
		result?: {
			/** Media type of the result asset. */
			content_type?: string | null;
			/** Result size in bytes. */
			byte_size?: number | null;
			/** SHA-256 checksum of the result asset. */
			sha256?: string | null;
			/** Suggested result filename. */
			filename?: string | null;
			/** Time when the result asset expires. */
			expires_at?: string | null;
			/** Whether the result asset has expired. */
			expired?: boolean | null;
			/** Result checksum metadata. */
			checksum?: {
				algorithm?: string | null;
				value?: string | null;
			} | null;
		} | null;
		/** Normalized error for failed async jobs. */
		error?: {
			/** Machine-readable reason for the async job failure. */
			reason?: NutrientAsyncJobFailureReason | null;
			/** Human-readable description of the async job failure. */
			description?: string | null;
			/** Build API failing paths, when the async job failed while validating or processing Build instructions. */
			failingPaths?: Array<{
				path?: string | null;
				details?: string | null;
			}> | null;
		} | null;
	} | null;
};

/** `auto` mode only: the engine tier each page routed to. Absent for the fixed-engine modes, which carry no routing, and for an `auto` run whose engine reported no routing; that run bills every page at the understand rate. */
export type NutrientAutoRouting = Array<NutrientAutoRoutingPage>;

export type NutrientAutoRoutingPage = {
	/** 1-based page number. */
	page?: number | null;
	/** The engine tier this page routed to — currently `structure`, `understand`, or `agentic`. */
	tier?: string | null;
};

/** `auto` mode only: the per-component credit breakdown for the run, present on runs billed in credits. Each engine tier the routing used appears once with its page count, its per-page rate, and the resulting credits; unrouted pages fold into the understand line, and on an Extract run the flat… */
export type NutrientAutoUsage = {
	/** One line per billed component. */
	breakdown?: Array<NutrientAutoUsageLine> | null;
	/** Credits billed for the whole run (the sum of the breakdown). */
	totalCredits?: number | null;
};

export type NutrientAutoUsageLine = {
	/** The billed component: an engine tier (`structure`, `understand`, `agentic`), or `extract` for Extract's flat add-on. */
	tier?: string | null;
	/** Pages billed under this component. */
	pages?: number | null;
	/** The component's per-page rate in credits. */
	creditsPerPage?: number | null;
	/** Credits billed for this component (`pages * creditsPerPage`). */
	credits?: number | null;
};

export type NutrientBatch = {
	/** Public batch identifier. */
	id?: string | null;
	status?: NutrientBatchStatus | null;
	operation?: NutrientBatchOperation | null;
	/** The processor the batch runs; `null` when the batch was submitted with inline settings. */
	processor?: NutrientBatchProcessor | null;
	/** Details when the batch itself failed; `null` otherwise. */
	error?: Record<string, NutrientJsonValue> | null;
	/** When the batch was submitted. */
	createdAt?: string | null;
	startedAt?: NutrientIsoDateTimeNullable | null;
	finishedAt?: NutrientIsoDateTimeNullable | null;
	counts?: NutrientBatchCounts | null;
	/** One entry per submitted document, in the order they were sent. */
	documents?: Array<NutrientBatchDocument> | null;
};

/** How many documents are in each state. */
export type NutrientBatchCounts = {
	/** Number of documents in the batch. */
	total?: number | null;
	/** Documents waiting to start. */
	pending?: number | null;
	/** Documents being processed. */
	running?: number | null;
	/** Documents that finished with a result. */
	succeeded?: number | null;
	/** Documents that finished with an error. */
	failed?: number | null;
	/** Documents that were canceled. */
	canceled?: number | null;
};

export type NutrientBatchDocument = {
	/** Public identifier of the document's processing run. Read the document's result from `GET /extraction/runs/{runId}`. */
	runId?: string | null;
	/** Name of the uploaded file. */
	fileName?: string | null;
	status?: NutrientProcessingRunStatus | null;
	/** Public error details when the document's run failed, the same object `GET /extraction/runs/{runId}` returns; `null` otherwise. */
	error?: Record<string, NutrientJsonValue> | null;
	/** `false` once `GET /extraction/runs/{runId}` no longer serves the document's run: it was deleted, it expired, or its stored result was removed. The document stays in the batch. */
	resultAvailable?: boolean | null;
};

export type NutrientBatchListResponse = {
	/** Batches, newest first. */
	data?: Array<NutrientBatch> | null;
	pagination?: {
		/** Opaque cursor for the next page; pass it as `cursor`. `null` on the last page. */
		next_cursor?: string | null;
	} | null;
};

/** The operation every document in the batch runs. */
export type NutrientBatchOperation = string;

/** The processor the batch runs, when it was submitted with a processor reference. */
export type NutrientBatchProcessor = {
	/** Public identifier of the processor. */
	id?: string | null;
	/** The processor's name. */
	name?: string | null;
	/** The processor version the documents run with. */
	version?: number | null;
	/** Whether the processor has been deleted since the batch ran. */
	deleted?: boolean | null;
};

/** Lifecycle status of a batch. - `running`: at least one document is still waiting or being processed. - `done`: every document finished. Individual documents can still have failed or been canceled; check `counts` and each document's `status`. - `error`: a document could not be charged… */
export type NutrientBatchStatus = string;

/** Bounding box of an element on the page. `(x, y)` is the top-left corner of the box. Origin is the top-left of the page, with x increasing right and y increasing down. Coordinates are always expressed in render-space pixels. `page.width` and `page.height` describe the same pixel canvas as every… */
export type NutrientBounds = {
	/** X coordinate of the top-left corner (distance from page left edge). */
	x?: number | null;
	/** Y coordinate of the top-left corner (distance from page top edge). */
	y?: number | null;
	/** Width of the bounding box. */
	width?: number | null;
	/** Height of the bounding box. */
	height?: number | null;
};

export type NutrientClassifyPrediction = {
	/** The candidate label. */
	label?: string | null;
	/** Confidence from 0 to 1. With `multiLabel: true` (the default), each label is scored on its own, so scores don't sum to 1 and a document can score high on more than one label. With `multiLabel: false`, the scores are one distribution across the labels and sum to 1 (at most 26 labels). `topK` can… */
	score?: number | null;
};

export type NutrientClassifyResponse = {
	status?: number | null;
	requestId?: string | null;
	output?: {
		classification?: {
			/** The top-ranked predicted label. */
			label?: string | null;
			/** Confidence of the top-ranked label, in `[0, 1]`; see `predictions[].score` for how `multiLabel` changes it. Present when a score is available. */
			score?: number | null;
			/** Ranked candidate predictions (highest score first). */
			predictions?: Array<NutrientClassifyPrediction> | null;
		} | null;
	} | null;
	metrics?: NutrientMetrics | null;
	usage?: NutrientUsage | null;
};

export type NutrientConfiguration = {
	mode?: NutrientMode | null;
	/** The output format produced for this request. `both` indicates a multi-format request (`output.formats`) that produced spatial elements and markdown together. */
	outputFormat?: string | null;
};

/** Legacy credit component. USD billing uses `UsdPriceComponent`. */
export type NutrientCreditPriceComponent = {
	/** Number of billed units (processed pages). */
	units?: number | null;
	/** Cost per unit in credits. */
	unit_cost?: number | null;
	/** Total credit charge for this component (`units * unit_cost`). */
	cost?: number | null;
	/** Credit denomination for this component. */
	currency?: string | null;
};

export type NutrientElement =
	| NutrientParagraphElement
	| NutrientFormulaElement
	| NutrientPictureElement
	| NutrientTableElement
	| NutrientKeyValueRegionElement
	| NutrientHandwritingElement
	| NutrientMachineReadableElement;

export type NutrientElementBase = {
	/** Unique element identifier. */
	id?: string | null;
	bounds?: NutrientBounds | null;
	/** Detection confidence score. */
	confidence?: number | null;
	/** Reading order index within the page. */
	readingOrder?: number | null;
	page?: NutrientPageRef | null;
};

export type NutrientExtractCitation = {
	citation?: NutrientExtractCitationRef | null;
	/** Aggregate bounding box for the value — the union of every entry in `source_bboxes`. For a value grounded to multiple, scattered source blocks (e.g. `match` values `id_match_multiblock` or `fuzzy_match`) this union can span a large region of the page, up to most of it. Prefer `source_bboxes` when… */
	bbox?: NutrientExtractCitationBoundingBox | null;
	/** Grounding label describing how the extracted value was located in the source document: - `id_match` — all cited source blocks resolved to a single block. - `id_match_multiblock` — all cited source blocks resolved, spanning multiple blocks. - `id_match_partial` — some, but not all, of the cited… */
	match?: string | null;
	/** Composite confidence score in `[0, 1]`. This is a relative, uncalibrated signal — higher is more confident, but it is **not** a probability or percentage and should not be presented as one. Only present when the extraction engine provides composite scoring; omitted otherwise — treat its absence… */
	confidence?: number | null;
	confidenceComponents?: NutrientExtractConfidenceComponents | null;
	/** Field-level OCR recognition confidence: the minimum recognition confidence across the value's matched source blocks. Present only when a matched block carries a measured OCR confidence; omitted for born-digital text, `not_found` values, and VLM-only extractions. This is a separate signal from… */
	recognitionScore?: number | null;
	/** 0-based page index. The first page in the document has `pageIndex` 0. */
	pageIndex?: number | null;
	/** 1-based page number. The first page in the document has `pageNumber` 1. */
	pageNumber?: number | null;
	/** Individual source regions the value was grounded to — one entry per matched source block. These are the precise locations to render when highlighting a value's source on the page; the top-level `bbox` is only their aggregate union. Empty when the value could not be grounded (`match` is `not_found`). */
	source_bboxes?: Array<NutrientExtractSourceBoundingBox> | null;
};

/** Bounding box of a citation on the page. `(x, y)` is the top-left corner of the box. Origin is the top-left of the page, with x increasing right and y increasing down. Coordinates are always in **render-space pixels** on the same canvas described by the matching `output.pages` entry. Scale… */
export type NutrientExtractCitationBoundingBox = {
	/** X coordinate of the top-left corner (distance from page left edge). */
	x?: number | null;
	/** Y coordinate of the top-left corner (distance from page top edge). */
	y?: number | null;
	/** Width of the bounding box. */
	width?: number | null;
	/** Height of the bounding box. */
	height?: number | null;
};

/** Per-field confidence signals for the current citation shape. Each field is optional and present only when it was measured for this value. */
export type NutrientExtractCitationConfidence = {
	/** **Primary confidence signal.** Measured NLI groundedness in `[0, 1]`: how well the cited source text supports the extracted value. Present only when grounding was enabled for the run (`options.includeGroundedness`) AND the value was cited — an absent value is an honest "not measured", never a… */
	groundedness?: number | null;
	/** Field-level OCR recognition confidence (formerly `recognitionScore`): the minimum recognition confidence across the value's matched source blocks. Omitted for born-digital text and VLM-only extractions. A separate signal from `groundedness` — it grades OCR legibility, not extraction correctness. */
	ocr?: number | null;
	/** Whether the extracted value conforms to its declared schema type/format. Present only when a typed schema was checked for the field. */
	schemaValid?: boolean | null;
	/** Model token-probability signal for the extracted value. Present only when the model provider returned logprobs. */
	tokenProbability?: number | null;
	/** Margin between the top candidate and the next-best alternative. Present only when the model provider returned logprobs. */
	tokenMargin?: number | null;
	/** Number of tokens the value's confidence was scored over. Present only when the model provider returned logprobs. */
	tokenCount?: number | null;
};

/** Source page reference. Provides the page number and the full page dimensions that define the render-space pixel canvas all citation bounding boxes on this page are relative to. */
export type NutrientExtractCitationPage = {
	/** 1-based page number. */
	page?: number | null;
	/** Page width in render-space pixels. */
	width?: number | null;
	/** Page height in render-space pixels. */
	height?: number | null;
};

/** The current citation shape for a field: where the value was grounded (`status`, `regions`) and how confident the engine is (`confidence`). Preferred over the flat `bbox` / `match` / `recognitionScore` / `source_bboxes` fields. */
export type NutrientExtractCitationRef = {
	/** Grounding outcome for the value: - `cited` — the value was grounded to one or more source regions. - `cited-approx` — the value was matched approximately against the source text (no exact block match). - `uncited` — the value could not be grounded to a source location. */
	status?: string | null;
	/** The precise source regions the value was grounded to — one entry per source span. Empty when `status` is `uncited`. These are what to render for per-region source highlighting. */
	regions?: Array<NutrientExtractCitationRegion> | null;
	confidence?: NutrientExtractCitationConfidence | null;
};

/** A single source region a value was grounded to. */
export type NutrientExtractCitationRegion = {
	/** Bounding box of this individual source region. */
	bbox?: NutrientExtractCitationBoundingBox | null;
	/** 0-based page index. The first page in the document has `pageIndex` 0. */
	pageIndex?: number | null;
	/** 1-based page number. The first page in the document has `pageNumber` 1. */
	pageNumber?: number | null;
};

/** Per-field confidence signals from the extraction engine, present only when confidence output is enabled and the engine version supports it. The numeric score signals below are each optional — an absent signal was not produced for the field. `source` is always present. */
export type NutrientExtractConfidenceComponents = {
	/** Model token-probability signal for the extracted value. */
	probabilityScore?: number | null;
	/** Margin between the top candidate and the next-best alternative. */
	marginScore?: number | null;
	/** Strength of the value's grounding to a source location. */
	groundingScore?: number | null;
	/** How well the value conforms to its declared schema type/format. */
	formatScore?: number | null;
	/** Which model-confidence signals were available when scoring the field. Describes the logprobs side of the score, not every component above, and is always present: - `logprobs+margin` — token probabilities and alternative-token margin were available. - `logprobs-only` — token probabilities were… */
	source?: string | null;
};

/** Per-field citation metadata, mirroring the structure of `output.data`. Empty when citations are disabled. Each **scalar** field maps to an `ExtractCitation`; nested objects and arrays nest in parallel with the data (e.g. `metadata.vendor.address.city`, `metadata.line_items[0].price`), so the… */
export type NutrientExtractMetadata = Record<
	string,
	| NutrientExtractCitation
	| Record<string, NutrientJsonValue>
	| Array<NutrientJsonValue>
>;

export type NutrientExtractOutput = {
	/** Extracted values, shaped by the requested schema. The schema's structure is enforced, so an optional field the document does not contain is returned as `null` rather than left out. Values are not guaranteed to meet every constraint, such as `pattern`, `enum`, `minimum` or `maximum`. See… */
	data?: Record<string, NutrientJsonValue> | null;
	metadata?: NutrientExtractMetadata | null;
	/** Nonempty page metadata returned by the extraction backend. Every page entry includes positive render-space pixel dimensions used by citation coordinates. */
	pages?: Array<NutrientExtractCitationPage> | null;
	routing?: NutrientAutoRouting | null;
	usage?: NutrientAutoUsage | null;
};

export type NutrientExtractResponse = {
	/** HTTP status code. */
	status?: number | null;
	/** Unique request identifier for debugging and support. */
	requestId?: string | null;
	/** Public identifier of the stored processing run. Present only when `storeRun` is `true` and the run was stored. */
	runId?: string | null;
	output?: NutrientExtractOutput | null;
	metrics?: NutrientMetrics | null;
	usage?: NutrientExtractUsage | null;
};

/** A single source region a value was grounded to. Unlike the citation's top-level `bbox` (which unions all sources), each entry here is one concrete location on the page and is what should be rendered for per-region highlighting. */
export type NutrientExtractSourceBoundingBox = {
	/** Bounding box of this individual source region. */
	bbox?: NutrientExtractCitationBoundingBox | null;
	/** ID of the parsed source block this region corresponds to. */
	block_id?: string | null;
	/** 0-based page index. The first page in the document has `pageIndex` 0. */
	pageIndex?: number | null;
	/** 1-based page number. The first page in the document has `pageNumber` 1. */
	pageNumber?: number | null;
};

/** Request cost and remaining balance. `price_composition` breaks the per-page total into parse and extract components. An `auto` run bills the parse portion per routed engine tier instead of as one parse component. An `auto` run whose engine reported no routing keeps the single `parse` component,… */
export type NutrientExtractUsage = {
	global?: NutrientGlobalUsage | null;
	/** Legacy billing only. Use `usage.global` for USD cost and balance. */
	data_extraction_credits?: {
		/** Legacy credits. Use `usage.global.cost` for total USD cost. */
		cost?: number | null;
		/** Legacy credits. Use `usage.global.balance` for the USD balance. */
		remainingCredits?: number | null;
	} | null;
	price_composition?: NutrientPriceComposition | null;
};

export type NutrientExtractionKeyValuePair = {
	/** Unique identifier for the pair. */
	id?: string | null;
	/** The key/question entity. Null when only a value was detected. */
	key?: NutrientKeyValueEntity | null;
	/** The value/answer entity. Null when only a key was detected. */
	value?: NutrientKeyValueEntity | null;
	/** Confidence for the key-value relationship. */
	relationshipConfidence?: number | null;
};

export type NutrientExtractionQueryAggregateResult = {
	op?: string | null;
	path?: string | null;
	/** An integer for `count`. For the other operations, the exact decimal as a string, or `null` when no run contributed. `avg` is rounded half-even to 6 digits after the point. */
	value?: (string | number) | null;
	/** How many runs contributed a value. */
	valueCount?: number | null;
	/** How many matching runs were skipped because the value was missing or not a number. */
	skippedCount?: number | null;
	/** The single currency code of the contributing runs, when `currencyPath` was set. */
	currency?: string | null;
	/** For `avg`, the exact sum and count it divides. */
	exact?: {
		sum?: string | null;
		count?: number | null;
	} | null;
	/** For `avg`, how `value` was rounded. */
	rounding?: {
		scale?: number | null;
		mode?: string | null;
	} | null;
};

/** A field the runs' extraction schemas name, for building a query. */
export type NutrientExtractionQueryField = {
	path?: string | null;
	types?: Array<string> | null;
};

export type NutrientExtractionQueryMatch = {
	runId?: string | null;
	fileName?: string | null;
	/** The stored result the query read. */
	revision?: string | null;
	createdAt?: string | null;
	/** The run's `output.data`, with every number as it was stored. */
	data?: Record<string, NutrientJsonValue> | null;
};

/** How many runs of a batch could not be read, by reason. Zero for a `runIds` query. */
export type NutrientExtractionQueryOmissions = {
	failed?: number | null;
	canceled?: number | null;
	expired?: number | null;
	deleted?: number | null;
	storageDeleted?: number | null;
	missingResult?: number | null;
};

export type NutrientExtractionQueryResponse = {
	/** Every run of the batch, or every distinct run in `runIds`. */
	totalCount?: number | null;
	/** The runs whose stored results were read. */
	eligibleCount?: number | null;
	/** The runs that passed every filter. */
	matchedCount?: number | null;
	omissions?: NutrientExtractionQueryOmissions | null;
	/** A SHA-256 hash of the run and result revision pairs the query read. */
	revisionReceipt?: string | null;
	fields?: Array<NutrientExtractionQueryField> | null;
	matches?: Array<NutrientExtractionQueryMatch> | null;
	/** One entry per requested aggregate, keyed by its `name`. */
	aggregates?: Record<string, NutrientExtractionQueryAggregateResult> | null;
};

export type NutrientExtractionTableCell = {
	/** Unique cell identifier. */
	id?: string | null;
	bounds?: NutrientBounds | null;
	/** Detection confidence score. */
	confidence?: number | null;
	/** 0-indexed row. */
	row?: number | null;
	/** 0-indexed column. */
	column?: number | null;
	/** Number of rows this cell spans. */
	rowSpan?: number | null;
	/** Number of columns this cell spans. */
	colSpan?: number | null;
	/** Extracted text content. */
	text?: string | null;
	/** Word-level OCR data. Present when `includeWords` is `true`. */
	words?: Array<NutrientExtractionWord> | null;
};

/** Word-level OCR result. */
export type NutrientExtractionWord = {
	/** The word text. */
	text?: string | null;
	bounds?: NutrientBounds | null;
	/** OCR confidence score. */
	confidence?: number | null;
};

export type NutrientFormulaElement = NutrientElementBase & {
	type?: string | null;
	/** LaTeX representation of the formula. */
	latex?: string | null;
};

/** Cost and remaining balance as decimal strings in the stated currency. Amounts have at least two decimal places, retaining meaningful precision up to six and trimming unnecessary trailing zeros beyond two. */
export type NutrientGlobalUsage = {
	/** Settled request cost in the stated currency, preserving up to six decimal places. */
	cost?: string | null;
	currency?: string | null;
	/** Remaining included allowance plus purchased wallet funds as an exact decimal string with up to six decimal places; omitted on stored runs. */
	balance?: string | null;
};

export type NutrientHandwritingElement = NutrientElementBase & {
	type?: string | null;
	/** Extracted handwritten text content. */
	text?: string | null;
	/** Word-level OCR data. Present when `includeWords` is `true`. */
	words?: Array<NutrientExtractionWord> | null;
};

/** ISO 8601 timestamp or `null`. */
export type NutrientIsoDateTimeNullable = string | null;

export type NutrientKeyValueEntity = {
	/** Unique entity identifier. */
	id?: string | null;
	bounds?: NutrientBounds | null;
	/** Detection confidence score. */
	confidence?: number | null;
	/** Entity type. */
	entityType?: string | null;
	/** Extracted value. */
	value?: NutrientJsonValue | null;
};

export type NutrientKeyValueRegionElement = NutrientElementBase & {
	type?: string | null;
	/** Detected key-value pairs. */
	pairs?: Array<NutrientExtractionKeyValuePair> | null;
};

/** Languages detected in the document, present only when OCR language detection ran — i.e. `options.language` was omitted or set to `"auto"`. Absent when an explicit language (or list of languages) was supplied, which bypasses detection. Detection is per page: each page reports its own languages… */
export type NutrientLanguageDetection = {
	/** Per-page language detections, in page order. */
	pages?: Array<NutrientLanguageDetectionPage> | null;
};

export type NutrientLanguageDetectionPage = {
	/** 1-based page number. */
	pageNumber?: number | null;
	/** Languages detected on this page as ISO 639-2 three-letter codes. May contain more than one entry for a multi-script page. */
	languages?: Array<string> | null;
	/** Text direction on this page (`"lrtb"` or `"rltb"`). */
	textDirection?: string | null;
};

/** Decoded machine-readable content: a barcode, or the machine readable zone (MRZ) of a passport, identity card or visa. `format` tells them apart. */
export type NutrientMachineReadableElement = NutrientElementBase & {
	type?: string | null;
	/** The decoded payload. For a machine readable zone, its lines as printed, top to bottom, joined with a line feed. */
	value?: string | null;
	/** A barcode symbology, or a machine readable zone format that starts with `Mrz` (`MrzTd1`, `MrzTd2`, `MrzTd3`, `MrzMrva`, `MrzMrvb`). New formats are added over time, so treat this as an open set of strings rather than a fixed list. */
	format?: string | null;
	/** For a machine readable zone, whether every check digit of its format is right for the value as read. It says the zone agrees with itself, not that the document is genuine. Absent for barcodes. */
	checkDigitsValid?: boolean | null;
};

export type NutrientMetrics = {
	/** Total processing time in milliseconds. */
	processingTimeMs?: number | null;
	/** Number of pages processed. */
	pagesProcessed?: number | null;
};

/** Processing pipeline. - `text` — Plain text extraction powered by Document Engine. Only supports `markdown` output format. - `structure` — OCR-backed structured extraction with spatial element output. - `understand` — Deeper document analysis with structured extraction and semantic enrichment. -… */
export type NutrientMode = string;

/** Source page reference. Provides the page index and the full page dimensions, which define the coordinate space that all element bounds on this page are relative to. */
export type NutrientPageRef = {
	/** 0-based page index. */
	pageIndex?: number | null;
	/** 1-based page number. */
	pageNumber?: number | null;
	/** Page width in render-space pixels. */
	width?: number | null;
	/** Page height in render-space pixels. */
	height?: number | null;
};

export type NutrientParagraphElement = NutrientElementBase & {
	type?: string | null;
	/** Semantic role of the paragraph. Null when the role is undetermined. */
	role?: string | null;
	/** Extracted text content. */
	text?: string | null;
	/** Word-level OCR data. Present when `includeWords` is `true`. */
	words?: Array<NutrientExtractionWord> | null;
};

/** Extracted content. A single-format request (`output.format`) returns either `elements` (spatial) or `markdown`. A multi-format request (`output.formats`) returns every requested output — e.g. both `elements` and `markdown`. */
export type NutrientParseOutput = {
	/** Flat list of document elements across all pages, ordered by reading order. Present when spatial output was requested (`format: spatial` or `formats` including `spatial`). */
	elements?: Array<NutrientElement> | null;
	/** Whole-document markdown content. Present when markdown output was requested (`format: markdown` or `formats` including `markdown`). */
	markdown?: string | null;
	languageDetection?: NutrientLanguageDetection | null;
	routing?: NutrientAutoRouting | null;
	usage?: NutrientAutoUsage | null;
};

export type NutrientParseResponse = {
	/** HTTP status code. */
	status?: number | null;
	/** Unique request identifier for debugging and support. */
	requestId?: string | null;
	/** Public identifier of the stored processing run. Present only when `storeRun` is `true` and the run was stored. */
	runId?: string | null;
	output?: NutrientParseOutput | null;
	metrics?: NutrientMetrics | null;
	usage?: NutrientUsage | null;
	configuration?: NutrientConfiguration | null;
};

export type NutrientPictureElement = NutrientElementBase & {
	type?: string | null;
	/** Image classification category (chart, photo, diagram, etc.). */
	classification?: string | null;
	/** Confidence score for the classification. */
	classificationConfidence?: number | null;
	/** AI-generated alternative text description. */
	altDescription?: string | null;
	/** IDs of associated caption paragraph elements. */
	captionIds?: Array<string> | null;
	/** IDs of associated footnote paragraph elements. */
	footnoteIds?: Array<string> | null;
};

export type NutrientPriceComponent =
	| NutrientCreditPriceComponent
	| NutrientUsdPriceComponent;

/** Per-component breakdown. USD amounts are decimal strings; legacy credit amounts are numbers. Fixed parse modes compose as a `parse` and an `extract` component. An `auto` run has no single parse rate: its parse portion appears as one component per engine tier the routing used (`structure`,… */
export type NutrientPriceComposition = {
	parse?: NutrientPriceComponent | null;
	/** `auto` mode only: the pages routed to the structure tier, replacing the single `parse` component. */
	structure?: NutrientPriceComponent | null;
	/** `auto` mode only: the pages billed at the understand rate — the routed understand pages plus any the routing did not cover. */
	understand?: NutrientPriceComponent | null;
	/** `auto` mode only: the pages routed to the agentic tier, replacing the single `parse` component. */
	agentic?: NutrientPriceComponent | null;
	extract?: NutrientPriceComponent | null;
};

export type NutrientProcessingRunAsset = {
	/** Whether this is an input asset or an output asset. */
	direction?: string | null;
	/** Public asset key used in `/extraction/runs/{runId}/assets/{assetKey}`. */
	key?: string | null;
	contentType?: string | null;
	byteSize?: number | null;
	/** Relative URL for downloading the asset. */
	downloadUrl?: string | null;
};

export type NutrientProcessingRunDetail = NutrientProcessingRunListItem & {
	/** Public input and output assets available for download. */
	assets?: Array<NutrientProcessingRunAsset> | null;
	/** Public processing error details for failed runs: `status`, the `requestId`, and `details.source`. The internal failure code and message are not returned. For a run submitted asynchronously, `status` and `details.source` tell the outcomes apart. `402` with source `billing` means the run finished… */
	error?: Record<string, NutrientJsonValue> | null;
	progress?: NutrientProcessingRunProgress | null;
};

export type NutrientProcessingRunEvaluationReference = {
	/** Public identifier of the evaluation set. */
	setId?: string | null;
	/** Public identifier of the evaluation run. */
	runId?: string | null;
	/** Public identifier of the evaluation item; null once the item was deleted. */
	itemId?: string | null;
};

export type NutrientProcessingRunListItem = {
	/** Public run identifier. */
	id?: string | null;
	operation?: NutrientProcessingRunOperation | null;
	status?: NutrientProcessingRunStatus | null;
	/** Human-readable run label. */
	label?: string | null;
	/** Original input file name when known. */
	fileName?: string | null;
	createdAt?: NutrientIsoDateTimeNullable | null;
	expiresAt?: NutrientIsoDateTimeNullable | null;
	/** Stored request instructions. */
	instructions?: Record<string, NutrientJsonValue> | null;
	/** Public run metadata such as file name and metrics. */
	metadata?: Record<string, NutrientJsonValue> | null;
	/** Public processing metrics stored with the run. */
	metrics?: Record<string, NutrientJsonValue> | null;
	/** Charged cost for a completed run, without a current balance or component breakdown. Empty for uncharged runs and run list items. */
	usage?: Record<string, NutrientJsonValue> | null;
	/** Whether the run has an active public share link. */
	shared?: boolean | null;
	/** The run's active public share link; null when the run is not shared. */
	shareUrl?: string | null;
	surface?: NutrientProcessingRunSurface | null;
	/** For a run produced by executing an evaluation set, the set, evaluation run, and item it belongs to; absent or null for every other run. */
	evaluation?: NutrientProcessingRunEvaluationReference | null;
};

export type NutrientProcessingRunListResponse = {
	data?: Array<NutrientProcessingRunListItem> | null;
	pagination?: NutrientProcessingRunPagination | null;
};

export type NutrientProcessingRunOperation = string;

export type NutrientProcessingRunPagination = {
	/** Cursor for the next page, if one exists. */
	next_cursor?: string | null;
	/** Cursor for the previous page, if one exists. */
	prev_cursor?: string | null;
	/** Number of runs available after the current page. */
	next_run_count?: number | null;
	/** Number of runs available before the current page. */
	prev_run_count?: number | null;
	/** Total number of runs in the active filtered result set. */
	total_run_count?: number | null;
};

/** Where a `running` run is, as its worker last reported it. Present only while the run is `running`; absent on queued and settled runs. A run whose engine reports no progress has no `processing` frame: it goes from `preparing` to `storing` when the pipeline returns a result, and stays `preparing`… */
export type NutrientProcessingRunProgress = {
	/** Where the run is. Known values: `preparing` from the worker's claim until the engine reports its first snapshot, `processing` while the engine works on pages, `storing` once the result is being written and charged. Deliberately not an enum: phases will be added (for example, finer steps before… */
	phase?: string | null;
	/** Optional work stage, independent of the worker's lifecycle `phase`. Omitted until an engine snapshot supplies the field. Forwarded engine values are limited to `reading`, `extracting`, `classifying`, `splitting`, `checking`, and `finalizing`; all other values are projected to null. Hosted adds… */
	stage?: string | null;
	/** The engine's estimated percentage, or null when no estimate is supplied. Preserved independently of `stage`, including terminal engine snapshots. Engine success can report 100 while Hosted is still preparing the result. Only the run's status establishes overall completion. */
	percent?: number | null;
	/** Pages the run will process, once the engine has opened the document. */
	pagesTotal?: number | null;
	/** Pages the engine has begun processing. Zero outside the `processing` phase. */
	pagesStarted?: number | null;
	/** Pages the engine has finished. Zero outside the `processing` phase. */
	pagesCompleted?: number | null;
	/** When the worker reported this frame. */
	updatedAt?: string | null;
};

export type NutrientProcessingRunShare = {
	/** Public share identifier. */
	id?: string | null;
	/** Public URL for the shared run. */
	url?: string | null;
	expiresAt?: NutrientIsoDateTimeNullable | null;
	revokedAt?: NutrientIsoDateTimeNullable | null;
	/** Whether the share can currently be used. */
	active?: boolean | null;
	creator?: NutrientProcessingRunShareCreator | null;
	createdAt?: NutrientIsoDateTimeNullable | null;
};

export type NutrientProcessingRunShareCreator = {
	type?: string | null;
	/** Identifier of the account or API token that created the share. */
	id?: string | null;
	/** Display label for the creator. */
	label?: string | null;
};

export type NutrientProcessingRunShareListResponse = {
	data?: Array<NutrientProcessingRunShare> | null;
};

/** Lifecycle status of a run. - `idle`: created but not started. - `queued`: accepted and stored, waiting for a worker to execute it. - `running`: being executed. - `done`: finished with a result. - `error`: finished with an error. - `canceled`: canceled before it finished; any result was discarded. */
export type NutrientProcessingRunStatus = string;

export type NutrientProcessingRunSurface = string;

/** Frozen processing configuration for a version. Its shape matches the inline `instructions` of the processor's kind — see `ParseConfig` for `parse` processors, `ExtractInstructions` for `extract` processors, `ClassifyInstructions` for `classify` processors, and `SplitInstructions` for `split`… */
export type NutrientProcessorConfig = Record<string, NutrientJsonValue>;

export type NutrientProcessorDetail = {
	/** Processor id (the `proc_…` shown in the studio's processor list). */
	id?: string | null;
	name?: string | null;
	kind?: NutrientProcessorKind | null;
	/** Highest published version number, or `null` when none is published. */
	latestPublishedVersion?: number | null;
	/** All versions of the processor, oldest first. */
	versions?: Array<NutrientProcessorVersionSummary> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Which operation a processor configures. A processor is bound to one kind and can only be referenced by the matching endpoint (`parse` by `POST /extraction/parse`, `extract` by `POST /extraction/extract`, `classify` by `POST /extraction/classify`, `split` by `POST /extraction/split`). */
export type NutrientProcessorKind = string;

export type NutrientProcessorListResponse = {
	data?: Array<NutrientProcessorSummary> | null;
};

export type NutrientProcessorSummary = {
	/** Processor id (the `proc_…` shown in the studio's processor list). */
	id?: string | null;
	name?: string | null;
	kind?: NutrientProcessorKind | null;
	/** Highest published version number, or `null` when none is published. */
	latestPublishedVersion?: number | null;
	/** Highest version number of any state (draft or published). Greater than `latestPublishedVersion` when the processor has saved-but-unpublished draft changes. */
	latestVersion?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type NutrientProcessorVersionDetail = {
	version?: number | null;
	published?: boolean | null;
	/** Optimistic-concurrency counter, bumped each time the draft is rewritten in place. Echo it back as `draftLockVersion` when saving a draft. */
	lockVersion?: number | null;
	publishedAt?: string | null;
	config?: NutrientProcessorConfig | null;
	/** Optional note describing what changed in this version; `""` when none. */
	description?: string | null;
	createdAt?: string | null;
};

export type NutrientProcessorVersionSummary = {
	version?: number | null;
	published?: boolean | null;
	/** Optimistic-concurrency counter, bumped each time the draft is rewritten in place. Echo it back as `draftLockVersion` when saving a draft. */
	lockVersion?: number | null;
	/** When the version was published, or `null` if it is still a draft. */
	publishedAt?: string | null;
	/** Optional note describing what changed in this version; `""` when none. */
	description?: string | null;
	createdAt?: string | null;
};

export type NutrientSplitResponse = {
	status?: number | null;
	requestId?: string | null;
	/** Public identifier of the stored processing run. Present for `zip`/`both` output or when a processor-backed request sets `storeRun` to `true`. */
	runId?: string | null;
	output?: {
		/** Detected sub-documents in reading order. Present for `json`/`both` output modes. */
		segments?: Array<NutrientSplitSegment> | null;
		/** Calibrated boundary confidence for every page in order (index 0 = page 1). Present only when `includePageConfidences` was set. */
		pageConfidences?: Array<number> | null;
		/** Relative URL of the produced ZIP (one PDF per segment). Present for `zip`/`both` output modes. The archive is served off the stored run and expires when the run is deleted. */
		downloadUrl?: string | null;
	} | null;
	metrics?: NutrientMetrics | null;
	usage?: NutrientUsage | null;
};

/** A detected sub-document as a 1-based inclusive page range. */
export type NutrientSplitSegment = {
	/** 1-based inclusive first page of the segment. */
	startPage?: number | null;
	/** 1-based inclusive last page of the segment. */
	endPage?: number | null;
	/** Number of pages in the segment. */
	pageCount?: number | null;
	/** Calibrated confidence that a new sub-document starts at `startPage`. The first segment (page 1) is a forced boundary and reports `1`. */
	boundaryConfidence?: number | null;
};

export type NutrientTableElement = NutrientElementBase & {
	type?: string | null;
	/** Number of rows in the table. */
	rowCount?: number | null;
	/** Number of columns in the table. */
	columnCount?: number | null;
	/** Cell-level data. */
	cells?: Array<NutrientExtractionTableCell> | null;
	/** IDs of associated caption paragraph elements. */
	captionIds?: Array<string> | null;
	/** IDs of associated footnote paragraph elements. */
	footnoteIds?: Array<string> | null;
};

/** The status of an asynchronous translation. */
export type NutrientTranslationRun = {
	/** The run ID. */
	id?: string | null;
	/** `queued` and `running` change. `done` and `error` are final. */
	status?: string | null;
	createdAt?: string | null;
	/** When the run stops being readable. It moves to 24 hours after the run ends. */
	expiresAt?: string | null;
	/** The path of this status, `/processor/translate/runs/{runId}`. */
	statusUrl?: string | null;
	/** The path of the translated PDF. Present only when `status` is `done`. */
	resultUrl?: string | null;
	/** The number of text blocks kept in the source language. Present only when `status` is `done`; `0` for a complete translation. */
	untranslatedBlocks?: number | null;
	/** Present only when `status` is `error`. A failed run isn't charged. */
	error?: {
		/** The HTTP status the synchronous request would have returned. */
		status?: number | null;
		details?: string | null;
	} | null;
};

/** Request cost and remaining balance in the account's billing currency. */
export type NutrientUsage = {
	global?: NutrientGlobalUsage | null;
	/** Legacy billing only. Use `usage.global` for USD cost and balance. */
	data_extraction_credits?: {
		/** Legacy credits. Use `usage.global.cost` for total USD cost. */
		cost?: number | null;
		/** Legacy credits. Use `usage.global.balance` for the USD balance. */
		remainingCredits?: number | null;
	} | null;
};

/** A billed USD component. Monetary strings have at least two decimal places, retaining meaningful precision up to six and trimming trailing zeros beyond two. */
export type NutrientUsdPriceComponent = {
	/** Number of billed units (processed pages). */
	units?: number | null;
	/** Cost per unit in USD, including sub-cent prices. Zero for waived usage. */
	unit_cost?: string | null;
	/** Total charge for this component in USD. */
	cost?: string | null;
	currency?: string | null;
};

/** PDF/UA-1 validation report. PDF/UA-1 is the only supported profile. */
export type NutrientValidatePDFUAResult = {
	/** Whether the PDF conforms to PDF/UA-1. */
	isValid?: boolean | null;
	/** `pdfua-1` if the PDF conforms to PDF/UA-1; otherwise `none`. */
	conformance?: string | null;
	validationReport?: {
		/** PDF/UA profile against which the PDF was validated. */
		profile?: {
			conformance?: string | null;
			/** PDF/UA specification part; always `1` for the supported profile. */
			part?: number | null;
		} | null;
		result?: {
			/** Whether the PDF complies with the validation profile. */
			isCompliant?: boolean | null;
			/** Summary of the validation result. */
			statement?: string | null;
		} | null;
		/** Total number of validation failures across all failed checks. */
		failureCount?: number | null;
		/** Validation checks that failed. Empty when the PDF conforms to PDF/UA-1. */
		failedChecks?: Array<{
			/** Identifier of the failed validation check. */
			id?: string | null;
			/** Number of occurrences of this validation failure. */
			occurrenceCount?: number | null;
			/** Locations and descriptions of this validation failure. */
			occurrences?: Array<{
				/** Document context in which the validation failure occurred. */
				context?: string | null;
				/** PDF object associated with the validation failure. */
				objectReference?: string | null;
				/** Description of the validation failure. */
				statement?: string | null;
			}> | null;
		}> | null;
	} | null;
};

type NutrientProcessorSource =
	| { url: NutrientUrlInput; file?: never }
	| { file: FileInput; url?: never };

export type NutrientOperationInputs = {
	'accessibility.autotag': {
		/** The PDF file to auto-tag for accessibility. */
		file: FileInput;
		data?: {
			/** The target PDF/UA conformance level. Defaults to `pdfua-1`. */
			conformance?: 'pdfua-1';
		};
	};
	'accessibility.validate': {
		/** The PDF document password. The value can be either a plain-text password or a base64 encoded password in a form `base64:<encoded-password>`. Use the Base64 encoding if your password contains characters that are not allowed in HTTP header or would be otherwise mangled (e.g. trailing or leading… */
		pdfPassword?: string;
		/** PDF file to validate for PDF/UA-1 compliance. */
		file?: FileInput;
		/** URL of the PDF file to validate for PDF/UA-1 compliance. */
		url?: string;
	};
	'account.getRequestUsage': {
		product:
			| 'processor'
			| 'viewer'
			| 'accessibility'
			| 'data_extraction'
			| 'nutrient_cli'
			| 'ai_gateway';
		request_id: string;
	};
	'account.getUsage': {
		/** Product slug matching `Hosted.Tenants.Model.Tenant.product/1`. */
		product:
			| 'processor'
			| 'viewer'
			| 'signing_workflow'
			| 'accessibility'
			| 'data_extraction'
			| 'ai_gateway';
	};
	'batches.cancel': {
		/** Public identifier of the batch. */
		batchId: string;
	};
	'batches.get': {
		/** Public identifier of the batch. */
		batchId: string;
	};
	'batches.list': {
		/** Maximum number of batches to return. Values above 100 are capped at 100. */
		page_size?: number;
		/** Opaque cursor from `pagination.next_cursor` of a previous response. */
		cursor?: string;
	};
	'batches.query': {
		/** Public identifier of the batch. */
		batchId: string;
		filters?: Array<NutrientExtractionQueryFilterInput>;
		aggregates?: Array<NutrientExtractionQueryAggregateInput>;
	};
	'batches.start': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** Deduplicates a retried batch submit. The key is scoped to your workspace, not to an operation, and is shared with batches created in the Studio. A retry with the same key and the same request (settings, files in the same order, engine version and processor reference) replays the original `202`,… */
		idempotencyKey?: string;
		operation: NutrientBatchOperationInput;
		/** Optional. The settings every document runs with, as a JSON string; omitted, the operation's defaults apply. Either the inline settings the operation's `/async` route takes (for example `{"schema": {...}}` for `extract` or `{"labels": [...]}` for `classify`), or a reference to a stored processor:… */
		instructions?: Record<string, NutrientJsonValue>;
		/** The documents to process: repeat the `files[]` field once per document, one to ten in total. Indexed names such as `files[0]` are not accepted. Each document can be as large as a single run allows for your plan. */
		'files[]': Array<FileInput>;
	};
	'builds.analyze': {
		/** Parts of the document to be built. Multiple types of parts are supported: * `FilePart` that represents a binary input file that can be either a remote file handle with a url field. * `HTMLPart` that represents an HTML input file along with it's assets. *… */
		parts: Array<NutrientPartInput>;
		/** Actions to be performed on the document after it is built. */
		actions?: Array<NutrientBuildActionInput>;
		output?: NutrientBuildOutputInput;
	};
	'builds.download': {
		/** Enable for a Build job submitted with output.type set to html. */
		expectHtml?: boolean;
		/** The async job ID. */
		jobId: string;
		/** The signed access token returned when the async job was admitted. Values are prefixed with `jat_`. */
		jobToken: string;
	};
	'builds.get': {
		/** The async job ID. */
		jobId: string;
		/** The signed access token returned when the async job was admitted. Values are prefixed with `jat_`. */
		jobToken: string;
	};
	'builds.start': {
		/** Optional idempotency key for async Build API admission. Reusing the same key with the same request payload and relevant headers returns the original async job. Reusing the same key with different work returns `409 Conflict`. The key must be non-empty, supplied at most once, and no longer than… */
		idempotencyKey?: string;
		/** Parts of the document to be built. Multiple types of parts are supported: * `FilePart` that represents a binary input file that can be either a remote file handle with a url field. * `HTMLPart` that represents an HTML input file along with it's assets. *… */
		parts: Array<NutrientPartInput>;
		/** Actions to be performed on the document after it is built. */
		actions?: Array<NutrientBuildActionInput>;
		output?: NutrientBuildOutputInput;
	};
	'extraction.classify': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** The document to classify. */
		file?: FileInput;
		instructions: NutrientClassifyInstructionsInput & {
			/** URL of a remote document to classify. Use this instead of the `file` field. */
			url?: string;
		};
	};
	'extraction.extract': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** The document to extract data from. */
		file?: FileInput;
		/** JSON-serialized extraction instructions with an inline `schema` or a stored `processor` reference. May carry a `url` instead of the `file` part. */
		instructions: NutrientExtractInstructionsInput & {
			/** URL of a remote document to extract from. Use this instead of the `file` field to process a document hosted at a public URL. */
			url?: string;
		};
	};
	'extraction.parse': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** The document to parse. */
		file?: FileInput;
		/** JSON-serialized processing instructions. Omit to use all defaults (`mode: "understand"` with spatial element output). */
		instructions?: NutrientParseConfigInput & {
			/** URL of a remote document to parse. Use this instead of the `file` field to process a document hosted at a public URL. */
			url?: string;
		};
	};
	'extraction.split': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** The merged document to split. */
		file?: FileInput;
		instructions?: NutrientSplitInstructionsInput & {
			/** URL of a remote document to split. Use this instead of the `file` field. */
			url?: string;
		};
	};
	'extraction.startClassify': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** Deduplicates a retried submit. The key is scoped to the tenant and the operation. A retry with the same key and the same request (instructions, input bytes, engine version, and processor reference) replays the original `202`, with `Idempotency-Replayed: true`, and creates nothing. The same key… */
		idempotencyKey?: string;
		/** The document to classify. */
		file?: FileInput;
		instructions: NutrientClassifyInstructionsInput & {
			/** URL of a remote document to classify. Use this instead of the `file` field. */
			url?: string;
		};
	};
	'extraction.startExtract': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** Deduplicates a retried submit. The key is scoped to the tenant and the operation. A retry with the same key and the same request (instructions, input bytes, engine version, and processor reference) replays the original `202`, with `Idempotency-Replayed: true`, and creates nothing. The same key… */
		idempotencyKey?: string;
		/** The document to extract data from. */
		file?: FileInput;
		/** JSON-serialized extraction instructions with an inline `schema` or a stored `processor` reference. May carry a `url` instead of the `file` part. */
		instructions: NutrientExtractInstructionsInput & {
			/** URL of a remote document to extract from. Use this instead of the `file` field to process a document hosted at a public URL. */
			url?: string;
		};
	};
	'extraction.startParse': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** Deduplicates a retried submit. The key is scoped to the tenant and the operation. A retry with the same key and the same request (instructions, input bytes, engine version, and processor reference) replays the original `202`, with `Idempotency-Replayed: true`, and creates nothing. The same key… */
		idempotencyKey?: string;
		/** The document to parse. */
		file?: FileInput;
		/** JSON-serialized processing instructions. Omit to use all defaults (`mode: "understand"` with spatial element output). */
		instructions?: NutrientParseConfigInput & {
			/** URL of a remote document to parse. Use this instead of the `file` field to process a document hosted at a public URL. */
			url?: string;
		};
	};
	'extraction.startSplit': {
		/** Optional processing engine version override for this request. If omitted, the request uses `stable`. See the [Engine versioning](#description/engine-versioning) section for the list of supported versions. */
		engineVersion?: 'stable' | 'nightly';
		/** Deduplicates a retried submit. The key is scoped to the tenant and the operation. A retry with the same key and the same request (instructions, input bytes, engine version, and processor reference) replays the original `202`, with `Idempotency-Replayed: true`, and creates nothing. The same key… */
		idempotencyKey?: string;
		/** The merged document to split. */
		file?: FileInput;
		instructions?: NutrientSplitInstructionsInput & {
			/** URL of a remote document to split. Use this instead of the `file` field. */
			url?: string;
		};
	};
	'processor.convertToPdf': NutrientProcessorSource & {
		password?: NutrientPasswordInput;
		layout?: NutrientLayoutInput;
		pages?: NutrientPageRangeInput;
		content_type?: NutrientContentTypeInput;
		markup_mode?: NutrientMarkupModeInput;
		email_language?: NutrientEmailLanguageInput;
		email_timezone?: NutrientEmailTimezoneInput;
	};
	'processor.htmlToPdf': (
		| { url: NutrientUrlInput; file?: never; assetFiles?: never }
		| { file: FileInput; url?: never; assetFiles?: Record<string, FileInput> }
	) & {
		assets?: NutrientAssetsInput;
		layout?: NutrientPageLayoutInput;
	};
	'processor.markdownToPdf': {
		/** The Markdown content to convert. Maximum size: 5 MB. */
		markdown: string;
		template?: NutrientBuiltInTemplateInput;
		/** Custom CSS appended after the template stylesheet. Use this to override or extend the template styling. When no template is specified, the CSS is appended after the default stylesheet. */
		css?: string;
		layout?: NutrientPageLayoutInput;
		markdown_options?: NutrientMarkdownOptionsInput;
	};
	'processor.ocr': NutrientProcessorSource & {
		/** OCR dictionary to be used for text extraction. Defaults to `english` if not specified. You can specify either a single language or an array of languages for multilingual documents. */
		language?: NutrientOcrLanguageInput | Array<NutrientOcrLanguageInput>;
	};
	'processor.populateTemplate': {
		/** The DOCX, XLSX, or PPTX template to process. */
		document: FileInput;
		model: NutrientOfficeTemplateModelInput | Record<string, NutrientJsonValue>;
	};
	'processor.redact': NutrientProcessorSource & {
		/** The redaction strategy to use. See the Build API's CreateRedactionsAction for details. */
		strategy: 'text' | 'regex' | 'preset' | 'word_based';
		/** Options for the redaction strategy. Schema depends on the strategy chosen. */
		strategyOptions:
			| NutrientCreateRedactionsStrategyOptionsTextInput
			| NutrientCreateRedactionsStrategyOptionsRegexInput
			| NutrientCreateRedactionsStrategyOptionsPresetInput
			| NutrientCreateRedactionsStrategyOptionsWordBasedInput;
		/** `apply` creates the redactions and permanently removes the matched content. `stage` only creates redaction annotations, to review and apply later. Any other value is rejected. */
		redactionState?: 'stage' | 'apply';
		content?: NutrientCreateRedactionsContentInput;
		password?: NutrientPasswordInput;
	};
	'processor.redactSensitive': {
		/** Parameters required for the redaction. */
		data: NutrientRedactDataInput;
		/** The PDF to redact. Its part name must match `documents[0].file` in `data`. */
		file: FileInput;
	};
	'processor.sign': {
		/** The PDF document password. The value can be either a plain-text password or a base64 encoded password in a form `base64:<encoded-password>`. Use the Base64 encoding if your password contains characters that are not allowed in HTTP header or would be otherwise mangled (e.g. trailing or leading… */
		pdfPassword?: string;
		/** The binary content of a PDF file to be signed. */
		file: FileInput;
		/** Signing parameters, as a JSON object. The part is required, but its fields are optional: send `{}` to use the defaults: - `flatten`: `false` - An invisible signature will be created */
		data: NutrientCreateDigitalSignatureInput;
		/** The watermark drawn behind the signature appearance. Optional. PNG, JPEG or PDF; the type is detected from the file. */
		image?: FileInput;
		/** Image of the signature itself, such as a handwritten signature. Drawn in `signatureAndDescription` mode. Optional. PNG, JPEG or PDF; the type is detected from the file. */
		graphicImage?: FileInput;
	};
	'processor.watermark': (
		| { url: NutrientUrlInput; file?: never; watermarkFile?: never }
		| { file: FileInput; url?: never; watermarkFile?: FileInput }
	) & {
		text?: NutrientTextInput;
		fontFamily?: NutrientFontFamilyInput;
		fontSize?: NutrientFontSizeInput;
		fontColor?: NutrientFontColorInput;
		fontStyle?: NutrientFontStyleInput;
		image?: NutrientFileHandleInput;
		width: NutrientWatermarkDimensionInput & NutrientJsonValue;
		height: NutrientWatermarkDimensionInput & NutrientJsonValue;
		top?: NutrientWatermarkDimensionInput & NutrientJsonValue;
		right?: NutrientWatermarkDimensionInput & NutrientJsonValue;
		bottom?: NutrientWatermarkDimensionInput & NutrientJsonValue;
		left?: NutrientWatermarkDimensionInput & NutrientJsonValue;
		rotation?: NutrientRotationInput;
		opacity?: NutrientOpacityInput;
	};
	'processors.create': {
		name: string;
		kind: NutrientProcessorKindInput;
		config?: NutrientProcessorConfigInput;
		/** Optional note describing this version (e.g. what changed). At most 500 characters. */
		description?: string;
		/** Publish the initial version immediately. Defaults to `false`. */
		publish?: boolean;
	};
	'processors.createVersion': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
		config?: NutrientProcessorConfigInput;
		/** Optional note describing what changed in this version. At most 500 characters. */
		description?: string;
		/** Publish the new version immediately. Defaults to `false`. */
		publish?: boolean;
		/** Optional concurrent-editor guard: the version number this save was based on. When the current draft head is a different version, the save is rejected with a 409 `draft_conflict` instead of overwriting a concurrent editor's work. Omit to keep last-writer-wins semantics. */
		baseVersion?: number;
		/** Optional concurrent-editor guard: the draft's `lockVersion` as loaded. A stale value (the draft was saved by someone else since) is rejected with a 409 `draft_conflict`. Omit to keep last-writer-wins semantics. */
		draftLockVersion?: number;
	};
	'processors.delete': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
	};
	'processors.get': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
	};
	'processors.getVersion': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
		/** Positive integer version number. */
		version: number;
	};
	'processors.list': {
		/** Optionally filter by processor kind. */
		kind?: NutrientProcessorKindInput;
	};
	'processors.publishVersion': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
		/** Positive integer version number. */
		version: number;
		/** Note describing what changed in this version. At most 500 characters. Omit it to keep the version's current note. Ignored when the version is already published. */
		description?: string;
	};
	'processors.rename': {
		/** Processor id (the `proc_…` shown in the studio's processor list). */
		processorId: string;
		name: string;
	};
	'runs.cancel': {
		/** Public identifier of the stored processing run. */
		runId: string;
	};
	'runs.delete': {
		/** Public identifier of the stored processing run. */
		runId: string;
	};
	'runs.downloadAsset': {
		/** Public identifier of the stored processing run. */
		runId: string;
		/** Public asset key from the run's `assets[].key` field, for example `input` or `result`. */
		assetKey: string;
	};
	'runs.get': {
		/** Public identifier of the stored processing run. */
		runId: string;
	};
	'runs.list': {
		/** Filter runs by the operation that created them. Accepts a single value, comma-separated values, or repeated query values. */
		operation?: NutrientProcessingRunOperationFilterInput;
		/** Filter runs by the surface that created them. Accepts a single value, comma-separated values, or repeated query values. */
		surface?: NutrientProcessingRunSurfaceFilterInput;
		/** Filter runs by backend lifecycle status. Accepts a single value, comma-separated values, or repeated query values. Idle runs are never returned. */
		status?: NutrientProcessingRunStatusFilterInput;
		/** Filter runs by Studio-facing status bucket. `processed` maps to lifecycle `done`; `error` maps to lifecycle `error`. Accepts a single value, comma-separated values, or repeated query values. */
		ui_status?: NutrientProcessingRunUiStatusFilterInput;
		/** Filter runs by parse mode. For parse runs, this matches `instructions.mode`; for extract runs, this matches `instructions.parseConfig.mode`. Accepts a single value, comma-separated values, or repeated query values. */
		mode?: NutrientProcessingRunModeFilterInput;
		/** Case-insensitive search across stored `metadata.fileName`, run `label`, and public run ID. Blank strings are ignored. */
		query?: string;
		/** Alias for `query`. */
		search?: string;
		/** Sort order for the result set. Defaults to `created_at_desc`. Cursors are scoped to the active ordering. */
		order?: NutrientProcessingRunOrderInput;
		/** Opaque pagination cursor returned by a previous list response. Works with all supported filters, search terms, and ordering options. */
		cursor?: string;
		/** Maximum number of runs to return. */
		page_size?: number;
	};
	'runs.query': {
		filters?: Array<NutrientExtractionQueryFilterInput>;
		aggregates?: Array<NutrientExtractionQueryAggregateInput>;
		/** The runs to query. A repeated ID counts once. */
		runIds: Array<string>;
	};
	'shares.create': {
		/** Public identifier of the stored processing run. */
		runId: string;
		/** Requested share lifetime in seconds. External API-token shares are capped at one year. If omitted, the server chooses the default expiry. */
		expiresInSeconds?: number;
	};
	'shares.list': {
		/** Public identifier of the stored processing run. */
		runId: string;
	};
	'shares.revoke': {
		/** Public identifier of the stored processing run. */
		runId: string;
		/** Public share identifier returned by the create or list share endpoints. */
		shareId: string;
	};
	'translations.download': {
		/** The translation run's `id`, from the `202` response. */
		runId: string;
	};
	'translations.get': {
		/** The translation run's `id`, from the `202` response. */
		runId: string;
	};
	'translations.start': {
		/** Deduplicates a retried asynchronous submission, per tenant. The same PDF and options under the same key return the original `202` with `Idempotency-Replayed: true`. A different request under the same key is `409`. The key is released when the run expires. The synchronous request ignores this header. */
		idempotencyKey?: string;
		/** The PDF to translate. At most 50 pages. */
		file: FileInput;
		/** The translation options as a JSON object. Unknown options are rejected. */
		data: {
			/** The language to translate into, as an ISO 639-1 code: `ar` (Arabic), `de` (German), `el` (Greek), `en` (English), `es` (Spanish), `fr` (French), `it` (Italian), `ja` (Japanese), `nl` (Dutch), `pl` (Polish), `pt` (Portuguese), `ru` (Russian) or `zh` (Chinese). */
			targetLanguage:
				| 'ar'
				| 'de'
				| 'el'
				| 'en'
				| 'es'
				| 'fr'
				| 'it'
				| 'ja'
				| 'nl'
				| 'pl'
				| 'pt'
				| 'ru'
				| 'zh';
			/** Applies only when `targetLanguage` is `ar` (Arabic): mirror the layout of pages with a text layer so they read right to left. Ignored for every other language. */
			mirrorLayout?: boolean;
			/** On pages with a text layer, also translate the text inside pictures. */
			translateTextInImages?: boolean;
		};
	};
};

export type NutrientOperationOutputs = {
	'accessibility.autotag': FileOutput;
	'accessibility.validate': NutrientValidatePDFUAResult & {
		usage?: NutrientRequestUsage;
	};
	'account.getRequestUsage': {
		requestId?: string | null;
		usage?: {
			cost?: string | null;
			currency?: string | null;
		} | null;
		components?: Array<{
			currency?: string | null;
			operation?: string | null;
			dimension?: string | null;
			quantity?: number | null;
			cost?: string | null;
			includedDebit?: string | null;
			walletDebit?: string | null;
			refunded?: boolean | null;
		}> | null;
	};
	'account.getUsage': {
		subscription?: {
			type?: string | null;
			status?: string | null;
		} | null;
		usage?: {
			/** Usage and resource counters in their stated units. */
			counters?: Array<{
				/** Service-specific usage counter identifier. */
				code?: string | null;
				/** Unit of the counter (for example USD, credits, pages, sessions, bytes). */
				unit?: string | null;
				/** Currency of shared monetary counters, which omit unit. Amounts have at least two decimals, retaining meaningful precision up to six and trimming trailing zeros beyond two. Absent on legacy credit and resource counters. */
				currency?: string | null;
				/** Current usage amount for the counter. */
				used?: string | null;
				/** Total allowance or PAYG funds for the counter; see the endpoint description. */
				total?: string | null;
			}> | null;
		} | null;
	};
	'batches.cancel': NutrientBatch;
	'batches.get': NutrientBatch;
	'batches.list': NutrientBatchListResponse;
	'batches.query': NutrientExtractionQueryResponse;
	'batches.start': NutrientBatch;
	'builds.analyze': NutrientAnalyzeBuildResponse;
	'builds.download': FileOutput;
	'builds.get': NutrientAsyncJobStatus;
	'builds.start': NutrientAsyncJobAccepted & { usage?: NutrientRequestUsage };
	'extraction.classify': NutrientClassifyResponse;
	'extraction.extract': NutrientExtractResponse;
	'extraction.parse': NutrientParseResponse;
	'extraction.split': NutrientSplitResponse;
	'extraction.startClassify': NutrientProcessingRunDetail;
	'extraction.startExtract': NutrientProcessingRunDetail;
	'extraction.startParse': NutrientProcessingRunDetail;
	'extraction.startSplit': NutrientProcessingRunDetail;
	'processor.convertToPdf': FileOutput & { usage?: NutrientRequestUsage };
	'processor.htmlToPdf': FileOutput & { usage?: NutrientRequestUsage };
	'processor.markdownToPdf': FileOutput & { usage?: NutrientRequestUsage };
	'processor.ocr': FileOutput & { usage?: NutrientRequestUsage };
	'processor.populateTemplate': FileOutput & { usage?: NutrientRequestUsage };
	'processor.redact': FileOutput & { usage?: NutrientRequestUsage };
	'processor.redactSensitive': FileOutput & { usage?: NutrientRequestUsage };
	'processor.sign': FileOutput & { usage?: NutrientRequestUsage };
	'processor.watermark': FileOutput & { usage?: NutrientRequestUsage };
	'processors.create': NutrientProcessorDetail;
	'processors.createVersion': NutrientProcessorVersionDetail;
	'processors.delete': {
		/** Nutrient accepted the call; it answered with no body. */
		success: true;
	};
	'processors.get': NutrientProcessorDetail;
	'processors.getVersion': NutrientProcessorVersionDetail;
	'processors.list': NutrientProcessorListResponse;
	'processors.publishVersion': NutrientProcessorVersionDetail;
	'processors.rename': NutrientProcessorDetail;
	'runs.cancel': NutrientProcessingRunDetail;
	'runs.delete': {
		/** Nutrient accepted the call; it answered with no body. */
		success: true;
	};
	'runs.downloadAsset': FileOutput;
	'runs.get': NutrientProcessingRunDetail;
	'runs.list': NutrientProcessingRunListResponse;
	'runs.query': NutrientExtractionQueryResponse;
	'shares.create': NutrientProcessingRunShare;
	'shares.list': NutrientProcessingRunShareListResponse;
	'shares.revoke': {
		/** Nutrient accepted the call; it answered with no body. */
		success: true;
	};
	'translations.download': FileOutput;
	'translations.get': NutrientTranslationRun;
	'translations.start': NutrientTranslationRun & {
		usage?: NutrientRequestUsage;
	};
};
