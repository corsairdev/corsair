// Generated from Stackby's v1 endpoint reference (https://stackby.com/developers/web/api/getting-started,
// fetched 2026-12-12); stackby-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The source schemas are kept in the manifest.

import type { FileInput } from 'corsair/http';

export type StackbyJsonValue =
	| null
	| boolean
	| number
	| string
	| StackbyJsonValue[]
	| { [key: string]: StackbyJsonValue | undefined };

export const STACKBY_OPERATION_IDS = [
	'fields.create',
	'fields.delete',
	'fields.list',
	'files.upload',
	'rows.createMany',
	'rows.delete',
	'rows.deleteMany',
	'rows.get',
	'rows.list',
	'rows.listRecent',
	'rows.update',
	'rows.updateMany',
	'stacks.create',
	'stacks.delete',
	'stacks.list',
	'tables.create',
	'tables.delete',
	'tables.list',
	'views.list',
	'workspaces.create',
	'workspaces.get',
	'workspaces.list',
] as const;

export type StackbyOperationId = (typeof STACKBY_OPERATION_IDS)[number];

export type StackbyOperationInputs = {
	'fields.create': {
		type:
			| 'shortText'
			| 'longText'
			| 'singleCollaborator'
			| 'multipleCollaborator'
			| 'singleOption'
			| 'multipleOptions'
			| 'attachment'
			| 'checkbox'
			| 'dateAndTime'
			| 'number'
			| 'phoneNumber'
			| 'duration'
			| 'time'
			| 'rating'
			| 'email'
			| 'url'
			| 'barcode'
			| 'formula'
			| 'createdTime'
			| 'updatedTime'
			| 'createdBy'
			| 'updatedBy'
			| 'autoNumber'
			| 'checkList'
			| 'location'
			| 'signatureEndFragment'
			| 'link'
			| 'lookup'
			| 'lookupCount'
			| 'aggregation';
		name: string;
		stackId: string;
		tableId: string;
		viewId: string;
		options?: Array<string>;
		isTimeInclude?: boolean;
		timeFormat?: '12' | '24';
		linkToTableId?: string;
		linkToTableViewId?: string;
		linkColumnId?: string;
		linkedColumnId?: string;
	};
	'fields.delete': {
		stackId: string;
		tableId: string;
		viewId: string;
		columnId: string;
	};
	'fields.list': {
		stackId: string;
		tableId: string;
	};
	'files.upload': {
		stackId: string;
		tableId: string;
		file: FileInput;
	};
	'rows.createMany': {
		stackId: string;
		tableId: string;
		rows: Array<{
			/** Cell values keyed by the exact Stackby column name. Use null to clear a cell. */
			fields: Record<string, StackbyJsonValue>;
		}>;
	};
	'rows.delete': {
		stackId: string;
		tableId: string;
		rowId: string;
	};
	'rows.deleteMany': {
		stackId: string;
		tableId: string;
		rowIds: Array<string>;
	};
	'rows.get': {
		stackId: string;
		tableId: string;
		rowId: string;
	};
	'rows.list': {
		stackId: string;
		tableId: string;
		maxRecord?: number;
		offset?: string;
		viewId?: string;
		rowIds?: Array<string>;
		view?: string;
		filter?: string;
		sort?: Array<{
			field: string;
			direction: 'asc' | 'desc';
		}>;
		pageSize?: number;
		latest?: boolean;
	};
	'rows.listRecent': {
		stackId: string;
		tableId: string;
		viewId: string;
		maxRecord?: number;
	};
	'rows.update': {
		stackId: string;
		tableId: string;
		rowId: string;
		/** Cell values keyed by the exact Stackby column name. Use null to clear a cell. */
		fields: Record<string, StackbyJsonValue> | null;
	};
	'rows.updateMany': {
		stackId: string;
		tableId: string;
		records: Array<{
			id: string;
			/** Cell values keyed by the exact Stackby column name. Use null to clear a cell. */
			field: Record<string, StackbyJsonValue>;
		}>;
	};
	'stacks.create': {
		name: string;
		color?: string;
		icon?: string;
		workspaceId: string;
		skipDefaultColumns?: 'True' | 'False';
	};
	'stacks.delete': {
		stackId: string;
	};
	'stacks.list': {
		workspaceId: string;
	};
	'tables.create': {
		stackId: string;
		name: string;
		type: 'default';
		data?: string;
		copyTableData?: boolean;
		copyTable?: boolean;
	};
	'tables.delete': {
		stackId: string;
		tableId: string;
	};
	'tables.list': {
		stackId: string;
	};
	'views.list': {
		stackId: string;
		tableId: string;
	};
	'workspaces.create': {
		name: string;
	};
	'workspaces.get': {
		workspaceId: string;
	};
	'workspaces.list': {
		workspaceName?: string;
	};
};

type StackbyDocumentedOutputs = {
	'fields.create': {
		columnId?: string | null;
		name?: string | null;
		type?: string | null;
		typeOptions?: Record<string, StackbyJsonValue> | null;
	};
	'fields.delete': Array<{
		columnId?: string | null;
		name?: string | null;
		type?: string | null;
		typeOptions?: Record<string, StackbyJsonValue> | null;
	}>;
	'fields.list': Array<{
		columnId?: string | null;
		name?: string | null;
		type?: string | null;
		typeOptions?: Record<string, StackbyJsonValue> | null;
	}>;
	'files.upload': {
		data?: {
			fileId?: string | null;
			filename?: string | null;
			mimeType?: string | null;
			size?: number | null;
			url?: string | null;
			uploadedAt?: string | null;
		} | null;
		status?: string | null;
	};
	'rows.createMany': {
		data?: {
			rows?: Array<{
				rowId?: string | null;
				fields?: Record<string, StackbyJsonValue> | null;
				createdTime?: string | null;
				lastModifiedTime?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'rows.delete': {
		data?: {
			rowId?: string | null;
			deleted?: boolean | null;
		} | null;
		status?: string | null;
	};
	'rows.deleteMany':
		| Array<Record<string, StackbyJsonValue>>
		| {
				data?: Array<Record<string, StackbyJsonValue>> | null;
				status?: string | null;
		  };
	'rows.get': {
		data?: {
			rowId?: string | null;
			fields?: Record<string, StackbyJsonValue> | null;
			createdTime?: string | null;
			lastModifiedTime?: string | null;
		} | null;
		status?: string | null;
	};
	'rows.list': {
		data?: Array<{
			rowId?: string | null;
			fields?: Record<string, StackbyJsonValue> | null;
			createdTime?: string | null;
			lastModifiedTime?: string | null;
		}> | null;
		status?: string | null;
		offset?: string | null;
	};
	'rows.listRecent':
		| Array<{
				rowId?: string | null;
				fields?: Record<string, StackbyJsonValue> | null;
				createdTime?: string | null;
				lastModifiedTime?: string | null;
		  }>
		| {
				data?: Array<{
					rowId?: string | null;
					fields?: Record<string, StackbyJsonValue> | null;
					createdTime?: string | null;
					lastModifiedTime?: string | null;
				}> | null;
				status?: string | null;
				offset?: string | null;
		  };
	'rows.update': {
		data?: {
			rowId?: string | null;
			fields?: Record<string, StackbyJsonValue> | null;
			createdTime?: string | null;
			lastModifiedTime?: string | null;
		} | null;
		status?: string | null;
	};
	'rows.updateMany':
		| Array<{
				rowId?: string | null;
				fields?: Record<string, StackbyJsonValue> | null;
				createdTime?: string | null;
				lastModifiedTime?: string | null;
		  }>
		| {
				data?: Array<{
					rowId?: string | null;
					fields?: Record<string, StackbyJsonValue> | null;
					createdTime?: string | null;
					lastModifiedTime?: string | null;
				}> | null;
				status?: string | null;
				offset?: string | null;
		  };
	'stacks.create': {
		stack?: Array<{
			id?: string | null;
			stackId?: string | null;
			stackName?: string | null;
			workspaceId?: string | null;
			firstTableId?: string | null;
			firstViewId?: string | null;
		}> | null;
	};
	'stacks.delete': {
		id?: string | null;
		stackId?: string | null;
		stackName?: string | null;
		workspaceId?: string | null;
		firstTableId?: string | null;
		firstViewId?: string | null;
	};
	'stacks.list': {
		data?: Array<{
			id?: string | null;
			stackId?: string | null;
			stackName?: string | null;
			workspaceId?: string | null;
			firstTableId?: string | null;
			firstViewId?: string | null;
		}> | null;
		status?: string | null;
	};
	'tables.create': {
		id?: (string | number) | null;
		tableId?: string | null;
		name?: string | null;
	};
	'tables.delete': {
		id?: (string | number) | null;
		tableId?: string | null;
		name?: string | null;
	};
	'tables.list': Array<{
		id?: (string | number) | null;
		tableId?: string | null;
		name?: string | null;
	}>;
	'views.list': {
		data?: {
			views?: Array<{
				viewId?: string | null;
				name?: string | null;
				type?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'workspaces.create': {
		data?: {
			id?: string | null;
			workspaceId?: string | null;
			name?: string | null;
			planName?: string | null;
		} | null;
		status?: string | null;
	};
	'workspaces.get': {
		data?: {
			id?: string | null;
			workspaceId?: string | null;
			name?: string | null;
			planName?: string | null;
		} | null;
		status?: string | null;
	};
	'workspaces.list': {
		data?: Array<{
			id?: string | null;
			workspaceId?: string | null;
			name?: string | null;
			planName?: string | null;
		}> | null;
		status?: string | null;
	};
};

type StackbyAcceptedResponse = { ok: true; status: number; response?: unknown };

export type StackbyOperationOutputs = {
	[Id in keyof StackbyDocumentedOutputs]:
		| StackbyDocumentedOutputs[Id]
		| StackbyAcceptedResponse;
};
