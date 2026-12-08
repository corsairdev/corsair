// Generated from the Freshservice API reference (https://api.freshservice.com/,
// fetched 2026-12-08); freshservice-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type FreshserviceJsonValue =
	| null
	| boolean
	| number
	| string
	| FreshserviceJsonValue[]
	| { [key: string]: FreshserviceJsonValue | undefined };

export const FRESHSERVICE_OPERATION_IDS = [
	'agents.create',
	'agents.delete',
	'agents.forget',
	'agents.get',
	'agents.list',
	'agents.update',
	'approvalChainRule.update',
	'approvalGroups.create',
	'approvalGroups.list',
	'approvalGroups.listForChanges',
	'approvalGroups.update',
	'approvalGroups.updateForChanges',
	'approvals.cancel',
	'approvals.cancelForChanges',
	'approvals.create',
	'approvals.get',
	'approvals.getForChanges',
	'approvals.list',
	'approvals.listForChanges',
	'assets.create',
	'assets.delete',
	'assets.get',
	'assets.list',
	'assets.update',
	'changes.create',
	'changes.delete',
	'changes.get',
	'changes.list',
	'changes.moveWorkspace',
	'changes.update',
	'communications.create',
	'communications.get',
	'communications.list',
	'components.create',
	'components.list',
	'components.update',
	'contracts.list',
	'conversations.list',
	'csatResponse.list',
	'departments.create',
	'departments.delete',
	'departments.get',
	'departments.list',
	'departments.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'locations.create',
	'locations.delete',
	'locations.get',
	'locations.list',
	'locations.update',
	'notes.create',
	'notes.createForChanges',
	'notes.createForReleases',
	'notes.delete',
	'notes.deleteForChanges',
	'notes.deleteForReleases',
	'notes.list',
	'notes.listForChanges',
	'notes.listForReleases',
	'notes.update',
	'problems.create',
	'problems.delete',
	'problems.get',
	'problems.list',
	'problems.moveWorkspace',
	'problems.update',
	'releases.delete',
	'releases.get',
	'releases.list',
	'releases.moveWorkspace',
	'releases.update',
	'requesters.delete',
	'requesters.forget',
	'requesters.get',
	'requesters.list',
	'requesters.update',
	'requests.list',
	'tasks.create',
	'tasks.createForChanges',
	'tasks.createForProblems',
	'tasks.createForReleases',
	'tasks.delete',
	'tasks.deleteForChanges',
	'tasks.deleteForProblems',
	'tasks.deleteForReleases',
	'tasks.list',
	'tasks.listForChanges',
	'tasks.listForProblems',
	'tasks.listForReleases',
	'tasks.update',
	'tasks.updateForChanges',
	'tasks.updateForProblems',
	'tickets.create',
	'tickets.createChildTicket',
	'tickets.createRequestedItems',
	'tickets.delete',
	'tickets.demote',
	'tickets.get',
	'tickets.list',
	'tickets.listActivities',
	'tickets.listRequestedItems',
	'tickets.moveWorkspace',
	'tickets.promote',
	'tickets.search',
	'tickets.update',
	'tickets.updateRequestedItems',
] as const;

export type FreshserviceOperationId =
	(typeof FRESHSERVICE_OPERATION_IDS)[number];

export type FreshserviceOperationInputs = {
	'agents.create': {
		first_name: string;
		last_name?: string;
		occasional?: boolean;
		job_title?: string;
		email: string;
		work_phone_number?: string;
		mobile_phone_number?: string;
		department_ids?: Array<number>;
		can_see_all_tickets_from_associated_departments?: boolean;
		reporting_manager_id?: number;
		address?: string;
		time_zone?: string;
		language?: string;
		location_id?: number;
		background_information?: string;
		scoreboard_level_id?: number;
		member_of?: Array<number>;
		observer_of?: Array<number>;
		roles: Array<{
			role_id: number;
			assignment_scope: string;
			groups?: Array<number>;
		}>;
		custom_fields?: Record<string, FreshserviceJsonValue>;
	};
	'agents.delete': {
		id: number;
	};
	'agents.forget': {
		id: number;
	};
	'agents.get': {
		id: number;
	};
	'agents.list': {
		page?: number;
		per_page?: number;
	};
	'agents.update': {
		id: number;
		scoreboard_level_id?: number;
		time_format?: string;
		roles?: Array<{
			role_id?: number;
			assignment_scope?: string;
		}>;
		member_of?: Array<number>;
	};
	'approvalChainRule.update': {
		ticket_id: number;
		rule?: number;
	};
	'approvalGroups.create': {
		ticket_id: number;
		name?: string;
		approval_type?: number;
		email_content?: string;
		approver_ids?: Array<number>;
	};
	'approvalGroups.list': {
		ticket_id: number;
		page?: number;
		per_page?: number;
	};
	'approvalGroups.listForChanges': {
		change_id: number;
		page?: number;
		per_page?: number;
	};
	'approvalGroups.update': {
		ticket_id: number;
		id: number;
		name?: string;
		approval_type?: number;
		email_content?: string;
		approver_ids?: Array<number>;
	};
	'approvalGroups.updateForChanges': {
		change_id: number;
		id: number;
		name?: string;
		approval_type?: number;
		email_content?: string;
		approver_ids?: Array<number>;
	};
	'approvals.cancel': {
		ticket_id: number;
		id: number;
		approval_status?: {
			id?: number;
		};
	};
	'approvals.cancelForChanges': {
		change_id: number;
		id: number;
		approval_status?: {
			id?: number;
		};
	};
	'approvals.create': {
		ticket_id: number;
		approver_id?: number;
		approval_type?: number;
		email_content?: string;
	};
	'approvals.get': {
		ticket_id: number;
		id: number;
	};
	'approvals.getForChanges': {
		change_id: number;
		approval_id: number;
	};
	'approvals.list': {
		ticket_id: number;
		page?: number;
		per_page?: number;
	};
	'approvals.listForChanges': {
		change_id: number;
		page?: number;
		per_page?: number;
	};
	'assets.create': {
		name?: string;
		asset_type_id?: number;
		asset_tag?: string;
		impact?: string;
		usage_type?: string;
		description?: string;
		location_id?: FreshserviceJsonValue | null;
		agent_id?: FreshserviceJsonValue | null;
		department_id?: FreshserviceJsonValue | null;
		group_id?: number;
		workspace_id?: number;
		assigned_on?: string;
		type_fields?: Record<string, FreshserviceJsonValue>;
	};
	'assets.delete': {
		display_id: number;
	};
	'assets.get': {
		display_id: number;
		include?: string;
	};
	'assets.list': {
		page?: number;
		per_page?: number;
	};
	'assets.update': {
		display_id: number;
		name?: string;
		asset_type_id?: number;
		asset_tag?: string;
		impact?: string;
		usage_type?: string;
		description?: string;
		location_id?: FreshserviceJsonValue | null;
		agent_id?: FreshserviceJsonValue | null;
		department_id?: FreshserviceJsonValue | null;
		group_id?: number;
		assigned_on?: string;
		type_fields?: Record<string, FreshserviceJsonValue>;
	};
	'changes.create': {
		description?: string;
		subject?: string;
		email?: string;
		priority?: number;
		status?: number;
		group_id?: number;
		risk?: number;
		change_type?: number;
		impact?: number;
		planned_start_date?: string;
		planned_end_date?: string;
		department_id?: number;
		agent_id?: number;
		maintenance_window?: {
			id?: number;
		};
		workspace_id?: number;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		assets?: Array<{
			display_id?: number;
		}>;
	};
	'changes.delete': {
		id: number;
	};
	'changes.get': {
		id: number;
		include?: string;
	};
	'changes.list': {
		view?: string;
		requester_id?: string;
		order_type?: string;
		per_page?: number;
		page?: number;
		updated_since?: string;
		query?: string;
		workspace_id?: number;
	};
	'changes.moveWorkspace': {
		id: number;
		workspace_id?: number;
		group_id?: number;
		owner_id?: number;
	};
	'changes.update': {
		id: number;
		priority?: number;
	};
	'communications.create': {
		ticket_id: number;
		type?: string;
		subject?: string;
		message?: string;
		notifiers?: Array<{
			type?: number;
			id?: number;
			address?: string;
		}>;
	};
	'communications.get': {
		ticket_id: number;
		communication_id: number;
	};
	'communications.list': {
		ticket_id: number;
		type?: string;
		page?: number;
		per_page?: number;
	};
	'components.create': {
		display_id: number;
		component_type?: string;
		component_data?: Array<{
			manufacturer?: string;
			cpu_speed?: string;
			no_of_cores?: string;
			model?: string;
			socket?: string;
			cores_per_socket?: string;
			logical_processor?: string;
			hyperthread?: string;
		}>;
	};
	'components.list': {
		display_id: number;
		page?: number;
		per_page?: number;
	};
	'components.update': {
		display_id: number;
		component_id: number;
		component_data?: Array<{
			manufacturer?: string;
			cpu_speed?: string;
			no_of_cores?: string;
			model?: string;
			socket?: string;
			cores_per_socket?: string;
			logical_processor?: string;
			hyperthread?: string;
		}>;
	};
	'contracts.list': {
		display_id: number;
		per_page?: number;
		page?: number;
	};
	'conversations.list': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'csatResponse.list': {
		id: number;
	};
	'departments.create': {
		name?: string;
		description?: string;
		head_user_id?: number;
		prime_user_id?: number;
		domains?: Array<string>;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		workspace_id?: number;
	};
	'departments.delete': {
		id: number;
	};
	'departments.get': {
		id: number;
	};
	'departments.list': {
		page?: number;
		per_page?: number;
	};
	'departments.update': {
		id: number;
		name?: string;
		description?: string;
		head_user_id?: number;
		prime_user_id?: number;
		domains?: Array<string>;
		custom_fields?: Record<string, FreshserviceJsonValue>;
	};
	'groups.create': {
		name: string;
		description?: string;
		unassigned_for?: string;
		escalate_to?: number;
		members?: Array<number>;
		observers?: Array<number>;
		restricted?: boolean;
		leaders?: Array<number>;
		approval_required?: boolean;
		workspace_id?: number;
	};
	'groups.delete': {
		id: number;
	};
	'groups.get': {
		id: number;
	};
	'groups.list': {
		workspace_id?: number;
		page?: number;
		per_page?: number;
	};
	'groups.update': {
		id: number;
		name?: string;
		description?: string;
		unassigned_for?: string;
		members?: Array<number>;
		restricted?: boolean;
		leaders?: Array<number>;
		workspace_id?: number;
	};
	'locations.create': {
		name?: string;
		parent_location_id?: number;
		primary_contact_id?: FreshserviceJsonValue | null;
		address?: {
			line1?: string;
			line2?: string;
			city?: string;
			state?: string;
			country?: string;
			zipcode?: string;
		};
		contact_name?: string;
		email?: string;
		workspace_id?: number;
		primary?: boolean;
		phone?: string;
	};
	'locations.delete': {
		id: number;
	};
	'locations.get': {
		id: number;
	};
	'locations.list': {
		per_page?: number;
		page?: number;
	};
	'locations.update': {
		id: number;
		name?: string;
		parent_location_id?: number;
		primary_contact_id?: FreshserviceJsonValue | null;
		address?: {
			line1?: string;
			line2?: string;
			city?: string;
			state?: string;
			country?: string;
			zipcode?: string;
		};
		contact_name?: string;
		email?: string;
		primary?: boolean;
		phone?: string;
	};
	'notes.create': {
		id: number;
		body?: string;
	};
	'notes.createForChanges': {
		id: number;
		body?: string;
	};
	'notes.createForReleases': {
		id: number;
		body?: string;
	};
	'notes.delete': {
		id: number;
		note_id: number;
	};
	'notes.deleteForChanges': {
		id: number;
		note_id: number;
	};
	'notes.deleteForReleases': {
		id: number;
		note_id: number;
	};
	'notes.list': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'notes.listForChanges': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'notes.listForReleases': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'notes.update': {
		id: number;
		note_id: number;
		body?: string;
	};
	'problems.create': {
		subject?: string;
		email?: string;
		description?: string;
		due_by?: string;
		priority?: number;
		status?: number;
		impact?: number;
		category?: string;
		sub_category?: string;
		item_category?: string;
		agent_id?: number;
		group_id?: number;
		department_id?: number;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		analysis_fields?: {
			problem_cause?: {
				description?: string;
			};
			problem_symptom?: {
				description?: string;
			};
			problem_impact?: {
				description?: string;
			};
		};
		workspace_id?: number;
		assets?: Array<{
			display_id?: number;
		}>;
	};
	'problems.delete': {
		id: number;
	};
	'problems.get': {
		id: number;
	};
	'problems.list': {
		workspace_id?: number;
		page?: number;
		per_page?: number;
	};
	'problems.moveWorkspace': {
		id: number;
		workspace_id?: number;
		group_id?: number;
		owner_id?: number;
	};
	'problems.update': {
		id: number;
		subject?: string;
		email?: string;
		description?: string;
		due_by?: string;
		priority?: number;
		status?: number;
		impact?: number;
		category?: string;
		sub_category?: string;
		item_category?: string;
		agent_id?: number;
		group_id?: number;
		department_id?: number;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		analysis_fields?: {
			problem_cause?: {
				description?: string;
			};
			problem_symptom?: {
				description?: string;
			};
			problem_impact?: {
				description?: string;
			};
		};
	};
	'releases.delete': {
		id: number;
	};
	'releases.get': {
		id: number;
	};
	'releases.list': {
		filter_name?: string;
		page?: number;
		per_page?: number;
	};
	'releases.moveWorkspace': {
		id: number;
		workspace_id?: number;
		group_id?: number;
		owner_id?: number;
	};
	'releases.update': {
		id: number;
		agent_id?: number;
		group_id?: number;
		priority?: number;
		status?: number;
		release_type?: number;
		subject?: string;
		planned_start_date?: string;
		planned_end_date?: string;
		work_start_date?: string;
		work_end_date?: string;
		department_id?: number;
		category?: string;
		sub_category?: string;
		item_category?: string;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		planning_fields?: {
			build_plan?: {
				description?: string;
			};
			test_plan?: {
				description?: string;
			};
		};
	};
	'requesters.delete': {
		id: number;
	};
	'requesters.forget': {
		id: number;
	};
	'requesters.get': {
		id: number;
	};
	'requesters.list': {
		per_page?: number;
		page?: number;
		work_phone_number?: string;
		include_agents?: string;
	};
	'requesters.update': {
		id: number;
		first_name?: string;
		last_name?: string;
		time_format?: string;
	};
	'requests.list': {
		display_id: number;
		per_page?: number;
		page?: number;
	};
	'tasks.create': {
		id: number;
		due_date?: string;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.createForChanges': {
		id: number;
		due_date?: string;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.createForProblems': {
		id: number;
		due_date?: string;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.createForReleases': {
		id: number;
		due_date?: string;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.delete': {
		id: number;
		task_id: number;
	};
	'tasks.deleteForChanges': {
		id: number;
		task_id: number;
	};
	'tasks.deleteForProblems': {
		id: number;
		task_id: number;
	};
	'tasks.deleteForReleases': {
		id: number;
		task_id: number;
	};
	'tasks.list': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'tasks.listForChanges': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'tasks.listForProblems': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'tasks.listForReleases': {
		id: number;
		page?: number;
		per_page?: number;
	};
	'tasks.update': {
		id: number;
		task_id: number;
		status?: number;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.updateForChanges': {
		id: number;
		task_id: number;
		status?: number;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tasks.updateForProblems': {
		id: number;
		task_id: number;
		status?: number;
		notify_before?: number;
		title?: string;
		description?: string;
		workspace_id?: number;
	};
	'tickets.create': {
		description: string;
		subject: string;
		email?: string;
		priority: number;
		status: number;
		cc_emails?: Array<string>;
		custom_fields?: Record<string, FreshserviceJsonValue>;
		workspace_id?: number;
		problem?: {
			display_id?: number;
		};
		change_initiating_ticket?: {
			display_id?: number;
		};
		change_initiated_by_ticket?: {
			display_id?: number;
		};
	};
	'tickets.createChildTicket': {
		parent_id: number;
		description?: string;
		subject?: string;
		email?: string;
		priority?: number;
		status?: number;
		cc_emails?: Array<string>;
		workspace_id?: number;
	};
	'tickets.createRequestedItems': {
		ticket_id: number;
		item_id?: string;
	};
	'tickets.delete': {
		id: number;
	};
	'tickets.demote': {
		ticket_id: number;
		type?: string;
	};
	'tickets.get': {
		id: number;
		include?: string;
	};
	'tickets.list': {
		filter?: string;
		requester_id?: string;
		order_type?: string;
		per_page?: number;
		page?: number;
		updated_since?: string;
		include?: string;
		email?: string;
		workspace_id?: number;
	};
	'tickets.listActivities': {
		id: number;
		start_token?: string;
	};
	'tickets.listRequestedItems': {
		id: number;
	};
	'tickets.moveWorkspace': {
		id: number;
		workspace_id?: number;
		group_id?: number;
		responder_id?: number;
		requester_id?: number;
	};
	'tickets.promote': {
		ticket_id: number;
		type?: string;
	};
	'tickets.search': {
		query?: string;
		page?: number;
		workspace_id?: number;
		per_page?: number;
	};
	'tickets.update': {
		id: number;
		priority?: number;
		description?: string;
		status?: number;
		email?: string;
		subject?: string;
		assets?: Array<{
			display_id?: number;
		}>;
	};
	'tickets.updateRequestedItems': {
		id: number;
		requested_item_id: number;
		quantity?: number;
		stage?: number;
		custom_fields?: Record<string, FreshserviceJsonValue>;
	};
};

export type FreshserviceOperationOutputs = {
	'agents.create': {
		agent?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			occasional?: boolean | null;
			active?: boolean | null;
			job_title?: string | null;
			email?: string | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			scoreboard_level_id?: number | null;
			member_of?: Array<number> | null;
			observer_of?: Array<number> | null;
			member_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			observer_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			roles?: Array<{
				role_id?: number | null;
				assignment_scope?: string | null;
				groups?: Array<number> | null;
			}> | null;
			last_login_at?: string | null;
			last_active_at?: string | null;
			custom_fields?: {
				house?: FreshserviceJsonValue | null;
			} | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'agents.delete': {
		agent?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			occasional?: boolean | null;
			active?: boolean | null;
			job_title?: string | null;
			email?: string | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			scoreboard_level_id?: number | null;
			member_of?: Array<number> | null;
			observer_of?: Array<number> | null;
			roles?: Array<{
				role_id?: number | null;
				assignment_scope?: string | null;
				groups?: Array<FreshserviceJsonValue> | null;
			}> | null;
			last_login_at?: string | null;
			last_active_at?: string | null;
			custom_fields?: {
				house?: string | null;
			} | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'agents.forget': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'agents.get': {
		agent?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			occasional?: boolean | null;
			active?: boolean | null;
			job_title?: string | null;
			email?: string | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			scoreboard_level_id?: number | null;
			member_of?: Array<number> | null;
			observer_of?: Array<number> | null;
			member_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			observer_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			roles?: Array<{
				role_id?: number | null;
				assignment_scope?: string | null;
				groups?: Array<FreshserviceJsonValue> | null;
			}> | null;
			last_login_at?: string | null;
			last_active_at?: string | null;
			custom_fields?: {
				house?: string | null;
			} | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'agents.list': {
		agents?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			occasional?: boolean | null;
			active?: boolean | null;
			job_title?: string | null;
			email?: string | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			scoreboard_level_id?: number | null;
			member_of?: Array<number> | null;
			observer_of?: Array<number> | null;
			member_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			observer_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			roles?: Array<{
				role_id?: number | null;
				assignment_scope?: string | null;
				groups?: Array<FreshserviceJsonValue> | null;
			}> | null;
			last_login_at?: string | null;
			last_active_at?: string | null;
			custom_fields?: {
				house?: string | null;
			} | null;
			has_logged_in?: boolean | null;
		}> | null;
	};
	'agents.update': {
		agent?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			occasional?: boolean | null;
			active?: boolean | null;
			job_title?: string | null;
			email?: string | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			scoreboard_level_id?: number | null;
			member_of?: Array<number> | null;
			observer_of?: Array<number> | null;
			member_of_pending_approval?: Array<number> | null;
			observer_of_pending_approval?: Array<FreshserviceJsonValue> | null;
			roles?: Array<{
				role_id?: number | null;
				assignment_scope?: string | null;
				groups?: Array<FreshserviceJsonValue> | null;
			}> | null;
			last_login_at?: string | null;
			last_active_at?: string | null;
			custom_fields?: {
				house?: string | null;
			} | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'approvalChainRule.update': {
		approval_chain?: {
			level?: number | null;
			rule?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_groups?: Array<{
				id?: number | null;
				name?: string | null;
				approval_type?: number | null;
				approval_status?: {
					id?: number | null;
					name?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'approvalGroups.create': {
		approval_group?: {
			id?: number | null;
			name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			level?: number | null;
			approvals?: Array<{
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				approver_id?: number | null;
				approver_name?: string | null;
				user_id?: number | null;
				user_name?: string | null;
				approval_status?: {
					id?: number | null;
					name?: string | null;
				} | null;
				delegatee?: {
					id?: number | null;
					name?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'approvalGroups.list': {
		approval_groups?: Array<{
			id?: number | null;
			name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			level?: number | null;
		}> | null;
	};
	'approvalGroups.listForChanges': {
		approval_groups?: Array<{
			id?: number | null;
			name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			level?: number | null;
		}> | null;
	};
	'approvalGroups.update': {
		approval_group?: {
			id?: number | null;
			name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			level?: number | null;
			approvals?: Array<{
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				approver_id?: number | null;
				approver_name?: string | null;
				user_id?: number | null;
				user_name?: string | null;
				approval_status?: {
					id?: number | null;
					name?: string | null;
				} | null;
				delegatee?: {
					id?: number | null;
					name?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'approvalGroups.updateForChanges': {
		approval_group?: {
			id?: number | null;
			name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			level?: number | null;
			approvals?: Array<{
				id?: number | null;
				created_at?: string | null;
				updated_at?: string | null;
				approver_id?: number | null;
				approver_name?: string | null;
				user_id?: number | null;
				user_name?: string | null;
				approval_status?: {
					id?: number | null;
					name?: string | null;
				} | null;
				delegatee?: {
					id?: number | null;
					name?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'approvals.cancel': {
		approval?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			latest_remark?: string | null;
		} | null;
	};
	'approvals.cancelForChanges': {
		approval?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			latest_remark?: string | null;
		} | null;
	};
	'approvals.create': {
		approval?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_type?: number | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			latest_remark?: string | null;
		} | null;
	};
	'approvals.get': {
		approval?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			email_content?: string | null;
			latest_remark?: string | null;
		} | null;
	};
	'approvals.getForChanges': {
		approval?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			email_content?: string | null;
			latest_remark?: string | null;
		} | null;
	};
	'approvals.list': {
		approvals?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			latest_remark?: string | null;
		}> | null;
	};
	'approvals.listForChanges': {
		approvals?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			approver_id?: number | null;
			approver_name?: string | null;
			approval_type?: number | null;
			user_id?: number | null;
			level?: number | null;
			user_name?: string | null;
			approval_status?: {
				id?: number | null;
				name?: string | null;
			} | null;
			delegatee?: {
				id?: number | null;
				name?: string | null;
			} | null;
			approval_group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			latest_remark?: string | null;
		}> | null;
	};
	'assets.create': {
		asset?: {
			id?: number | null;
			display_id?: number | null;
			name?: string | null;
			description?: string | null;
			asset_type_id?: number | null;
			impact?: string | null;
			author_type?: string | null;
			usage_type?: string | null;
			asset_tag?: string | null;
			user_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			location_id?: FreshserviceJsonValue | null;
			agent_id?: FreshserviceJsonValue | null;
			group_id?: number | null;
			assigned_on?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			created_by_source?: string | null;
			last_updated_by_source?: string | null;
			created_by_user?: number | null;
			last_updated_by_user?: FreshserviceJsonValue | null;
			sources?: Array<string> | null;
		} | null;
	};
	'assets.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'assets.get': {
		asset?: {
			id?: number | null;
			display_id?: number | null;
			name?: string | null;
			description?: string | null;
			asset_type_id?: number | null;
			impact?: string | null;
			author_type?: string | null;
			usage_type?: string | null;
			asset_tag?: string | null;
			user_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			location_id?: FreshserviceJsonValue | null;
			agent_id?: FreshserviceJsonValue | null;
			group_id?: number | null;
			assigned_on?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			created_by_source?: string | null;
			last_updated_by_source?: string | null;
			created_by_user?: number | null;
			last_updated_by_user?: FreshserviceJsonValue | null;
			sources?: Array<string> | null;
		} | null;
	};
	'assets.list': {
		assets?: Array<{
			id?: number | null;
			display_id?: number | null;
			name?: string | null;
			description?: string | null;
			asset_type_id?: number | null;
			impact?: string | null;
			author_type?: string | null;
			usage_type?: string | null;
			asset_tag?: string | null;
			user_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			location_id?: FreshserviceJsonValue | null;
			agent_id?: FreshserviceJsonValue | null;
			group_id?: number | null;
			assigned_on?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			created_by_source?: string | null;
			last_updated_by_source?: string | null;
			created_by_user?: number | null;
			last_updated_by_user?: FreshserviceJsonValue | null;
			sources?: Array<string> | null;
		}> | null;
	};
	'assets.update': {
		asset?: {
			id?: number | null;
			display_id?: number | null;
			name?: string | null;
			description?: string | null;
			asset_type_id?: number | null;
			impact?: string | null;
			author_type?: string | null;
			usage_type?: string | null;
			asset_tag?: string | null;
			user_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			location_id?: FreshserviceJsonValue | null;
			agent_id?: FreshserviceJsonValue | null;
			group_id?: number | null;
			assigned_on?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			created_by_source?: string | null;
			last_updated_by_source?: string | null;
			created_by_user?: number | null;
			last_updated_by_user?: FreshserviceJsonValue | null;
			sources?: Array<string> | null;
		} | null;
	};
	'changes.create': {
		change?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			description?: string | null;
			description_text?: string | null;
			maintenance_window?: Record<string, FreshserviceJsonValue> | null;
			blackout_window?: Record<string, FreshserviceJsonValue> | null;
			workspace_id?: number | null;
			requester_id?: number | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			risk?: number | null;
			change_type?: number | null;
			approval_status?: number | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			change_window_id?: FreshserviceJsonValue | null;
			subject?: string | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: {
				requester?: FreshserviceJsonValue | null;
				subject?: FreshserviceJsonValue | null;
				change_type?: FreshserviceJsonValue | null;
				status?: FreshserviceJsonValue | null;
				priority?: FreshserviceJsonValue | null;
				impact?: FreshserviceJsonValue | null;
				risk?: FreshserviceJsonValue | null;
				group?: FreshserviceJsonValue | null;
				agent?: FreshserviceJsonValue | null;
				description?: FreshserviceJsonValue | null;
				planned_start_date?: FreshserviceJsonValue | null;
				planned_end_date?: FreshserviceJsonValue | null;
				department?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
				change_window?: FreshserviceJsonValue | null;
			} | null;
			planning_fields?: {
				custom_fields?: Record<string, FreshserviceJsonValue> | null;
			} | null;
			assets?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'changes.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'changes.get': {
		change?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			description?: string | null;
			description_text?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
			requester_id?: number | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			risk?: number | null;
			change_type?: number | null;
			approval_status?: number | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			subject?: string | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: {
				custom_text?: FreshserviceJsonValue | null;
				custom_paragraph?: FreshserviceJsonValue | null;
				custom_checkbox?: boolean | null;
				custom_number?: FreshserviceJsonValue | null;
				custom_dropdown?: FreshserviceJsonValue | null;
				custom_date?: FreshserviceJsonValue | null;
				custom_decimal?: FreshserviceJsonValue | null;
			} | null;
			assets?: Array<FreshserviceJsonValue> | null;
			impacted_services?: Array<FreshserviceJsonValue> | null;
			maintenance_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
			blackout_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
		} | null;
	};
	'changes.list': {
		changes?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			description?: string | null;
			description_text?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
			requester_id?: number | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			risk?: number | null;
			change_type?: number | null;
			approval_status?: number | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			subject?: string | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: {
				custom_text?: FreshserviceJsonValue | null;
				custom_paragraph?: FreshserviceJsonValue | null;
				custom_checkbox?: boolean | null;
				custom_number?: FreshserviceJsonValue | null;
				custom_dropdown?: FreshserviceJsonValue | null;
				custom_date?: FreshserviceJsonValue | null;
				custom_decimal?: FreshserviceJsonValue | null;
			} | null;
			assets?: Array<FreshserviceJsonValue> | null;
			impacted_services?: Array<FreshserviceJsonValue> | null;
			maintenance_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
			blackout_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
		}> | null;
	};
	'changes.moveWorkspace': {
		change?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			description?: string | null;
			description_text?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
			requester_id?: number | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			risk?: number | null;
			change_type?: number | null;
			approval_status?: number | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			subject?: string | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: {
				custom_text?: FreshserviceJsonValue | null;
				custom_paragraph?: FreshserviceJsonValue | null;
				custom_checkbox?: boolean | null;
				custom_number?: FreshserviceJsonValue | null;
				custom_dropdown?: FreshserviceJsonValue | null;
				custom_date?: FreshserviceJsonValue | null;
				custom_decimal?: FreshserviceJsonValue | null;
			} | null;
			assets?: Array<FreshserviceJsonValue> | null;
			impacted_services?: Array<FreshserviceJsonValue> | null;
			maintenance_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
			blackout_window?: {
				id?: number | null;
				name?: string | null;
				description?: string | null;
				window_start_date?: string | null;
				window_end_date?: string | null;
			} | null;
		} | null;
	};
	'changes.update': {
		change?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			description?: string | null;
			description_text?: string | null;
			maintenance_window?: Record<string, FreshserviceJsonValue> | null;
			blackout_window?: Record<string, FreshserviceJsonValue> | null;
			workspace_id?: number | null;
			requester_id?: number | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			risk?: number | null;
			change_type?: number | null;
			approval_status?: number | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			change_window_id?: FreshserviceJsonValue | null;
			subject?: string | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			custom_fields?: {
				requester?: FreshserviceJsonValue | null;
				subject?: FreshserviceJsonValue | null;
				change_type?: FreshserviceJsonValue | null;
				status?: FreshserviceJsonValue | null;
				priority?: FreshserviceJsonValue | null;
				impact?: FreshserviceJsonValue | null;
				risk?: FreshserviceJsonValue | null;
				group?: FreshserviceJsonValue | null;
				agent?: FreshserviceJsonValue | null;
				description?: FreshserviceJsonValue | null;
				planned_start_date?: FreshserviceJsonValue | null;
				planned_end_date?: FreshserviceJsonValue | null;
				department?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
				change_window?: FreshserviceJsonValue | null;
			} | null;
			planning_fields?: {
				custom_fields?: Record<string, FreshserviceJsonValue> | null;
			} | null;
			assets?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'communications.create': {
		communication?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			object_id?: number | null;
			object_type?: string | null;
			sender_id?: number | null;
			type?: string | null;
			notifiers?: Array<{
				id?: number | null;
				type?: number | null;
				address?: string | null;
			}> | null;
			meta_info?: {
				message?: string | null;
				attachments?: Array<FreshserviceJsonValue> | null;
				subject?: string | null;
			} | null;
		} | null;
	};
	'communications.get': {
		communication?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			object_id?: number | null;
			object_type?: string | null;
			sender_id?: number | null;
			type?: string | null;
			notifiers?: Array<{
				id?: number | null;
				type?: number | null;
				address?: string | null;
			}> | null;
			meta_info?: {
				message?: string | null;
				attachments?: Array<{
					attachment_url?: string | null;
					content_type?: string | null;
					created_at?: string | null;
					id?: number | null;
					name?: string | null;
					size?: number | null;
					updated_at?: string | null;
				}> | null;
				subject?: string | null;
			} | null;
		} | null;
	};
	'communications.list': {
		communications?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			object_id?: number | null;
			object_type?: string | null;
			sender_id?: number | null;
			type?: string | null;
			notifiers?: Array<{
				id?: number | null;
				type?: number | null;
				address?: string | null;
			}> | null;
			meta_info?: {
				subject?: string | null;
			} | null;
		}> | null;
		meta?: {
			total_items?: number | null;
			total_pages?: number | null;
			current_page?: number | null;
		} | null;
	};
	'components.create': {
		component?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			component_type?: string | null;
			component_data?: Array<{
				manufacturer?: string | null;
				cpu_speed?: string | null;
				no_of_cores?: string | null;
				model?: string | null;
				socket?: string | null;
				cores_per_socket?: string | null;
				logical_processor?: string | null;
				hyperthread?: string | null;
			}> | null;
		} | null;
	};
	'components.list': {
		components?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			component_type?: string | null;
			component_data?: Array<{
				manufacturer?: string | null;
				cpu_speed?: string | null;
				no_of_cores?: string | null;
				model?: string | null;
				socket?: string | null;
				cores_per_socket?: string | null;
				logical_processor?: string | null;
				hyperthread?: string | null;
			}> | null;
		}> | null;
	};
	'components.update': {
		component?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			component_type?: string | null;
			component_data?: Array<{
				manufacturer?: string | null;
				cpu_speed?: string | null;
				no_of_cores?: string | null;
				model?: string | null;
				socket?: string | null;
				cores_per_socket?: string | null;
				logical_processor?: string | null;
				hyperthread?: string | null;
			}> | null;
		} | null;
	};
	'contracts.list': {
		contracts?: Array<{
			id?: number | null;
			contract_id?: string | null;
			contract_type?: string | null;
			contract_name?: string | null;
			contract_status?: string | null;
		}> | null;
	};
	'conversations.list': {
		conversations?: Array<{
			id?: number | null;
			body?: string | null;
			body_text?: string | null;
			incoming?: boolean | null;
			private?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			user_id?: number | null;
			support_email?: FreshserviceJsonValue | null;
			source?: number | null;
			ticket_id?: number | null;
			to_emails?: Array<FreshserviceJsonValue> | null;
			from_email?: FreshserviceJsonValue | null;
			cc_emails?: Array<FreshserviceJsonValue> | null;
			bcc_emails?: FreshserviceJsonValue | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		}> | null;
	};
	'csatResponse.list': {
		csat_response?: {
			id?: number | null;
			overall_rating?: number | null;
		} | null;
	};
	'departments.create': {
		department?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			head_user_id?: number | null;
			prime_user_id?: number | null;
			domains?: Array<string> | null;
			workspace_id?: number | null;
			custom_fields?: {
				location?: string | null;
			} | null;
		} | null;
	};
	'departments.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': {
		department?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			head_user_id?: number | null;
			prime_user_id?: number | null;
			domains?: Array<string> | null;
			workspace_id?: number | null;
			custom_fields?: {
				location?: string | null;
			} | null;
		} | null;
	};
	'departments.list': {
		departments?: Array<{
			id?: number | null;
			name?: string | null;
			description?: string | null;
			head_user_id?: number | null;
			prime_user_id?: number | null;
			domains?: Array<string> | null;
			custom_fields?: {
				location?: string | null;
			} | null;
			workspace_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'departments.update': {
		department?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			head_user_id?: number | null;
			prime_user_id?: number | null;
			domains?: Array<string> | null;
			workspace_id?: number | null;
			custom_fields?: {
				location?: string | null;
			} | null;
		} | null;
	};
	'groups.create': {
		group?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			business_hours_id?: FreshserviceJsonValue | null;
			escalate_to?: number | null;
			unassigned_for?: string | null;
			restricted?: boolean | null;
			workspace_id?: number | null;
			members?: Array<number> | null;
			observers?: Array<number> | null;
			leaders?: Array<FreshserviceJsonValue> | null;
			members_pending_approval?: Array<FreshserviceJsonValue> | null;
			leaders_pending_approval?: Array<FreshserviceJsonValue> | null;
			observers_pending_approval?: Array<FreshserviceJsonValue> | null;
			auto_ticket_assign?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'groups.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': {
		group?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			escalate_to?: FreshserviceJsonValue | null;
			unassigned_for?: string | null;
			business_hours_id?: FreshserviceJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			auto_ticket_assign?: boolean | null;
			restricted?: boolean | null;
			approval_required?: boolean | null;
			workspace_id?: number | null;
			members?: Array<number> | null;
			observers?: Array<FreshserviceJsonValue> | null;
			leaders?: Array<number> | null;
			members_pending_approval?: Array<number> | null;
			leaders_pending_approval?: Array<FreshserviceJsonValue> | null;
			observers_pending_approval?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'groups.list': {
		groups?: Array<{
			id?: number | null;
			name?: string | null;
			description?: string | null;
			business_hours_id?: FreshserviceJsonValue | null;
			escalate_to?: number | null;
			unassigned_for?: string | null;
			workspace_id?: number | null;
			members?: Array<number> | null;
			observers?: Array<number> | null;
			restricted?: boolean | null;
			approval_required?: boolean | null;
			leaders?: Array<FreshserviceJsonValue> | null;
			members_pending_approval?: Array<FreshserviceJsonValue> | null;
			leaders_pending_approval?: Array<FreshserviceJsonValue> | null;
			observers_pending_approval?: Array<FreshserviceJsonValue> | null;
			auto_ticket_assign?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'groups.update': {
		group?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			business_hours_id?: FreshserviceJsonValue | null;
			escalate_to?: number | null;
			unassigned_for?: string | null;
			workspace_id?: number | null;
			members?: Array<number> | null;
			observers?: Array<FreshserviceJsonValue> | null;
			restricted?: boolean | null;
			leaders?: Array<FreshserviceJsonValue> | null;
			auto_ticket_assign?: boolean | null;
			members_pending_approval?: Array<FreshserviceJsonValue> | null;
			leaders_pending_approval?: Array<FreshserviceJsonValue> | null;
			observers_pending_approval?: Array<FreshserviceJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'locations.create': {
		location?: {
			id?: number | null;
			name?: string | null;
			parent_location_id?: number | null;
			primary_contact_id?: FreshserviceJsonValue | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				zipcode?: string | null;
			} | null;
			workspace_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'locations.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'locations.get': {
		locations?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'locations.list': {
		locations?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'locations.update': {
		location?: {
			id?: number | null;
			name?: string | null;
			parent_location_id?: number | null;
			primary_contact_id?: FreshserviceJsonValue | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				zipcode?: string | null;
			} | null;
			workspace_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'notes.create': {
		note?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: FreshserviceJsonValue | null;
		} | null;
	};
	'notes.createForChanges': {
		note?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: FreshserviceJsonValue | null;
			private?: boolean | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'notes.createForReleases': {
		note?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: FreshserviceJsonValue | null;
		} | null;
	};
	'notes.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteForChanges': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteForReleases': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'notes.list': {
		notes?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: Array<string> | null;
		}> | null;
	};
	'notes.listForChanges': {
		notes?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: Array<string> | null;
			private?: boolean | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		}> | null;
	};
	'notes.listForReleases': {
		notes?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: Array<string> | null;
		}> | null;
	};
	'notes.update': {
		note?: {
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			body?: string | null;
			body_text?: string | null;
			user_id?: number | null;
			notify_emails?: FreshserviceJsonValue | null;
			private?: boolean | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'problems.create': {
		problem?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			description?: string | null;
			description_text?: string | null;
			due_by?: string | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			known_error?: boolean | null;
			department_id?: FreshserviceJsonValue | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			associated_change?: number | null;
			assets?: Array<{
				name?: string | null;
				description?: FreshserviceJsonValue | null;
				ci_type_id?: number | null;
				impact?: number | null;
				created?: string | null;
				updated?: string | null;
				user_id?: FreshserviceJsonValue | null;
				department_id?: FreshserviceJsonValue | null;
				assigned_on?: FreshserviceJsonValue | null;
				agent_id?: FreshserviceJsonValue | null;
				author_id?: number | null;
				author_type?: string | null;
				deleted?: boolean | null;
				display_id?: number | null;
				salvage?: FreshserviceJsonValue | null;
			}> | null;
			custom_fields?: {
				sample_text_field?: string | null;
			} | null;
			analysis_fields?: {
				problem_cause?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_symptom?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_impact?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'problems.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'problems.get': {
		problem?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			description?: string | null;
			description_text?: string | null;
			due_by?: string | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			known_error?: boolean | null;
			department_id?: FreshserviceJsonValue | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			assets?: Array<FreshserviceJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
		} | null;
	};
	'problems.list': {
		problems?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			description?: string | null;
			description_text?: string | null;
			due_by?: string | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			known_error?: boolean | null;
			department_id?: FreshserviceJsonValue | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			assets?: Array<FreshserviceJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
		}> | null;
	};
	'problems.moveWorkspace': {
		problem?: {
			id?: number | null;
			agent_id?: number | null;
			requester_id?: number | null;
			description?: string | null;
			description_text?: string | null;
			due_by?: string | null;
			subject?: string | null;
			group_id?: number | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			known_error?: boolean | null;
			department_id?: FreshserviceJsonValue | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			assets?: Array<FreshserviceJsonValue> | null;
			associated_change?: number | null;
			custom_fields?: {
				sample_text_field?: string | null;
			} | null;
			analysis_fields?: {
				problem_cause?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_symptom?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_impact?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'problems.update': {
		problem?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			description?: string | null;
			description_text?: string | null;
			due_by?: string | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			impact?: number | null;
			status?: number | null;
			known_error?: boolean | null;
			department_id?: FreshserviceJsonValue | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			assets?: Array<FreshserviceJsonValue> | null;
			associated_change?: number | null;
			custom_fields?: {
				sample_text_field?: string | null;
				requester?: FreshserviceJsonValue | null;
				subject?: FreshserviceJsonValue | null;
				description?: FreshserviceJsonValue | null;
				status?: FreshserviceJsonValue | null;
				priority?: FreshserviceJsonValue | null;
				impact?: FreshserviceJsonValue | null;
				due_by?: FreshserviceJsonValue | null;
				group?: FreshserviceJsonValue | null;
				agent?: FreshserviceJsonValue | null;
				department?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
			} | null;
			analysis_fields?: {
				problem_cause?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_symptom?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
				problem_impact?: {
					description?: string | null;
					description_text?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'releases.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'releases.get': {
		release?: {
			id?: number | null;
			agent_id?: number | null;
			group_id?: number | null;
			priority?: number | null;
			status?: number | null;
			release_type?: number | null;
			subject?: string | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			work_start_date?: string | null;
			work_end_date?: string | null;
			department_id?: number | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			assets?: Array<FreshserviceJsonValue> | null;
			associated_assets?: Array<number> | null;
			associated_changes?: Array<number> | null;
			custom_fields?: {
				additionalProp1?: string | null;
				additionalProp2?: string | null;
				additionalProp3?: string | null;
			} | null;
			planning_fields?: {
				build_plan?: {
					description?: string | null;
				} | null;
				test_plan?: {
					description?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'releases.list':
		| {
				releases?: Array<{
					category?: string | null;
					approval_status?: FreshserviceJsonValue | null;
					created_at?: string | null;
					deleted?: boolean | null;
					department_id?: FreshserviceJsonValue | null;
					display_id?: number | null;
					email_config_id?: FreshserviceJsonValue | null;
					group_id?: FreshserviceJsonValue | null;
					id?: number | null;
					item_category?: string | null;
					notes?: Array<FreshserviceJsonValue> | null;
					owner_id?: FreshserviceJsonValue | null;
					planned_end_date?: string | null;
					planned_start_date?: string | null;
					assets?: Array<FreshserviceJsonValue> | null;
					priority?: number | null;
					release_type?: number | null;
					requester_id?: number | null;
					status?: number | null;
					sub_category?: string | null;
					subject?: string | null;
					updated_at?: string | null;
					work_end_date?: string | null;
					work_start_date?: string | null;
					status_name?: string | null;
					priority_name?: string | null;
					requester_name?: string | null;
					owner_name?: FreshserviceJsonValue | null;
					group_name?: FreshserviceJsonValue | null;
					rel_type_name?: string | null;
					associated_assets?: Array<FreshserviceJsonValue> | null;
					custom_field_values?: {
						release_range_1?: string | null;
					} | null;
					attachments?: Array<FreshserviceJsonValue> | null;
				}> | null;
		  }
		| Array<{
				category?: string | null;
				approval_status?: FreshserviceJsonValue | null;
				created_at?: string | null;
				deleted?: boolean | null;
				department_id?: FreshserviceJsonValue | null;
				display_id?: number | null;
				email_config_id?: FreshserviceJsonValue | null;
				group_id?: FreshserviceJsonValue | null;
				id?: number | null;
				item_category?: string | null;
				notes?: Array<FreshserviceJsonValue> | null;
				owner_id?: FreshserviceJsonValue | null;
				planned_end_date?: string | null;
				planned_start_date?: string | null;
				assets?: Array<FreshserviceJsonValue> | null;
				priority?: number | null;
				release_type?: number | null;
				requester_id?: number | null;
				status?: number | null;
				sub_category?: string | null;
				subject?: string | null;
				updated_at?: string | null;
				work_end_date?: string | null;
				work_start_date?: string | null;
				status_name?: string | null;
				priority_name?: string | null;
				requester_name?: string | null;
				owner_name?: FreshserviceJsonValue | null;
				group_name?: FreshserviceJsonValue | null;
				rel_type_name?: string | null;
				associated_assets?: Array<FreshserviceJsonValue> | null;
				custom_field_values?: {
					release_range_1?: string | null;
				} | null;
				attachments?: Array<FreshserviceJsonValue> | null;
		  }>;
	'releases.moveWorkspace': {
		release?: {
			id?: number | null;
			agent_id?: number | null;
			group_id?: number | null;
			priority?: number | null;
			status?: number | null;
			release_type?: number | null;
			subject?: string | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			work_start_date?: string | null;
			work_end_date?: string | null;
			department_id?: number | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			associated_assets?: Array<number> | null;
			associated_changes?: Array<number> | null;
			custom_fields?: {
				additionalProp1?: string | null;
				additionalProp2?: string | null;
				additionalProp3?: string | null;
			} | null;
			planning_fields?: {
				build_plan?: {
					description?: string | null;
				} | null;
				test_plan?: {
					description?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'releases.update': {
		release?: {
			id?: number | null;
			agent_id?: number | null;
			group_id?: number | null;
			priority?: number | null;
			status?: number | null;
			release_type?: number | null;
			subject?: string | null;
			planned_start_date?: string | null;
			planned_end_date?: string | null;
			work_start_date?: string | null;
			work_end_date?: string | null;
			department_id?: number | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			associated_assets?: Array<number> | null;
			associated_changes?: Array<number> | null;
			custom_fields?: {
				additionalProp1?: string | null;
				additionalProp2?: string | null;
				additionalProp3?: string | null;
				subject?: FreshserviceJsonValue | null;
				description?: FreshserviceJsonValue | null;
				planned_start_date?: FreshserviceJsonValue | null;
				planned_end_date?: FreshserviceJsonValue | null;
				status?: FreshserviceJsonValue | null;
				priority?: FreshserviceJsonValue | null;
				release_type?: FreshserviceJsonValue | null;
				group?: FreshserviceJsonValue | null;
				agent?: FreshserviceJsonValue | null;
				department?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
			} | null;
			planning_fields?: {
				build_plan?: {
					description?: string | null;
				} | null;
				test_plan?: {
					description?: string | null;
				} | null;
			} | null;
			description?: string | null;
			description_text?: string | null;
			associated_change_ids?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'requesters.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'requesters.forget': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'requesters.get': {
		requester?: {
			id?: number | null;
			is_agent?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			job_title?: string | null;
			primary_email?: string | null;
			secondary_emails?: Array<string> | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			custom_fields?: {
				quidditch_role?: string | null;
				hogsmeade_permission?: boolean | null;
			} | null;
			active?: boolean | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'requesters.list': {
		requesters?: Array<{
			id?: number | null;
			is_agent?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			job_title?: string | null;
			primary_email?: string | null;
			secondary_emails?: Array<string> | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			custom_fields?: {
				quidditch_role?: string | null;
				hogsmeade_permission?: boolean | null;
			} | null;
			active?: boolean | null;
			has_logged_in?: boolean | null;
		}> | null;
	};
	'requesters.update': {
		requester?: {
			id?: number | null;
			is_agent?: boolean | null;
			first_name?: string | null;
			last_name?: string | null;
			job_title?: string | null;
			primary_email?: string | null;
			secondary_emails?: Array<string> | null;
			work_phone_number?: string | null;
			mobile_phone_number?: string | null;
			department_ids?: Array<number> | null;
			can_see_all_tickets_from_associated_departments?: boolean | null;
			reporting_manager_id?: number | null;
			address?: string | null;
			time_zone?: string | null;
			time_format?: string | null;
			language?: string | null;
			location_id?: number | null;
			background_information?: string | null;
			custom_fields?: {
				quidditch_role?: FreshserviceJsonValue | null;
				hogsmeade_permission?: boolean | null;
			} | null;
			active?: boolean | null;
			has_logged_in?: boolean | null;
		} | null;
	};
	'requests.list': {
		requests?: Array<{
			id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			request_type?: string | null;
			request_id?: string | null;
			request_details?: string | null;
			request_status?: string | null;
		}> | null;
	};
	'tasks.create': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			deleted?: boolean | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.createForChanges': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.createForProblems': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.createForReleases': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteForChanges': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteForProblems': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteForReleases': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.list': {
		tasks?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		}> | null;
	};
	'tasks.listForChanges': {
		tasks?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		}> | null;
	};
	'tasks.listForProblems': {
		tasks?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		}> | null;
	};
	'tasks.listForReleases': {
		tasks?: Array<{
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		}> | null;
	};
	'tasks.update': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: string | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.updateForChanges': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: string | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tasks.updateForProblems': {
		task?: {
			id?: number | null;
			agent_id?: FreshserviceJsonValue | null;
			status?: number | null;
			due_date?: string | null;
			notify_before?: number | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			closed_at?: string | null;
			group_id?: FreshserviceJsonValue | null;
			workspace_id?: number | null;
		} | null;
	};
	'tickets.create': {
		ticket?: {
			cc_emails?: Array<string> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<string> | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			requester_id?: number | null;
			requested_for_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			id?: number | null;
			type?: string | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			is_escalated?: boolean | null;
			description?: string | null;
			description_text?: string | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			custom_fields?: {
				custom_text?: string | null;
				auto_checkbox?: FreshserviceJsonValue | null;
				new_number?: FreshserviceJsonValue | null;
				time_info?: FreshserviceJsonValue | null;
				number_test?: FreshserviceJsonValue | null;
				deve?: FreshserviceJsonValue | null;
				locaite?: FreshserviceJsonValue | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			tags?: Array<FreshserviceJsonValue> | null;
			attachments?: Array<{
				id?: number | null;
				content_type?: string | null;
				size?: number | null;
				name?: string | null;
				attachment_url?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workspace_id?: number | null;
			resolution_notes?: string | null;
			resolution_notes_html?: string | null;
			assets?: Array<{
				name?: string | null;
				description?: FreshserviceJsonValue | null;
				ci_type_id?: number | null;
				impact?: number | null;
				created?: string | null;
				updated?: string | null;
				user_id?: FreshserviceJsonValue | null;
				department_id?: FreshserviceJsonValue | null;
				assigned_on?: FreshserviceJsonValue | null;
				agent_id?: FreshserviceJsonValue | null;
				author_id?: number | null;
				author_type?: string | null;
				deleted?: boolean | null;
				display_id?: number | null;
				salvage?: FreshserviceJsonValue | null;
			}> | null;
			problem?: {
				subject?: string | null;
				priority?: number | null;
				status?: number | null;
				impact?: number | null;
				due_by?: string | null;
				display_id?: number | null;
				requester_id?: number | null;
				owner_id?: number | null;
				group_id?: FreshserviceJsonValue | null;
				change_id?: FreshserviceJsonValue | null;
				deleted?: boolean | null;
				known_error?: boolean | null;
				created_at?: string | null;
				updated_at?: string | null;
				department_id?: FreshserviceJsonValue | null;
				email_config_id?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
				sub_category?: FreshserviceJsonValue | null;
				item_category?: FreshserviceJsonValue | null;
			} | null;
			change_initiating_ticket?: {
				display_id?: number | null;
				requester_id?: number | null;
				owner_id?: number | null;
				group_id?: FreshserviceJsonValue | null;
				release_id?: FreshserviceJsonValue | null;
				priority?: number | null;
				impact?: number | null;
				status?: number | null;
				risk?: number | null;
				change_type?: number | null;
				approval_status?: number | null;
				deleted?: boolean | null;
				subject?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				cc_email?: Record<string, FreshserviceJsonValue> | null;
				planned_start_date?: string | null;
				planned_end_date?: string | null;
				department_id?: FreshserviceJsonValue | null;
				email_config_id?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
				sub_category?: FreshserviceJsonValue | null;
				item_category?: FreshserviceJsonValue | null;
			} | null;
			change_initiated_by_ticket?: {
				display_id?: number | null;
				requester_id?: number | null;
				owner_id?: number | null;
				group_id?: FreshserviceJsonValue | null;
				release_id?: FreshserviceJsonValue | null;
				priority?: number | null;
				impact?: number | null;
				status?: number | null;
				risk?: number | null;
				change_type?: number | null;
				approval_status?: number | null;
				deleted?: boolean | null;
				subject?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				cc_email?: Record<string, FreshserviceJsonValue> | null;
				planned_start_date?: string | null;
				planned_end_date?: string | null;
				department_id?: number | null;
				email_config_id?: FreshserviceJsonValue | null;
				category?: FreshserviceJsonValue | null;
				sub_category?: FreshserviceJsonValue | null;
				item_category?: FreshserviceJsonValue | null;
			} | null;
		} | null;
	};
	'tickets.createChildTicket': {
		ticket?: {
			cc_emails?: Array<string> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<string> | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			requester_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			id?: number | null;
			type?: string | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			is_escalated?: boolean | null;
			description?: string | null;
			description_text?: string | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			custom_fields?: {
				auto_checkbox?: FreshserviceJsonValue | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			tags?: Array<FreshserviceJsonValue> | null;
			attachments?: Array<FreshserviceJsonValue> | null;
			workspace_id?: number | null;
		} | null;
	};
	'tickets.createRequestedItems': {
		requested_item?: {
			id?: number | null;
			from_date?: FreshserviceJsonValue | null;
			to_date?: FreshserviceJsonValue | null;
			item_id?: number | null;
			location?: FreshserviceJsonValue | null;
			quantity?: number | null;
			service_request_id?: number | null;
			remarks?: FreshserviceJsonValue | null;
			is_parent?: boolean | null;
			fulfilled_quantity?: number | null;
			stage?: {
				id?: number | null;
				name?: string | null;
			} | null;
			cost?: FreshserviceJsonValue | null;
			ticket_id?: number | null;
			document_fulfilled?: boolean | null;
			custom_fields?: {
				access_type?: FreshserviceJsonValue | null;
			} | null;
			item?: {
				id?: number | null;
				name?: string | null;
				display_id?: number | null;
				deleted?: boolean | null;
				item_type?: {
					id?: number | null;
					name?: string | null;
				} | null;
				workspace_id?: number | null;
				cost_visibility?: FreshserviceJsonValue | null;
				quantity_visibility?: FreshserviceJsonValue | null;
				icon_detail?: {
					name?: string | null;
					type?: string | null;
					url?: string | null;
				} | null;
				attachment_mandatory?: boolean | null;
				ci_type?: Record<string, FreshserviceJsonValue> | null;
				product?: Record<string, FreshserviceJsonValue> | null;
				short_description?: string | null;
				description?: string | null;
			} | null;
		} | null;
	};
	'tickets.delete': {
		/** Freshservice accepted the call; it answered with no body. */
		success: true;
	};
	'tickets.demote': {
		ticket?: {
			planned_start_date?: FreshserviceJsonValue | null;
			planned_end_date?: FreshserviceJsonValue | null;
			planned_effort?: FreshserviceJsonValue | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			due_by?: string | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<FreshserviceJsonValue> | null;
			cc_emails?: Array<FreshserviceJsonValue> | null;
			is_escalated?: boolean | null;
			fr_due_by?: string | null;
			id?: number | null;
			priority?: number | null;
			status?: number | null;
			source?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			requested_for_id?: number | null;
			to_emails?: FreshserviceJsonValue | null;
			type?: string | null;
			description?: string | null;
			description_text?: string | null;
			custom_fields?: {
				major_incident_type?: FreshserviceJsonValue | null;
				business_impact?: FreshserviceJsonValue | null;
				impacted_locations?: FreshserviceJsonValue | null;
				no_of_customers_impacted?: FreshserviceJsonValue | null;
			} | null;
			tags?: Array<FreshserviceJsonValue> | null;
			tasks_dependency_type?: number | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'tickets.get': {
		ticket?: {
			cc_emails?: Array<FreshserviceJsonValue> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<FreshserviceJsonValue> | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			requester_id?: number | null;
			requested_for_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			sla_policy_id?: number | null;
			department_id?: FreshserviceJsonValue | null;
			id?: number | null;
			type?: string | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			is_escalated?: boolean | null;
			description?: string | null;
			description_text?: string | null;
			custom_fields?: {
				custom_text?: FreshserviceJsonValue | null;
				auto_checkbox?: boolean | null;
			} | null;
			created_at?: string | null;
			updated_at?: string | null;
			urgency?: number | null;
			impact?: number | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			deleted?: boolean | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			attachments?: Array<{
				content_type?: string | null;
				size?: number | null;
				name?: string | null;
				attachment_url?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workspace_id?: number | null;
			created_within_business_hours?: boolean | null;
			approval_status?: number | null;
			approval_status_name?: string | null;
		} | null;
	};
	'tickets.list': {
		tickets?: Array<{
			cc_emails?: Array<FreshserviceJsonValue> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<FreshserviceJsonValue> | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			requester_id?: number | null;
			requested_for_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			id?: number | null;
			type?: string | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			is_escalated?: boolean | null;
			description?: string | null;
			description_text?: string | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			custom_fields?: {
				custom_text?: FreshserviceJsonValue | null;
				auto_checkbox?: boolean | null;
			} | null;
			workspace_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			deleted?: boolean | null;
		}> | null;
	};
	'tickets.listActivities': {
		activities?: Array<{
			actor?: {
				id?: number | null;
				name?: string | null;
			} | null;
			content?: string | null;
			sub_contents?: Array<FreshserviceJsonValue> | null;
			created_at?: string | null;
		}> | null;
		next_page_url?: string | null;
	};
	'tickets.listRequestedItems': {
		requested_items?: Array<Record<string, FreshserviceJsonValue>> | null;
	};
	'tickets.moveWorkspace': {
		ticket?: {
			cc_emails?: Array<string> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<string> | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			fr_escalated?: boolean | null;
			group_id?: number | null;
			responder_id?: number | null;
			priority?: number | null;
			requester_id?: number | null;
			requested_for_id?: number | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			description?: string | null;
			description_text?: string | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			custom_fields?: {
				custom_text?: string | null;
				auto_checkbox?: FreshserviceJsonValue | null;
			} | null;
			id?: number | null;
			type?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			is_escalated?: boolean | null;
			tags?: Array<string> | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			attachments?: Array<FreshserviceJsonValue> | null;
			workspace_id?: number | null;
		} | null;
	};
	'tickets.promote': {
		ticket?: {
			planned_start_date?: FreshserviceJsonValue | null;
			planned_end_date?: FreshserviceJsonValue | null;
			planned_effort?: FreshserviceJsonValue | null;
			subject?: string | null;
			group_id?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			requester_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			due_by?: string | null;
			fr_escalated?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<FreshserviceJsonValue> | null;
			cc_emails?: Array<FreshserviceJsonValue> | null;
			is_escalated?: boolean | null;
			fr_due_by?: string | null;
			id?: number | null;
			priority?: number | null;
			status?: number | null;
			source?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			workspace_id?: number | null;
			requested_for_id?: number | null;
			to_emails?: FreshserviceJsonValue | null;
			type?: string | null;
			description?: string | null;
			description_text?: string | null;
			custom_fields?: {
				major_incident_type?: FreshserviceJsonValue | null;
				business_impact?: FreshserviceJsonValue | null;
				impacted_locations?: FreshserviceJsonValue | null;
				no_of_customers_impacted?: FreshserviceJsonValue | null;
			} | null;
			tags?: Array<FreshserviceJsonValue> | null;
			tasks_dependency_type?: number | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			attachments?: Array<FreshserviceJsonValue> | null;
		} | null;
	};
	'tickets.search': {
		tickets?: Array<{
			subject?: string | null;
			group_id?: number | null;
			department_id?: number | null;
			category?: string | null;
			sub_category?: string | null;
			item_category?: string | null;
			requester_id?: number | null;
			responder_id?: number | null;
			due_by?: string | null;
			fr_escalated?: boolean | null;
			deleted?: boolean | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<FreshserviceJsonValue> | null;
			cc_emails?: Array<FreshserviceJsonValue> | null;
			is_escalated?: boolean | null;
			fr_due_by?: string | null;
			priority?: number | null;
			source?: number | null;
			status?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			id?: number | null;
			type?: string | null;
			description?: string | null;
			description_text?: string | null;
			custom_fields?: {
				level_3?: FreshserviceJsonValue | null;
				release_checkbox?: boolean | null;
				custom_dropdown?: string | null;
				level_2?: FreshserviceJsonValue | null;
				custom_date?: string | null;
				custom_date_time?: string | null;
				custom_checkbox?: boolean | null;
				single_line_text?: string | null;
				change_checkbox?: boolean | null;
				custom_paragraph?: string | null;
				tf_with_section?: string | null;
				custom_number?: FreshserviceJsonValue | null;
				last_field?: FreshserviceJsonValue | null;
				sb_dropdown?: string | null;
				sb_section_field?: string | null;
				custom_dependent?: string | null;
			} | null;
			workspace_id?: number | null;
		}> | null;
		total?: number | null;
	};
	'tickets.update': {
		ticket?: {
			cc_emails?: Array<string> | null;
			fwd_emails?: Array<FreshserviceJsonValue> | null;
			reply_cc_emails?: Array<string> | null;
			spam?: boolean | null;
			email_config_id?: FreshserviceJsonValue | null;
			fr_escalated?: boolean | null;
			group_id?: FreshserviceJsonValue | null;
			priority?: number | null;
			requester_id?: number | null;
			requested_for_id?: number | null;
			responder_id?: FreshserviceJsonValue | null;
			source?: number | null;
			status?: number | null;
			subject?: string | null;
			description?: string | null;
			description_text?: string | null;
			category?: FreshserviceJsonValue | null;
			sub_category?: FreshserviceJsonValue | null;
			item_category?: FreshserviceJsonValue | null;
			resolution_notes?: FreshserviceJsonValue | null;
			resolution_notes_html?: FreshserviceJsonValue | null;
			custom_fields?: {
				custom_text?: string | null;
				auto_checkbox?: FreshserviceJsonValue | null;
				new_number?: FreshserviceJsonValue | null;
				time_info?: FreshserviceJsonValue | null;
				number_test?: FreshserviceJsonValue | null;
			} | null;
			id?: number | null;
			type?: string | null;
			to_emails?: FreshserviceJsonValue | null;
			department_id?: FreshserviceJsonValue | null;
			is_escalated?: boolean | null;
			tags?: Array<string> | null;
			due_by?: string | null;
			fr_due_by?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<{
				id?: number | null;
				content_type?: string | null;
				size?: number | null;
				name?: string | null;
				attachment_url?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			}> | null;
			workspace_id?: number | null;
			assets?: Array<{
				name?: string | null;
				description?: FreshserviceJsonValue | null;
				ci_type_id?: number | null;
				impact?: number | null;
				created?: string | null;
				updated?: string | null;
				user_id?: number | null;
				department_id?: FreshserviceJsonValue | null;
				assigned_on?: FreshserviceJsonValue | null;
				agent_id?: FreshserviceJsonValue | null;
				author_id?: number | null;
				author_type?: string | null;
				deleted?: boolean | null;
				display_id?: number | null;
				salvage?: FreshserviceJsonValue | null;
			}> | null;
		} | null;
	};
	'tickets.updateRequestedItems': {
		requested_item?: {
			id?: number | null;
			item_id?: number | null;
			from_date?: string | null;
			to_date?: string | null;
			quantity?: number | null;
			service_request_id?: number | null;
			stage?: {
				id?: number | null;
				name?: string | null;
			} | null;
			fulfilled?: boolean | null;
			cost?: FreshserviceJsonValue | null;
			custom_fields?: {
				additional_property_1?: string | null;
				additional_property_2?: string | null;
				attachment_test?: Array<{
					attachable_type?: string | null;
					canonical_path?: string | null;
					content_type?: string | null;
					created_at?: string | null;
					has_access?: boolean | null;
					id?: number | null;
					name?: string | null;
					parent_id?: number | null;
					size?: number | null;
					updated_at?: string | null;
				}> | null;
			} | null;
			item?: {
				name?: string | null;
				display_id?: number | null;
				deleted?: boolean | null;
				item_type?: {
					id?: number | null;
					name?: string | null;
				} | null;
				ci_type_id?: FreshserviceJsonValue | null;
				cost_visibility?: boolean | null;
				quantity_visibility?: boolean | null;
				application_id?: FreshserviceJsonValue | null;
				short_description?: string | null;
				description?: string | null;
				id?: number | null;
			} | null;
			remarks?: FreshserviceJsonValue | null;
			is_parent?: boolean | null;
			fulfilled_quantity?: number | null;
			ticket_id?: number | null;
			document_fulfilled?: boolean | null;
			location?: FreshserviceJsonValue | null;
		} | null;
	};
};
