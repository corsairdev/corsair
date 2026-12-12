import type { CorsairEndpoint } from 'corsair/core';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import {
	cloudUrl,
	MAX_RESPONSE_BYTES,
	responseBytes,
	scrubOutput,
	send,
	storedValue,
} from '../client';
import type { DocuWareContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	// An unverified write receipt can contain any sanitized provider response.
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_\[\]-]{1,64}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

// The operation-specific schema validates the JSON only after decoding and redaction.
async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	const text = Buffer.from(bytes).toString('utf8');
	return text.trim() ? JSON.parse(text) : undefined;
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output =
		riskLevel === 'read' ? documented : z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		DocuWareContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid DocuWare input for ${id}. ${issueSummary(valid.error)}`,
			);
		const savedOrigin = await storedValue(() => ctx.keys?.get_api_origin?.());
		const origin = savedOrigin || ctx.options.origin;
		const request = wire(valid.data);
		const response = await send(
			{ key: ctx.key, origin: cloudUrl(origin) },
			request,
		);
		// Both raw and scrubbed values remain untrusted until documented.safeParse below.
		let data: unknown;
		let readable = true;
		try {
			let decoded: unknown;
			if (request.file) {
				const bytes = await responseBytes(response);
				decoded =
					bytes.length > 0
						? toFileOutput(bytes, response.headers.get('Content-Type'), {
								maxBytes: MAX_RESPONSE_BYTES,
							})
						: undefined;
			} else {
				decoded = await decode(response);
			}
			data = request.file ? decoded : scrubOutput(decoded, [ctx.key]);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'DocuWare response exceeds the 25 MiB limit'
						? error.message
						: 'The DocuWare response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable && riskLevel !== 'read') {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, [ctx.key], true) }),
			};
		} else if (data === undefined) {
			throw new Error(`DocuWare ${id} returned an empty response body`);
		} else {
			throw new Error(
				`DocuWare ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const guid = z.uuid();
const documentId = z.int().positive();
const entity = z.looseObject({
	Id: z.union([z.string(), z.int()]).nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
});
const countResult = z.looseObject({
	FileCabinetId: z.string().nullish(),
	OrganizationGuid: z.string().nullish(),
	Group: z
		.array(z.looseObject({ Count: z.int().nonnegative().nullish() }))
		.nullish(),
});
const sections = z.looseObject({ Section: z.array(entity).nullish() });
const userList = z.looseObject({ User: z.array(entity).nullish() });
const groupList = z.looseObject({ Group: z.array(entity).nullish() });
const roleList = z.looseObject({ Role: z.array(entity).nullish() });
const workflowHistory = z.looseObject({
	WorkflowHistory: z.array(entity).nullish(),
	Items: z.array(entity).nullish(),
});
const stamps = z.looseObject({ Stamp: z.array(entity).nullish() });
const indexValues = z.looseObject({
	Field: z
		.array(
			z.looseObject({
				FieldName: z.string().nullish(),
				Item: z.json().nullish(),
			}),
		)
		.nullish(),
});
const organizations = z.looseObject({
	Organization: z.array(entity).nullish(),
});
// DocuWare Platform ServerClient FileCabinet and FileCabinetFieldBase.
// List responses can omit details. Validate supplied fields and retain extensions.
const links = z
	.array(
		z.looseObject({
			rel: z.string().nullish(),
			href: z.string().nullish(),
		}),
	)
	.nullish();
const cabinetField = z.looseObject({
	DBFieldName: z.string().nullish(),
	DisplayName: z.string().nullish(),
	DWFieldType: z.union([z.string(), z.int()]).nullish(),
	DropLeadingBlanks: z.boolean().nullish(),
	DropLeadingZero: z.boolean().nullish(),
	FieldInfoText: z.string().nullish(),
	FixedEntry: z.string().nullish(),
	Length: z.int().nullish(),
	Links: links,
	NotEmpty: z.boolean().nullish(),
	Precision: z.int().nullish(),
	Scope: z.union([z.string(), z.int()]).nullish(),
});
const cabinet = entity.extend({
	Id: z.string().nullish(),
	AddIndexEntriesInUpperCase: z.boolean().nullish(),
	AssignedCabinetId: z.string().nullish(),
	Color: z.string().nullish(),
	Default: z.boolean().nullish(),
	DocumentAuditingEnabled: z.boolean().nullish(),
	ExtendedUserRights: z
		.looseObject({ AllowViewAuditData: z.boolean().nullish() })
		.nullish(),
	Fields: z
		.array(
			cabinetField.extend({
				TableFieldColumns: z.array(cabinetField).nullish(),
				UsedAsDocumentName: z.boolean().nullish(),
			}),
		)
		.nullish(),
	HasFullTextSupport: z.boolean().nullish(),
	IntellixDialogId: z.string().nullish(),
	IsBasket: z.boolean().nullish(),
	Links: links,
	Rights: z.array(z.union([z.string(), z.int()])).nullish(),
	Usable: z.boolean().nullish(),
	VersionHistoryResultListId: z.string().nullish(),
	VersionManagement: z
		.union([z.enum(['Disable', 'Manual', 'Automatic']), z.literal([0, 1, 2])])
		.nullish(),
	WindowsExplorerClientAccess: z.boolean().nullish(),
});
const cabinets = z.looseObject({ FileCabinet: z.array(cabinet).nullish() });
const dialogs = z.looseObject({ Dialog: z.array(entity).nullish() });
const document = z.looseObject({
	Id: z.number().int().nullish(),
	Title: z.string().nullish(),
	Fields: z.array(entity).nullish(),
});
const documentList = z.looseObject({
	Items: z.array(document).nullish(),
	TotalCount: z.number().nullish(),
});
const logicalOperator = z.enum(['And', 'Or']);
const condition = z.strictObject({
	DBName: z.string().min(1),
	Value: z.array(z.string()).min(1),
});
const indexField = z.strictObject({
	FieldName: z.string().min(1),
	Item: z.union([z.string(), z.number(), z.boolean(), z.null()]),
	ItemElementName: z.string().optional(),
});

const operations = {
	'organizations.list': operation(
		'organizations.list',
		'read',
		'List organizations available to the signed-in DocuWare user.',
		z.strictObject({}),
		organizations,
		() => ({ method: 'GET', path: '/DocuWare/Platform/Organizations' }),
	),
	'cabinets.list': operation(
		'cabinets.list',
		'read',
		'List file cabinets and document trays visible to the user for the selected organization.',
		z.strictObject({ organizationId: guid }),
		cabinets,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/FileCabinets',
			query: { OrgId: input.organizationId },
		}),
	),
	'cabinets.get': operation(
		'cabinets.get',
		'read',
		'Retrieve the file cabinet configuration and its available links.',
		z.strictObject({ cabinetId: guid }),
		cabinet,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}',
		}),
	),
	'cabinets.countDocuments': operation(
		'cabinets.countDocuments',
		'read',
		'Count documents through the specified search dialog.',
		z.strictObject({ cabinetId: guid, dialogId: guid }),
		countResult,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Query/CountExpression`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Query/CountExpression',
			query: { DialogId: input.dialogId },
		}),
	),
	'dialogs.list': operation(
		'dialogs.list',
		'read',
		'List file cabinet dialogs and optionally narrow them to a dialog type.',
		z.strictObject({
			cabinetId: guid,
			type: z.enum(['Search', 'Store', 'ResultList', 'Info']).optional(),
		}),
		dialogs,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Dialogs`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}/Dialogs',
			query: { DialogType: input.type },
		}),
	),
	'dialogs.get': operation(
		'dialogs.get',
		'read',
		'Retrieve the field definitions and metadata for a file cabinet dialog.',
		z.strictObject({ cabinetId: guid, dialogId: guid }),
		entity,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Dialogs/${input.dialogId}`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Dialogs/{dialogId}',
		}),
	),
	'documents.list': operation(
		'documents.list',
		'read',
		'Retrieve a page of documents in the specified file cabinet. Use start and limit to page results.',
		z.strictObject({
			cabinetId: guid,
			limit: z.int().min(1).max(1000).optional(),
			start: z.int().nonnegative().optional(),
			fields: z.string().optional(),
		}),
		documentList,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}/Documents',
			query: { Count: input.limit, Start: input.start, Fields: input.fields },
		}),
	),
	'documents.get': operation(
		'documents.get',
		'read',
		'Retrieve one document and the index field values it currently holds.',
		z.strictObject({ cabinetId: guid, documentId: documentId }),
		document,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}',
		}),
	),
	'documents.search': operation(
		'documents.search',
		'read',
		'Search for documents using a file cabinet search dialog and field conditions.',
		z.strictObject({
			cabinetId: guid,
			limit: z.int().min(1).max(1000).optional(),
			start: z.int().nonnegative().optional(),
			fields: z.string().optional(),
			dialogId: guid,
			sortOrder: z.string().optional(),
			Condition: z.array(condition).min(1),
			Operation: logicalOperator,
		}),
		documentList,
		(input) => ({
			method: 'POST',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Query/DialogExpression`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Query/DialogExpression',
			query: {
				Count: input.limit,
				Start: input.start,
				Fields: input.fields,
				DialogId: input.dialogId,
				SortOrder: input.sortOrder,
			},
			body: { Condition: input.Condition, Operation: input.Operation },
		}),
	),
	'documents.searchAcrossCabinets': operation(
		'documents.searchAcrossCabinets',
		'read',
		'Search the primary cabinet and explicitly named additional cabinets in one query.',
		z.strictObject({
			cabinetId: guid,
			dialogId: guid,
			limit: z.int().min(1).max(1000).optional(),
			start: z.int().nonnegative().optional(),
			Condition: z.array(condition).min(1),
			Operation: logicalOperator,
			AdditionalCabinets: z.array(guid).min(1),
			SortOrder: z
				.array(
					z.strictObject({
						Field: z.string().min(1),
						Direction: z.enum(['Asc', 'Desc']),
					}),
				)
				.optional(),
			ForceRefresh: z.boolean().optional(),
			AdditionalResultFields: z.array(z.string().min(1)).optional(),
		}),
		documentList,
		(input) => ({
			method: 'POST',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Query/DialogExpression`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Query/DialogExpression',
			query: {
				DialogId: input.dialogId,
				Count: input.limit,
				Start: input.start,
			},
			body: {
				Condition: input.Condition,
				Operation: input.Operation,
				AdditionalCabinets: input.AdditionalCabinets,
				SortOrder: input.SortOrder,
				ForceRefresh: input.ForceRefresh,
				AdditionalResultFields: input.AdditionalResultFields,
			},
		}),
	),
	'documents.create': operation(
		'documents.create',
		'write',
		'Store an index-only record in the file cabinet.',
		z.strictObject({ cabinetId: guid, Fields: z.array(indexField).min(1) }),
		document,
		(input) => ({
			method: 'POST',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}/Documents',
			body: { Fields: input.Fields },
		}),
	),
	'documents.updateIndex': operation(
		'documents.updateIndex',
		'write',
		'Set the specified document index values.',
		z.strictObject({
			cabinetId: guid,
			documentId: documentId,
			Fields: z.array(indexField).min(1),
		}),
		indexValues,
		(input) => ({
			method: 'PUT',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}/Fields`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}/Fields',
			body: { Field: input.Fields },
		}),
	),
	'documents.delete': operation(
		'documents.delete',
		'destructive',
		'Remove a specified document from the file cabinet.',
		z.strictObject({ cabinetId: guid, documentId: documentId }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}',
		}),
	),
	'sections.list': operation(
		'sections.list',
		'read',
		'List the sections that belong to a specific document.',
		z.strictObject({ cabinetId: guid, documentId: documentId }),
		sections,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Sections`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}/Sections',
			query: { DocId: input.documentId },
		}),
	),
	'sections.get': operation(
		'sections.get',
		'read',
		'Read the metadata for a document section.',
		z.strictObject({ cabinetId: guid, sectionId: guid }),
		entity,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Sections/${input.sectionId}`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Sections/{sectionId}',
		}),
	),
	'sections.delete': operation(
		'sections.delete',
		'destructive',
		'Remove the selected section from its document.',
		z.strictObject({ cabinetId: guid, sectionId: guid }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Sections/${input.sectionId}`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Sections/{sectionId}',
		}),
	),
	'documents.download': operation(
		'documents.download',
		'read',
		'Download a document in its original file format or convert it to PDF.',
		z.strictObject({
			cabinetId: guid,
			documentId: documentId,
			targetFileType: z.enum(['Auto', 'PDF']).optional(),
			keepAnnotations: z.boolean().optional(),
		}),
		FileOutputSchema,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}/FileDownload`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}/FileDownload',
			query: {
				TargetFileType: input.targetFileType,
				KeepAnnotations: input.keepAnnotations,
			},
			file: true,
		}),
	),
	'sections.download': operation(
		'sections.download',
		'read',
		'Download the original bytes of a document section.',
		z.strictObject({ cabinetId: guid, sectionId: guid }),
		FileOutputSchema,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Sections/${input.sectionId}/Data`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Sections/{sectionId}/Data',
			file: true,
		}),
	),
	'sections.downloadThumbnail': operation(
		'sections.downloadThumbnail',
		'read',
		'Download a raster thumbnail for a page in the specified section.',
		z.strictObject({
			cabinetId: guid,
			sectionId: guid,
			page: z.int().nonnegative(),
		}),
		FileOutputSchema,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Rendering/${input.sectionId}/Thumbnail`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Rendering/{sectionId}/Thumbnail',
			query: { Page: input.page },
			file: true,
		}),
	),
	'workflows.listDocumentHistory': operation(
		'workflows.listDocumentHistory',
		'read',
		'List workflows associated with a document in a file cabinet.',
		z.strictObject({ cabinetId: guid, documentId: documentId }),
		workflowHistory,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}/WorkflowHistory`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}/WorkflowHistory',
		}),
	),
	'workflows.listInstanceHistory': operation(
		'workflows.listInstanceHistory',
		'read',
		'Read the recorded steps for the specified workflow instance.',
		z.strictObject({ workflowId: guid, instanceId: guid }),
		workflowHistory,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/Workflows/${input.workflowId}/Instances/${input.instanceId}/History`,
			errorPath:
				'/DocuWare/Platform/Workflows/{workflowId}/Instances/{instanceId}/History',
		}),
	),
	'users.list': operation(
		'users.list',
		'read',
		'List organization users and optionally filter by name or active status.',
		z.strictObject({
			active: z.boolean().optional(),
			name: z.string().optional(),
		}),
		userList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/Users',
			query: { Active: input.active, Name: input.name },
		}),
	),
	'users.get': operation(
		'users.get',
		'read',
		'Look up the organization user with the specified ID.',
		z.strictObject({ userId: guid }),
		entity,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/UserByID',
			query: { userId: input.userId },
		}),
	),
	'roles.listUsers': operation(
		'roles.listUsers',
		'read',
		'List users granted a role, optionally including users granted it through groups.',
		z.strictObject({ roleId: guid, includeGroupUsers: z.boolean().optional() }),
		userList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/RoleUsers',
			query: {
				RoleId: input.roleId,
				IncludeGroupUsers: input.includeGroupUsers,
			},
		}),
	),
	'groups.listUsers': operation(
		'groups.listUsers',
		'read',
		'List user records for members of the selected organization group.',
		z.strictObject({ groupId: guid }),
		userList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/GroupUsers',
			query: { GroupId: input.groupId },
		}),
	),
	'groups.list': operation(
		'groups.list',
		'read',
		'List organization groups and filter by active status or name.',
		z.strictObject({
			active: z.boolean().optional(),
			name: z.string().optional(),
		}),
		groupList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/Groups',
			query: { Active: input.active, Name: input.name },
		}),
	),
	'roles.list': operation(
		'roles.list',
		'read',
		'List organization roles and filter by active status, type, or name.',
		z.strictObject({
			active: z.boolean().optional(),
			name: z.string().optional(),
			type: z.string().optional(),
		}),
		roleList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/Roles',
			query: { Active: input.active, Name: input.name, Type: input.type },
		}),
	),
	'users.listGroups': operation(
		'users.listGroups',
		'read',
		'List groups containing a specified user.',
		z.strictObject({
			userId: guid,
			active: z.boolean().optional(),
			name: z.string().optional(),
		}),
		groupList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/UserGroups',
			query: { UserId: input.userId, Active: input.active, Name: input.name },
		}),
	),
	'users.listRoles': operation(
		'users.listRoles',
		'read',
		'List roles assigned to the named organization user.',
		z.strictObject({
			userId: guid,
			active: z.boolean().optional(),
			name: z.string().optional(),
			type: z.string().optional(),
		}),
		roleList,
		(input) => ({
			method: 'GET',
			path: '/DocuWare/Platform/Organization/UserRoles',
			query: {
				UserId: input.userId,
				Active: input.active,
				Name: input.name,
				Type: input.type,
			},
		}),
	),
	'annotations.list': operation(
		'annotations.list',
		'read',
		'Read the annotation layers for the specified document.',
		z.strictObject({ cabinetId: guid, documentId: documentId }),
		entity,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Documents/${input.documentId}/Annotation`,
			errorPath:
				'/DocuWare/Platform/FileCabinets/{cabinetId}/Documents/{documentId}/Annotation',
		}),
	),
	'stamps.list': operation(
		'stamps.list',
		'read',
		'List stamps available in the selected file cabinet.',
		z.strictObject({ cabinetId: guid }),
		stamps,
		(input) => ({
			method: 'GET',
			path: `/DocuWare/Platform/FileCabinets/${input.cabinetId}/Stamps`,
			errorPath: '/DocuWare/Platform/FileCabinets/{cabinetId}/Stamps',
		}),
	),
} as const;
export const docuwareEndpoints = {
	organizations: { list: operations['organizations.list'].endpoint },
	cabinets: {
		list: operations['cabinets.list'].endpoint,
		get: operations['cabinets.get'].endpoint,
		countDocuments: operations['cabinets.countDocuments'].endpoint,
	},
	dialogs: {
		list: operations['dialogs.list'].endpoint,
		get: operations['dialogs.get'].endpoint,
	},
	documents: {
		list: operations['documents.list'].endpoint,
		get: operations['documents.get'].endpoint,
		search: operations['documents.search'].endpoint,
		searchAcrossCabinets: operations['documents.searchAcrossCabinets'].endpoint,
		create: operations['documents.create'].endpoint,
		updateIndex: operations['documents.updateIndex'].endpoint,
		delete: operations['documents.delete'].endpoint,
		download: operations['documents.download'].endpoint,
	},
	sections: {
		list: operations['sections.list'].endpoint,
		get: operations['sections.get'].endpoint,
		delete: operations['sections.delete'].endpoint,
		download: operations['sections.download'].endpoint,
		downloadThumbnail: operations['sections.downloadThumbnail'].endpoint,
	},
	workflows: {
		listDocumentHistory: operations['workflows.listDocumentHistory'].endpoint,
		listInstanceHistory: operations['workflows.listInstanceHistory'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		listGroups: operations['users.listGroups'].endpoint,
		listRoles: operations['users.listRoles'].endpoint,
	},
	roles: {
		listUsers: operations['roles.listUsers'].endpoint,
		list: operations['roles.list'].endpoint,
	},
	groups: {
		listUsers: operations['groups.listUsers'].endpoint,
		list: operations['groups.list'].endpoint,
	},
	annotations: { list: operations['annotations.list'].endpoint },
	stamps: { list: operations['stamps.list'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const docuwareEndpointSchemas = selectOperations(
	({ input, output }) => ({ input, output }),
);
export const docuwareEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const docuwareEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const docuwareEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
