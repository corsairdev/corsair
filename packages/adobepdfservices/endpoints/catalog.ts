// Generated with endpoints/operation-types.ts from AdobePdfServices's OpenAPI spec:
// one entry per operation in adobepdfservices-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { adobepdfservicesSchemaEntry } from './openapi-schema';
import { createAdobePdfServicesOperation as op } from './operations';

export const adobepdfservicesEndpointsNested = {
	accessibilityChecker: {
		getStatus: op('accessibilityChecker.getStatus'),
		submit: op('accessibilityChecker.submit'),
	},
	addWatermark: {
		getStatus: op('addWatermark.getStatus'),
		submit: op('addWatermark.submit'),
	},
	assets: {
		delete: op('assets.delete'),
		download: op('assets.download'),
		get: op('assets.get'),
		getMetadata: op('assets.getMetadata'),
		upload: op('assets.upload'),
	},
	autoTag: {
		getStatus: op('autoTag.getStatus'),
		submit: op('autoTag.submit'),
	},
	combinePdf: {
		getStatus: op('combinePdf.getStatus'),
		submit: op('combinePdf.submit'),
	},
	compressPdf: {
		getStatus: op('compressPdf.getStatus'),
		submit: op('compressPdf.submit'),
	},
	createPdf: {
		getStatus: op('createPdf.getStatus'),
		submit: op('createPdf.submit'),
	},
	documentGeneration: {
		getStatus: op('documentGeneration.getStatus'),
		submit: op('documentGeneration.submit'),
	},
	electronicSeal: {
		getStatus: op('electronicSeal.getStatus'),
		submit: op('electronicSeal.submit'),
	},
	exportFormData: {
		getStatus: op('exportFormData.getStatus'),
		submit: op('exportFormData.submit'),
	},
	exportPdf: {
		getStatus: op('exportPdf.getStatus'),
		submit: op('exportPdf.submit'),
	},
	extractPdf: {
		getStatus: op('extractPdf.getStatus'),
		submit: op('extractPdf.submit'),
	},
	htmlToPdf: {
		getStatus: op('htmlToPdf.getStatus'),
		submit: op('htmlToPdf.submit'),
	},
	importFormData: {
		getStatus: op('importFormData.getStatus'),
		submit: op('importFormData.submit'),
	},
	linearizePdf: {
		getStatus: op('linearizePdf.getStatus'),
		submit: op('linearizePdf.submit'),
	},
	ocr: {
		getStatus: op('ocr.getStatus'),
		submit: op('ocr.submit'),
	},
	pageManipulation: {
		getStatus: op('pageManipulation.getStatus'),
		submit: op('pageManipulation.submit'),
	},
	pdfProperties: {
		getStatus: op('pdfProperties.getStatus'),
		submit: op('pdfProperties.submit'),
	},
	pdfToImages: {
		getStatus: op('pdfToImages.getStatus'),
		submit: op('pdfToImages.submit'),
	},
	pdfToMarkdown: {
		getStatus: op('pdfToMarkdown.getStatus'),
		submit: op('pdfToMarkdown.submit'),
	},
	protectPdf: {
		getStatus: op('protectPdf.getStatus'),
		submit: op('protectPdf.submit'),
	},
	removeProtection: {
		getStatus: op('removeProtection.getStatus'),
		submit: op('removeProtection.submit'),
	},
	splitPdf: {
		getStatus: op('splitPdf.getStatus'),
		submit: op('splitPdf.submit'),
	},
} as const;

export const adobepdfservicesEndpointSchemas = {
	'accessibilityChecker.getStatus': adobepdfservicesSchemaEntry(
		'accessibilityChecker.getStatus',
	),
	'accessibilityChecker.submit': adobepdfservicesSchemaEntry(
		'accessibilityChecker.submit',
	),
	'addWatermark.getStatus': adobepdfservicesSchemaEntry(
		'addWatermark.getStatus',
	),
	'addWatermark.submit': adobepdfservicesSchemaEntry('addWatermark.submit'),
	'assets.delete': adobepdfservicesSchemaEntry('assets.delete'),
	'assets.download': adobepdfservicesSchemaEntry('assets.download'),
	'assets.get': adobepdfservicesSchemaEntry('assets.get'),
	'assets.getMetadata': adobepdfservicesSchemaEntry('assets.getMetadata'),
	'assets.upload': adobepdfservicesSchemaEntry('assets.upload'),
	'autoTag.getStatus': adobepdfservicesSchemaEntry('autoTag.getStatus'),
	'autoTag.submit': adobepdfservicesSchemaEntry('autoTag.submit'),
	'combinePdf.getStatus': adobepdfservicesSchemaEntry('combinePdf.getStatus'),
	'combinePdf.submit': adobepdfservicesSchemaEntry('combinePdf.submit'),
	'compressPdf.getStatus': adobepdfservicesSchemaEntry('compressPdf.getStatus'),
	'compressPdf.submit': adobepdfservicesSchemaEntry('compressPdf.submit'),
	'createPdf.getStatus': adobepdfservicesSchemaEntry('createPdf.getStatus'),
	'createPdf.submit': adobepdfservicesSchemaEntry('createPdf.submit'),
	'documentGeneration.getStatus': adobepdfservicesSchemaEntry(
		'documentGeneration.getStatus',
	),
	'documentGeneration.submit': adobepdfservicesSchemaEntry(
		'documentGeneration.submit',
	),
	'electronicSeal.getStatus': adobepdfservicesSchemaEntry(
		'electronicSeal.getStatus',
	),
	'electronicSeal.submit': adobepdfservicesSchemaEntry('electronicSeal.submit'),
	'exportFormData.getStatus': adobepdfservicesSchemaEntry(
		'exportFormData.getStatus',
	),
	'exportFormData.submit': adobepdfservicesSchemaEntry('exportFormData.submit'),
	'exportPdf.getStatus': adobepdfservicesSchemaEntry('exportPdf.getStatus'),
	'exportPdf.submit': adobepdfservicesSchemaEntry('exportPdf.submit'),
	'extractPdf.getStatus': adobepdfservicesSchemaEntry('extractPdf.getStatus'),
	'extractPdf.submit': adobepdfservicesSchemaEntry('extractPdf.submit'),
	'htmlToPdf.getStatus': adobepdfservicesSchemaEntry('htmlToPdf.getStatus'),
	'htmlToPdf.submit': adobepdfservicesSchemaEntry('htmlToPdf.submit'),
	'importFormData.getStatus': adobepdfservicesSchemaEntry(
		'importFormData.getStatus',
	),
	'importFormData.submit': adobepdfservicesSchemaEntry('importFormData.submit'),
	'linearizePdf.getStatus': adobepdfservicesSchemaEntry(
		'linearizePdf.getStatus',
	),
	'linearizePdf.submit': adobepdfservicesSchemaEntry('linearizePdf.submit'),
	'ocr.getStatus': adobepdfservicesSchemaEntry('ocr.getStatus'),
	'ocr.submit': adobepdfservicesSchemaEntry('ocr.submit'),
	'pageManipulation.getStatus': adobepdfservicesSchemaEntry(
		'pageManipulation.getStatus',
	),
	'pageManipulation.submit': adobepdfservicesSchemaEntry(
		'pageManipulation.submit',
	),
	'pdfProperties.getStatus': adobepdfservicesSchemaEntry(
		'pdfProperties.getStatus',
	),
	'pdfProperties.submit': adobepdfservicesSchemaEntry('pdfProperties.submit'),
	'pdfToImages.getStatus': adobepdfservicesSchemaEntry('pdfToImages.getStatus'),
	'pdfToImages.submit': adobepdfservicesSchemaEntry('pdfToImages.submit'),
	'pdfToMarkdown.getStatus': adobepdfservicesSchemaEntry(
		'pdfToMarkdown.getStatus',
	),
	'pdfToMarkdown.submit': adobepdfservicesSchemaEntry('pdfToMarkdown.submit'),
	'protectPdf.getStatus': adobepdfservicesSchemaEntry('protectPdf.getStatus'),
	'protectPdf.submit': adobepdfservicesSchemaEntry('protectPdf.submit'),
	'removeProtection.getStatus': adobepdfservicesSchemaEntry(
		'removeProtection.getStatus',
	),
	'removeProtection.submit': adobepdfservicesSchemaEntry(
		'removeProtection.submit',
	),
	'splitPdf.getStatus': adobepdfservicesSchemaEntry('splitPdf.getStatus'),
	'splitPdf.submit': adobepdfservicesSchemaEntry('splitPdf.submit'),
} satisfies RequiredPluginEndpointSchemas<
	typeof adobepdfservicesEndpointsNested
>;

export const adobepdfservicesEndpointMeta = {
	'accessibilityChecker.getStatus': {
		riskLevel: 'read',
		description: 'Read the PDF accessibility checker job status and result.',
	},
	'accessibilityChecker.submit': {
		riskLevel: 'destructive',
		description:
			'PDF Accessibility Checker Operation. Submitting consumes Adobe Document Transactions.',
	},
	'addWatermark.getStatus': {
		riskLevel: 'read',
		description: 'Read the add watermark job status and result.',
	},
	'addWatermark.submit': {
		riskLevel: 'destructive',
		description:
			'Add Watermark in PDF Document. Submitting consumes Adobe Document Transactions.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description: 'Delete the stored asset from the cloud provider.',
	},
	'assets.download': {
		riskLevel: 'read',
		description:
			'Download up to 25 MiB from Adobe-managed storage by asset ID. The client follows the signed URL internally.',
	},
	'assets.get': {
		riskLevel: 'read',
		description:
			'Get the size and media type of an asset. Use assets.download for file content.',
	},
	'assets.getMetadata': {
		riskLevel: 'read',
		description: 'Get the metadata of the stored temporary asset.',
	},
	'assets.upload': {
		riskLevel: 'write',
		description:
			'Create a short-lived Adobe asset and transfer up to 25 MiB using its internal upload URL.',
	},
	'autoTag.getStatus': {
		riskLevel: 'read',
		description: 'Read the accessibility auto-tag job status and result.',
	},
	'autoTag.submit': {
		riskLevel: 'destructive',
		description:
			'PDF Accessibility Auto-Tag Operation. Submitting consumes Adobe Document Transactions.',
	},
	'combinePdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the combine pdf job status and result.',
	},
	'combinePdf.submit': {
		riskLevel: 'destructive',
		description:
			'Combine multiple PDF Files into a single PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'compressPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the compress PDF job status and result.',
	},
	'compressPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Compress a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'createPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the create PDF job status and result.',
	},
	'createPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Create PDF document from non PDF document. Submitting consumes Adobe Document Transactions.',
	},
	'documentGeneration.getStatus': {
		riskLevel: 'read',
		description: 'Read the document generation job status and result.',
	},
	'documentGeneration.submit': {
		riskLevel: 'destructive',
		description:
			'Merge Word based templates with input JSON data to create Word and PDF documents. Submitting consumes Adobe Document Transactions.',
	},
	'electronicSeal.getStatus': {
		riskLevel: 'read',
		description: 'Read the electronic seal job status and result.',
	},
	'electronicSeal.submit': {
		riskLevel: 'destructive',
		description:
			'PDF Electronic Seal Operation. Submitting consumes Adobe Document Transactions.',
	},
	'exportFormData.getStatus': {
		riskLevel: 'read',
		description: 'Read the Export PDF Form Data job status and result.',
	},
	'exportFormData.submit': {
		riskLevel: 'destructive',
		description:
			'Export PDF Form Data Operation. Submitting consumes Adobe Document Transactions.',
	},
	'exportPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the export PDF job status and result.',
	},
	'exportPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Export a PDF file into a number of supported formats. Submitting consumes Adobe Document Transactions.',
	},
	'extractPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the extract pdf job status and result.',
	},
	'extractPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Extract content from PDF documents and output it in a structured JSON format, along with tables and figures. Submitting consumes Adobe Document Transactions.',
	},
	'htmlToPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the Html to PDF job status and result.',
	},
	'htmlToPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Convert HTML Resources to a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'importFormData.getStatus': {
		riskLevel: 'read',
		description: 'Read the Import PDF Form Data job status and result.',
	},
	'importFormData.submit': {
		riskLevel: 'destructive',
		description:
			'Import PDF Form Data Operation. Submitting consumes Adobe Document Transactions.',
	},
	'linearizePdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the linearize pdf job status and result.',
	},
	'linearizePdf.submit': {
		riskLevel: 'destructive',
		description:
			'Convert a PDF File to a Linearized or Web Optimized PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'ocr.getStatus': {
		riskLevel: 'read',
		description: 'Read the ocr job status and result.',
	},
	'ocr.submit': {
		riskLevel: 'destructive',
		description:
			'Perform OCR on a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'pageManipulation.getStatus': {
		riskLevel: 'read',
		description: 'Read the page manipulation job status and result.',
	},
	'pageManipulation.submit': {
		riskLevel: 'destructive',
		description:
			'Rotate and delete pages of a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'pdfProperties.getStatus': {
		riskLevel: 'read',
		description: 'Read the PDF properties job status and result.',
	},
	'pdfProperties.submit': {
		riskLevel: 'destructive',
		description:
			'Extract basic information about a PDF document. Submitting consumes Adobe Document Transactions.',
	},
	'pdfToImages.getStatus': {
		riskLevel: 'read',
		description: 'Read the pdf to image job status and result.',
	},
	'pdfToImages.submit': {
		riskLevel: 'destructive',
		description:
			'Convert a PDF file into supported image formats. Submitting consumes Adobe Document Transactions.',
	},
	'pdfToMarkdown.getStatus': {
		riskLevel: 'read',
		description: 'Read the PDF to markdown job status and result.',
	},
	'pdfToMarkdown.submit': {
		riskLevel: 'destructive',
		description:
			'Extract content from PDF documents and output it in a markdown format, along with tables and figures. Submitting consumes Adobe Document Transactions.',
	},
	'protectPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the protect pdf job status and result.',
	},
	'protectPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Add encryption and/or restrict permissions on a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'removeProtection.getStatus': {
		riskLevel: 'read',
		description: 'Read the remove protection job status and result.',
	},
	'removeProtection.submit': {
		riskLevel: 'destructive',
		description:
			'Remove password protection from a PDF File. Submitting consumes Adobe Document Transactions.',
	},
	'splitPdf.getStatus': {
		riskLevel: 'read',
		description: 'Read the split pdf job status and result.',
	},
	'splitPdf.submit': {
		riskLevel: 'destructive',
		description:
			'Split a PDF File into multiple PDF Files. Submitting consumes Adobe Document Transactions.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof adobepdfservicesEndpointsNested
>;
