// Generated from AdobePdfServices's OpenAPI spec (https://github.com/AdobeDocs/pdfservices-api-documentation/blob/main/static/openapi.json,
// fetched 2026-12-11); adobepdfservices-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AdobePdfServicesJsonValue =
	| null
	| boolean
	| number
	| string
	| AdobePdfServicesJsonValue[]
	| { [key: string]: AdobePdfServicesJsonValue | undefined };

export const ADOBEPDFSERVICES_OPERATION_IDS = [
	'accessibilityChecker.getStatus',
	'accessibilityChecker.submit',
	'addWatermark.getStatus',
	'addWatermark.submit',
	'assets.delete',
	'assets.download',
	'assets.get',
	'assets.getMetadata',
	'assets.upload',
	'autoTag.getStatus',
	'autoTag.submit',
	'combinePdf.getStatus',
	'combinePdf.submit',
	'compressPdf.getStatus',
	'compressPdf.submit',
	'createPdf.getStatus',
	'createPdf.submit',
	'documentGeneration.getStatus',
	'documentGeneration.submit',
	'electronicSeal.getStatus',
	'electronicSeal.submit',
	'exportFormData.getStatus',
	'exportFormData.submit',
	'exportPdf.getStatus',
	'exportPdf.submit',
	'extractPdf.getStatus',
	'extractPdf.submit',
	'htmlToPdf.getStatus',
	'htmlToPdf.submit',
	'importFormData.getStatus',
	'importFormData.submit',
	'linearizePdf.getStatus',
	'linearizePdf.submit',
	'ocr.getStatus',
	'ocr.submit',
	'pageManipulation.getStatus',
	'pageManipulation.submit',
	'pdfProperties.getStatus',
	'pdfProperties.submit',
	'pdfToImages.getStatus',
	'pdfToImages.submit',
	'pdfToMarkdown.getStatus',
	'pdfToMarkdown.submit',
	'protectPdf.getStatus',
	'protectPdf.submit',
	'removeProtection.getStatus',
	'removeProtection.submit',
	'splitPdf.getStatus',
	'splitPdf.submit',
] as const;

export type AdobePdfServicesOperationId =
	(typeof ADOBEPDFSERVICES_OPERATION_IDS)[number];

/** Parameter for PDF Accessibility Checker API operation. */
export type AdobePdfServicesAccessibilityCheckerExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputZipInput;
	/** Params for Accessibility Checker processing */
	params?: {
		/** The parameter allows for the specification of the starting page for the accessibility check. If "pageStart" is not provided, the first page is considered the default startPage. It should be greater than equal to 1. */
		pageStart?: number;
		/** The parameter allows for the specification of the ending page for the accessibility check. If "pageEnd" is not provided, the last page is considered the default pageEnd. It should be greater than equal to 1. */
		pageEnd?: number;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for PDF Accessibility Checker API operation. */
export type AdobePdfServicesAccessibilityCheckerInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** The parameter allows for the specification of the starting page for the accessibility check. If "pageStart" is not provided, the first page is considered the default startPage. It should be greater than equal to 1. */
	pageStart?: number;
	/** The parameter allows for the specification of the ending page for the accessibility check. If "pageEnd" is not provided, the last page is considered the default pageEnd. It should be greater than equal to 1. */
	pageEnd?: number;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Add Watermark Operation using external storage */
export type AdobePdfServicesAddWatermarkExternalInput = {
	/** Add Watermark operation object containing input document and watermark document uris respectively. */
	inputs: {
		/** Params representing input document object. */
		document: {
			/** Input file Download Signed URI. */
			uri: string;
			/** Specifies the type of the external storage */
			storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
		};
		/** Params representing input watermark document object. */
		watermarkDocument: {
			/** Input file Download Signed URI. */
			uri: string;
			/** Specifies the type of the external storage */
			storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
		};
	};
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Watermark processing */
	params?: {
		pageRanges?: AdobePdfServicesPageRangesWatermarkInput;
		appearance?: AdobePdfServicesWatermarkappearanceInput;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Watermark Operation */
export type AdobePdfServicesAddWatermarkInternalInput = {
	/** A file assetID of a PDF document on which watermark has to be applied. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	inputDocumentAssetID: string;
	/** A file assetID of a PDF document whose first page will be used as watermark. The output generated will retain the content and watermark of the first page. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	watermarkDocumentAssetID: string;
	pageRanges?: AdobePdfServicesPageRangesWatermarkInput;
	appearance?: AdobePdfServicesWatermarkappearanceInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Auto Tag PDF Operation using external storage. */
export type AdobePdfServicesAutoTagPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputZipInput;
	/** Params for Auto Tag PDF processing */
	params?: {
		/** Boolean specifying whether to shift headings. */
		shiftHeadings?: boolean;
		/** Boolean specifying whether to generate excel report. */
		generateReport?: boolean;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for Accessibility Auto-Tag operation. */
export type AdobePdfServicesAutoTagPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Boolean specifying whether to shift headings. */
	shiftHeadings?: boolean;
	/** Boolean specifying whether to generate excel report. */
	generateReport?: boolean;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Combine PDF Operation */
export type AdobePdfServicesCombinePDFExternalInput = {
	/** The array of inputs with the required PageRanges to include in the output PDF document. */
	inputs: Array<{
		/** Params representing input object for combine pdf operation */
		input?: {
			/** Input file Download Signed URI. */
			uri: string;
			/** Specifies the type of the external storage */
			storage?: 'S3' | 'SHAREPOINT';
		};
		pageRanges?: AdobePdfServicesCombinePageRangesInput;
	}>;
	output?: AdobePdfServicesExternalStorageOutputInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Combine PDF Operation */
export type AdobePdfServicesCombinePDFInternalInput = {
	/** The array of assets with the required PageRanges to include in the output PDF document. */
	assets: Array<{
		/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
		assetID: string;
		pageRanges?: AdobePdfServicesCombinePageRangesInput;
	}>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

export type AdobePdfServicesCombinePageRangesInput = Array<{
	start: number;
	end: number;
}>;

/** Params for Compress PDF Operation using external storage. */
export type AdobePdfServicesCompressPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Compress PDF processing */
	params?: {
		/** Specify the level of compression to reduce the file size of the pdf. Supported levels of compression which reduces the file size of pdf: 1. Low : Reduces resolution of the coloured and grayscale images above 250 dpi to 200 dpi. This option uses JP2K high quality compression. 2. Medium : Reduces… */
		compressionLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Compress PDF Operation */
export type AdobePdfServicesCompressPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Specify the level of compression to reduce the file size of the pdf. Supported levels of compression which reduces the file size of pdf: 1. Low : Reduces resolution of the coloured and grayscale images above 250 dpi to 200 dpi. This option uses JP2K high quality compression. 2. Medium : Reduces… */
	compressionLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Create PDF Operation using external storage */
export type AdobePdfServicesCreatePDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Create PDF processing */
	params?: {
		documentLanguage?: AdobePdfServicesDocumentLanguageInput;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Create PDF Operation */
export type AdobePdfServicesCreatePDFInternalInput = {
	/** A file assetID. Supported file formats are bmp, doc, docx, gif, jpeg, jpg, png, ppt, pptx, rtf, tif, tiff, txt, xls, xlsx and md. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	documentLanguage?: AdobePdfServicesDocumentLanguageInput;
	/** Specifies whether to convert only the active sheet of the Excel file. */
	isActiveSheetConversion?: boolean;
	pageRange?: AdobePdfServicesCreatePDFPageRangeInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameters to allow specifying which pages to be included for the PDF document. If pageRange is not provided, all pages are considered by default. */
export type AdobePdfServicesCreatePDFPageRangeInput = {
	/** Start page of this page range. Page numbers are indexed from 1 to N. */
	start?: number;
	/** End page of this page range. Page numbers are indexed from 1 to N. */
	end?: number;
};

/** Params for Document Generation Operation using external storage */
export type AdobePdfServicesDocumentGenerationExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Document Generation processing */
	params: {
		/** Specifies the target format of the generated output document. Possible values are pdf and docx. */
		outputFormat?: 'docx' | 'pdf';
		/** Specifies the JSON data to merge into the document template. */
		jsonDataForMerge: Record<string, AdobePdfServicesJsonValue>;
		/** Specifies the Fragments JSON object or a JSON array to resolve fragments in the document template. To know more about fragments use-case in document generation and document templates, please see the <a… */
		fragments?: Record<string, AdobePdfServicesJsonValue>;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Document Generation Operation */
export type AdobePdfServicesDocumentGenerationInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Specifies the target format of the generated output document. Possible values are pdf and docx. */
	outputFormat?: 'docx' | 'pdf';
	/** Specifies the JSON data to merge into the document template. */
	jsonDataForMerge: Record<string, AdobePdfServicesJsonValue>;
	/** Specifies the Fragments JSON object or a JSON array to resolve fragments in the document template. To know more about fragments use-case in document generation and document templates, please see the <a… */
	fragments?: Record<string, AdobePdfServicesJsonValue>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params to specify the options required for applying digital seal for external storage. */
export type AdobePdfServicesElectronicSealExternalInput = {
	/** Electronic seal operation object containing input doc and seal image uris respectively. */
	inputs: {
		/** Params representing input document object. */
		document: {
			/** Input file Download Signed URI. */
			uri: string;
			/** Specifies the type of the external storage */
			storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
		};
		/** Params representing input seal image object. */
		sealImage?: {
			/** Input file Download Signed URI. */
			uri: string;
			/** Specifies the type of the external storage */
			storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
		};
	};
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Electronic Seal processing */
	params: {
		sealOptions: AdobePdfServicesSealOptionsInput;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params to specify the options required for applying digital seal. */
export type AdobePdfServicesElectronicSealInternalInput = {
	/** A file assetID of a PDF document to which a seal has to be applied. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	inputDocumentAssetID: string;
	/** A file assetID of the logo/watermark/background image to be used as part of the appearance of the seal field. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. The asset format should be one of the below format 1. application/pdf… */
	sealImageAssetID?: string;
	sealOptions: AdobePdfServicesSealOptionsInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for export pdf operation using external storage */
export type AdobePdfServicesExportPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Export PDF processing */
	params: {
		/** Target exported File Format */
		targetFormat: 'doc' | 'docx' | 'pptx' | 'xlsx' | 'rtf';
		ocrLang?: AdobePdfServicesExportOCRLangInput;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for export pdf operation */
export type AdobePdfServicesExportPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Target exported File Format */
	targetFormat: 'doc' | 'docx' | 'pptx' | 'xlsx' | 'rtf';
	ocrLang?: AdobePdfServicesExportOCRLangInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params representing input object. */
export type AdobePdfServicesExternalStorageInputInput = {
	/** Input file Download Signed URI. */
	uri: string;
	/** Specifies the type of the external storage */
	storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
};

/** Params representing output object */
export type AdobePdfServicesExternalStorageOutputInput = {
	/** Output file Upload Signed URI. */
	uri?: string;
	/** Specifies the type of the external storage */
	storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
};

/** Params representing output object */
export type AdobePdfServicesExternalStorageOutputZipInput = {
	/** Output file Upload Signed URI. It should be of format zip only in case of external storage. */
	uri?: string;
	/** Specifies the type of the external storage */
	storage?: 'S3' | 'SHAREPOINT' | 'DROPBOX' | 'BLOB';
};

/** Params for Extract PDF Operation using external storage. */
export type AdobePdfServicesExtractPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputZipInput;
	/** Params for Extract PDF processing */
	params?: {
		/** Extract bounding boxes for characters present in text blocks(paragraphs, list, headings) */
		getCharBounds?: boolean;
		/** Boolean specifying whether to add styling information to json output */
		includeStyling?: boolean;
		/** List of elements that should be extracted as json. Possible values are text and tables. */
		elementsToExtract?: Array<'text' | 'tables'>;
		/** Specifies the format of table contents output. Possible values are csv and xlsx. */
		tableOutputFormat?: string;
		/** List of elements whose renditions should be generated. Possible values are figures and tables. */
		renditionsToExtract?: Array<'tables' | 'figures'>;
		/** If true, extract header and footer information as part of json. */
		includeHeaderFooter?: boolean;
		/** List of elements from which to extract encapsulated text content. */
		tagEncapsulatedText?: Array<'Figure'>;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Extract PDF Operation */
export type AdobePdfServicesExtractPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Extract bounding boxes for characters present in text blocks(paragraphs, list, headings) */
	getCharBounds?: boolean;
	/** Boolean specifying whether to add styling information to json output */
	includeStyling?: boolean;
	/** List of elements that should be extracted as json. Possible values are text and tables. */
	elementsToExtract?: Array<'text' | 'tables'>;
	/** Specifies the format of table contents output. Possible values are csv and xlsx. */
	tableOutputFormat?: string;
	/** List of elements whose renditions should be generated. Possible values are figures and tables. */
	renditionsToExtract?: Array<'tables' | 'figures'>;
	/** If true, extract header and footer information as part of json. */
	includeHeaderFooter?: boolean;
	/** List of elements from which to extract encapsulated text content. */
	tagEncapsulatedText?: Array<'Figure'>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Export PDF Form Data Operation using external storage. */
export type AdobePdfServicesGetFormDataExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for Export PDF Form Data operation. */
export type AdobePdfServicesGetFormDataInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for converting HTML to PDF Operation using external storage. */
export type AdobePdfServicesHtmlToPdfExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for HTML to PDF processing */
	params?: {
		/** JavaScript variables to be placed in global scope to reference while rendering the HTML. This mechanism is intended to be used to supply data that might otherwise be retrieved using ajax requests. The actual mechanics of accessing this content varies depending if rendering from a zip file or… */
		json?: string;
		/** Determine whether to add default headers and footers to the output pages. The default header includes a short date and the contents of document title. The default footer includes a file name and a page n/m reference. */
		includeHeaderFooter?: boolean;
		/** Parameters for specifying the layout of the output page. */
		pageLayout?: {
			/** The width (in inches) of the output paper size. */
			pageWidth?: number;
			/** The height (in inches) of the output paper size. */
			pageHeight?: number;
		};
		/** Specifies the maximum time (in milliseconds) to wait before finalizing the PDF. After this duration, the HTML is captured and converted into a PDF, regardless of whether all elements have finished loading or rendering. If a customer provides a custom value, it overrides the default. */
		waitTimeToLoad?: number;
		/** When set to `true`, the operation returns a ZIP file containing both the generated PDF and the rendered HTML content.Valid and accepted input type of files are - HTML files and ZIP files (containing HTML + assets) */
		includeRenderedHtml?: boolean;
		/** Determines whether the output PDF should be tagged. Tagged PDFs improve heading levels, reading order, lists, links, references, and tables, while adding some processing overhead. They also enhance screen reader navigation. If not specified, the API generates a tagged PDF by default. */
		createTaggedPDF?: boolean;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for converting HTML to PDF Operation */
export type AdobePdfServicesHtmlToPdfInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID?: string;
	/** Parameter to provide the URL as input. <b> Provide one of the value between assetID and inputUrl </b> */
	inputUrl?: string;
	/** JavaScript variables to be placed in global scope to reference while rendering the HTML. This mechanism is intended to be used to supply data that might otherwise be retrieved using ajax requests. The actual mechanics of accessing this content varies depending if rendering from a zip file or… */
	json?: string;
	/** Determine whether to add default headers and footers to the output pages. The default header includes a short date and the contents of document title. The default footer includes a file name and a page n/m reference. */
	includeHeaderFooter?: boolean;
	/** Parameters for specifying the layout of the output page. */
	pageLayout?: {
		/** The width (in inches) of the output paper size. */
		pageWidth?: number;
		/** The height (in inches) of the output paper size. */
		pageHeight?: number;
	};
	/** Specifies the maximum time (in milliseconds) to wait before finalizing the PDF. After this duration, the HTML is captured and converted into a PDF, regardless of whether all elements have finished loading or rendering. If a customer provides a custom value, it overrides the default. */
	waitTimeToLoad?: number;
	/** When set to `true`, the operation returns a ZIP file containing both the generated PDF and the rendered HTML content. Valid and accepted input type of files are - HTML files and ZIP files (containing HTML + assets) */
	includeRenderedHtml?: boolean;
	/** Determines whether the output PDF should be tagged. Tagged PDFs improve heading levels, reading order, lists, links, references, and tables, while adding some processing overhead. They also enhance screen reader navigation. If not specified, the API generates a tagged PDF by default. */
	createTaggedPDF?: boolean;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Linearize PDF Operation */
export type AdobePdfServicesLinearizePDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Linearize PDF Operation */
export type AdobePdfServicesLinearizePDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for OCR PDF Operation using external storage. */
export type AdobePdfServicesOCRExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for OCR PDF processing */
	params?: {
		ocrLang?: AdobePdfServicesOcrLangInput;
		/** Specifies OCR Type. There are two types which produce a different result: 1. One type ensures that text is searchable and selectable, but modifies the original image during the cleanup process (for example, deskews it) before placing an invisible text layer over it. This type removes unwanted… */
		ocrType?: 'searchable_image' | 'searchable_image_exact';
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for OCR PDF Operation */
export type AdobePdfServicesOCRInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	ocrLang?: AdobePdfServicesOcrLangInput;
	/** Specifies OCR Type. There are two types which produce a different result: 1. One type ensures that text is searchable and selectable, but modifies the original image during the cleanup process (for example, deskews it) before placing an invisible text layer over it. This type removes unwanted… */
	ocrType?: 'searchable_image' | 'searchable_image_exact';
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for PDF Properties Operation */
export type AdobePdfServicesPDFPropertiesExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	/** Params for PDF Properties processing */
	params?: {
		/** To get page level properties of the PDF. */
		pageLevel?: boolean;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for PDF Properties Operation */
export type AdobePdfServicesPDFPropertiesInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** To get page level properties of the PDF. */
	pageLevel?: boolean;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for PDF to Image operation. */
export type AdobePdfServicesPDFToImageExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputZipInput;
	/** Params for PDF to Images processing */
	params: {
		/** Target exported image File Format */
		targetFormat: 'jpeg' | 'png' | 'tiff';
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for PDF to Image operation. */
export type AdobePdfServicesPDFToImageInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Target exported image File Format */
	targetFormat: 'jpeg' | 'png' | 'tiff';
	/** If it is set to zipOfPageImages then the response will be provided as a zip response, otherwise if set as listOfPageImages the response will be provided as list of images as specified in the targetFormat. */
	outputType: 'listOfPageImages' | 'zipOfPageImages';
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for PDF to Markdown Operation using external storage. */
export type AdobePdfServicesPDFToMarkdownExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for PDF to Markdown processing */
	params?: {
		/** Extract figures or images in base64 format */
		getFigures?: boolean;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for PDF to Markdown Operation */
export type AdobePdfServicesPDFToMarkdownInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Extract figures or images in base64 format */
	getFigures?: boolean;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Page Manipulation PDF Operation */
export type AdobePdfServicesPageManipulationExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Page Manipulation processing */
	params: {
		pageActions: Array<
			| {
					delete: AdobePdfServicesDeleteInput;
			  }
			| {
					rotate: AdobePdfServicesRotateInput;
			  }
		>;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Page Manipulation PDF Operation */
export type AdobePdfServicesPageManipulationInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	pageActions: Array<
		| {
				delete: AdobePdfServicesDeleteInput;
		  }
		| {
				rotate: AdobePdfServicesRotateInput;
		  }
	>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

export type AdobePdfServicesPageManipulationPageRangesInput = Array<{
	start: number;
	end: number;
}>;

/** Params for Protect PDF Operation */
export type AdobePdfServicesProtectPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Protect PDF processing */
	params: {
		passwordProtection:
			| {
					userPassword: string;
					ownerPassword?: string;
			  }
			| {
					userPassword?: string;
					ownerPassword: string;
			  };
		/** Sets the encryption algorithm. For AES-128 encryption, the password supports LATIN-I characters only. For AES-256 encryption, the password supports Unicode character set. */
		encryptionAlgorithm: 'AES_128' | 'AES_256';
		/** Sets the type of content to be encrypted. If ONLY_EMBEDDED_FILES option is set, it will render any provided access permissions as ineffective. */
		contentToEncrypt?:
			| 'ALL_CONTENT'
			| 'ALL_CONTENT_EXCEPT_METADATA'
			| 'ONLY_EMBEDDED_FILES';
		/** Permissions to allow printing, editing and content copying in the PDF document. By default, none of the specified actions are permitted. PRINT_HIGH_QUALITY permission includes PRINT_LOW_QUALITY permission. EDIT_CONTENT permission includes EDIT_DOCUMENT_ASSEMBLY and EDIT_FILL_AND_SIGN_FORM_FIELDS… */
		permissions?: Array<
			| 'PRINT_LOW_QUALITY'
			| 'PRINT_HIGH_QUALITY'
			| 'EDIT_CONTENT'
			| 'EDIT_FILL_AND_SIGN_FORM_FIELDS'
			| 'EDIT_ANNOTATIONS'
			| 'EDIT_DOCUMENT_ASSEMBLY'
			| 'COPY_CONTENT'
		>;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Protect PDF Operation */
export type AdobePdfServicesProtectPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	passwordProtection:
		| {
				userPassword: string;
				ownerPassword?: string;
		  }
		| {
				userPassword?: string;
				ownerPassword: string;
		  };
	/** Sets the encryption algorithm. For AES-128 encryption, the password supports LATIN-I characters only. For AES-256 encryption, the password supports Unicode character set. */
	encryptionAlgorithm: 'AES_128' | 'AES_256';
	/** Sets the type of content to be encrypted. If ONLY_EMBEDDED_FILES option is set, it will render any provided access permissions as ineffective. */
	contentToEncrypt?:
		| 'ALL_CONTENT'
		| 'ALL_CONTENT_EXCEPT_METADATA'
		| 'ONLY_EMBEDDED_FILES';
	/** Permissions to allow printing, editing and content copying in the PDF document. By default, none of the specified actions are permitted. PRINT_HIGH_QUALITY permission includes PRINT_LOW_QUALITY permission. EDIT_CONTENT permission includes EDIT_DOCUMENT_ASSEMBLY and EDIT_FILL_AND_SIGN_FORM_FIELDS… */
	permissions?: Array<
		| 'PRINT_LOW_QUALITY'
		| 'PRINT_HIGH_QUALITY'
		| 'EDIT_CONTENT'
		| 'EDIT_FILL_AND_SIGN_FORM_FIELDS'
		| 'EDIT_ANNOTATIONS'
		| 'EDIT_DOCUMENT_ASSEMBLY'
		| 'COPY_CONTENT'
	>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Remove Protection PDF Operation */
export type AdobePdfServicesRemoveProtectionExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Remove Protection processing. */
	params: {
		/** Password required for removing security/permissions from the PDF document. */
		password: string;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Remove Protection PDF Operation */
export type AdobePdfServicesRemoveProtectionInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** Password required for removing security/permissions from the PDF document. */
	password: string;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Import PDF Form Data Operation using external storage. */
export type AdobePdfServicesSetFormDataExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputInput;
	/** Params for Import PDF Form Data Operation processing */
	params: {
		/** A JSON object containing the form data for the PDF. Each key in this object should correspond to a field name in the PDF form (including nested or hierarchical field names), and the associated value should be the data to insert into that field. For example: ```json { "name": { "first": "John",… */
		jsonFormFieldsData: Record<string, AdobePdfServicesJsonValue>;
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Parameter for Import PDF Form Data operation. */
export type AdobePdfServicesSetFormDataInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	/** A JSON object containing the form data for the PDF. Each key in this object should correspond to a field name in the PDF form (including nested or hierarchical field names), and the associated value should be the data to insert into that field. For example: ```json { "name": { "first": "John",… */
	jsonFormFieldsData: Record<string, AdobePdfServicesJsonValue>;
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Split PDF Operation using external storage. */
export type AdobePdfServicesSplitPDFExternalInput = {
	input: AdobePdfServicesExternalStorageInputInput;
	output?: AdobePdfServicesExternalStorageOutputZipInput;
	/** Params for Split PDF processing */
	params: {
		splitoption:
			| {
					fileCount: number;
			  }
			| {
					pageCount: number;
			  }
			| {
					pageRanges: Array<{
						start: number;
						end: number;
					}>;
			  };
	};
	notifiers?: AdobePdfServicesNotifiersInput;
};

/** Params for Split PDF Operation. */
export type AdobePdfServicesSplitPDFInternalInput = {
	/** A file assetID. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetID: string;
	splitoption:
		| {
				fileCount: number;
		  }
		| {
				pageCount: number;
		  }
		| {
				pageRanges: Array<{
					start: number;
					end: number;
				}>;
		  };
	notifiers?: AdobePdfServicesNotifiersInput;
};

export type AdobePdfServicesDeleteInput = {
	pageRanges: AdobePdfServicesPageManipulationPageRangesInput;
};

/** Specifies the default language for the input non-PDF document. In absence of font info within file’s content, an appropriate font is chosen on its basis. Note : ja-JP Locale is currently not supported in EU region. */
export type AdobePdfServicesDocumentLanguageInput =
	| 'ca-ES'
	| 'cs-CZ'
	| 'da-DK'
	| 'de-DE'
	| 'en-AE'
	| 'en-GB'
	| 'en-IL'
	| 'en-US'
	| 'es-ES'
	| 'es-MX'
	| 'eu-ES'
	| 'fi-FI'
	| 'fr-CA'
	| 'fr-FR'
	| 'fr-MA'
	| 'hr-HR'
	| 'ht-HU'
	| 'it-IT'
	| 'ja-JP'
	| 'ko-KR'
	| 'nb-NO'
	| 'nl-NL'
	| 'pl-PL'
	| 'pt-BR'
	| 'pt-PT'
	| 'ro-RO'
	| 'ru-RU'
	| 'sk-SK'
	| 'sl-SI'
	| 'sv-SE'
	| 'tr-TR'
	| 'uk-UA'
	| 'zh-CN'
	| 'zh-TW'
	| 'lt-LT'
	| 'el-GR'
	| 'zh-HK'
	| 'hu-HU'
	| 'et-EE'
	| 'lv-LV'
	| 'bg-BG'
	| 'mt-MT'
	| 'sr-SR'
	| 'ca-CA'
	| 'mk-MK'
	| 'de-CH'
	| 'no-NO'
	| 'iw-IL';

/** Language to be used for ocr operation */
export type AdobePdfServicesExportOCRLangInput =
	| 'en-GB'
	| 'en-US'
	| 'nl-NL'
	| 'fr-FR'
	| 'de-DE'
	| 'it-IT'
	| 'es-ES'
	| 'sv-SE'
	| 'da-DK'
	| 'fi-FI'
	| 'nb-NO'
	| 'pt-BR'
	| 'pt-PT'
	| 'ca-CA'
	| 'nn-NO'
	| 'de-CH'
	| 'ja-JP'
	| 'bg-BG'
	| 'hr-HR'
	| 'cs-CZ'
	| 'et-EE'
	| 'el-GR'
	| 'hu-HU'
	| 'lv-LV'
	| 'lt-LT'
	| 'pl-PL'
	| 'ro-RO'
	| 'ru-RU'
	| 'zh-CN'
	| 'sl-SI'
	| 'zh-Hant'
	| 'tr-TR'
	| 'ko-KR'
	| 'sk-SK'
	| 'eu-ES'
	| 'gl-ES'
	| 'mk-MK'
	| 'mt-MT'
	| 'sr-SR'
	| 'uk-UA'
	| 'iw-IL';

export type AdobePdfServicesNotifiersInput = Array<{
	type: 'CALLBACK';
	data: {
		url: string;
		headers?: Record<string, string>;
	};
}>;

/** Specifies the input language to be used for OCR. */
export type AdobePdfServicesOcrLangInput =
	| 'da-DK'
	| 'lt-LT'
	| 'sl-SI'
	| 'el-GR'
	| 'ru-RU'
	| 'en-US'
	| 'zh-HK'
	| 'hu-HU'
	| 'et-EE'
	| 'pt-BR'
	| 'uk-UA'
	| 'nb-NO'
	| 'pl-PL'
	| 'lv-LV'
	| 'fi-FI'
	| 'ja-JP'
	| 'es-ES'
	| 'bg-BG'
	| 'en-GB'
	| 'cs-CZ'
	| 'mt-MT'
	| 'de-DE'
	| 'hr-HR'
	| 'sk-SK'
	| 'sr-SR'
	| 'ca-CA'
	| 'mk-MK'
	| 'ko-KR'
	| 'de-CH'
	| 'nl-NL'
	| 'zh-CN'
	| 'sv-SE'
	| 'it-IT'
	| 'no-NO'
	| 'tr-TR'
	| 'fr-FR'
	| 'ro-RO'
	| 'iw-IL';

/** Specifies the page ranges on which watermark has to be applied in the input PDF file. */
export type AdobePdfServicesPageRangesWatermarkInput = Array<{
	/** Start page of this page range. Page numbers are indexed from 1 to N. */
	start?: number;
	/** End page of this page range. Page numbers are indexed from 1 to N. */
	end?: number;
}>;

export type AdobePdfServicesRotateInput = {
	/** Required for 'rotate' cmd. It specifies the clockwise rotation angle relative to the starting orientation of the page. e.g. if a page is already rotated 90 degrees (landscape), specifying a rotation of 90 degrees will rotate it a further 90 degrees. The valid rotation angles are: 90, 180, 270. */
	angle: 90 | 180 | 270;
	pageRanges: AdobePdfServicesPageManipulationPageRangesInput;
};

/** Specifies all the sealing parameters. */
export type AdobePdfServicesSealOptionsInput = {
	/** Specifies a supported digital signature format. For supported signature formats, please refer <a href = "https://developer.adobe.com/document-services/docs/overview/pdf-electronic-seal-api/howtos/electronic-seal-api/#signature-format-signatureformat">documentation</a>. */
	signatureFormat?: 'PADES' | 'PKCS7';
	/** Specifies the document level permissions for changes allowed after sealing. For more details, please refer <a href =… */
	documentLevelPermission?:
		| 'NO_CHANGES_ALLOWED'
		| 'FORM_FILLING'
		| 'FORM_FILLING_AND_ANNOTATIONS';
	/** Specifies the parameters that encapsulates the signer's certificate credential. For more information, please see the <a… */
	cscCredentialOptions: {
		/** Specifies the name of the Trust Service Provider. For the list of supported TSPs, please refer <a href="https://developer.adobe.com/document-services/docs/overview/pdf-electronic-seal-api/#supported-trust-service-providers">documentation</a>. */
		providerName: string;
		/** Specifies the credential ID stored with the TSP. */
		credentialId: string;
		/** Specifies the service authorization data required to communicate with the TSP. */
		authorizationContext: {
			/** Specifies the type of service access token used to authorize access to the CSC provider hosted APIs. */
			tokenType?: string;
			/** Specifies the service access token used to authorize access to the CSC provider hosted APIs. */
			accessToken: string;
		};
		/** Specifies the credentials authorization information required to authorize the access to their certificate. */
		credentialAuthParameters: {
			/** Specifies the PIN associated with credential ID. */
			pin: string;
		};
	};
	/** Specifies the TSA details to be used for timestamping as per <a href="https://www.ietf.org/rfc/rfc3161.txt">RFC3161</a> standards. */
	tsaOptions?: {
		/** Specifies the TSA URL to get timestamp token. */
		url: string;
		/** Specifies the credentials information required to get timestamp token using TSA URL. */
		credentialAuthParameters?: {
			/** Specifies the username required to get the timestamp token. */
			username: string;
			/** Specifies the password required to get the timestamp token. */
			password: string;
		};
	};
	/** Specifies the parameters required to create a new signature field or use an existing field. For more details, please refer <a href=… */
	sealFieldOptions: {
		/** Specified whether the seal field is visible or not. */
		visible?: boolean;
		/** Specifies the coordinates of the signature appearance's bounding box in default PDF user space units. The location is only required for visible signatures if the signature field does not already exist in the PDF document.If location is provided along with the existing signature field then it is… */
		location?: {
			/** Specifies the top-most y-coordinate of the seal appearance's bounding box in default PDF user space units. */
			top: number;
			/** Specifies the left-most x-coordinate of the seal appearance's bounding box in default PDF user space units. */
			left: number;
			/** Specifies the right-most x-coordinate of the seal appearance's bounding box in default PDF user space units. */
			right: number;
			/** Specifies the bottom-most y-coordinate of the seal appearance's bounding box in default PDF user space units. */
			bottom: number;
		};
		/** The signature field's name. This must be a non-empty string. If signature field with this field name already exist, that field will be used. If it does not exist, a signature field with this field name will be created. */
		fieldName: string;
		/** Specifies the page number to which the signature field should be attached. Page numbers are 1-based. The page number is only required for visible signatures if the signature field does not already exist in the pdf document. If page number is provided along with the existing signature field then… */
		pageNumber?: number;
	};
	/** Specifies signature field appearance parameters. For more details, please refer <a href= "https://developer.adobe.com/document-services/docs/overview/pdf-electronic-seal-api/howtos/electronic-seal-api/#seal-appearance-parameters-sealappearanceoptions">documentation</a>. */
	sealAppearanceOptions?: {
		/** Specifies the information to display in the signature. These are an enum set of display items: NAME, DATE, DISTINGUISHED_NAME, LABELS and SEAL_IMAGE. */
		displayOptions?: Array<string>;
	};
};

/** Specifies the appearance parameters for watermark. */
export type AdobePdfServicesWatermarkappearanceInput = {
	/** Placement of watermark on the page. Watermark will be either foreground or background on the page. Default is foreground. */
	appearOnForeground?: boolean;
	/** Percentage value specifying watermark opacity. Specified as an Integer value from 0 to 100. */
	opacity?: number;
};

export type AdobePdfServicesAccessibilityCheckerDone =
	| AdobePdfServicesAccessibilityCheckerDoneInternal
	| AdobePdfServicesExternalstatus;

/** Response in case of 'done' status */
export type AdobePdfServicesAccessibilityCheckerDoneInternal = {
	/** Job Status */
	status?: string | null;
	/** Input PDF file with an attached HTML report detailing the results of the accessibility check. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	asset?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
	/** JSON file containing detailed information and findings from the accessibility evaluation. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	report?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
};

export type AdobePdfServicesAccessibilityCheckerJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesAccessibilityCheckerDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesAddWatermarkJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesAssetMetadata = {
	/** Technical Account ID or User ID with access to blob. */
	entity?: string | null;
	/** The size of the Resource in bytes. This value helps in making range requests. */
	size?: number | null;
	/** The content type of the file. For e.g: application/pdf. */
	type?: string | null;
};

export type AdobePdfServicesAutoTagPDFDone =
	| AdobePdfServicesAutoTagPDFDoneInternal
	| AdobePdfServicesAutoTagPDFDoneExternal;

export type AdobePdfServicesAutoTagPDFDoneExternal =
	| AdobePdfServicesAutoTagPDFDoneExternalWithoutOutput
	| AdobePdfServicesExternal;

/** Response in case of 'done' status when ouput uri is not passed in the request */
export type AdobePdfServicesAutoTagPDFDoneExternalWithoutOutput = {
	/** Job Status */
	status?: string | null;
	resource?: AdobePdfServicesResponseAssetZip | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesAutoTagPDFDoneInternal = {
	/** Job Status */
	status?: string | null;
	/** Asset of tagged pdf file. Details of output asset document. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	'tagged-pdf'?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
	/** Asset of accessibility auto-tag report. Details of output asset document. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	report?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
};

export type AdobePdfServicesAutoTagPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesAutoTagPDFDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesCombinePDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesCompressPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesCreatePDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesDocumentGenerationJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesElectronicSealPDFDone =
	| AdobePdfServicesElectronicSealPDFDoneInternal
	| AdobePdfServicesElectronicSealPDFDoneExternal;

export type AdobePdfServicesElectronicSealPDFDoneExternal =
	| AdobePdfServicesElectronicSealPDFDoneExternalWithoutOutput
	| AdobePdfServicesExternal;

/** Response in case of 'done' status */
export type AdobePdfServicesElectronicSealPDFDoneExternalWithoutOutput = {
	/** Job Status */
	status?: string | null;
	asset?: AdobePdfServicesResponseAsset | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesElectronicSealPDFDoneInternal = {
	/** Job Status */
	status?: string | null;
	asset?: AdobePdfServicesResponseAsset | null;
};

export type AdobePdfServicesElectronicSealPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesElectronicSealPDFDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesExportPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesExtractPDFDone =
	| AdobePdfServicesExtractPDFDoneInternal
	| AdobePdfServicesExtractPDFDoneExternal;

export type AdobePdfServicesExtractPDFDoneExternal =
	| AdobePdfServicesExtractPDFDoneExternalWithoutOutput
	| AdobePdfServicesExternal;

/** Response in case of 'done' status when ouput uri is not passed in the rquest */
export type AdobePdfServicesExtractPDFDoneExternalWithoutOutput = {
	/** Job Status */
	status?: string | null;
	resource?: AdobePdfServicesResponseAssetZip | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesExtractPDFDoneInternal = {
	/** Job Status */
	status?: string | null;
	/** Asset of json file containig extracted content of pdf file. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	content?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
	/** Asset of zip file containg generated resources from extract operation. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	resource?: {
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	} | null;
};

export type AdobePdfServicesExtractPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesExtractPDFDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesGetFormDataJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesGetPresignedUrl = {
	/** The size of the Resource in bytes. This value helps in making range requests. */
	size?: number | null;
	/** The media type of the Resource. */
	type?: string | null;
};

export type AdobePdfServicesHtmlToPdfJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesLinearizePDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesOCRJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

/** Response in case of 'done' status */
export type AdobePdfServicesPDFPropertiesDone = {
	/** Job Status */
	status?: string | null;
	/** Json containing metadata information about pdf document such as the title, the fonts used, and security settings. */
	metadata?: {
		/** Details like page count, pdf version, number of times PDF is edited, if it is a XFA, has form fields etc. */
		document?: {
			/** Document is based on the XFA (Extensible Forms Architecture) format or not */
			is_XFA?: boolean | null;
			/** If the file contains any form fields. */
			has_acroform?: boolean | null;
			/** Size of input PDF file. */
			file_size?: string | null;
			/** Document contains embedded files or not. */
			has_embedded_files?: boolean | null;
			/** Number of times the file is edited and saved. */
			incremental_save_count?: number | null;
			/** Document has been digitally signed with a certifying signature or not. */
			is_certified?: boolean | null;
			/** If the PDF file is digitally signed. */
			is_signed?: boolean | null;
			/** If the file is encrypted. */
			is_encrypted?: boolean | null;
			/** If it is a linearized PDF file that makes viewing faster over the Internet. */
			is_linearized?: boolean | null;
			/** If it is a portfolio PDF - multiple documents are packaged together into one PDF File. */
			is_portfolio?: boolean | null;
			/** If it is a tagged PDF. */
			is_tagged?: boolean | null;
			/** If it is a Fully Tagged PDF file. */
			is_FTPDF?: boolean | null;
			/** Number of pages in file. */
			page_count?: number | null;
			/** PDF version of the document. */
			pdf_version?: string | null;
			/** Returns the pdfa compliance level for the input file */
			pdfa_compliance_level?: string | null;
			/** Returns the pdfe compliance level for the input file */
			pdfe_compliance_level?: string | null;
			/** Returns the pdfua compliance level for the input file */
			pdfua_compliance_level?: string | null;
			/** Returns the pdfvt compliance level for the input file */
			pdfvt_compliance_level?: string | null;
			/** Returns the pdfx compliance level for the input file */
			pdfx_compliance_level?: string | null;
			/** Tag describing list of fonts in input pdf */
			fonts?: Array<{
				/** Font technology (type) - eg. Type 1, TrueType, OpenType */
				font_type?: string | null;
				/** Font's family name. Example - For font "Times Bold Italic", family name is "Times" */
				family_name?: string | null;
				/** The PostScript name of the font */
				name?: string | null;
			}> | null;
			/** Tag describing properties. */
			XMP?: string | null;
			/** Information related to file */
			info_dict?: {
				/** Date of file creation. */
				CreationDate?: string | null;
				/** The one by which the PDF is created. Eg. Adobe Acrobat 21.5. */
				Creator?: string | null;
				/** Date when the file is last modified. */
				ModDate?: string | null;
				/** By which we get PDF for example Adobe Acrobat 21.5 Image Conversion Plug-in. */
				Producer?: string | null;
				/** The one who created the PDF. */
				Author?: string | null;
				/** Title of PDF if there. */
				Title?: string | null;
			} | null;
		} | null;
		/** Details related to encryption if it is an encrypted PDF like encrypted for metadata, file attachments, permissions for copying, editing, printing etc. */
		security_info?: {
			/** Password, encryption algorithm related information. */
			encryption?: {
				/** Encryption algorithm used like AES */
				algorithm?: string | null;
				/** The number of bits in a key used by a cryptographic algorithm. */
				bit_length?: number | null;
				/** If the PDF is encrypted only for file attachments. */
				encrypt_attachments_only?: boolean | null;
				/** If the PDF is encrypted for metadata. */
				encrypt_metadata?: boolean | null;
				/** If the file has a password for any permissions ( like to edit, copy etc) */
				has_owner_password?: boolean | null;
				/** If the file has a password to open it. */
				has_user_password?: boolean | null;
			} | null;
			/** Permission settings include restricting printing, content copying, editing, page extracting, commenting, etc in the PDF */
			permissions?: {
				/** Whether or not the file will be exposed to a screen reader. */
				assistive_technology?: boolean | null;
				/** Permission for filling in form fields. */
				form_filling?: boolean | null;
				/** Permission for copying the content of file. */
				copying?: boolean | null;
				/** Permission for extracting pages. */
				page_extraction?: boolean | null;
				/** Permission for adding or inserting pages. */
				document_assembly?: boolean | null;
				/** Permission to add comments to file. */
				commenting?: boolean | null;
				/** Permission for printing the file. */
				printing?: string | null;
				/** Permission for editing the content in file. */
				editing?: boolean | null;
			} | null;
		} | null;
		/** Json array consisting page level properties */
		pages?: Array<{
			/** Page number starting from 0. */
			page_number?: number | null;
			/** If the page is scanned or not. */
			is_scanned?: boolean | null;
			/** If the page has structure/tagging. */
			has_structure?: boolean | null;
			/** Dimension of the page. */
			height?: number | null;
			/** Dimension of the page. */
			width?: number | null;
			content?: {
				/** If it is an empty/blank page. */
				is_empty?: boolean | null;
				/** If the page has any images. */
				has_images?: boolean | null;
				/** Number of images in that page. */
				number_of_images?: number | null;
				/** If the page consists only images. */
				only_images?: boolean | null;
				/** If the pages has any text. */
				has_text?: boolean | null;
			} | null;
		}> | null;
	} | null;
};

export type AdobePdfServicesPDFPropertiesJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesPDFPropertiesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesPDFTOImageDoneExternal =
	| AdobePdfServicesPDFTOImageDoneExternalWithoutOutput
	| AdobePdfServicesExternal;

/** Response in case of 'done' status when ouput uri is not passed in the rquest */
export type AdobePdfServicesPDFTOImageDoneExternalWithoutOutput = {
	/** Job Status */
	status?: string | null;
	assetList?: AdobePdfServicesResponseAssetZip | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesPDFTOImageDoneInternal = {
	/** Job Status */
	status?: string | null;
	/** List of assets. Details of output asset document. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetList?: Array<{
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	}> | null;
};

export type AdobePdfServicesPDFTOImageJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesPDFToImageDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesPDFToImageDone =
	| AdobePdfServicesPDFTOImageDoneInternal
	| AdobePdfServicesPDFTOImageDoneExternal;

export type AdobePdfServicesPDFToMarkdownJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesPageManipulationJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesProtectPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesRemoveProtectionJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesSetFormDataJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesDone
	| AdobePdfServicesFailed;

export type AdobePdfServicesSplitPDFJobStatus =
	| AdobePdfServicesInprogress
	| AdobePdfServicesSplitpdfdone
	| AdobePdfServicesFailed;

export type AdobePdfServicesDone =
	| AdobePdfServicesInternal
	| AdobePdfServicesExternalstatus;

/** Response in case of 'done' status using signed urls */
export type AdobePdfServicesExternal = {
	/** Job Status */
	status?: string | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesExternaldonewithoutoutput = {
	/** Job Status */
	status?: string | null;
	asset?: AdobePdfServicesResponseAsset | null;
};

export type AdobePdfServicesExternalstatus =
	| AdobePdfServicesExternaldonewithoutoutput
	| AdobePdfServicesExternal;

/** Response in case of 'failed' status */
export type AdobePdfServicesFailed = {
	/** Job Status */
	status?: string | null;
	error?: {
		/** Http status code returned by the service */
		status?: number | null;
		/** The string containing the code field. code is the Mnemonic returned by service in case of any failure. The below list is extendable and going forward the error codes can become more specific. */
		code?: string | null;
		/** An English language string that contains more information about the error. <table><tr><th>status</th><th>code</th><th>message</th></tr><tr><td>400</td><td>CORRUPT_DOCUMENT</td><td>For $(format) mime-type The input file appears to be corrupted and cannot be… */
		message?: string | null;
	} | null;
};

/** Response in case of 'in progress' status */
export type AdobePdfServicesInprogress = {
	/** Job Status */
	status?: string | null;
};

/** Response in case of 'done' status */
export type AdobePdfServicesInternal = {
	/** Job Status */
	status?: string | null;
	asset?: AdobePdfServicesResponseAsset | null;
};

/** Details of output asset document. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
export type AdobePdfServicesResponseAsset = {
	/** metadata details of output asset. */
	metadata?: {
		/** The size of the Resource in bytes. This value helps in making range requests. */
		size?: number | null;
		/** The media type of the Resource. */
		type?: string | null;
	} | null;
	/** An asset ID identifying an asset that is globally unique and never reused. */
	assetID?: string | null;
};

/** Details of output asset document in zip format. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
export type AdobePdfServicesResponseAssetZip = {
	/** metadata details of output asset. */
	metadata?: {
		/** The size of the Resource in bytes. This value helps in making range requests. */
		size?: number | null;
		/** The media type of the Resource. */
		type?: string | null;
	} | null;
	/** An asset ID identifying an asset that is globally unique and never reused. */
	assetID?: string | null;
};

export type AdobePdfServicesSplitpdfdone =
	| AdobePdfServicesSplitpdfdoneInternal
	| AdobePdfServicesSplitpdfdoneExternal;

export type AdobePdfServicesSplitpdfdoneExternal =
	| AdobePdfServicesSplitpdfdoneWithoutOutput
	| AdobePdfServicesExternal;

/** Response in case of 'done' status */
export type AdobePdfServicesSplitpdfdoneInternal = {
	/** Job Status */
	status?: string | null;
	/** List of assets. For more details <a href = 'https://developer.adobe.com/document-services/docs/apis/#tag/Assets'> click here </a>. */
	assetList?: Array<{
		/** metadata details of output asset. */
		metadata?: {
			/** The size of the Resource in bytes. This value helps in making range requests. */
			size?: number | null;
			/** The media type of the Resource. */
			type?: string | null;
		} | null;
		/** An asset ID identifying an asset that is globally unique and never reused. */
		assetID?: string | null;
		/** The URL used to download the Resource directly to the cloud provider. */
		downloadUri?: string | null;
	}> | null;
};

/** Response in case of 'done' status when ouput uri is not passed in the rquest */
export type AdobePdfServicesSplitpdfdoneWithoutOutput = {
	/** Job Status */
	status?: string | null;
	asset?: AdobePdfServicesResponseAssetZip | null;
};

export type AdobePdfServicesOperationInputs = {
	'accessibilityChecker.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'accessibilityChecker.submit': {
		job:
			| AdobePdfServicesAccessibilityCheckerInternalInput
			| AdobePdfServicesAccessibilityCheckerExternalInput;
	};
	'addWatermark.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'addWatermark.submit': {
		job:
			| AdobePdfServicesAddWatermarkInternalInput
			| AdobePdfServicesAddWatermarkExternalInput;
	};
	'assets.delete': {
		assetId: string;
	};
	'assets.download': {
		assetId: string;
	};
	'assets.get': {
		assetId: string;
	};
	'assets.getMetadata': {
		assetId: string;
	};
	'assets.upload': {
		mediaType: string;
		/** The file to upload. */
		file: FileInput;
	};
	'autoTag.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'autoTag.submit': {
		job:
			| AdobePdfServicesAutoTagPDFInternalInput
			| AdobePdfServicesAutoTagPDFExternalInput;
	};
	'combinePdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'combinePdf.submit': {
		job:
			| AdobePdfServicesCombinePDFInternalInput
			| AdobePdfServicesCombinePDFExternalInput;
	};
	'compressPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'compressPdf.submit': {
		job:
			| AdobePdfServicesCompressPDFInternalInput
			| AdobePdfServicesCompressPDFExternalInput;
	};
	'createPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'createPdf.submit': {
		job:
			| AdobePdfServicesCreatePDFInternalInput
			| AdobePdfServicesCreatePDFExternalInput;
	};
	'documentGeneration.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'documentGeneration.submit': {
		job:
			| AdobePdfServicesDocumentGenerationInternalInput
			| AdobePdfServicesDocumentGenerationExternalInput;
	};
	'electronicSeal.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'electronicSeal.submit': {
		job:
			| AdobePdfServicesElectronicSealInternalInput
			| AdobePdfServicesElectronicSealExternalInput;
	};
	'exportFormData.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'exportFormData.submit': {
		job:
			| AdobePdfServicesGetFormDataInternalInput
			| AdobePdfServicesGetFormDataExternalInput;
	};
	'exportPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'exportPdf.submit': {
		job:
			| AdobePdfServicesExportPDFInternalInput
			| AdobePdfServicesExportPDFExternalInput;
	};
	'extractPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'extractPdf.submit': {
		job:
			| AdobePdfServicesExtractPDFInternalInput
			| AdobePdfServicesExtractPDFExternalInput;
	};
	'htmlToPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'htmlToPdf.submit': {
		job:
			| AdobePdfServicesHtmlToPdfInternalInput
			| AdobePdfServicesHtmlToPdfExternalInput;
	};
	'importFormData.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'importFormData.submit': {
		job:
			| AdobePdfServicesSetFormDataInternalInput
			| AdobePdfServicesSetFormDataExternalInput;
	};
	'linearizePdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'linearizePdf.submit': {
		job:
			| AdobePdfServicesLinearizePDFInternalInput
			| AdobePdfServicesLinearizePDFExternalInput;
	};
	'ocr.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'ocr.submit': {
		job: AdobePdfServicesOCRInternalInput | AdobePdfServicesOCRExternalInput;
	};
	'pageManipulation.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'pageManipulation.submit': {
		job:
			| AdobePdfServicesPageManipulationInternalInput
			| AdobePdfServicesPageManipulationExternalInput;
	};
	'pdfProperties.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'pdfProperties.submit': {
		job:
			| AdobePdfServicesPDFPropertiesInternalInput
			| AdobePdfServicesPDFPropertiesExternalInput;
	};
	'pdfToImages.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'pdfToImages.submit': {
		job:
			| AdobePdfServicesPDFToImageInternalInput
			| AdobePdfServicesPDFToImageExternalInput;
	};
	'pdfToMarkdown.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'pdfToMarkdown.submit': {
		job:
			| AdobePdfServicesPDFToMarkdownInternalInput
			| AdobePdfServicesPDFToMarkdownExternalInput;
	};
	'protectPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'protectPdf.submit': {
		job:
			| AdobePdfServicesProtectPDFInternalInput
			| AdobePdfServicesProtectPDFExternalInput;
	};
	'removeProtection.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'removeProtection.submit': {
		job:
			| AdobePdfServicesRemoveProtectionInternalInput
			| AdobePdfServicesRemoveProtectionExternalInput;
	};
	'splitPdf.getStatus': {
		/** Job ID of the request */
		jobID: string;
	};
	'splitPdf.submit': {
		job:
			| AdobePdfServicesSplitPDFInternalInput
			| AdobePdfServicesSplitPDFExternalInput;
	};
};

export type AdobePdfServicesOperationOutputs = {
	'accessibilityChecker.getStatus': AdobePdfServicesAccessibilityCheckerJobStatus;
	'accessibilityChecker.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'addWatermark.getStatus': AdobePdfServicesAddWatermarkJobStatus;
	'addWatermark.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'assets.delete': {
		/** AdobePdfServices accepted the call; it answered with no body. */
		success: true;
	};
	'assets.download': FileOutput;
	'assets.get': AdobePdfServicesGetPresignedUrl;
	'assets.getMetadata': AdobePdfServicesAssetMetadata;
	'assets.upload': {
		assetID?: string | null;
	};
	'autoTag.getStatus': AdobePdfServicesAutoTagPDFJobStatus;
	'autoTag.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'combinePdf.getStatus': AdobePdfServicesCombinePDFJobStatus;
	'combinePdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'compressPdf.getStatus': AdobePdfServicesCompressPDFJobStatus;
	'compressPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'createPdf.getStatus': AdobePdfServicesCreatePDFJobStatus;
	'createPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'documentGeneration.getStatus': AdobePdfServicesDocumentGenerationJobStatus;
	'documentGeneration.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'electronicSeal.getStatus': AdobePdfServicesElectronicSealPDFJobStatus;
	'electronicSeal.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'exportFormData.getStatus': AdobePdfServicesGetFormDataJobStatus;
	'exportFormData.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'exportPdf.getStatus': AdobePdfServicesExportPDFJobStatus;
	'exportPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'extractPdf.getStatus': AdobePdfServicesExtractPDFJobStatus;
	'extractPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'htmlToPdf.getStatus': AdobePdfServicesHtmlToPdfJobStatus;
	'htmlToPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'importFormData.getStatus': AdobePdfServicesSetFormDataJobStatus;
	'importFormData.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'linearizePdf.getStatus': AdobePdfServicesLinearizePDFJobStatus;
	'linearizePdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'ocr.getStatus': AdobePdfServicesOCRJobStatus;
	'ocr.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'pageManipulation.getStatus': AdobePdfServicesPageManipulationJobStatus;
	'pageManipulation.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'pdfProperties.getStatus': AdobePdfServicesPDFPropertiesJobStatus;
	'pdfProperties.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'pdfToImages.getStatus': AdobePdfServicesPDFTOImageJobStatus;
	'pdfToImages.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'pdfToMarkdown.getStatus': AdobePdfServicesPDFToMarkdownJobStatus;
	'pdfToMarkdown.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'protectPdf.getStatus': AdobePdfServicesProtectPDFJobStatus;
	'protectPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'removeProtection.getStatus': AdobePdfServicesRemoveProtectionJobStatus;
	'removeProtection.submit': {
		jobID?: string | null;
		status?: number | null;
	};
	'splitPdf.getStatus': AdobePdfServicesSplitPDFJobStatus;
	'splitPdf.submit': {
		jobID?: string | null;
		status?: number | null;
	};
};
