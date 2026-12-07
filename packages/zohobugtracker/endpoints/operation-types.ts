// Generated from the ZohoBugTracker API reference (https://www.zoho.com/projects/help/rest-api/bugtracker-api.html,
// fetched 2026-12-08); zohobugtracker-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ZohoBugTrackerJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoBugTrackerJsonValue[]
	| { [key: string]: ZohoBugTrackerJsonValue | undefined };

export const ZOHOBUGTRACKER_OPERATION_IDS = [
	'bugs.activities.list',
	'bugs.attachments.list',
	'bugs.comments.create',
	'bugs.comments.delete',
	'bugs.comments.list',
	'bugs.comments.listMany',
	'bugs.create',
	'bugs.customFields.list',
	'bugs.customViews.list',
	'bugs.defaultFields.list',
	'bugs.delete',
	'bugs.followers.create',
	'bugs.followers.delete',
	'bugs.followers.list',
	'bugs.get',
	'bugs.list',
	'bugs.renamedFields.list',
	'bugs.resolution.get',
	'bugs.timer.get',
	'bugs.update',
	'portals.list',
	'projects.create',
	'projects.customFields.list',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
] as const;

export type ZohoBugTrackerOperationId =
	(typeof ZOHOBUGTRACKER_OPERATION_IDS)[number];

export type ZohoBugTrackerOperationInputs = {
	'bugs.activities.list': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.attachments.list': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.comments.create': {
		portalId: string;
		projectId: string;
		bugId: string;
		/** comment (mandatory parameter). */
		content: string;
		/** Maximum file size is 128 MB. */
		uploaddoc?: FileInput;
	};
	'bugs.comments.delete': {
		portalId: string;
		projectId: string;
		bugId: string;
		commentId: string;
	};
	'bugs.comments.list': {
		portalId: string;
		projectId: string;
		bugId: string;
		/** Start index */
		index?: number;
		/** Range of bugs (Max limit 100) */
		range?: number;
	};
	'bugs.comments.listMany': {
		portalId: string;
		projectId: string;
		/** Start index */
		index?: number;
		/** Range of comments (Max limit 50). If the range exceeds 50, only 50 - limit set by the back end will be fetched. */
		range?: number;
		/** Bug IDs (Max limit is 25 bugs / request. Mandatory parameter) */
		bug_ids: string;
	};
	'bugs.create': {
		portalId: string;
		projectId: string;
		/** Name of the bug. */
		title: string;
		/** Description of the bug. */
		description?: string;
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee?: string;
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee_zpuid?: string;
		/** Bug flag must be Internal or External . */
		flag?: string;
		/** Classification ID of the project. */
		classification_id?: string;
		/** Milestone ID of the project. */
		milestone_id?: string;
		/** Due date of the bug. */
		due_date?: string;
		/** Module ID of the project. */
		module_id?: string;
		/** Severity ID of the project. */
		severity_id?: string;
		/** Reproducible ID of the project. */
		reproducible_id?: string;
		/** Milestone ID of the project. */
		affectedmile_id?: string;
		/** Follower ID of the user. */
		bug_followers?: string;
		/** The maximum size to upload a file is 128 MB. */
		uploaddoc?: FileInput;
		/** Any text type of custom fields with string or picklist values. */
		CHAR1?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR2?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR3?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR4?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR5?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR6?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR7?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR8?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR9?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR10?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR11?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR12?: string;
		/** Numeric type of custom field. */
		LONG1?: string;
		/** Numeric type of custom field. */
		LONG2?: string;
		/** Numeric type of custom field. */
		LONG3?: string;
		/** Numeric type of custom field. */
		LONG4?: string;
		/** Bug custom field in date format. */
		DATE1?: string;
		/** Bug custom field in date format. */
		DATE2?: string;
		/** Bug custom field in date format. */
		DATE3?: string;
		/** Bug custom field in date format. */
		DATE4?: string;
	};
	'bugs.customFields.list': {
		portalId: string;
		projectId: string;
	};
	'bugs.customViews.list': {
		portalId: string;
		projectId: string;
		/** Starting index of the bug. */
		index?: number;
		/** Number of bugs. */
		range?: number;
	};
	'bugs.defaultFields.list': {
		portalId: string;
		projectId: string;
		index?: number;
		range?: number;
	};
	'bugs.delete': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.followers.create': {
		portalId: string;
		projectId: string;
		bugId: string;
		/** User ID */
		bug_followers: string;
	};
	'bugs.followers.delete': {
		portalId: string;
		projectId: string;
		bugId: string;
		/** Follower ID of the user. */
		bug_followers: string;
	};
	'bugs.followers.list': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.get': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.list': {
		portalId: string;
		projectId: string;
		/** Start index */
		index?: number;
		/** Number of records (bugs) */
		range?: number;
		/** Accepted values: open/closed */
		statustype?: 'open' | 'closed';
		/** Custom View ID */
		cview_id?: string;
		/** Accepted values: created_time/last_modified_time/end_date */
		sort_column?: 'created_time' | 'last_modified_time' | 'end_date';
		/** Accepted Value: ascending/descending */
		sort_order?: 'ascending' | 'descending';
		/** Status IDs as comma separated array */
		status?: Array<string>;
		/** Severity IDs as comma separated array */
		severity?: Array<string>;
		/** Classification IDs as comma separated array */
		classification?: Array<string>;
		/** Module IDs as comma separated array */
		module?: Array<string>;
		/** Milestons IDs as comma separated array */
		milestone?: Array<string>;
		/** Accepted values: Internal/External */
		flag?: 'Internal' | 'External';
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee?: Array<string>;
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee_zpuid?: Array<string>;
		/** Escalation IDs as comma separated array */
		escalation?: Array<string>;
		/** Reporter IDs as comma separated array */
		reporter?: Array<string>;
		/** Affected milestone IDs as comma separated array */
		affected?: Array<string>;
		/** The time when the bug was last updated. (In milliseconds) */
		last_modified_time?: number;
		/** Specify true if the bugs are to be displayed in reverse order, else false. */
		reverse_order?: boolean;
		/** Sort bugs by due date. */
		time?: Array<string>;
	};
	'bugs.renamedFields.list': {
		portalId: string;
		projectId: string;
	};
	'bugs.resolution.get': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.timer.get': {
		portalId: string;
		projectId: string;
		bugId: string;
	};
	'bugs.update': {
		portalId: string;
		projectId: string;
		bugId: string;
		/** Name of the bug. */
		title?: string;
		/** Description of the bug. */
		description?: string;
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee?: string;
		/** Specify ZUID of the assignee/Specify ZPUID of the assignee */
		assignee_zpuid?: string;
		/** Bug flag must be Internal or External . */
		flag?: string;
		/** Classification ID of the project. */
		classification_id?: string;
		/** Milestone ID of the project. */
		milestone_id?: string;
		/** Due date of the bug. */
		due_date?: string;
		/** Module ID of the project. */
		module_id?: string;
		/** Severity ID of the project. */
		severity_id?: string;
		/** Reproducible ID of the project. */
		reproducible_id?: string;
		/** Status ID of the project. */
		status_id?: string;
		/** Resolution text. */
		resolution?: string;
		/** Milestone ID of the project. */
		affectedmile_id?: string;
		/** The maximum size to upload a file is 128 MB. */
		uploaddoc?: FileInput;
		/** Any text type of custom fields with string or picklist values. */
		CHAR1?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR2?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR3?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR4?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR5?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR6?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR7?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR8?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR9?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR10?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR11?: string;
		/** Any text type of custom fields with string or picklist values. */
		CHAR12?: string;
		/** Numeric type of custom field. */
		LONG1?: string;
		/** Numeric type of custom field. */
		LONG2?: string;
		/** Numeric type of custom field. */
		LONG3?: string;
		/** Numeric type of custom field. */
		LONG4?: string;
		/** Bug custom field in date format. */
		DATE1?: string;
		/** Bug custom field in date format. */
		DATE2?: string;
		/** Bug custom field in date format. */
		DATE3?: string;
		/** Bug custom field in date format. */
		DATE4?: string;
	};
	'portals.list': Record<string, never>;
	'projects.create': {
		portalId: string;
		/** Name of the project. */
		name: string;
		/** Zoho user ID. If this param is not set, the user who creates the project will be mapped as the owner by default. */
		owner?: string;
		/** Description of the project. */
		description?: string;
		/** Template ID of the project. */
		template_id?: string;
		/** Start date of the project. */
		start_date?: string;
		/** End date of the project. */
		end_date?: string;
		/** The value for strict projects must be either 1 or 2 . (1 = Not strict, 2 = Strict) */
		strict_project?: string;
		/** Map field_id values from projects.customFields.list to their form values. */
		customFields?: Record<string, string>;
	};
	'projects.customFields.list': {
		portalId: string;
	};
	'projects.delete': {
		portalId: string;
		projectId: string | number;
	};
	'projects.get': {
		portalId: string;
		projectId: string | number;
	};
	'projects.list': {
		portalId: string;
		/** Index number of the project. */
		index?: number;
		/** Range of the projects. */
		range?: number;
		/** Status of the project must be active or archived or template */
		status?: string;
		/** Sort projects using the last modified time or time of creation. ( created_time / last_modified_time ) */
		sort_column?: string;
		/** Sort in ascending / descending order */
		sort_order?: string;
	};
	'projects.update': {
		portalId: string;
		projectId: string | number;
		/** Name of the project. */
		name?: string;
		/** User ID. */
		owner?: string;
		/** Description of the project. */
		description?: string;
		/** Status of the project must be active or archived . */
		status?: string;
		/** Start date of the project. */
		start_date?: string;
		/** End date of the project. */
		end_date?: string;
		/** The value for strict projects must be either 1 or 2 . (1 = Not strict, 2 = Strict) */
		strict_project?: string;
		/** Map field_id values from projects.customFields.list to their form values. */
		customFields?: Record<string, string>;
	};
};

export type ZohoBugTrackerOperationOutputs = {
	'bugs.activities.list': {
		activity_details?: Array<{
			current_value?: string | null;
			previous_value?: string | null;
			action_time_long?: number | null;
			action_time_format?: string | null;
			action?: string | null;
			action_by?: string | null;
			action_time?: string | null;
			action_field?: string | null;
		}> | null;
	};
	'bugs.attachments.list': {
		bugs?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'bugs.comments.create': {
		bugs?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'bugs.comments.delete': {
		response?: string | null;
	};
	'bugs.comments.list': {
		comments?: Array<{
			comment_id?: string | null;
			comment?: string | null;
			created_time_long?: number | null;
			created_time?: string | null;
			created_time_format?: string | null;
			added_by?: string | null;
			added_person?: string | null;
			updated_time_long?: number | null;
			updated_by?: string | null;
			updated_time?: string | null;
			updated_time_format?: string | null;
			updated_person?: string | null;
		}> | null;
	};
	'bugs.comments.listMany': {
		index?: string | null;
		range?: string | null;
		bugscomments?: Record<
			string,
			| {
					comments?: Array<{
						comment_id?: string | null;
						comment?: string | null;
						created_time_long?: number | null;
						created_time?: string | null;
						created_time_format?: string | null;
						added_by?: string | null;
						added_person?: string | null;
						updated_time_long?: number | null;
						updated_by?: string | null;
						updated_time?: string | null;
						updated_time_format?: string | null;
						updated_person?: string | null;
					}> | null;
					totalcommentscount?: string | null;
			  }
			| undefined
		> | null;
	};
	'bugs.create': {
		bugs?: Array<{
			id?: (string | number) | null;
			key?: string | null;
			project?: {
				id?: (string | number) | null;
			} | null;
			flag?: string | null;
			title?: string | null;
			reporter_id?: (string | number) | null;
			reported_person?: string | null;
			created_time?: string | null;
			created_time_long?: number | null;
			assignee_name?: string | null;
			classification?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			severity?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			status?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			closed?: boolean | null;
			reproducible?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			module?: {
				id?: (string | number) | null;
				name?: string | null;
			} | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
		}> | null;
	};
	'bugs.customFields.list': {
		customfields?: Array<{
			label_name?: string | null;
			column_name?: string | null;
		}> | null;
	};
	'bugs.customViews.list': {
		bugs?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'bugs.defaultFields.list': {
		defaultfields?: {
			severity_details?: Array<{
				severity_id?: (string | number) | null;
				severity_name?: string | null;
			}> | null;
			status_deatils?: Array<{
				isdefault?: boolean | null;
				status_name?: string | null;
				status_id?: (string | number) | null;
				closed?: boolean | null;
			}> | null;
			module_details?: Array<{
				module_id?: (string | number) | null;
				module_name?: string | null;
			}> | null;
			priority_details?: Array<{
				priority_id?: (string | number) | null;
				priority_name?: string | null;
			}> | null;
			classification_details?: Array<{
				classification_id?: (string | number) | null;
				classification_name?: string | null;
			}> | null;
		} | null;
	};
	'bugs.delete': {
		response?: string | null;
	};
	'bugs.followers.create': {
		folower_details?: Array<{
			follower_id?: (string | number) | null;
			issue_id?: (string | number) | null;
			follower_name?: string | null;
		}> | null;
	};
	'bugs.followers.delete': {
		response?: string | null;
	};
	'bugs.followers.list': {
		issue_follower?: Array<{
			follower_id?: (string | number) | null;
			issue_id?: (string | number) | null;
			follower_name?: string | null;
		}> | null;
	};
	'bugs.get': {
		bugs?: Array<{
			module?: {
				id?: (string | number) | null;
				name?: string | null;
			} | null;
			created_time_long?: number | null;
			customfields?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
			status?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			reproducible?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
			severity?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			reported_person?: string | null;
			id?: (string | number) | null;
			title?: string | null;
			flag?: string | null;
			assignee_name?: string | null;
			reporter_id?: (string | number) | null;
			classification?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			created_time_format?: string | null;
			closed?: boolean | null;
			created_time?: string | null;
			key?: number | null;
		}> | null;
	};
	'bugs.list': {
		bugs?: Array<{
			module?: {
				id?: (string | number) | null;
				name?: string | null;
			} | null;
			created_time_long?: number | null;
			customfields?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
			status?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			reproducible?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
			severity?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			reported_person?: string | null;
			id?: (string | number) | null;
			title?: string | null;
			flag?: string | null;
			assignee_name?: string | null;
			reporter_id?: (string | number) | null;
			classification?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			created_time_format?: string | null;
			closed?: boolean | null;
			created_time?: string | null;
			key?: number | null;
		}> | null;
	};
	'bugs.renamedFields.list': {
		bugs?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'bugs.resolution.get': {
		resolution_details?: Array<{
			resolved_time?: string | null;
			resolved_time_format?: string | null;
			issue_id?: (string | number) | null;
			resolved_time_long?: number | null;
			resolver?: string | null;
			resolver_id?: (string | number) | null;
			resolution?: string | null;
		}> | null;
	};
	'bugs.timer.get': {
		bugs?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'bugs.update': {
		bugs?: Array<{
			id?: (string | number) | null;
			key?: string | null;
			project?: {
				id?: (string | number) | null;
			} | null;
			flag?: string | null;
			title?: string | null;
			reporter_id?: (string | number) | null;
			reported_person?: string | null;
			created_time?: string | null;
			created_time_long?: number | null;
			assignee_name?: string | null;
			classification?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			severity?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			status?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			closed?: boolean | null;
			reproducible?: {
				id?: (string | number) | null;
				type?: string | null;
			} | null;
			module?: {
				id?: (string | number) | null;
				name?: string | null;
			} | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
		}> | null;
	};
	'portals.list': {
		portals?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
	};
	'projects.create': {
		projects?: Array<{
			id?: (string | number) | null;
			task_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			milestone_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			bug_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			name?: string | null;
			status?: string | null;
			created_date?: string | null;
			created_date_long?: number | null;
			description?: string | null;
			owner_name?: string | null;
			owner_id?: (string | number) | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				activity?: Record<string, ZohoBugTrackerJsonValue> | null;
				status?: Record<string, ZohoBugTrackerJsonValue> | null;
				milestone?: Record<string, ZohoBugTrackerJsonValue> | null;
				tasklist?: Record<string, ZohoBugTrackerJsonValue> | null;
				bug?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
				event?: Record<string, ZohoBugTrackerJsonValue> | null;
				document?: Record<string, ZohoBugTrackerJsonValue> | null;
				folder?: Record<string, ZohoBugTrackerJsonValue> | null;
				forum?: Record<string, ZohoBugTrackerJsonValue> | null;
				user?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
		}> | null;
	};
	'projects.customFields.list': {
		project_custom_fields?: Array<{
			is_visible?: boolean | null;
			field_name?: string | null;
			field_type?: string | null;
			default_value?: string | null;
			field_id?: (string | number) | null;
		}> | null;
	};
	'projects.delete': {
		response?: string | null;
	};
	'projects.get': {
		projects?: Array<{
			id?: (string | number) | null;
			task_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			milestone_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			bug_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			name?: string | null;
			status?: string | null;
			created_date?: string | null;
			created_date_long?: number | null;
			description?: string | null;
			owner_name?: string | null;
			owner_id?: (string | number) | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				activity?: Record<string, ZohoBugTrackerJsonValue> | null;
				status?: Record<string, ZohoBugTrackerJsonValue> | null;
				milestone?: Record<string, ZohoBugTrackerJsonValue> | null;
				tasklist?: Record<string, ZohoBugTrackerJsonValue> | null;
				bug?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
				event?: Record<string, ZohoBugTrackerJsonValue> | null;
				document?: Record<string, ZohoBugTrackerJsonValue> | null;
				folder?: Record<string, ZohoBugTrackerJsonValue> | null;
				forum?: Record<string, ZohoBugTrackerJsonValue> | null;
				user?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
		}> | null;
	};
	'projects.list': {
		projects?: Array<{
			custom_fields?: Array<Record<string, ZohoBugTrackerJsonValue>> | null;
			created_date?: string | null;
			IS_BUG_ENABLED?: boolean | null;
			owner_name?: string | null;
			task_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			start_date_long?: number | null;
			status?: string | null;
			link?: {
				folder?: Record<string, ZohoBugTrackerJsonValue> | null;
				milestone?: Record<string, ZohoBugTrackerJsonValue> | null;
				forum?: Record<string, ZohoBugTrackerJsonValue> | null;
				document?: Record<string, ZohoBugTrackerJsonValue> | null;
				status?: Record<string, ZohoBugTrackerJsonValue> | null;
				event?: Record<string, ZohoBugTrackerJsonValue> | null;
				bug?: Record<string, ZohoBugTrackerJsonValue> | null;
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
				user?: Record<string, ZohoBugTrackerJsonValue> | null;
				tasklist?: Record<string, ZohoBugTrackerJsonValue> | null;
				activity?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
			created_date_format?: string | null;
			workspace_id?: (string | number) | null;
			milestone_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			created_date_long?: number | null;
			end_date_format?: string | null;
			id?: (string | number) | null;
			end_date?: string | null;
			id_string?: string | null;
			description?: string | null;
			name?: string | null;
			owner_id?: (string | number) | null;
			end_date_long?: number | null;
			role?: string | null;
			start_date_format?: string | null;
			start_date?: string | null;
		}> | null;
	};
	'projects.update': {
		projects?: Array<{
			id?: (string | number) | null;
			task_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			milestone_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			bug_count?: {
				open?: number | null;
				closed?: number | null;
			} | null;
			name?: string | null;
			status?: string | null;
			created_date?: string | null;
			created_date_long?: number | null;
			description?: string | null;
			owner_name?: string | null;
			owner_id?: (string | number) | null;
			link?: {
				self?: Record<string, ZohoBugTrackerJsonValue> | null;
				activity?: Record<string, ZohoBugTrackerJsonValue> | null;
				status?: Record<string, ZohoBugTrackerJsonValue> | null;
				milestone?: Record<string, ZohoBugTrackerJsonValue> | null;
				tasklist?: Record<string, ZohoBugTrackerJsonValue> | null;
				bug?: Record<string, ZohoBugTrackerJsonValue> | null;
				timesheet?: Record<string, ZohoBugTrackerJsonValue> | null;
				event?: Record<string, ZohoBugTrackerJsonValue> | null;
				document?: Record<string, ZohoBugTrackerJsonValue> | null;
				folder?: Record<string, ZohoBugTrackerJsonValue> | null;
				forum?: Record<string, ZohoBugTrackerJsonValue> | null;
				user?: Record<string, ZohoBugTrackerJsonValue> | null;
			} | null;
		}> | null;
	};
};
