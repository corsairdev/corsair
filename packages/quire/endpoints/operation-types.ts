// Generated from Quire's OpenAPI spec (https://github.com/quire-api/quire-api/blob/b9cb2df6cff52ef26dc8095ede7adaf14479e249/dist/swagger.yaml,
// fetched 2026-12-11); quire-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type QuireJsonValue =
	| null
	| boolean
	| number
	| string
	| QuireJsonValue[]
	| { [key: string]: QuireJsonValue | undefined };

export const QUIRE_OPERATION_IDS = [
	'attachments.download',
	'chats.create',
	'chats.createById',
	'chats.delete',
	'chats.deleteById',
	'chats.get',
	'chats.getById',
	'chats.list',
	'chats.listById',
	'chats.restore',
	'chats.restoreById',
	'chats.update',
	'chats.updateById',
	'comments.addEmoji',
	'comments.create',
	'comments.createById',
	'comments.createForChat',
	'comments.createForChatById',
	'comments.delete',
	'comments.get',
	'comments.listByChat',
	'comments.listByChatById',
	'comments.listByTask',
	'comments.listByTaskById',
	'comments.removeEmoji',
	'comments.restore',
	'comments.update',
	'comments.uploadAttachment',
	'dashboards.create',
	'dashboards.createById',
	'dashboards.delete',
	'dashboards.deleteById',
	'dashboards.get',
	'dashboards.getById',
	'dashboards.list',
	'dashboards.listById',
	'dashboards.restore',
	'dashboards.restoreById',
	'dashboards.update',
	'dashboards.updateById',
	'documents.create',
	'documents.createById',
	'documents.delete',
	'documents.deleteById',
	'documents.get',
	'documents.getById',
	'documents.list',
	'documents.listById',
	'documents.restore',
	'documents.restoreById',
	'documents.update',
	'documents.updateById',
	'insights.addField',
	'insights.addFieldById',
	'insights.create',
	'insights.createById',
	'insights.delete',
	'insights.deleteById',
	'insights.get',
	'insights.getById',
	'insights.list',
	'insights.listById',
	'insights.moveField',
	'insights.moveFieldById',
	'insights.removeField',
	'insights.removeFieldById',
	'insights.renameField',
	'insights.renameFieldById',
	'insights.restore',
	'insights.restoreById',
	'insights.run',
	'insights.runById',
	'insights.update',
	'insights.updateById',
	'insights.updateField',
	'insights.updateFieldById',
	'notifications.send',
	'organizations.get',
	'organizations.getById',
	'organizations.list',
	'organizations.update',
	'organizations.updateById',
	'partners.get',
	'partners.list',
	'partners.listById',
	'projects.addApprovalCategory',
	'projects.addApprovalCategoryById',
	'projects.addField',
	'projects.addFieldById',
	'projects.exportCsv',
	'projects.exportCsvById',
	'projects.exportJson',
	'projects.exportJsonById',
	'projects.get',
	'projects.getById',
	'projects.list',
	'projects.listByOrganization',
	'projects.listByOrganizationById',
	'projects.moveField',
	'projects.moveFieldById',
	'projects.removeApprovalCategory',
	'projects.removeApprovalCategoryById',
	'projects.removeField',
	'projects.removeFieldById',
	'projects.renameField',
	'projects.renameFieldById',
	'projects.update',
	'projects.updateApprovalCategory',
	'projects.updateApprovalCategoryById',
	'projects.updateById',
	'projects.updateField',
	'projects.updateFieldById',
	'rateLimits.get',
	'rateLimits.getById',
	'reminders.create',
	'reminders.createById',
	'reminders.createForTaskById',
	'reminders.delete',
	'reminders.get',
	'reminders.listByOwner',
	'reminders.listByOwnerById',
	'reminders.listByTaskById',
	'reminders.update',
	'statuses.create',
	'statuses.createById',
	'statuses.delete',
	'statuses.deleteById',
	'statuses.get',
	'statuses.getById',
	'statuses.list',
	'statuses.listById',
	'statuses.update',
	'statuses.updateById',
	'storage.delete',
	'storage.get',
	'storage.list',
	'storage.listByPrefix',
	'storage.update',
	'sublists.create',
	'sublists.createById',
	'sublists.delete',
	'sublists.deleteById',
	'sublists.get',
	'sublists.getById',
	'sublists.list',
	'sublists.listById',
	'sublists.restore',
	'sublists.restoreById',
	'sublists.update',
	'sublists.updateById',
	'tags.create',
	'tags.createById',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.listById',
	'tags.update',
	'tasks.addTimelog',
	'tasks.addTimelogById',
	'tasks.approve',
	'tasks.approveById',
	'tasks.approveMany',
	'tasks.approveManyById',
	'tasks.create',
	'tasks.createById',
	'tasks.createMany',
	'tasks.createManyById',
	'tasks.createManySubtasksById',
	'tasks.createSubtaskById',
	'tasks.delete',
	'tasks.deleteById',
	'tasks.deleteMany',
	'tasks.deleteManyById',
	'tasks.get',
	'tasks.getById',
	'tasks.listByParent',
	'tasks.listByProjectById',
	'tasks.listByTaskById',
	'tasks.move',
	'tasks.moveById',
	'tasks.moveMany',
	'tasks.moveManyById',
	'tasks.removeTimelog',
	'tasks.removeTimelogById',
	'tasks.restore',
	'tasks.restoreById',
	'tasks.revokeApproval',
	'tasks.revokeApprovalById',
	'tasks.search',
	'tasks.searchByFolder',
	'tasks.searchByFolderById',
	'tasks.searchById',
	'tasks.searchByOrganization',
	'tasks.searchByOrganizationById',
	'tasks.transfer',
	'tasks.transferById',
	'tasks.transferMany',
	'tasks.transferManyById',
	'tasks.update',
	'tasks.updateById',
	'tasks.updateMany',
	'tasks.updateManyById',
	'tasks.updateTimelog',
	'tasks.updateTimelogById',
	'tasks.uploadAttachment',
	'tasks.uploadAttachmentById',
	'users.get',
	'users.getById',
	'users.list',
	'users.listByProject',
	'users.listByProjectById',
] as const;

export type QuireOperationId = (typeof QUIRE_OPERATION_IDS)[number];

export type QuireBulkUpdateTaskItemInput = {
	/** Target task OID. Exactly one of `oid` / `id` must be supplied per item; both or neither is rejected with `400`. If it doesn't match a live task in the project, the item is skipped and its response slot is `null`. */
	oid?: string;
	/** Target task ID, an integer; a `"#42"` string works too. Exactly one of `oid` / `id` must be supplied per item; both or neither is rejected with `400`. If it doesn't match a live task in the project, the item is skipped and its response slot is `null`. */
	id?: number;
	/** (Optional) New task description. An embedded `data:` image is rejected — upload the image as an attachment instead. */
	description?: string;
	/** (Optional) Tags to replace the current tags on this task (OID or name). This replaces all existing tags. To modify incrementally, use `addTags` or `removeTags`. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is… */
	tags?: Array<string>;
	/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
	due?: string;
	/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely (task and subtasks). - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time… */
	peekaboo?: Record<string, QuireJsonValue>;
	/** (Optional) Assignees to remove (OID, ID, or email). Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the parent task). */
	removeAssignees?: Array<string>;
	/** (Optional) Assignees to replace the current assignees (OID, ID, or email). This replaces all existing assignees. To modify incrementally, use `addAssignees` or `removeAssignees`. Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the… */
	assignees?: Array<string>;
	/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
	partner?: string;
	/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
	start?: string;
	/** (Optional) Makes the task repeat, replacing its current recurrence, if any. `null` stops it repeating. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`.… */
	recurrence?: QuireRecurrenceInput;
	/** (Optional) `true` makes this task a section; `false` makes it a normal task. If both `section` and `milestone` are sent, only `section` is applied. */
	section?: boolean;
	/** (Optional) `true` makes this task a milestone; `false` makes it a normal task. Ignored if `section` is sent too. */
	milestone?: boolean;
	/** (Optional) If true, marks this update as performed by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (updated by the authorizing user). In `bulk-update`, each item has its own. */
	asUser?: boolean;
	/** (Optional) Followers to replace the current followers (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: include followers of the parent task - `"app"`: the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` -… */
	followers?: Array<string>;
	/** (Optional) Successors to replace the current successors (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
	successors?: Array<string>;
	/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
	yourField?: Record<string, QuireJsonValue>;
	/** (Optional) Tags to add to this task (OID or name). Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
	addTags?: Array<string>;
	/** (Optional) Tags to remove from this task (OID or name). Tag names are case-insensitive. An unknown tag is rejected with `400`. */
	removeTags?: Array<string>;
	/** (Optional) Assignees to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include all assignees of the parent task Only project members (external-team members included) can be assigned; anyone else is silently left out. An unknown user is rejected with `400`. */
	addAssignees?: Array<string>;
	/** (Optional) Followers to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include followers of the parent task - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL… */
	addFollowers?: Array<string>;
	/** (Optional) Followers to remove (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: remove followers that were inherited from the parent task - `"app"`: the application App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL.… */
	removeFollowers?: Array<string>;
	/** (Optional) Successors to add (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
	addSuccessors?: Array<string>;
	/** (Optional) Successors to remove (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
	removeSuccessors?: Array<string>;
	/** (Optional) New task name. */
	name?: string;
	/** (Optional) New status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Specify 100 to complete the task. Completion… */
	status?: number;
	/** (Optional) Estimated time to complete, in seconds. Must be 0 to 864,000,000 (10,000 days) or `null`. Specify `null` to clear the value. */
	etc?: number;
	/** (Optional) New priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) */
	priority?: -1 | 0 | 1 | 2;
	/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
	sourceRef?: Record<string, Record<string, QuireJsonValue>>;
};

export type QuireChangeInput = {
	/** OID of the task to include or exclude. A task is skipped if it doesn't exist, if it isn't under the sublist's owner, or, for a sublist shared with an external team, if it isn't shared with that team. */
	task: string;
	/** Whether to exclude the task. Default: false (include). */
	exclude?: boolean;
	/** Whether the operation applies only to the specified task. Default: false — the task and all its descendants are included or excluded, and earlier includes or excludes of its descendants are cleared. With true, only the task itself changes; its subtasks keep their current state. */
	single?: boolean;
};

export type QuireCreateTaskBodyInput = {
	/** (Optional) A description of the task. An embedded `data:` image is rejected — upload the image as an attachment instead. */
	description?: string;
	/** (Optional) List of subtasks to create along with this task. Each one, at any depth, costs 1 rate-limit unit and counts toward the per-call cap of 300 tasks and the plan's per-minute limit; see Rate Limits. */
	tasks?: Array<QuireCreateTaskBodyInput>;
	/** (Optional) A list of tag OIDs or names to be added to the new task. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
	tags?: Array<string>;
	/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
	due?: string;
	/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely. - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time string: When to show… */
	peekaboo?: boolean | number | string;
	/** (Optional) A list of user identifiers (OID, ID, or email) to assign this task to. - Use "me" to indicate the current user. - Use "inherit" to include all assignees of the parent task. Only project members (external-team members included) can be assigned; anyone else is silently left out. An… */
	assignees?: Array<string>;
	/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
	partner?: string;
	/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
	start?: string;
	/** (Optional) Makes the task repeat. Omit it for a task that doesn't repeat. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`. Default: never ends. - `weekly`… */
	recurrence?: QuireRecurrenceInput;
	/** (Optional) Whether this task is a section. Default: false. */
	section?: boolean;
	/** (Optional) Whether this task is a milestone. Default: false. */
	milestone?: boolean;
	/** (Optional) If true, marks this task as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). In `bulk-add`, each item has its own. A nested task's `asUser` must match its top-level task's (a… */
	asUser?: boolean;
	/** (Optional) List of user identifiers (OID, ID, or email) who follow this task. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. - Use "me" for the current user. - Use "inherit" to include followers of the parent task. - Use… */
	followers?: Array<string>;
	/** (Optional) List of successor task identifiers (OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
	successors?: Array<string>;
	/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
	yourField?: Record<string, QuireJsonValue>;
	/** The name of the task. */
	name: string;
	/** (Optional) Task status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Default: `0`. */
	status?: number;
	/** (Optional) Estimated time to complete, in seconds: an integer from 0 to 864,000,000 (10,000 days). `null` is the same as leaving it out. */
	etc?: number;
	/** (Optional) Task priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) Default: `0` (Medium). */
	priority?: -1 | 0 | 1 | 2;
	/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
	sourceRef?: Record<string, Record<string, QuireJsonValue>>;
};

export type QuireFieldConditionFormatInput = {
	/** (Value fields, `between`/`notBetween` only) Second operand. For `duration`, must be an integer number of seconds. */
	second?: QuireNumberInput;
	/** Palette color index. Format: two digits `[0-5][0-7]` (first = row 0-5, second = column 0-7). Examples: `00`, `13`, `57`. NOT a CSS hex color. */
	color: string;
	/** (Date fields) Date condition. */
	when?:
		| 'past'
		| 'yesterday'
		| 'today'
		| 'tomorrow'
		| 'upcoming'
		| 'last7d'
		| 'next7d'
		| 'lastWeek'
		| 'thisWeek'
		| 'nextWeek';
	/** (Value fields) Comparison operator. */
	op?: '>=' | '>' | '<=' | '<' | '=' | '!=' | 'between' | 'notBetween';
	/** (Value fields) First operand. For `duration`, must be an integer number of seconds. */
	first?: QuireNumberInput;
};

export type QuireFieldOptionInput = {
	/** (Optional) Palette color index for the option's chip. Format: two digits `[0-5][0-7]` (first = row 0-5, second = column 0-7). Examples: `00`, `13`, `57`. NOT a CSS hex color. If omitted on creation, a color is auto-assigned. */
	color?: string;
	/** Option name, unique within the field, and at most 1,280 characters; otherwise `400`. */
	name: string;
};

export type QuireNumberInput = Record<string, QuireJsonValue>;

export type QuireRecurrenceInput = {
	/** Recurrence frequency. Besides it: - `weekly` needs `byweekday`. - `monthly` needs `bydayno`, or `byweekno` with `byweekday`. - `yearly` needs `bymonth`, plus what `monthly` needs. A property that doesn't apply to `freq` is ignored. Examples: `{"freq": "daily"}` repeats every day; `{"freq":… */
	freq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
	/** Interval between occurrences, a positive integer. For example, `2` with `weekly` means every 2 weeks. Default: `1` when omitted or null. `0` or a negative value is `400`. */
	interval?: number;
	/** Days of the week, as integers where 0=Mon, 1=Tue, …, 6=Sun. - With `weekly`: required, the days it occurs on, as a list (e.g., `[1]`, `[0,3]`). - With `monthly` or `yearly` and `byweekno`: required, a single integer — the day in that week (e.g., `1` for Tuesday), and returned as one too. Ignored… */
	byweekday?: Array<number>;
	/** With `monthly` or `yearly`: the week of the month, `1`–`5`, or `"last"` (also `6`) for the month's last week. Requires `byweekday` for the day in that week. If both `byweekno` and `bydayno` are given, `byweekno` wins. */
	byweekno?: number;
	/** With `monthly` or `yearly`: the day of the month, `1`–`31`. `31`, or `"last"`, means the month's last day, and is returned as `31`. Ignored if `byweekno` is given. */
	bydayno?: number;
	/** With `yearly`: required, the month, `1`–`12` (1 = January). Ignored otherwise. */
	bymonth?: number;
	/** Whether to duplicate subtasks when the task is completed. Default: true. */
	dupsubtasks?: boolean;
	/** With `daily`: whether to repeat relative to the last completion date. Default: `false` when omitted or null. Ignored otherwise. */
	sincelatest?: boolean;
	/** End date for the recurrence (UTC, ISO 8601). If not specified, the series never ends. */
	until?: string;
};

export type QuireReminderLeadInput = {
	/** How many minutes before the fire time to notify — an absolute offset, so 30 stays 30 real minutes wherever the clocks move in between. Exactly one of `minutes` and `days` must be given. An hour is simply 60 minutes: there is no `hours`, and a lead is stored and returned in whichever of the two… */
	minutes?: number;
	/** How many calendar days before the fire time to notify. Unlike `minutes`, this counts *days*, not 24-hour spans, so a lead spanning a daylight-saving transition still notifies at the same wall-clock time. Exactly one of `minutes` and `days` must be given. A week is simply 7 days: there is no `weeks`. */
	days?: number;
	/** (Optional, and only with `days`) The time of day to notify at, as `HH:mm` on a 24-hour clock — `"09:00"`, `"23:30"`. A 12-hour clock is rejected with `400`. Omit it to notify at the fire time's own time of day, which then follows that time if it later moves. The clock is read in the time zone of… */
	at?: string;
};

/** A stored value: any JSON value, such as an object, array, string or number, at most 4 KiB as JSON. `GET /storage/{name}` returns it exactly as `PUT /storage/{name}` stored it. Example: after `PUT /storage/latest` with the body `{"project": "my_project"}`, `GET /storage/latest` returns… */
export type QuireStorageValueInput =
	| (
			| boolean
			| number
			| string
			| Array<QuireJsonValue>
			| Record<string, QuireJsonValue>
	  )
	| null;

export type QuireUpdateFieldOptionInput = {
	/** (Optional) The current name of the option this entry renames to `name`; tasks set to that option get `name` instead. Without it, the entry is the current option of the same `name`, or a new option if there is none. It must name a current option, and no two entries may match the same option (by… */
	from?: string;
	/** (Optional) Palette color index for the option's chip. Format: two digits `[0-5][0-7]` (first = row 0-5, second = column 0-7). Examples: `00`, `13`, `57`. NOT a CSS hex color. If omitted on creation, a color is auto-assigned. */
	color?: string;
	/** Option name, unique within the field, and at most 1,280 characters; otherwise `400`. */
	name: string;
};

export type QuireApproval = {
	/** Timestamp (UTC, ISO 8601) of the last state transition. */
	toggledAt?: string | null;
	/** OID of the user who most recently approved / rejected / requested changes — or, after a revoke rolled that decision back to `awaiting`, the user who revoked it. Omitted after a `request`. For ID-based access, prefer `approverRef`, which returns `{oid, id}`. */
	approver?: string | null;
	/** OID of the user who originally requested approval. Preserved across subsequent approve / reject / change transitions. For ID-based access, prefer `requesterRef`, which returns `{oid, id}`. */
	requester?: string | null;
	/** Requester as `{oid, id}` — same shape as `?return=compact`. Recommended over `requester` for callers using ID-based access. */
	requesterRef?: QuireSimpleEntityWithId | null;
	/** Approver as `{oid, id}` — same shape as `?return=compact`. Recommended over `approver` for callers using ID-based access. Present when `approver` is. */
	approverRef?: QuireSimpleEntityWithId | null;
	/** Identifier of the approval category this approval belongs to. The default category has id `""`. */
	category?: string | null;
	/** Current approval state. Derived from the last POST to `/task/approve/id/{projectId}/{taskId}` (or the OID form): - `awaiting` — `request` was posted (initial or rolled-back). - `approved` — `approve` was posted. - `rejected` — `reject` was posted. - `changes` — `change` (request-for-changes) was… */
	state?: string | null;
};

export type QuireAppvCat = {
	/** Display name. */
	name?: string | null;
	/** Category identifier (URL-safe). The implicit default category has an empty id. */
	id?: string | null;
	/** Users allowed to request approval in this category. - Omitted from the response: anyone can request. - `[]` (empty list): admins only. - List of user OIDs: those specific users. For ID-based access, prefer `claimerRefs`, which returns `{oid, id}` pairs. */
	claimers?: Array<string> | null;
	/** Users allowed to approve, reject, or request changes in this category. - Omitted from the response: anyone can respond. - `[]` (empty list): admins only. - List of user OIDs: those specific users. For ID-based access, prefer `approverRefs`, which returns `{oid, id}` pairs. */
	approvers?: Array<string> | null;
	/** Claimers as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `claimers` for callers using ID-based access. Tri-state semantics match `claimers`: omitted = anyone; `[]` = admins only; list = those specific users. */
	claimerRefs?: Array<QuireSimpleEntityWithId> | null;
	/** Approvers as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `approvers` for callers using ID-based access. Tri-state semantics match `approvers`. */
	approverRefs?: Array<QuireSimpleEntityWithId> | null;
	/** Timestamp (UTC, ISO 8601) when this category was created. */
	createdAt?: string | null;
	/** User who created this category. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireAttachment = {
	/** Where the attachment is stored: `1` Google Drive, `2` Quire storage, `3` OneDrive, `4` Dropbox, `5` Box. */
	type?: number | null;
	/** Absolute URL of this attachment. A file stored in Quire is under `https://quire.io/att/`: to download it with your access token, insert `/api` after the host, e.g., `https://quire.io/api/att/Ta/sdcQOGgeUtyaFFzb9p0IwAgi/qfqVmUtC/image.png` (see Download a file). A file from an external storage,… */
	url?: string | null;
	/** Size of the attachment in bytes. */
	length?: number | null;
	/** File name of the attachment. */
	name?: string | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireChat = {
	/** URL of this chat on the Quire website. */
	url?: string | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name (Markdown supported). */
	name?: string | null;
	/** ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** External team this record is shared with. Omitted if none. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Timestamp (UTC, ISO 8601) when this record was archived. Omitted if not archived. */
	archivedAt?: string | null;
	/** The list of users following this chat channel. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** The list of users who have muted this chat channel and will not receive notifications about it. */
	mutes?: Array<QuireSimpleIdentity> | null;
	/** Users who can see this record, and the only ones it is shown to. - `null` — every member of the owner can see it; `private` tells whether guests and the visitors of a public project or of a share link can too. - `[]` — only the owner's admins can. - a list — only those users can. All three are… */
	members?: Array<QuireSimpleIdentity> | null;
	/** Whether this record is hidden from guests and from the visitors of a public project or of a share link, like a custom field's `private`. Present only when `members` is null and `partner` is null — the one case where it is a choice. A record shared with an external team, with selected members or… */
	private?: boolean | null;
	/** Project this chat channel belongs to. */
	owner?: QuireChatOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireChatOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Type of the owner: `Project`, `Organization`, `Folder`, or `Lot` (a smart folder). */
	type?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireComment = {
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Comment content (Markdown supported). */
	description?: string | null;
	/** Comment content rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Comment content with Markdown removed. */
	descriptionText?: string | null;
	/** Attachments associated with this comment. */
	attachments?: Array<QuireAttachment> | null;
	/** Emoji reactions to this comment, in the order they were first added. Omitted if none. To add or remove the caller's reactions, use `POST /comment/add-emoji/{commentOid}/{emojis}` and `DELETE /comment/remove-emoji/{commentOid}/{emojis}`. */
	emojis?: Array<QuireCommentEmoji> | null;
	/** URL of this comment on the Quire website. */
	url?: string | null;
	/** Timestamp (UTC, ISO 8601) when this comment was last edited. Omitted if never edited. */
	editedAt?: string | null;
	/** Timestamp (UTC, ISO 8601) when this comment was pinned. Omitted if not pinned. */
	pinAt?: string | null;
	/** User who pinned this comment. Omitted if not pinned. */
	pinBy?: QuireSimpleIdentity | null;
	/** User who last edited this comment. Omitted if never edited. */
	editedBy?: QuireSimpleIdentity | null;
	/** Task or chat channel this comment was added to. */
	owner?: QuireCommentOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

/** An emoji reaction to a comment, with the users who reacted with it. */
export type QuireCommentEmoji = {
	/** The emoji, as a Unicode character. To add or remove it, pass this character or its name (see Emojis) to `POST /comment/add-emoji/{commentOid}/{emojis}` or `DELETE /comment/remove-emoji/{commentOid}/{emojis}`. */
	emoji?: string | null;
	/** Users who reacted with this emoji. */
	users?: Array<QuireSimpleIdentity> | null;
};

export type QuireCommentOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** ID of the owner: for a task, its ID (an integer, unique within its project); for a chat channel, its ID (a string). */
	id?: Record<string, QuireJsonValue> | null;
	/** Type of the owner: `Task` or `Chat`. */
	type?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireDashboard = {
	/** URL of this dashboard on the Quire website. */
	url?: string | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name (Markdown supported). */
	name?: string | null;
	/** ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** External team this record is shared with. Omitted if none. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Timestamp (UTC, ISO 8601) when this record was archived. Omitted if not archived. */
	archivedAt?: string | null;
	/** Users who can see this record, and the only ones it is shown to. - `null` — every member of the owner can see it; `private` tells whether guests and the visitors of a public project or of a share link can too. - `[]` — only the owner's admins can. - a list — only those users can. All three are… */
	members?: Array<QuireSimpleIdentity> | null;
	/** Whether this record is hidden from guests and from the visitors of a public project or of a share link, like a custom field's `private`. Present only when `members` is null and `partner` is null — the one case where it is a choice. A record shared with an external team, with selected members or… */
	private?: boolean | null;
	/** Owner this dashboard belongs to. */
	owner?: QuireDashboardOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireDashboardOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Type of the owner: `Project`, `Organization`, `Folder`, or `Lot` (a smart folder). */
	type?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireDoc = {
	/** URL of this document on the Quire website. */
	url?: string | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name (Markdown supported). */
	name?: string | null;
	/** ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** External team this record is shared with. Omitted if none. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Timestamp (UTC, ISO 8601) when this record was archived. Omitted if not archived. */
	archivedAt?: string | null;
	/** The list of users following this document. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** The list of users who have muted this document and will not receive notifications about it. */
	mutes?: Array<QuireSimpleIdentity> | null;
	/** Users who can see this record, and the only ones it is shown to. - `null` — every member of the owner can see it; `private` tells whether guests and the visitors of a public project or of a share link can too. - `[]` — only the owner's admins can. - a list — only those users can. All three are… */
	members?: Array<QuireSimpleIdentity> | null;
	/** Whether this record is hidden from guests and from the visitors of a public project or of a share link, like a custom field's `private`. Present only when `members` is null and `partner` is null — the one case where it is a choice. A record shared with an external team, with selected members or… */
	private?: boolean | null;
	/** Owner this document belongs to: a project, organization, folder, or smart folder. */
	owner?: QuireDocOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireDocOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Type of the owner: `Project`, `Organization`, `Folder`, or `Lot` (a smart folder). */
	type?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireFieldConditionFormat = {
	/** (Value fields, `between`/`notBetween` only) Second operand. For `duration`, must be an integer number of seconds. */
	second?: QuireNumber | null;
	/** Palette color index. Format: two digits `[0-5][0-7]` (first = row 0-5, second = column 0-7). Examples: `00`, `13`, `57`. NOT a CSS hex color. */
	color?: string | null;
	/** (Date fields) Date condition. */
	when?: string | null;
	/** (Value fields) Comparison operator. */
	op?: string | null;
	/** (Value fields) First operand. For `duration`, must be an integer number of seconds. */
	first?: QuireNumber | null;
};

export type QuireFieldDefinition = {
	/** (Optional, `number` only) Format the value as a percentage. */
	percent?: boolean | null;
	/** (Optional, `money` or `formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
	currency?: string | null;
	/** (Optional) Whether guests and the visitors of a public project or of a share link can't view this field and its values. Present only when `viewMembers` is absent, the one case where it is a choice; with `viewMembers`, the field is always hidden from them. */
	private?: boolean | null;
	/** (`select` only) Option list. */
	options?: Array<QuireFieldOption> | null;
	/** (`lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. Example: `{"abc123": 1, "def456": 2}`. */
	lookup?: Record<string, QuireNumber> | null;
	/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
	multiple?: boolean | null;
	/** (Optional) Hide this field from the task detail panel. */
	hidden?: boolean | null;
	/** (Optional) Clear this field when duplicating a task. */
	clearOnDup?: boolean | null;
	/** (Optional) The users who can view this field's values; an admin not named sees the definition, not the values. An empty list means the admins only. Absent means everyone `private` allows. The API returns only the fields the caller can view, and only their values on a task. */
	viewMembers?: Array<QuireSimpleIdentity> | null;
	/** (Optional) The users who can edit the values; an admin not named can't. An empty list means the admins only. Absent means anyone who can edit the task. Editing also requires viewing the field. `locked` stops editing in Quire regardless of this list; the API ignores the lock, so this list still… */
	editMembers?: Array<QuireSimpleIdentity> | null;
	/** (Optional) Whether the values are locked: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
	locked?: boolean | null;
	/** (Optional, `date` only) Include time-of-day in addition to the date. */
	withTime?: boolean | null;
	/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
	ndecimal?: number | null;
	/** (Optional, `duration` or `formula` only) Duration display format. */
	durationFormat?: string | null;
	/** (`formula` only) Formula expression. */
	formula?: string | null;
	/** (Optional, `formula` only) Expected result type. */
	resultType?: string | null;
	/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
	lookupType?: string | null;
	/** (Optional) Conditional-format rules. Applicable to `date` (date rules use `when`) and to `number`/`money`/`duration`/`lookup` (value rules use `op`/`first`/`second`). A `formula` is resolved by its `resultType`: `date` → date rules, `number`/`money`/`duration` → value rules. */
	conditionFormat?: Array<QuireFieldConditionFormat> | null;
	/** Whether you can set this field's values through the API, on the tasks you can edit (changing the definition needs an admin). `false` for a `formula` field, when you can't edit tasks in the project (a guest, or an app not granted editing tasks), and for a field whose `viewMembers` or… */
	editable?: boolean | null;
	/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. */
	type?: string | null;
};

export type QuireFieldDefinitionWithName = {
	/** Field name (equals the `name` query parameter for update/move, `new-name` for rename, or the `name` supplied in the body for add). */
	name?: string | null;
	/** (Optional, `number` only) Format the value as a percentage. */
	percent?: boolean | null;
	/** (Optional, `money` or `formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
	currency?: string | null;
	/** (Optional) Whether guests and the visitors of a public project or of a share link can't view this field and its values. Present only when `viewMembers` is absent, the one case where it is a choice; with `viewMembers`, the field is always hidden from them. */
	private?: boolean | null;
	/** (`select` only) Option list. */
	options?: Array<QuireFieldOption> | null;
	/** (`lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. Example: `{"abc123": 1, "def456": 2}`. */
	lookup?: Record<string, QuireNumber> | null;
	/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
	multiple?: boolean | null;
	/** (Optional) Hide this field from the task detail panel. */
	hidden?: boolean | null;
	/** (Optional) Clear this field when duplicating a task. */
	clearOnDup?: boolean | null;
	/** (Optional) The users who can view this field's values; an admin not named sees the definition, not the values. An empty list means the admins only. Absent means everyone `private` allows. The API returns only the fields the caller can view, and only their values on a task. */
	viewMembers?: Array<QuireSimpleIdentity> | null;
	/** (Optional) The users who can edit the values; an admin not named can't. An empty list means the admins only. Absent means anyone who can edit the task. Editing also requires viewing the field. `locked` stops editing in Quire regardless of this list; the API ignores the lock, so this list still… */
	editMembers?: Array<QuireSimpleIdentity> | null;
	/** (Optional) Whether the values are locked: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
	locked?: boolean | null;
	/** (Optional, `date` only) Include time-of-day in addition to the date. */
	withTime?: boolean | null;
	/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
	ndecimal?: number | null;
	/** (Optional, `duration` or `formula` only) Duration display format. */
	durationFormat?: string | null;
	/** (`formula` only) Formula expression. */
	formula?: string | null;
	/** (Optional, `formula` only) Expected result type. */
	resultType?: string | null;
	/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
	lookupType?: string | null;
	/** (Optional) Conditional-format rules. Applicable to `date` (date rules use `when`) and to `number`/`money`/`duration`/`lookup` (value rules use `op`/`first`/`second`). A `formula` is resolved by its `resultType`: `date` → date rules, `number`/`money`/`duration` → value rules. */
	conditionFormat?: Array<QuireFieldConditionFormat> | null;
	/** Whether you can set this field's values through the API, on the tasks you can edit (changing the definition needs an admin). `false` for a `formula` field, when you can't edit tasks in the project (a guest, or an app not granted editing tasks), and for a field whose `viewMembers` or… */
	editable?: boolean | null;
	/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. */
	type?: string | null;
};

export type QuireFieldOption = {
	/** (Optional) Palette color index for the option's chip. Format: two digits `[0-5][0-7]` (first = row 0-5, second = column 0-7). Examples: `00`, `13`, `57`. NOT a CSS hex color. If omitted on creation, a color is auto-assigned. */
	color?: string | null;
	/** Option name, unique within the field, and at most 1,280 characters; otherwise `400`. */
	name?: string | null;
};

export type QuireInsight = {
	/** URL of this insight view on the Quire website. */
	url?: string | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name (Markdown supported). */
	name?: string | null;
	/** ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** External team this record is shared with. Omitted if none. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Timestamp (UTC, ISO 8601) when this record was archived. Omitted if not archived. */
	archivedAt?: string | null;
	/** Users who can see this record, and the only ones it is shown to. - `null` — every member of the owner can see it; `private` tells whether guests and the visitors of a public project or of a share link can too. - `[]` — only the owner's admins can. - a list — only those users can. All three are… */
	members?: Array<QuireSimpleIdentity> | null;
	/** Whether this record is hidden from guests and from the visitors of a public project or of a share link, like a custom field's `private`. Present only when `members` is null and `partner` is null — the one case where it is a choice. A record shared with an external team, with selected members or… */
	private?: boolean | null;
	/** Custom-field definitions for this insight view, keyed by field name. Use the `add-field`, `update-field`, `remove-field`, `rename-field`, and `move-field` extensions to mutate entries. */
	fields?: Record<string, QuireFieldDefinition> | null;
	/** Owner this insight belongs to. */
	owner?: QuireInsightOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireInsightOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Type of the owner: `Project`, `Organization`, `Folder`, or `Lot` (a smart folder). */
	type?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireNumber = Record<string, QuireJsonValue>;

export type QuireOrganization = {
	/** URL of this organization on the Quire website. */
	url?: string | null;
	/** Organization email address. */
	email?: string | null;
	/** Organization name with Markdown removed. */
	nameText?: string | null;
	/** Organization name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name of the organization (Markdown supported). */
	name?: string | null;
	/** Organization ID. */
	id?: string | null;
	/** Website URL. */
	website?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Timestamp (UTC, ISO 8601) when this record was last edited. */
	editedAt?: string | null;
	/** Users who follow this organization. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireOrganizationWithPlan = {
	/** URL of this organization on the Quire website. */
	url?: string | null;
	/** Organization email address. */
	email?: string | null;
	/** Organization name with Markdown removed. */
	nameText?: string | null;
	/** Organization name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name of the organization (Markdown supported). */
	name?: string | null;
	/** Organization ID. */
	id?: string | null;
	/** Website URL. */
	website?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Subscription details for this organization. */
	subscription?: QuireSubscription | null;
	/** Timestamp (UTC, ISO 8601) when this record was last edited. */
	editedAt?: string | null;
	/** Users who follow this organization. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuirePartner = {
	/** Display name of the external team. */
	name?: string | null;
	/** Color index from Quire’s predefined color palette. Two-digit code where the first digit is 0–5 and the second digit is 0–7 (e.g., `35`). The palette is available in Quire’s color picker. */
	color?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Image URL representing this team. */
	image?: string | null;
	/** The project this external team belongs to. */
	project?: QuireSimpleIdentity | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireProject = {
	/** Number of active (not completed) tasks in this project. */
	activeCount?: number | null;
	/** Total number of tasks in this project. */
	taskCount?: number | null;
	/** URL of this project on the Quire website. */
	url?: string | null;
	/** Organization this project belongs to. */
	organization?: QuireSimpleIdentity | null;
	/** Project name with Markdown removed. */
	nameText?: string | null;
	/** Project name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Number of root (top-level) tasks in this project. */
	rootCount?: number | null;
	/** Display name of the project (Markdown supported). */
	name?: string | null;
	/** Project ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Target due date for this project, `yyyy-MM-dd`. Omitted if not set. */
	due?: string | null;
	/** Target start date for this project, `yyyy-MM-dd`. Omitted if not set. */
	start?: string | null;
	/** Timestamp (UTC, ISO 8601) when this record was last edited. */
	editedAt?: string | null;
	/** Timestamp (UTC, ISO 8601) when this project was archived (peekaboo). Omitted if not archived. */
	archivedAt?: string | null;
	/** Timestamp (UTC, ISO 8601) when this project was made public. Omitted if not public. */
	publicAt?: string | null;
	/** Users who follow this project. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** Attachments associated with this project. */
	attachments?: Array<QuireAttachment> | null;
	/** Approval categories defined on this project. Use the `add-appv-cat`, `update-appv-cat`, and `remove-appv-cat` extensions to mutate entries. Null when only the implicit default category is in effect. */
	approvalCategories?: Array<QuireAppvCat> | null;
	/** Custom-field definitions for this project, keyed by field name. Use the `add-field`, `update-field`, `remove-field`, `rename-field`, and `move-field` extensions to mutate entries. */
	fields?: Record<string, QuireFieldDefinition> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

/** A project exported as JSON. Besides the keys below, it carries the project's own settings, such as `description`, `fields`, `states`, `followers` and `createdAt`. */
export type QuireProjectJsonMap = {
	/** Version of the export format. */
	version?: string | null;
	/** The project's external teams. Omitted when the user is in an external team. */
	partners?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** Root tasks matching `?status=`. Each carries its subtasks under `tasks`, and its `comments` and `reminders`. */
	tasks?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's tags, and its organization's global tags. */
	tags?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The users the export refers to, such as members, creators and assignees. */
	users?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** The project's reminders that aren't on a task; a task's reminders are under that task. Omitted if none. */
	reminders?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's sublists. */
	sublists?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's documents. */
	docs?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's chats, each with its `comments`. */
	chats?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's insights. */
	insights?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** The project's dashboards. */
	dashboards?: Array<Record<string, Record<string, QuireJsonValue>>> | null;
	/** Display name of the project. */
	name?: string | null;
	/** Project ID. */
	id?: string | null;
	/** OIDs of the project's members. */
	members?: Array<string> | null;
};

export type QuireProjectWithPlan = {
	/** Number of active (not completed) tasks in this project. */
	activeCount?: number | null;
	/** Total number of tasks in this project. */
	taskCount?: number | null;
	/** URL of this project on the Quire website. */
	url?: string | null;
	/** Organization this project belongs to. */
	organization?: QuireSimpleIdentity | null;
	/** Project name with Markdown removed. */
	nameText?: string | null;
	/** Project name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Number of root (top-level) tasks in this project. */
	rootCount?: number | null;
	/** Display name of the project (Markdown supported). */
	name?: string | null;
	/** Project ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Subscription details for this project. */
	subscription?: QuireSubscription | null;
	/** Target due date for this project, `yyyy-MM-dd`. Omitted if not set. */
	due?: string | null;
	/** Target start date for this project, `yyyy-MM-dd`. Omitted if not set. */
	start?: string | null;
	/** Timestamp (UTC, ISO 8601) when this record was last edited. */
	editedAt?: string | null;
	/** Timestamp (UTC, ISO 8601) when this project was archived (peekaboo). Omitted if not archived. */
	archivedAt?: string | null;
	/** Timestamp (UTC, ISO 8601) when this project was made public. Omitted if not public. */
	publicAt?: string | null;
	/** Users who follow this project. */
	followers?: Array<QuireSimpleIdentity> | null;
	/** Attachments associated with this project. */
	attachments?: Array<QuireAttachment> | null;
	/** Approval categories defined on this project. Use the `add-appv-cat`, `update-appv-cat`, and `remove-appv-cat` extensions to mutate entries. Null when only the implicit default category is in effect. */
	approvalCategories?: Array<QuireAppvCat> | null;
	/** Custom-field definitions for this project, keyed by field name. Use the `add-field`, `update-field`, `remove-field`, `rename-field`, and `move-field` extensions to mutate entries. */
	fields?: Record<string, QuireFieldDefinition> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireRateLimit = {
	/** Hourly rate-limit bucket. */
	hour?: QuireRateLimitBucket | null;
	/** Per-minute rate-limit bucket. */
	minute?: QuireRateLimitBucket | null;
	/** OID of the organization these limits apply to. */
	organization?: string | null;
	/** The plan whose limits are enforced: `Free`, `Professional`, `Premium`, or `Enterprise`. During a trial, it is the plan before the trial, not the trial's: a trial doesn't change the rate limits. */
	plan?: string | null;
};

export type QuireRateLimitBucket = {
	/** Remaining calls: `max(limit - used, 0)`, or `-1` if unlimited. */
	remaining?: number | null;
	/** Maximum number of calls allowed in this window, as enforced: during a trial, that of the plan before the trial. `-1` indicates no limit. */
	limit?: number | null;
	/** Number of calls consumed so far in the current window. */
	used?: number | null;
	/** Unix epoch (seconds) of the next wall-clock boundary at which the `used` counter will reset. */
	reset?: number | null;
};

export type QuireRecurrenceX = {
	/** Identifier for the recurrence series this task belongs to. Tasks that share the same seriesId are part of the same recurring series. */
	seriesId?: string | null;
	/** Recurrence frequency. Besides it: - `weekly` needs `byweekday`. - `monthly` needs `bydayno`, or `byweekno` with `byweekday`. - `yearly` needs `bymonth`, plus what `monthly` needs. A property that doesn't apply to `freq` is ignored. Examples: `{"freq": "daily"}` repeats every day; `{"freq":… */
	freq?: string | null;
	/** Interval between occurrences, a positive integer. For example, `2` with `weekly` means every 2 weeks. Default: `1` when omitted or null. `0` or a negative value is `400`. */
	interval?: number | null;
	/** Days of the week, as integers where 0=Mon, 1=Tue, …, 6=Sun. - With `weekly`: required, the days it occurs on, as a list (e.g., `[1]`, `[0,3]`). - With `monthly` or `yearly` and `byweekno`: required, a single integer — the day in that week (e.g., `1` for Tuesday), and returned as one too. Ignored… */
	byweekday?: Array<number> | null;
	/** With `monthly` or `yearly`: the week of the month, `1`–`5`, or `"last"` (also `6`) for the month's last week. Requires `byweekday` for the day in that week. If both `byweekno` and `bydayno` are given, `byweekno` wins. */
	byweekno?: number | null;
	/** With `monthly` or `yearly`: the day of the month, `1`–`31`. `31`, or `"last"`, means the month's last day, and is returned as `31`. Ignored if `byweekno` is given. */
	bydayno?: number | null;
	/** With `yearly`: required, the month, `1`–`12` (1 = January). Ignored otherwise. */
	bymonth?: number | null;
	/** Whether to duplicate subtasks when the task is completed. Default: true. */
	dupsubtasks?: boolean | null;
	/** With `daily`: whether to repeat relative to the last completion date. Default: `false` when omitted or null. Ignored otherwise. */
	sincelatest?: boolean | null;
	/** End date for the recurrence (UTC, ISO 8601). If not specified, the series never ends. */
	until?: string | null;
};

export type QuireReminder = {
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Task this reminder is attached to. Omitted if it stands on its own. A reminder cannot be moved to another task. Only `oid`, `id`, `name` and `url` are returned here; fetch the task itself for its dates. */
	task?: QuireReminderTask | null;
	/** When this reminder fires, if it fires at a time of its own (UTC, ISO 8601). Omitted whenever `task` has a start or due date: the reminder then fires from that date instead, and `leads` counts back from it. The dates are not part of this response, so to show when a reminder will fire, fetch its… */
	when?: string | null;
	/** How this reminder repeats. Omitted if it does not repeat, which is always so while the reminder is anchored: it then repeats with its task's own schedule. */
	recurrence?: QuireRecurrenceX | null;
	/** When to notify before the fire time, one notification each. `[{"minutes": 0}]` means a single notification at the fire time, and is what a reminder created without `leads` has. Each entry is an object naming exactly one of `minutes` (an absolute offset) and `days` (calendar days, so a lead… */
	leads?: Array<QuireReminderLead> | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Text shown instead of the default message (Markdown supported). Omitted when the default is used, and so are `nameText` and `nameHtml`. */
	name?: string | null;
	/** External team this reminder is shared with. Omitted if none. When set, it reaches every member of the project and of that team. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Users who can see this reminder, and the only ones it notifies. - `null` — every member of the owner. - `[]` — only the owner's admins. - a list — only those users. All three are returned explicitly, so the states can be told apart. Set it when creating the reminder; it cannot be changed afterwards. */
	members?: Array<QuireSimpleIdentity> | null;
	/** Project, organization, folder or smart folder this reminder belongs to. Fixed when the reminder is created: a reminder on a task always belongs to that task's project, and one created under `-` belongs to its creator's My Tasks. */
	owner?: QuireReminderOwner | null;
	/** URL of the page this reminder is shown on. */
	url?: string | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireReminderLead = {
	/** How many minutes before the fire time to notify — an absolute offset, so 30 stays 30 real minutes wherever the clocks move in between. Exactly one of `minutes` and `days` must be given. An hour is simply 60 minutes: there is no `hours`, and a lead is stored and returned in whichever of the two… */
	minutes?: number | null;
	/** How many calendar days before the fire time to notify. Unlike `minutes`, this counts *days*, not 24-hour spans, so a lead spanning a daylight-saving transition still notifies at the same wall-clock time. Exactly one of `minutes` and `days` must be given. A week is simply 7 days: there is no `weeks`. */
	days?: number | null;
	/** (Optional, and only with `days`) The time of day to notify at, as `HH:mm` on a 24-hour clock — `"09:00"`, `"23:30"`. A 12-hour clock is rejected with `400`. Omit it to notify at the fire time's own time of day, which then follows that time if it later moves. The clock is read in the time zone of… */
	at?: string | null;
};

export type QuireReminderOwner = {
	/** Kind of the owner: `Project`, `Organization`, `Folder` or `Lot` (a smart folder). A personal reminder reports `Project` — it belongs to its creator's My Tasks, which is a project. */
	type?: string | null;
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireReminderTask = {
	/** URL of this task on the Quire website. */
	url?: string | null;
	/** Task ID, unique within its project. */
	id?: number | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireSimpleAttachment = {
	/** Absolute URL of this attachment. A file stored in Quire is under `https://quire.io/att/`: to download it with your access token, insert `/api` after the host, e.g., `https://quire.io/api/att/Ta/sdcQOGgeUtyaFFzb9p0IwAgi/qfqVmUtC/image.png` (see Download a file). A file from an external storage,… */
	url?: string | null;
	/** Size of the attachment in bytes. */
	length?: number | null;
	/** File name of the attachment. */
	name?: string | null;
};

export type QuireSimpleEntityWithId = {
	/** Identifier for this record. */
	id?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireSimpleIdentity = {
	/** URL of this record on the Quire website. */
	url?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireSimpleTaggingEntity = {
	/** Color index from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). The palette appears in Quire’s color picker. */
	color?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireStatus = {
	/** Color index from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). */
	color?: string | null;
	/** Display name of the status. */
	name?: string | null;
	/** Non-negative integer indicating progress. Must be unique within its context (e.g., project). Values ≥ 100 are treated as completed. When listing or searching tasks, `?status=100` (or `completed`) matches every completed status; values above 100 can't be filtered individually. */
	value?: number | null;
};

/** Stored entries as one JSON object: each key maps to its value, as it was stored. At most 20 entries, by key ascending; `{}` if none. Example: `{"latest": {"project": "my_project"}, "theme": "dark"}`. */
export type QuireStorageEntries = Record<string, QuireJsonValue>;

/** A stored value: any JSON value, such as an object, array, string or number, at most 4 KiB as JSON. `GET /storage/{name}` returns it exactly as `PUT /storage/{name}` stored it. Example: after `PUT /storage/latest` with the body `{"project": "my_project"}`, `GET /storage/latest` returns… */
export type QuireStorageValue =
	| (
			| boolean
			| number
			| string
			| Array<QuireJsonValue>
			| Record<string, QuireJsonValue>
	  )
	| null;

export type QuireSublist = {
	/** URL of this sublist on the Quire website. */
	url?: string | null;
	/** Name with Markdown removed. */
	nameText?: string | null;
	/** Name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name (Markdown supported). */
	name?: string | null;
	/** ID. */
	id?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** External team this record is shared with. Omitted if none. */
	partner?: QuireSimpleTaggingEntity | null;
	/** Whether every task belongs to this sublist by default. If `true`, every task of the owner is in it except the excluded ones (with their subtasks); if `false`, only the included tasks are, with their subtasks. */
	all?: boolean | null;
	/** Target due date for this record, `yyyy-MM-dd`. Omitted if not set. */
	due?: string | null;
	/** Target start date for this record, `yyyy-MM-dd`. Omitted if not set. */
	start?: string | null;
	/** Timestamp (UTC, ISO 8601) when this record was archived. Omitted if not archived. */
	archivedAt?: string | null;
	/** Users who can see this record, and the only ones it is shown to. - `null` — every member of the owner can see it; `private` tells whether guests and the visitors of a public project or of a share link can too. - `[]` — only the owner's admins can. - a list — only those users can. All three are… */
	members?: Array<QuireSimpleIdentity> | null;
	/** Whether this record is hidden from guests and from the visitors of a public project or of a share link, like a custom field's `private`. Present only when `members` is null and `partner` is null — the one case where it is a choice. A record shared with an external team, with selected members or… */
	private?: boolean | null;
	/** Owner this sublist belongs to: a project, organization, folder, or smart folder. */
	owner?: QuireSublistOwner | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireSublistOwner = {
	/** URL of this owner on the Quire website. */
	url?: string | null;
	/** Type of the owner: `Project`, `Organization`, `Folder`, or `Lot` (a smart folder). */
	type?: string | null;
	/** Identifier for this record. */
	id?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Display name. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireSubscription = {
	/** Subscription due/renewal timestamp in UTC (ISO 8601). */
	due?: string | null;
	/** Whether the subscription is expired. Available only when a due date is present. */
	expired?: boolean | null;
	/** Plan name (e.g., Free, Professional, Premium, Enterprise). */
	plan?: string | null;
};

export type QuireTag = {
	/** Whether this tag is global (available across projects). May be omitted in responses when false. */
	global?: boolean | null;
	/** Color index from Quire’s predefined color palette. Two-digit code where the first digit is 0–5 and the second digit is 0–7 (e.g., `35`). The palette is available in Quire’s color picker. */
	color?: string | null;
	/** Display name of the tag. */
	name?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** The project this tag belongs to. */
	project?: QuireSimpleIdentity | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this record. */
	createdBy?: QuireSimpleIdentity | null;
};

export type QuireTask = {
	/** Pass this opaque cursor with the same filters to read the next page. */
	cursor?: string | null;
	/** The nested tasks included when the request walks a subtree. */
	tasks?: Array<QuireTask> | null;
	/** True when the subtree result omits further siblings at this level. */
	cropped?: boolean | null;
	/** Tags applied to this task. */
	tags?: Array<QuireSimpleTaggingEntity> | null;
	/** IDs of tasks that depend on this task, as `#` strings. Omitted if none. For ID-based access, prefer `successorRefs`, which returns `{oid, id}` pairs. */
	successors?: Array<string> | null;
	/** Predecessors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `predecessors` for callers using ID-based access. */
	predecessorRefs?: Array<QuireTaskRef> | null;
	/** IDs of tasks that this task depends on, as `#` strings. Omitted if none. For ID-based access, prefer `predecessorRefs`, which returns `{oid, id}` pairs. */
	predecessors?: Array<string> | null;
	/** Successors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `successors` for callers using ID-based access. */
	successorRefs?: Array<QuireTaskRef> | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Task id. */
	id?: number | null;
	/** Task name with Markdown removed. */
	nameText?: string | null;
	/** Task name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Task name (Markdown supported). */
	name?: string | null;
	/** Task description (Markdown supported). */
	description?: string | null;
	/** Task description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Task description with Markdown removed. */
	descriptionText?: string | null;
	/** The estimated time to complete the task, expressed in seconds. Omitted if no estimate has been specified. */
	etc?: number | null;
	/** Contains the recurrence details of this task. Omitted if the task does not repeat. */
	recurrence?: QuireRecurrenceX | null;
	/** The time log entries associated with this task. Omitted for a guest member, and for a non-member of a public project, when the project hides time logs from guests (its default). */
	timelogs?: Array<QuireTimelog> | null;
	/** Task status as `{value, name, color}`, e.g. `{"value": 0, "name": "To-do", "color": "50"}`. A `value` of `100` or more means the task is completed. */
	status?: QuireTaskStatus | null;
	/** Due date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-10T17:00Z`). Omitted if not set. */
	due?: string | null;
	/** Start date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-01T09:30Z`). Omitted if not set. */
	start?: string | null;
	/** Task priority as `{value, name}`, e.g. `{"value": 0, "name": "Medium"}`: `-1` Low, `0` Medium, `1` High, `2` Urgent. */
	priority?: QuireTaskPriority | null;
	/** The external team to which this task belongs. Omitted if this task is not associated with any external team. */
	partner?: QuireSimpleTaggingEntity | null;
	/** A list of users who assigned this task, each as `{oid, id, name}`. Each item in assignors corresponds by index to the matching item in assignees (e.g., the first assignee was assigned by the first assignor). */
	assignors?: Array<QuireTaskUser> | null;
	/** The user who assigned this task to the external team, as `{oid, id, name}`. If `null`, the task is not associated with any external team. */
	partnerBy?: QuireTaskUser | null;
	/** Users assigned to this task, each as `{oid, id, name}`. */
	assignees?: Array<QuireTaskUser> | null;
	/** Indicates the display order of this task in the board view. A smaller value means the task appears earlier. This field is only relevant in board view and has no meaning elsewhere. */
	order?: number | null;
	/** The ID of the attachment used as the cover image for this task. */
	cover?: string | null;
	/** The list of files attached to this task. */
	attachments?: Array<QuireAttachment> | null;
	/** The number of subtasks belonging to this task. List them with `GET /task/list/id/{projectId}/{taskId}` (or `GET /task/list/{oid}`). */
	childCount?: number | null;
	/** `true` if the task is archived (hidden by peekaboo); omitted otherwise. */
	peekaboo?: boolean | null;
	/** `true` if this task is a section; omitted otherwise. */
	section?: boolean | null;
	/** `true` if this task is a milestone; omitted otherwise. */
	milestone?: boolean | null;
	/** URL of this task on the Quire website. */
	url?: string | null;
	/** The list of users who are following this task, each as `{oid, id, name}`. */
	followers?: Array<QuireTaskUser> | null;
	/** The list of users who have marked this task as a favorite, each as `{oid, id, name}`. */
	favorites?: Array<QuireTaskUser> | null;
	/** The list of users who have muted this task and will not receive notifications about it, even if they are assigned. Each as `{oid, id, name}`. */
	mutes?: Array<QuireTaskUser> | null;
	/** The JSON object an app stored with the task, as is; omitted if none. Its `text`, if any, is the Markdown Quire shows as the task's source line; other keys are the app's own data. Find tasks by one of its keys with the search endpoints' `?source-ref=`. */
	sourceRef?: Record<string, Record<string, QuireJsonValue>> | null;
	/** The timestamp of the most recent status change for this task. */
	toggledAt?: string | null;
	/** The user who last changed the status of this task, as `{oid, id, name}`. */
	toggledBy?: QuireTaskUser | null;
	/** Represents the timestamp of the most recent edit to this record. */
	editedAt?: string | null;
	/** Indicates the timestamp of the most recent comment posted on this record. Omitted if the record has never had a comment. Since comments can be removed, this value may not always match the current set of comments. */
	commentedAt?: string | null;
	/** The task's current approval state. Omitted if no approval has been requested. Mutate via `POST /task/approve/id/{projectId}/{taskId}` (request / approve / reject / change) and `DELETE /task/revoke-approval/id/{projectId}/{taskId}` (cancel), or their OID forms `POST /task/approve/{oid}` and… */
	approval?: QuireApproval | null;
	/** When the task was archived (hidden by peekaboo). Omitted if it isn't archived. */
	archivedAt?: string | null;
	/** The user who archived the task, as `{oid, id, name}`. `null` or omitted if it isn't archived. */
	archivedBy?: QuireTaskUser | null;
	/** When an archived task shows again: set if it was hidden for a number of days or until a time (`peekaboo` with a positive integer or a date/time string). Omitted otherwise. */
	reshowAt?: string | null;
	/** PLACEHOLDER — no key is literally named `yourField`. Each custom field with a value on the task appears as a top-level key named after the field (as defined via `/project/add-field`), e.g. `"Cost": 120`. A field you can't view is left out, and so is a field with no value, except a formula, which… */
	yourField?: Record<string, QuireJsonValue> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this task, as `{oid, id, name}`. */
	createdBy?: QuireTaskUser | null;
};

export type QuireTaskInfo = {
	/** Task id. */
	id?: number | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** The parent task as `{oid, id, parent}`, nested up to 10 ancestors. On the task itself, `null` if it has no parent; in the chain, the top-level ancestor has no `parent` key. Past 10 ancestors, the 10th ancestor's `parent` is `{"parent": ""}`, holding the OID of the 11th, with no `oid` or `id`, to… */
	parent?: QuireTaskInfo | null;
};

/** A task's priority: its value and name. */
export type QuireTaskPriority = {
	/** Priority value: `-1` Low, `0` Medium, `1` High, `2` Urgent. */
	value?: number | null;
	/** Name of the priority in the authorizing user's language, e.g. `Medium` in English. */
	name?: string | null;
};

export type QuireTaskRef = {
	/** Task id. */
	id?: number | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

/** A task's status: its value, name, and color. */
export type QuireTaskStatus = {
	/** Status value, one of the project's statuses. `0` is the initial status; `100` or more means completed. */
	value?: number | null;
	/** Display name of the status. A built-in status without a custom name gets its default name in the authorizing user's language. */
	name?: string | null;
	/** Palette index for the status color. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). Matches the predefined colors shown in Quire’s color picker. */
	color?: string | null;
};

/** A user as a task gives it: `{oid, id, name}`. */
export type QuireTaskUser = {
	/** Display name of the user. */
	name?: string | null;
	/** User ID. */
	id?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireTaskWithParentInfo = {
	/** Tags applied to this task. */
	tags?: Array<QuireSimpleTaggingEntity> | null;
	/** IDs of tasks that depend on this task, as `#` strings. Omitted if none. For ID-based access, prefer `successorRefs`, which returns `{oid, id}` pairs. */
	successors?: Array<string> | null;
	/** Predecessors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `predecessors` for callers using ID-based access. */
	predecessorRefs?: Array<QuireTaskRef> | null;
	/** IDs of tasks that this task depends on, as `#` strings. Omitted if none. For ID-based access, prefer `predecessorRefs`, which returns `{oid, id}` pairs. */
	predecessors?: Array<string> | null;
	/** Successors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `successors` for callers using ID-based access. */
	successorRefs?: Array<QuireTaskRef> | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Task id. */
	id?: number | null;
	/** Task name with Markdown removed. */
	nameText?: string | null;
	/** Task name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Task name (Markdown supported). */
	name?: string | null;
	/** Task description (Markdown supported). */
	description?: string | null;
	/** Task description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Task description with Markdown removed. */
	descriptionText?: string | null;
	/** The estimated time to complete the task, expressed in seconds. Omitted if no estimate has been specified. */
	etc?: number | null;
	/** Contains the recurrence details of this task. Omitted if the task does not repeat. */
	recurrence?: QuireRecurrenceX | null;
	/** The time log entries associated with this task. Omitted for a guest member, and for a non-member of a public project, when the project hides time logs from guests (its default). */
	timelogs?: Array<QuireTimelog> | null;
	/** Task status as `{value, name, color}`, e.g. `{"value": 0, "name": "To-do", "color": "50"}`. A `value` of `100` or more means the task is completed. */
	status?: QuireTaskStatus | null;
	/** Due date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-10T17:00Z`). Omitted if not set. */
	due?: string | null;
	/** Start date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-01T09:30Z`). Omitted if not set. */
	start?: string | null;
	/** Task priority as `{value, name}`, e.g. `{"value": 0, "name": "Medium"}`: `-1` Low, `0` Medium, `1` High, `2` Urgent. */
	priority?: QuireTaskPriority | null;
	/** The external team to which this task belongs. Omitted if this task is not associated with any external team. */
	partner?: QuireSimpleTaggingEntity | null;
	/** A list of users who assigned this task, each as `{oid, id, name}`. Each item in assignors corresponds by index to the matching item in assignees (e.g., the first assignee was assigned by the first assignor). */
	assignors?: Array<QuireTaskUser> | null;
	/** The user who assigned this task to the external team, as `{oid, id, name}`. If `null`, the task is not associated with any external team. */
	partnerBy?: QuireTaskUser | null;
	/** Users assigned to this task, each as `{oid, id, name}`. */
	assignees?: Array<QuireTaskUser> | null;
	/** Indicates the display order of this task in the board view. A smaller value means the task appears earlier. This field is only relevant in board view and has no meaning elsewhere. */
	order?: number | null;
	/** The ID of the attachment used as the cover image for this task. */
	cover?: string | null;
	/** The list of files attached to this task. */
	attachments?: Array<QuireAttachment> | null;
	/** The number of subtasks belonging to this task. List them with `GET /task/list/id/{projectId}/{taskId}` (or `GET /task/list/{oid}`). */
	childCount?: number | null;
	/** `true` if the task is archived (hidden by peekaboo); omitted otherwise. */
	peekaboo?: boolean | null;
	/** `true` if this task is a section; omitted otherwise. */
	section?: boolean | null;
	/** `true` if this task is a milestone; omitted otherwise. */
	milestone?: boolean | null;
	/** URL of this task on the Quire website. */
	url?: string | null;
	/** The list of users who are following this task, each as `{oid, id, name}`. */
	followers?: Array<QuireTaskUser> | null;
	/** The list of users who have marked this task as a favorite, each as `{oid, id, name}`. */
	favorites?: Array<QuireTaskUser> | null;
	/** The list of users who have muted this task and will not receive notifications about it, even if they are assigned. Each as `{oid, id, name}`. */
	mutes?: Array<QuireTaskUser> | null;
	/** The JSON object an app stored with the task, as is; omitted if none. Its `text`, if any, is the Markdown Quire shows as the task's source line; other keys are the app's own data. Find tasks by one of its keys with the search endpoints' `?source-ref=`. */
	sourceRef?: Record<string, Record<string, QuireJsonValue>> | null;
	/** The timestamp of the most recent status change for this task. */
	toggledAt?: string | null;
	/** The user who last changed the status of this task, as `{oid, id, name}`. */
	toggledBy?: QuireTaskUser | null;
	/** Represents the timestamp of the most recent edit to this record. */
	editedAt?: string | null;
	/** Indicates the timestamp of the most recent comment posted on this record. Omitted if the record has never had a comment. Since comments can be removed, this value may not always match the current set of comments. */
	commentedAt?: string | null;
	/** The task's current approval state. Omitted if no approval has been requested. Mutate via `POST /task/approve/id/{projectId}/{taskId}` (request / approve / reject / change) and `DELETE /task/revoke-approval/id/{projectId}/{taskId}` (cancel), or their OID forms `POST /task/approve/{oid}` and… */
	approval?: QuireApproval | null;
	/** When the task was archived (hidden by peekaboo). Omitted if it isn't archived. */
	archivedAt?: string | null;
	/** The user who archived the task, as `{oid, id, name}`. `null` or omitted if it isn't archived. */
	archivedBy?: QuireTaskUser | null;
	/** When an archived task shows again: set if it was hidden for a number of days or until a time (`peekaboo` with a positive integer or a date/time string). Omitted otherwise. */
	reshowAt?: string | null;
	/** The parent task as `{oid, id, parent}`, nested up to 10 ancestors. On the task itself, `null` if it has no parent; in the chain, the top-level ancestor has no `parent` key. Past 10 ancestors, the 10th ancestor's `parent` is `{"parent": ""}`, holding the OID of the 11th, with no `oid` or `id`, to… */
	parent?: QuireTaskInfo | null;
	/** PLACEHOLDER — no key is literally named `yourField`. Each custom field with a value on the task appears as a top-level key named after the field (as defined via `/project/add-field`), e.g. `"Cost": 120`. A field you can't view is left out, and so is a field with no value, except a formula, which… */
	yourField?: Record<string, QuireJsonValue> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this task, as `{oid, id, name}`. */
	createdBy?: QuireTaskUser | null;
};

export type QuireTaskWithProjectParentInfo = {
	/** Tags applied to this task. */
	tags?: Array<QuireSimpleTaggingEntity> | null;
	/** IDs of tasks that depend on this task, as `#` strings. Omitted if none. For ID-based access, prefer `successorRefs`, which returns `{oid, id}` pairs. */
	successors?: Array<string> | null;
	/** Predecessors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `predecessors` for callers using ID-based access. */
	predecessorRefs?: Array<QuireTaskRef> | null;
	/** IDs of tasks that this task depends on, as `#` strings. Omitted if none. For ID-based access, prefer `predecessorRefs`, which returns `{oid, id}` pairs. */
	predecessors?: Array<string> | null;
	/** Successors as `{oid, id}` pairs — same shape as `?return=compact`. Recommended over `successors` for callers using ID-based access. */
	successorRefs?: Array<QuireTaskRef> | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
	/** Task id. */
	id?: number | null;
	/** Task name with Markdown removed. */
	nameText?: string | null;
	/** Task name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Task name (Markdown supported). */
	name?: string | null;
	/** Task description (Markdown supported). */
	description?: string | null;
	/** Task description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Task description with Markdown removed. */
	descriptionText?: string | null;
	/** The estimated time to complete the task, expressed in seconds. Omitted if no estimate has been specified. */
	etc?: number | null;
	/** Contains the recurrence details of this task. Omitted if the task does not repeat. */
	recurrence?: QuireRecurrenceX | null;
	/** The time log entries associated with this task. Omitted for a guest member, and for a non-member of a public project, when the project hides time logs from guests (its default). */
	timelogs?: Array<QuireTimelog> | null;
	/** Task status as `{value, name, color}`, e.g. `{"value": 0, "name": "To-do", "color": "50"}`. A `value` of `100` or more means the task is completed. */
	status?: QuireTaskStatus | null;
	/** Due date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-10T17:00Z`). Omitted if not set. */
	due?: string | null;
	/** Start date, in UTC: `yyyy-MM-dd` for a date without a time, or `yyyy-MM-dd'T'HH:mm'Z'` with one (e.g. `2026-05-01T09:30Z`). Omitted if not set. */
	start?: string | null;
	/** Task priority as `{value, name}`, e.g. `{"value": 0, "name": "Medium"}`: `-1` Low, `0` Medium, `1` High, `2` Urgent. */
	priority?: QuireTaskPriority | null;
	/** The external team to which this task belongs. Omitted if this task is not associated with any external team. */
	partner?: QuireSimpleTaggingEntity | null;
	/** A list of users who assigned this task, each as `{oid, id, name}`. Each item in assignors corresponds by index to the matching item in assignees (e.g., the first assignee was assigned by the first assignor). */
	assignors?: Array<QuireTaskUser> | null;
	/** The user who assigned this task to the external team, as `{oid, id, name}`. If `null`, the task is not associated with any external team. */
	partnerBy?: QuireTaskUser | null;
	/** Users assigned to this task, each as `{oid, id, name}`. */
	assignees?: Array<QuireTaskUser> | null;
	/** Indicates the display order of this task in the board view. A smaller value means the task appears earlier. This field is only relevant in board view and has no meaning elsewhere. */
	order?: number | null;
	/** The ID of the attachment used as the cover image for this task. */
	cover?: string | null;
	/** The list of files attached to this task. */
	attachments?: Array<QuireAttachment> | null;
	/** The number of subtasks belonging to this task. List them with `GET /task/list/id/{projectId}/{taskId}` (or `GET /task/list/{oid}`). */
	childCount?: number | null;
	/** `true` if the task is archived (hidden by peekaboo); omitted otherwise. */
	peekaboo?: boolean | null;
	/** `true` if this task is a section; omitted otherwise. */
	section?: boolean | null;
	/** `true` if this task is a milestone; omitted otherwise. */
	milestone?: boolean | null;
	/** URL of this task on the Quire website. */
	url?: string | null;
	/** The list of users who are following this task, each as `{oid, id, name}`. */
	followers?: Array<QuireTaskUser> | null;
	/** The list of users who have marked this task as a favorite, each as `{oid, id, name}`. */
	favorites?: Array<QuireTaskUser> | null;
	/** The list of users who have muted this task and will not receive notifications about it, even if they are assigned. Each as `{oid, id, name}`. */
	mutes?: Array<QuireTaskUser> | null;
	/** The JSON object an app stored with the task, as is; omitted if none. Its `text`, if any, is the Markdown Quire shows as the task's source line; other keys are the app's own data. Find tasks by one of its keys with the search endpoints' `?source-ref=`. */
	sourceRef?: Record<string, Record<string, QuireJsonValue>> | null;
	/** The timestamp of the most recent status change for this task. */
	toggledAt?: string | null;
	/** The user who last changed the status of this task, as `{oid, id, name}`. */
	toggledBy?: QuireTaskUser | null;
	/** Represents the timestamp of the most recent edit to this record. */
	editedAt?: string | null;
	/** Indicates the timestamp of the most recent comment posted on this record. Omitted if the record has never had a comment. Since comments can be removed, this value may not always match the current set of comments. */
	commentedAt?: string | null;
	/** The task's current approval state. Omitted if no approval has been requested. Mutate via `POST /task/approve/id/{projectId}/{taskId}` (request / approve / reject / change) and `DELETE /task/revoke-approval/id/{projectId}/{taskId}` (cancel), or their OID forms `POST /task/approve/{oid}` and… */
	approval?: QuireApproval | null;
	/** When the task was archived (hidden by peekaboo). Omitted if it isn't archived. */
	archivedAt?: string | null;
	/** The user who archived the task, as `{oid, id, name}`. `null` or omitted if it isn't archived. */
	archivedBy?: QuireTaskUser | null;
	/** When an archived task shows again: set if it was hidden for a number of days or until a time (`peekaboo` with a positive integer or a date/time string). Omitted otherwise. */
	reshowAt?: string | null;
	/** The parent task as `{oid, id, parent}`, nested up to 10 ancestors. On the task itself, `null` if it has no parent; in the chain, the top-level ancestor has no `parent` key. Past 10 ancestors, the 10th ancestor's `parent` is `{"parent": ""}`, holding the OID of the 11th, with no `oid` or `id`, to… */
	parent?: QuireTaskInfo | null;
	/** The project to which this task belongs. */
	project?: QuireSimpleEntityWithId | null;
	/** PLACEHOLDER — no key is literally named `yourField`. Each custom field with a value on the task appears as a top-level key named after the field (as defined via `/project/add-field`), e.g. `"Cost": 120`. A field you can't view is left out, and so is a field with no value, except a formula, which… */
	yourField?: Record<string, QuireJsonValue> | null;
	/** Creation timestamp in UTC (ISO 8601). */
	createdAt?: string | null;
	/** User who created this task, as `{oid, id, name}`. */
	createdBy?: QuireTaskUser | null;
};

export type QuireTimelog = {
	/** Start timestamp (UTC) for this time log. */
	start?: string | null;
	/** End timestamp (UTC) for this time log. */
	end?: string | null;
	/** User who recorded this time log. */
	user?: QuireSimpleIdentity | null;
	/** Whether this time log is billable. May be omitted in responses when false. */
	billable?: boolean | null;
	/** Optional note for this time log. */
	note?: string | null;
};

export type QuireUser = {
	/** The time zone of the current user: `name`, and `offset` from UTC in minutes. Omitted for other users. */
	timeZone?: Record<string, Record<string, QuireJsonValue>> | null;
	/** The locale of the current user. Omitted for other users. */
	locale?: string | null;
	/** URL of this user on the Quire website. */
	url?: string | null;
	/** User name with Markdown removed. */
	nameText?: string | null;
	/** User name rendered as an HTML fragment converted from Markdown. */
	nameHtml?: string | null;
	/** Display name of the user (Markdown supported). */
	name?: string | null;
	/** User ID. */
	id?: string | null;
	/** Email address. */
	email?: string | null;
	/** Website URL. */
	website?: string | null;
	/** Description (Markdown supported). */
	description?: string | null;
	/** Description rendered as an HTML fragment converted from Markdown. */
	descriptionHtml?: string | null;
	/** Description with Markdown removed. */
	descriptionText?: string | null;
	/** Image URL representing this record. */
	image?: string | null;
	/** Color index for the icon from Quire’s predefined palette. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `37`). */
	iconColor?: string | null;
	/** Object identifier (OID), a UUID-like unique string. */
	oid?: string | null;
};

export type QuireOperationInputs = {
	'attachments.download': {
		/** 1st part of the file's `url` after `/att/`: the type of what the file belongs to, e.g. `Ta` (task), `Co` (comment), `Pr` (project). Copy it from the `url`. */
		type: string;
		/** 2nd part of the file's `url` after `/att/`: the OID of what the file belongs to. It may differ from the OID of the task or comment that lists the file, so copy it from the `url`. */
		ownerOid: string;
		/** 3rd part of the file's `url` after `/att/`: the file's key. Copy it from the `url`. */
		key: string;
		/** Last part of the file's `url`: the file name, percent-encoded as in the `url`, e.g. `My%20Report.pdf`. Copy it as it is. */
		name: string;
		/** Optional range in bytes, such as bytes=0-1048575. */
		range?: string;
		/** An ETag from a previous download. */
		ifNoneMatch?: string;
		/** A Last-Modified date from a previous download. */
		ifModifiedSince?: string;
	};
	'chats.create': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/abc123` is equivalent to `/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users (OID, ID, or email) who follow this chat channel. Only those listed follow it, so include `"me"` for the current user to follow. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). For app followers, additional syntaxes are supported: -… */
		followers?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'chats.createById': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/id/foo` is equivalent to `/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users (OID, ID, or email) who follow this chat channel. Only those listed follow it, so include `"me"` for the current user to follow. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). For app followers, additional syntaxes are supported: -… */
		followers?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'chats.delete': {
		/** Chat channel OID. */
		oid: string;
	};
	'chats.deleteById': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Chat channel ID. */
		chatId: string;
	};
	'chats.get': {
		/** Chat channel OID. */
		oid: string;
	};
	'chats.getById': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Chat channel ID. */
		chatId: string;
	};
	'chats.list': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/list/abc123` is equivalent to `/list/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
	};
	'chats.listById': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/list/id/foo` is equivalent to `/list/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
	};
	'chats.restore': {
		/** Chat channel OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'chats.restoreById': {
		/** Owner type. Currently only `project` is supported. If omitted, `project` is assumed; e.g., `/undo-remove/id/foo/bar` is equivalent to `/undo-remove/id/project/foo/bar`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Chat channel ID. */
		chatId: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'chats.update': {
		/** Chat channel OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Followers (OID, ID, or email) to replace the current followers. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). App follower syntax: `app|team`, `app|team|channel`, or `app|/path`. With read access only, `addFollowers` and `removeFollowers`… */
		followers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to add. Adding a user also takes them off `mutes`. - `"me"` — the current user. - `"app"` — the application follows. App follower syntax: `app|team`, `app|team|channel`, or `app|/path`. With read access only, `addFollowers` and `removeFollowers` may name… */
		addFollowers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to remove. A removed user who follows the project is also muted (added to `mutes`), so they stop getting notifications about it. - `"me"` — the current user. - `"app"` — the application. App follower syntax: `app|team`, `app|team|channel`, or `app|/path`.… */
		removeFollowers?: Array<string>;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'chats.updateById': {
		/** Owner type. Currently only `project` is supported; other types return `400`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Chat channel ID. */
		chatId: string;
		/** (Optional) Response shape: `full` (default) returns the full chat channel record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Followers (OID, ID, or email) to replace the current followers. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). App follower syntax: `app|team`, `app|team|channel`, or `app|/path`. With read access only, `addFollowers` and `removeFollowers`… */
		followers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to add. Adding a user also takes them off `mutes`. - `"me"` — the current user. - `"app"` — the application follows. App follower syntax: `app|team`, `app|team|channel`, or `app|/path`. With read access only, `addFollowers` and `removeFollowers` may name… */
		addFollowers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to remove. A removed user who follows the project is also muted (added to `mutes`), so they stop getting notifications about it. - `"me"` — the current user. - `"app"` — the application. App follower syntax: `app|team`, `app|team|channel`, or `app|/path`.… */
		removeFollowers?: Array<string>;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'comments.addEmoji': {
		/** Comment OID. */
		commentOid: string;
		/** One or more emojis separated by commas, each as the emoji itself or its name (listed in the endpoint's description), percent-encoded. Names need no encoding, so prefer them, e.g. `+1,tada`. At most 20 per request. Duplicates and empty items are ignored. */
		emojis: string;
	};
	'comments.create': {
		/** OID of the task. */
		taskOid: string;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the new comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description: string;
		/** (Optional) If true, marks this comment as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). Either way, the authorizing user, not the app, follows the task or chat commented on. */
		asUser?: boolean;
		/** (Optional) Whether to pin this comment. Default: false. */
		pinned?: boolean;
	};
	'comments.createById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the new comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description: string;
		/** (Optional) If true, marks this comment as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). Either way, the authorizing user, not the app, follows the task or chat commented on. */
		asUser?: boolean;
		/** (Optional) Whether to pin this comment. Default: false. */
		pinned?: boolean;
	};
	'comments.createForChat': {
		/** OID of the chat channel. */
		chatOid: string;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the new comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description: string;
		/** (Optional) If true, marks this comment as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). Either way, the authorizing user, not the app, follows the task or chat commented on. */
		asUser?: boolean;
		/** (Optional) Whether to pin this comment. Default: false. */
		pinned?: boolean;
	};
	'comments.createForChatById': {
		/** Project ID. */
		projectId: string;
		/** Chat channel ID. */
		chatId: string;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the new comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description: string;
		/** (Optional) If true, marks this comment as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). Either way, the authorizing user, not the app, follows the task or chat commented on. */
		asUser?: boolean;
		/** (Optional) Whether to pin this comment. Default: false. */
		pinned?: boolean;
	};
	'comments.delete': {
		/** Comment OID. */
		commentOid: string;
	};
	'comments.get': {
		/** Comment OID. */
		commentOid: string;
	};
	'comments.listByChat': {
		/** OID of the chat channel. */
		chatOid: string;
	};
	'comments.listByChatById': {
		/** Project ID. */
		projectId: string;
		/** Chat channel ID. */
		chatId: string;
	};
	'comments.listByTask': {
		/** OID of the task. */
		taskOid: string;
	};
	'comments.listByTaskById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
	};
	'comments.removeEmoji': {
		/** Comment OID. */
		commentOid: string;
		/** One or more emojis separated by commas, each as the emoji itself or its name (listed in the endpoint's description), percent-encoded. Names need no encoding, so prefer them, e.g. `+1,tada`. At most 20 per request. Duplicates and empty items are ignored. */
		emojis: string;
	};
	'comments.restore': {
		/** Comment OID. */
		commentOid: string;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'comments.update': {
		/** Comment OID. */
		commentOid: string;
		/** (Optional) Response shape: - `full` (default): the full comment record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New comment content (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) If true, the app, not the authorizing user, is recorded as the one who made this change: `editedBy` when `description` is changed, and `pinBy` when the comment is pinned. Default: false. */
		asUser?: boolean;
		/** (Optional) Whether the comment is pinned. */
		pinned?: boolean;
	};
	'comments.uploadAttachment': {
		/** Comment OID. */
		commentOid: string;
		/** Attachment file name, e.g., `readme.txt`. Percent-encode it, e.g., `My%20Report.pdf` for `My Report.pdf`. It can't contain `/` or `\`. Provide a meaningful extension so the browser can recognize the MIME type (e.g., `revenue.pdf`, `contacts.json`). Alternatively, set the MIME type via the… */
		filename: string;
		/** The file to upload. */
		file: FileInput;
	};
	'dashboards.create': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/abc123` is equivalent to `/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'dashboards.createById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/foo` is equivalent to `/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'dashboards.delete': {
		/** Dashboard OID. */
		oid: string;
	};
	'dashboards.deleteById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/dashboard1` is equivalent to `/id/project/my_project/dashboard1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Dashboard ID. */
		dashboardId: string;
	};
	'dashboards.get': {
		/** Dashboard OID. */
		oid: string;
	};
	'dashboards.getById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/dashboard1` is equivalent to `/id/project/my_project/dashboard1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Dashboard ID. */
		dashboardId: string;
	};
	'dashboards.list': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/abc123` is equivalent to `/list/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
	};
	'dashboards.listById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/id/foo` is equivalent to `/list/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
	};
	'dashboards.restore': {
		/** OID of the dashboard to restore. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'dashboards.restoreById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/undo-remove/id/foo/bar` is equivalent to `/undo-remove/id/project/foo/bar`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Dashboard ID. */
		dashboardId: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'dashboards.update': {
		/** Dashboard OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'dashboards.updateById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/dashboard1` is equivalent to `/id/project/my_project/dashboard1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Dashboard ID. */
		dashboardId: string;
		/** (Optional) Response shape: `full` (default) returns the full dashboard record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'documents.create': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/abc123` is equivalent to `/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users (OID, ID, or email) who follow this document. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. -… */
		followers?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'documents.createById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/foo` is equivalent to `/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users (OID, ID, or email) who follow this document. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. -… */
		followers?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'documents.delete': {
		/** Document OID. */
		oid: string;
	};
	'documents.deleteById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Document ID. */
		docId: string;
	};
	'documents.get': {
		/** Document OID. */
		oid: string;
	};
	'documents.getById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Document ID. */
		docId: string;
	};
	'documents.list': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/abc123` is equivalent to `/list/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
	};
	'documents.listById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/id/foo` is equivalent to `/list/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
	};
	'documents.restore': {
		/** OID of the document to restore. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'documents.restoreById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/undo-remove/id/foo/bar` is equivalent to `/undo-remove/id/project/foo/bar`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Document ID. */
		docId: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'documents.update': {
		/** Document OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Followers (OID, ID, or email) to replace the current followers. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). App follower syntax:… */
		followers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to add. Adding a user also takes them off `mutes`. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the current user. - `"app"` — the application follows. App follower syntax:… */
		addFollowers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to remove. A removed user who follows the project is also muted (added to `mutes`), so they stop getting notifications about it. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the… */
		removeFollowers?: Array<string>;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'documents.updateById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Document ID. */
		docId: string;
		/** (Optional) Response shape: `full` (default) returns the full document record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Followers (OID, ID, or email) to replace the current followers. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the current user. - `"app"` — the application follows (receives notifications). App follower syntax:… */
		followers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to add. Adding a user also takes them off `mutes`. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the current user. - `"app"` — the application follows. App follower syntax:… */
		addFollowers?: Array<string>;
		/** (Optional) Followers (OID, ID, or email) to remove. A removed user who follows the project is also muted (added to `mutes`), so they stop getting notifications about it. Applies only when the owner is a project; rejected (400) for organization, folder, or smart-folder documents. - `"me"` — the… */
		removeFollowers?: Array<string>;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'insights.addField': {
		/** Insight OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Options, each an object with `name` and an optional `color` — not a plain string. Example: `[{"name": "High", "color": "13"}, {"name": "Low"}]`. */
		options?: Array<QuireFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Conditional-format rules. Applicable to `date`, `number`, `money`, `duration`, `lookup`, and `formula` fields whose `resultType` resolves to one of those. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** Unique name for this field. Must be a non-empty string of at most 1,280 characters, and must not contain `}`, `"`, or `\`. */
		name: string;
		/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. A key for another type, such as `options` on a `number` field, returns `400`. */
		type:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'insights.addFieldById': {
		/** Owner type of the insight. Required here: it is not assumed to be `project`. */
		ownerType: 'project' | 'organization' | 'folder' | 'smart-folder';
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Options, each an object with `name` and an optional `color` — not a plain string. Example: `[{"name": "High", "color": "13"}, {"name": "Low"}]`. */
		options?: Array<QuireFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Conditional-format rules. Applicable to `date`, `number`, `money`, `duration`, `lookup`, and `formula` fields whose `resultType` resolves to one of those. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** Unique name for this field. Must be a non-empty string of at most 1,280 characters, and must not contain `}`, `"`, or `\`. */
		name: string;
		/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. A key for another type, such as `options` on a `number` field, returns `400`. */
		type:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'insights.create': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/abc123` is equivalent to `/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'insights.createById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/foo` is equivalent to `/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'insights.delete': {
		/** Insight OID. */
		oid: string;
	};
	'insights.deleteById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/insight1` is equivalent to `/id/project/my_project/insight1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
	};
	'insights.get': {
		/** Insight OID. */
		oid: string;
	};
	'insights.getById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/insight1` is equivalent to `/id/project/my_project/insight1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
	};
	'insights.list': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/abc123` is equivalent to `/list/project/abc123`. */
		ownerType: string;
		/** Owner OID. */
		ownerOid: string;
	};
	'insights.listById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/list/id/foo` is equivalent to `/list/id/project/foo`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
	};
	'insights.moveField': {
		/** Insight OID. */
		oid: string;
		/** Name of the field to move. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Name of the field to insert before. If omitted, the field is moved to the end. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		before?: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.moveFieldById': {
		/** Owner type of the insight. Required here: it is not assumed to be `project`. */
		ownerType: 'project' | 'organization' | 'folder' | 'smart-folder';
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** Name of the field to move. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Name of the field to insert before. If omitted, the field is moved to the end. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		before?: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.removeField': {
		/** Insight OID. */
		oid: string;
		/** Name of the field to remove. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
	};
	'insights.removeFieldById': {
		/** Owner type of the insight. Required here: it is not assumed to be `project`. */
		ownerType: 'project' | 'organization' | 'folder' | 'smart-folder';
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** Name of the field to remove. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
	};
	'insights.renameField': {
		/** Insight OID. */
		oid: string;
		/** Current field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** New field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		'new-name': string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.renameFieldById': {
		/** Owner type of the insight. Required here: it is not assumed to be `project`. */
		ownerType: 'project' | 'organization' | 'folder' | 'smart-folder';
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** Current field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** New field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		'new-name': string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.restore': {
		/** OID of the insight to restore. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.restoreById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/undo-remove/id/foo/bar` is equivalent to `/undo-remove/id/project/foo/bar`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'insights.run': {
		/** Insight OID. */
		oid: string;
		/** (Optional) Row grouping. `member` produces one row per assignee (multi-assignee tasks contribute to every group their assignees are in; unassigned tasks fall into a `null` group). `section` produces one row per section ancestor (tasks not under any section fall into a `null` group).… */
		'group-by'?: 'member' | 'section';
		/** (Optional) Task-state filter, applied at the SQL load layer (narrower queries cost less — see rate-limit note). `active` = not-yet-completed tasks (state < completed). `completed` = completed tasks. `all` = no filter. Case-insensitive. */
		status?: 'active' | 'completed' | 'all';
	};
	'insights.runById': {
		/** Owner type. Only `project` is supported on this endpoint; other types return `400`. */
		ownerType: 'project';
		/** Project ID (the owner ID). */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** (Optional) Row grouping. `member` produces one row per assignee (multi-assignee tasks contribute to every group their assignees are in; unassigned tasks fall into a `null` group). `section` produces one row per section ancestor (tasks not under any section fall into a `null` group).… */
		'group-by'?: 'member' | 'section';
		/** (Optional) Task-state filter, applied at the SQL load layer (narrower queries cost less — see rate-limit note). `active` = not-yet-completed tasks (state < completed). `completed` = completed tasks. `all` = no filter. Case-insensitive. */
		status?: 'active' | 'completed' | 'all';
	};
	'insights.update': {
		/** Insight OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'insights.updateById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed; e.g., `/id/my_project/insight1` is equivalent to `/id/project/my_project/insight1`. */
		ownerType: string;
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** (Optional) Response shape: `full` (default) returns the full insight record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'insights.updateField': {
		/** Insight OID. */
		oid: string;
		/** Name of the field to update. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. Pass `$` to reset a money field to its default. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Replacement option list, each an object with `name`, an optional `color`, and an optional `from`. It replaces the entire set; `[]` removes every option. To rename an option, give its current name in `from`, e.g. `{"name": "Critical", "from": "High"}`; tasks set to it… */
		options?: Array<QuireUpdateFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity. Replaces the entire map. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Replacement conditional-format rules. It replaces the entire list; `[]` removes every rule. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** (Optional) Field type. Immutable on update — if supplied, must match the existing field's type. Usually omitted; include only to verify the stored type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`,… */
		type?:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'insights.updateFieldById': {
		/** Owner type of the insight. Required here: it is not assumed to be `project`. */
		ownerType: 'project' | 'organization' | 'folder' | 'smart-folder';
		/** Owner ID. */
		ownerId: string;
		/** Insight ID. */
		insightId: string;
		/** Name of the field to update. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Response shape: `full` (default) returns the field's definition plus its `name`; `compact` returns only `{"name": "…"}` (for rename, the new name). Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. Pass `$` to reset a money field to its default. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Replacement option list, each an object with `name`, an optional `color`, and an optional `from`. It replaces the entire set; `[]` removes every option. To rename an option, give its current name in `from`, e.g. `{"name": "Critical", "from": "High"}`; tasks set to it… */
		options?: Array<QuireUpdateFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity. Replaces the entire map. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Replacement conditional-format rules. It replaces the entire list; `[]` removes every rule. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** (Optional) Field type. Immutable on update — if supplied, must match the existing field's type. Usually omitted; include only to verify the stored type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`,… */
		type?:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'notifications.send': {
		/** (Optional) URL associated with the message. When provided, the client may render the message as a hyperlink. A `javascript:` URL is rejected with `400`. Without a scheme, such as `example.com/sync`, `https://` is assumed; a path starting with `/` points into Quire. */
		url?: string;
		/** (Optional) Recipients of the notification (OID, ID, or email of a user). Omit or send an empty list to notify only the authorizing user (default). Each entry must be the authorizing user or a colleague visible to this app — exactly the set returned by `GET /user/list`. Entries that do not exist… */
		recipients?: Array<string>;
		/** Notification message. Required; an empty one is rejected with `400`. */
		message: string;
	};
	'organizations.get': {
		/** Organization OID. */
		oid: string;
	};
	'organizations.getById': {
		/** Organization ID. */
		id: string;
	};
	'organizations.list': Record<string, never>;
	'organizations.update': {
		/** Organization OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) for the full organization record, or `compact` for just `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New description for this organization (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. Needs an admin of the organization. */
		description?: string;
		/** (Optional) Followers to replace the current followers of this organization (OID, ID, or email). This replaces all existing followers. To modify incrementally, use `addFollowers` or `removeFollowers`. Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` /… */
		followers?: Array<string>;
		/** (Optional) Followers to add to this organization (OID, ID, or email). Special values: - "me": the current user follows the organization - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL when… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove from this organization (OID, ID, or email). Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` / `"app|team"` / `"app|team|channel"` / `"app|/path"` (the application). Needs edit access to the organization, even for only… */
		removeFollowers?: Array<string>;
		/** (Optional) New display name for this organization (Markdown supported). Needs an admin of the organization. */
		name?: string;
	};
	'organizations.updateById': {
		/** Organization ID. */
		id: string;
		/** (Optional) Response shape: `full` (default) for the full organization record, or `compact` for just `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New description for this organization (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. Needs an admin of the organization. */
		description?: string;
		/** (Optional) Followers to replace the current followers of this organization (OID, ID, or email). This replaces all existing followers. To modify incrementally, use `addFollowers` or `removeFollowers`. Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` /… */
		followers?: Array<string>;
		/** (Optional) Followers to add to this organization (OID, ID, or email). Special values: - "me": the current user follows the organization - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL when… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove from this organization (OID, ID, or email). Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` / `"app|team"` / `"app|team|channel"` / `"app|/path"` (the application). Needs edit access to the organization, even for only… */
		removeFollowers?: Array<string>;
		/** (Optional) New display name for this organization (Markdown supported). Needs an admin of the organization. */
		name?: string;
	};
	'partners.get': {
		/** External team OID. */
		oid: string;
	};
	'partners.list': {
		/** Project OID. */
		projectOid: string;
	};
	'partners.listById': {
		/** Project ID. */
		projectId: string;
	};
	'projects.addApprovalCategory': {
		/** Project OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) for the category, or `compact` for just `{"id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users allowed to request approval in this category. - Omit or `null`: anyone can request. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		claimers?: Array<string>;
		/** (Optional) Users allowed to approve, reject, or request changes in this category. - Omit or `null`: anyone can respond. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		approvers?: Array<string>;
		/** Display name. */
		name: string;
		/** Category identifier (URL-safe). Must be unique within the project. The identifier `""` is reserved for the implicit default category. */
		id: string;
	};
	'projects.addApprovalCategoryById': {
		/** Project ID. */
		id: string;
		/** (Optional) Response shape: `full` (default) for the category, or `compact` for just `{"id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Users allowed to request approval in this category. - Omit or `null`: anyone can request. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		claimers?: Array<string>;
		/** (Optional) Users allowed to approve, reject, or request changes in this category. - Omit or `null`: anyone can respond. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		approvers?: Array<string>;
		/** Display name. */
		name: string;
		/** Category identifier (URL-safe). Must be unique within the project. The identifier `""` is reserved for the implicit default category. */
		newId: string;
	};
	'projects.addField': {
		/** Project OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Options, each an object with `name` and an optional `color` — not a plain string. Example: `[{"name": "High", "color": "13"}, {"name": "Low"}]`. */
		options?: Array<QuireFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Conditional-format rules. Applicable to `date`, `number`, `money`, `duration`, `lookup`, and `formula` fields whose `resultType` resolves to one of those. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** Unique name for this field. Must be a non-empty string of at most 1,280 characters, and must not contain `}`, `"`, or `\`. */
		name: string;
		/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. A key for another type, such as `options` on a `number` field, returns `400`. */
		type:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'projects.addFieldById': {
		/** Project ID. */
		id: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. When omitted on a money field, defaults to `$`. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Options, each an object with `name` and an optional `color` — not a plain string. Example: `[{"name": "High", "color": "13"}, {"name": "Low"}]`. */
		options?: Array<QuireFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity (e.g. user OIDs when `lookupType=User`). Values are numbers. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. Default: `User`. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Conditional-format rules. Applicable to `date`, `number`, `money`, `duration`, `lookup`, and `formula` fields whose `resultType` resolves to one of those. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** Unique name for this field. Must be a non-empty string of at most 1,280 characters, and must not contain `}`, `"`, or `\`. */
		name: string;
		/** Field type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file`; an insight's field is `formula` or `lookup`. A key for another type, such as `options` on a `number` field, returns `400`. */
		type:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'projects.exportCsv': {
		/** Project OID. */
		oid: string;
		/** Task status filter. Use `active` for active tasks, `completed` for completed tasks, or `all` for all tasks. Default: `all`. */
		status?: string;
		/** Whether to merge multiple values of the same header into one column (e.g., all tags in a single column). Default: `false`. */
		merge?: boolean;
		/** Whether to include task comments, oldest first. Each is the author's name and when it was posted, in the user's locale and time zone, followed by a colon, a line feed and the comment, e.g. `Tom Yeh, Nov 3, 2026 14:30:\nLooks good`. With `merge`, a task's comments are in one column, separated by… */
		comments?: boolean;
	};
	'projects.exportCsvById': {
		/** Project ID. */
		id: string;
		/** Task status filter. Use `active` for active tasks, `completed` for completed tasks, or `all` for all tasks. Default: `all`. */
		status?: string;
		/** Whether to merge multiple values of the same header into one column (e.g., all tags in a single column). Default: `false`. */
		merge?: boolean;
		/** Whether to include task comments, oldest first. Each is the author's name and when it was posted, in the user's locale and time zone, followed by a colon, a line feed and the comment, e.g. `Tom Yeh, Nov 3, 2026 14:30:\nLooks good`. With `merge`, a task's comments are in one column, separated by… */
		comments?: boolean;
	};
	'projects.exportJson': {
		/** Project OID. */
		oid: string;
		/** Task status filter. Use `active` for active tasks, `completed` for completed tasks, or `all` for all tasks. Default: `all`. */
		status?: string;
	};
	'projects.exportJsonById': {
		/** Project ID. */
		id: string;
		/** Task status filter. Use `active` for active tasks, `completed` for completed tasks, or `all` for all tasks. Default: `all`. */
		status?: string;
	};
	'projects.get': {
		/** Project OID, or `-` for My Tasks. */
		oid: string;
	};
	'projects.getById': {
		/** Project ID, or `-` for My Tasks. */
		id: string;
	};
	'projects.list': {
		/** Whether to include archived projects. By default, archived projects are excluded. If the parameter is present without a value, `true` is assumed. */
		archived?: boolean;
		/** Whether to return only projects to which you can add tasks. Default: `false`. If the parameter is present without a value, `true` is assumed. */
		'add-task'?: boolean;
	};
	'projects.listByOrganization': {
		/** Organization OID. */
		organizationOid: string;
		/** Whether to include archived projects. By default, archived projects are excluded. If the parameter is present without a value, `true` is assumed. */
		archived?: boolean;
		/** Whether to return only projects to which you can add tasks. Default: `false`. If the parameter is present without a value, `true` is assumed. */
		'add-task'?: boolean;
	};
	'projects.listByOrganizationById': {
		/** Organization ID. */
		organizationId: string;
		/** Whether to include archived projects. By default, archived projects are excluded. If the parameter is present without a value, `true` is assumed. */
		archived?: boolean;
		/** Whether to return only projects to which you can add tasks. Default: `false`. If the parameter is present without a value, `true` is assumed. */
		'add-task'?: boolean;
	};
	'projects.moveField': {
		/** Project OID. */
		oid: string;
		/** Name of the field to move. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Name of the field to insert before. If omitted, the field is moved to the end. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		before?: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'projects.moveFieldById': {
		/** Project ID. */
		id: string;
		/** Name of the field to move. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Name of the field to insert before. If omitted, the field is moved to the end. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		before?: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'projects.removeApprovalCategory': {
		/** Project OID. */
		oid: string;
		/** Category id. */
		catId: string;
	};
	'projects.removeApprovalCategoryById': {
		/** Project ID. */
		id: string;
		/** Category id. */
		catId: string;
	};
	'projects.removeField': {
		/** Project OID. */
		oid: string;
		/** Name of the field to remove. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
	};
	'projects.removeFieldById': {
		/** Project ID. */
		id: string;
		/** Name of the field to remove. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
	};
	'projects.renameField': {
		/** Project OID. */
		oid: string;
		/** Current field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** New field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		'new-name': string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'projects.renameFieldById': {
		/** Project ID. */
		id: string;
		/** Current field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** New field name. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		'new-name': string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'projects.update': {
		/** Project OID. */
		oid: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Public toggle. Specify true to make this project public; specify false to make it private. Making it public needs a plan with public projects; otherwise `402` (`code` `469`). */
		public?: boolean;
		/** (Optional) New description for this project (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Target due date for this project: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. `null` clears it. Needs a project admin. */
		due?: string;
		/** (Optional) Target start date for this project: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. `null` clears it. Needs a project admin. */
		start?: string;
		/** (Optional) Followers to replace the current followers of this project (OID, ID, or email). This replaces all existing followers. To modify incrementally, use `addFollowers` or `removeFollowers`. Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` /… */
		followers?: Array<string>;
		/** (Optional) Followers to add to this project (OID, ID, or email). Special values: - "me": the current user follows the project - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL when invoking… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove from this project (OID, ID, or email). Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` / `"app|team"` / `"app|team|channel"` / `"app|/path"` (the application). With read access only, `addFollowers` and `removeFollowers` may… */
		removeFollowers?: Array<string>;
		/** (Optional) Archive toggle. Specify true to archive this project; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this project (Markdown supported). */
		name?: string;
	};
	'projects.updateApprovalCategory': {
		/** Project OID. */
		oid: string;
		/** Category id. */
		catId: string;
		/** (Optional) Response shape: `full` (default) for the category, or `compact` for just `{"id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New claimers list — users allowed to request approval in this category. - `null`: anyone can request. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		claimers?: Array<string>;
		/** (Optional) New approvers list — users allowed to approve, reject, or request changes in this category. - `null`: anyone can respond. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		approvers?: Array<string>;
		/** (Optional) New display name. */
		name?: string;
	};
	'projects.updateApprovalCategoryById': {
		/** Project ID. */
		id: string;
		/** Category id. */
		catId: string;
		/** (Optional) Response shape: `full` (default) for the category, or `compact` for just `{"id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New claimers list — users allowed to request approval in this category. - `null`: anyone can request. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		claimers?: Array<string>;
		/** (Optional) New approvers list — users allowed to approve, reject, or request changes in this category. - `null`: anyone can respond. - `[]` (empty list): admins only. - List of user OIDs: those specific users. */
		approvers?: Array<string>;
		/** (Optional) New display name. */
		name?: string;
	};
	'projects.updateById': {
		/** Project ID. */
		id: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Public toggle. Specify true to make this project public; specify false to make it private. Making it public needs a plan with public projects; otherwise `402` (`code` `469`). */
		public?: boolean;
		/** (Optional) New description for this project (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Target due date for this project: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. `null` clears it. Needs a project admin. */
		due?: string;
		/** (Optional) Target start date for this project: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. `null` clears it. Needs a project admin. */
		start?: string;
		/** (Optional) Followers to replace the current followers of this project (OID, ID, or email). This replaces all existing followers. To modify incrementally, use `addFollowers` or `removeFollowers`. Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` /… */
		followers?: Array<string>;
		/** (Optional) Followers to add to this project (OID, ID, or email). Special values: - "me": the current user follows the project - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL when invoking… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove from this project (OID, ID, or email). Accepts the same special values as `addFollowers`: `"me"` (the current user) and `"app"` / `"app|team"` / `"app|team|channel"` / `"app|/path"` (the application). With read access only, `addFollowers` and `removeFollowers` may… */
		removeFollowers?: Array<string>;
		/** (Optional) Archive toggle. Specify true to archive this project; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this project (Markdown supported). */
		name?: string;
	};
	'projects.updateField': {
		/** Project OID. */
		oid: string;
		/** Name of the field to update. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. Pass `$` to reset a money field to its default. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Replacement option list, each an object with `name`, an optional `color`, and an optional `from`. It replaces the entire set; `[]` removes every option. To rename an option, give its current name in `from`, e.g. `{"name": "Critical", "from": "High"}`; tasks set to it… */
		options?: Array<QuireUpdateFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity. Replaces the entire map. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Replacement conditional-format rules. It replaces the entire list; `[]` removes every rule. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** (Optional) Field type. Immutable on update — if supplied, must match the existing field's type. Usually omitted; include only to verify the stored type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`,… */
		type?:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'projects.updateFieldById': {
		/** Project ID. */
		id: string;
		/** Name of the field to update. Percent-encode it, e.g. `Billable%20Amount` for `Billable Amount`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		name: string;
		/** (Optional) Response shape: `full` (default) for the field definition, or `compact` for just `{"name": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional, `number` only) Format the value as a percentage. */
		percent?: boolean;
		/** (Optional, `money`/`formula` only) Currency symbol. Pass `$` to reset a money field to its default. */
		currency?: string;
		/** (Optional) Hide this field and its values from guests and from the visitors of a public project or of a share link. A choice only without `viewMembers`; with it, the field is always hidden from them, so `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional, `select` only) Replacement option list, each an object with `name`, an optional `color`, and an optional `from`. It replaces the entire set; `[]` removes every option. To rename an option, give its current name in `from`, e.g. `{"name": "Critical", "from": "High"}`; tasks set to it… */
		options?: Array<QuireUpdateFieldOptionInput>;
		/** (Optional, `lookup` only) Map from lookup key to numeric value. Keys are OIDs of the configured `lookupType` entity. Replaces the entire map. */
		lookup?: Record<string, QuireNumberInput>;
		/** (Optional) Allow multiple values. Applies to `select`, `user`, `task`, and `file` (always true for `file`). */
		multiple?: boolean;
		/** (Optional) Hide this field from the task detail panel. */
		hidden?: boolean;
		/** (Optional) Clear this field when duplicating a task. */
		clearOnDup?: boolean;
		/** (Optional) Users who can view this field's values; an admin not named sees the definition, not the values. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user, and must be a member of the field's owner, an external team's member included. Pass `[]` for the admins only,… */
		viewMembers?: Array<string>;
		/** (Optional) Users who can edit the values, in the same form as `viewMembers`; an admin not named can't. Editing also requires viewing the field. Pass `[]` for the admins only, or null for anyone who can edit the task. `locked` stops editing in Quire regardless of this list; the API ignores the… */
		editMembers?: Array<string>;
		/** (Optional) Lock the values: no one can edit them in Quire, admins included, while the API still can, e.g., to push values from another system. */
		locked?: boolean;
		/** (Optional, `date` only) Include time-of-day in addition to the date. */
		withTime?: boolean;
		/** (Optional, `number`/`money` only) Number of decimal digits. `-1` means no rounding. */
		ndecimal?: -1 | 0 | 1 | 2 | 3;
		/** (Optional, `duration`/`formula` only) Duration display format. */
		durationFormat?:
			| 'hh:mm:ss'
			| 'hh:mm'
			| '1h1m'
			| '1h'
			| '1d1h'
			| 'dd:hh:mm:ss'
			| 'dd:hh:mm'
			| 'dd:hh';
		/** (Optional, `formula` only) Formula expression, at most 5,120 characters. */
		formula?: string;
		/** (Optional, `formula` only) Expected result type. */
		resultType?: 'text' | 'number' | 'money' | 'date' | 'duration' | 'checkbox';
		/** (Optional, `lookup` only) Source type for lookup keys. */
		lookupType?: 'User' | 'Task' | 'Project' | 'Organization';
		/** (Optional) Replacement conditional-format rules. It replaces the entire list; `[]` removes every rule. */
		conditionFormat?: Array<QuireFieldConditionFormatInput>;
		/** (Optional) Field type. Immutable on update — if supplied, must match the existing field's type. Usually omitted; include only to verify the stored type. A project's field is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`,… */
		type?:
			| 'text'
			| 'number'
			| 'money'
			| 'date'
			| 'duration'
			| 'select'
			| 'checkbox'
			| 'user'
			| 'task'
			| 'hyperlink'
			| 'email'
			| 'formula'
			| 'file'
			| 'lookup';
	};
	'rateLimits.get': {
		/** Organization OID. */
		oid: string;
	};
	'rateLimits.getById': {
		/** Organization ID. */
		id: string;
	};
	'reminders.create': {
		/** What the reminder belongs to: `project`, `organization`, `folder`, `smart-folder`, or `task`. **Always required**; it doesn't default to `project`. With `task`, the reminder is attached to that task and belongs to the task's project. A reminder cannot be moved to another task afterwards, and the… */
		ownerType: string;
		/** OID of what the reminder belongs to — a project, organization, folder, smart folder, or task, per `ownerType`. Pass `-` with `ownerType` `project` for My Tasks, i.e. a personal reminder, visible to nobody else. */
		ownerOid: string;
		/** (Optional) Response shape: - `full` (default): the full reminder record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** When this reminder fires (UTC, ISO 8601). A plain instant — there is no all-day reminder, so a bare date is midnight UTC. Required for a reminder that has no task, or whose task has neither a start nor a due date. Rejected with `400` when the task already has a start or due date: the reminder… */
		when?: string;
		/** (Optional) How this reminder repeats; `when` is the first occurrence. Rejected with `400` on a reminder whose task has a start or due date — it then repeats with its task's schedule, so a rule of its own would be ignored. */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) When to notify before the fire time, one notification each. Omit it for a single notification at the fire time, which is the default (`[{"minutes": 0}]`). Each entry is an object naming exactly one of `minutes` (an absolute offset) and `days` (calendar days, so a lead spanning a… */
		leads?: Array<QuireReminderLeadInput>;
		/** (Optional) Text to show instead of the default message. Only inline Markdown applies: `bold`, `*italic*`, `~~strikethrough~~`, `` `code` `` and links; anything else, such as a list or a heading, stays literal text. At most 1,280 characters, not counting the markup (`400` otherwise). */
		name?: string;
		/** (Optional) OID of the external team to share this reminder with; it then reaches every member of the project and of that team. Only a project's reminder can carry one, and it cannot be combined with a `members` list (`[]` included) — both are `400`. Without a task, it must be one of the… */
		partner?: string;
		/** (Optional) Users who can see this reminder, and the only ones it notifies. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field — only the authenticated user. This is the default, except with `partner`: then every member of the project and of that team.… */
		members?: Array<string>;
	};
	'reminders.createById': {
		/** What the reminder belongs to: `project`, `organization`, `folder`, or `smart-folder`. Always required. */
		ownerType: string;
		/** ID of what the reminder belongs to. Pass `-` with `ownerType` `project` for My Tasks, i.e. a personal reminder, visible to nobody else. */
		ownerId: string;
		/** (Optional) Response shape: - `full` (default): the full reminder record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** When this reminder fires (UTC, ISO 8601). A plain instant — there is no all-day reminder, so a bare date is midnight UTC. Required for a reminder that has no task, or whose task has neither a start nor a due date. Rejected with `400` when the task already has a start or due date: the reminder… */
		when?: string;
		/** (Optional) How this reminder repeats; `when` is the first occurrence. Rejected with `400` on a reminder whose task has a start or due date — it then repeats with its task's schedule, so a rule of its own would be ignored. */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) When to notify before the fire time, one notification each. Omit it for a single notification at the fire time, which is the default (`[{"minutes": 0}]`). Each entry is an object naming exactly one of `minutes` (an absolute offset) and `days` (calendar days, so a lead spanning a… */
		leads?: Array<QuireReminderLeadInput>;
		/** (Optional) Text to show instead of the default message. Only inline Markdown applies: `bold`, `*italic*`, `~~strikethrough~~`, `` `code` `` and links; anything else, such as a list or a heading, stays literal text. At most 1,280 characters, not counting the markup (`400` otherwise). */
		name?: string;
		/** (Optional) OID of the external team to share this reminder with; it then reaches every member of the project and of that team. Only a project's reminder can carry one, and it cannot be combined with a `members` list (`[]` included) — both are `400`. Without a task, it must be one of the… */
		partner?: string;
		/** (Optional) Users who can see this reminder, and the only ones it notifies. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field — only the authenticated user. This is the default, except with `partner`: then every member of the project and of that team.… */
		members?: Array<string>;
	};
	'reminders.createForTaskById': {
		/** ID of the project the task belongs to. */
		projectId: string;
		/** ID of the task, an integer unique within its project. */
		taskId: number;
		/** (Optional) Response shape: - `full` (default): the full reminder record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** When this reminder fires (UTC, ISO 8601). A plain instant — there is no all-day reminder, so a bare date is midnight UTC. Required for a reminder that has no task, or whose task has neither a start nor a due date. Rejected with `400` when the task already has a start or due date: the reminder… */
		when?: string;
		/** (Optional) How this reminder repeats; `when` is the first occurrence. Rejected with `400` on a reminder whose task has a start or due date — it then repeats with its task's schedule, so a rule of its own would be ignored. */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) When to notify before the fire time, one notification each. Omit it for a single notification at the fire time, which is the default (`[{"minutes": 0}]`). Each entry is an object naming exactly one of `minutes` (an absolute offset) and `days` (calendar days, so a lead spanning a… */
		leads?: Array<QuireReminderLeadInput>;
		/** (Optional) Text to show instead of the default message. Only inline Markdown applies: `bold`, `*italic*`, `~~strikethrough~~`, `` `code` `` and links; anything else, such as a list or a heading, stays literal text. At most 1,280 characters, not counting the markup (`400` otherwise). */
		name?: string;
		/** (Optional) OID of the external team to share this reminder with; it then reaches every member of the project and of that team. Only a project's reminder can carry one, and it cannot be combined with a `members` list (`[]` included) — both are `400`. Without a task, it must be one of the… */
		partner?: string;
		/** (Optional) Users who can see this reminder, and the only ones it notifies. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field — only the authenticated user. This is the default, except with `partner`: then every member of the project and of that team.… */
		members?: Array<string>;
	};
	'reminders.delete': {
		/** OID of the reminder to delete. */
		oid: string;
	};
	'reminders.get': {
		/** OID of the reminder. */
		oid: string;
	};
	'reminders.listByOwner': {
		/** What the reminder belongs to: `project`, `organization`, `folder`, `smart-folder`, or `task`. **Always required**; it doesn't default to `project`. With `task`, the reminder is attached to that task and belongs to the task's project. A reminder cannot be moved to another task afterwards, and the… */
		ownerType: string;
		/** OID of what the reminder belongs to — a project, organization, folder, smart folder, or task, per `ownerType`. Pass `-` with `ownerType` `project` for My Tasks, i.e. a personal reminder, visible to nobody else. */
		ownerOid: string;
		/** (Optional) Page size, 1..1000. Omit it to return every reminder in one bare array, which is the default; pass `no` to ask for that explicitly. With `?limit=N`, the **last** item of the response carries an extra `cursor` field when more reminders remain; pass it back as `?cursor=` for the next… */
		limit?: string;
		/** (Optional) Resume after this item. Pass the `cursor` of the last item of the previous page, verbatim. Reminders are ordered by `oid`. That order is stable, but it is **not** chronological — do not read it as oldest-first, and sort by the field you care about after fetching. */
		cursor?: string;
		/** (Optional) Lists only the reminders that fire: - `standalone`: at their own `when` — those with no task, or on a task with neither a start nor a due date. - `anchored`: from their task's due date, or its start date if it has no due date. Their `when` is omitted. Omit it to list both.… */
		timing?: 'standalone' | 'anchored';
		/** (Optional) Which reminders to list: - `active`: only those with a notification still to come — not one whose notifications are all past, nor one on a completed or archived task. - `all` (default): every reminder. A page still holds `limit` reminders while that many remain. */
		status?: 'active' | 'all';
	};
	'reminders.listByOwnerById': {
		/** What the reminders belong to: `project`, `organization`, `folder`, or `smart-folder`. Always required. */
		ownerType: string;
		/** ID of what the reminders belong to. Pass `-` with `ownerType` `project` for My Tasks. */
		ownerId: string;
		/** (Optional) Page size, 1..1000. Omit it to return every reminder in one bare array, which is the default; pass `no` to ask for that explicitly. With `?limit=N`, the **last** item of the response carries an extra `cursor` field when more reminders remain; pass it back as `?cursor=` for the next… */
		limit?: string;
		/** (Optional) Resume after this item. Pass the `cursor` of the last item of the previous page, verbatim. Reminders are ordered by `oid`. That order is stable, but it is **not** chronological — do not read it as oldest-first, and sort by the field you care about after fetching. */
		cursor?: string;
		/** (Optional) Lists only the reminders that fire: - `standalone`: at their own `when` — those with no task, or on a task with neither a start nor a due date. - `anchored`: from their task's due date, or its start date if it has no due date. Their `when` is omitted. Omit it to list both.… */
		timing?: 'standalone' | 'anchored';
		/** (Optional) Which reminders to list: - `active`: only those with a notification still to come — not one whose notifications are all past, nor one on a completed or archived task. - `all` (default): every reminder. A page still holds `limit` reminders while that many remain. */
		status?: 'active' | 'all';
	};
	'reminders.listByTaskById': {
		/** ID of the project the task belongs to. */
		projectId: string;
		/** ID of the task, an integer unique within its project. */
		taskId: number;
		/** (Optional) Page size, 1..1000. Omit it to return every reminder in one bare array, which is the default; pass `no` to ask for that explicitly. With `?limit=N`, the **last** item of the response carries an extra `cursor` field when more reminders remain; pass it back as `?cursor=` for the next… */
		limit?: string;
		/** (Optional) Resume after this item. Pass the `cursor` of the last item of the previous page, verbatim. Reminders are ordered by `oid`. That order is stable, but it is **not** chronological — do not read it as oldest-first, and sort by the field you care about after fetching. */
		cursor?: string;
		/** (Optional) Lists only the reminders that fire: - `standalone`: at their own `when` — those with no task, or on a task with neither a start nor a due date. - `anchored`: from their task's due date, or its start date if it has no due date. Their `when` is omitted. Omit it to list both.… */
		timing?: 'standalone' | 'anchored';
		/** (Optional) Which reminders to list: - `active`: only those with a notification still to come — not one whose notifications are all past, nor one on a completed or archived task. - `all` (default): every reminder. A page still holds `limit` reminders while that many remain. */
		status?: 'active' | 'all';
	};
	'reminders.update': {
		/** OID of the reminder to update. */
		oid: string;
		/** (Optional) Response shape: - `full` (default): the full reminder record. - `compact`: the OID only (`{"oid": "…"}`). Saves payload, tokens, and a server-side reload + render, so prefer it when you only need the OID to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) When this reminder fires (UTC, ISO 8601). Rejected with `400` on a reminder whose task has a start or due date — it fires from the task's schedule, so a `when` of its own would be ignored — and also when set to null on one that has no other time to fire from. */
		when?: string | null;
		/** (Optional) How this reminder repeats; null stops it repeating. Rejected with `400` on a reminder whose task has a start or due date, for the same reason as `when`. */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) When to notify before the fire time, one notification each. Replaces the current list. Each entry is an object naming exactly one of `minutes` (an absolute offset) and `days` (calendar days, so a lead spanning a daylight-saving transition keeps its wall-clock time), the latter taking… */
		leads?: Array<QuireReminderLeadInput>;
		/** (Optional) Text to show instead of the default message. Pass null to fall back to the default. Only inline Markdown applies: `bold`, `*italic*`, `~~strikethrough~~`, `` `code` `` and links; anything else, such as a list or a heading, stays literal text. At most 1,280 characters, not counting the… */
		name?: string | null;
	};
	'statuses.create': {
		/** Project OID to add the status to. */
		projectOid: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"value": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Status color index from Quire’s predefined palette. If omitted, a color will be generated automatically. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). */
		color?: string;
		/** Display name of the status. */
		name: string;
		/** Non-negative integer indicating progress. Must be unique within its context (e.g., project); a value already in use returns `409`. Values ≥ 100 are treated as completed. When listing or searching tasks, `?status=100` (or `completed`) matches every completed status; values above 100 can't be… */
		value: number;
	};
	'statuses.createById': {
		/** Project ID to add the status to. */
		projectId: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"value": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Status color index from Quire’s predefined palette. If omitted, a color will be generated automatically. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). */
		color?: string;
		/** Display name of the status. */
		name: string;
		/** Non-negative integer indicating progress. Must be unique within its context (e.g., project); a value already in use returns `409`. Values ≥ 100 are treated as completed. When listing or searching tasks, `?status=100` (or `completed`) matches every completed status; values above 100 can't be… */
		value: number;
	};
	'statuses.delete': {
		/** Project OID. */
		projectOid: string;
		/** Status value to delete. */
		value: number;
	};
	'statuses.deleteById': {
		/** Project ID. */
		projectId: string;
		/** Status value to delete. */
		value: number;
	};
	'statuses.get': {
		/** Project OID. */
		projectOid: string;
		/** Status value to fetch. */
		value: number;
	};
	'statuses.getById': {
		/** Project ID. */
		projectId: string;
		/** Status value to fetch. */
		value: number;
	};
	'statuses.list': {
		/** Project OID. */
		projectOid: string;
	};
	'statuses.listById': {
		/** Project ID. */
		projectId: string;
	};
	'statuses.update': {
		/** Project OID. */
		projectOid: string;
		/** Status value to update. */
		value: number;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"value": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Status color index from Quire’s predefined palette (two digits: first 0–5, second 0–7; e.g., `35`). */
		color?: string;
		/** (Optional) New display name for the status. */
		name?: string;
		/** (Optional) New numeric status value. Non-negative integer indicating progress. Must be unique within the project; a value already in use returns `409`. Values ≥ 100 are treated as completed. When listing or searching tasks, `?status=100` (or `completed`) matches every completed status; values… */
		newValue?: number;
	};
	'statuses.updateById': {
		/** Project ID. */
		projectId: string;
		/** Status value to update. */
		value: number;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"value": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Status color index from Quire’s predefined palette (two digits: first 0–5, second 0–7; e.g., `35`). */
		color?: string;
		/** (Optional) New display name for the status. */
		name?: string;
		/** (Optional) New numeric status value. Non-negative integer indicating progress. Must be unique within the project; a value already in use returns `409`. Values ≥ 100 are treated as completed. When listing or searching tasks, `?status=100` (or `completed`) matches every completed status; values… */
		newValue?: number;
	};
	'storage.delete': {
		/** The key. Any string except `id` and `list`, and one starting with `:}>`. */
		name: string;
	};
	'storage.get': {
		/** The key. Any string except `id` and `list`, and one starting with `:}>`. */
		name: string;
	};
	'storage.list': Record<string, never>;
	'storage.listByPrefix': {
		/** Key prefix to match. */
		prefix: string;
	};
	'storage.update': {
		/** The key. Any string except `id` and `list`, and one starting with `:}>`. */
		name: string;
		value?: QuireStorageValueInput;
	};
	'sublists.create': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/abc123` is equivalent to `/project/abc123`. */
		ownerType: string;
		/** OID of the owner the new sublist will belong to. */
		ownerOid: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Whether every task belongs to the sublist by default. Default: `false` — only the tasks in `includes` are in it, with their subtasks. With `true`, every task of the owner is in it; leave tasks out afterwards by updating the sublist with `changes` (`"exclude": true`). Settable only… */
		all?: boolean;
		/** (Optional) List of task OIDs to include in this sublist. All descendants of the specified tasks will be included as well. */
		includes?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Target due date: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. */
		due?: string;
		/** (Optional) Target start date: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. */
		start?: string;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'sublists.createById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/id/foo` is equivalent to `/id/project/foo`. */
		ownerType: string;
		/** ID of the owner the new sublist will belong to. */
		ownerId: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Whether every task belongs to the sublist by default. Default: `false` — only the tasks in `includes` are in it, with their subtasks. With `true`, every task of the owner is in it; leave tasks out afterwards by updating the sublist with `changes` (`"exclude": true`). Settable only… */
		all?: boolean;
		/** (Optional) List of task OIDs to include in this sublist. All descendants of the specified tasks will be included as well. */
		includes?: Array<string>;
		/** (Optional) Description of the record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image identifier, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** Display name of the record (Markdown supported). */
		name: string;
		/** (Optional) ID for this record, unique among the owner's records of the same kind (e.g. a project's sublists). If omitted or invalid, Quire derives one from `name`; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
		/** (Optional) OID of the external team to share this record with; it is then shared with the members of the project and of that team, and is always `private`. Only a project's record can carry one — an organization, a folder or a smart folder has no external team — and it must be one of the… */
		partner?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; defaults to false (everyone). Otherwise it is always true: a record shared with an external team,… */
		private?: boolean;
		/** (Optional) Target due date: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. */
		due?: string;
		/** (Optional) Target start date: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. */
		start?: string;
		/** (Optional) Users who can see this record, and the only ones it is shown to. Each entry is a user ID, OID, or email, or `"me"` for the authenticated user. - Omit the field, or pass null — every member of the owner can see it, and so can guests and the visitors of a public project or of a share… */
		members?: Array<string>;
	};
	'sublists.delete': {
		/** OID of the sublist to delete. */
		oid: string;
	};
	'sublists.deleteById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** ID of the owner. */
		ownerId: string;
		/** ID of the sublist to delete. */
		sublistId: string;
	};
	'sublists.get': {
		/** OID of the sublist. */
		oid: string;
	};
	'sublists.getById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** ID of the owner the sublist belongs to. */
		ownerId: string;
		/** ID of the sublist. */
		sublistId: string;
	};
	'sublists.list': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/list/abc123` is equivalent to `/list/project/abc123`. */
		ownerType: string;
		/** OID of the owner. */
		ownerOid: string;
	};
	'sublists.listById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/list/id/foo` is equivalent to `/list/id/project/foo`. */
		ownerType: string;
		/** ID of the owner. */
		ownerId: string;
	};
	'sublists.restore': {
		/** OID of the sublist to restore. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'sublists.restoreById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/undo-remove/id/foo/bar` is equivalent to `/undo-remove/id/project/foo/bar`. */
		ownerType: string;
		/** ID of the owner. */
		ownerId: string;
		/** ID of the sublist to restore. */
		sublistId: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'sublists.update': {
		/** OID of the sublist to update. */
		oid: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Tasks to add to or remove from this sublist, applied in order. Each item is `{"task": "", "exclude": false, "single": false}`: - `exclude: true` removes the task instead of adding it. - `single: true` changes only the task itself; by default its subtasks follow it. A task that doesn't… */
		changes?: Array<QuireChangeInput>;
		/** (Optional) Target due date for this record: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. */
		due?: string;
		/** (Optional) Target start date for this record: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. */
		start?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'sublists.updateById': {
		/** Owner type. One of `project`, `organization`, `folder`, or `smart-folder`. If omitted, `project` is assumed. For example, `/id/my_project/1234` is equivalent to `/id/project/my_project/1234`. */
		ownerType: string;
		/** ID of the owner. */
		ownerId: string;
		/** ID of the sublist to update. */
		sublistId: string;
		/** (Optional) Response shape: `full` (default) returns the full sublist record; `compact` returns only `{"oid": "…", "id": "…"}`, which is cheaper — use it when you don't need the record back. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Tasks to add to or remove from this sublist, applied in order. Each item is `{"task": "", "exclude": false, "single": false}`: - `exclude: true` removes the task instead of adding it. - `single: true` changes only the task itself; by default its subtasks follow it. A task that doesn't… */
		changes?: Array<QuireChangeInput>;
		/** (Optional) Target due date for this record: a date only, e.g. `2024-05-25`; a value with a time of day returns `400`. */
		due?: string;
		/** (Optional) Target start date for this record: a date only, e.g. `2024-01-02`; a value with a time of day returns `400`. */
		start?: string;
		/** (Optional) Hide this record from guests and from the visitors of a public project or of a share link, like a custom field's `private`. A choice only when `members` is null and `partner` is null; otherwise it is always true, and `false` is rejected with `400`. */
		private?: boolean;
		/** (Optional) New description for this record (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Icon image for this record, one of the listed values. */
		image?:
			| 'icon-view-list'
			| 'icon-view-kanban'
			| 'icon-grid'
			| 'icon-view-timeline'
			| 'icon-calendar'
			| 'icon-timer'
			| 'icon-briefcase-o'
			| 'icon-rocket-o'
			| 'icon-bug-o'
			| 'icon-user-o'
			| 'icon-colleagues-o'
			| 'icon-lightbulb-o'
			| 'icon-leaf-o'
			| 'icon-clapperboard'
			| 'icon-sitemap-o'
			| 'icon-list'
			| 'icon-flash-on-o'
			| 'icon-piggy-bank-o'
			| 'icon-graduation-cap-o'
			| 'icon-paper-plane-o'
			| 'icon-globe-o'
			| 'icon-music-o'
			| 'icon-detail'
			| 'icon-beach-o'
			| 'icon-paper'
			| 'icon-home-o'
			| 'icon-building'
			| 'icon-database-o'
			| 'icon-microscope-o'
			| 'icon-hamburger-o'
			| 'icon-trophy-o'
			| 'icon-thumbs-o-up'
			| 'icon-thumbs-o-down'
			| 'icon-smile-o'
			| 'icon-frown-o'
			| 'icon-meh-o'
			| 'icon-bullseye'
			| 'icon-incomplete'
			| 'icon-filter-o'
			| 'icon-comment'
			| 'icon-view-insight'
			| 'icon-view-dashboard'
			| 'icon-square-dotted-o';
		/** (Optional) Icon color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `37`, `57`). NOT a CSS hex color. */
		iconColor?: string;
		/** (Optional) Archive toggle. Specify true to archive this record; specify false to unarchive. */
		archived?: boolean;
		/** (Optional) New display name for this record. */
		name?: string;
		/** (Optional) New ID for this record, unique among the owner's records of the same kind. If invalid, Quire derives one from the name; if already taken, Quire changes it by appending characters. Neither is an error, so read the `id` back from the response. */
		id?: string;
	};
	'tags.create': {
		/** OID of the project to add the new tag to. Specify "-" to add it to personal tasks (My Tasks, not in a specific project). */
		projectOid: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"oid": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Whether this tag is global (available in all projects of the project's organization). If omitted, the tag is not global. `true` requires the right to manage the organization's tags; otherwise `403`. */
		global?: boolean;
		/** (Optional) Tag color index from Quire’s predefined palette. If omitted, a color will be generated automatically. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). */
		color?: string;
		/** Display name of the tag. */
		name: string;
	};
	'tags.createById': {
		/** ID of the project to add the new tag to. Specify "-" to add it to personal tasks (My Tasks, not in a specific project). */
		projectId: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"oid": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Whether this tag is global (available in all projects of the project's organization). If omitted, the tag is not global. `true` requires the right to manage the organization's tags; otherwise `403`. */
		global?: boolean;
		/** (Optional) Tag color index from Quire’s predefined palette. If omitted, a color will be generated automatically. Two-digit code: first digit 0–5, second digit 0–7 (e.g., `35`). */
		color?: string;
		/** Display name of the tag. */
		name: string;
	};
	'tags.delete': {
		/** OID of the tag to delete. */
		oid: string;
	};
	'tags.get': {
		/** OID of the tag to fetch. */
		oid: string;
	};
	'tags.list': {
		/** OID of the project. Specify "-" to list tags used in personal tasks (My Tasks, not in a specific project). */
		projectOid: string;
	};
	'tags.listById': {
		/** ID of the project. Specify "-" to list tags used in personal tasks (My Tasks, not in a specific project). */
		projectId: string;
	};
	'tags.update': {
		/** OID of the tag to update. */
		oid: string;
		/** (Optional) Response shape: `full` (default) for the full record, or `compact` for just `{"oid": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Whether the tag is global (available across projects). If set to false, you must also provide `project`. */
		global?: boolean;
		/** (Optional) Project OID that this tag is limited to. Required when `global` is false, and ignored when it is true. Without `global`, specifying `project` returns `400`. */
		project?: string;
		/** (Optional) Tag color index from Quire's predefined palette. Two-digit code `[0-5][0-7]`: first digit 0-5, second digit 0-7 (e.g. `00`, `35`, `57`). NOT a CSS hex color. */
		color?: string;
		/** (Optional) New display name for the tag. */
		name?: string;
	};
	'tasks.addTimelog': {
		/** Task OID. */
		oid: string;
		/** End timestamp (ISO 8601, UTC). Must be on or after `start`. Sub-second precision is truncated to whole seconds. */
		end: string;
		/** Start timestamp (ISO 8601, UTC). Sub-second precision is truncated to whole seconds. */
		start: string;
		/** (Optional) User identifier (OID, ID, or email) the log is credited to. Omitted, `null`, or empty defaults to the authenticated caller. Unknown users return `400 Bad Request`. */
		user?: string;
		/** (Optional) Whether this log is billable. Omitted or `null` defaults to `true`. */
		billable?: boolean;
		/** (Optional) Free-form note for the log. Omitted, `null`, or empty stores no note. */
		note?: string;
	};
	'tasks.addTimelogById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** End timestamp (ISO 8601, UTC). Must be on or after `start`. Sub-second precision is truncated to whole seconds. */
		end: string;
		/** Start timestamp (ISO 8601, UTC). Sub-second precision is truncated to whole seconds. */
		start: string;
		/** (Optional) User identifier (OID, ID, or email) the log is credited to. Omitted, `null`, or empty defaults to the authenticated caller. Unknown users return `400 Bad Request`. */
		user?: string;
		/** (Optional) Whether this log is billable. Omitted or `null` defaults to `true`. */
		billable?: boolean;
		/** (Optional) Free-form note for the log. Omitted, `null`, or empty stores no note. */
		note?: string;
	};
	'tasks.approve': {
		/** Task OID. */
		oid: string;
		/** Approval transition to apply: `request` requests approval (or rolls forward from a decided state back to `awaiting`); `approve` / `reject` / `change` records the approver's decision. */
		state: 'request' | 'approve' | 'reject' | 'change';
		/** (Optional) Approval category ID. Defaults to the project's default category (id `""`). */
		category?: string;
		/** (Optional) Response shape: `full` (default) returns the task's [approval](#definition-Approval) record; `compact` returns only the task's `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the companion comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. Required if the body is supplied. The server prepends a `: ` line (status in the authorizing user's language; no category name for the default category) and a… */
		description: string;
		/** (Optional) If `true`, the comment is attributed to the app rather than the authorizing user (*app-as-user*, as the `asUser` flag on `POST /comment`). Default: `false`. Either way, the authorizing user, not the app, follows the task, as for any comment. */
		asUser?: boolean;
		/** (Optional) Whether to pin the companion comment on the task. Default: `false`. */
		pinned?: boolean;
	};
	'tasks.approveById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** Approval transition to apply: `request` requests approval (or rolls forward from a decided state back to `awaiting`); `approve` / `reject` / `change` records the approver's decision. */
		state: 'request' | 'approve' | 'reject' | 'change';
		/** (Optional) Approval category ID. Defaults to the project's default category (id `""`). */
		category?: string;
		/** (Optional) Response shape: `full` (default) returns the task's [approval](#definition-Approval) record; `compact` returns only the task's `{"oid": …, "id": …}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** Content of the companion comment (Markdown supported). An embedded `data:` image is rejected — upload the image as an attachment instead. Required if the body is supplied. The server prepends a `: ` line (status in the authorizing user's language; no category name for the default category) and a… */
		description: string;
		/** (Optional) If `true`, the comment is attributed to the app rather than the authorizing user (*app-as-user*, as the `asUser` flag on `POST /comment`). Default: `false`. Either way, the authorizing user, not the app, follows the task, as for any comment. */
		asUser?: boolean;
		/** (Optional) Whether to pin the companion comment on the task. Default: `false`. */
		pinned?: boolean;
	};
	'tasks.approveMany': {
		/** Project OID. */
		projectOid: string;
		/** Approval transition to apply: `request` requests approval (or rolls forward from a decided state back to `awaiting`); `approve` / `reject` / `change` records the approver's decision. Applied to every task in the batch. */
		state: 'request' | 'approve' | 'reject' | 'change';
		/** (Optional) Approval category ID. Defaults to the project's default category (id `""`). */
		category?: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.approveManyById': {
		/** Project ID. */
		projectId: string;
		/** Approval transition to apply: `request` requests approval (or rolls forward from a decided state back to `awaiting`); `approve` / `reject` / `change` records the approver's decision. Applied to every task in the batch. */
		state: 'request' | 'approve' | 'reject' | 'change';
		/** (Optional) Approval category ID. Defaults to the project's default category (id `""`). */
		category?: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.create': {
		/** OID of the project or task to which the new task will be added. If the OID refers to a project, the new task becomes a root task. If it refers to a task, the new task becomes its subtask. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		oid: string;
		/** (Optional) Placement of the new task relative to the task referenced by `oid`: - `parent` (default): child of the referenced task. - `before`: sibling immediately before the referenced task. - `after`: sibling immediately after the referenced task. Omitted or empty → same as `parent`. Any other… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) A description of the task. An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) List of subtasks to create along with this task. Each one, at any depth, costs 1 rate-limit unit and counts toward the per-call cap of 300 tasks and the plan's per-minute limit; see Rate Limits. */
		tasks?: Array<QuireCreateTaskBodyInput>;
		/** (Optional) A list of tag OIDs or names to be added to the new task. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
		tags?: Array<string>;
		/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		due?: string;
		/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely. - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time string: When to show… */
		peekaboo?: boolean | number | string;
		/** (Optional) A list of user identifiers (OID, ID, or email) to assign this task to. - Use "me" to indicate the current user. - Use "inherit" to include all assignees of the parent task. Only project members (external-team members included) can be assigned; anyone else is silently left out. An… */
		assignees?: Array<string>;
		/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
		partner?: string;
		/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		start?: string;
		/** (Optional) Makes the task repeat. Omit it for a task that doesn't repeat. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`. Default: never ends. - `weekly`… */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) Whether this task is a section. Default: false. */
		section?: boolean;
		/** (Optional) Whether this task is a milestone. Default: false. */
		milestone?: boolean;
		/** (Optional) If true, marks this task as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). In `bulk-add`, each item has its own. A nested task's `asUser` must match its top-level task's (a… */
		asUser?: boolean;
		/** (Optional) List of user identifiers (OID, ID, or email) who follow this task. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. - Use "me" for the current user. - Use "inherit" to include followers of the parent task. - Use… */
		followers?: Array<string>;
		/** (Optional) List of successor task identifiers (OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		successors?: Array<string>;
		/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
		yourField?: Record<string, QuireJsonValue>;
		/** The name of the task. */
		name: string;
		/** (Optional) Task status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Default: `0`. */
		status?: number;
		/** (Optional) Estimated time to complete, in seconds: an integer from 0 to 864,000,000 (10,000 days). `null` is the same as leaving it out. */
		etc?: number;
		/** (Optional) Task priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) Default: `0` (Medium). */
		priority?: -1 | 0 | 1 | 2;
		/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
		sourceRef?: Record<string, Record<string, QuireJsonValue>>;
	};
	'tasks.createById': {
		/** ID of the project to which this new task will be added. The task will be created as a root task. Specify "-" to add it to personal tasks (in My Tasks). */
		projectId: string;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) A description of the task. An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) List of subtasks to create along with this task. Each one, at any depth, costs 1 rate-limit unit and counts toward the per-call cap of 300 tasks and the plan's per-minute limit; see Rate Limits. */
		tasks?: Array<QuireCreateTaskBodyInput>;
		/** (Optional) A list of tag OIDs or names to be added to the new task. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
		tags?: Array<string>;
		/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		due?: string;
		/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely. - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time string: When to show… */
		peekaboo?: boolean | number | string;
		/** (Optional) A list of user identifiers (OID, ID, or email) to assign this task to. - Use "me" to indicate the current user. - Use "inherit" to include all assignees of the parent task. Only project members (external-team members included) can be assigned; anyone else is silently left out. An… */
		assignees?: Array<string>;
		/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
		partner?: string;
		/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		start?: string;
		/** (Optional) Makes the task repeat. Omit it for a task that doesn't repeat. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`. Default: never ends. - `weekly`… */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) Whether this task is a section. Default: false. */
		section?: boolean;
		/** (Optional) Whether this task is a milestone. Default: false. */
		milestone?: boolean;
		/** (Optional) If true, marks this task as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). In `bulk-add`, each item has its own. A nested task's `asUser` must match its top-level task's (a… */
		asUser?: boolean;
		/** (Optional) List of user identifiers (OID, ID, or email) who follow this task. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. - Use "me" for the current user. - Use "inherit" to include followers of the parent task. - Use… */
		followers?: Array<string>;
		/** (Optional) List of successor task identifiers (OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		successors?: Array<string>;
		/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
		yourField?: Record<string, QuireJsonValue>;
		/** The name of the task. */
		name: string;
		/** (Optional) Task status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Default: `0`. */
		status?: number;
		/** (Optional) Estimated time to complete, in seconds: an integer from 0 to 864,000,000 (10,000 days). `null` is the same as leaving it out. */
		etc?: number;
		/** (Optional) Task priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) Default: `0` (Medium). */
		priority?: -1 | 0 | 1 | 2;
		/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
		sourceRef?: Record<string, Record<string, QuireJsonValue>>;
	};
	'tasks.createMany': {
		/** OID of the project (root tasks) or anchor task (subtasks / siblings, per `?position=`). Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		oid: string;
		/** (Optional) Placement of the new tasks relative to the anchor task: `parent` (default) makes them its children; `before` / `after` make them its siblings, immediately before / after it. Any other value returns `400 Bad Request`. With a project OID, only `parent` applies; `before` / `after` are… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<QuireCreateTaskBodyInput>;
	};
	'tasks.createManyById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<QuireCreateTaskBodyInput>;
	};
	'tasks.createManySubtasksById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** Anchor task ID. */
		taskId: number;
		/** (Optional) Placement of the new tasks relative to the anchor task: `parent` (default) makes them its children; `before` / `after` make them its siblings, immediately before / after it. Any other value returns `400 Bad Request`. */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<QuireCreateTaskBodyInput>;
	};
	'tasks.createSubtaskById': {
		/** ID of the project to which the new task will be added. Specify "-" to add it to personal tasks in My Tasks. */
		projectId: string;
		/** ID of the referenced task. */
		taskId: number;
		/** (Optional) Placement of the new task relative to the task referenced by `taskId`: - `parent` (default): child of the referenced task. - `before`: sibling immediately before the referenced task. - `after`: sibling immediately after the referenced task. Omitted or empty → same as `parent`. Any… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) A description of the task. An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) List of subtasks to create along with this task. Each one, at any depth, costs 1 rate-limit unit and counts toward the per-call cap of 300 tasks and the plan's per-minute limit; see Rate Limits. */
		tasks?: Array<QuireCreateTaskBodyInput>;
		/** (Optional) A list of tag OIDs or names to be added to the new task. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
		tags?: Array<string>;
		/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		due?: string;
		/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely. - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time string: When to show… */
		peekaboo?: boolean | number | string;
		/** (Optional) A list of user identifiers (OID, ID, or email) to assign this task to. - Use "me" to indicate the current user. - Use "inherit" to include all assignees of the parent task. Only project members (external-team members included) can be assigned; anyone else is silently left out. An… */
		assignees?: Array<string>;
		/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
		partner?: string;
		/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		start?: string;
		/** (Optional) Makes the task repeat. Omit it for a task that doesn't repeat. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`. Default: never ends. - `weekly`… */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) Whether this task is a section. Default: false. */
		section?: boolean;
		/** (Optional) Whether this task is a milestone. Default: false. */
		milestone?: boolean;
		/** (Optional) If true, marks this task as created by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (created by the authorizing user). In `bulk-add`, each item has its own. A nested task's `asUser` must match its top-level task's (a… */
		asUser?: boolean;
		/** (Optional) List of user identifiers (OID, ID, or email) who follow this task. Only those listed, and anyone @mentioned in the description, follow it, so include `"me"` for the current user to follow. - Use "me" for the current user. - Use "inherit" to include followers of the parent task. - Use… */
		followers?: Array<string>;
		/** (Optional) List of successor task identifiers (OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		successors?: Array<string>;
		/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
		yourField?: Record<string, QuireJsonValue>;
		/** The name of the task. */
		name: string;
		/** (Optional) Task status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Default: `0`. */
		status?: number;
		/** (Optional) Estimated time to complete, in seconds: an integer from 0 to 864,000,000 (10,000 days). `null` is the same as leaving it out. */
		etc?: number;
		/** (Optional) Task priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) Default: `0` (Medium). */
		priority?: -1 | 0 | 1 | 2;
		/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
		sourceRef?: Record<string, Record<string, QuireJsonValue>>;
	};
	'tasks.delete': {
		/** Task OID. */
		oid: string;
	};
	'tasks.deleteById': {
		/** Project ID. Specify "-" to remove from personal tasks in My Tasks. */
		projectId: string;
		/** Task ID. */
		taskId: number;
	};
	'tasks.deleteMany': {
		/** Project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectOid: string;
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.deleteManyById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.get': {
		/** Task OID. */
		oid: string;
	};
	'tasks.getById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task ID. */
		taskId: number;
	};
	'tasks.listByParent': {
		/** OID of the project or parent task. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		oid: string;
		/** Task status filter. Specify a status value (an integer `0`..`100`; `100` matches every completed status), or use "active" for active tasks or "completed" for completed tasks. Any other value returns `400`. With `?depth>1`, a task that doesn't match is left out with its whole subtree, even… */
		status?: string;
		/** Subtree depth, only when the OID is a task. Omit or `1` for the default flat single-level list. Any positive integer returns a multi-level subtree capped at that depth; `full` walks every level (bounded by the per-tier total-nodes cap). `?depth>1` requires the Professional plan or above and… */
		depth?: string;
		/** Page size (1..1000). Omit for the default unpaginated full list, or pass `no` to be explicit. When set and more results exist, the last item in the response carries a `cursor` field. */
		limit?: string;
		/** Continuation token. Pass back the `cursor` value from the last item of the previous page to fetch the next page. Re-pass any filter (`?status=`) and `?limit=` on the same call. */
		cursor?: string;
		/** (Optional) Response shape: `full` (default) for the standard task records, or `compact` for identifier-only items, `{oid, id, cursor?}`. Any other value returns `400 Bad Request`. With `?depth>1`, a `compact` item is `{oid, id, tasks?, cropped?}`. */
		return?: 'full' | 'compact';
	};
	'tasks.listByProjectById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task status filter. Specify a status value (an integer `0`..`100`; `100` matches every completed status), or use "active" for active tasks or "completed" for completed tasks. Any other value returns `400`. */
		status?: string;
		/** Page size (1..1000). Omit for the default unpaginated full list, or pass `no` to be explicit. When set and more results exist, the last item in the response carries a `cursor` field. */
		limit?: string;
		/** Continuation token. Pass back the `cursor` value from the last item of the previous page to fetch the next page. Re-pass any filter (`?status=`) and `?limit=` on the same call. */
		cursor?: string;
		/** (Optional) Response shape: `full` (default) for the standard task records, or `compact` for identifier-only items, `{oid, id, cursor?}`. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.listByTaskById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Parent task ID. */
		taskId: number;
		/** Task status filter. Specify a status value (an integer `0`..`100`; `100` matches every completed status), or use "active" for active tasks or "completed" for completed tasks. Any other value returns `400`. With `?depth>1`, a task that doesn't match is left out with its whole subtree, even… */
		status?: string;
		/** Subtree depth. Omit or `1` for the default flat single-level list (immediate children only). Any positive integer returns a multi-level subtree capped at the given depth; `full` walks every level (bounded by the per-tier total-nodes cap). `?depth>1` requires the Professional plan or above and… */
		depth?: string;
		/** Page size for the flat path (1..1000). Omit for the default unpaginated full list. Pass `no` to be explicit. When set and more results exist, the last item in the response carries a `cursor` field. Cannot be combined with `?depth>1`. */
		limit?: string;
		/** Continuation token. Pass back the `cursor` value from the last item of the previous page to fetch the next page. Re-pass `?limit=` and any filter (`?status=`) on the same call. Cannot be combined with `?depth>1`. */
		cursor?: string;
		/** (Optional) Response shape: `full` (default) for the standard task records, or `compact` for identifier-only items, `{oid, id, cursor?}`. Any other value returns `400 Bad Request`. With `?depth>1`, a `compact` item is `{oid, id, tasks?, cropped?}`. Pair with `?depth=full` (subtree) or `?limit=N`… */
		return?: 'full' | 'compact';
	};
	'tasks.move': {
		/** Task OID to be moved. */
		oid: string;
		/** Reference task OID. How it's used depends on `position`: - `parent` (default): the moved task becomes a child of `task`. - `before` / `after`: the moved task is placed as a sibling, under `task`'s parent. Specify `root` to move to the root level (only valid with the default `parent` position). */
		task: string;
		/** (Optional) Placement relative to `task`: - `parent` (default): child of `task`. - `before`: sibling immediately before `task`. - `after`: sibling immediately after `task`. Omitted or empty → same as `parent`. Any other value returns `400 Bad Request`. `before` / `after` require `task` to refer… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.moveById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task ID to be moved. */
		taskId: number;
		/** Reference task ID. How it's used depends on `position`: - `parent` (default): the moved task becomes a child of `task`. - `before` / `after`: the moved task is placed as a sibling, under `task`'s parent. Specify `root` to move to the root level (only valid with the default `parent` position). */
		task: string;
		/** (Optional) Placement relative to `task`: - `parent` (default): child of `task`. - `before`: sibling immediately before `task`. - `after`: sibling immediately after `task`. Omitted or empty → same as `parent`. Any other value returns `400 Bad Request`. `before` / `after` require `task` to refer… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.moveMany': {
		/** Project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectOid: string;
		/** Reference task OID (the destination anchor for the whole batch), or `root` to move items to the project root. */
		task: string;
		/** (Optional) Placement of moved items relative to the reference: `parent` (default), `before`, or `after`. `before` / `after` require `?task=` to refer to a task (not `root`). */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.moveManyById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** Reference task ID (the destination anchor for the whole batch), or `root` to move items to the project root. */
		task: string;
		/** (Optional) Placement of moved items relative to the reference: `parent` (default), `before`, or `after`. `before` / `after` require `?task=` to refer to a task (not `root`). */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.removeTimelog': {
		/** Task OID. */
		oid: string;
		/** Start timestamp of the log to remove. ISO 8601, UTC. */
		start: string;
		/** End timestamp of the log to remove. ISO 8601, UTC. */
		end: string;
		/** (Optional) User the existing log is credited to (OID, ID, or email). Omitted defaults to the authenticated caller. */
		user?: string;
	};
	'tasks.removeTimelogById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** Start timestamp of the log to remove. ISO 8601, UTC. */
		start: string;
		/** End timestamp of the log to remove. ISO 8601, UTC. */
		end: string;
		/** (Optional) User the existing log is credited to (OID, ID, or email). Omitted defaults to the authenticated caller. */
		user?: string;
	};
	'tasks.restore': {
		/** Task OID. */
		oid: string;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.restoreById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.revokeApproval': {
		/** Task OID. */
		oid: string;
	};
	'tasks.revokeApprovalById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
	};
	'tasks.search': {
		/** Project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectOid: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Return only tasks in this sublist, by its ID or OID. No item then carries a `cursor`: pass a `limit` big enough (or `no`) to get every match. */
		sublist?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. Cannot be combined with `?sublist=`. */
		cursor?: string;
	};
	'tasks.searchByFolder': {
		/** Folder OID. */
		folderOid: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. */
		cursor?: string;
	};
	'tasks.searchByFolderById': {
		/** Folder ID. */
		folderId: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. */
		cursor?: string;
	};
	'tasks.searchById': {
		/** ID of the task's project. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Return only tasks in this sublist, by its ID or OID. No item then carries a `cursor`: pass a `limit` big enough (or `no`) to get every match. */
		sublist?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. Cannot be combined with `?sublist=`. */
		cursor?: string;
	};
	'tasks.searchByOrganization': {
		/** Organization OID. */
		organizationOid: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. */
		cursor?: string;
	};
	'tasks.searchByOrganizationById': {
		/** Organization ID. */
		organizationId: string;
		/** Full-text query against task name, description, attachments, and the values of the custom fields you can view. At most 256 characters. Note: does not include comment content or comment attachments. Indexing can take ~10 seconds or more after updates. */
		text?: string;
		/** Task name filter, matched against the name's Markdown source. A bare value matches the whole name exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. Use `text` for full-text search. */
		name?: string;
		/** Task description filter, matched against the description's Markdown source. A bare value matches the whole description exactly (case-sensitive). Prefix with `~` for a regex, `~*` for a case-insensitive regex; an invalid regex is rejected with `400`. At most 256 characters. */
		description?: string;
		/** Task status filter: `active` (not completed), `completed`, or an integer `0`..`100` for that status, where `100` matches every completed status, like `completed`. Any other value returns `400`. */
		status?: string;
		/** Return only scheduled tasks (start or due is set). If `scheduled=false`, returns only tasks where neither start nor due is set. */
		scheduled?: boolean;
		/** Return only "My Tasks" (assigned to me, or created by me and scheduled but unassigned). */
		mine?: boolean;
		/** Filter by assignee. Each value is a user OID, user ID, or email. Combine values with `,` (AND), `|` (OR), and `!` (NOT). AND binds tighter than OR. Examples: - `alice` — a single user (by ID) - `alice@example.com` — by email - `alice,bob` — assigned to both - `alice|bob` — assigned to either -… */
		assignee?: string;
		/** Filter by assignor (the user who set the assignment). Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		assignor?: string;
		/** Filter by follower. Each value is a user OID, user ID, or email. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than OR. Examples: `alice`, `alice,!bob`, `alice|bob`. */
		follower?: string;
		/** Filter by tag. Each value is a tag OID or a tag name (case-sensitive). In a project search, a name matches the project's tags and its organization's global tags; in an organization or folder search, any tag in the organization. Combine with `,` (AND), `|` (OR), `!` (NOT); AND binds tighter than… */
		tag?: string;
		/** Return only tasks created or modified within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		modified?: string;
		/** Return only tasks commented on within the given period: a number of days (`7`), or a number with the suffix `d` (days), `h` (hours), or `m` (minutes), e.g. `8h`. An empty value means 7 days; `false` turns the filter off. */
		commented?: string;
		/** Return only tasks whose `sourceRef` has this key, whatever its value: `github` finds the tasks created with `"sourceRef": {"github": {"repo": "acme/web", "issue": 42}}`. `sourceRef` is a JSON object an app stores when it creates or updates a task: its own data under a key named after the app,… */
		'source-ref'?: string;
		/** Filter by the task's `createdAt` timestamp. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<timestamp>` or `{between|notBetween}:<timestamp>,<timestamp>` - `<timestamp>` is… */
		created?: string;
		/** Filter by the task's `editedAt` timestamp. Same grammar as `created`, timestamps only, and `isNull` / `isNotNull` are rejected with `400`. Note: `editedAt` is `NULL` for tasks that have never been edited after creation; such tasks are excluded by every op (use `created` to filter by creation… */
		edited?: string;
		/** Filter by the task's `archivedAt` timestamp. Same grammar as `created` (timestamps only), plus null ops since the field is nullable: - `isNull` — not archived - `isNotNull` — archived (any time) Examples: `isNotNull`, `today`, `ge:2026-04-01T00:00:00Z`. */
		archived?: string;
		/** Filter by the task's `reshowAt` timestamp (scheduled un-archive). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `isNotNull`, `today`, `between:2026-04-01T00:00:00Z,2026-04-30T23:59:59Z`. */
		unarchived?: string;
		/** Filter by the task's `toggledAt` timestamp (when its completion status was last changed). Same grammar as `archived` (timestamps only; supports `isNull` / `isNotNull`). Examples: `today`, `isNotNull`, `ge:2026-04-01T00:00:00Z`. */
		toggled?: string;
		/** Filter by the task's `start` date/time. Value grammar: - Keyword: `past`, `yesterday`, `today`, `tomorrow`, `upcoming`, `last7d`, `next7d`, `lastWeek`, `thisWeek`, `nextWeek` - Value op: `{ge|gt|le|lt|eq|ne}:<value>` or `{between|notBetween}:<value>,<value>` - Null op: `isNull`, `isNotNull` -… */
		start?: string;
		/** Filter by the task's `due` date/time. Same grammar and semantics as `start` (accepts date-only operands, `isNull`/`isNotNull`, and the same keyword/value ops). Examples: `today`, `upcoming`, `le:2026-04-30`, `isNotNull`. */
		due?: string;
		/** Filter by task priority. Each value is an integer (`-1`..`2`) or a label (`low`, `medium`, `high`, `urgent`; case-insensitive): `-1` Low, `0` Medium, `1` High, `2` Urgent. Any other value, such as `none`, is rejected with `400`. Combine with `,` (AND), `|` (OR), `!` (NOT). AND of two distinct… */
		priority?: string;
		/** Filter by task type. Values: `normal` (or `task`), `section`, `milestone`. Combine with `,` / `|` / `!`. Useful for structural navigation (e.g., listing only sections in a project). Examples: `section`, `section|milestone`, `!section`. */
		type?: string;
		/** Filter by the user who created the task. Each value is a user OID, user ID, or email. Combine with `,` / `|` / `!` (same grammar as `assignee`). This parameter's former name, `createdBy`, still works. Examples: `alice`, `alice|bob`, `!alice`. */
		'created-by'?: string;
		/** Filter on whether the task has a recurrence configured. `true` (or empty) returns only recurring tasks; `false` returns only non-recurring tasks. Any other value returns `400 Bad Request`. */
		recurring?: string;
		/** Maximum number of tasks per page. Default: 30. Use `no` to return all matches. On the Free plan, a `limit` over 30, or `no`, is rejected with `402` (`code` `469`). */
		limit?: string;
		/** Continuation token from the previous page's last item. See **Pagination** in the operation notes for the loop. At most 1,000,000 rows deep. */
		cursor?: string;
	};
	'tasks.transfer': {
		/** Task OID to be transferred. */
		oid: string;
		/** OID of the target project to which the task will be transferred. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		project: string;
		/** (Optional) OID of a reference task in the **target** project. How it's used depends on `position`: - `parent` (default): the transferred task becomes a child of `task`. - `before` / `after`: the transferred task is placed as a sibling, under `task`'s parent. If omitted (or `root`), the… */
		task?: string;
		/** (Optional) Placement relative to `task` in the target project: - `parent` (default): child of `task`. - `before`: sibling immediately before `task`. - `after`: sibling immediately after `task`. Omitted or empty → same as `parent`. Any other value returns `400 Bad Request`. `before` / `after`… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Whether to invite assignees to the target project if they are not already members. It applies only if you are an admin of the target project (never when the target is `-`, your personal tasks); otherwise nobody is invited. On by default: omitted, `true`, `1`, or an empty value keeps… */
		invite?: string;
		/** (Optional) Whether to add tags to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		tag?: string;
		/** (Optional) Whether to add statuses to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		status?: string;
		/** (Optional) Whether to add non-empty custom fields to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		'custom-field'?: string;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.transferById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task ID to be transferred. */
		taskId: number;
		/** ID of the target project to which the task will be transferred. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		project: string;
		/** (Optional) ID of a reference task in the **target** project. How it's used depends on `position`: - `parent` (default): the transferred task becomes a child of `task`. - `before` / `after`: the transferred task is placed as a sibling, under `task`'s parent. If omitted (or `root`), the… */
		task?: string;
		/** (Optional) Placement relative to `task` in the target project: - `parent` (default): child of `task`. - `before`: sibling immediately before `task`. - `after`: sibling immediately after `task`. Omitted or empty → same as `parent`. Any other value returns `400 Bad Request`. `before` / `after`… */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Whether to invite assignees to the target project if they are not already members. It applies only if you are an admin of the target project (never when the target is `-`, your personal tasks); otherwise nobody is invited. On by default: omitted, `true`, `1`, or an empty value keeps… */
		invite?: string;
		/** (Optional) Whether to add tags to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		tag?: string;
		/** (Optional) Whether to add statuses to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		status?: string;
		/** (Optional) Whether to add non-empty custom fields to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		'custom-field'?: string;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
	};
	'tasks.transferMany': {
		/** Source project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		sourceProjectOid: string;
		/** Target project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		project: string;
		/** (Optional) Reference task OID in the target project (destination anchor for the whole batch), or `root` to transfer items to the target project's root. */
		task?: string;
		/** (Optional) Placement of transferred items relative to the reference: `parent` (default), `before`, or `after`. `before` / `after` require `?task=` to refer to a task (not `root`). */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Whether to invite assignees to the target project if they are not already members. It applies only if you are an admin of the target project (never when the target is `-`, your personal tasks); otherwise nobody is invited. On by default: omitted, `true`, `1`, or an empty value keeps… */
		invite?: string;
		/** (Optional) Whether to add tags to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		tag?: string;
		/** (Optional) Whether to add statuses to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		status?: string;
		/** (Optional) Whether to add non-empty custom fields to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		'custom-field'?: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.transferManyById': {
		/** Source project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		sourceProjectId: string;
		/** Target project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		project: string;
		/** (Optional) Reference task ID in the target project (destination anchor for the whole batch), or `root` to transfer items to the target project's root. */
		task?: string;
		/** (Optional) Placement of transferred items relative to the reference: `parent` (default), `before`, or `after`. `before` / `after` require `?task=` to refer to a task (not `root`). */
		position?: 'parent' | 'before' | 'after';
		/** (Optional) Whether to invite assignees to the target project if they are not already members. It applies only if you are an admin of the target project (never when the target is `-`, your personal tasks); otherwise nobody is invited. On by default: omitted, `true`, `1`, or an empty value keeps… */
		invite?: string;
		/** (Optional) Whether to add tags to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		tag?: string;
		/** (Optional) Whether to add statuses to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		status?: string;
		/** (Optional) Whether to add non-empty custom fields to the target project if they are not already present. On by default: omitted, `true`, `1`, or an empty value keeps it on; any other value, e.g. `false`, turns it off. */
		'custom-field'?: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<Record<string, QuireJsonValue>>;
	};
	'tasks.update': {
		/** Task OID. */
		oid: string;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New task description. An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Tags to replace the current tags on this task (OID or name). This replaces all existing tags. To modify incrementally, use `addTags` or `removeTags`. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is… */
		tags?: Array<string>;
		/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		due?: string;
		/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely (task and subtasks). - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time… */
		peekaboo?: boolean | number | string;
		/** (Optional) Assignees to remove (OID, ID, or email). Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the parent task). */
		removeAssignees?: Array<string>;
		/** (Optional) Assignees to replace the current assignees (OID, ID, or email). This replaces all existing assignees. To modify incrementally, use `addAssignees` or `removeAssignees`. Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the… */
		assignees?: Array<string>;
		/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
		partner?: string;
		/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		start?: string;
		/** (Optional) Makes the task repeat, replacing its current recurrence, if any. `null` stops it repeating. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`.… */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) `true` makes this task a section; `false` makes it a normal task. If both `section` and `milestone` are sent, only `section` is applied. */
		section?: boolean;
		/** (Optional) `true` makes this task a milestone; `false` makes it a normal task. Ignored if `section` is sent too. */
		milestone?: boolean;
		/** (Optional) If true, marks this update as performed by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (updated by the authorizing user). In `bulk-update`, each item has its own. */
		asUser?: boolean;
		/** (Optional) Followers to replace the current followers (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: include followers of the parent task - `"app"`: the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` -… */
		followers?: Array<string>;
		/** (Optional) Successors to replace the current successors (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		successors?: Array<string>;
		/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
		yourField?: Record<string, QuireJsonValue>;
		/** (Optional) Tags to add to this task (OID or name). Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
		addTags?: Array<string>;
		/** (Optional) Tags to remove from this task (OID or name). Tag names are case-insensitive. An unknown tag is rejected with `400`. */
		removeTags?: Array<string>;
		/** (Optional) Assignees to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include all assignees of the parent task Only project members (external-team members included) can be assigned; anyone else is silently left out. An unknown user is rejected with `400`. */
		addAssignees?: Array<string>;
		/** (Optional) Followers to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include followers of the parent task - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: remove followers that were inherited from the parent task - `"app"`: the application App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL.… */
		removeFollowers?: Array<string>;
		/** (Optional) Successors to add (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		addSuccessors?: Array<string>;
		/** (Optional) Successors to remove (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		removeSuccessors?: Array<string>;
		/** (Optional) New task name. */
		name?: string;
		/** (Optional) New status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Specify 100 to complete the task. Completion… */
		status?: number;
		/** (Optional) Estimated time to complete, in seconds. Must be 0 to 864,000,000 (10,000 days) or `null`. Specify `null` to clear the value. */
		etc?: number;
		/** (Optional) New priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) */
		priority?: -1 | 0 | 1 | 2;
		/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
		sourceRef?: Record<string, Record<string, QuireJsonValue>>;
	};
	'tasks.updateById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** (Optional) Response shape: - `full` (default): the full task record. - `compact`: only `{"oid": …, "id": …}` — the task's OID and ID. Saves payload, tokens, and a server-side reload; enough to chain follow-up calls. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) New task description. An embedded `data:` image is rejected — upload the image as an attachment instead. */
		description?: string;
		/** (Optional) Tags to replace the current tags on this task (OID or name). This replaces all existing tags. To modify incrementally, use `addTags` or `removeTags`. Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is… */
		tags?: Array<string>;
		/** (Optional) Due date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		due?: string;
		/** (Optional) Peekaboo setting. Accepts a boolean, a positive integer, or a date/time string: - `true`: Hide indefinitely (task and subtasks). - positive integer up to 10000: Number of days to hide. - larger integer: When to show it again, in milliseconds since the epoch (not seconds). - date/time… */
		peekaboo?: boolean | number | string;
		/** (Optional) Assignees to remove (OID, ID, or email). Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the parent task). */
		removeAssignees?: Array<string>;
		/** (Optional) Assignees to replace the current assignees (OID, ID, or email). This replaces all existing assignees. To modify incrementally, use `addAssignees` or `removeAssignees`. Accepts the same special values as `addAssignees`: `"me"` (the current user) and `"inherit"` (all assignees of the… */
		assignees?: Array<string>;
		/** (Optional) The external team to share this task with: the name or OID of one of the project's external teams (`GET /partner/list/id/{projectId}` lists them). The team's members then get access to the task and its subtasks. Setting it takes the right to assign tasks (`403` otherwise). A name or… */
		partner?: string;
		/** (Optional) Start date/time in UTC. - With time: `yyyy-MM-dd'T'HH:mmZ` (e.g., `2020-10-30T09:30Z`). - Date only: `yyyy-MM-dd` (e.g., `2020-10-30`). Notes: - Seconds are not supported. - `2020-10-30T00:00:00` is treated as `2020-10-30` (date only). - To specify exactly midnight UTC, use… */
		start?: string;
		/** (Optional) Makes the task repeat, replacing its current recurrence, if any. `null` stops it repeating. - `freq` (required): `daily`, `weekly`, `monthly`, or `yearly`. - `interval`: a positive integer; `2` with `weekly` means every 2 weeks. Default: `1`. - `until`: end date, e.g. `2026-12-31`.… */
		recurrence?: QuireRecurrenceInput;
		/** (Optional) `true` makes this task a section; `false` makes it a normal task. If both `section` and `milestone` are sent, only `section` is applied. */
		section?: boolean;
		/** (Optional) `true` makes this task a milestone; `false` makes it a normal task. Ignored if `section` is sent too. */
		milestone?: boolean;
		/** (Optional) If true, marks this update as performed by the app. Read `asUser` as *app-as-user*: the app itself is the user, not the authorizing user. Default: false (updated by the authorizing user). In `bulk-update`, each item has its own. */
		asUser?: boolean;
		/** (Optional) Followers to replace the current followers (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: include followers of the parent task - `"app"`: the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` -… */
		followers?: Array<string>;
		/** (Optional) Successors to replace the current successors (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		successors?: Array<string>;
		/** PLACEHOLDER — do NOT send a key literally named `yourField`. Instead, use the custom field's own name (as defined via `/project/add-field`) as the JSON key, with a value matching the field's type: - Text / Email / Hyperlink: string. - Number / Money: numeric value (no currency symbol). -… */
		yourField?: Record<string, QuireJsonValue>;
		/** (Optional) Tags to add to this task (OID or name). Tag names are case-insensitive. Each must be an existing tag of the project, or a global tag of its organization; an unknown tag is rejected with `400`, not created. */
		addTags?: Array<string>;
		/** (Optional) Tags to remove from this task (OID or name). Tag names are case-insensitive. An unknown tag is rejected with `400`. */
		removeTags?: Array<string>;
		/** (Optional) Assignees to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include all assignees of the parent task Only project members (external-team members included) can be assigned; anyone else is silently left out. An unknown user is rejected with `400`. */
		addAssignees?: Array<string>;
		/** (Optional) Followers to add (OID, ID, or email). Special values: - "me": the current user - "inherit": include followers of the parent task - "app": the application follows (receives notifications) App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL… */
		addFollowers?: Array<string>;
		/** (Optional) Followers to remove (OID, ID, or email). Special values: - `"me"`: the current user - `"inherit"`: remove followers that were inherited from the parent task - `"app"`: the application App follower syntax: - `app|team` or `app|team|channel` - `app|/path` → appended to the hook URL.… */
		removeFollowers?: Array<string>;
		/** (Optional) Successors to add (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		addSuccessors?: Array<string>;
		/** (Optional) Successors to remove (task OID or ID). IDs can be specified as `#id` or `id`. Integer IDs are also accepted. */
		removeSuccessors?: Array<string>;
		/** (Optional) New task name. */
		name?: string;
		/** (Optional) New status. Must be one of the project's status values (`GET /status/list/id/{projectId}` lists them); any other value is rejected with `400`. Every project has `0`, the initial status, and `100`, completed; `100` or more means completed. Specify 100 to complete the task. Completion… */
		status?: number;
		/** (Optional) Estimated time to complete, in seconds. Must be 0 to 864,000,000 (10,000 days) or `null`. Specify `null` to clear the value. */
		etc?: number;
		/** (Optional) New priority: `-1` Low, `0` Medium, `1` High, `2` Urgent. (The server also accepts the case-insensitive English names `Low`, `Medium`, `High`, `Urgent`, but the integer form is recommended for typed callers.) */
		priority?: -1 | 0 | 1 | 2;
		/** (Optional) A JSON object your app stores with the task, such as where the task came from. Quire keeps it as is and returns it as `sourceRef` whenever the task is read. - `text` (optional): a Markdown string Quire shows as the task's source line in the task details. Include a link to the source,… */
		sourceRef?: Record<string, Record<string, QuireJsonValue>>;
	};
	'tasks.updateMany': {
		/** Project OID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectOid: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<QuireBulkUpdateTaskItemInput>;
	};
	'tasks.updateManyById': {
		/** Project ID. Specify `-` for your personal tasks (those in My Tasks that belong to no project). */
		projectId: string;
		/** (Optional) Response shape: `full` (default) gives each item's full task record; `compact` gives only `{"oid": …, "id": …}` per item. Recommended for large batches. Any other value returns `400 Bad Request`. */
		return?: 'full' | 'compact';
		/** (Optional) Set to `true` to preview the call without persisting any changes. Same validation, permissions, and response shape as a real call, at half the rate-limit cost (`ceil(N / 2)` units). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. */
		'dry-run'?: 'true' | 'false';
		items: Array<QuireBulkUpdateTaskItemInput>;
	};
	'tasks.updateTimelog': {
		/** Task OID. */
		oid: string;
		/** Start timestamp of the existing log (identifies the log together with `end` and `user`). ISO 8601, UTC. */
		start: string;
		/** End timestamp of the existing log. ISO 8601, UTC. */
		end: string;
		/** (Optional) User the existing log is credited to (OID, ID, or email). Omitted defaults to the authenticated caller. */
		user?: string;
		/** (Optional) New end timestamp (ISO 8601, UTC). Must be on or after the (new or existing) start. Sub-second precision is truncated to whole seconds. Omit or set `null` to preserve. */
		newEnd?: string | null;
		/** (Optional) New start timestamp (ISO 8601, UTC). Sub-second precision is truncated to whole seconds. Omit or set `null` to preserve. */
		newStart?: string | null;
		/** (Optional) New user the log is credited to (OID, ID, or email). Omit or set `null` to preserve. Send empty string to reset to the authenticated caller. */
		newUser?: string | null;
		/** (Optional) New billable flag. Omit or set `null` to preserve. */
		billable?: boolean | null;
		/** (Optional) New note. Omit or set `null` to preserve. Send empty string to clear. */
		note?: string | null;
	};
	'tasks.updateTimelogById': {
		/** Project ID. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** Start timestamp of the existing log (identifies the log together with `end` and `user`). ISO 8601, UTC. */
		start: string;
		/** End timestamp of the existing log. ISO 8601, UTC. */
		end: string;
		/** (Optional) User the existing log is credited to (OID, ID, or email). Omitted defaults to the authenticated caller. */
		user?: string;
		/** (Optional) New end timestamp (ISO 8601, UTC). Must be on or after the (new or existing) start. Sub-second precision is truncated to whole seconds. Omit or set `null` to preserve. */
		newEnd?: string | null;
		/** (Optional) New start timestamp (ISO 8601, UTC). Sub-second precision is truncated to whole seconds. Omit or set `null` to preserve. */
		newStart?: string | null;
		/** (Optional) New user the log is credited to (OID, ID, or email). Omit or set `null` to preserve. Send empty string to reset to the authenticated caller. */
		newUser?: string | null;
		/** (Optional) New billable flag. Omit or set `null` to preserve. */
		billable?: boolean | null;
		/** (Optional) New note. Omit or set `null` to preserve. Send empty string to clear. */
		note?: string | null;
	};
	'tasks.uploadAttachment': {
		/** Task OID. */
		taskOid: string;
		/** Attachment file name, e.g., `readme.txt`. Percent-encode it, e.g., `My%20Report.pdf` for `My Report.pdf`. It can't contain `/` or `\`. Provide a meaningful extension so the browser can recognize the MIME type (e.g., `revenue.pdf`, `contacts.json`). Alternatively, set the MIME type via the… */
		filename: string;
		/** (Optional) Name of a File custom field to upload into, instead of the task's attachments. Percent-encode it, e.g. `Signed%20Contracts` for `Signed Contracts`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		field?: string;
		/** The file to upload. */
		file: FileInput;
	};
	'tasks.uploadAttachmentById': {
		/** ID of the task's project. Specify "-" for personal tasks in My Tasks. */
		projectId: string;
		/** Task ID. */
		taskId: number;
		/** Attachment file name, e.g., `readme.txt`. Percent-encode it, e.g., `My%20Report.pdf` for `My Report.pdf`. It can't contain `/` or `\`. Provide a meaningful extension so the browser can recognize the MIME type (e.g., `revenue.pdf`, `contacts.json`). Alternatively, set the MIME type via the… */
		filename: string;
		/** (Optional) Name of a File custom field to upload into, instead of the task's attachments. Percent-encode it, e.g. `Signed%20Contracts` for `Signed Contracts`; a `+` in the name must be `%2B`, since `+` means a space in a query. */
		field?: string;
		/** The file to upload. */
		file: FileInput;
	};
	'users.get': {
		/** User OID. */
		oid: string;
	};
	'users.getById': {
		/** User ID, email address, or "me". */
		id: string;
	};
	'users.list': Record<string, never>;
	'users.listByProject': {
		/** Project OID. */
		oid: string;
	};
	'users.listByProjectById': {
		/** Project ID. */
		projectId: string;
	};
};

type QuireDocumentedOutputs = {
	'attachments.download': {
		file: FileOutput;
		status: number;
		etag: string | null;
		lastModified: string | null;
		contentRange: string | null;
	};
	'chats.create': QuireChat;
	'chats.createById': QuireChat;
	'chats.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'chats.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'chats.get': QuireChat;
	'chats.getById': QuireChat;
	'chats.list': Array<QuireChat>;
	'chats.listById': Array<QuireChat>;
	'chats.restore': QuireChat;
	'chats.restoreById': QuireChat;
	'chats.update': QuireChat;
	'chats.updateById': QuireChat;
	'comments.addEmoji': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'comments.create': QuireComment;
	'comments.createById': QuireComment;
	'comments.createForChat': QuireComment;
	'comments.createForChatById': QuireComment;
	'comments.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': QuireComment;
	'comments.listByChat': Array<QuireComment>;
	'comments.listByChatById': Array<QuireComment>;
	'comments.listByTask': Array<QuireComment>;
	'comments.listByTaskById': Array<QuireComment>;
	'comments.removeEmoji': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'comments.restore': QuireComment;
	'comments.update': QuireComment;
	'comments.uploadAttachment': QuireSimpleAttachment;
	'dashboards.create': QuireDashboard;
	'dashboards.createById': QuireDashboard;
	'dashboards.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.get': QuireDashboard;
	'dashboards.getById': QuireDashboard;
	'dashboards.list': Array<QuireDashboard>;
	'dashboards.listById': Array<QuireDashboard>;
	'dashboards.restore': QuireDashboard;
	'dashboards.restoreById': QuireDashboard;
	'dashboards.update': QuireDashboard;
	'dashboards.updateById': QuireDashboard;
	'documents.create': QuireDoc;
	'documents.createById': QuireDoc;
	'documents.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'documents.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'documents.get': QuireDoc;
	'documents.getById': QuireDoc;
	'documents.list': Array<QuireDoc>;
	'documents.listById': Array<QuireDoc>;
	'documents.restore': QuireDoc;
	'documents.restoreById': QuireDoc;
	'documents.update': QuireDoc;
	'documents.updateById': QuireDoc;
	'insights.addField': QuireFieldDefinitionWithName;
	'insights.addFieldById': QuireFieldDefinitionWithName;
	'insights.create': QuireInsight;
	'insights.createById': QuireInsight;
	'insights.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.get': QuireInsight;
	'insights.getById': QuireInsight;
	'insights.list': Array<QuireInsight>;
	'insights.listById': Array<QuireInsight>;
	'insights.moveField': QuireFieldDefinitionWithName;
	'insights.moveFieldById': QuireFieldDefinitionWithName;
	'insights.removeField': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.removeFieldById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.renameField': QuireFieldDefinitionWithName;
	'insights.renameFieldById': QuireFieldDefinitionWithName;
	'insights.restore': QuireInsight;
	'insights.restoreById': QuireInsight;
	'insights.run': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.runById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'insights.update': QuireInsight;
	'insights.updateById': QuireInsight;
	'insights.updateField': QuireFieldDefinitionWithName;
	'insights.updateFieldById': QuireFieldDefinitionWithName;
	'notifications.send': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.get': QuireOrganizationWithPlan;
	'organizations.getById': QuireOrganizationWithPlan;
	'organizations.list': Array<QuireOrganization>;
	'organizations.update': QuireOrganization;
	'organizations.updateById': QuireOrganization;
	'partners.get': QuirePartner;
	'partners.list': Array<QuirePartner>;
	'partners.listById': Array<QuirePartner>;
	'projects.addApprovalCategory': QuireAppvCat;
	'projects.addApprovalCategoryById': QuireAppvCat;
	'projects.addField': QuireFieldDefinitionWithName;
	'projects.addFieldById': QuireFieldDefinitionWithName;
	'projects.exportCsv': FileOutput;
	'projects.exportCsvById': FileOutput;
	'projects.exportJson': QuireProjectJsonMap;
	'projects.exportJsonById': QuireProjectJsonMap;
	'projects.get': QuireProjectWithPlan;
	'projects.getById': QuireProjectWithPlan;
	'projects.list': Array<QuireProject>;
	'projects.listByOrganization': Array<QuireProject>;
	'projects.listByOrganizationById': Array<QuireProject>;
	'projects.moveField': QuireFieldDefinitionWithName;
	'projects.moveFieldById': QuireFieldDefinitionWithName;
	'projects.removeApprovalCategory': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeApprovalCategoryById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeField': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'projects.removeFieldById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'projects.renameField': QuireFieldDefinitionWithName;
	'projects.renameFieldById': QuireFieldDefinitionWithName;
	'projects.update': QuireProject;
	'projects.updateApprovalCategory': QuireAppvCat;
	'projects.updateApprovalCategoryById': QuireAppvCat;
	'projects.updateById': QuireProject;
	'projects.updateField': QuireFieldDefinitionWithName;
	'projects.updateFieldById': QuireFieldDefinitionWithName;
	'rateLimits.get': QuireRateLimit;
	'rateLimits.getById': QuireRateLimit;
	'reminders.create': QuireReminder;
	'reminders.createById': QuireReminder;
	'reminders.createForTaskById': QuireReminder;
	'reminders.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'reminders.get': QuireReminder;
	'reminders.listByOwner': Array<QuireReminder>;
	'reminders.listByOwnerById': Array<QuireReminder>;
	'reminders.listByTaskById': Array<QuireReminder>;
	'reminders.update': QuireReminder;
	'statuses.create': QuireStatus;
	'statuses.createById': QuireStatus;
	'statuses.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'statuses.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'statuses.get': QuireStatus;
	'statuses.getById': QuireStatus;
	'statuses.list': Array<QuireStatus>;
	'statuses.listById': Array<QuireStatus>;
	'statuses.update': QuireStatus;
	'statuses.updateById': QuireStatus;
	'storage.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'storage.get': QuireStorageValue;
	'storage.list': QuireStorageEntries;
	'storage.listByPrefix': QuireStorageEntries;
	'storage.update': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'sublists.create': QuireSublist;
	'sublists.createById': QuireSublist;
	'sublists.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'sublists.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'sublists.get': QuireSublist;
	'sublists.getById': QuireSublist;
	'sublists.list': Array<QuireSublist>;
	'sublists.listById': Array<QuireSublist>;
	'sublists.restore': QuireSublist;
	'sublists.restoreById': QuireSublist;
	'sublists.update': QuireSublist;
	'sublists.updateById': QuireSublist;
	'tags.create': QuireTag;
	'tags.createById': QuireTag;
	'tags.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': QuireTag;
	'tags.list': Array<QuireTag>;
	'tags.listById': Array<QuireTag>;
	'tags.update': QuireTag;
	'tasks.addTimelog': Array<QuireTimelog>;
	'tasks.addTimelogById': Array<QuireTimelog>;
	'tasks.approve': QuireApproval;
	'tasks.approveById': QuireApproval;
	'tasks.approveMany': Array<QuireTaskWithParentInfo>;
	'tasks.approveManyById': Array<QuireTaskWithParentInfo>;
	'tasks.create': QuireTask;
	'tasks.createById': QuireTask;
	'tasks.createMany': Array<QuireTask>;
	'tasks.createManyById': Array<QuireTask>;
	'tasks.createManySubtasksById': Array<QuireTask>;
	'tasks.createSubtaskById': QuireTask;
	'tasks.delete': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteMany':
		| Record<string, QuireJsonValue>
		| {
				/** Quire accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.deleteManyById':
		| Record<string, QuireJsonValue>
		| {
				/** Quire accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.get': QuireTaskWithParentInfo;
	'tasks.getById': QuireTaskWithParentInfo;
	'tasks.listByParent': Array<QuireTask>;
	'tasks.listByProjectById': Array<QuireTask>;
	'tasks.listByTaskById': Array<QuireTask>;
	'tasks.move': QuireTaskWithParentInfo;
	'tasks.moveById': QuireTaskWithParentInfo;
	'tasks.moveMany': Array<QuireTaskWithParentInfo>;
	'tasks.moveManyById': Array<QuireTaskWithParentInfo>;
	'tasks.removeTimelog':
		| Array<QuireTimelog>
		| {
				/** Quire accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.removeTimelogById':
		| Array<QuireTimelog>
		| {
				/** Quire accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.restore': QuireTaskWithParentInfo;
	'tasks.restoreById': QuireTaskWithParentInfo;
	'tasks.revokeApproval': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.revokeApprovalById': {
		/** Quire accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.search': Array<QuireTaskWithParentInfo>;
	'tasks.searchByFolder': Array<QuireTaskWithProjectParentInfo>;
	'tasks.searchByFolderById': Array<QuireTaskWithProjectParentInfo>;
	'tasks.searchById': Array<QuireTaskWithParentInfo>;
	'tasks.searchByOrganization': Array<QuireTaskWithProjectParentInfo>;
	'tasks.searchByOrganizationById': Array<QuireTaskWithProjectParentInfo>;
	'tasks.transfer': QuireTaskWithParentInfo;
	'tasks.transferById': QuireTaskWithParentInfo;
	'tasks.transferMany': Array<QuireTaskWithParentInfo>;
	'tasks.transferManyById': Array<QuireTaskWithParentInfo>;
	'tasks.update': QuireTaskWithParentInfo;
	'tasks.updateById': QuireTaskWithParentInfo;
	'tasks.updateMany': Array<QuireTaskWithParentInfo | null>;
	'tasks.updateManyById': Array<QuireTaskWithParentInfo | null>;
	'tasks.updateTimelog': Array<QuireTimelog>;
	'tasks.updateTimelogById': Array<QuireTimelog>;
	'tasks.uploadAttachment': QuireSimpleAttachment;
	'tasks.uploadAttachmentById': QuireSimpleAttachment;
	'users.get': QuireUser;
	'users.getById': QuireUser;
	'users.list': Array<QuireUser>;
	'users.listByProject': Array<QuireUser>;
	'users.listByProjectById': Array<QuireUser>;
};

export type QuireOperationOutputs = {
	[Id in keyof QuireDocumentedOutputs]:
		| QuireDocumentedOutputs[Id]
		| { success: true; status: number; body?: unknown };
};
