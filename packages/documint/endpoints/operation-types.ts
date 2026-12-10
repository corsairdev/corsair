// Based on Documint's Postman collection (https://documenter.getpostman.com/view/11741160/TVK5cLxQ,
// fetched 2026-12-09); documint-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DocumintJsonValue =
	| null
	| boolean
	| number
	| string
	| DocumintJsonValue[]
	| { [key: string]: DocumintJsonValue | undefined };

export const DOCUMINT_OPERATION_IDS = [
	'documents.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
] as const;

export type DocumintOperationId = (typeof DOCUMINT_OPERATION_IDS)[number];

export type DocumintTemplateFilter = { field: string } & (
	| {
			operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte';
			value: string | number | boolean;
	  }
	| { operator: 'in' | 'notIn'; value: string[] }
	| { operator: 'exists' | 'missing' }
	| { operator: 'regex'; value: string }
);

export type DocumintOperationInputs = {
	'documents.create': {
		/** The Documint template ID. */
		id: string;
		/** Whether to request a preview. */
		preview?: boolean;
		/** Whether to request active-template generation. */
		active?: boolean;
		/** JSON merge data with keys defined by the template. */
		data: Record<string, DocumintJsonValue>;
	};
	'templates.delete': {
		/** The Documint template ID. */
		id: string;
	};
	'templates.get': {
		/** The Documint template ID. */
		id: string;
		/** Comma-separated fields to include. Prefix a field with - to exclude it. */
		select?: string;
	};
	'templates.list': {
		/** Page number, starting at 1. */
		page?: number;
		/** Number of templates per page. Defaults to 100. */
		limit?: number;
		/** Comma-separated field names. Prefix a field with - to sort descending. */
		sort?: string;
		/** Comma-separated fields to include. Prefix a field with - to exclude it. */
		select?: string;
		/** Filter by name, a comma-separated list of names, or /pattern/flags. */
		name?: string;
		/** Comparison, membership, existence and regex filters. */
		filters?: DocumintTemplateFilter[];
	};
	'templates.update': {
		/** The Documint template ID. */
		id: string;
		name?: string;
		isTrashed?: boolean;
	};
};

export type DocumintOperationOutputs = {
	'documents.create': {
		url?: string | null;
		name?: string | null;
		fileExtension?: string | null;
		templateName?: string | null;
		templateId?: string | null;
		timestamp?: number | null;
	};
	'templates.delete':
		| Record<string, DocumintJsonValue>
		| {
				/** Documint accepted the call; it answered with no body. */ success: true;
		  };
	'templates.get': {
		id?: string | null;
		name?: string | null;
		createdAt?: string | null;
	};
	'templates.list': {
		result?: Array<{
			id?: string | null;
			name?: string | null;
			createdAt?: string | null;
		}> | null;
	};
	'templates.update':
		| Record<string, DocumintJsonValue>
		| {
				/** Documint accepted the call; it answered with no body. */ success: true;
		  };
};
