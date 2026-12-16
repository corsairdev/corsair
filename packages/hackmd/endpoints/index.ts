import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { HackmdContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		HackmdContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Hackmd input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Hackmd response'
					: 'Invalid Hackmd response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const permission = z.enum(['owner', 'signed_in', 'guest']);
const note = z.object({
	id,
	title: z.string(),
	tags: z.array(z.string()).optional(),
	lastChangedAt: z.number().optional(),
	publishedAt: z.number().nullish(),
	readPermission: permission,
	writePermission: permission,
	revision: z.number().nullish(),
});
const created = z.union([
	note,
	z.object({ note, error: z.string().transform(() => true) }),
]);
const folder = z.object({
	id,
	name: z.string(),
	parentFolderId: id.nullish(),
	description: z.string().nullish(),
	createdAt: z.number().optional(),
	updatedAt: z.number().optional(),
	isPinned: z.boolean().optional(),
});
const team = z.object({ id, name: z.string(), path: z.string() });
const version = z.object({
	id,
	name: z.string().nullish(),
	created_at: z.string(),
	description: z.string().nullish(),
});

const operations = {
	'account.me': operation(
		'read',
		'Read account status',
		z.strictObject({}),
		z.object({ id, upgraded: z.boolean() }),
		(fields) => ({ method: 'GET', path: `/v1/me`, fields }),
	),
	'teams.list': operation(
		'read',
		'List teams',
		z.strictObject({}),
		z.array(team),
		(fields) => ({ method: 'GET', path: `/v1/teams`, fields }),
	),
	'folders.list': operation(
		'read',
		'List personal folders',
		z.strictObject({}),
		z.array(folder),
		(fields) => ({ method: 'GET', path: `/v1/folders`, fields }),
	),
	'folders.get': operation(
		'read',
		'Get a folder',
		z.strictObject({ folderId: id }),
		folder,
		({ folderId, ...fields }) => ({
			method: 'GET',
			path: `/v1/folders/${folderId}`,
			fields,
		}),
	),
	'folders.create': operation(
		'write',
		'Create a personal folder',
		z.strictObject({
			name: z.string().trim().min(1),
			description: z.string().optional(),
			parentFolderId: id.optional(),
		}),
		folder,
		(fields) => ({ method: 'POST', path: `/v1/folders`, fields }),
	),
	'notes.list': operation(
		'read',
		'List personal note metadata',
		z.strictObject({}),
		z.array(note),
		(fields) => ({ method: 'GET', path: `/v1/notes`, fields }),
	),
	'notes.create': operation(
		'destructive',
		'Create a personal note',
		z.strictObject({
			title: z.string().min(1),
			content: z.string(),
			readPermission: permission,
			writePermission: permission,
			parentFolderId: id.optional(),
			description: z.string().optional(),
			tags: z.array(z.string()).optional(),
		}),
		created,
		(fields) => ({ method: 'POST', path: `/v1/notes`, fields }),
	),
	'teamNotes.list': operation(
		'read',
		'List team note metadata',
		z.strictObject({ teampath: id }),
		z.array(note),
		({ teampath, ...fields }) => ({
			method: 'GET',
			path: `/v1/teams/${teampath}/notes`,
			fields,
		}),
	),
	'teamNotes.create': operation(
		'destructive',
		'Create a team note',
		z.strictObject({
			teampath: id,
			title: z.string().min(1),
			content: z.string(),
			readPermission: permission,
			writePermission: permission,
			parentFolderId: id.optional(),
			description: z.string().optional(),
			tags: z.array(z.string()).optional(),
		}),
		created,
		({ teampath, ...fields }) => ({
			method: 'POST',
			path: `/v1/teams/${teampath}/notes`,
			fields,
		}),
	),
	'notes.get': operation(
		'read',
		'Read note metadata and optional revision',
		z.strictObject({ noteId: id, includeRevision: z.boolean().optional() }),
		note,
		({ noteId, ...fields }) => ({
			method: 'GET',
			path: `/v1/notes/${noteId}`,
			fields,
		}),
	),
	'versions.create': operation(
		'write',
		'Name a saved revision',
		z.strictObject({
			noteId: id,
			name: z.string().trim().min(1).max(80),
			description: z.string().max(500).optional(),
			base: z
				.string()
				.regex(/^(note_content|version:[A-Za-z0-9_-]+)$/)
				.optional(),
		}),
		version,
		({ noteId, ...fields }) => ({
			method: 'POST',
			path: `/v1/notes/${noteId}/versions`,
			fields,
		}),
	),
	'notes.update': operation(
		'destructive',
		'Replace note content',
		z.strictObject({
			noteId: id,
			content: z.string(),
			title: z.string().optional(),
			tags: z.array(z.string()).optional(),
			description: z.string().optional(),
		}),
		z.object({ status: z.literal(202) }),
		({ noteId, ...fields }) => ({
			method: 'PATCH',
			path: `/v1/notes/${noteId}`,
			fields,
			receipt: 202,
		}),
	),
	'folders.rename': operation(
		'destructive',
		'Rename a folder',
		z.strictObject({ folderId: id, name: z.string().trim().min(1) }),
		z.object({ status: z.literal(202) }),
		({ folderId, ...fields }) => ({
			method: 'PATCH',
			path: `/v1/folders/${folderId}`,
			fields,
			receipt: 202,
		}),
	),
	'notes.delete': operation(
		'destructive',
		'Trash a note',
		z.strictObject({ noteId: id }),
		z.object({ status: z.literal(204) }),
		({ noteId, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/notes/${noteId}`,
			fields,
			receipt: 204,
		}),
	),
	'notes.restore': operation(
		'destructive',
		'Restore a trashed note',
		z.strictObject({ noteId: id }),
		z.object({ status: z.literal(204) }),
		({ noteId, ...fields }) => ({
			method: 'PUT',
			path: `/v1/trash/${noteId}/restore`,
			fields,
			receipt: 204,
		}),
	),
};
export const hackmdEndpoints = {
	account: { me: operations['account.me'].endpoint },
	teams: { list: operations['teams.list'].endpoint },
	folders: {
		list: operations['folders.list'].endpoint,
		get: operations['folders.get'].endpoint,
		create: operations['folders.create'].endpoint,
		rename: operations['folders.rename'].endpoint,
	},
	notes: {
		list: operations['notes.list'].endpoint,
		create: operations['notes.create'].endpoint,
		get: operations['notes.get'].endpoint,
		update: operations['notes.update'].endpoint,
		delete: operations['notes.delete'].endpoint,
		restore: operations['notes.restore'].endpoint,
	},
	teamNotes: {
		list: operations['teamNotes.list'].endpoint,
		create: operations['teamNotes.create'].endpoint,
	},
	versions: { create: operations['versions.create'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const hackmdEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const hackmdEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const hackmdEndpointInputSchemas = project('input');
export const hackmdEndpointOutputSchemas = project('output');
