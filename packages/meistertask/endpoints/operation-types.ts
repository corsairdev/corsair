// Generated from MeisterTask's OpenAPI spec (https://developers.meistertask.com/llms.txt,
// fetched 2026-12-11); meistertask-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MeisterTaskJsonValue =
	| null
	| boolean
	| number
	| string
	| MeisterTaskJsonValue[]
	| { [key: string]: MeisterTaskJsonValue | undefined };

export const MEISTERTASK_OPERATION_IDS = [
	'attachments.delete',
	'attachments.get',
	'attachments.list',
	'checklistItems.create',
	'checklistItems.delete',
	'checklistItems.get',
	'checklistItems.list',
	'checklistItems.listByTask',
	'checklistItems.update',
	'checklists.createForProject',
	'checklists.createForTask',
	'checklists.delete',
	'checklists.get',
	'checklists.listByProject',
	'checklists.listByTask',
	'checklists.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'customFieldTypes.create',
	'customFieldTypes.delete',
	'customFieldTypes.get',
	'customFieldTypes.list',
	'customFieldTypes.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'dropdownItems.create',
	'dropdownItems.delete',
	'dropdownItems.get',
	'dropdownItems.list',
	'dropdownItems.update',
	'groups.get',
	'groups.list',
	'labels.create',
	'labels.delete',
	'labels.get',
	'labels.list',
	'labels.listByTask',
	'labels.update',
	'persons.get',
	'persons.list',
	'persons.listByProject',
	'persons.me',
	'projectImages.delete',
	'projectImages.getByProject',
	'projectMembers.list',
	'projectMemberships.create',
	'projectMemberships.delete',
	'projectMemberships.update',
	'projectRights.create',
	'projectRights.delete',
	'projectRights.update',
	'projectSettings.disable',
	'projectSettings.enable',
	'projectSettings.list',
	'projects.create',
	'projects.duplicate',
	'projects.get',
	'projects.list',
	'projects.update',
	'sections.create',
	'sections.get',
	'sections.list',
	'sections.listByProject',
	'sections.update',
	'subtasks.create',
	'subtasks.listByTask',
	'taskLabels.create',
	'taskLabels.delete',
	'taskLabels.get',
	'taskLabels.listByTask',
	'taskRelationships.create',
	'taskRelationships.delete',
	'taskRelationships.list',
	'taskSubscriptions.create',
	'taskSubscriptions.delete',
	'taskSubscriptions.list',
	'tasks.create',
	'tasks.get',
	'tasks.list',
	'tasks.listByProject',
	'tasks.listBySection',
	'tasks.update',
	'workIntervals.create',
	'workIntervals.delete',
	'workIntervals.listByProject',
	'workIntervals.listByTask',
	'workIntervals.update',
] as const;

export type MeisterTaskOperationId = (typeof MEISTERTASK_OPERATION_IDS)[number];

export type MeisterTaskOperationInputs = {
	'attachments.delete': {
		/** The attachment ID */
		id: number;
	};
	'attachments.get': {
		/** The ID of the attachment */
		id: number;
	};
	'attachments.list': {
		/** The ID of the task. */
		task_id: number;
	};
	'checklistItems.create': {
		/** The ID of the parent task. */
		checklist_id: number;
		/** The name of the checklist-item. */
		name: string;
		/** The sequence of the checklist-item in the checklist. */
		sequence?: number;
		/** The status of the checklist-item. */
		status?: number;
	};
	'checklistItems.delete': {
		/** The ID of the checklist-item. */
		id: number;
	};
	'checklistItems.get': {
		/** The ID of the checklist-item. */
		id: number;
	};
	'checklistItems.list': {
		/** The ID of the parent checklist. */
		checklist_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'checklistItems.listByTask': {
		/** The ID of the parent task. */
		task_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'checklistItems.update': {
		/** The ID of the checklist-item. */
		id: number;
		/** The name of the checklist-item. */
		name?: string;
		/** The sequence of the checklist-item in the checklist. */
		sequence?: number;
		/** The status of the checklist-item. */
		status?: number;
	};
	'checklists.createForProject': {
		/** The ID of the parent project. */
		project_id: number;
		/** The name of the checklist. */
		name: string;
		/** The sequence of the checklist in the project, used for sorting. */
		sequence?: number;
	};
	'checklists.createForTask': {
		/** The ID of the parent task. */
		task_id: number;
		/** The name of the checklist. */
		name: string;
		/** The sequence of the checklist in the task, used for sorting. */
		sequence?: number;
	};
	'checklists.delete': {
		/** The ID of the checklist. */
		id: number;
	};
	'checklists.get': {
		/** The ID of the checklist. */
		id: number;
	};
	'checklists.listByProject': {
		/** The ID of the parent project. */
		project_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'checklists.listByTask': {
		/** The ID of the parent task. */
		task_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'checklists.update': {
		/** The ID of the checklist. */
		id: number;
		/** The name of the checklist. */
		name?: string;
		/** The sequence of the checklist in the task or project, used for sorting. */
		sequence?: number;
	};
	'comments.create': {
		/** The ID of the parent task. */
		task_id: number;
		/** Comment text - supports Markdown */
		text: string;
	};
	'comments.delete': {
		/** The ID of the comment. */
		id: number;
	};
	'comments.get': {
		/** The ID of the comment. */
		id: number;
	};
	'comments.list': {
		/** The ID of the parent task. */
		task_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'customFieldTypes.create': {
		/** The ID of the parent project. */
		project_id: number;
		/** The name of the custom field type. */
		name: string;
		/** The description of the custom field type. */
		description?: string;
		/** The type of the custom field type: 1 = text, 2 = number, 3 = dropdown. */
		field_type?: 1 | 2 | 3;
	};
	'customFieldTypes.delete': {
		/** The ID of the custom field type. */
		id: number;
	};
	'customFieldTypes.get': {
		/** The ID of the custom field type. */
		id: number;
	};
	'customFieldTypes.list': {
		/** The ID of the parent project. */
		project_id: number;
	};
	'customFieldTypes.update': {
		/** The ID of the custom field type. */
		id: number;
		/** The name of the custom field type. */
		name?: string;
		/** The description of the custom field type. */
		description?: string;
	};
	'customFields.create': {
		/** The ID of the parent task. */
		task_id: number;
		/** The value of the custom field. In order to create a custom_field belonging to a custom_field_type of type dropdown (aka selected dropdown item) the value must contain the ID of a previously created dropdown_item belonging to that custom_field_type. */
		value: string;
		/** The id of the custom field type. */
		custom_field_type_id: number;
	};
	'customFields.delete': {
		/** The ID of the custom field. */
		id: number;
	};
	'customFields.get': {
		/** The ID of the custom field. */
		id: number;
	};
	'customFields.list': {
		/** The ID of the parent task. */
		task_id: number;
	};
	'customFields.update': {
		/** The ID of the custom field. */
		id: number;
		/** The value of the custom field. */
		value?: string;
	};
	'dropdownItems.create': {
		/** The ID of the parent custom field type. */
		custom_field_type_id: number;
		/** The name of the dropdown item. */
		name: string;
		/** The sequence of the dropdown item in the list. */
		sequence?: number;
	};
	'dropdownItems.delete': {
		/** The ID of the dropdown item. */
		id: number;
	};
	'dropdownItems.get': {
		/** The ID of the dropdown item. */
		id: number;
	};
	'dropdownItems.list': {
		/** The ID of the parent custom field type. */
		custom_field_type_id: number;
	};
	'dropdownItems.update': {
		/** The ID of the dropdown item. */
		id: number;
		/** The name of the dropdown item. */
		name?: string;
		/** The sequence of the dropdown item in the list. */
		sequence?: number;
	};
	'groups.get': {
		/** The ID of the group. */
		id: number;
	};
	'groups.list': {
		/** Prefix response with team info. */
		include_team?: boolean;
	};
	'labels.create': {
		/** The ID of the parent project. */
		project_id: number;
		/** The name of the label. Must be unique (case-insensitive) for the project. */
		name: string;
		/** The color of the label. Any of: `d93651` (red), `ff9f1a` (orange), `ffd500` (yellow), `8acc47` (grass green), `47cc8a` (moss green), `30bfbf` (turquoise), `00aaff` (blue), `8f7ee6` (purple), `98aab3` (grey). Default: `d93651` (red). */
		color?:
			| 'd93651'
			| 'ff9f1a'
			| 'ffd500'
			| '8acc47'
			| '47cc8a'
			| '30bfbf'
			| '00aaff'
			| '8f7ee6'
			| '98aab3';
	};
	'labels.delete': {
		/** The ID of the label. */
		id: number;
	};
	'labels.get': {
		/** The ID of the label. */
		id: number;
	};
	'labels.list': {
		/** The ID of the parent project. */
		project_id: number;
	};
	'labels.listByTask': {
		/** The ID of the parent task. */
		task_id: number;
	};
	'labels.update': {
		/** The ID of the label. */
		id: number;
		/** The name of the label. Must be unique (case-insensitive) for the project. */
		name?: string;
		/** The color of the label. Any of: `d93651` (red), `ff9f1a` (orange), `ffd500` (yellow), `8acc47` (grass green), `47cc8a` (moss green), `30bfbf` (turquoise), `00aaff` (blue), `8f7ee6` (purple), `98aab3` (grey). */
		color?:
			| 'd93651'
			| 'ff9f1a'
			| 'ffd500'
			| '8acc47'
			| '47cc8a'
			| '30bfbf'
			| '00aaff'
			| '8f7ee6'
			| '98aab3';
	};
	'persons.get': {
		/** The ID of the person. */
		id: number;
	};
	'persons.list': Record<string, never>;
	'persons.listByProject': {
		/** The ID of the project. */
		project_id: number;
	};
	'persons.me': Record<string, never>;
	'projectImages.delete': {
		/** The ID of the project image. */
		id: number;
	};
	'projectImages.getByProject': {
		/** The ID of the project. */
		project_id: number;
	};
	'projectMembers.list': {
		/** The ID of the project. */
		id: number;
		/** Include persons from project rights and project memberships. */
		include_persons?: boolean;
	};
	'projectMemberships.create': {
		/** The ID of the project. */
		project_id: number;
		/** If you provided a group_id as parameter, a group project membership will be created. Without the parameter a team project membership will be created */
		group_id?: number;
		/** Include the group or the team object in the response. */
		include_member?: boolean;
		/** Include all persons from a group or team in the response */
		include_persons?: boolean;
	};
	'projectMemberships.delete': {
		/** The ID of the task label. */
		id: number;
	};
	'projectMemberships.update': {
		/** The ID of the project membership. */
		id: number;
		/** The ID of the role for that user in the project. */
		role_id?: number;
	};
	'projectRights.create': {
		/** The ID of the project. */
		project_id: number;
		/** The email address of the person. */
		person_email: string;
		/** Include the person in the response. */
		include_person?: boolean;
		/** Add a person as a watcher to a project (a watcher gets notified about activities on the project). */
		watching?: boolean;
		/** The ID of the role for that user in the project. */
		role_id?: number;
	};
	'projectRights.delete': {
		/** The ID of the project. */
		project_id: number;
		/** The email address of the person. */
		person_email: string;
	};
	'projectRights.update': {
		/** The ID of the project right. */
		id: number;
		/** Add a person as a watcher to a project (a watcher gets notified about activities on the project). */
		watching?: boolean;
		/** The ID of the role for that user in the project. */
		role_id?: number;
	};
	'projectSettings.disable': {
		/** The ID of the project setting. */
		id: number;
	};
	'projectSettings.enable': {
		/** The ID of the parent project. */
		project_id: number;
		/** The name of the project setting (value will be set to true). */
		name: string;
	};
	'projectSettings.list': {
		/** The ID of the project. */
		project_id: number;
	};
	'projects.create': {
		/** The name of the project. */
		name: string;
		/** The description of the project. */
		notes?: string;
		/** Meistertask Business Plan only! The share mode of the project. Any of: `0` (private), `1` (public), `2` (team shared). */
		share_mode?: 0 | 1 | 2;
	};
	'projects.duplicate': {
		/** The ID of the project that will be duplicated. */
		id: number;
		/** The name of the new project. Defaults to the name of the original project. */
		name?: string;
		/** The description of the new project. Defaults to the description of the original project. */
		notes?: string;
		/** If set to `true` the attachments will be duplicated. */
		include_attachments?: string;
		/** If set to `true` the checklists will be duplicated. */
		include_checklists?: string;
		/** If set to `true` the labels will be duplicated. */
		include_labels?: string;
		/** If set to `true` the project rights will be duplicated. */
		include_project_rights?: string;
		/** If set to `true` the tasks will be duplicated. */
		include_tasks?: string;
	};
	'projects.get': {
		/** The ID of the project. */
		id: number;
	};
	'projects.list': {
		/** Filters the projects based on the project status. Any of: `active`, `archived`, `all`. Default: `active`. */
		status?: 'active' | 'archived' | 'all';
		/** Controls how many items should be shown on each page. See [Pagination](ref:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](ref:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](ref:sorting) for more information. */
		sort?: string;
	};
	'projects.update': {
		/** The ID of the project. */
		id: number;
		/** The name of the project. */
		name?: string;
		/** The description of the project. */
		notes?: string;
		/** The status of the project. Any of: `1` (active), `4` (trashed), `5` (archived). */
		status?: 1 | 4 | 5;
		/** Meistertask Business Plan only! The share mode of the project. Any of: `0` (private), `1` (public), `2` (team shared). */
		share_mode?: 0 | 1 | 2;
	};
	'sections.create': {
		/** The ID of the parent project. */
		project_id: number;
		/** The name of the section. */
		name: string;
	};
	'sections.get': {
		/** The id of the section. */
		id: number;
	};
	'sections.list': {
		/** Filters the projects based on the project status. Any of: `active`, `trashed`, `all`. Default: `active`. */
		status?: 'active' | 'trashed' | 'all';
		/** Controls how many items should be shown on each page. See [Pagination](ref:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](ref:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](ref:sorting) for more information. */
		sort?: string;
	};
	'sections.listByProject': {
		/** The ID of the project. */
		project_id: number;
		/** Filters the projects based on the project status. Any of: `active`, `trashed`, `all`. Default: `active`. */
		status?: 'active' | 'trashed' | 'all';
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'sections.update': {
		/** The ID of the section. */
		id: number;
		/** The name of the section. */
		name?: string;
		/** The status of the section. Any of: `1` (active), `2` (trashed). */
		status?: 1 | 2;
	};
	'subtasks.create': {
		task_id: number;
		/** Title of the subtask */
		name: string;
		/** The description of the task */
		notes?: string;
		/** The ID of the person to whom the task is assigned. */
		assigned_to_id?: number;
		/** The due date and time of the task. */
		due?: string;
		/** The status of the task. Any of: 1 (open), 2 (completed), 8 (trashed), 18 (completed_archived) */
		status?: '1' | '2' | '8' | '18';
		/** The id of the section under which the subtask should be created. The current parent task section_id will be used as a default if none is passed. The section must be under the same project as the parent task. */
		section_id?: number;
	};
	'subtasks.listByTask': {
		/** The ID of the parent task. */
		task_id: number;
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'taskLabels.create': {
		/** The ID of the task to which the label is being attached. */
		task_id: number;
		/** The ID of the label that is being attached. */
		label_id: number;
	};
	'taskLabels.delete': {
		/** The ID of the task label. */
		id: number;
	};
	'taskLabels.get': {
		/** The ID of the task label. */
		id: number;
	};
	'taskLabels.listByTask': {
		/** The ID of the parent task. */
		task_id: number;
	};
	'taskRelationships.create': {
		/** The ID of the parent task. Will be stored as `owner_id`. */
		task_id: number;
		/** The ID of the related task. */
		target_id: number;
		/** The type of the relationship (`duplicate_of`, `blocks`, `blocked_by`, `related_to`) */
		relationship_type: 'duplicate_of' | 'blocks' | 'blocked_by' | 'related_to';
	};
	'taskRelationships.delete': {
		/** The ID of the task relationship. */
		id: number;
	};
	'taskRelationships.list': {
		/** The ID of the parent task. */
		task_id: number;
	};
	'taskSubscriptions.create': {
		/** The ID of the parent task. */
		task_id: number;
		/** The ID of the person that shall follow the task. */
		person_id: number;
	};
	'taskSubscriptions.delete': {
		/** The ID of the task subscription. */
		id: number;
	};
	'taskSubscriptions.list': {
		/** The ID of the parent task. */
		task_id: number;
	};
	'tasks.create': {
		/** The ID of the parent section. */
		section_id: number;
		/** The name of the task. */
		name: string;
		/** The ID of the person to whom the task is assigned. */
		assigned_to_id?: string;
		/** The due date and time of the task. */
		due?: string;
		/** The description of the task. */
		notes?: string;
		/** The status of the task. Any of: `1` (open), `2` (completed), `8` (trashed), `18` (completed_archived) */
		status?: 1 | 2 | 8 | 18;
		/** The labels to assign to this task. These must exist in the project. */
		label_ids?: Array<number>;
		/** The custom fields to assign to this task. Child objects require a `custom_field_id`, which references a custom field type in the project and a `custom_field_value`. */
		custom_fields?: Array<{
			custom_field_id: number;
			custom_field_value: (string | number) | null;
		}>;
		/** The checklists to create on the task. Objects require a `name`, and an array of strings with checklist items `items`. */
		checklists?: Array<{
			name: string;
			items: Array<string>;
		}>;
	};
	'tasks.get': {
		/** The id of the task. */
		id: number;
	};
	'tasks.list': {
		/** If set to `true`, `1` or `yes`, returns only tasks that are assigned to the current person. Setting `false`, `0` or `no` does not exclude tasks assigned to the current person. */
		assigned_to_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** If set to `true`, `1` or `yes`, returns only tasks that are focused by the current person. Setting `false`, `0` or `no` does not exclude tasks focused by the current person. */
		focused_by_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** Filters the tasks based on their status. Any of: `open`, `completed`, `completed_archived`, `trashed`. */
		status?: 'open' | 'completed' | 'completed_archived' | 'trashed';
		/** Filters the tasks based on their labels. Specify the label IDs seperated by commas, e.g. 1,2,3 */
		labels?: string;
		/** Controls how many items should be shown on each page. See [Pagination](ref:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](ref:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](ref:sorting) for more information. */
		sort?: string;
	};
	'tasks.listByProject': {
		/** The ID of the parent project. */
		project_id: string;
		/** If set to `true`, `1` or `yes`, returns only tasks that are assigned to the current person. */
		assigned_to_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** If set to `true`, `1` or `yes`, returns only tasks that are focused by the current person. */
		focused_by_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** Filters the tasks based on their status. Any of: `open`, `completed`, `completed_archived`, `trashed`. */
		status?: 'open' | 'completed' | 'completed_archived' | 'trashed';
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'tasks.listBySection': {
		/** The ID of the parent section. */
		section_id: number;
		/** If set to `true`, `1` or `yes`, returns only tasks that are assigned to the current person. */
		assigned_to_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** If set to `true`, `1` or `yes`, returns only tasks that are focused by the current person. */
		focused_by_me?: 'true' | '1' | 'yes' | 'false' | '0' | 'no';
		/** Filters the tasks based on their status. Any of: `open`, `completed`, `completed_archived`, `trashed`. */
		status?: 'open' | 'completed' | 'completed_archived' | 'trashed';
		/** Controls how many items should be shown on each page. See [Pagination](doc:pagination) for more information. */
		items?: number;
		/** Controls which page to view. See [Pagination](doc:pagination) for more information. */
		page?: number;
		/** Controls how to sort results. See [Sorting](doc:sorting) for more information. */
		sort?: string;
	};
	'tasks.update': {
		/** The ID of the task. */
		id: number;
		/** The ID of the person to whom the task is assigned. */
		assigned_to_id?: number;
		/** The due date and time of the task. */
		due?: string;
		/** The name of the task. */
		name?: string;
		/** The description of the task. */
		notes?: string;
		/** The ID of the parent section. */
		section_id?: number;
		/** The status of the task. Any of: `1` (open), `2` (completed), `8` (trashed), `18` (completed_archived) */
		status?: 1 | 2 | 8 | 18;
	};
	'workIntervals.create': {
		/** The ID of the task for which to track time and create the work interval. */
		task_id: number;
		/** When the workinterval was started, e.g. 2019-02-12 10:13 */
		started_at?: string;
		/** When the work interval was finished, e.g. 2019-02-12 10:13 */
		finished_at?: string;
		/** The person who creates the work interval */
		person_id?: number;
	};
	'workIntervals.delete': {
		/** The ID of the work interval. */
		id: number;
	};
	'workIntervals.listByProject': {
		/** Setting to true means, only show finished work intervals. Setting it to false or anything else, will still give you all work intervals. */
		finished?: boolean;
		/** Setting to true means, only show ongoing work intervals. Setting it to false or anything else, will still give you all work intervals. */
		ongoing?: boolean;
		/** The ID of the project for which to show work intervals. */
		project_id: number;
	};
	'workIntervals.listByTask': {
		/** Show only finished work intervals. */
		finished?: boolean;
		/** Show only finished work intervals. */
		ongoing?: boolean;
		/** The ID of the task for which to show work intervals. */
		task_id: number;
	};
	'workIntervals.update': {
		/** The ID of the work interval. */
		id: number;
		/** The starting time of the work interval, e.g. 2019-02-12 10:13 */
		started_at?: string;
		/** The ending time of the work interval, e.g. e.g. 2019-02-12 10:13 */
		finished_at?: string;
	};
};

type MeisterTaskDocumentedOutputs = {
	'attachments.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'attachments.get': MeisterTaskJsonValue;
	'attachments.list': MeisterTaskJsonValue;
	'checklistItems.create': {
		id?: number | null;
		checklist_id?: number | null;
		sequence?: number | null;
		name?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'checklistItems.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'checklistItems.get': {
		id?: number | null;
		checklist_id?: number | null;
		sequence?: number | null;
		name?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'checklistItems.list': {
		items?: Array<{
			id?: number | null;
			checklist_id?: number | null;
			sequence?: number | null;
			name?: string | null;
			status?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'checklistItems.listByTask': {
		items?: Array<{
			id?: number | null;
			checklist_id?: number | null;
			sequence?: number | null;
			name?: string | null;
			status?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'checklistItems.update': {
		id?: number | null;
		checklist_id?: number | null;
		sequence?: number | null;
		name?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'checklists.createForProject': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		task_id?: MeisterTaskJsonValue | null;
		project_id?: number | null;
	};
	'checklists.createForTask': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		task_id?: number | null;
		project_id?: number | null;
	};
	'checklists.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'checklists.get': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		task_id?: number | null;
		project_id?: number | null;
	};
	'checklists.listByProject': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			sequence?: number | null;
			task_id?: MeisterTaskJsonValue | null;
			project_id?: number | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'checklists.listByTask': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			sequence?: number | null;
			task_id?: number | null;
			project_id?: number | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'checklists.update': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		task_id?: number | null;
		project_id?: number | null;
	};
	'comments.create': {
		id?: number | null;
		task_id?: number | null;
		text?: string | null;
		text_html?: string | null;
		person_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'comments.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'comments.get': {
		id?: number | null;
		task_id?: number | null;
		text?: string | null;
		text_html?: string | null;
		person_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'comments.list': {
		items?: Array<{
			id?: number | null;
			task_id?: number | null;
			text?: string | null;
			text_html?: string | null;
			person_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'customFieldTypes.create': {
		id?: number | null;
		name?: string | null;
		description?: string | null;
		field_type?: number | null;
		unit?: MeisterTaskJsonValue | null;
		sequence?: number | null;
		project_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customFieldTypes.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'customFieldTypes.get': {
		id?: number | null;
		name?: string | null;
		description?: string | null;
		field_type?: number | null;
		unit?: MeisterTaskJsonValue | null;
		sequence?: number | null;
		project_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customFieldTypes.list': Array<{
		id?: number | null;
		name?: string | null;
		description?: string | null;
		field_type?: number | null;
		unit?: MeisterTaskJsonValue | null;
		sequence?: number | null;
		project_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'customFieldTypes.update': {
		id?: number | null;
		name?: string | null;
		description?: string | null;
		field_type?: number | null;
		unit?: MeisterTaskJsonValue | null;
		sequence?: number | null;
		project_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customFields.create': {
		id?: number | null;
		value?: string | null;
		custom_field_type_id?: number | null;
		item_type?: string | null;
		item_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customFields.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'customFields.get': {
		id?: number | null;
		value?: string | null;
		custom_field_type_id?: number | null;
		item_type?: string | null;
		item_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'customFields.list': Array<{
		id?: number | null;
		value?: string | null;
		custom_field_type_id?: number | null;
		item_type?: string | null;
		item_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'customFields.update': {
		id?: number | null;
		value?: string | null;
		custom_field_type_id?: number | null;
		item_type?: string | null;
		item_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'dropdownItems.create': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		custom_field_type_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'dropdownItems.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'dropdownItems.get': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		custom_field_type_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'dropdownItems.list': Array<{
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		custom_field_type_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'dropdownItems.update': {
		id?: number | null;
		name?: string | null;
		sequence?: number | null;
		custom_field_type_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'groups.get': {
		id?: number | null;
		name?: string | null;
		active_user_count?: number | null;
	};
	'groups.list': MeisterTaskJsonValue;
	'labels.create': {
		id?: number | null;
		project_id?: number | null;
		name?: string | null;
		color?: string | null;
	};
	'labels.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'labels.get': {
		id?: number | null;
		project_id?: number | null;
		name?: string | null;
		color?: string | null;
	};
	'labels.list': Array<{
		id?: number | null;
		project_id?: number | null;
		name?: string | null;
		color?: string | null;
	}>;
	'labels.listByTask': Array<{
		id?: number | null;
		project_id?: number | null;
		name?: string | null;
		color?: string | null;
	}>;
	'labels.update': {
		id?: number | null;
		project_id?: number | null;
		name?: string | null;
		color?: string | null;
	};
	'persons.get': {
		id?: number | null;
		firstname?: string | null;
		lastname?: string | null;
		avatar_thumb?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'persons.list': Array<{
		id?: number | null;
		firstname?: string | null;
		lastname?: string | null;
		avatar_thumb?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'persons.listByProject': Array<{
		id?: number | null;
		firstname?: string | null;
		lastname?: string | null;
		avatar_thumb?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'persons.me': {
		id?: number | null;
		firstname?: string | null;
		lastname?: string | null;
		avatar_thumb?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'projectImages.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'projectImages.getByProject': {
		id?: number | null;
		project_id?: number | null;
		url?: string | null;
		preview_url?: string | null;
		icon?: number | null;
		color?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'projectMembers.list': MeisterTaskJsonValue;
	'projectMemberships.create': MeisterTaskJsonValue;
	'projectMemberships.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'projectMemberships.update': MeisterTaskJsonValue;
	'projectRights.create': {
		id?: number | null;
		project_id?: number | null;
		person_id?: number | null;
		role_id?: number | null;
		watching?: boolean | null;
		updated_at?: string | null;
		created_at?: string | null;
		person?: {
			id?: number | null;
			firstname?: string | null;
			lastname?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'projectRights.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'projectRights.update': MeisterTaskJsonValue;
	'projectSettings.disable': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'projectSettings.enable': MeisterTaskJsonValue;
	'projectSettings.list': MeisterTaskJsonValue;
	'projects.create': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'projects.duplicate': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'projects.get': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'projects.list': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			status?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'projects.update': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'sections.create': {
		id?: number | null;
		name?: string | null;
		indicator?: number | null;
		sequence?: number | null;
		project_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		status?: number | null;
		color?: MeisterTaskJsonValue | null;
	};
	'sections.get': {
		id?: number | null;
		name?: string | null;
		description?: MeisterTaskJsonValue | null;
		color?: string | null;
		indicator?: number | null;
		status?: number | null;
		project_id?: number | null;
		sequence?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'sections.list': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			description?: MeisterTaskJsonValue | null;
			color?: string | null;
			indicator?: number | null;
			status?: number | null;
			project_id?: number | null;
			sequence?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'sections.listByProject': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			description?: MeisterTaskJsonValue | null;
			color?: string | null;
			indicator?: number | null;
			status?: number | null;
			project_id?: number | null;
			sequence?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'sections.update': Record<string, MeisterTaskJsonValue>;
	'subtasks.create': {
		subtask?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			status?: number | null;
			status_updated_at?: string | null;
			section_id?: number | null;
			section_name?: string | null;
			project_id?: number | null;
			sequence?: number | null;
			assigned_to_id?: number | null;
			assignee_name?: string | null;
			tracked_time?: number | null;
			due?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		parent_to_child_relationship?: {
			id?: number | null;
			owner_id?: number | null;
			target_id?: number | null;
			type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'subtasks.listByTask': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			/** The status of the task. 1 (open), 2 (completed), 8 (trashed), 18 (completed_archived) */
			status?: number | null;
			status_updated_at?: string | null;
			section_id?: number | null;
			section_name?: string | null;
			project_id?: number | null;
			sequence?: number | null;
			assigned_to_id?: number | null;
			assignee_name?: string | null;
			tracked_time?: number | null;
			due?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'taskLabels.create': {
		id?: number | null;
		label_id?: number | null;
		task_id?: number | null;
	};
	'taskLabels.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'taskLabels.get': {
		id?: number | null;
		label_id?: number | null;
		task_id?: number | null;
	};
	'taskLabels.listByTask': Array<{
		id?: number | null;
		label_id?: number | null;
		task_id?: number | null;
	}>;
	'taskRelationships.create': {
		id?: number | null;
		owner_id?: number | null;
		target_id?: number | null;
		type?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'taskRelationships.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'taskRelationships.list': Array<{
		id?: number | null;
		owner_id?: number | null;
		target_id?: number | null;
		type?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'taskSubscriptions.create': {
		id?: number | null;
		task_id?: number | null;
		person_id?: number | null;
	};
	'taskSubscriptions.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'taskSubscriptions.list': Array<{
		id?: number | null;
		task_id?: number | null;
		person_id?: number | null;
	}>;
	'tasks.create': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		status_updated_at?: string | null;
		section_id?: number | null;
		section_name?: string | null;
		project_id?: number | null;
		sequence?: number | null;
		assigned_to_id?: number | null;
		tracked_time?: number | null;
		due?: MeisterTaskJsonValue | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'tasks.get': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		status_updated_at?: string | null;
		section_id?: number | null;
		section_name?: string | null;
		project_id?: number | null;
		sequence?: number | null;
		assigned_to_id?: number | null;
		tracked_time?: number | null;
		due?: MeisterTaskJsonValue | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'tasks.list': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			status?: number | null;
			status_updated_at?: string | null;
			section_id?: number | null;
			section_name?: string | null;
			project_id?: number | null;
			sequence?: number | null;
			assigned_to_id?: number | null;
			tracked_time?: number | null;
			due?: MeisterTaskJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'tasks.listByProject': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			status?: number | null;
			status_updated_at?: string | null;
			section_id?: number | null;
			section_name?: string | null;
			project_id?: number | null;
			sequence?: number | null;
			assigned_to_id?: number | null;
			tracked_time?: number | null;
			due?: MeisterTaskJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'tasks.listBySection': {
		items?: Array<{
			id?: number | null;
			name?: string | null;
			notes?: string | null;
			status?: number | null;
			status_updated_at?: string | null;
			section_id?: number | null;
			section_name?: string | null;
			project_id?: number | null;
			sequence?: number | null;
			assigned_to_id?: number | null;
			tracked_time?: number | null;
			due?: MeisterTaskJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		currentPage?: number | null;
		pageItems?: number | null;
		nextPage?: number | null;
		link?: string | null;
	};
	'tasks.update': {
		id?: number | null;
		name?: string | null;
		notes?: string | null;
		status?: number | null;
		status_updated_at?: string | null;
		section_id?: number | null;
		section_name?: string | null;
		project_id?: number | null;
		sequence?: number | null;
		assigned_to_id?: number | null;
		tracked_time?: number | null;
		due?: MeisterTaskJsonValue | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'workIntervals.create':
		| {
				id?: number | null;
				task_id?: number | null;
				person_id?: number | null;
				project_id?: number | null;
				started_at?: string | null;
				finished_at?: MeisterTaskJsonValue | null;
		  }
		| {
				id?: number | null;
				task_id?: number | null;
				person_id?: number | null;
				project_id?: number | null;
				started_at?: string | null;
				finished_at?: string | null;
		  };
	'workIntervals.delete': {
		/** MeisterTask accepted the call; it answered with no body. */
		ok: true;
		status: number;
	};
	'workIntervals.listByProject': Array<{
		id?: number | null;
		task_id?: number | null;
		person_id?: number | null;
		project_id?: number | null;
		started_at?: string | null;
		finished_at?: string | null;
	}>;
	'workIntervals.listByTask': Array<{
		id?: number | null;
		task_id?: number | null;
		person_id?: number | null;
		project_id?: number | null;
		started_at?: string | null;
		finished_at?: string | null;
	}>;
	'workIntervals.update': {
		id?: number | null;
		task_id?: number | null;
		person_id?: number | null;
		project_id?: number | null;
		started_at?: string | null;
		finished_at?: MeisterTaskJsonValue | null;
	};
};

/** A successful response with no body or an unexpected write response. */
export type MeisterTaskFallback = { ok: true; status: number; body?: unknown };

export type MeisterTaskOperationOutputs = {
	[Id in keyof MeisterTaskDocumentedOutputs]:
		| MeisterTaskDocumentedOutputs[Id]
		| MeisterTaskFallback;
};
