import type { FileOutput } from 'corsair/http';
// Generated from Documentero's OpenAPI spec (https://raw.githubusercontent.com/documentero/documentero-mcp/4062b1274096fde46cf59fe425e40f654db047cc/src/client/documentero.ts,
// fetched 2026-12-12); documentero-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DocumenteroJsonValue =
	| null
	| boolean
	| number
	| string
	| DocumenteroJsonValue[]
	| { [key: string]: DocumenteroJsonValue | undefined };

export const DOCUMENTERO_OPERATION_IDS = [
	'account.get',
	'documents.generate',
	'templates.getMetadata',
	'templates.list',
] as const;

export type DocumenteroOperationId = (typeof DOCUMENTERO_OPERATION_IDS)[number];

export type DocumenteroOperationInputs = {
	'account.get': Record<string, never>;
	'documents.generate': {
		document: string;
		data: Record<string, DocumenteroJsonValue>;
		format?: 'docx' | 'pdf' | 'xlsx';
		email?: string;
		emailCC?: string;
		emailBCC?: string;
		emailSubject?: string;
		emailMessage?: string;
		emailFooter?: string;
		emailSender?: string;
	};
	'templates.getMetadata': {
		documentId: string;
		format?: 'jsonschema';
	};
	'templates.list': Record<string, never>;
};

type DocumentedOutputs = {
	'account.get': {
		status?: number | null;
		message?: string | null;
		name?: string | null;
	};
	'documents.generate': {
		status?: number | null;
		message?: string | null;
		data?:
			| (
					| string
					| {
							fileName?: string | null;
							fileContent?: string | null;
							fileExtension?: string | null;
							contentType?: string | null;
					  }
			  )
			| null;
	};
	'templates.getMetadata': {
		status?: number | null;
		data?: Array<Record<string, DocumenteroJsonValue>> | null;
		outputFormat?: string | null;
		outputFormats?: Record<string, DocumenteroJsonValue> | null;
		type?: string | string[] | null;
		properties?: Record<string, DocumenteroJsonValue> | null;
		required?: string[] | null;
	};
	'templates.list':
		| Array<{
				label?: string | null;
				value?: string | null;
		  }>
		| {
				status?: number | null;
				data?: Array<{
					label?: string | null;
					value?: string | null;
				}> | null;
		  };
};

export type DocumenteroOperationOutputs = {
	[Id in keyof DocumentedOutputs]: Id extends 'documents.generate'
		? { ok: true; status: number; file?: FileOutput; fileUnavailable?: true }
		: DocumentedOutputs[Id] | { ok: true; status: number };
};
