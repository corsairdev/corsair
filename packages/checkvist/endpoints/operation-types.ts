// Generated from Checkvist's OpenAPI spec (https://checkvist.com/openapi.yaml,
// fetched 2026-12-11); checkvist-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CheckvistJsonValue =
	| null
	| boolean
	| number
	| string
	| CheckvistJsonValue[]
	| { [key: string]: CheckvistJsonValue | undefined };

export const CHECKVIST_OPERATION_IDS = [
	'checklists.create',
	'checklists.delete',
	'checklists.exportMarkdown',
	'checklists.exportOpml',
	'checklists.exportText',
	'checklists.get',
	'checklists.list',
	'checklists.update',
	'notes.create',
	'notes.delete',
	'notes.list',
	'notes.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.import',
	'tasks.importWithFiles',
	'tasks.list',
	'tasks.setRepeat',
	'tasks.setStatus',
	'tasks.update',
	'tasks.updateTags',
	'users.getCurrent',
] as const;

export type CheckvistOperationId = (typeof CHECKVIST_OPERATION_IDS)[number];

/** Representation of the currently logged-in user (id, username, email and profile/settings data). Field set is not part of the stable contract. */
export type CheckvistAuthUser = Record<string, CheckvistJsonValue>;

export type CheckvistChecklist = {
	id?: number | null;
	name?: string | null;
	/** True for a checklist that anyone can read without authentication. */
	public?: boolean | null;
	/** 1 - author, 2 - writer, 3 - reader. */
	role?: number | null;
	/** Time of the last update (includes task updates, excludes comments). See **Timestamp format** in the introduction. */
	updated_at?: string | null;
	/** Total number of leaf tasks. */
	task_count?: number | null;
	/** Number of completed leaf tasks. */
	task_completed?: number | null;
	/** True if the user's access to this list is read-only. */
	read_only?: boolean | null;
	/** True if the user archived this list. */
	archived?: boolean | null;
	/** (JSON only) Map of tag name => isPrivate. */
	tags?: Record<string, boolean> | null;
	/** (JSON only) Comma-separated list of tag names. */
	tags_as_text?: string | null;
};

/** A note (comment) attached to a list item. */
export type CheckvistNote = {
	id?: number | null;
	/** Note text. */
	comment?: string | null;
	/** Containing task ID. */
	task_id?: number | null;
	/** ID of the user who added the note. */
	user_id?: number | null;
	/** Username of the user who added the note. */
	username?: string | null;
	/** Time of the last change. See **Timestamp format** in the introduction. */
	updated_at?: string | null;
	/** Time the note was created. See **Timestamp format** in the introduction. */
	created_at?: string | null;
};

/** A list item. */
export type CheckvistTask = {
	id?: number | null;
	/** Task content. */
	content?: string | null;
	/** 0 - open, 1 - closed, 2 - invalidated. */
	status?: number | null;
	/** Containing checklist ID. */
	checklist_id?: number | null;
	/** Parent task ID. Empty for root-level items in XML, or 0 in JSON. */
	parent_id?: number | null;
	/** Number of notes for this item. */
	comments_count?: number | null;
	/** 1-based position under its parent. */
	position?: number | null;
	/** (JSON only) Optional task priority, 1..9. */
	priority?: number | null;
	/** Due date, when set. */
	due?: string | null;
	/** Present (and `true`) only in the representation of a just-deleted item. */
	deleted?: boolean | null;
	/** (JSON only) IDs of the item's assignees. */
	assignee_ids?: Array<number> | null;
	/** (JSON only) Child task IDs. */
	tasks?: Array<number> | null;
	/** (JSON only) Map of tag name => isPrivate. When modifying an item, both a map and a comma-separated string of tag names are accepted. */
	tags?: Record<string, boolean> | null;
	/** (JSON only) Comma-separated list of tag names. Also accepted when modifying an item. */
	tags_as_text?: string | null;
	/** (JSON only) Text describing the last change, e.g. 'updated by kir'. */
	update_line?: string | null;
	/** (JSON only) Time of the last change. See **Timestamp format** in the introduction. */
	updated_at?: string | null;
	/** (JSON only) When the item was created. See **Timestamp format** in the introduction. */
	created_at?: string | null;
	/** Present when `with_notes` is set. */
	notes?: Array<CheckvistNote> | null;
};

export type CheckvistOperationInputs = {
	'checklists.create': {
		/** Checklist name. `#tags` in the name are recognised as list tags and stripped from the name. */
		name: string;
		/** 0 or 1 (optional). 1 makes the list readable without authentication and indexable by search engines; PRO accounts only. */
		public?: '0' | '1';
		/** Comma-separated list of tags to set on the list (optional). Merged with any `#tags` found in the name. A tag may only contain letters, digits, `_` and `-`; any other character acts as a separator. */
		tags?: string;
	};
	'checklists.delete': {
		checklist_id: number;
	};
	'checklists.exportMarkdown': {
		checklist_id: number;
		/** `opml`, `md`: include item notes. */
		export_notes?: boolean;
		/** `md` only: turn the first N outline levels into markdown headings, 0..6. */
		max_heading?: number;
	};
	'checklists.exportOpml': {
		checklist_id: number;
		/** `opml` only: add the task ID as the `id` attribute of every `<outline>`. */
		export_id?: boolean;
		/** `opml`, `md`: include item notes. */
		export_notes?: boolean;
		/** `opml` only: include the open/closed/invalid status of every item. */
		export_status?: boolean;
		/** `opml` only: include item priority/color. */
		export_color?: boolean;
	};
	'checklists.exportText': {
		checklist_id: number;
	};
	'checklists.get': {
		checklist_id: number;
	};
	'checklists.list': {
		/** If `true`, returns archived lists. */
		archived?: boolean;
		/** Override the sort order. */
		order?: 'id:asc' | 'id:desc' | 'updated_at:asc';
		/** If `true`, runs faster but omits per-list user/task statistics. */
		skip_stats?: boolean;
	};
	'checklists.update': {
		checklist_id: number;
		/** Checklist name. `#tags` in the name are added to the list tags and stripped from the name. */
		name?: string;
		/** 0 or 1 (optional). 1 makes the list readable without authentication and indexable by search engines; PRO accounts only. */
		public?: '0' | '1';
		/** Comma-separated list of tags, replacing the list's current tags. Pass an empty string to remove all tags. Omit the parameter to keep the existing tags unchanged. Can be sent without `checklist[name]`. A tag may only contain letters, digits, `_` and `-`; any other character acts as a separator. */
		tags?: string;
	};
	'notes.create': {
		checklist_id: number;
		task_id: number;
		/** Note text. */
		comment: string;
	};
	'notes.delete': {
		checklist_id: number;
		task_id: number;
		note_id: number;
	};
	'notes.list': {
		checklist_id: number;
		task_id: number;
	};
	'notes.update': {
		checklist_id: number;
		task_id: number;
		note_id: number;
		/** Note text. */
		comment: string;
	};
	'tasks.create': {
		checklist_id: number;
		/** Task text. */
		content: string;
		/** ID of the parent task (optional). */
		parent_id?: number;
		/** Comma-separated list of tags to set on the task. */
		tags?: string;
		/** Due date in Checkvist's smart-syntax format. */
		due_date?: string;
		/** 1-based position (omit to append to the end). */
		position?: number;
		/** Optional priority/color, 0..9. */
		priority?: number;
		/** Task status (optional): 0 open, 1 closed, 2 invalidated. */
		status?: number;
	};
	'tasks.delete': {
		checklist_id: number;
		task_id: number;
	};
	'tasks.get': {
		checklist_id: number;
		task_id: number;
		/** If set, the result includes information about notes added to the items. */
		with_notes?: boolean;
	};
	'tasks.import': {
		/** Target list ID. May also be `tag:tagname` — the first list tagged with `tagname` is used. */
		checklist_id: string | number;
		/** List items to import. */
		import_content: string;
		/** If present */
		import_content_note?: string;
		/** Optional ID of the parent item. */
		parent_id?: number;
		/** If present, recognise smart syntax like ^due, #tags, !3. */
		parse_tasks?: boolean;
		/** Optional 1-based position for the first imported item. */
		position?: number;
		/** Danger: replace the whole content of the list with imported content. */
		replace_existing?: boolean;
		/** 'singleItem' imports all text as one item; any other value separates items by empty lines; unset treats each line as a separate item. */
		separate_with_empty_line?: string;
		/** Optional status for the first imported task: 0, 1 or 2. */
		status?: number;
	};
	'tasks.importWithFiles': {
		/** Target list ID. May also be `tag:tagname` — the first list tagged with `tagname` is used. */
		checklist_id: string | number;
		/** List items to import. */
		import_content: string;
		/** Note on the first imported item. */
		import_content_note?: string;
		/** Optional ID of the parent item. */
		parent_id?: number;
		/** If present, recognise smart syntax like ^due, #tags, !3. */
		parse_tasks?: boolean;
		/** Optional 1-based position for the first imported item. */
		position?: number;
		/** Danger: replace the whole content of the list with imported content. */
		replace_existing?: boolean;
		/** 'singleItem' imports all text as one item; any other value separates items by empty lines; unset treats each line as a separate item. */
		separate_with_empty_line?: string;
		/** Optional status for the first imported task: 0, 1 or 2. */
		status?: number;
		/** Files to attach to the first imported item. Available to Checkvist PRO accounts. */
		files: Array<FileInput>;
	};
	'tasks.list': {
		checklist_id: number;
		/** If set, the result includes information about notes added to the items. */
		with_notes?: boolean;
		/** Override the sort order. */
		order?: 'id:asc' | 'id:desc' | 'updated_at:asc';
	};
	'tasks.setRepeat': {
		checklist_id: number;
		task_id: number;
		period: 'daily' | 'weekly' | 'monthly' | 'yearly';
		/** e.g. 5 in 'repeat every 5 weeks' (optional, default 1). */
		period_count?: number;
		/** Start date for the first repeating due. */
		start_date: string;
		/** End date for the repeating due (optional). */
		end_date?: string;
	};
	'tasks.setStatus': {
		checklist_id: number;
		task_id: number;
		/** The status change to apply. */
		action: 'close' | 'reopen' | 'invalidate';
	};
	'tasks.update': {
		checklist_id: number;
		task_id: number;
		/** If set, the result includes information about notes added to the items. */
		with_notes?: boolean;
		/** New task text. */
		content?: string;
		/** New parent task ID. */
		parent_id?: number;
		/** Comma-separated list of tags to set (replaces the whole set). */
		tags?: string;
		/** Due date in Checkvist's smart-syntax format. */
		due_date?: string;
		/** 1-based position of the task. */
		position?: number;
		/** Optional priority/color, 0..9. */
		priority?: number;
		/** Assignee user IDs (optional). Sent as `task[assignee_ids][]=1&task[assignee_ids][]=2`. */
		assignee_ids?: Array<number>;
		/** If true, recognise ^due and #tags smart syntax in the updated item. */
		parse?: boolean;
	};
	'tasks.updateTags': {
		checklist_id: number;
		task_id: number;
		/** Name of a single tag to remove from the list item. */
		delete_tag?: string;
		/** Space-separated list of tags to set on the item (used only when `delete_tag` is not given). */
		tags?: string;
		/** Optional comma-separated list of extra list item IDs to apply the same change to several items at once. */
		task_ids?: string;
	};
	'users.getCurrent': Record<string, never>;
};

type CheckvistDocumentedOutputs = {
	'checklists.create': CheckvistChecklist;
	'checklists.delete': CheckvistChecklist;
	'checklists.exportMarkdown': {
		/** The response body as text. */
		text: string;
		/** The content type Checkvist answered with. */
		contentType: string | null;
	};
	'checklists.exportOpml': {
		/** The response body as text. */
		text: string;
		/** The content type Checkvist answered with. */
		contentType: string | null;
	};
	'checklists.exportText': {
		/** The response body as text. */
		text: string;
		/** The content type Checkvist answered with. */
		contentType: string | null;
	};
	'checklists.get': CheckvistChecklist;
	'checklists.list': Array<CheckvistChecklist>;
	'checklists.update': CheckvistChecklist;
	'notes.create': CheckvistNote;
	'notes.delete': CheckvistNote;
	'notes.list': Array<CheckvistNote>;
	'notes.update': CheckvistNote;
	'tasks.create': CheckvistTask;
	'tasks.delete': CheckvistTask;
	'tasks.get': Array<CheckvistTask>;
	'tasks.import': Array<CheckvistTask>;
	'tasks.importWithFiles': Array<CheckvistTask>;
	'tasks.list': Array<CheckvistTask>;
	'tasks.setRepeat': CheckvistTask;
	'tasks.setStatus': Array<CheckvistTask>;
	'tasks.update': CheckvistTask;
	'tasks.updateTags': Array<CheckvistTask>;
	'users.getCurrent': CheckvistAuthUser;
};

export type CheckvistOperationOutputs = {
	[Id in keyof CheckvistDocumentedOutputs]:
		| CheckvistDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
