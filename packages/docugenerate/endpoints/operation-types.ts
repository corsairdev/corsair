// Generated from DocuGenerate's OpenAPI spec (https://www.docugenerate.com/assets/articles/developers/reference/002-openapi-specification/docugenerate-api-1.9.1.json,
// fetched 2026-12-12); docugenerate-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type DocuGenerateJsonValue =
	| null
	| boolean
	| number
	| string
	| DocuGenerateJsonValue[]
	| { [key: string]: DocuGenerateJsonValue | undefined };

export const DOCUGENERATE_OPERATION_IDS = [
	'documents.delete',
	'documents.generate',
	'documents.get',
	'documents.list',
	'documents.update',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
] as const;

export type DocuGenerateOperationId =
	(typeof DOCUGENERATE_OPERATION_IDS)[number];

export type DocuGenerateDelimiters = {
	/** Left delimiter for the tags. */
	left?: string | null;
	/** Right delimiter for the tags. */
	right?: string | null;
};

export type DocuGenerateDocument = {
	/** Unique identifier for the document. */
	id?: string | null;
	/** The id of the template used to generate the document. */
	template_id?: string | null;
	/** Time at which the document was created. Measured in milliseconds since the Unix epoch. */
	created?: number | null;
	/** The document’s name. */
	name?: string | null;
	/** Length of the data object used to generate the document. */
	data_length?: number | null;
	/** The filename of the generated document. */
	filename?: string | null;
	/** The format of the generated document. */
	format?: string | null;
	/** Download link of the generated document. */
	document_uri?: string | null;
};

export type DocuGenerateTags = {
	/** List of the valid tags extracted from the template. The values can either be simple strings or objects.<br> In the case of more complex structures like lists or tables, they are represented as objects containing a single key-value pair.<br> Take the following table defined in a template as an… */
	valid?: Array<string | Record<string, DocuGenerateJsonValue>> | null;
	/** List of the invalid tags extracted from the template. For example, unclosed tags will appear as invalid. */
	invalid?: Array<string> | null;
};

export type DocuGenerateTemplate = {
	/** Unique identifier for the template. */
	id?: string | null;
	/** Time at which the template was created. Measured in milliseconds since the Unix epoch. */
	created?: number | null;
	/** Time at which the template was updated. Measured in milliseconds since the Unix epoch. */
	updated?: number | null;
	/** The template’s name. */
	name?: string | null;
	/** The template’s number of pages. */
	page_count?: number | null;
	/** Delimiters used to detect the tags. For example, if the tags defined in the template are [Name], [Address], etc., then the left delimiter is '[' and the right delimiter is ']'. */
	delimiters?: DocuGenerateDelimiters | null;
	/** Tags extracted from the template, grouped by valid and invalid. If the template contains at least one invalid tag, then it cannot be used to generate documents. */
	tags?: DocuGenerateTags | null;
	/** The filename of the uploaded template file. */
	filename?: string | null;
	/** The format of the uploaded template. */
	format?: string | null;
	/** The physical location where the template and its generated documents are stored. Possible values are "us" (United States), "eu" (European Union), "uk" (United Kingdom), and "au" (Australia). */
	region?: string | null;
	/** Download link of the uploaded template file. */
	template_uri?: string | null;
	/** Download link of the template converted to .pdf format. */
	preview_uri?: string | null;
	/** Download link of an image in .png format of the template's first page. */
	image_uri?: string | null;
	/** Flag to determine if nested properties of objects and logical & mathematical operators can be used for this template. */
	enhanced_syntax?: boolean | null;
	/** Flag to enable template versioning, preserving previous versions when a new file is uploaded. */
	versioning_enabled?: boolean | null;
	/** The template’s folder, defined as an ordered array of folder names from root to leaf. If the template is in a top-level folder, then the array contains just one element. If the template is in a subfolder, then the array contains multiple elements. If the template is not in a folder, then the… */
	folder?: Array<string> | null;
};

export type DocuGenerateOperationInputs = {
	'documents.delete': {
		/** ID of the document. */
		id: string;
	};
	'documents.generate': {
		/** ID of the template to use for generating the document. */
		template_id: string;
		/** Data that will be used to generate documents based on the template.<br>The expected format is an array of JSON objects or a single JSON object.<br>A document will be generated for each object by replacing the tags from the template with the object's values.<br>Either the `data` or `file`… */
		data?:
			| Array<Record<string, DocuGenerateJsonValue>>
			| Record<string, DocuGenerateJsonValue>;
		/** Data file in the `.xlsx`, `.xls`, `.ods`, `.csv` or `.tsv` format.<br>A document will be generated for each row in the file by replacing the tags from the template with the row's values.<br>Either the `data` or `file` parameter may be provided in the request. */
		file?: FileInput;
		/** If a spreadsheet `file` is uploaded, this parameter represents the name of the sheet to be used to extract the data from.<br>If the `sheet` value is not specified, then the first sheet in the spreadsheet will be used. */
		sheet?: string;
		/** The document’s name. If not provided, it will be initialized with the template’s name.<br>This is a logical name for identifying the document and is different from the `output_name` which specifies the filename of the generated document. */
		name?: string;
		/** The filename without extension of the generated document. If not provided, it will be initialized based on the document’s name.<br>For example, if `output_name`=`invoice` and `output_format`=`.pdf` then the filename of the generated document will be `invoice.pdf`. */
		output_name?: string;
		/** Output format of the generated document. If no format is specified, then the default format is `.docx`.<br>The supported formats are `.docx`, `.doc`, `.odt`, `.txt`, `.html`, `.png`, `.pdf`, `.pdf/a-1b`, `.pdf/a-2b` and `.pdf/a-3b`.<br>If the format is `.png`, then only the first page is… */
		output_format?:
			| '.docx'
			| '.doc'
			| '.odt'
			| '.txt'
			| '.html'
			| '.png'
			| '.pdf'
			| '.pdf/a-1b'
			| '.pdf/a-2b'
			| '.pdf/a-3b';
		/** Specifies the quality of the generated document if `output_format` is `.pdf` (or a PDF/A version) or `.png`. A higher value results in higher quality and file size.<br>The lower the value, the less good is the image compression quality and the bigger is the file size. The minimum value is… */
		output_quality?: number;
		/** If the flag is `true`, then all the generated documents will be combined in a single file with the `output_format` format.<br>If the flag is `false`, then for each data item a separate document will be generated with the `output_format` format and the all the files will be included in a `.zip`… */
		single_file?: boolean;
		/** Flag indicating whether to add a page break in the document after each data row. The default value is `true`.<br>The flag only applies if `single_file` is `true`. */
		page_break?: boolean;
		/** PDF file(s) to be merged at the end of the generated document, specified as a URL or a Base64-encoded data URI, or an array of such values.<br>If any document specified by a URL is not found or is not a PDF file, then that file will be ignored.<br>If the flag `single_file` is `false`, then the… */
		merge_with?: string | Array<string>;
		/** File(s) to be attached to the generated document, specified as a URL or a Base64-encoded data URI, or an array of such values.<br>If a URL is provided, the filename will be automatically determined from the URL.<br>If a data URI is used, the filename can be specified with the `name` property in… */
		attach?: string | Array<string>;
		/** Return the generated file as base64 and avoid storing it in DocuGenerate. */
		return_binary?: boolean;
	};
	'documents.get': {
		/** ID of the document. */
		id: string;
		/** Return the stored source file as base64. The download flag stays in Corsair. */
		download?: boolean;
	};
	'documents.list': {
		/** ID of the template that was used to generate the documents. */
		template_id: string;
	};
	'documents.update': {
		/** ID of the document. */
		id: string;
		/** The document’s name. */
		name: string;
	};
	'templates.create': {
		/** Template file in the `.docx`, `.doc`, `.odt`, `.rtf`, `.txt` or `.sql` format. */
		file: FileInput;
		/** The template’s name. If not provided, it will be initialized with the name of the uploaded template file. */
		name?: string;
		/** Delimiters used to detect the tags. If not provided, they will be determined automatically.<br>For example, if the tags defined in the template are `[Name]`, `[Address]`, etc., then the left delimiter is `[` and the right delimiter is `]`. */
		delimiters?: {
			/** Left delimiter for the tags. */
			left?: string;
			/** Right delimiter for the tags. */
			right?: string;
		};
		/** The template folder, defined as an ordered array of folder names from root to leaf.<br>Any folders in the path that don't exist will be created automatically. If not provided, the template will be created without a folder.<br>For example, if the folder is `['Legal', 'Contracts']`, the template… */
		folder?: Array<string>;
		/** The physical location where the template and its generated documents are stored.<br>This value is optional. If omitted, the account's default region will be used.<br>Possible values are `us` (United States), `eu` (European Union), `uk` (United Kingdom), and `au` (Australia). */
		region?: 'us' | 'eu' | 'uk' | 'au';
		/** Flag to determine if nested properties of objects and logical & mathematical operators can be used for this template. The default value is `false`.<br>Enabling this flag make it possible to use tags like `[item.name]` in the template, where `item` is an object containing the `name` property. */
		enhanced_syntax?: boolean;
		/** Flag to enable template file versioning, preserving previous versions when a new file is uploaded.<br>The default value is `true` if the versioning feature is available, otherwise the default value is `false`.<br>The template versioning feature is available only with the Premium and Business plans. */
		versioning_enabled?: boolean;
	};
	'templates.delete': {
		/** ID of the template. */
		id: string;
	};
	'templates.get': {
		/** ID of the template. */
		id: string;
		/** Return the stored source file as base64. The download flag stays in Corsair. */
		download?: boolean;
	};
	'templates.list': {
		/** Filter templates by folder, defined as an ordered array of folder names from root to leaf.<br>For example, `?folder=Legal&folder=Contracts` returns templates from the `Legal > Contracts` folder. */
		folder?: Array<string>;
	};
	'templates.update': {
		/** ID of the template. */
		id: string;
		/** Template file in the `.docx`, `.doc`, `.odt`, `.rtf`, `.txt` or `.sql` format.<br>If provided, the new template will be processed and will replace the current template.<br>Unless specified explicitely, the current template delimiters will be used for processing. */
		file?: FileInput;
		/** The template’s name. If provided, it will be override the current name of the template. */
		name?: string;
		/** Delimiters used to detect the tags. If provided, the template will be re-processed to determine the tags based on the new delimiters. */
		delimiters?: {
			/** Left delimiter for the tags. */
			left?: string;
			/** Right delimiter for the tags. */
			right?: string;
		};
		/** The template folder, defined as an ordered array of folder names from root to leaf.<br>Any folders in the path that don't exist will be created automatically.<br>Pass an empty array `[]` to move the template out of any folder. */
		folder?: Array<string>;
		/** The physical location where the template and its generated documents are stored.<br>If the specified region is different from the current template's region, the template will be moved to the new region.<br>Documents generated after the change will be stored in the new region, while existing… */
		region?: 'us' | 'eu' | 'uk' | 'au';
		/** Flag to determine if nested properties of objects and logical & mathematical operators can be used for this template.<br>Enabling this flag make it possible to use tags like `[item.name]` in the template, where `item` is an object containing the `name` property. */
		enhanced_syntax?: boolean;
		/** Flag to enable template file versioning, preserving previous versions when a new file is uploaded.<br>The template versioning feature is available only with the Premium and Business plans. */
		versioning_enabled?: boolean;
	};
};

type DocumentedOutputs = {
	'documents.delete': {
		/** DocuGenerate accepted the call; it answered with no body. */
		success: true;
	};
	'documents.generate': DocuGenerateDocument;
	'documents.get': DocuGenerateDocument;
	'documents.list': Array<DocuGenerateDocument>;
	'documents.update': DocuGenerateDocument;
	'templates.create': DocuGenerateTemplate;
	'templates.delete': {
		/** DocuGenerate accepted the call; it answered with no body. */
		success: true;
	};
	'templates.get': DocuGenerateTemplate;
	'templates.list': Array<DocuGenerateTemplate>;
	'templates.update': DocuGenerateTemplate;
};

export type DocuGenerateOperationOutputs = {
	[Id in keyof DocumentedOutputs]:
		| DocumentedOutputs[Id]
		| (Id extends 'documents.generate' | 'documents.get' | 'templates.get'
				? FileOutput
				: never)
		| {
				ok: true;
				status: number;
				response?: unknown;
				fileUnavailable?: 'over_limit' | 'transfer_failed' | 'not_returned';
		  };
};
