import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { CloudPDFContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST' | 'PUT' | 'PATCH',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		CloudPDFContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid CloudPDF ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid CloudPDF ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: [
			'documents.create',
			'documents.update',
			'files.createVersion',
			'files.completeUpload',
		].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const name = z.string().trim().min(1);
const access = {
	public: z.boolean().optional(),
	search: z.boolean().optional(),
	selection: z.boolean().optional(),
	download: z.enum(['NotAllowed', 'Allowed', 'EmailRequired']).optional(),
};
const info = z.array(z.enum(['email', 'name', 'organization', 'phone']));
const fields = {
	name,
	description: z.string().optional(),
	parentId: id.optional(),
	tags: z.array(name).optional(),
	defaultPermissions: z
		.strictObject({ ...access, info: info.optional() })
		.optional(),
};
const file = z.object({
	id: name,
	status: z.string().min(1),
	documentId: z.string().nullish(),
	size: z.number().nullish(),
	thumbnail: z.string().nullish(),
});
const upload = file.extend({ uploadUrl: z.url({ protocol: /^https$/ }) });
const document = z.object({
	id: name,
	name: z.string(),
	description: z.string().nullish(),
	file: file.nullish(),
	defaultPermissions: z.object({ ...access, info: info.nullish() }).nullish(),
});

const operations = {
	'account.verify': operation(
		'account.verify',
		'GET',
		'/v2/auth',
		z.strictObject({}),
		z.object({ message: z.literal('Authorized'), organizationName: name }),
		'Verify the key and identify the organization.',
	),
	'account.get': operation(
		'account.get',
		'GET',
		'/v2/account',
		z.strictObject({}),
		z.object({
			organizationName: name,
			plan: name,
			allowedMonthlyUploads: z.number(),
			usedMonthlyUploads: z.number(),
			allowedMonthlyViews: z.number(),
			usedMonthlyViews: z.number(),
			allowedStorage: z.number(),
			usedStorage: z.number().nullish(),
		}),
		'Read upload, view and storage quotas.',
	),
	'documents.get': operation(
		'documents.get',
		'GET',
		'/v2/documents/{id}',
		z.strictObject({ id }),
		document,
		'Read current file status and document permissions.',
	),
	'files.get': operation(
		'files.get',
		'GET',
		'/v2/documents/{id}/files/{fileId}',
		z.strictObject({ id, fileId: id }),
		file,
		'Poll a file version for processing status.',
	),
	'documents.create': operation(
		'documents.create',
		'POST',
		'/v2/documents',
		z.strictObject(fields),
		document.extend({ file: upload }),
		'Create a document and obtain a private upload URL.',
	),
	'documents.update': operation(
		'documents.update',
		'PUT',
		'/v2/documents/{id}',
		z.strictObject({
			id,
			...fields,
			name: name.optional(),
			defaultPermissions: z.strictObject({
				...access,
				public: z.boolean(),
				download: access.download.unwrap(),
				info: info.optional(),
			}),
		}),
		document,
		'Update the name, folder, tags or sharing settings of a document.',
	),
	'files.createVersion': operation(
		'files.createVersion',
		'POST',
		'/v2/documents/{id}/files',
		z.strictObject({ id, name }),
		upload,
		'Request a new version and a private upload URL.',
	),
	'files.completeUpload': operation(
		'files.completeUpload',
		'PATCH',
		'/v2/documents/{id}/files/{fileId}',
		z.strictObject({ id, fileId: id, uploadCompleted: z.literal(true) }),
		file,
		'Start processing after the PDF has been uploaded to storage.',
	),
};
export const cloudpdfEndpoints = {
	account: {
		verify: operations['account.verify'].endpoint,
		get: operations['account.get'].endpoint,
	},
	documents: {
		get: operations['documents.get'].endpoint,
		create: operations['documents.create'].endpoint,
		update: operations['documents.update'].endpoint,
	},
	files: {
		get: operations['files.get'].endpoint,
		createVersion: operations['files.createVersion'].endpoint,
		completeUpload: operations['files.completeUpload'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses literal keys. Every operation contributes its own field once.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries cannot tie each ID to its schema pair. Both come from the same entry.
export const cloudpdfEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// Keep each ID's exact risk level. fromEntries widens the values across operations.
export const cloudpdfEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const cloudpdfEndpointInputSchemas = project('input');
export const cloudpdfEndpointOutputSchemas = project('output');
