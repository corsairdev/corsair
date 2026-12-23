import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { EvernoteContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		EvernoteContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Evernote input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const value = await request(
			ctx.key,
			route(parsed.data),
			changing,
			(ctx as EvernoteContext & { _refreshAuth?: () => Promise<string> })
				._refreshAuth,
		);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid Evernote response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

// MCP defines content blocks, while each Evernote tool defines its own structured content.
const result = z.looseObject({
	content: z
		.looseObject({ type: z.string(), text: z.string().optional() })
		.array(),
	structuredContent: z.record(z.string(), z.unknown()).optional(),
	isError: z.boolean().optional(),
});
const text = z.string(),
	id = text.min(1),
	title = id.max(255),
	flag = z.boolean().optional(),
	maxResults = z.int().positive().optional(),
	query = text.optional(),
	sortBy = text.optional(),
	noteId = id,
	taskId = id,
	workspaceId = id,
	notebookId = id;
const status = z.enum(['open', 'completed']),
	priority = z.enum(['high', 'medium', 'low', 'none']);
const date = z.iso.datetime({ offset: true });
const taskQuery = {
	cursor: id.optional(),
	limit: z.int().min(1).max(50).optional(),
	status: status.optional(),
	priority: priority.optional(),
	flagged: flag,
	recurring: flag,
	searchString: query,
	noteId: noteId.optional(),
	dueDate: z
		.strictObject({ from: date.optional(), to: date.optional() })
		.optional(),
};
const taskPatch = {
	taskId,
	label: id.optional(),
	description: text.nullish(),
	flag,
	priority: priority.optional(),
	dueDate: date.nullish(),
	dueDateUIOption: text.optional(),
	idClock: z.int().optional(),
	sortWeight: text.optional(),
	timeZone: text.optional(),
	recurrence: z.looseObject({ frequency: id }).nullish(),
};
const edit = z
	.strictObject({
		noteId,
		title: title.optional(),
		mode: z.enum(['prepend', 'append', 'replace']).optional(),
		content: text.optional(),
		find: id.optional(),
	})
	.refine(
		(a) =>
			(!!a.title || !!a.mode) &&
			!!a.mode === (a.content !== undefined) &&
			(a.mode === 'replace') === (a.find !== undefined),
		{ path: ['mode'] },
	);

const operations = {
	'notes.search': operation(
		z.strictObject({
			query: text,
			ascending: flag,
			clientTimeZone: text.optional(),
			fullBooleanSearch: flag,
			maxResults: z.int().min(1).max(100).optional(),
			sortBy,
			startIndex: z.int().nonnegative().optional(),
		}),
		result,
		'Search by keyword, notebook, tag or date. An empty query lists active notes. Page with startIndex and maxResults.',
		(args) => ({ tool: 'search_notes', args }),
		'read',
	),
	'notes.semanticSearch': operation(
		z.strictObject({
			query: id,
			clientTimeZone: text.optional(),
			keywordSearchFallback: flag,
			maxResults,
		}),
		result,
		'Find notes by meaning. Optionally fall back to keyword search.',
		(args) => ({ tool: 'semantic_search', args }),
		'read',
	),
	'notes.get': operation(
		z.strictObject({ noteId }),
		result,
		'Read a note, its ENML, task IDs and attachment metadata by ID or note link.',
		(args) => ({ tool: 'get_note', args }),
		'read',
	),
	'notes.create': operation(
		z
			.strictObject({
				title,
				tagIds: id.array().optional(),
				notebookId: id.optional(),
				workspaceId: id.optional(),
			})
			.refine((a) => !(a.notebookId && a.workspaceId), {
				path: ['workspaceId'],
			}),
		result,
		'Create an empty note. Add text with notes.edit using the returned noteId.',
		(args) => ({ tool: 'create_note', args }),
		'write',
	),
	'notes.edit': operation(
		edit,
		result,
		'Rename a note or append, prepend or replace an ENML fragment. For replacement, copy an exact unique find string from notes.get.',
		(args) => ({ tool: 'edit_note', args }),
		'write',
	),
	'notes.delete': operation(
		z.strictObject({ noteId }),
		result,
		'Move a note to trash.',
		(args) => ({ tool: 'delete_note', args }),
		'destructive',
	),
	'notes.restore': operation(
		z.strictObject({ noteId }),
		result,
		'Restore a trashed note to its notebook. Find it with the query intrash:true.',
		(args) => ({ tool: 'restore_note', args }),
		'write',
	),
	'notes.move': operation(
		z
			.strictObject({
				noteIds: id.array().min(1).max(5),
				destinationNotebookId: id.optional(),
				destinationWorkspaceId: id.optional(),
			})
			.refine((a) => !!a.destinationNotebookId !== !!a.destinationWorkspaceId, {
				path: ['destinationNotebookId'],
			}),
		result,
		'Move notes to a notebook or space. This can change who sees them.',
		(args) => ({ tool: 'move_notes', args }),
		'destructive',
	),
	'notes.updateTags': operation(
		z
			.strictObject({
				noteIds: id.array().min(1).max(50),
				tagIdsToAdd: id.array().optional(),
				tagIdsToRemove: id.array().optional(),
			})
			.refine((a) => !!(a.tagIdsToAdd?.length || a.tagIdsToRemove?.length), {
				path: ['tagIdsToAdd'],
			}),
		result,
		'Add or remove selected tags without replacing other tags.',
		(args) => ({ tool: 'update_note_tags', args }),
		'write',
	),
	'notebooks.search': operation(
		z.strictObject({ query, maxResults, sortBy, defaultOnly: flag }),
		result,
		'Find notebooks and space IDs by name or list the default notebook.',
		(args) => ({ tool: 'search_notebooks', args }),
		'read',
	),
	'notebooks.create': operation(
		z.strictObject({ name: title, workspaceId: id.optional() }),
		result,
		'Create a notebook in your account or an existing space.',
		(args) => ({ tool: 'create_notebook', args }),
		'write',
	),
	'notebooks.rename': operation(
		z.strictObject({ notebookId, newName: title }),
		result,
		'Rename a notebook found by notebooks.search.',
		(args) => ({ tool: 'rename_notebook', args }),
		'write',
	),
	'notebooks.move': operation(
		z.strictObject({ notebookId, destinationSpaceId: id.nullable() }),
		result,
		'Move a notebook and its notes to a space or use null to remove it from the space. Access may change.',
		(args) => ({ tool: 'move_notebook', args }),
		'destructive',
	),
	'spaces.search': operation(
		z.strictObject({ query, maxResults }),
		result,
		'List spaces or search by name.',
		(args) => ({ tool: 'search_spaces', args }),
		'read',
	),
	'spaces.get': operation(
		z.strictObject({ workspaceId }),
		result,
		'Read a space by the workspaceId returned by spaces.search.',
		(args) => ({ tool: 'get_space', args }),
		'read',
	),
	'spaces.create': operation(
		z.strictObject({ name: title, description: text.optional() }),
		result,
		'Create a private invite-only space.',
		(args) => ({
			tool: 'create_space',
			args: { ...args, type: 'INVITE_ONLY' },
		}),
		'write',
	),
	'spaces.createShared': operation(
		z
			.strictObject({
				name: title,
				description: text.optional(),
				type: z.enum(['DISCOVERABLE', 'OPEN']),
				defaultPrivilege: z
					.enum(['READ', 'EDIT', 'EDIT_AND_MANAGE'])
					.optional(),
			})
			.refine((a) => a.type !== 'OPEN' || !!a.defaultPrivilege, {
				path: ['defaultPrivilege'],
			}),
		result,
		'Create a discoverable or open space. An open space grants joining members the specified privilege.',
		(args) => ({ tool: 'create_space', args }),
		'destructive',
	),
	'tags.search': operation(
		z.strictObject({ query, maxResults, sortBy }),
		result,
		'Find tags by name and list their IDs.',
		(args) => ({ tool: 'search_tags', args }),
		'read',
	),
	'tags.create': operation(
		z.strictObject({ name: title, color: text.optional() }),
		result,
		'Create a new tag.',
		(args) => ({ tool: 'create_tag', args }),
		'write',
	),
	'tags.edit': operation(
		z.strictObject({
			tagId: id,
			name: title.optional(),
			color: text.nullish(),
			parentId: id.nullish(),
		}),
		result,
		'Rename, recolor or move a tag. Pass null to clear its parent or color.',
		(args) => ({ tool: 'edit_tag', args }),
		'write',
	),
	'tasks.search': operation(
		z.strictObject({ ...taskQuery, assigneeScope: text.optional() }),
		result,
		'Search owned and assigned tasks on individual accounts. Pass nextCursor back as cursor.',
		(args) => ({ tool: 'search_tasks', args }),
		'read',
	),
	'tasks.searchAssigned': operation(
		z.strictObject({ ...taskQuery }),
		result,
		'Search tasks assigned to you on business accounts.',
		(args) => ({ tool: 'search_assigned_tasks', args }),
		'read',
	),
	'tasks.get': operation(
		z.strictObject({ taskId }),
		result,
		'Read a task by the ID from a task search or notes.get.',
		(args) => ({ tool: 'get_task', args }),
		'read',
	),
	'tasks.create': operation(
		z.strictObject({
			label: id,
			noteId: id.optional(),
			find: text.optional(),
			mode: text.optional(),
			sortWeight: text.optional(),
			taskGroupNoteLevelId: id.optional(),
		}),
		result,
		'Create a task inside a note. If only the group was created, inspect the note before retrying.',
		(args) => ({ tool: 'create_task', args }),
		'write',
	),
	'tasks.update': operation(
		z.strictObject({ ...taskPatch }),
		result,
		'Edit task details or a recurrence. Pass null to clear description, due date or recurrence.',
		(args) => ({ tool: 'update_task', args }),
		'write',
	),
	'tasks.setStatus': operation(
		z.strictObject({ taskId, status }),
		result,
		'Complete or reopen a task. Completing a recurring task also advances its due date.',
		(args) => ({ tool: 'update_task', args }),
		'write',
	),
	'tasks.delete': operation(
		z.strictObject({ taskId }),
		result,
		'Delete a task. Removing the last task can remove its group from the note.',
		(args) => ({ tool: 'delete_task', args }),
		'destructive',
	),
	'attachments.upload': operation(
		z.strictObject({
			noteId,
			file: FileInputSchema,
			filename: id.optional(),
			mimeType: id.optional(),
			width: z.int().positive().optional(),
			height: z.int().positive().optional(),
			sourceUrl: z.url().optional(),
		}),
		result,
		'Upload and register a file on a note. Insert the returned en-media tag with notes.edit to display it.',
		(args) => ({ tool: 'finalize_attachment', args }),
		'write',
	),
};
export const evernoteEndpoints = {
	notes: {
		search: operations['notes.search'].endpoint,
		semanticSearch: operations['notes.semanticSearch'].endpoint,
		get: operations['notes.get'].endpoint,
		create: operations['notes.create'].endpoint,
		edit: operations['notes.edit'].endpoint,
		delete: operations['notes.delete'].endpoint,
		restore: operations['notes.restore'].endpoint,
		move: operations['notes.move'].endpoint,
		updateTags: operations['notes.updateTags'].endpoint,
	},
	notebooks: {
		search: operations['notebooks.search'].endpoint,
		create: operations['notebooks.create'].endpoint,
		rename: operations['notebooks.rename'].endpoint,
		move: operations['notebooks.move'].endpoint,
	},
	spaces: {
		search: operations['spaces.search'].endpoint,
		get: operations['spaces.get'].endpoint,
		create: operations['spaces.create'].endpoint,
		createShared: operations['spaces.createShared'].endpoint,
	},
	tags: {
		search: operations['tags.search'].endpoint,
		create: operations['tags.create'].endpoint,
		edit: operations['tags.edit'].endpoint,
	},
	tasks: {
		search: operations['tasks.search'].endpoint,
		searchAssigned: operations['tasks.searchAssigned'].endpoint,
		get: operations['tasks.get'].endpoint,
		create: operations['tasks.create'].endpoint,
		update: operations['tasks.update'].endpoint,
		setStatus: operations['tasks.setStatus'].endpoint,
		delete: operations['tasks.delete'].endpoint,
	},
	attachments: { upload: operations['attachments.upload'].endpoint },
};

type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const evernoteEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const evernoteEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const evernoteEndpointInputSchemas = project('input');
export const evernoteEndpointOutputSchemas = project('output');
