import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
// Productive stores days and moments apart. Days that do not exist are refused here.
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/, 'Use YYYY-MM-DD')
	.refine(
		(v) => new Date(v + 'T00:00:00Z').toJSON()?.slice(0, 10) === v,
		'Not a date on the calendar',
	);
const stamp = z
	.string()
	.refine(
		(v) =>
			/^\d{4}-\d\d-\d\d/.test(v) &&
			new Date(v.slice(0, 10) + 'T00:00:00Z').toJSON()?.slice(0, 10) ===
				v.slice(0, 10) &&
			!Number.isNaN(Date.parse(v)),
		'Not a date and time',
	);
// The organization defines these fields, and their values can be text, numbers or lists of IDs.
const customFields = z
	.record(z.string().regex(/^\d+$/, 'Use the ID of the field'), z.json())
	.describe(
		'IDs from customFields.list, with their values. The option ID for a choice.',
	);
// A filter holds a value, a list, an operator with a value, or numbered conditions under $op.
const scalar = z.union([z.string(), z.number(), z.boolean()]);
const name = z.string().regex(/^[\w.$-]+$/);
const plain = z.union([scalar, z.array(scalar).min(1)]);
const compared = z.union([plain, z.record(name, plain)]);
const filter = z.record(name, z.union([compared, z.record(name, compared)]));
const meta = z
	.looseObject({
		current_page: z.number().nullish(),
		total_pages: z.number().nullish(),
		total_count: z.number().nullish(),
		page_size: z.number().nullish(),
	})
	.nullish();
const links = z.looseObject({ next: z.string().nullish() }).nullish();
// Linked and included records can be of any kind.
const relationships = z.record(z.string(), z.json()).nullish();
const included = z
	.array(z.looseObject({ id: identifier, type: z.string() }))
	.nullish();
// The columns of a report depend on how it is grouped.
const reportRow = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z.record(z.string(), z.json()).nullish(),
	relationships,
});
// A named type for each record keeps the published types small.
const projectRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			custom_fields: z.json().nullish(),
			description: z.string().nullable().nullish(),
			duplication_status: z.string().nullable().nullish(),
			export_error: z
				.looseObject({
					detail: z.string().nullish(),
					title: z.string().nullish(),
					affected_elements: z
						.array(
							z.union([
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									reason: z.string().nullish(),
								}),
							]),
						)
						.nullish(),
					code: z.string().nullish(),
					help_url: z.string().nullish(),
					request_id: replyId.nullish(),
				})
				.nullable()
				.nullish(),
			export_id: replyId.nullable().nullish(),
			export_status: z.string().nullish(),
			export_url: z.string().nullable().nullish(),
			exported: z.boolean().nullish(),
			exported_at: z.string().nullable().nullish(),
			external_deal_id: replyId.nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			number: z.string().nullable().nullish(),
			page_custom_fields_ids: z.array(replyId.nullable()).nullish(),
			page_custom_fields_positions: z
				.record(z.string(), z.json())
				.nullable()
				.nullish(),
			preferences: z.json().nullish(),
			project_color_id: replyId.nullable().nullish(),
			project_number: z.string().nullable().nullish(),
			project_type_id: replyId.nullable().nullish(),
			sample_data: z.boolean().nullable().nullish(),
			tag_colors: z.record(z.string(), z.json()).nullish(),
			task_custom_fields_ids: z.array(replyId.nullable()).nullish(),
			task_custom_fields_positions: z
				.record(z.string(), z.json())
				.nullable()
				.nullish(),
			template: z.boolean().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ProjectRecord extends z.output<typeof projectRecordShape> {}
const projectRecord: z.ZodType<ProjectRecord> = projectRecordShape;
const taskRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			billable_time: z.union([z.number(), z.string()]).nullable().nullish(),
			blocking_dependency_count: z.union([z.number(), z.string()]).nullish(),
			booked_time: z.union([z.number(), z.string()]).nullish(),
			bookings_count: z.union([z.number(), z.string()]).nullish(),
			closed: z.boolean().nullish(),
			closed_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			creation_method_id: replyId.nullable().nullish(),
			custom_fields: z.json().nullish(),
			deleted_at: z.string().nullable().nullish(),
			description: z.string().nullable().nullish(),
			due_date: z.string().nullable().nullish(),
			due_time: z.string().nullable().nullish(),
			future_booked_time: z.union([z.number(), z.string()]).nullish(),
			initial_estimate: z.union([z.number(), z.string()]).nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			level: z.union([z.number(), z.string()]).nullish(),
			linked_dependency_count: z.union([z.number(), z.string()]).nullish(),
			number: z.string().nullable().nullish(),
			open_subtask_count: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			open_todo_count: z.union([z.number(), z.string()]).nullable().nullish(),
			placement: z.union([z.number(), z.string()]).nullable().nullish(),
			private: z.boolean().nullish(),
			remaining_time: z.union([z.number(), z.string()]).nullable().nullish(),
			repeat_on_date: z.string().nullable().nullish(),
			repeat_on_interval: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			repeat_on_monthday: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			repeat_on_weekday: z
				.array(z.union([z.number(), z.string()]).nullable())
				.nullish(),
			repeat_origin_id: replyId.nullable().nullish(),
			repeat_schedule_id: replyId.nullable().nullish(),
			start_date: z.string().nullable().nullish(),
			subtask_count: z.union([z.number(), z.string()]).nullable().nullish(),
			subtask_placement: z.union([z.number(), z.string()]).nullable().nullish(),
			tag_list: z.array(z.string().nullable()).nullish(),
			task_dependency_count: z.union([z.number(), z.string()]).nullish(),
			task_number: z.string().nullable().nullish(),
			title: z.string().nullish(),
			todo_assignee_ids: z.array(replyId.nullable()).nullish(),
			todo_count: z.union([z.number(), z.string()]).nullable().nullish(),
			type_id: replyId.nullable().nullish(),
			updated_at: z.string().nullish(),
			waiting_on_dependency_count: z.union([z.number(), z.string()]).nullish(),
			worked_time: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TaskRecord extends z.output<typeof taskRecordShape> {}
const taskRecord: z.ZodType<TaskRecord> = taskRecordShape;
const taskListRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			placement: z.union([z.number(), z.string()]).nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TaskListRecord extends z.output<typeof taskListRecordShape> {}
const taskListRecord: z.ZodType<TaskListRecord> = taskListRecordShape;
const folderRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			hidden: z.boolean().nullish(),
			name: z.string().nullable().nullish(),
			placement: z.union([z.number(), z.string()]).nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface FolderRecord extends z.output<typeof folderRecordShape> {}
const folderRecord: z.ZodType<FolderRecord> = folderRecordShape;
const taskDependencyRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z.looseObject({ type_id: replyId.nullish() }).nullish(),
	relationships,
});
export interface TaskDependencyRecord
	extends z.output<typeof taskDependencyRecordShape> {}
const taskDependencyRecord: z.ZodType<TaskDependencyRecord> =
	taskDependencyRecordShape;
const todoRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			closed: z.boolean().nullish(),
			closed_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			description: z.string().nullable().nullish(),
			due_date: z.string().nullable().nullish(),
			due_time: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			todoable_type: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TodoRecord extends z.output<typeof todoRecordShape> {}
const todoRecord: z.ZodType<TodoRecord> = todoRecordShape;
const projectMilestoneRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			color_id: replyId.nullish(),
			created_at: z.string().nullish(),
			date: z.string().nullish(),
			icon_id: replyId.nullish(),
			note: z.string().nullable().nullish(),
			title: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ProjectMilestoneRecord
	extends z.output<typeof projectMilestoneRecordShape> {}
const projectMilestoneRecord: z.ZodType<ProjectMilestoneRecord> =
	projectMilestoneRecordShape;
const workflowRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface WorkflowRecord extends z.output<typeof workflowRecordShape> {}
const workflowRecord: z.ZodType<WorkflowRecord> = workflowRecordShape;
const workflowStatusRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			category_id: replyId.nullable().nullish(),
			color_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface WorkflowStatusRecord
	extends z.output<typeof workflowStatusRecordShape> {}
const workflowStatusRecord: z.ZodType<WorkflowStatusRecord> =
	workflowStatusRecordShape;
const commentRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			creation_method: z.string().nullable().nullish(),
			body: z.string().nullable().nullish(),
			commentable_type: z.string().nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			draft: z.boolean().nullable().nullish(),
			edited_at: z.string().nullable().nullish(),
			hidden: z.boolean().nullable().nullish(),
			pinned_at: z.string().nullable().nullish(),
			reactions: z.record(z.string(), z.json()).nullish(),
			updated_at: z.string().nullable().nullish(),
			version_number: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface CommentRecord extends z.output<typeof commentRecordShape> {}
const commentRecord: z.ZodType<CommentRecord> = commentRecordShape;
const discussionRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			anchor: z
				.looseObject({
					end: z.union([z.number(), z.string()]).nullish(),
					exact: z.string().nullish(),
					prefix: z.string().nullish(),
					start: z.union([z.number(), z.string()]).nullish(),
					suffix: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			excerpt: z.string().nullable().nullish(),
			resolved_at: z.string().nullable().nullish(),
			subscriber_ids: z.array(replyId.nullable()).nullish(),
		})
		.nullish(),
	relationships,
});
export interface DiscussionRecord
	extends z.output<typeof discussionRecordShape> {}
const discussionRecord: z.ZodType<DiscussionRecord> = discussionRecordShape;
const pageRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			body: z.string().nullable().nullish(),
			cover_image_meta: z.string().nullable().nullish(),
			cover_image_url: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z.json().nullish(),
			edited_at: z.string().nullable().nullish(),
			icon_id: replyId.nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			parent_page_id: replyId.nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			preferences: z.json().nullish(),
			public: z.boolean().nullable().nullish(),
			public_access: z.boolean().nullable().nullish(),
			public_uuid: z.string().nullable().nullish(),
			root_page_id: replyId.nullable().nullish(),
			title: z.string().nullable().nullish(),
			updated_at: z.string().nullish(),
			version_number: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PageRecord extends z.output<typeof pageRecordShape> {}
const pageRecord: z.ZodType<PageRecord> = pageRecordShape;
const attachmentRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			attachable_type: z.string().nullable().nullish(),
			attachment_type: z.string().nullable().nullish(),
			aws_policy: z.record(z.string(), z.string()).nullish(),
			content_type: z.string().nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			message_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
			resized: z.boolean().nullable().nullish(),
			size: z.union([z.number(), z.string()]).nullable().nullish(),
			temp_url: z.string().nullable().nullish(),
			thumb: z.string().nullable().nullish(),
			url: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface AttachmentRecord
	extends z.output<typeof attachmentRecordShape> {}
const attachmentRecord: z.ZodType<AttachmentRecord> = attachmentRecordShape;
const activityRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			booking_id: replyId.nullable().nullish(),
			changeset: z.array(z.record(z.string(), z.json())).nullish(),
			company_id: replyId.nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			deal_id: replyId.nullable().nullish(),
			deal_is_budget: z.boolean().nullable().nullish(),
			discussion_id: replyId.nullable().nullish(),
			engagement_id: replyId.nullable().nullish(),
			event: z.string().nullish(),
			external_author_name: z.string().nullable().nullish(),
			invoice_id: replyId.nullable().nullish(),
			item_deleted_at: z.string().nullable().nullish(),
			item_id: replyId.nullish(),
			item_name: z.string().nullable().nullish(),
			item_type: z.string().nullish(),
			made_by_automation: z.boolean().nullish(),
			page_id: replyId.nullable().nullish(),
			parent_deleted_at: z.string().nullable().nullish(),
			parent_id: replyId.nullable().nullish(),
			parent_name: z.string().nullable().nullish(),
			parent_type: z.string().nullable().nullish(),
			person_id: replyId.nullable().nullish(),
			purchase_order_id: replyId.nullable().nullish(),
			root_deleted_at: z.string().nullable().nullish(),
			root_id: replyId.nullable().nullish(),
			root_name: z.string().nullable().nullish(),
			root_type: z.string().nullable().nullish(),
			task_id: replyId.nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ActivityRecord extends z.output<typeof activityRecordShape> {}
const activityRecord: z.ZodType<ActivityRecord> = activityRecordShape;
const timeEntryRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			calendar_event_recurring_id: replyId.nullable().nullish(),
			draft: z.boolean().nullish(),
			overtime: z.boolean().nullish(),
			overtime_cost_multiplier: z.string().nullish(),
			approved: z.boolean().nullish(),
			approved_at: z.string().nullable().nullish(),
			billable_time: z.union([z.number(), z.string()]).nullish(),
			calendar_event_id: replyId.nullable().nullish(),
			cost: z.union([z.number(), z.string()]).nullish(),
			cost_default: z.union([z.number(), z.string()]).nullish(),
			cost_normalized: z.union([z.number(), z.string()]).nullish(),
			created_at: z.string().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			date: z.string().nullish(),
			facility_overhead_cost: z.union([z.number(), z.string()]).nullish(),
			facility_overhead_cost_default: z
				.union([z.number(), z.string()])
				.nullish(),
			facility_overhead_cost_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			internal_overhead_cost: z.union([z.number(), z.string()]).nullish(),
			internal_overhead_cost_default: z
				.union([z.number(), z.string()])
				.nullish(),
			internal_overhead_cost_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			invoice_attribution_id: replyId.nullable().nullish(),
			invoiced: z.boolean().nullish(),
			jira_issue_id: replyId.nullish(),
			jira_issue_status: z.string().nullable().nullish(),
			jira_issue_summary: z.string().nullable().nullish(),
			jira_organization: z.string().nullable().nullish(),
			jira_worklog_id: replyId.nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			note: z.string().nullable().nullish(),
			overhead: z.boolean().nullish(),
			overhead_cost: z.union([z.number(), z.string()]).nullish(),
			overhead_cost_default: z.union([z.number(), z.string()]).nullish(),
			overhead_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			recognized_time: z.union([z.number(), z.string()]).nullable().nullish(),
			rejected: z.boolean().nullish(),
			rejected_at: z.string().nullable().nullish(),
			rejected_reason: z.string().nullable().nullish(),
			started_at: z.string().nullable().nullish(),
			submitted: z.boolean().nullish(),
			time: z.union([z.number(), z.string()]).nullable().nullish(),
			timer_started_at: z.string().nullable().nullish(),
			timer_stopped_at: z.string().nullable().nullish(),
			track_method_id: replyId.nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
			work_cost: z.union([z.number(), z.string()]).nullish(),
			work_cost_default: z.union([z.number(), z.string()]).nullish(),
			work_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			export_error: z
				.looseObject({
					detail: z.string().nullish(),
					title: z.string().nullish(),
					affected_elements: z
						.array(
							z.union([
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									reason: z.string().nullish(),
								}),
							]),
						)
						.nullish(),
					code: z.string().nullish(),
					help_url: z.string().nullish(),
					request_id: replyId.nullish(),
				})
				.nullable()
				.nullish(),
			export_id: replyId.nullable().nullish(),
			export_status: z.string().nullish(),
			export_url: z.string().nullable().nullish(),
			exported_at: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TimeEntryRecord
	extends z.output<typeof timeEntryRecordShape> {}
const timeEntryRecord: z.ZodType<TimeEntryRecord> = timeEntryRecordShape;
const timerRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			person_id: replyId.nullable().nullish(),
			started_at: z.string().nullable().nullish(),
			stopped_at: z.string().nullable().nullish(),
			total_time: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface TimerRecord extends z.output<typeof timerRecordShape> {}
const timerRecord: z.ZodType<TimerRecord> = timerRecordShape;
const timesheetRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			date: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TimesheetRecord
	extends z.output<typeof timesheetRecordShape> {}
const timesheetRecord: z.ZodType<TimesheetRecord> = timesheetRecordShape;
const approvalStatusRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			approved_at: z.string().nullable().nullish(),
			approver_group_key: z.string().nullish(),
			custom_field_id: replyId.nullable().nullish(),
			dynamic_approver_type_id: replyId.nullable().nullish(),
			fallback_approver_type_id: replyId.nullable().nullish(),
			note: z.string().nullable().nullish(),
			rejected_at: z.string().nullable().nullish(),
			target_type: z.string().nullish(),
			last_email_sent_at: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ApprovalStatusRecord
	extends z.output<typeof approvalStatusRecordShape> {}
const approvalStatusRecord: z.ZodType<ApprovalStatusRecord> =
	approvalStatusRecordShape;
const companyRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			avatar_url: z.string().nullable().nullish(),
			billing_name: z.string().nullable().nullish(),
			categories: z.array(z.string().nullable()).nullish(),
			company_code: z.string().nullable().nullish(),
			contact: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullable().nullish(),
			custom_fields: z.json().nullish(),
			default_currency: z.string().nullable().nullish(),
			default_document_type_id: replyId.nullable().nullish(),
			default_payment_reminder_sequence_id: replyId.nullable().nullish(),
			default_subsidiary_id: replyId.nullable().nullish(),
			default_tax_rate_id: replyId.nullable().nullish(),
			domains: z.array(z.string().nullable()).nullish(),
			due_days: z.union([z.number(), z.string()]).nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			external_sync: z.boolean().nullable().nullish(),
			invoice_email_recipients: z
				.looseObject({
					bcc: z.array(z.string().nullable()).nullish(),
					cc: z.array(z.string().nullable()).nullish(),
					to: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			last_activity_at: z.string().nullable().nullish(),
			name: z.string().nullish(),
			original_avatar_url: z.string().nullable().nullish(),
			parent_company_id: replyId.nullable().nullish(),
			payment_terms_type: z.string().nullable().nullish(),
			projectless_budgets: z.boolean().nullable().nullish(),
			sample_data: z.boolean().nullable().nullish(),
			settings: z.record(z.string(), z.json()).nullish(),
			tag_list: z.array(z.string().nullable()).nullish(),
			vat: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface CompanyRecord extends z.output<typeof companyRecordShape> {}
const companyRecord: z.ZodType<CompanyRecord> = companyRecordShape;
const personRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			ai_assistant_avatar_url: z.string().nullable().nullish(),
			agent: z.boolean().nullable().nullish(),
			ai_assistant_instructions: z.string().nullable().nullish(),
			ai_assistant_name: z.string().nullable().nullish(),
			archived_at: z.string().nullable().nullish(),
			autotracking: z.boolean().nullish(),
			availabilities: z
				.array(z.array(z.union([z.number(), z.string()]).nullable()))
				.nullish(),
			avatar_url: z.string().nullable().nullish(),
			champion: z.boolean().nullish(),
			color_id: replyId.nullable().nullish(),
			contact: z.record(z.string(), z.json()).nullable().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z.json().nullish(),
			deactivated_at: z.string().nullable().nullish(),
			email: z.string().nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			external_sync: z.boolean().nullable().nullish(),
			first_name: z.string().nullable().nullish(),
			hrm_type_id: replyId.nullable().nullish(),
			invited_at: z.string().nullable().nullish(),
			is_subordinate_to_current_person: z.boolean().nullish(),
			is_user: z.boolean().nullish(),
			joined_at: z.string().nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
			last_seen_at: z.string().nullable().nullish(),
			nickname: z.string().nullable().nullish(),
			offboarding_id: replyId.nullable().nullish(),
			offboarding_status: z.string().nullable().nullish(),
			original_avatar_url: z.string().nullable().nullish(),
			placeholder: z.boolean().nullish(),
			role_id: replyId.nullable().nullish(),
			sample_data: z.boolean().nullable().nullish(),
			shared_seat: z.boolean().nullish(),
			status_emoji: z.string().nullable().nullish(),
			status_expires_at: z.string().nullable().nullish(),
			status_text: z.string().nullable().nullish(),
			tag_list: z.array(z.string().nullable()).nullish(),
			time_off_status_sync: z.boolean().nullable().nullish(),
			time_tracking_policy_id: replyId.nullable().nullish(),
			time_unlocked: z.boolean().nullable().nullish(),
			time_unlocked_end_date: z.string().nullable().nullish(),
			time_unlocked_interval: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			time_unlocked_on: z.string().nullable().nullish(),
			time_unlocked_period_id: replyId.nullable().nullish(),
			time_unlocked_start_date: z.string().nullable().nullish(),
			timesheet_submission_disabled: z.boolean().nullable().nullish(),
			title: z.string().nullable().nullish(),
			two_factor_auth: z.boolean().nullable().nullish(),
			user_id: replyId.nullable().nullish(),
			virtual: z.boolean().nullish(),
			time_zone: z.string().nullable().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PersonRecord extends z.output<typeof personRecordShape> {}
const personRecord: z.ZodType<PersonRecord> = personRecordShape;
const contactEntryRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			address: z.string().nullable().nullish(),
			billing_address: z.boolean().nullable().nullish(),
			billing_email: z.boolean().nullable().nullish(),
			city: z.string().nullable().nullish(),
			contactable_type: z.string().nullish(),
			country: z.string().nullable().nullish(),
			email: z.string().nullable().nullish(),
			external_id: replyId.nullish(),
			name: z.string().nullable().nullish(),
			phone: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			type: z.string().nullish(),
			vat: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			zipcode: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ContactEntryRecord
	extends z.output<typeof contactEntryRecordShape> {}
const contactEntryRecord: z.ZodType<ContactEntryRecord> =
	contactEntryRecordShape;
const teamRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			color_id: replyId.nullable().nullish(),
			icon_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TeamRecord extends z.output<typeof teamRecordShape> {}
const teamRecord: z.ZodType<TeamRecord> = teamRecordShape;
const teamMembershipRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z.looseObject({}).nullish(),
	relationships,
});
export interface TeamMembershipRecord
	extends z.output<typeof teamMembershipRecordShape> {}
const teamMembershipRecord: z.ZodType<TeamMembershipRecord> =
	teamMembershipRecordShape;
const membershipRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			access_type_id: replyId.nullish(),
			dynamic_group_id: replyId.nullable().nullish(),
			options: z.record(z.string(), z.json()).nullable().nullish(),
			target_type: z.string().nullable().nullish(),
			type_id: replyId.nullish(),
		})
		.nullish(),
	relationships,
});
export interface MembershipRecord
	extends z.output<typeof membershipRecordShape> {}
const membershipRecord: z.ZodType<MembershipRecord> = membershipRecordShape;
const organizationMembershipRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			favorited_models: z
				.array(z.record(z.string(), z.json()))
				.nullable()
				.nullish(),
			notetaker_settings: z.record(z.string(), z.json()).nullish(),
			recent_data: z
				.array(
					z.union([z.string(), z.union([z.number(), z.string()]), z.boolean()]),
				)
				.nullable()
				.nullish(),
			booking_approvals_filter_id: replyId.nullable().nullish(),
			bookings_filter_id: replyId.nullable().nullish(),
			budget_services_filter_id: replyId.nullable().nullish(),
			budgets_filter_id: replyId.nullable().nullish(),
			companies_filter_id: replyId.nullable().nullish(),
			company_time_filter_id: replyId.nullable().nullish(),
			contacts_filter_id: replyId.nullable().nullish(),
			deal_services_filter_id: replyId.nullable().nullish(),
			deals_filter_id: replyId.nullable().nullish(),
			docs_filter_id: replyId.nullable().nullish(),
			email_notifications: z.boolean().nullish(),
			employees_filter_id: replyId.nullable().nullish(),
			expense_approvals_filter_id: replyId.nullable().nullish(),
			expenses_filter_id: replyId.nullable().nullish(),
			granular_notification_preferences: z
				.record(z.string(), z.json())
				.nullish(),
			internal_budget_services_filter_id: replyId.nullable().nullish(),
			invoices_filter_id: replyId.nullable().nullish(),
			payments_filter_id: replyId.nullable().nullish(),
			people_filter_id: replyId.nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			preferences: z.json().nullish(),
			projects_filter_id: replyId.nullable().nullish(),
			quick_start_config: z.string().nullable().nullish(),
			salary_reports_filter_id: replyId.nullable().nullish(),
			tasks_filter_id: replyId.nullable().nullish(),
			tasks_layout_id: replyId.nullish(),
			time_approvals_filter_id: replyId.nullable().nullish(),
			time_entry_reports_filter_id: replyId.nullable().nullish(),
			time_reminders: z.boolean().nullable().nullish(),
			time_reports_filter_id: replyId.nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
			weekly_emails: z.boolean().nullish(),
			navigation_settings: z
				.looseObject({
					pinned_places: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	relationships,
});
export interface OrganizationMembershipRecord
	extends z.output<typeof organizationMembershipRecordShape> {}
const organizationMembershipRecord: z.ZodType<OrganizationMembershipRecord> =
	organizationMembershipRecordShape;
const organizationRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			proposal_approvals: z.boolean().nullish(),
			save_line_item_snapshots: z.boolean().nullish(),
			role_bill_rate: z.boolean().nullish(),
			meeting_settings: z
				.looseObject({
					botless_recording_announcement: z.boolean().nullish(),
					botless_recording_consent: z.boolean().nullish(),
					botless_recording_enabled: z.boolean().nullish(),
					botless_recording_notice: z.boolean().nullish(),
					deal_members_access: z.string().nullish(),
					project_members_access: z.string().nullish(),
					summary_recipients: z.string().nullish(),
					botless_recording_keep_audio: z.boolean().nullish(),
				})
				.nullish(),
			release_channel: z.string().nullish(),
			remaining_hours_calculation_mode: z.string().nullish(),
			addons: z.array(z.string().nullable()).nullish(),
			ai_allowed_models: z.array(z.string().nullable()).nullish(),
			ai_enabled: z.boolean().nullable().nullish(),
			ai_instructions: z.string().nullable().nullish(),
			allow_time_off: z.boolean().nullable().nullish(),
			allow_user_email: z.boolean().nullish(),
			analytics_uid: z.string().nullable().nullish(),
			autotracking_schedule_id: replyId.nullish(),
			avatar_url: z.string().nullable().nullish(),
			booked_demo: z.boolean().nullable().nullish(),
			conflict_resolver_active: z.boolean().nullable().nullish(),
			create_time_entry_on_timer_start: z.boolean().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_format_id: replyId.nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			customer_success_specialist_id: replyId.nullable().nullish(),
			date_format_id: replyId.nullable().nullish(),
			deal_settings: z
				.looseObject({
					rounding_interval_id: replyId.nullish(),
					rounding_method_id: replyId.nullish(),
				})
				.nullish(),
			decimal_places_id: replyId.nullish(),
			delivered_budget_recognition_date_id: replyId.nullable().nullish(),
			domain_verified: z.boolean().nullish(),
			due_days: z.union([z.number(), z.string()]).nullable().nullish(),
			email_domain_name: z.string().nullable().nullish(),
			email_local_name: z.string().nullable().nullish(),
			email_sender_name: z.string().nullable().nullish(),
			email_type_id: replyId.nullish(),
			erector_id: replyId.nullable().nullish(),
			exchange_rate_provider_id: replyId.nullable().nullish(),
			expense_markup: z.union([z.number(), z.string()]).nullish(),
			expense_settings: z
				.looseObject({
					payment: z.boolean().nullish(),
					reimbursement: z.boolean().nullish(),
				})
				.nullish(),
			facility_costs: z.union([z.number(), z.string()]).nullish(),
			facility_costs_breakdown: z
				.record(z.string(), z.json())
				.nullable()
				.nullish(),
			facility_costs_default: z.union([z.number(), z.string()]).nullish(),
			facility_costs_normalized: z.union([z.number(), z.string()]).nullish(),
			financial_month_locking_date: z.union([z.number(), z.string()]).nullish(),
			financial_month_locking_partial_edit: z.boolean().nullish(),
			financial_months: z.array(z.array(z.json())).nullish(),
			fiscal_year_start: z.string().nullable().nullish(),
			flags: z.record(z.string(), z.boolean()).nullish(),
			force_single_sign_on: z.boolean().nullable().nullish(),
			force_two_factor_auth: z.boolean().nullable().nullish(),
			invoice_rounding_method_id: replyId.nullish(),
			invoice_timesheet_export_configuration: z
				.record(z.string(), z.json())
				.nullable()
				.nullish(),
			limited_service_types: z.boolean().nullish(),
			locale: z.string().nullable().nullish(),
			man_day_minutes: z.union([z.number(), z.string()]).nullable().nullish(),
			mcp_server_enabled: z.boolean().nullish(),
			metrics: z.string().nullish(),
			name: z.string().nullable().nullish(),
			notetaker_display_name: z.string().nullish(),
			notetaker_join_message: z.string().nullish(),
			number_format_id: replyId.nullable().nullish(),
			numbering_format_settings: z.record(z.string(), z.json()).nullish(),
			onboarding_progress: z.string().nullable().nullish(),
			open_budget_recognition_date_id: replyId.nullable().nullish(),
			organization_type_id: replyId.nullish(),
			original_avatar_url: z.string().nullable().nullish(),
			overhead: z.boolean().nullish(),
			overhead_amortization_period: z.union([z.number(), z.string()]).nullish(),
			overhead_recalculation_day: z.union([z.number(), z.string()]).nullish(),
			overhead_subsidiary_switched_at: z.string().nullable().nullish(),
			overhead_type_id: replyId.nullish(),
			payment_terms_type: z.string().nullable().nullish(),
			quick_start_config: z.string().nullable().nullish(),
			remove_branding: z.boolean().nullish(),
			request_for_resource_enabled: z.boolean().nullish(),
			revenue_recognition_type_id: replyId.nullable().nullish(),
			rounding_interval_id: replyId.nullable().nullish(),
			rounding_method_id: replyId.nullable().nullish(),
			sample_data_imported_at: z.string().nullable().nullish(),
			sample_data_reverted_at: z.string().nullable().nullish(),
			self_attribution: z.string().nullable().nullish(),
			self_attribution_comment: z.string().nullable().nullish(),
			single_sign_on: z.boolean().nullish(),
			subsidiary_count: z.union([z.number(), z.string()]).nullish(),
			task_due_time_enabled: z.boolean().nullable().nullish(),
			time_display_id: replyId.nullable().nullish(),
			time_format_id: replyId.nullable().nullish(),
			time_locking: z.boolean().nullable().nullish(),
			time_locking_interval: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			time_locking_period_id: replyId.nullable().nullish(),
			time_locking_reminders: z.boolean().nullable().nullish(),
			time_reminder_at: z.union([z.number(), z.string()]).nullable().nullish(),
			time_reminder_condition: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			time_reminder_id: replyId.nullable().nullish(),
			time_reminders: z.boolean().nullable().nullish(),
			time_tracking_policies_enabled: z.boolean().nullish(),
			time_tracking_policy_id: replyId.nullable().nullish(),
			time_zone: z.string().nullable().nullish(),
			timesheet_submission: z.boolean().nullable().nullish(),
			timesheet_submission_reminders: z.boolean().nullable().nullish(),
			timesheet_submission_settings: z
				.record(z.string(), z.string())
				.nullable()
				.nullish(),
			verification_status_id: replyId.nullable().nullish(),
			verified_at: z.string().nullable().nullish(),
			week_start_day_id: replyId.nullable().nullish(),
			weight: z.union([z.number(), z.string()]).nullable().nullish(),
			working_hours: z
				.array(z.union([z.number(), z.string()]).nullable())
				.nullish(),
		})
		.nullish(),
	relationships,
});
export interface OrganizationRecord
	extends z.output<typeof organizationRecordShape> {}
const organizationRecord: z.ZodType<OrganizationRecord> =
	organizationRecordShape;
const subsidiaryRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			export_integration_type_id: replyId.nullable().nullish(),
			facility_costs: z.union([z.number(), z.string()]).nullish(),
			facility_costs_breakdown: z
				.record(z.string(), z.json())
				.nullable()
				.nullish(),
			facility_costs_default: z.union([z.number(), z.string()]).nullish(),
			facility_costs_normalized: z.union([z.number(), z.string()]).nullish(),
			invoice_logo_url: z.string().nullable().nullish(),
			invoice_number_format: z.string().nullable().nullish(),
			invoice_number_scope: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			show_delivery_date: z.boolean().nullable().nullish(),
			avatar_url: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface SubsidiaryRecord
	extends z.output<typeof subsidiaryRecordShape> {}
const subsidiaryRecord: z.ZodType<SubsidiaryRecord> = subsidiaryRecordShape;
const roleRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			principal_type: z.string().nullish(),
			subsidiary_id: replyId.nullable().nullish(),
			access_description: z.string().nullable().nullish(),
			active_agents_count: z.union([z.number(), z.string()]).nullish(),
			active_users_count: z.union([z.number(), z.string()]).nullish(),
			base_role_id: replyId.nullish(),
			best_when_description: z.string().nullable().nullish(),
			description: z.string().nullable().nullish(),
			editable_by_user: z.boolean().nullable().nullish(),
			inactive_agents_count: z.union([z.number(), z.string()]).nullish(),
			inactive_users_count: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullish(),
			people_count: z.union([z.number(), z.string()]).nullable().nullish(),
			permissions: z.record(z.string(), z.boolean()).nullish(),
			resolved_permissions: z.record(z.string(), z.boolean()).nullish(),
			user_type_id: replyId.nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface RoleRecord extends z.output<typeof roleRecordShape> {}
const roleRecord: z.ZodType<RoleRecord> = roleRecordShape;
const customFieldRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description: z.string().nullable().nullish(),
			maximum_value: z.string().nullable().nullish(),
			minimum_value: z.string().nullable().nullish(),
			aggregation_type_id: replyId.nullable().nullish(),
			archived_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			customizable_type: z.string().nullish(),
			data_type_id: replyId.nullish(),
			formatting_type_id: replyId.nullable().nullish(),
			global: z.boolean().nullable().nullish(),
			name: z.string().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			quick_add_enabled: z.boolean().nullable().nullish(),
			required: z.boolean().nullish(),
			sensitive: z.boolean().nullable().nullish(),
			show_in_add_edit_views: z.boolean().nullable().nullish(),
			tag_field: z.boolean().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface CustomFieldRecord
	extends z.output<typeof customFieldRecordShape> {}
const customFieldRecord: z.ZodType<CustomFieldRecord> = customFieldRecordShape;
const customFieldOptionRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			color_id: replyId.nullable().nullish(),
			name: z.string().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface CustomFieldOptionRecord
	extends z.output<typeof customFieldOptionRecordShape> {}
const customFieldOptionRecord: z.ZodType<CustomFieldOptionRecord> =
	customFieldOptionRecordShape;
const tagRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			color_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface TagRecord extends z.output<typeof tagRecordShape> {}
const tagRecord: z.ZodType<TagRecord> = tagRecordShape;
const dealRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			overtime_enabled: z.boolean().nullish(),
			proposal_approval: z.boolean().nullish(),
			revenue_distribution_base: z.string().nullish(),
			revenue_distribution_end_on: z.string().nullable().nullish(),
			revenue_distribution_start_on: z.string().nullable().nullish(),
			access_to_deal: z.boolean().nullish(),
			amount_credited: z.union([z.number(), z.string()]).nullish(),
			amount_credited_default: z.union([z.number(), z.string()]).nullish(),
			amount_credited_normalized: z.union([z.number(), z.string()]).nullish(),
			billable_time: z.union([z.number(), z.string()]).nullable().nullish(),
			budget: z.boolean().nullish(),
			budget_total: z.union([z.number(), z.string()]).nullish(),
			budget_total_default: z.union([z.number(), z.string()]).nullish(),
			budget_total_normalized: z.union([z.number(), z.string()]).nullish(),
			budget_used: z.union([z.number(), z.string()]).nullish(),
			budget_used_default: z.union([z.number(), z.string()]).nullish(),
			budget_used_normalized: z.union([z.number(), z.string()]).nullish(),
			budget_warning: z.union([z.number(), z.string()]).nullable().nullish(),
			budgeted_time: z.union([z.number(), z.string()]).nullable().nullish(),
			client_access: z.boolean().nullish(),
			closed_at: z.string().nullable().nullish(),
			color_id: replyId.nullable().nullish(),
			connection_status: z.string().nullish(),
			cost: z.union([z.number(), z.string()]).nullish(),
			cost_default: z.union([z.number(), z.string()]).nullish(),
			cost_normalized: z.union([z.number(), z.string()]).nullish(),
			created_at: z.string().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			custom_fields: z.json().nullish(),
			date: z.string().nullable().nullish(),
			days_in_current_stage: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			days_since_created: z.union([z.number(), z.string()]).nullish(),
			days_since_last_activity: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			deal_number: z.string().nullish(),
			deal_type_id: replyId.nullable().nullish(),
			deal_value: z.string().nullable().nullish(),
			deal_value_per_period: z.union([z.number(), z.string()]).nullish(),
			deal_value_per_period_default: z
				.union([z.number(), z.string()])
				.nullish(),
			deal_value_per_period_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			deal_value_source: z.string().nullish(),
			deal_value_total: z.union([z.number(), z.string()]).nullish(),
			deal_value_total_default: z.union([z.number(), z.string()]).nullish(),
			deal_value_total_normalized: z.union([z.number(), z.string()]).nullish(),
			deleted_at: z.string().nullable().nullish(),
			delivered_on: z.string().nullable().nullish(),
			discount: z.string().nullable().nullish(),
			draft_invoiced: z.union([z.number(), z.string()]).nullish(),
			draft_invoiced_default: z.union([z.number(), z.string()]).nullish(),
			draft_invoiced_normalized: z.union([z.number(), z.string()]).nullish(),
			editor_config: z.json().nullish(),
			end_date: z.string().nullable().nullish(),
			estimated_time: z.union([z.number(), z.string()]).nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			expense: z.union([z.number(), z.string()]).nullish(),
			expense_approval: z.boolean().nullish(),
			expense_default: z.union([z.number(), z.string()]).nullish(),
			expense_normalized: z.union([z.number(), z.string()]).nullish(),
			export_error: z
				.looseObject({
					detail: z.string().nullish(),
					title: z.string().nullish(),
					affected_elements: z
						.array(
							z.union([
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									reason: z.string().nullish(),
								}),
							]),
						)
						.nullish(),
					code: z.string().nullish(),
					help_url: z.string().nullish(),
					request_id: replyId.nullish(),
				})
				.nullable()
				.nullish(),
			export_id: replyId.nullable().nullish(),
			export_status: z.string().nullish(),
			export_url: z.string().nullable().nullish(),
			exported: z.boolean().nullish(),
			exported_at: z.string().nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			external_sync: z.boolean().nullable().nullish(),
			footer: z.string().nullish(),
			footer_interpolated: z.string().nullish(),
			invoiced: z.union([z.number(), z.string()]).nullish(),
			invoiced_default: z.union([z.number(), z.string()]).nullish(),
			invoiced_normalized: z.union([z.number(), z.string()]).nullish(),
			last_activity_at: z.string().nullable().nullish(),
			lost_comment: z.string().nullable().nullish(),
			man_day_minutes: z.union([z.number(), z.string()]).nullable().nullish(),
			manual_invoicing_status_id: replyId.nullish(),
			manually_invoiced: z.union([z.number(), z.string()]).nullish(),
			manually_invoiced_default: z.union([z.number(), z.string()]).nullish(),
			manually_invoiced_normalized: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullable().nullish(),
			note: z.string().nullable().nullish(),
			note_interpolated: z.string().nullish(),
			number: z.string().nullable().nullish(),
			origin_deal_id: replyId.nullable().nullish(),
			overtime_time: z.union([z.number(), z.string()]).nullish(),
			pending_invoicing: z.union([z.number(), z.string()]).nullish(),
			pending_invoicing_default: z.union([z.number(), z.string()]).nullish(),
			pending_invoicing_normalized: z.union([z.number(), z.string()]).nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			previous_probability: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			probability: z.union([z.number(), z.string()]).nullable().nullish(),
			profit: z.union([z.number(), z.string()]).nullish(),
			profit_default: z.union([z.number(), z.string()]).nullish(),
			profit_margin: z
				.union([z.union([z.number(), z.string()]), z.string()])
				.nullish(),
			profit_margin_default: z
				.union([z.union([z.number(), z.string()]), z.string()])
				.nullish(),
			profit_margin_normalized: z
				.union([z.union([z.number(), z.string()]), z.string()])
				.nullish(),
			profit_normalized: z.union([z.number(), z.string()]).nullish(),
			projected_revenue: z.union([z.number(), z.string()]).nullish(),
			projected_revenue_default: z.union([z.number(), z.string()]).nullish(),
			projected_revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			proposal_footer: z.string().nullish(),
			proposal_footer_interpolated: z.string().nullish(),
			proposal_note: z.string().nullable().nullish(),
			proposal_note_interpolated: z.string().nullish(),
			purchase_order_number: z.string().nullable().nullish(),
			retainer_deal_value_type: z.string().nullable().nullish(),
			retainer_interval: z.string().nullable().nullish(),
			retainer_interval_count: z.union([z.number(), z.string()]).nullish(),
			revenue: z.union([z.number(), z.string()]).nullish(),
			revenue_default: z.union([z.number(), z.string()]).nullish(),
			revenue_distribution_method: z.string().nullable().nullish(),
			revenue_distribution_type: z.string().nullable().nullish(),
			revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			rounding_interval_id: replyId.nullable().nullish(),
			rounding_method_id: replyId.nullable().nullish(),
			sales_closed_at: z.string().nullable().nullish(),
			sales_closed_on: z.string().nullable().nullish(),
			sales_status_updated_at: z.string().nullable().nullish(),
			sample_data: z.boolean().nullable().nullish(),
			service_type_restricted_tracking: z.boolean().nullable().nullish(),
			services_revenue: z.union([z.number(), z.string()]).nullish(),
			services_revenue_default: z.union([z.number(), z.string()]).nullish(),
			services_revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			suffix: z.string().nullable().nullish(),
			tag_list: z.array(z.string().nullable()).nullish(),
			time_approval: z.boolean().nullish(),
			time_entry_requirements: z.array(z.string().nullable()).nullish(),
			time_to_close: z.union([z.number(), z.string()]).nullish(),
			todo_count: z.union([z.number(), z.string()]).nullish(),
			todo_due_date: z.string().nullable().nullish(),
			tracking_type_id: replyId.nullish(),
			validate_expense_when_closing: z.boolean().nullable().nullish(),
			worked_time: z.union([z.number(), z.string()]).nullable().nullish(),
			applied_scenario_margin: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface DealRecord extends z.output<typeof dealRecordShape> {}
const dealRecord: z.ZodType<DealRecord> = dealRecordShape;
const pipelineRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			icon_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
			pipeline_type_id: replyId.nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PipelineRecord extends z.output<typeof pipelineRecordShape> {}
const pipelineRecord: z.ZodType<PipelineRecord> = pipelineRecordShape;
const dealStatusRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			booking_tracking_enabled: z.boolean().nullable().nullish(),
			color_id: replyId.nullable().nullish(),
			expense_tracking_enabled: z.boolean().nullable().nullish(),
			lost_reason_enabled: z.boolean().nullable().nullish(),
			name: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			probability: z.union([z.number(), z.string()]).nullable().nullish(),
			probability_enabled: z.boolean().nullable().nullish(),
			status_id: replyId.nullish(),
			time_tracking_enabled: z.boolean().nullable().nullish(),
			used: z.boolean().nullish(),
		})
		.nullish(),
	relationships,
});
export interface DealStatusRecord
	extends z.output<typeof dealStatusRecordShape> {}
const dealStatusRecord: z.ZodType<DealStatusRecord> = dealStatusRecordShape;
const lostReasonRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface LostReasonRecord
	extends z.output<typeof lostReasonRecordShape> {}
const lostReasonRecord: z.ZodType<LostReasonRecord> = lostReasonRecordShape;
const serviceRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			billing_method: z.string().nullish(),
			description: z.string().nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			future_tentative_booked_time: z.union([z.number(), z.string()]).nullish(),
			tentative_booked_time: z.union([z.number(), z.string()]).nullish(),
			billable: z.boolean().nullish(),
			billable_time: z.union([z.number(), z.string()]).nullish(),
			billing_type_id: replyId.nullish(),
			booked_time: z.union([z.number(), z.string()]).nullish(),
			booking_tracking_enabled: z.boolean().nullable().nullish(),
			budget_cap_enabled: z.boolean().nullish(),
			budget_total: z.union([z.number(), z.string()]).nullish(),
			budget_total_default: z.union([z.number(), z.string()]).nullish(),
			budget_total_normalized: z.union([z.number(), z.string()]).nullish(),
			budget_used: z.union([z.number(), z.string()]).nullish(),
			budget_used_default: z.union([z.number(), z.string()]).nullish(),
			budget_used_normalized: z.union([z.number(), z.string()]).nullish(),
			budgeted_time: z.union([z.number(), z.string()]).nullable().nullish(),
			cost: z.union([z.number(), z.string()]).nullish(),
			cost_default: z.union([z.number(), z.string()]).nullish(),
			cost_normalized: z.union([z.number(), z.string()]).nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			custom_fields: z.json().nullish(),
			deleted_at: z.string().nullable().nullish(),
			discount: z.string().nullable().nullish(),
			discount_amount: z.union([z.number(), z.string()]).nullish(),
			discount_amount_default: z.union([z.number(), z.string()]).nullish(),
			discount_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			discount_type: z.string().nullish(),
			editor_config: z.json().nullish(),
			estimated_cost: z.union([z.number(), z.string()]).nullish(),
			estimated_cost_default: z.union([z.number(), z.string()]).nullish(),
			estimated_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			estimated_time: z.union([z.number(), z.string()]).nullable().nullish(),
			expense_amount: z.union([z.number(), z.string()]).nullish(),
			expense_amount_default: z.union([z.number(), z.string()]).nullish(),
			expense_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			expense_billable_amount: z.union([z.number(), z.string()]).nullish(),
			expense_billable_amount_default: z
				.union([z.number(), z.string()])
				.nullish(),
			expense_billable_amount_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			expense_tracking_enabled: z.boolean().nullable().nullish(),
			future_booked_time: z.union([z.number(), z.string()]).nullish(),
			future_budget_used: z.union([z.number(), z.string()]).nullish(),
			future_budget_used_default: z.union([z.number(), z.string()]).nullish(),
			future_budget_used_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			future_cost: z.union([z.number(), z.string()]).nullish(),
			future_cost_default: z.union([z.number(), z.string()]).nullish(),
			future_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			future_revenue: z.union([z.number(), z.string()]).nullish(),
			future_revenue_default: z.union([z.number(), z.string()]).nullish(),
			future_revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			initial_service_id: replyId.nullish(),
			limitation_type: z.string().nullish(),
			markup: z.string().nullable().nullish(),
			markup_amount: z.union([z.number(), z.string()]).nullish(),
			markup_amount_default: z.union([z.number(), z.string()]).nullish(),
			markup_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			name: z.string().nullable().nullish(),
			origin_service_id: replyId.nullable().nullish(),
			overtime_time: z.union([z.number(), z.string()]).nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			price: z.union([z.number(), z.string()]).nullish(),
			price_default: z.union([z.number(), z.string()]).nullish(),
			price_normalized: z.union([z.number(), z.string()]).nullish(),
			profit: z.union([z.number(), z.string()]).nullish(),
			profit_default: z.union([z.number(), z.string()]).nullish(),
			profit_margin: z
				.union([z.union([z.number(), z.string()]), z.string()])
				.nullish(),
			profit_normalized: z.union([z.number(), z.string()]).nullish(),
			projected_revenue: z.union([z.number(), z.string()]).nullish(),
			projected_revenue_default: z.union([z.number(), z.string()]).nullish(),
			projected_revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			quantity: z.string().nullable().nullish(),
			revenue: z.union([z.number(), z.string()]).nullish(),
			revenue_default: z.union([z.number(), z.string()]).nullish(),
			revenue_normalized: z.union([z.number(), z.string()]).nullish(),
			rolled_over_time: z.union([z.number(), z.string()]).nullable().nullish(),
			time_tracking_enabled: z.boolean().nullable().nullish(),
			unapproved_time: z.union([z.number(), z.string()]).nullish(),
			unit_id: replyId.nullable().nullish(),
			work_cost: z.union([z.number(), z.string()]).nullish(),
			work_cost_default: z.union([z.number(), z.string()]).nullish(),
			work_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			worked_time: z.union([z.number(), z.string()]).nullish(),
			updated_at: z.string().nullish(),
			markup_type: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ServiceRecord extends z.output<typeof serviceRecordShape> {}
const serviceRecord: z.ZodType<ServiceRecord> = serviceRecordShape;
const serviceTypeRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			deleted_at: z.string().nullable().nullish(),
			description: z.string().nullable().nullish(),
			archived_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ServiceTypeRecord
	extends z.output<typeof serviceTypeRecordShape> {}
const serviceTypeRecord: z.ZodType<ServiceTypeRecord> = serviceTypeRecordShape;
const serviceAssignmentRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z.looseObject({ updated_at: z.string().nullish() }).nullish(),
	relationships,
});
export interface ServiceAssignmentRecord
	extends z.output<typeof serviceAssignmentRecordShape> {}
const serviceAssignmentRecord: z.ZodType<ServiceAssignmentRecord> =
	serviceAssignmentRecordShape;
const sectionRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description: z.string().nullable().nullish(),
			editor_config: z.json().nullish(),
			name: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			preferences: z.json().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface SectionRecord extends z.output<typeof sectionRecordShape> {}
const sectionRecord: z.ZodType<SectionRecord> = sectionRecordShape;
const rateCardRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			name: z.string().nullable().nullish(),
			prices_count: z.union([z.number(), z.string()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface RateCardRecord extends z.output<typeof rateCardRecordShape> {}
const rateCardRecord: z.ZodType<RateCardRecord> = rateCardRecordShape;
const priceRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			position: z.union([z.number(), z.string()]).nullish(),
			description: z.string().nullable().nullish(),
			discount_amount: z.union([z.number(), z.string()]).nullish(),
			discount_amount_default: z.union([z.number(), z.string()]).nullish(),
			discount_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			discount_type: z.string().nullish(),
			billing_type_id: replyId.nullable().nullish(),
			booking_tracking_enabled: z.boolean().nullable().nullish(),
			budget_cap_enabled: z.boolean().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			custom_fields: z.json().nullish(),
			discount: z
				.union([z.string(), z.union([z.number(), z.string()])])
				.nullable()
				.nullish(),
			editor_config: z.json().nullish(),
			estimated_cost: z.union([z.number(), z.string()]).nullish(),
			estimated_cost_default: z.union([z.number(), z.string()]).nullish(),
			estimated_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			estimated_hours: z.string().nullable().nullish(),
			expense_tracking_enabled: z.boolean().nullable().nullish(),
			markup: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			quantity: z.string().nullable().nullish(),
			rate: z.union([z.number(), z.string()]).nullish(),
			rate_default: z.union([z.number(), z.string()]).nullish(),
			rate_normalized: z.union([z.number(), z.string()]).nullish(),
			time_tracking_enabled: z.boolean().nullable().nullish(),
			unit_id: replyId.nullable().nullish(),
			updated_at: z.string().nullish(),
			billing_method: z.string().nullish(),
			budget_total: z.union([z.number(), z.string()]).nullish(),
			budget_total_default: z.union([z.number(), z.string()]).nullish(),
			budget_total_normalized: z.union([z.number(), z.string()]).nullish(),
			markup_amount: z.union([z.number(), z.string()]).nullish(),
			markup_amount_default: z.union([z.number(), z.string()]).nullish(),
			markup_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			markup_type: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PriceRecord extends z.output<typeof priceRecordShape> {}
const priceRecord: z.ZodType<PriceRecord> = priceRecordShape;
const proposalRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			approval_status: z.string().nullish(),
			approval_requested_at: z.string().nullable().nullish(),
			approved_at: z.string().nullable().nullish(),
			decline_reason: z.string().nullable().nullish(),
			link_expires_at: z.string().nullable().nullish(),
			rejected_at: z.string().nullable().nullish(),
			rejected_reason: z.string().nullable().nullish(),
			responded_via_public_link: z.boolean().nullable().nullish(),
			retainer_interval: z.string().nullable().nullish(),
			retainer_interval_count: z.union([z.number(), z.string()]).nullish(),
			revenue_distribution_end_on: z.string().nullable().nullish(),
			revenue_distribution_start_on: z.string().nullable().nullish(),
			budget_total: z.union([z.number(), z.string()]).nullish(),
			budget_total_default: z.union([z.number(), z.string()]).nullish(),
			budget_total_normalized: z.union([z.number(), z.string()]).nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			custom_fields: z.json().nullish(),
			date: z.string().nullable().nullish(),
			disclaimer: z.string().nullable().nullish(),
			disclaimer_enabled: z.boolean().nullish(),
			end_date: z.string().nullable().nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullish(),
			footer: z.string().nullish(),
			footer_interpolated: z.string().nullish(),
			identity_confirmation_enabled: z.boolean().nullish(),
			identity_confirmed_at: z.string().nullable().nullish(),
			link_status: z.string().nullish(),
			name: z.string().nullish(),
			note: z.string().nullable().nullish(),
			note_interpolated: z.string().nullish(),
			number: z.string().nullable().nullish(),
			pdf_url: z.string().nullable().nullish(),
			public_uuid: z.string().nullable().nullish(),
			purchase_order_number: z.string().nullable().nullish(),
			responder_email: z.string().nullable().nullish(),
			responder_name: z.string().nullable().nullish(),
			sent_at: z.string().nullable().nullish(),
			signed: z.boolean().nullish(),
			signed_pdf_url: z.string().nullable().nullish(),
			source: z.string().nullish(),
			status: z.string().nullish(),
			status_changed_at: z.string().nullable().nullish(),
			approval_note_interpolated: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ProposalRecord extends z.output<typeof proposalRecordShape> {}
const proposalRecord: z.ZodType<ProposalRecord> = proposalRecordShape;
const invoiceRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			export_error: z
				.looseObject({
					affected_elements: z
						.array(
							z.union([
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									reason: z.string().nullish(),
								}),
							]),
						)
						.nullish(),
					code: z.string().nullish(),
					detail: z.string().nullish(),
					help_url: z.string().nullish(),
					title: z.string().nullish(),
					request_id: replyId.nullish(),
				})
				.nullable()
				.nullish(),
			export_status: z.union([z.number(), z.string()]).nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			amount_credited: z.union([z.number(), z.string()]).nullish(),
			amount_credited_default: z.union([z.number(), z.string()]).nullish(),
			amount_credited_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_credited_with_tax: z.union([z.number(), z.string()]).nullish(),
			amount_credited_with_tax_default: z
				.union([z.number(), z.string()])
				.nullish(),
			amount_credited_with_tax_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			amount_default: z.union([z.number(), z.string()]).nullish(),
			amount_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_paid: z.union([z.number(), z.string()]).nullish(),
			amount_paid_default: z.union([z.number(), z.string()]).nullish(),
			amount_paid_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_tax: z.union([z.number(), z.string()]).nullish(),
			amount_tax_default: z.union([z.number(), z.string()]).nullish(),
			amount_tax_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_unpaid: z.union([z.number(), z.string()]).nullish(),
			amount_unpaid_default: z.union([z.number(), z.string()]).nullish(),
			amount_unpaid_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_default: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_written_off: z.union([z.number(), z.string()]).nullish(),
			amount_written_off_default: z.union([z.number(), z.string()]).nullish(),
			amount_written_off_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			bank_account_details: z.record(z.string(), z.json()).nullable().nullish(),
			company_reference_id: replyId.nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			creation_options: z.record(z.string(), z.json()).nullable().nullish(),
			credited: z.boolean().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			custom_fields: z.json().nullish(),
			deleted_at: z.string().nullable().nullish(),
			delivery_on: z.string().nullable().nullish(),
			discount: z.string().nullable().nullish(),
			exchange_date: z.string().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			export_id: replyId.nullable().nullish(),
			export_integration_type_id: replyId.nullable().nullish(),
			export_invoice_url: z.string().nullable().nullish(),
			exported: z.boolean().nullish(),
			exported_at: z.string().nullable().nullish(),
			finalized_at: z.string().nullable().nullish(),
			finalized_on: z.string().nullable().nullish(),
			footer: z.string().nullable().nullish(),
			footer_interpolated: z.string().nullable().nullish(),
			invoice_template_id: replyId.nullable().nullish(),
			invoice_type_id: replyId.nullable().nullish(),
			invoiced_on: z.string().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			line_item_tax: z.boolean().nullable().nullish(),
			note: z.string().nullable().nullish(),
			note_interpolated: z.string().nullable().nullish(),
			number: z.string().nullable().nullish(),
			paid_on: z.string().nullable().nullish(),
			pay_on: z.string().nullish(),
			payment_terms: z.union([z.number(), z.string()]).nullish(),
			payment_terms_days: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			payment_terms_type: z.string().nullable().nullish(),
			purchase_order_number: z.string().nullable().nullish(),
			sample_data: z.boolean().nullable().nullish(),
			sent_on: z.string().nullable().nullish(),
			subject: z.string().nullable().nullish(),
			tag_list: z.array(z.string().nullable()).nullish(),
			tax1_name: z.string().nullable().nullish(),
			tax1_value: z.string().nullable().nullish(),
			tax2_name: z.string().nullable().nullish(),
			tax2_value: z.string().nullable().nullish(),
			updated_at: z.string().nullable().nullish(),
			amount_attributed: z.union([z.number(), z.string()]).nullish(),
			amount_attributed_default: z.union([z.number(), z.string()]).nullish(),
			amount_attributed_normalized: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface InvoiceRecord extends z.output<typeof invoiceRecordShape> {}
const invoiceRecord: z.ZodType<InvoiceRecord> = invoiceRecordShape;
const lineItemRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description: z.string().nullable().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			amount_default: z.union([z.number(), z.string()]).nullish(),
			amount_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_tax: z.union([z.number(), z.string()]).nullish(),
			amount_tax_default: z.union([z.number(), z.string()]).nullish(),
			amount_tax_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_default: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_normalized: z.union([z.number(), z.string()]).nullish(),
			currency: z.string().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			discount: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			quantity: z.union([z.number(), z.string()]).nullish(),
			tax_name: z.string().nullable().nullish(),
			tax_value: z.string().nullable().nullish(),
			unit_id: replyId.nullable().nullish(),
			unit_price: z.union([z.number(), z.string()]).nullish(),
			unit_price_default: z.union([z.number(), z.string()]).nullish(),
			unit_price_normalized: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface LineItemRecord extends z.output<typeof lineItemRecordShape> {}
const lineItemRecord: z.ZodType<LineItemRecord> = lineItemRecordShape;
const paymentRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			amount: z.union([z.number(), z.string()]).nullish(),
			amount_default: z.union([z.number(), z.string()]).nullish(),
			amount_normalized: z.union([z.number(), z.string()]).nullish(),
			currency: z.string().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			external_id: replyId.nullable().nullish(),
			note: z.string().nullable().nullish(),
			paid_on: z.string().nullable().nullish(),
			written_off_on: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PaymentRecord extends z.output<typeof paymentRecordShape> {}
const paymentRecord: z.ZodType<PaymentRecord> = paymentRecordShape;
const invoiceAttributionRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			amount: z.union([z.number(), z.string()]).nullish(),
			amount_default: z.union([z.number(), z.string()]).nullish(),
			amount_normalized: z.union([z.number(), z.string()]).nullish(),
			currency: z.string().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			date_from: z.string().nullable().nullish(),
			date_to: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface InvoiceAttributionRecord
	extends z.output<typeof invoiceAttributionRecordShape> {}
const invoiceAttributionRecord: z.ZodType<InvoiceAttributionRecord> =
	invoiceAttributionRecordShape;
const paymentReminderRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			bcc: z.array(z.string().nullable()).nullish(),
			before_due_date: z.boolean().nullish(),
			body: z.string().nullish(),
			body_parsed: z.string().nullish(),
			cc: z.array(z.string().nullable()).nullish(),
			created_at: z.string().nullish(),
			deleted_at: z.string().nullish(),
			delivered_at: z.string().nullish(),
			failed_at: z.string().nullish(),
			from: z.string().nullish(),
			reminder_period: z.union([z.number(), z.string()]).nullish(),
			reminder_stopped_reason_id: replyId.nullish(),
			scheduled_on: z.string().nullish(),
			sent_at: z.string().nullish(),
			stopped_at: z.string().nullish(),
			subject: z.string().nullable().nullish(),
			subject_parsed: z.string().nullish(),
			to: z.array(z.string().nullable()).nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PaymentReminderRecord
	extends z.output<typeof paymentReminderRecordShape> {}
const paymentReminderRecord: z.ZodType<PaymentReminderRecord> =
	paymentReminderRecordShape;
const paymentReminderSequenceRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			default_sequence: z.boolean().nullable().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface PaymentReminderSequenceRecord
	extends z.output<typeof paymentReminderSequenceRecordShape> {}
const paymentReminderSequenceRecord: z.ZodType<PaymentReminderSequenceRecord> =
	paymentReminderSequenceRecordShape;
const automaticInvoicingRuleRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			creation_offset: z.union([z.number(), z.string()]).nullish(),
			creation_offset_unit: z.string().nullish(),
			next_invoice_date: z.string().nullable().nullish(),
			processed_at: z.string().nullable().nullish(),
			reference_date: z.string().nullish(),
			skip_weekends: z.boolean().nullish(),
		})
		.nullish(),
	relationships,
});
export interface AutomaticInvoicingRuleRecord
	extends z.output<typeof automaticInvoicingRuleRecordShape> {}
const automaticInvoicingRuleRecord: z.ZodType<AutomaticInvoicingRuleRecord> =
	automaticInvoicingRuleRecordShape;
const taxRateRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			primary_component_name: z.string().nullable().nullish(),
			primary_component_value: z
				.union([z.string(), z.union([z.number(), z.string()])])
				.nullable()
				.nullish(),
			secondary_component_name: z.string().nullable().nullish(),
			secondary_component_value: z
				.union([z.string(), z.union([z.number(), z.string()])])
				.nullable()
				.nullish(),
		})
		.nullish(),
	relationships,
});
export interface TaxRateRecord extends z.output<typeof taxRateRecordShape> {}
const taxRateRecord: z.ZodType<TaxRateRecord> = taxRateRecordShape;
const documentTypeRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			body_template: z.string().nullable().nullish(),
			document_template_id: replyId.nullable().nullish(),
			dual_currency: z.boolean().nullable().nullish(),
			email_data: z.record(z.string(), z.json()).nullish(),
			email_subject: z.string().nullable().nullish(),
			email_template: z.string().nullable().nullish(),
			exportable_type_id: replyId.nullable().nullish(),
			exporter_options: z.record(z.string(), z.json()).nullish(),
			filename_schema: z.string().nullable().nullish(),
			footer: z.string().nullable().nullish(),
			footer_template: z.string().nullable().nullish(),
			header_template: z.string().nullable().nullish(),
			locale: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			note: z.string().nullable().nullish(),
			scss_template: z.string().nullable().nullish(),
			tax1_name: z.string().nullable().nullish(),
			tax1_value: z.string().nullable().nullish(),
			tax2_name: z.string().nullable().nullish(),
			tax2_value: z.string().nullable().nullish(),
			template_options: z.record(z.string(), z.json()).nullish(),
			approval_note: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface DocumentTypeRecord
	extends z.output<typeof documentTypeRecordShape> {}
const documentTypeRecord: z.ZodType<DocumentTypeRecord> =
	documentTypeRecordShape;
const bankAccountRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			bank_address: z.string().nullable().nullish(),
			bank_name: z.string().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			local_bank_code: z.string().nullable().nullish(),
			name: z.string().nullish(),
			number: z.string().nullable().nullish(),
			swift_code: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface BankAccountRecord
	extends z.output<typeof bankAccountRecordShape> {}
const bankAccountRecord: z.ZodType<BankAccountRecord> = bankAccountRecordShape;
const exchangeRateRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			date: z.string().nullable().nullish(),
			out_of_date: z.boolean().nullable().nullish(),
			rates: z
				.array(
					z.looseObject({
						base: z.string().nullish(),
						rate: z.union([z.number(), z.string()]).nullish(),
						target: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	relationships,
});
export interface ExchangeRateRecord
	extends z.output<typeof exchangeRateRecordShape> {}
const exchangeRateRecord: z.ZodType<ExchangeRateRecord> =
	exchangeRateRecordShape;
const expenseRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description: z.string().nullable().nullish(),
			export_error: z
				.looseObject({
					affected_elements: z
						.array(
							z.union([
								z.string(),
								z.looseObject({
									name: z.string().nullish(),
									reason: z.string().nullish(),
								}),
							]),
						)
						.nullish(),
					code: z.string().nullish(),
					detail: z.string().nullish(),
					help_url: z.string().nullish(),
					title: z.string().nullish(),
					request_id: replyId.nullish(),
				})
				.nullable()
				.nullish(),
			export_status: z.union([z.number(), z.string()]).nullish(),
			allocation_status: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			amount_default: z.union([z.number(), z.string()]).nullish(),
			amount_normalized: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_default: z.union([z.number(), z.string()]).nullish(),
			amount_with_tax_normalized: z.union([z.number(), z.string()]).nullish(),
			approved: z.boolean().nullish(),
			approved_at: z.string().nullable().nullish(),
			billable_amount: z.union([z.number(), z.string()]).nullish(),
			billable_amount_default: z.union([z.number(), z.string()]).nullish(),
			billable_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			company_reference_id: replyId.nullable().nullish(),
			created_at: z.string().nullable().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			custom_fields: z.json().nullish(),
			date: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			draft: z.boolean().nullable().nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			exchange_rate_normalized: z.string().nullable().nullish(),
			export_id: replyId.nullable().nullish(),
			export_integration_type_id: replyId.nullable().nullish(),
			export_url: z.string().nullable().nullish(),
			exported: z.boolean().nullish(),
			exported_at: z.string().nullable().nullish(),
			external_payment_id: replyId.nullable().nullish(),
			invoiced: z.boolean().nullish(),
			line_items_count: z.union([z.number(), z.string()]).nullish(),
			markup: z.string().nullish(),
			name: z.string().nullable().nullish(),
			paid_on: z.string().nullable().nullish(),
			pay_on: z.string().nullable().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			profit: z.union([z.number(), z.string()]).nullish(),
			profit_default: z.union([z.number(), z.string()]).nullish(),
			profit_normalized: z.union([z.number(), z.string()]).nullish(),
			quantity: z.string().nullable().nullish(),
			quantity_received: z.string().nullable().nullish(),
			recognized_revenue: z.union([z.number(), z.string()]).nullish(),
			recognized_revenue_default: z.union([z.number(), z.string()]).nullish(),
			recognized_revenue_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			reimbursable: z.boolean().nullable().nullish(),
			reimbursed_on: z.string().nullable().nullish(),
			rejected: z.boolean().nullish(),
			rejected_at: z.string().nullable().nullish(),
			rejected_reason: z.string().nullable().nullish(),
			tax_inclusion: z.boolean().nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount_default: z.union([z.number(), z.string()]).nullish(),
			total_amount_normalized: z.union([z.number(), z.string()]).nullish(),
			total_amount_with_tax: z.union([z.number(), z.string()]).nullish(),
			total_amount_with_tax_default: z
				.union([z.number(), z.string()])
				.nullish(),
			total_amount_with_tax_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			updated_at: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ExpenseRecord extends z.output<typeof expenseRecordShape> {}
const expenseRecord: z.ZodType<ExpenseRecord> = expenseRecordShape;
const billRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			date: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
			due_date: z.string().nullable().nullish(),
			invoice_number: z.string().nullable().nullish(),
			total_cost: z.union([z.number(), z.string()]).nullish(),
			total_cost_default: z.union([z.number(), z.string()]).nullish(),
			total_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			total_received: z.union([z.number(), z.string()]).nullish(),
			total_received_default: z.union([z.number(), z.string()]).nullish(),
			total_received_normalized: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface BillRecord extends z.output<typeof billRecordShape> {}
const billRecord: z.ZodType<BillRecord> = billRecordShape;
const purchaseOrderRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			delivery_on: z.string().nullable().nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			export_id: replyId.nullable().nullish(),
			export_integration_type_id: replyId.nullable().nullish(),
			export_url: z.string().nullable().nullish(),
			exported: z.boolean().nullish(),
			exported_at: z.string().nullable().nullish(),
			footer: z.string().nullish(),
			footer_interpolated: z.string().nullish(),
			issued_on: z.string().nullable().nullish(),
			note: z.string().nullish(),
			note_interpolated: z.string().nullish(),
			number: z.string().nullable().nullish(),
			payment_status_id: replyId.nullable().nullish(),
			received_on: z.string().nullable().nullish(),
			sent_on: z.string().nullable().nullish(),
			status_id: replyId.nullable().nullish(),
			subject: z.string().nullable().nullish(),
			total_cost: z.union([z.number(), z.string()]).nullish(),
			total_cost_default: z.union([z.number(), z.string()]).nullish(),
			total_cost_normalized: z.union([z.number(), z.string()]).nullish(),
			total_cost_with_tax: z.union([z.number(), z.string()]).nullish(),
			total_cost_with_tax_default: z.union([z.number(), z.string()]).nullish(),
			total_cost_with_tax_normalized: z
				.union([z.number(), z.string()])
				.nullish(),
			total_received: z.union([z.number(), z.string()]).nullish(),
			total_received_default: z.union([z.number(), z.string()]).nullish(),
			total_received_normalized: z.union([z.number(), z.string()]).nullish(),
		})
		.nullish(),
	relationships,
});
export interface PurchaseOrderRecord
	extends z.output<typeof purchaseOrderRecordShape> {}
const purchaseOrderRecord: z.ZodType<PurchaseOrderRecord> =
	purchaseOrderRecordShape;
const bookingRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			approved: z.boolean().nullish(),
			approved_at: z.string().nullable().nullish(),
			autotracking: z.boolean().nullable().nullish(),
			booking_method_id: replyId.nullable().nullish(),
			canceled: z.boolean().nullish(),
			canceled_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z.json().nullish(),
			draft: z.boolean().nullable().nullish(),
			ended_on: z.string().nullable().nullish(),
			external_id: replyId.nullable().nullish(),
			hours: z.union([z.number(), z.string()]).nullable().nullish(),
			last_activity_at: z.string().nullable().nullish(),
			note: z.string().nullable().nullish(),
			people_custom_fields: z.record(z.string(), z.json()).nullable().nullish(),
			percentage: z.union([z.number(), z.string()]).nullable().nullish(),
			rejected: z.boolean().nullish(),
			rejected_at: z.string().nullable().nullish(),
			rejected_reason: z.string().nullable().nullish(),
			stage_type: z.union([z.number(), z.string()]).nullable().nullish(),
			started_on: z.string().nullable().nullish(),
			time: z.union([z.number(), z.string()]).nullable().nullish(),
			total_time: z.union([z.number(), z.string()]).nullish(),
			total_working_days: z
				.union([z.number(), z.string()])
				.nullable()
				.nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface BookingRecord extends z.output<typeof bookingRecordShape> {}
const bookingRecord: z.ZodType<BookingRecord> = bookingRecordShape;
const resourceRequestRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			booking_method_id: replyId.nullable().nullish(),
			canceled_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullish(),
			currency_normalized: z.string().nullish(),
			custom_fields: z.json().nullish(),
			ended_on: z.string().nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			exchange_rate_normalized: z.string().nullable().nullish(),
			fields: z
				.looseObject({
					tags: z.array(z.string().nullable()).nullish(),
					job_title: z.string().nullish(),
					preferred_person_ids: z.array(replyId.nullable()).nullish(),
					service_type_ids: z.array(replyId.nullable()).nullish(),
					subsidiary_id: replyId.nullish(),
					team_ids: z.array(replyId.nullable()).nullish(),
					job_role_id: replyId.nullish(),
				})
				.nullish(),
			max_cost_per_hour: z.union([z.number(), z.string()]).nullish(),
			max_cost_per_hour_default: z.union([z.number(), z.string()]).nullish(),
			max_cost_per_hour_normalized: z.union([z.number(), z.string()]).nullish(),
			note: z.string().nullable().nullish(),
			percentage: z.union([z.number(), z.string()]).nullable().nullish(),
			rejected_reason: z.string().nullable().nullish(),
			resolved_at: z.string().nullable().nullish(),
			started_on: z.string().nullish(),
			status: z.string().nullable().nullish(),
			time: z.union([z.number(), z.string()]).nullable().nullish(),
			time_to_close: z.union([z.number(), z.string()]).nullable().nullish(),
			title: z.string().nullable().nullish(),
			total_time: z.union([z.number(), z.string()]).nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface ResourceRequestRecord
	extends z.output<typeof resourceRequestRecordShape> {}
const resourceRequestRecord: z.ZodType<ResourceRequestRecord> =
	resourceRequestRecordShape;
const eventRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			external_id: replyId.nullable().nullish(),
			absence_type: z.string().nullish(),
			archived_at: z.string().nullable().nullish(),
			color_id: replyId.nullable().nullish(),
			description: z.string().nullable().nullish(),
			event_type_id: replyId.nullable().nullish(),
			half_day_bookings: z.boolean().nullable().nullish(),
			icon_id: replyId.nullable().nullish(),
			limitation_type_id: replyId.nullish(),
			name: z.string().nullable().nullish(),
			sync_personal_integrations: z.boolean().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface EventRecord extends z.output<typeof eventRecordShape> {}
const eventRecord: z.ZodType<EventRecord> = eventRecordShape;
const entitlementRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			allocated: z.string().nullish(),
			end_date: z.string().nullable().nullish(),
			note: z.string().nullable().nullish(),
			pending: z.string().nullish(),
			start_date: z.string().nullable().nullish(),
			used: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface EntitlementRecord
	extends z.output<typeof entitlementRecordShape> {}
const entitlementRecord: z.ZodType<EntitlementRecord> = entitlementRecordShape;
const jobRoleRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			archived_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface JobRoleRecord extends z.output<typeof jobRoleRecordShape> {}
const jobRoleRecord: z.ZodType<JobRoleRecord> = jobRoleRecordShape;
const holidayCalendarRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			autogenerate_holidays: z.boolean().nullable().nullish(),
			country: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface HolidayCalendarRecord
	extends z.output<typeof holidayCalendarRecordShape> {}
const holidayCalendarRecord: z.ZodType<HolidayCalendarRecord> =
	holidayCalendarRecordShape;
const holidayRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			date: z.string().nullable().nullish(),
			name: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface HolidayRecord extends z.output<typeof holidayRecordShape> {}
const holidayRecord: z.ZodType<HolidayRecord> = holidayRecordShape;
const salaryRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			alternating_hours: z.boolean().nullish(),
			cost: z.union([z.number(), z.string()]).nullish(),
			cost_default: z.union([z.number(), z.string()]).nullish(),
			cost_normalized: z.union([z.number(), z.string()]).nullish(),
			currency: z.string().nullable().nullish(),
			currency_default: z.string().nullable().nullish(),
			currency_normalized: z.string().nullable().nullish(),
			default_salary: z.boolean().nullable().nullish(),
			ended_on: z.string().nullable().nullish(),
			exchange_date: z.string().nullable().nullish(),
			exchange_rate: z.string().nullable().nullish(),
			hourly_rate: z.union([z.number(), z.string()]).nullish(),
			hourly_rate_default: z.union([z.number(), z.string()]).nullish(),
			hourly_rate_normalized: z.union([z.number(), z.string()]).nullish(),
			note: z.string().nullable().nullish(),
			overhead: z.boolean().nullable().nullish(),
			salary_type_id: replyId.nullish(),
			started_on: z.string().nullish(),
			working_hours: z
				.array(z.union([z.number(), z.string()]).nullable())
				.nullish(),
		})
		.nullish(),
	relationships,
});
export interface SalaryRecord extends z.output<typeof salaryRecordShape> {}
const salaryRecord: z.ZodType<SalaryRecord> = salaryRecordShape;
const surveyRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			anonymous_responses: z.boolean().nullish(),
			description_html: z.string().nullable().nullish(),
			title_html: z.string().nullable().nullish(),
			description: z.string().nullable().nullish(),
			allow_another_response: z.boolean().nullish(),
			thank_you_message: z.string().nullable().nullish(),
			thank_you_title: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			public_uuid: z.string().nullable().nullish(),
			submission_access: z.string().nullish(),
			title: z.string().nullable().nullish(),
			updated_at: z.string().nullish(),
			cover_image_position_x: z.union([z.number(), z.string()]).nullish(),
			cover_image_position_y: z.union([z.number(), z.string()]).nullish(),
			cover_image_url: z.string().nullable().nullish(),
			cover_image_zoom: z.union([z.number(), z.string()]).nullish(),
			logo_url: z.string().nullable().nullish(),
			theme_color: z.string().nullable().nullish(),
			theme_font: z.string().nullable().nullish(),
			theme_mode: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface SurveyRecord extends z.output<typeof surveyRecordShape> {}
const surveyRecord: z.ZodType<SurveyRecord> = surveyRecordShape;
const surveyFieldRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			description_html: z.string().nullable().nullish(),
			name_html: z.string().nullable().nullish(),
			description: z.string().nullable().nullish(),
			aggregation_type_id: replyId.nullable().nullish(),
			archived_at: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			customizable_type: z.string().nullish(),
			data_type_id: replyId.nullish(),
			formatting_type_id: replyId.nullable().nullish(),
			global: z.boolean().nullable().nullish(),
			name: z.string().nullish(),
			position: z.union([z.number(), z.string()]).nullable().nullish(),
			quick_add_enabled: z.boolean().nullable().nullish(),
			required: z.boolean().nullish(),
			sensitive: z.boolean().nullable().nullish(),
			show_in_add_edit_views: z.boolean().nullable().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface SurveyFieldRecord
	extends z.output<typeof surveyFieldRecordShape> {}
const surveyFieldRecord: z.ZodType<SurveyFieldRecord> = surveyFieldRecordShape;
const surveyResponseRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			survey_fields: z.record(z.string(), z.json()).nullable().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface SurveyResponseRecord
	extends z.output<typeof surveyResponseRecordShape> {}
const surveyResponseRecord: z.ZodType<SurveyResponseRecord> =
	surveyResponseRecordShape;
const notificationRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			agent_session_status: z.string().nullable().nullish(),
			changeset: z.array(z.record(z.string(), z.json())).nullish(),
			dismissed: z.boolean().nullish(),
			excerpt: z.string().nullable().nullish(),
			first_unread_activity_id: replyId.nullable().nullish(),
			important: z.boolean().nullish(),
			last_action_at: z.string().nullable().nullish(),
			made_by_automation: z.boolean().nullable().nullish(),
			mention: z.boolean().nullish(),
			new_activities_count: z.union([z.number(), z.string()]).nullish(),
			parent_id: replyId.nullable().nullish(),
			parent_title: z.string().nullable().nullish(),
			parent_type: z.string().nullable().nullish(),
			read: z.boolean().nullish(),
			root_id: replyId.nullable().nullish(),
			root_type: z.string().nullable().nullish(),
			target_id: replyId.nullish(),
			target_label: z.string().nullish(),
			target_title: z.string().nullable().nullish(),
			target_type: z.string().nullish(),
			title: z.string().nullish(),
		})
		.nullish(),
	relationships,
});
export interface NotificationRecord
	extends z.output<typeof notificationRecordShape> {}
const notificationRecord: z.ZodType<NotificationRecord> =
	notificationRecordShape;
const webhookRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			custom_headers: z.record(z.string(), z.json()).nullable().nullish(),
			deactivated_at: z.string().nullable().nullish(),
			event_id: replyId.nullable().nullish(),
			name: z.string().nullable().nullish(),
			retry_attempts: z.union([z.number(), z.string()]).nullable().nullish(),
			state_id: replyId.nullable().nullish(),
			target_url: z.string().nullable().nullish(),
			test: z.boolean().nullable().nullish(),
			type_id: replyId.nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface WebhookRecord extends z.output<typeof webhookRecordShape> {}
const webhookRecord: z.ZodType<WebhookRecord> = webhookRecordShape;
const webhookLogRecordShape = z.looseObject({
	id: identifier,
	type: z.string(),
	attributes: z
		.looseObject({
			created_at: z.string().nullish(),
			payload: z.record(z.string(), z.json()).nullish(),
			retry_attempt: z.union([z.number(), z.string()]).nullable().nullish(),
			retry_job_id: replyId.nullable().nullish(),
			status_code: z.union([z.number(), z.string()]).nullable().nullish(),
			target_url: z.string().nullable().nullish(),
		})
		.nullish(),
	relationships,
});
export interface WebhookLogRecord
	extends z.output<typeof webhookLogRecordShape> {}
const webhookLogRecord: z.ZodType<WebhookLogRecord> = webhookLogRecordShape;
// Replies hide keys in an address with ***. Saved back, that would replace the working address.
const masked = (value: string) => {
	try {
		const url = new URL(value);
		return [url.password, ...url.searchParams.values()].some(
			(part) => decodeURIComponent(part) === '***',
		);
	} catch {
		return false;
	}
};
const hiddenPart = 'A reply hid part of this. Send the full value';

export const productiveEndpointInputSchemas = {
	'projects.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: parent_company_id, archived_at, subsidiary_id, budget_id, company_id, cost, created_at, custom_fields, estimated_time, for_tracking, full_query, id, name, number, pending_invoicing, person_id, profit, profit_margin, project_color, project_id, project_number, project_type, query, responsible_id, revenue, status, template, total_worked_time, worked_time, workflow_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: archived_at, company_name, created_at, custom_fields, last_activity_at, name, number, project_number.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, project_manager, last_actor, workflow, import, subsidiary, custom_field_people, custom_field_attachments, project_milestones, memberships, template_object.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'projects.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, project_manager, last_actor, workflow, import, subsidiary, custom_field_people, custom_field_attachments, project_milestones, memberships, template_object.',
			),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			custom_fields: customFields.optional(),
			description: z.string().optional(),
			name: z.string().max(255).describe('Project name.'),
			page_custom_fields_ids: z
				.array(identifier)
				.optional()
				.describe(
					'Ordered list of custom field IDs enabled for pages in this project.',
				),
			page_custom_fields_positions: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Display position order for page custom fields in this project.',
				),
			preferences: z
				.record(z.string(), z.json())
				.optional()
				.describe('Project-level display and behavior preferences.'),
			project_color_id: identifier
				.optional()
				.describe('Display color ID for the project.'),
			project_type_id: z
				.union([z.literal(1), z.literal(2)])
				.describe(
					'Whether this project is internal overhead (1) or billable client work (2).',
				),
			tag_colors: z
				.record(z.string(), z.json())
				.optional()
				.describe('Color mappings for project tags, keyed by tag name.'),
			task_custom_fields_ids: z
				.array(identifier)
				.optional()
				.describe(
					'Ordered list of custom field IDs enabled for tasks in this project.',
				),
			task_custom_fields_positions: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Display position order for task custom fields in this project.',
				),
			company_id: identifier
				.nullable()
				.optional()
				.describe('The client company linked to this project.'),
			project_manager_id: identifier.describe(
				'The project manager responsible for this project.',
			),
			subsidiary_id: identifier.nullable().optional(),
			workflow_id: identifier.describe(
				'The task workflow used in this project.',
			),
		}),
	}),
	'projects.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				custom_fields: customFields.optional(),
				description: z.string().optional(),
				name: z.string().max(255).optional().describe('Name of the project.'),
				page_custom_fields_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Ordered list of custom field IDs enabled for pages in this project.',
					),
				page_custom_fields_positions: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Display position order for page custom fields in this project.',
					),
				preferences: z
					.record(z.string(), z.json())
					.optional()
					.describe('Project-level display and behavior preferences.'),
				project_color_id: identifier
					.optional()
					.describe('Display color ID for the project.'),
				project_type_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe(
						'Whether this project is internal overhead (1) or billable client work (2).',
					),
				tag_colors: z
					.record(z.string(), z.json())
					.optional()
					.describe('Color mappings for project tags, keyed by tag name.'),
				task_custom_fields_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Ordered list of custom field IDs enabled for tasks in this project.',
					),
				task_custom_fields_positions: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Display position order for task custom fields in this project.',
					),
				company_id: identifier
					.nullable()
					.optional()
					.describe('The client company linked to this project.'),
				project_manager_id: identifier
					.optional()
					.describe('The project manager responsible for this project.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'projects.remove': z.strictObject({ id: segment }),
	'projects.archive': z.strictObject({ id: segment }),
	'projects.restore': z.strictObject({ id: segment }),
	'projects.changeWorkflow': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				map: z
					.record(z.string(), z.union([z.string(), z.number().int()]))
					.optional()
					.describe(
						'Maps each status of the current workflow to a status of the new one, by ID. Must cover every status of the current workflow.',
					),
				workflow_id: identifier
					.optional()
					.describe('The task workflow used in this project.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'projects.copy': z.strictObject({
		body: z.strictObject({
			copy_as_template: z
				.boolean()
				.optional()
				.describe(
					'When `true`, the new project is saved as a project template.',
				),
			copy_assignees: z
				.boolean()
				.optional()
				.describe(
					'Copies the assignees of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`, and `copy_memberships`.',
				),
			copy_automations: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's automations, except multi-project automations.",
				),
			copy_budgets: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's budgets. Requires the permission to manage budgets when the source has budgets.",
				),
			copy_closed_tasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed tasks of the copied task lists. Requires `copy_task_lists`.',
				),
			copy_custom_fields: z
				.boolean()
				.optional()
				.describe(
					'Copies the custom fields enabled on the source project and their values.',
				),
			copy_dashboards: z
				.boolean()
				.optional()
				.describe("Copies the source project's dashboards."),
			copy_date: z
				.boolean()
				.optional()
				.describe(
					'Copies the start and due dates of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_deals: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's deals. Ignored for internal projects. Requires the permission to manage deals when the source has deals.",
				),
			copy_estimate: z
				.boolean()
				.optional()
				.describe(
					'Copies the estimates of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_folders: z
				.boolean()
				.optional()
				.describe("Copies the source project's folders."),
			copy_memberships: z
				.boolean()
				.optional()
				.describe("Copies the source project's members."),
			copy_notes: z
				.boolean()
				.optional()
				.describe("Copies the source project's docs that you can see."),
			copy_open_tasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the open tasks of the copied task lists. Requires `copy_task_lists`.',
				),
			copy_project_milestones: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's milestones. Ignored when copying as a template or from a template.",
				),
			copy_repeat: z
				.boolean()
				.optional()
				.describe(
					'Copies the repeat schedules of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_surveys: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's forms that you can see, without their responses.",
				),
			copy_tags: z
				.boolean()
				.optional()
				.describe(
					'Copies the tags of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_attachments: z
				.boolean()
				.optional()
				.describe(
					'Copies the attachments of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_closed_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed subtasks of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_closed_todos: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed todos of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_comments: z
				.boolean()
				.optional()
				.describe(
					'Copies the comments on the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_dependencies: z
				.boolean()
				.optional()
				.describe(
					'Copies the blocking, waiting-on and linked dependencies of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_description: z
				.boolean()
				.optional()
				.describe(
					'Copies the descriptions of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_lists: z
				.boolean()
				.optional()
				.describe(
					'Copies the task lists of the copied folders. Requires `copy_folders`.',
				),
			copy_task_open_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the open subtasks of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_open_todos: z
				.boolean()
				.optional()
				.describe(
					'Copies the open todos of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_subscribers: z
				.boolean()
				.optional()
				.describe(
					'Copies the subscribers of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`, and `copy_memberships`.',
				),
			copy_task_templates: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's task templates. Requires `copy_open_tasks` or `copy_closed_tasks`.",
				),
			copy_views: z
				.boolean()
				.optional()
				.describe(
					"Copies the source project's views (its tabs), keeping their order.",
				),
			custom_fields: customFields.optional(),
			description: z.string().optional(),
			name: z.string().max(255).describe('Name of the new project.'),
			placeholder_map: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					"Values for the source project's placeholders, keyed by placeholder ID: a person ID for a person placeholder, a date for a date placeholder.",
				),
			project_color_id: identifier
				.optional()
				.describe('Display color ID for the project.'),
			project_type_id: z
				.union([z.literal(1), z.literal(2)])
				.describe(
					'Whether this project is internal overhead (1) or billable client work (2).',
				),
			subsidiary_id: identifier.nullable().optional(),
			company_id: identifier
				.nullable()
				.optional()
				.describe('The client company linked to this project.'),
			project_manager_id: identifier
				.optional()
				.describe('The project manager responsible for this project.'),
			template_id: identifier.describe('Whether this project is a template.'),
		}),
	}),
	'projects.subscribe': z.strictObject({ id: segment }),
	'projects.unsubscribe': z.strictObject({ id: segment }),
	'tasks.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: bookable_after, bookable_before, template_id, trackable_by_person_id, booked_time, description, future_booked_time, left_to_schedule_time, net_unplanned_time, level, root_task_id, tags, after, assignee_id, before, billable_time, closed_after, closed_at, closed_before, company_id, created_at, creator_id, custom_fields, date_range, dependency_type, due_date, due_date_after, due_date_before, due_date_new, due_date_on, folder_id, folder_name, folder_status, full_query, id, initial_estimate, last_activity, last_activity_after, last_activity_before, last_actor_id, overdue_status, parent_task_id, person_type, project_id, project_manager_id, project_type, public_access, query, query_extended, remaining_time, repeating, service_id, start_date, start_date_after, start_date_before, status, subscriber_id, subtask, task_list_id, task_list_name, task_list_status, task_number, task_type and more.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: assignee_name, billable_time, closed_at, company_name, created_at, creator_name, custom_fields, due_date, folder_name, folder_position, id, initial_estimate, last_activity, last_activity_at, last_actor_name, number, placement, project_name, remaining_time, start_date, task_list_name, task_list_position, task_number, title, updated_at, worked_time, workflow_status_name, workflow_status_position.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, creator, assignee, last_actor, task_list, parent_task, root_task, workflow_status, service, repeated_task, template_object, attachments, custom_field_people, custom_field_attachments, placeholder_usages, todos, subtasks, task_dependencies.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		after: z
			.literal('')
			.optional()
			.describe(
				'Send an empty text to read the whole list, then follow links.next with nextLink. Not together with page.',
			),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'tasks.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, creator, assignee, last_actor, task_list, parent_task, root_task, workflow_status, service, repeated_task, template_object, attachments, custom_field_people, custom_field_attachments, placeholder_usages, todos, subtasks, task_dependencies.',
			),
	}),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			due_time: z
				.string()
				.nullable()
				.optional()
				.describe('Time of day for the due date deadline (HH:MM format).'),
			custom_fields: customFields.optional(),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Description of the task, as HTML.'),
			due_date: day
				.nullable()
				.optional()
				.describe('Date by which the task should be completed.'),
			initial_estimate: z
				.number()
				.int()
				.max(999999)
				.nullable()
				.optional()
				.describe(
					'Originally forecasted time needed to complete the task, in minutes.',
				),
			remaining_time: z
				.number()
				.int()
				.max(999999)
				.nullable()
				.optional()
				.describe(
					'Current projection of time still needed, decreases as time is tracked or can be adjusted manually.',
				),
			repeat_on_date: day
				.nullable()
				.optional()
				.describe('Specific date for date-based recurring tasks.'),
			repeat_on_interval: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'How frequently the task repeats (e.g. daily, weekly, monthly).',
				),
			repeat_on_monthday: z
				.union([z.number().int(), z.array(z.number().int())])
				.nullable()
				.optional()
				.describe('Day of the month for monthly recurring tasks.'),
			repeat_on_weekday: z
				.array(z.number().int().min(1).max(7))
				.optional()
				.describe(
					'Array of ISO weekday IDs (1..7) on which a recurring task fires. Example: `[1, 3, 5]` for Mondays, Wednesdays, and Fridays.',
				),
			repeat_schedule_id: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.nullable()
				.optional()
				.describe(
					'ID of the repeat schedule if this task recurs on a regular interval.',
				),
			skip_reposition: z
				.boolean()
				.optional()
				.describe(
					'If true, skips reordering of other tasks when placing this one.',
				),
			start_date: day
				.nullable()
				.optional()
				.describe('Date when work on the task is planned to begin.'),
			tag_list: z
				.array(z.string())
				.optional()
				.describe('Tags applied to this task.'),
			title: z.string().max(140).describe('Descriptive name of the task.'),
			type_id: z
				.union([z.literal(1), z.literal(3)])
				.nullable()
				.optional()
				.describe('Whether the task is a regular task or a key task.'),
			service_id: identifier
				.nullable()
				.optional()
				.describe(
					'The budget service linked to this task for time tracking and billing.',
				),
			subscriber_ids: z
				.array(identifier)
				.optional()
				.describe('People who get updates about it.'),
			task_list_id: identifier.describe('The task list it belongs to.'),
			workflow_status_id: identifier.describe('From workflowStatuses.list.'),
			assignee_id: identifier
				.nullable()
				.optional()
				.describe('The person assigned to this task.'),
			attachment_ids: z
				.array(identifier)
				.optional()
				.describe('Files attached to this task.'),
			parent_task_id: identifier
				.nullable()
				.optional()
				.describe('The parent task if this is a subtask.'),
			project_id: identifier.describe('The project this task belongs to.'),
		}),
	}),
	'tasks.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				custom_fields: customFields.optional(),
				description: z
					.string()
					.nullable()
					.optional()
					.describe('Description of the task, as HTML.'),
				due_date: day
					.nullable()
					.optional()
					.describe(
						'Date the task is due. Required when `start_date` or `due_time` is set.',
					),
				due_time: z
					.string()
					.nullable()
					.optional()
					.describe('Time of day the task is due.'),
				initial_estimate: z
					.number()
					.int()
					.max(999999)
					.nullable()
					.optional()
					.describe('Estimated time for the task, in minutes.'),
				remaining_time: z
					.number()
					.int()
					.max(999999)
					.nullable()
					.optional()
					.describe('Time still needed to finish the task, in minutes.'),
				repeat_on_date: day
					.nullable()
					.optional()
					.describe('Date a yearly repeat falls on.'),
				repeat_on_interval: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Repeat every N periods of the schedule, e.g. `2` with a weekly schedule repeats every two weeks.',
					),
				repeat_on_monthday: z
					.union([z.number().int(), z.array(z.number().int())])
					.nullable()
					.optional()
					.describe('Day of the month a monthly repeat falls on.'),
				repeat_on_weekday: z
					.array(z.number().int().min(1).max(7))
					.optional()
					.describe(
						'Array of ISO weekday IDs (1..7) on which a recurring task fires. Example: `[1, 3, 5]` for Mondays, Wednesdays, and Fridays.',
					),
				repeat_schedule_id: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.nullable()
					.optional()
					.describe(
						'How often the task repeats. Send `null` to stop it repeating.',
					),
				skip_reposition: z
					.boolean()
					.optional()
					.describe(
						'If true, skips reordering of other tasks when placing this one.',
					),
				start_date: day
					.nullable()
					.optional()
					.describe(
						'Date work on the task starts. Must be on or before `due_date`.',
					),
				tag_list: z
					.array(z.string())
					.optional()
					.describe(
						'Tags applied to this task. The list may replace the one that is there, so send every entry.',
					),
				title: z.string().max(140).optional().describe('Title of the task.'),
				type_id: z
					.union([z.literal(1), z.literal(3)])
					.nullable()
					.optional()
					.describe('Whether the task is a regular task or a key task.'),
				service_id: identifier
					.nullable()
					.optional()
					.describe(
						'The budget service linked to this task for time tracking and billing.',
					),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'People who get updates about it. The list may replace the one that is there, so send every entry.',
					),
				workflow_status_id: identifier
					.optional()
					.describe('From workflowStatuses.list.'),
				assignee_id: identifier
					.nullable()
					.optional()
					.describe('The person assigned to this task.'),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Files attached to this task. The list may replace the one that is there, so send every entry.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tasks.remove': z.strictObject({ id: segment }),
	'tasks.move': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				task_list_id: identifier
					.nullable()
					.optional()
					.describe('The task list it belongs to.'),
				parent_task_id: identifier
					.nullable()
					.optional()
					.describe('The parent task if this is a subtask.'),
				project_id: identifier
					.optional()
					.describe('The project this task belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tasks.setPrivacy': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				private: z
					.boolean()
					.optional()
					.describe(
						'Whether this task is visible only to project members (not shared via public links).',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tasks.reposition': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				move_after_id: identifier
					.nullable()
					.optional()
					.describe(
						'Place the task directly after the task with this ID. When both `move_before_id` and `move_after_id` are passed, the task is placed between them.',
					),
				move_before_id: identifier
					.nullable()
					.optional()
					.describe('Place the task directly before the task with this ID.'),
				subtask: z
					.boolean()
					.optional()
					.describe(
						"When `true`, reorder within the parent task's subtask order instead of within the task list. Defaults to `false`.",
					),
			})
			.optional(),
	}),
	'tasks.moveDependent': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				days_count: z
					.number()
					.int()
					.optional()
					.describe(
						'Signed integer — number of **working days** to shift the task and its blocking-dependent tasks. Positive values shift forward; negative values shift backward. `0` is a no-op.',
					),
				skip_root_task: z
					.boolean()
					.optional()
					.describe(
						'When `true`, only the dependent tasks are shifted and the root task remains in place. Defaults to `false`.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tasks.copy': z.strictObject({
		body: z.strictObject({
			copy_as_task_template: z
				.boolean()
				.optional()
				.describe(
					'When `true`, the copy is saved as a reusable task template. Requires the permission to manage projects.',
				),
			copy_assignee: z.boolean().optional().describe('Copies the assignee.'),
			copy_attachments: z
				.boolean()
				.optional()
				.describe('Copies the attachments.'),
			copy_closed_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed subtasks; the same `copy_*` flags apply to them.',
				),
			copy_closed_todos: z
				.boolean()
				.optional()
				.describe('Copies the closed todos.'),
			copy_comments: z.boolean().optional().describe('Copies the comments.'),
			copy_custom_fields: z
				.boolean()
				.optional()
				.describe('Copies the custom field values.'),
			copy_date: z
				.boolean()
				.optional()
				.describe('Copies the start and due dates.'),
			copy_description: z
				.boolean()
				.optional()
				.describe('Copies the description.'),
			copy_estimate: z.boolean().optional().describe('Copies the estimates.'),
			copy_open_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the open subtasks; the same `copy_*` flags apply to them.',
				),
			copy_open_todos: z
				.boolean()
				.optional()
				.describe('Copies the open todos.'),
			copy_repeat: z
				.boolean()
				.optional()
				.describe('Copies the repeat schedule.'),
			copy_subscribers: z
				.boolean()
				.optional()
				.describe('Copies the subscribers.'),
			copy_tags: z.boolean().optional().describe('Copies the tags.'),
			copy_task_dependencies: z
				.boolean()
				.optional()
				.describe(
					'Copies the blocking, waiting-on and linked dependencies. Not allowed with `copy_as_task_template`.',
				),
			private: z
				.boolean()
				.describe(
					'Whether this task is visible only to project members (not shared via public links).',
				),
			template_description: z
				.string()
				.optional()
				.describe(
					'Description of the task template. Used with `copy_as_task_template`.',
				),
			title: z.string().describe('Descriptive name of the task.'),
			parent_task_id: identifier
				.optional()
				.describe('The parent task if this is a subtask.'),
			project_id: identifier.describe('The project this task belongs to.'),
			task_list_id: identifier
				.nullable()
				.optional()
				.describe('The task list it belongs to.'),
			template_id: identifier.describe('Return only template tasks.'),
			workflow_status_id: identifier.describe('From workflowStatuses.list.'),
		}),
	}),
	'taskLists.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: folder_id, id, project_id, query, restorable, status.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: company_name, folder_name, project_name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, folder.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'taskLists.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, folder.',
			),
	}),
	'taskLists.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255).describe('The name of this task list.'),
			position: z
				.number()
				.int()
				.optional()
				.describe('The sort position of this task list within its project.'),
			folder_id: identifier.describe('The folder this task list belongs to.'),
			project_id: identifier.describe('The project this task list belongs to.'),
		}),
	}),
	'taskLists.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().max(255).optional().describe('Name of the task list.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('The sort position of this task list within its project.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'taskLists.archive': z.strictObject({ id: segment }),
	'taskLists.restore': z.strictObject({ id: segment }),
	'taskLists.reposition': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				move_after_id: identifier
					.nullable()
					.optional()
					.describe(
						'Place the task list directly after the task list with this ID. When both `move_before_id` and `move_after_id` are given, the task list is placed between them.',
					),
				move_before_id: identifier
					.nullable()
					.optional()
					.describe(
						'Place the task list directly before the task list with this ID.',
					),
			})
			.optional(),
	}),
	'taskLists.move': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				map: z
					.record(z.string(), z.union([z.string(), z.number().int()]))
					.optional()
					.describe(
						'Workflow status ID mapping, required when the target project uses a different workflow than the source. Keys are source workflow status IDs, values are the target workflow status IDs to remap each task to.',
					),
				folder_id: identifier
					.optional()
					.describe('The folder this task list belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'taskLists.copy': z.strictObject({
		body: z.strictObject({
			copy_assignees: z
				.boolean()
				.optional()
				.describe(
					'Copies the assignees of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_closed_tasks: z
				.boolean()
				.optional()
				.describe("Copies the task list's closed tasks."),
			copy_custom_fields: z
				.boolean()
				.optional()
				.describe(
					'Copies the custom field values of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_date: z
				.boolean()
				.optional()
				.describe(
					'Copies the start and due dates of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_estimate: z
				.boolean()
				.optional()
				.describe(
					'Copies the estimates of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_open_tasks: z
				.boolean()
				.optional()
				.describe("Copies the task list's open tasks."),
			copy_repeat: z
				.boolean()
				.optional()
				.describe(
					'Copies the repeat schedules of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_tags: z
				.boolean()
				.optional()
				.describe(
					'Copies the tags of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_attachments: z
				.boolean()
				.optional()
				.describe(
					'Copies the attachments of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_closed_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed subtasks of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_closed_todos: z
				.boolean()
				.optional()
				.describe(
					'Copies the closed todos of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_comments: z
				.boolean()
				.optional()
				.describe(
					'Copies the comments on the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_dependencies: z
				.boolean()
				.optional()
				.describe(
					'Copies the blocking, waiting-on and linked dependencies of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_description: z
				.boolean()
				.optional()
				.describe(
					'Copies the descriptions of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_open_subtasks: z
				.boolean()
				.optional()
				.describe(
					'Copies the open subtasks of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_open_todos: z
				.boolean()
				.optional()
				.describe(
					'Copies the open todos of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			copy_task_subscribers: z
				.boolean()
				.optional()
				.describe(
					'Copies the subscribers of the copied tasks. Requires `copy_open_tasks` or `copy_closed_tasks`.',
				),
			name: z.string().max(255).describe('Name of the new task list.'),
			folder_id: identifier.describe('The folder this task list belongs to.'),
			project_id: identifier.describe('The project this task list belongs to.'),
			template_id: identifier,
		}),
	}),
	'folders.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, project_id, query, status.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, project.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'folders.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, project.'),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({
			hidden: z
				.boolean()
				.optional()
				.describe(
					'Whether the folder is hidden from client users. Clients cannot see a hidden folder or its contents; internal project members are unaffected.',
				),
			name: z.string().max(255).describe('The display name of this folder.'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'The integer sort position of this folder within its project.',
				),
			project_id: identifier
				.optional()
				.describe('The project this folder belongs to.'),
		}),
	}),
	'folders.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z.string().max(255).optional().describe('Name of the folder.'),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'The integer sort position of this folder within its project.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'folders.archive': z.strictObject({ id: segment }),
	'folders.restore': z.strictObject({ id: segment }),
	'folders.setVisibility': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether the folder is hidden from client users. Clients cannot see a hidden folder or its contents; internal project members are unaffected.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'folders.reposition': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				move_after_id: identifier
					.nullable()
					.optional()
					.describe(
						'Place the folder directly after the folder with this ID. When both move_before_id and move_after_id are passed, the folder is placed between them.',
					),
				move_before_id: identifier
					.nullable()
					.optional()
					.describe(
						'Place the folder directly before the folder with this ID.',
					),
			})
			.optional(),
	}),
	'folders.move': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				map: z
					.record(z.string(), z.union([z.string(), z.number().int()]))
					.optional()
					.describe(
						'Workflow status ID mapping, required when the target project uses a different workflow than the source. Keys are source workflow status IDs, values are target workflow status IDs; the map must cover every status in the source workflow.',
					),
				project_id: identifier
					.optional()
					.describe('The project this folder belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'taskDependencies.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, deleted_at, dependent_task_id, id, project_id, task_id, type_id, updated_at, updater_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, task, dependent_task, reverse_dependency.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'taskDependencies.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, task, dependent_task, reverse_dependency.',
			),
	}),
	'taskDependencies.create': z.strictObject({
		body: z.strictObject({
			type_id: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe(
					'The dependency type: 1 = blocking, 2 = waiting on, 3 = linked.',
				),
			dependent_task_id: identifier
				.optional()
				.describe(
					'The dependent task object (the task that depends on the primary task).',
				),
			task_id: identifier
				.optional()
				.describe(
					'The primary task object (the task that blocks or is linked to the dependent task).',
				),
		}),
	}),
	'taskDependencies.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				type_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'The dependency type: 1 = blocking, 2 = waiting on, 3 = linked.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'taskDependencies.remove': z.strictObject({ id: segment }),
	'todos.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: assignee_id, deal_id, due_date, id, status, task_id, todoable_type.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, assignee, deal, task.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'todos.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, assignee, deal, task.',
			),
	}),
	'todos.create': z.strictObject({
		body: z.strictObject({
			closed: z
				.boolean()
				.optional()
				.describe('Indicates whether this checklist item has been completed.'),
			description: z
				.string()
				.describe('Text of the todo — the content of the checklist item.'),
			due_date: day
				.nullable()
				.optional()
				.describe('The due date for completing this checklist item.'),
			due_time: z
				.string()
				.nullable()
				.optional()
				.describe('The specific time of day the checklist item is due.'),
			position: z
				.number()
				.int()
				.max(2147483647)
				.nullable()
				.optional()
				.describe('The display order of this todo within its parent list.'),
			assignee_id: identifier
				.nullable()
				.optional()
				.describe('The person assigned to complete this checklist item.'),
			deal_id: identifier
				.nullable()
				.optional()
				.describe(
					'The deal this checklist item belongs to, if attached to a deal.',
				),
			task_id: identifier
				.nullable()
				.optional()
				.describe('The task this todo belongs to.'),
		}),
	}),
	'todos.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				closed: z
					.boolean()
					.optional()
					.describe(
						'Indicates whether this checklist item has been completed.',
					),
				description: z
					.string()
					.optional()
					.describe('Text of the todo — the content of the checklist item.'),
				due_date: day
					.nullable()
					.optional()
					.describe('Date the todo is due. Required when `due_time` is set.'),
				due_time: z
					.string()
					.nullable()
					.optional()
					.describe('Time of day the todo is due, as `HH:MM`.'),
				position: z
					.number()
					.int()
					.max(2147483647)
					.nullable()
					.optional()
					.describe('Sort position of the todo in its list.'),
				assignee_id: identifier
					.nullable()
					.optional()
					.describe('The person assigned to complete this checklist item.'),
				deal_id: identifier
					.nullable()
					.optional()
					.describe(
						'The deal this checklist item belongs to, if attached to a deal.',
					),
				task_id: identifier
					.nullable()
					.optional()
					.describe('The task this todo belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'todos.remove': z.strictObject({ id: segment }),
	'milestones.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: after, assignee_id, before, date, id, project_id, query.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, date, id, title.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, assignee, project.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'milestones.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, assignee, project.',
			),
	}),
	'milestones.create': z.strictObject({
		body: z.strictObject({
			color_id: identifier
				.optional()
				.describe(
					"Color palette index this milestone is displayed with, the same palette as project colors. Returned as a string; defaults to the project's color on create.",
				),
			date: day.describe(
				'The day this milestone falls on (`YYYY-MM-DD`, without time or time zone).',
			),
			icon_id: identifier.describe(
				'The icon identifier displayed for this milestone. The API accepts any string — the Productive UI uses identifiers from its icon set (e.g. `icon-rocket-launch`).',
			),
			note: z
				.string()
				.max(65535)
				.nullable()
				.optional()
				.describe(
					'Optional free-text note with more detail about this milestone.',
				),
			title: z
				.string()
				.max(255)
				.describe('The name of this milestone (e.g. Beta launch).'),
			assignee_id: identifier
				.nullable()
				.optional()
				.describe('The person responsible for this milestone, if any.'),
			project_id: identifier.describe('The project this milestone belongs to.'),
		}),
	}),
	'milestones.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				color_id: identifier
					.optional()
					.describe(
						"Color palette index this milestone is displayed with, the same palette as project colors. Returned as a string; defaults to the project's color on create.",
					),
				date: day
					.optional()
					.describe(
						'The day this milestone falls on (`YYYY-MM-DD`, without time or time zone).',
					),
				icon_id: identifier
					.optional()
					.describe(
						'The icon identifier displayed for this milestone. The API accepts any string — the Productive UI uses identifiers from its icon set (e.g. `icon-rocket-launch`).',
					),
				note: z
					.string()
					.max(65535)
					.nullable()
					.optional()
					.describe(
						'Optional free-text note with more detail about this milestone.',
					),
				title: z
					.string()
					.max(255)
					.optional()
					.describe('The name of this milestone (e.g. Beta launch).'),
				assignee_id: identifier
					.nullable()
					.optional()
					.describe('The person responsible for this milestone, if any.'),
				project_id: identifier
					.optional()
					.describe('The project this milestone belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'milestones.remove': z.strictObject({ id: segment }),
	'workflows.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: subsidiary_id, id, archived, name, query.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: id, name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, workflow_statuses, subsidiary.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'workflows.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, workflow_statuses, subsidiary.',
			),
	}),
	'workflows.create': z.strictObject({
		body: z
			.strictObject({
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The display name of this workflow.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'workflows.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The display name of this workflow.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'workflows.archive': z.strictObject({ id: segment }),
	'workflows.restore': z.strictObject({ id: segment }),
	'workflowStatuses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: project_id, category_id, id, name, query, workflow_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: name, position.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, workflow.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'workflowStatuses.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, workflow.'),
	}),
	'workflowStatuses.create': z.strictObject({
		body: z
			.strictObject({
				category_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'The lifecycle category of this status: 1=Not started, 2=Started, 3=Closed.',
					),
				color_id: identifier
					.optional()
					.describe(
						'The color identifier used to visually distinguish this status.',
					),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The display name of this workflow status.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('The display order of this status within its workflow.'),
				workflow_id: identifier
					.optional()
					.describe('The workflow this status belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'workflowStatuses.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				category_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'The lifecycle category of this status: 1=Not started, 2=Started, 3=Closed.',
					),
				color_id: identifier
					.optional()
					.describe(
						'The color identifier used to visually distinguish this status.',
					),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The display name of this workflow status.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('The display order of this status within its workflow.'),
				workflow_id: identifier
					.optional()
					.describe('The workflow this status belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'workflowStatuses.remove': z.strictObject({ id: segment }),
	'comments.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: commentable_project_id, deal_id, artifact_id, id, invoice_id, whiteboard_id, budget_status, company_id, person_type, public_access, responsible_id, role_id, sales_status_id, status, status_id, discussion_id, draft, full_query, page_id, project_id, task_id, workflow_status_category_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, creator, deal, discussion, invoice, person, pinned_by, task, project, purchase_order, attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'comments.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, creator, deal, discussion, invoice, person, pinned_by, task, project, purchase_order, attachments.',
			),
	}),
	'comments.create': z.strictObject({
		body: z
			.strictObject({
				body: z.string().optional().describe('HTML.'),
				draft: z
					.boolean()
					.optional()
					.describe(
						'Whether this comment is a draft (not yet published and not visible to others).',
					),
				hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether this comment is hidden from the activity feed (moderated or removed).',
					),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe('File attachments included in this comment.'),
				company_id: identifier
					.optional()
					.describe(
						"The company this comment is associated with, if posted on a company's activity feed.",
					),
				deal_id: identifier
					.optional()
					.describe(
						"The deal this comment is associated with, if posted on a deal's activity feed.",
					),
				discussion_id: identifier
					.optional()
					.describe(
						'The discussion thread this comment belongs to, if posted in a doc discussion.',
					),
				invoice_id: identifier
					.optional()
					.describe(
						'The invoice associated with this comment, if the comment is on an invoice.',
					),
				person_id: identifier
					.optional()
					.describe('The person who authored this comment.'),
				project_id: identifier
					.optional()
					.describe(
						'The project this comment belongs to, derived from the commentable resource.',
					),
				proposal_id: identifier.optional(),
				purchase_order_id: identifier
					.optional()
					.describe(
						'The purchase order this comment belongs to, if applicable.',
					),
				resource_request_id: identifier.optional(),
				task_id: identifier
					.optional()
					.describe('The task this comment belongs to, if applicable.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'comments.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				body: z.string().optional().describe('HTML.'),
				draft: z
					.boolean()
					.optional()
					.describe(
						'Whether this comment is a draft (not yet published and not visible to others).',
					),
				hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether this comment is hidden from the activity feed (moderated or removed).',
					),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe(
						'File attachments included in this comment. The list may replace the one that is there, so send every entry.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'comments.remove': z.strictObject({ id: segment }),
	'comments.createDraft': z.strictObject({
		body: z
			.strictObject({
				body: z.string().optional().describe('HTML.'),
				hidden: z
					.boolean()
					.optional()
					.describe(
						'Whether this comment is hidden from the activity feed (moderated or removed).',
					),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe('File attachments included in this comment.'),
				company_id: identifier
					.optional()
					.describe(
						"The company this comment is associated with, if posted on a company's activity feed.",
					),
				deal_id: identifier
					.optional()
					.describe(
						"The deal this comment is associated with, if posted on a deal's activity feed.",
					),
				discussion_id: identifier
					.optional()
					.describe(
						'The discussion thread this comment belongs to, if posted in a doc discussion.',
					),
				invoice_id: identifier
					.optional()
					.describe(
						'The invoice associated with this comment, if the comment is on an invoice.',
					),
				person_id: identifier
					.optional()
					.describe('The person who authored this comment.'),
				project_id: identifier
					.optional()
					.describe(
						'The project this comment belongs to, derived from the commentable resource.',
					),
				proposal_id: identifier.optional(),
				purchase_order_id: identifier
					.optional()
					.describe(
						'The purchase order this comment belongs to, if applicable.',
					),
				resource_request_id: identifier.optional(),
				task_id: identifier
					.optional()
					.describe('The task this comment belongs to, if applicable.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'comments.addReaction': z.strictObject({
		id: segment,
		body: z
			.strictObject({ reaction: z.string().optional() })
			.refine((v) => Object.keys(v).length > 0),
	}),
	'comments.removeReaction': z.strictObject({
		id: segment,
		body: z
			.strictObject({ reaction: z.string().optional() })
			.refine((v) => Object.keys(v).length > 0),
	}),
	'comments.pin': z.strictObject({ id: segment }),
	'comments.unpin': z.strictObject({ id: segment }),
	'discussions.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: artifact_id, whiteboard_id, id, page_id, status.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, resolved_at, updated_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, page, artifact, whiteboard, creator.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'discussions.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, page, artifact, whiteboard, creator.',
			),
	}),
	'discussions.create': z.strictObject({
		body: z
			.strictObject({
				anchor: z
					.strictObject({
						end: z.number().int().min(1),
						exact: z.string().max(10000),
						prefix: z.string().max(32),
						start: z.number().int().min(0),
						suffix: z.string().max(32),
					})
					.optional(),
				excerpt: z
					.string()
					.optional()
					.describe(
						'A short text preview of the first comment or content in this discussion.',
					),
				page_id: identifier
					.optional()
					.describe('The page this discussion is attached to.'),
				artifact_id: identifier.optional(),
				whiteboard_id: identifier.optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'discussions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				excerpt: z
					.string()
					.optional()
					.describe(
						'A short text preview of the first comment or content in this discussion.',
					),
				page_id: identifier
					.optional()
					.describe('The page this discussion is attached to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'discussions.remove': z.strictObject({ id: segment }),
	'discussions.resolve': z.strictObject({ id: segment }),
	'discussions.reopen': z.strictObject({ id: segment }),
	'docs.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, custom_fields, edited_at, full_query, id, last_activity_at, parent_page_id, person_type, project_id, project_status, query, root_page_id, status, subscriber_id, template.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, creator_name, edited_at, id, last_activity_at, project, project_name, title, updated_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, project, parent_page, root_page, attachments, template_object, memberships.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'docs.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, project, parent_page, root_page, attachments, template_object, memberships.',
			),
	}),
	'docs.remove': z.strictObject({ id: segment }),
	'docs.appendMarkdown': z.strictObject({
		id: segment,
		body: z.strictObject({ markdown: z.string().min(1) }),
	}),
	'docs.appendHtml': z.strictObject({
		id: segment,
		body: z.strictObject({ html: z.string().min(1) }),
	}),
	'docs.replaceMarkdown': z.strictObject({
		id: segment,
		body: z.strictObject({ markdown: z.string().min(1) }),
	}),
	'docs.replaceHtml': z.strictObject({
		id: segment,
		body: z.strictObject({ html: z.string().min(1) }),
	}),
	'docs.createUnder': z.strictObject({
		body: z.strictObject({
			cover_image_url: z
				.string()
				.nullable()
				.optional()
				.describe('URL of the cover image displayed at the top of the page.'),
			custom_fields: customFields.optional(),
			icon_id: identifier
				.nullable()
				.optional()
				.describe('ID of the icon displayed next to the page title.'),
			markdown: z
				.string()
				.describe(
					"Markdown source that is converted to the page's rich-text body. Required.",
				),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'The display order position of this page among its siblings.',
				),
			preferences: z
				.union([z.string(), z.record(z.string(), z.json())])
				.optional()
				.describe(
					'Page-level display preferences such as layout width, font size and default edit access.',
				),
			title: z.string().max(255).optional().describe('Title of the page.'),
			attachment_ids: z
				.array(identifier)
				.optional()
				.describe('Attachments linked to this page.'),
			parent_page_id: identifier.describe(
				'The parent page of this page in the hierarchy, if any.',
			),
			project_id: identifier
				.nullable()
				.optional()
				.describe('The project this page is associated with, if any.'),
			root_page_id: identifier
				.nullable()
				.optional()
				.describe(
					'The root Doc page of the hierarchy this page belongs to. Null for root pages themselves.',
				),
		}),
	}),
	'docs.create': z.strictObject({
		body: z.strictObject({
			cover_image_url: z
				.string()
				.nullable()
				.optional()
				.describe('URL of the cover image displayed at the top of the page.'),
			custom_fields: customFields.optional(),
			icon_id: identifier
				.nullable()
				.optional()
				.describe('ID of the icon displayed next to the page title.'),
			markdown: z
				.string()
				.describe(
					"Markdown source that is converted to the page's rich-text body. Required.",
				),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'The display order position of this page among its siblings.',
				),
			preferences: z
				.union([z.string(), z.record(z.string(), z.json())])
				.optional()
				.describe(
					'Page-level display preferences such as layout width, font size and default edit access.',
				),
			title: z.string().max(255).optional().describe('Title of the page.'),
			attachment_ids: z
				.array(identifier)
				.optional()
				.describe('Attachments linked to this page.'),
			project_id: identifier
				.nullable()
				.optional()
				.describe('The project this page is associated with, if any.'),
		}),
	}),
	'docs.copy': z.strictObject({
		body: z.strictObject({
			title: z
				.string()
				.max(255)
				.optional()
				.describe('Title of the copy. Defaults to `Copy of <source title>`.'),
			project_id: identifier
				.nullable()
				.optional()
				.describe('The project this page is associated with, if any.'),
			template_id: identifier.describe(
				'Filter only — pass `filter[template]` to return only template docs, i.e. docs on template projects.',
			),
		}),
	}),
	'docs.move': z.strictObject({
		id: segment,
		body: z
			.strictObject({ target_doc_id: identifier.optional() })
			.refine((v) => Object.keys(v).length > 0),
	}),
	'docs.publish': z.strictObject({ id: segment }),
	'docs.unpublish': z.strictObject({ id: segment }),
	'attachments.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: comment_id, creator_id, full_query, id, notes_attachment, page_id, task_id, type.',
			),
		sort: z
			.string()
			.optional()
			.describe('Put - in front for newest or highest first. Fields: id.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, invoice, purchase_order, bill, email, page, expense, comment, task, document_style, document_type, deal.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'attachments.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, invoice, purchase_order, bill, email, page, expense, comment, task, document_style, document_type, deal.',
			),
	}),
	'attachments.remove': z.strictObject({ id: segment }),
	'activities.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: after, before, booking_id, company_id, created_at, creator_id, deal_id, discussion_id, event, expense_id, has_attachments, id, invoice_id, item_type, normalized_item_type, parent_type, participant_id, person_id, pinned, project_id, proposal_id, purchase_order_id, resource_request_id, root_type, task_id, type.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, comment, email, email_link, attachment, role.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'activities.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, comment, email, email_link, attachment, role.',
			),
	}),
	'timeEntries.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: designated_approver_id, parent_company_id, person_manager_id, approved_by_actual_approver_id, approved_for_assigned_approver_id, calendar_event_recurring_id, only_draft, only_latest_per_recurring_series, overtime, overtime_cost_multiplier, with_draft, work_cost, bill_rate, billing_method, job_role_id, after, approval_policy_id, approved_at, approver_id, assigned_approver_id, autotracked, awaiting_approval_from_approver_id, base_cost, before, billable, billable_time, billing_type_id, booking_id, budget_id, budget_type_id, company_id, cost, created_after, created_at, created_before, creator_id, date, deal_id, deal_subsidiary_id, ended_at, facility_overhead_cost, id, intercompany_hours, internal_overhead_cost, invoice_attribution_id, invoice_id, invoiced, invoicing_status, jira_issue_id, jira_issue_status, jira_issue_summary, jira_worklog_id, last_activity_at, last_actor_id, note and more.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: date, deal_name, person_name, service_name, updated_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, service, task, approver, updater, rejecter, creator, last_actor, person_subsidiary, deal_subsidiary, timesheet, invoice_attribution, line_item, credited_line_item, job_role, approval_statuses.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'timeEntries.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, service, task, approver, updater, rejecter, creator, last_actor, person_subsidiary, deal_subsidiary, timesheet, invoice_attribution, line_item, credited_line_item, job_role, approval_statuses.',
			),
	}),
	'timeEntries.create': z.strictObject({
		body: z.strictObject({
			billable_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Hours billable to clients (time + correction for billable services, zero for non-billable).',
				),
			calendar_event_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the calendar event this entry was created from, if applicable.',
				),
			calendar_event_recurring_id: identifier.optional(),
			date: day.describe('Date for which the time was tracked.'),
			draft: z.boolean().optional(),
			jira_issue_id: identifier
				.nullable()
				.optional()
				.describe('Jira Issue ID if tracked from a Jira integration.'),
			jira_issue_status: z
				.string()
				.nullable()
				.optional()
				.describe('Current status of the linked Jira issue.'),
			jira_issue_summary: z
				.string()
				.nullable()
				.optional()
				.describe('Summary text of the linked Jira issue.'),
			jira_organization: z
				.string()
				.nullable()
				.optional()
				.describe('Jira organization name for the linked issue.'),
			jira_worklog_id: identifier
				.nullable()
				.optional()
				.describe('Jira Worklog ID for synced entries.'),
			note: z
				.string()
				.nullable()
				.optional()
				.describe('Description of what the person was working on.'),
			overtime: z.boolean().optional(),
			started_at: stamp
				.nullable()
				.optional()
				.describe('Start date and time of the time entry.'),
			time: z.number().int().optional().describe('Minutes.'),
			person_id: identifier.describe('The person who tracked this time.'),
			service_id: identifier.describe(
				'The budget service this time was tracked against.',
			),
			task_id: identifier
				.nullable()
				.optional()
				.describe('The task the person was working on.'),
		}),
	}),
	'timeEntries.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				billable_time: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Hours billable to clients (time + correction for billable services, zero for non-billable).',
					),
				calendar_event_id: identifier
					.nullable()
					.optional()
					.describe(
						'ID of the calendar event this entry was created from, if applicable.',
					),
				calendar_event_recurring_id: identifier.optional(),
				date: day.optional().describe('Date for which the time was tracked.'),
				draft: z.boolean().optional(),
				jira_issue_id: identifier
					.nullable()
					.optional()
					.describe('Jira Issue ID if tracked from a Jira integration.'),
				jira_issue_status: z
					.string()
					.nullable()
					.optional()
					.describe('Current status of the linked Jira issue.'),
				jira_issue_summary: z
					.string()
					.nullable()
					.optional()
					.describe('Summary text of the linked Jira issue.'),
				jira_organization: z
					.string()
					.nullable()
					.optional()
					.describe('Jira organization name for the linked issue.'),
				jira_worklog_id: identifier
					.nullable()
					.optional()
					.describe('Jira Worklog ID for synced entries.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('Description of what the person was working on.'),
				overtime: z.boolean().optional(),
				rejected_reason: z
					.string()
					.nullable()
					.optional()
					.describe('Reason provided when the time entry was rejected.'),
				started_at: stamp
					.nullable()
					.optional()
					.describe('Start date and time of the time entry.'),
				time: z.number().int().optional().describe('Minutes.'),
				person_id: identifier
					.optional()
					.describe('The person who tracked this time.'),
				service_id: identifier
					.optional()
					.describe('The budget service this time was tracked against.'),
				task_id: identifier
					.nullable()
					.optional()
					.describe('The task the person was working on.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'timeEntries.remove': z.strictObject({ id: segment }),
	'timeEntries.approve': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z
					.string()
					.optional()
					.describe('Description of what the person was working on.'),
				rejected_reason: z
					.string()
					.optional()
					.describe('Reason provided when the time entry was rejected.'),
				approver_id: identifier
					.optional()
					.describe('The person who approved this time entry.'),
			})
			.optional(),
	}),
	'timeEntries.unapprove': z.strictObject({ id: segment }),
	'timeEntries.reject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z
					.string()
					.optional()
					.describe('Description of what the person was working on.'),
				rejected_reason: z
					.string()
					.optional()
					.describe('Reason provided when the time entry was rejected.'),
				approver_id: identifier
					.optional()
					.describe('The person who approved this time entry.'),
			})
			.optional(),
	}),
	'timeEntries.unreject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z
					.string()
					.optional()
					.describe('Description of what the person was working on.'),
				rejected_reason: z
					.string()
					.optional()
					.describe('Reason provided when the time entry was rejected.'),
				approver_id: identifier
					.optional()
					.describe('The person who approved this time entry.'),
			})
			.optional(),
	}),
	'timeEntries.start': z.strictObject({ id: segment }),
	'timeEntries.stop': z.strictObject({ id: segment }),
	'timers.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, person_id, started_at, stopped_at, time_entry_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: started_at, stopped_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, time_entry.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'timers.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, time_entry.'),
	}),
	'timers.create': z.strictObject({
		body: z
			.strictObject({
				service_id: identifier.optional(),
				time_entry_id: identifier
					.optional()
					.describe('The time entry created when this timer was stopped.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'timers.stop': z.strictObject({ id: segment }),
	'timesheets.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, creator_id, date, person_id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: date, id, person_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, creator.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'timesheets.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, creator.',
			),
	}),
	'timesheets.create': z.strictObject({
		body: z.strictObject({
			date: day.describe('The date this timesheet covers.'),
			person_id: identifier.describe('The person this timesheet belongs to.'),
		}),
	}),
	'timesheets.remove': z.strictObject({ id: segment }),
	'approvals.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: actual_approver_id, approval_workflow_id, approver_id, booking_id, expense_id, id, time_entry_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, approver, actual_approver, approval_workflow, custom_field, booking, expense, time_entry.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'approvals.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, approver, actual_approver, approval_workflow, custom_field, booking, expense, time_entry.',
			),
	}),
	'approvals.approve': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z
					.string()
					.optional()
					.describe(
						'Optional note added by the actor when approving or rejecting this status.',
					),
			})
			.optional(),
	}),
	'approvals.reject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z
					.string()
					.optional()
					.describe(
						'Optional note added by the actor when approving or rejecting this status.',
					),
			})
			.optional(),
	}),
	'companies.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: exclude_company_and_children, has_parent_company, parent_company_id, payment_terms_type, category, assigned_subsidiary_id, email_domain, tags, archived_at, billing_name, company_code, company_id, created_at, custom_fields, default_currency, default_subsidiary_id, default_tax_rate_id, due_days, full_query, id, last_activity_at, name, payment_terms, project_id, query, status, subscriber_id, vat.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: company_code, created_at, custom_fields, last_activity_at, name, parent_company.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, import, default_subsidiary, subsidiary, default_tax_rate, default_document_type, default_payment_reminder_sequence, custom_field_people, custom_field_attachments, integration_exporter_configuration, einvoice_identity, parent_company.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'companies.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, import, default_subsidiary, subsidiary, default_tax_rate, default_document_type, default_payment_reminder_sequence, custom_field_people, custom_field_attachments, integration_exporter_configuration, einvoice_identity, parent_company.',
			),
	}),
	'companies.create': z.strictObject({
		body: z
			.strictObject({
				avatar_url: z
					.string()
					.nullable()
					.optional()
					.describe('URL of the company avatar image.'),
				categories: z.array(z.enum(['client', 'vendor'])).optional(),
				company_code: z
					.string()
					.nullable()
					.optional()
					.describe(
						'An internal or external company code used for integrations or accounting references.',
					),
				contact: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Primary contact details for the company (name, email, phone).',
					),
				custom_fields: customFields.optional(),
				domains: z
					.array(z.string().max(255))
					.optional()
					.describe('Email domains associated with this company.'),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The name of this company.'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe('Tags applied to this company.'),
				parent_company_id: identifier
					.nullable()
					.optional()
					.describe('The parent company of this company in the hierarchy.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe('People who get updates about it.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'companies.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				avatar_url: z
					.string()
					.nullable()
					.optional()
					.describe('URL of the company avatar image.'),
				categories: z.array(z.enum(['client', 'vendor'])).optional(),
				company_code: z
					.string()
					.nullable()
					.optional()
					.describe(
						'An internal or external company code used for integrations or accounting references.',
					),
				contact: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Primary contact details for the company (name, email, phone).',
					),
				custom_fields: customFields.optional(),
				domains: z
					.array(z.string().max(255))
					.optional()
					.describe('Email domains associated with this company.'),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The name of this company.'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe(
						'Tags applied to this company. The list may replace the one that is there, so send every entry.',
					),
				parent_company_id: identifier
					.nullable()
					.optional()
					.describe('The parent company of this company in the hierarchy.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'People who get updates about it. The list may replace the one that is there, so send every entry.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'companies.archive': z.strictObject({ id: segment }),
	'companies.restore': z.strictObject({ id: segment }),
	'companies.updateBilling': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				billing_name: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The billing name used on invoices, if different from the company's display name.",
					),
				default_currency: z
					.string()
					.nullable()
					.optional()
					.describe("Default currency for this company's deals and invoices."),
				due_days: z
					.number()
					.int()
					.min(0)
					.nullable()
					.optional()
					.describe(
						"Default day offset paired with `payment_terms_type` (company level): `days_after_invoice_date` — > 0, after the invoice date; `end_of_month` — >= 0, after the invoice month's end; `due_upon_receipt` — ignored.",
					),
				payment_terms_type: z
					.enum(['days_after_invoice_date', 'end_of_month', 'due_upon_receipt'])
					.nullable()
					.optional()
					.describe(
						"Default payment terms for this company's invoices; used in preference to the organization default.",
					),
				vat: z.string().nullable().optional().describe('Tax ID / VAT number.'),
				default_document_type_id: identifier
					.nullable()
					.optional()
					.describe(
						'The default document type applied to invoices and proposals for this company.',
					),
				default_payment_reminder_sequence_id: identifier.nullable().optional(),
				default_subsidiary_id: identifier
					.nullable()
					.optional()
					.describe("Default subsidiary for this company's invoices."),
				default_tax_rate_id: identifier
					.nullable()
					.optional()
					.describe('Default tax rate for this company.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'people.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: agent, shared_seat, job_role_id, collaborate_project_id, accessible_agent_id, accessible_meeting_id, tags, accessible_deal_id, accessible_doc_id, accessible_filter_id, accessible_project_id, approval_policy_id, approval_workflow_id, archived_at, autotracking, bookings_after, bookings_before, company_id, created_at, custom_fields, custom_role_id, deactivated_at, eligible_replacement_managers, email, first_name, full_query, holiday_calendar_id, hrm_type_id, id, joined_at, last_activity_at, last_name, manager_id, offboarding_status, permissions, person_type, project_id, project_watching, query, role_id, schedulable, service_id, service_type_id, status, subscribable_id, subscribable_type, subsidiary_id, team, time_tracking_policy_id, timesheet_submission_disabled, title, virtual.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: autotracking, company_name, custom_fields, custom_role, email, job_role, joined_at, last_seen_at, manager, name, resource_request_match, role_id, schedulable, subsidiary, title, two_factor_auth.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, custom_role, import, manager, subsidiary, time_tracking_policy, job_role, approval_policy_assignment, person_session, teams, service_types, custom_field_people, custom_field_attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'people.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, custom_role, import, manager, subsidiary, time_tracking_policy, job_role, approval_policy_assignment, person_session, teams, service_types, custom_field_people, custom_field_attachments.',
			),
	}),
	'people.create': z.strictObject({
		body: z.strictObject({
			avatar_url: z
				.string()
				.nullable()
				.optional()
				.describe("URL of the person's avatar thumbnail."),
			color_id: identifier
				.optional()
				.describe("A placeholder's color; ignored for a contact."),
			company_id: identifier.optional().describe('The company (client) ID.'),
			custom_fields: customFields.optional(),
			first_name: z.string().describe("The person's first name."),
			last_name: z
				.string()
				.nullable()
				.optional()
				.describe("The person's last name."),
			nickname: z
				.string()
				.nullable()
				.optional()
				.describe("The person's nickname or preferred display name."),
			placeholder: z
				.boolean()
				.optional()
				.describe(
					'Whether this person is a placeholder used for resource planning, without a real user account.',
				),
			subscriber_ids: z
				.array(identifier)
				.optional()
				.describe('IDs of people subscribed to follow this person.'),
			subsidiary_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the subsidiary company this person belongs to, if any.',
				),
			tag_list: z
				.array(z.string())
				.optional()
				.describe('Comma-separated list of tags applied to this person.'),
			title: z
				.string()
				.nullable()
				.optional()
				.describe("The person's job title (e.g. CEO, Manager, Developer)."),
			job_role_id: identifier
				.nullable()
				.optional()
				.describe(
					'The job role assigned to this person. Job roles describe what a person does, for example a designer or a project manager, and are managed separately from permission roles.',
				),
		}),
	}),
	'people.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				color_id: identifier
					.optional()
					.describe("A placeholder's color; ignored for any other person."),
				job_role_id: identifier
					.nullable()
					.optional()
					.describe(
						'ID of the job role assigned to this person, or `null` if none is set.',
					),
				manager_id: identifier
					.nullable()
					.optional()
					.describe("ID of the person who is this person's direct manager."),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe(
						'ID of the subsidiary company this person belongs to, if any.',
					),
				ai_assistant_avatar_url: z
					.union([
						z.enum([
							'https://files.productive.io/chiefs/avatars/1.svg',
							'https://files.productive.io/chiefs/avatars/2.svg',
							'https://files.productive.io/chiefs/avatars/3.svg',
							'https://files.productive.io/chiefs/avatars/4.svg',
							'https://files.productive.io/chiefs/avatars/5.svg',
							'https://files.productive.io/chiefs/avatars/6.svg',
							'https://files.productive.io/chiefs/avatars/7.svg',
							'https://files.productive.io/chiefs/avatars/8.svg',
							'https://files.productive.io/chiefs/avatars/9.svg',
							'https://files.productive.io/chiefs/avatars/10.svg',
							'https://files.productive.io/chiefs/avatars/11.svg',
							'https://files.productive.io/chiefs/avatars/12.svg',
						]),
						z.string(),
					])
					.nullable()
					.optional(),
				ai_assistant_instructions: z
					.string()
					.max(10000)
					.nullable()
					.optional()
					.describe(
						"Custom instructions the person's AI assistant follows when acting on their behalf. Only returned to the person themselves.",
					),
				ai_assistant_name: z.string().max(255).nullable().optional(),
				autotracking: z
					.boolean()
					.optional()
					.describe(
						'Whether automatic time tracking is enabled for this person.',
					),
				avatar_url: z
					.string()
					.nullable()
					.optional()
					.describe("URL of the person's avatar thumbnail."),
				contact: z
					.record(z.string(), z.json())
					.nullable()
					.optional()
					.describe(
						'Additional contact data for the person, such as phone numbers and addresses.',
					),
				custom_fields: customFields.optional(),
				first_name: z.string().optional().describe("The person's first name."),
				last_name: z
					.string()
					.nullable()
					.optional()
					.describe("The person's last name."),
				nickname: z
					.string()
					.nullable()
					.optional()
					.describe("The person's nickname or preferred display name."),
				status_emoji: z
					.string()
					.nullable()
					.optional()
					.describe("Emoji shown as the person's current status indicator."),
				status_expires_at: stamp
					.nullable()
					.optional()
					.describe('Timestamp when the current status emoji and text expire.'),
				status_text: z
					.string()
					.nullable()
					.optional()
					.describe("Short text message shown as the person's current status."),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'IDs of people subscribed to follow this person. The list may replace the one that is there, so send every entry.',
					),
				tag_list: z
					.array(z.string())
					.optional()
					.describe(
						'Comma-separated list of tags applied to this person. The list may replace the one that is there, so send every entry.',
					),
				time_off_status_sync: z
					.boolean()
					.optional()
					.describe(
						"Whether this person's time-off status is synced from an external calendar.",
					),
				title: z
					.string()
					.nullable()
					.optional()
					.describe("The person's job title (e.g. CEO, Manager, Developer)."),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'people.updateEmail': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				email: z
					.string()
					.nullable()
					.optional()
					.describe("The person's email address."),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'people.updateAccess': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				company_id: identifier.optional().describe('The company (client) ID.'),
				custom_role_id: identifier
					.optional()
					.describe('ID of the custom role assigned to this person, if any.'),
				role_id: identifier.optional().describe('The built-in role type ID.'),
				time_tracking_policy_id: identifier
					.nullable()
					.optional()
					.describe('ID of the time tracking policy applied to this person.'),
				shared_seat: z
					.boolean()
					.optional()
					.describe(
						'Whether the person holds a shared seat in the billing group.',
					),
				time_unlocked: z
					.boolean()
					.optional()
					.describe(
						"Whether the person's time entries are unlocked for editing outside the normal window.",
					),
				time_unlocked_end_date: day
					.nullable()
					.optional()
					.describe('End date of the time unlock window.'),
				time_unlocked_interval: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Number of days in the time unlock interval.'),
				time_unlocked_on: day
					.nullable()
					.optional()
					.describe('The specific date on which the time unlock was applied.'),
				time_unlocked_period_id: identifier
					.nullable()
					.optional()
					.describe('Period identifier for the time unlock.'),
				time_unlocked_start_date: day
					.nullable()
					.optional()
					.describe('Start date of the time unlock window.'),
				timesheet_submission_disabled: z
					.boolean()
					.optional()
					.describe(
						'Whether timesheet submission is disabled for this person.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'people.invite': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				company_id: identifier.optional().describe('The company (client) ID.'),
				custom_role_id: identifier
					.optional()
					.describe('ID of the custom role assigned to this person, if any.'),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe(
						'ID of the subsidiary company this person belongs to, if any.',
					),
				shared_seat: z
					.boolean()
					.optional()
					.describe(
						'Whether the person holds a shared seat in the billing group.',
					),
			})
			.optional(),
	}),
	'people.resendInvitation': z.strictObject({ id: segment }),
	'people.activate': z.strictObject({ id: segment }),
	'people.deactivate': z.strictObject({ id: segment }),
	'people.archive': z.strictObject({ id: segment }),
	'people.restore': z.strictObject({ id: segment }),
	'contactEntries.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, company_id, contactable_id, contactable_type, invoice_id, person_id, subsidiary_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, person, invoice, subsidiary, purchase_order, invoice_template, proposal.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'contactEntries.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, person, invoice, subsidiary, purchase_order, invoice_template, proposal.',
			),
	}),
	'contactEntries.create': z.strictObject({
		body: z
			.strictObject({
				address: z
					.string()
					.nullable()
					.optional()
					.describe('The street address of this contact entry.'),
				city: z
					.string()
					.nullable()
					.optional()
					.describe('The city of this contact entry.'),
				contactable_type: z
					.enum([
						'person',
						'company',
						'invoice',
						'subsidiary',
						'organization',
						'purchase_order',
						'invoice_template',
					])
					.optional()
					.describe('The type of the associated contactable resource.'),
				country: z
					.string()
					.nullable()
					.optional()
					.describe('The country of this contact entry.'),
				email: z
					.string()
					.nullable()
					.optional()
					.describe('The email address of this contact entry.'),
				name: z
					.string()
					.optional()
					.describe('The display name on this contact entry.'),
				phone: z
					.string()
					.nullable()
					.optional()
					.describe('The phone number of this contact entry.'),
				state: z
					.string()
					.nullable()
					.optional()
					.describe('The state or province of this contact entry.'),
				type: z
					.enum([
						'address',
						'email',
						'phone',
						'website',
						'bill_from',
						'bill_to',
					])
					.optional()
					.describe(
						'The type of this contact entry, indicating the context (e.g. company or person contact).',
					),
				website: z
					.string()
					.nullable()
					.optional()
					.describe('The website URL of this contact entry.'),
				zipcode: z
					.string()
					.nullable()
					.optional()
					.describe('The ZIP or postal code.'),
				company_id: identifier
					.optional()
					.describe(
						'The company this contact entry belongs to, if the contactable is a company.',
					),
				person_id: identifier
					.optional()
					.describe(
						'The person this contact entry belongs to, if the contactable is a person.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'contactEntries.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				address: z
					.string()
					.nullable()
					.optional()
					.describe('The street address of this contact entry.'),
				city: z
					.string()
					.nullable()
					.optional()
					.describe('The city of this contact entry.'),
				contactable_type: z
					.enum([
						'person',
						'company',
						'invoice',
						'subsidiary',
						'organization',
						'purchase_order',
						'invoice_template',
					])
					.optional()
					.describe('The type of the associated contactable resource.'),
				country: z
					.string()
					.nullable()
					.optional()
					.describe('The country of this contact entry.'),
				email: z
					.string()
					.nullable()
					.optional()
					.describe('The email address of this contact entry.'),
				name: z
					.string()
					.optional()
					.describe('The display name on this contact entry.'),
				phone: z
					.string()
					.nullable()
					.optional()
					.describe('The phone number of this contact entry.'),
				state: z
					.string()
					.nullable()
					.optional()
					.describe('The state or province of this contact entry.'),
				type: z
					.enum([
						'address',
						'email',
						'phone',
						'website',
						'bill_from',
						'bill_to',
					])
					.optional()
					.describe(
						'The type of this contact entry, indicating the context (e.g. company or person contact).',
					),
				website: z
					.string()
					.nullable()
					.optional()
					.describe('The website URL of this contact entry.'),
				zipcode: z
					.string()
					.nullable()
					.optional()
					.describe('The ZIP or postal code.'),
				company_id: identifier
					.optional()
					.describe(
						'The company this contact entry belongs to, if the contactable is a company.',
					),
				person_id: identifier
					.optional()
					.describe(
						'The person this contact entry belongs to, if the contactable is a person.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'contactEntries.remove': z.strictObject({ id: segment }),
	'contactEntries.updateBilling': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				billing_address: z
					.boolean()
					.optional()
					.describe('The billing address associated with this contact entry.'),
				billing_email: z
					.boolean()
					.optional()
					.describe(
						'The email address used for billing on this contact entry.',
					),
				vat: z
					.string()
					.nullable()
					.optional()
					.describe('The VAT number associated with this contact entry.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'teams.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: subsidiary_id, color_id, id, name, query.'),
		sort: z
			.string()
			.optional()
			.describe('Put - in front for newest or highest first. Fields: name.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, members, subsidiary.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'teams.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, members, subsidiary.',
			),
	}),
	'teams.create': z.strictObject({
		body: z.strictObject({
			color_id: identifier
				.optional()
				.describe('The identifier of the color associated with this team.'),
			icon_id: identifier
				.optional()
				.describe('The identifier of the icon associated with this team.'),
			name: z.string().describe('The name of this team.'),
			subsidiary_id: identifier.nullable().optional(),
		}),
	}),
	'teams.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				color_id: identifier
					.optional()
					.describe('The identifier of the color associated with this team.'),
				icon_id: identifier
					.optional()
					.describe('The identifier of the icon associated with this team.'),
				name: z.string().optional().describe('The name of this team.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'teams.remove': z.strictObject({ id: segment }),
	'teamMemberships.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: active, id, person_id, team_id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: person_name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, team.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'teamMemberships.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, team.',
			),
	}),
	'teamMemberships.create': z.strictObject({
		body: z.strictObject({
			person_id: identifier.describe('The person who is a member of the team.'),
			team_id: identifier.describe('The team this membership belongs to.'),
		}),
	}),
	'teamMemberships.remove': z.strictObject({ id: segment }),
	'memberships.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: agent_id, meeting_id, artifact_id, skill_id, whiteboard_id, access_type_id, dashboard_id, deal_id, dynamic_group_id, filter_id, id, page_id, person_id, project_id, survey_id, target_id, target_type, type_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, team, dashboard, deal, filter, meeting, page, project, survey, agent, skill, artifact, whiteboard.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'memberships.get': z.strictObject({ id: segment }),
	'memberships.create': z.strictObject({
		body: z.strictObject({
			access_type_id: z
				.union([
					z.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
					]),
					identifier,
				])
				.describe(
					'ID of the access type determining the permission level of this membership (e.g. viewer, editor).',
				),
			dynamic_group_id: z
				.union([
					z.union([
						z.literal(2),
						z.literal(6),
						z.literal(8),
						z.literal(9),
						z.literal(10),
						z.literal(11),
						z.literal(12),
						z.literal(13),
					]),
					identifier,
				])
				.nullable()
				.optional()
				.describe(
					'ID of the dynamic group this membership is assigned to, if assigned via a group rather than an individual.',
				),
			message: z.string().max(1000).optional(),
			options: z
				.record(z.string(), z.json())
				.optional()
				.describe('Additional options and settings for this membership.'),
			type_id: z
				.union([
					z.union([z.literal(1), z.literal(2), z.literal(3)]),
					identifier,
				])
				.describe(
					'Numeric identifier for the membership type (e.g. viewer, editor, manager).',
				),
			agent_id: identifier
				.nullable()
				.optional()
				.describe(
					'The AI agent associated with this membership, if the member is an agent rather than a person.',
				),
			dashboard_id: identifier
				.nullable()
				.optional()
				.describe(
					'The dashboard this membership grants access to, if the target is a dashboard.',
				),
			deal_id: identifier
				.nullable()
				.optional()
				.describe(
					'The deal this membership grants access to, if the target is a deal.',
				),
			filter_id: identifier
				.nullable()
				.optional()
				.describe(
					'The filter this membership grants access to, if the target is a filter.',
				),
			page_id: identifier
				.nullable()
				.optional()
				.describe(
					'The page this membership grants access to, if the target is a page.',
				),
			person_id: identifier
				.optional()
				.describe('The person this membership belongs to.'),
			project_id: identifier
				.nullable()
				.optional()
				.describe(
					'The project this membership grants access to, if applicable.',
				),
			survey_id: identifier
				.nullable()
				.optional()
				.describe(
					'The survey this membership grants access to, if applicable.',
				),
			team_id: identifier
				.optional()
				.describe(
					'The team this membership applies to, if it grants team-level access.',
				),
		}),
	}),
	'memberships.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				access_type_id: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
					])
					.optional()
					.describe(
						'ID of the access type determining the permission level of this membership (e.g. viewer, editor).',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'memberships.remove': z.strictObject({ id: segment }),
	'organizationMemberships.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, organization_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: tasks_favorite_filter, deals_favorite_filter, deal_services_favorite_filter, projects_favorite_filter, people_favorite_filter, contacts_favorite_filter, companies_favorite_filter, company_time_favorite_filter, invoices_favorite_filter, budgets_favorite_filter, budget_services_favorite_filter, expenses_favorite_filter, bookings_favorite_filter, payments_favorite_filter, time_reports_favorite_filter, salary_reports_favorite_filter, time_entry_reports_favorite_filter, booking_approvals_favorite_filter, expense_approvals_favorite_filter, time_approvals_favorite_filter, docs_favorite_filter, internal_budget_services_favorite_filter, employees_favorite_filter, organization, person, user, time_tracking_policy.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'organizationMemberships.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: tasks_favorite_filter, deals_favorite_filter, deal_services_favorite_filter, projects_favorite_filter, people_favorite_filter, contacts_favorite_filter, companies_favorite_filter, company_time_favorite_filter, invoices_favorite_filter, budgets_favorite_filter, budget_services_favorite_filter, expenses_favorite_filter, bookings_favorite_filter, payments_favorite_filter, time_reports_favorite_filter, salary_reports_favorite_filter, time_entry_reports_favorite_filter, booking_approvals_favorite_filter, expense_approvals_favorite_filter, time_approvals_favorite_filter, docs_favorite_filter, internal_budget_services_favorite_filter, employees_favorite_filter, organization, person, user, time_tracking_policy.',
			),
	}),
	'organizations.list': z.strictObject({
		filter: filter.optional().describe('Fields: id.'),
		sort: z
			.string()
			.optional()
			.describe('Put - in front for newest or highest first. Fields: name.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: owner, company, organization_subscription.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'organizations.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: owner, company, organization_subscription.',
			),
	}),
	'subsidiaries.list': z.strictObject({
		filter: filter.optional().describe('Fields: name, id, status.'),
		sort: z
			.string()
			.optional()
			.describe('Put - in front for newest or highest first. Fields: name.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, bill_from, custom_domain, default_tax_rate, default_bank_account, default_document_type, integration, einvoice_configuration, einvoice_identity.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'subsidiaries.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, bill_from, custom_domain, default_tax_rate, default_bank_account, default_document_type, integration, einvoice_configuration, einvoice_identity.',
			),
	}),
	'roles.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: active_agents_count, active_users_count, inactive_agents_count, inactive_users_count, description, principal_type, subsidiary_id, base_role_id, id, name, permissions, user_type_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: active_agents_count, active_users_count, description, inactive_agents_count, inactive_users_count, name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'roles.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
	}),
	'customFields.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, archived, customizable_type, global, name, project_id, show_in_add_edit_views, survey_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, section, survey, subsidiary, custom_field_people, options.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'customFields.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, section, survey, subsidiary, custom_field_people, options.',
			),
	}),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			aggregation_type_id: z
				.union([z.literal(1), z.literal(2)])
				.optional()
				.describe(
					'ID of the aggregation type defining how values of this custom field are aggregated in reports.',
				),
			customizable_type: z
				.enum([
					'bookings',
					'budgets',
					'companies',
					'contacts',
					'deals',
					'employees',
					'invoices',
					'pages',
					'project_expenses',
					'projects',
					'tasks',
					'services',
				])
				.describe(
					'The type of resource this custom field is attached to (e.g. tasks, projects, people).',
				),
			data_type_id: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
				])
				.describe(
					'ID of the data type that determines what kind of value this custom field stores (e.g. text, number, date).',
				),
			description: z.string().nullable().optional(),
			formatting_type_id: z
				.union([z.literal(1), z.literal(2)])
				.optional()
				.describe(
					"ID of the formatting type that controls how this custom field's value is displayed.",
				),
			global: z
				.boolean()
				.optional()
				.describe(
					'Whether this custom field is available globally across all projects, rather than scoped to a specific project.',
				),
			maximum_value: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Highest value of a progress field; must be greater than `minimum_value`. Required for progress fields, `null` for other types.',
				),
			minimum_value: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Lowest value of a progress field. Required for progress fields, `null` for other types.',
				),
			name: z.string().describe('The display name of this custom field.'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'The display order position of this custom field within its section.',
				),
			quick_add_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether this custom field appears in quick-add forms for faster data entry.',
				),
			required: z
				.boolean()
				.optional()
				.describe(
					'Whether a value for this custom field is required when creating or editing the associated resource.',
				),
			show_in_add_edit_views: z
				.boolean()
				.optional()
				.describe('The show in add edit views.'),
			project_id: identifier
				.nullable()
				.optional()
				.describe(
					'The project this custom field is scoped to, or null if it is a global field.',
				),
			section_id: identifier
				.nullable()
				.optional()
				.describe(
					'The custom field section this field belongs to for grouping in the UI.',
				),
		}),
	}),
	'customFields.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				aggregation_type_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe(
						'ID of the aggregation type defining how values of this custom field are aggregated in reports.',
					),
				customizable_type: z
					.enum([
						'bookings',
						'budgets',
						'companies',
						'contacts',
						'deals',
						'employees',
						'invoices',
						'pages',
						'project_expenses',
						'projects',
						'tasks',
						'services',
					])
					.optional()
					.describe(
						'The type of resource this custom field is attached to (e.g. tasks, projects, people).',
					),
				data_type_id: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
						z.literal(8),
					])
					.optional()
					.describe(
						'ID of the data type that determines what kind of value this custom field stores (e.g. text, number, date).',
					),
				description: z.string().nullable().optional(),
				formatting_type_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe(
						"ID of the formatting type that controls how this custom field's value is displayed.",
					),
				global: z
					.boolean()
					.optional()
					.describe(
						'Whether this custom field is available globally across all projects, rather than scoped to a specific project.',
					),
				maximum_value: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Highest value of a progress field; must be greater than `minimum_value`. Required for progress fields, `null` for other types.',
					),
				minimum_value: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Lowest value of a progress field. Required for progress fields, `null` for other types.',
					),
				name: z
					.string()
					.optional()
					.describe('The display name of this custom field.'),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'The display order position of this custom field within its section.',
					),
				quick_add_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether this custom field appears in quick-add forms for faster data entry.',
					),
				required: z
					.boolean()
					.optional()
					.describe(
						'Whether a value for this custom field is required when creating or editing the associated resource.',
					),
				show_in_add_edit_views: z
					.boolean()
					.optional()
					.describe('The show in add edit views.'),
				project_id: identifier
					.nullable()
					.optional()
					.describe(
						'The project this custom field is scoped to, or null if it is a global field.',
					),
				section_id: identifier
					.nullable()
					.optional()
					.describe(
						'The custom field section this field belongs to for grouping in the UI.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'customFields.archive': z.strictObject({ id: segment }),
	'customFieldOptions.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, archived, custom_field_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, custom_field.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'customFieldOptions.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, custom_field.',
			),
	}),
	'customFieldOptions.create': z.strictObject({
		body: z.strictObject({
			color_id: identifier
				.optional()
				.describe(
					'ID of the color associated with this option for visual identification.',
				),
			name: z
				.string()
				.describe('The display label for this custom field option.'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					"The sort order of this option within the custom field's option list.",
				),
			custom_field_id: identifier.describe(
				'The custom field this option belongs to.',
			),
		}),
	}),
	'customFieldOptions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				color_id: identifier
					.optional()
					.describe(
						'ID of the color associated with this option for visual identification.',
					),
				name: z
					.string()
					.optional()
					.describe('The display label for this custom field option.'),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						"The sort order of this option within the custom field's option list.",
					),
				custom_field_id: identifier
					.optional()
					.describe('The custom field this option belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'customFieldOptions.archive': z.strictObject({ id: segment }),
	'tags.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, company_id, deal_id, invoice_id, name, person_id, project_id, taggable_type, task_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'tags.get': z.strictObject({ id: segment }),
	'deals.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: days_in_current_stage, days_since_created, days_since_last_activity, designated_approver_id, parent_company_id, retainer_interval, time_entry_requirements, member_person_id, overtime_time, stage_type, budgeted_time_usage, current_occurrence, deal_value_source, estimated_time_usage, retainer, revenue_distribution_base, revenue_distribution_end_on, revenue_distribution_start_on, time_entry_mandatory_note, time_entry_mandatory_task, time_to_close, tags, accessible_by_person, actual_rate, approval_policy_id, billable_time, budget_remaining, budget_status, budget_total, budget_usage, budget_used, budget_warning, budgeted_time, closed_at, color_id, company_id, contact_id, contract_id, cost, created_at, creator_id, credited, currency, custom_fields, date, deal_status_id, deal_type_id, delivered_on, discount, draft_invoiced, end_date, estimated_cost, estimated_remaining_time and more.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, company, document_type, proposal_document_type, responsible, deal_status, project, lost_reason, contract, contact, subsidiary, template, tax_rate, pipeline, origin_deal, designated_approver, import, approval_policy_assignment, next_todo, expense_approval_workflow, time_approval_workflow, proposal_approval_workflow, invoice_template, automatic_invoicing_rule, primary_contact, custom_field_people, custom_field_attachments, contacts, memberships.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'deals.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, company, document_type, proposal_document_type, responsible, deal_status, project, lost_reason, contract, contact, subsidiary, template, tax_rate, pipeline, origin_deal, designated_approver, import, approval_policy_assignment, next_todo, expense_approval_workflow, time_approval_workflow, proposal_approval_workflow, invoice_template, automatic_invoicing_rule, primary_contact, custom_field_people, custom_field_attachments, contacts, memberships.',
			),
	}),
	'deals.create': z.strictObject({
		body: z
			.strictObject({
				budget: z
					.boolean()
					.optional()
					.describe(
						'Whether this deal is a production budget (true) or a sales deal (false).',
					),
				budget_warning: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Budget consumption percentage that triggers a warning.'),
				color_id: identifier
					.nullable()
					.optional()
					.describe('Color used for visual identification in pipeline views.'),
				currency: z
					.string()
					.optional()
					.describe('Deal currency code (budget currency).'),
				custom_fields: customFields.optional(),
				date: day.optional().describe('Start date of the deal.'),
				deal_type_id: z
					.union([z.union([z.literal(1), z.literal(2)]), identifier])
					.optional()
					.describe(
						'1 is internal and 2 is for a client. With 1, Productive replaces company_id with your own company.',
					),
				deal_value: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						"The configured deal value in the deal's currency, in cents.",
					),
				deal_value_source: z
					.enum(['from_services', 'manual'])
					.optional()
					.describe(
						'The source used to determine the deal value (e.g., from services or manually set).',
					),
				end_date: day.nullable().optional().describe('End date of the deal.'),
				lost_comment: z
					.string()
					.nullable()
					.optional()
					.describe('Notes explaining why the deal was lost.'),
				man_day_minutes: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'How many minutes equal one man-day for this deal (for man-day billing).',
					),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('Descriptive name for the deal.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('Internal deal notes (rich text).'),
				overtime_enabled: z.boolean().optional(),
				position: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Sort position within the pipeline stage.'),
				probability: z
					.union([z.number().int().min(0).max(100), z.string()])
					.nullable()
					.optional()
					.describe(
						'Likelihood of winning (0-100%). 100% for won deals, 0% for lost deals.',
					),
				proposal_note: z
					.string()
					.nullable()
					.optional()
					.describe('Notes included in proposals sent to clients.'),
				purchase_order_number: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Client-provided purchase order number for invoicing reference.',
					),
				retainer_deal_value_type: z
					.enum(['total', 'per_interval'])
					.nullable()
					.optional()
					.describe(
						'Determines how the deal value is calculated for retainer deals (e.g., per period or total).',
					),
				retainer_interval: z
					.enum(['week', 'two_weeks', 'month', 'quarter', 'half_year', 'year'])
					.nullable()
					.optional()
					.describe(
						'The billing interval of this retainer deal (e.g., monthly, quarterly).',
					),
				retainer_interval_count: z
					.number()
					.int()
					.min(1)
					.max(24)
					.nullable()
					.optional()
					.describe(
						'The number of interval units per retainer period (e.g., 3 for quarterly when interval is monthly).',
					),
				revenue_distribution_base: z
					.enum(['weighted', 'deal_value'])
					.nullable()
					.optional(),
				revenue_distribution_method: z
					.enum(['percentage', 'amount'])
					.nullable()
					.optional()
					.describe(
						'Method for distributing revenue recognition across periods.',
					),
				revenue_distribution_type: z
					.enum(['default', 'even', 'custom'])
					.nullable()
					.optional()
					.describe('How revenue is distributed across services.'),
				rounding_interval_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe(
						'Time rounding interval for billable time (e.g. 15 minutes).',
					),
				rounding_method_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe('How billable time is rounded (up, down, nearest).'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe('Tags applied to this deal.'),
				time_entry_requirements: z
					.array(z.enum(['note', 'task']))
					.optional()
					.describe(
						"Fields that every time entry logged against this budget's services must include. When configured, the API rejects non-compliant time entries with a `422 Unprocessable Entity`.",
					),
				tracking_type_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe("How time is tracked on this deal's services."),
				validate_expense_when_closing: z
					.boolean()
					.optional()
					.describe(
						'Whether all expenses must be invoiced before the deal can be closed.',
					),
				company_id: identifier
					.optional()
					.describe('The client company this deal is for.'),
				contact_id: identifier
					.nullable()
					.optional()
					.describe('The client contact person for this deal.'),
				contact_ids: z.array(identifier).optional(),
				deal_status_id: identifier
					.optional()
					.describe('Current pipeline stage of this deal.'),
				document_type_id: identifier
					.optional()
					.describe('The PDF template used for deal documents.'),
				lost_reason_id: identifier
					.nullable()
					.optional()
					.describe('The reason this deal was lost, if applicable.'),
				origin_deal_id: identifier
					.nullable()
					.optional()
					.describe('The original deal if this was duplicated or generated.'),
				project_id: identifier
					.nullable()
					.optional()
					.describe('The project linked to this deal.'),
				proposal_document_type_id: identifier
					.optional()
					.describe('The PDF template used for proposals.'),
				responsible_id: identifier.optional().describe('The person in charge.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe('People who get updates about it.'),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe('The billing subsidiary for this deal.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'deals.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				budget: z
					.boolean()
					.optional()
					.describe(
						'Whether this deal is a production budget (true) or a sales deal (false).',
					),
				budget_warning: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Budget consumption percentage that triggers a warning.'),
				color_id: identifier
					.nullable()
					.optional()
					.describe('Color used for visual identification in pipeline views.'),
				custom_fields: customFields.optional(),
				date: day.optional().describe('Start date of the deal.'),
				deal_type_id: z
					.union([z.union([z.literal(1), z.literal(2)]), identifier])
					.optional()
					.describe(
						'1 is internal and 2 is for a client. With 1, Productive replaces company_id with your own company.',
					),
				deal_value: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						"The configured deal value in the deal's currency, in cents.",
					),
				deal_value_source: z
					.enum(['from_services', 'manual'])
					.optional()
					.describe(
						'The source used to determine the deal value (e.g., from services or manually set).',
					),
				end_date: day.nullable().optional().describe('End date of the deal.'),
				lost_comment: z
					.string()
					.nullable()
					.optional()
					.describe('Notes explaining why the deal was lost.'),
				man_day_minutes: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'How many minutes equal one man-day for this deal (for man-day billing).',
					),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('Descriptive name for the deal.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('Internal deal notes (rich text).'),
				overtime_enabled: z.boolean().optional(),
				position: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Sort position within the pipeline stage.'),
				probability: z
					.union([z.number().int().min(0).max(100), z.string()])
					.nullable()
					.optional()
					.describe(
						'Likelihood of winning (0-100%). 100% for won deals, 0% for lost deals.',
					),
				proposal_note: z
					.string()
					.nullable()
					.optional()
					.describe('Notes included in proposals sent to clients.'),
				purchase_order_number: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Client-provided purchase order number for invoicing reference.',
					),
				retainer_deal_value_type: z
					.enum(['total', 'per_interval'])
					.nullable()
					.optional()
					.describe(
						'Determines how the deal value is calculated for retainer deals (e.g., per period or total).',
					),
				retainer_interval: z
					.enum(['week', 'two_weeks', 'month', 'quarter', 'half_year', 'year'])
					.nullable()
					.optional()
					.describe(
						'The billing interval of this retainer deal (e.g., monthly, quarterly).',
					),
				retainer_interval_count: z
					.number()
					.int()
					.min(1)
					.max(24)
					.nullable()
					.optional()
					.describe(
						'The number of interval units per retainer period (e.g., 3 for quarterly when interval is monthly).',
					),
				revenue_distribution_base: z
					.enum(['weighted', 'deal_value'])
					.nullable()
					.optional(),
				revenue_distribution_method: z
					.enum(['percentage', 'amount'])
					.nullable()
					.optional()
					.describe(
						'Method for distributing revenue recognition across periods.',
					),
				revenue_distribution_type: z
					.enum(['default', 'even', 'custom'])
					.nullable()
					.optional()
					.describe('How revenue is distributed across services.'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe(
						'Tags applied to this deal. The list may replace the one that is there, so send every entry.',
					),
				time_entry_requirements: z
					.array(z.enum(['note', 'task']))
					.optional()
					.describe(
						"Fields that every time entry logged against this budget's services must include. When configured, the API rejects non-compliant time entries with a `422 Unprocessable Entity`.",
					),
				tracking_type_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe("How time is tracked on this deal's services."),
				validate_expense_when_closing: z
					.boolean()
					.optional()
					.describe(
						'Whether all expenses must be invoiced before the deal can be closed.',
					),
				company_id: identifier
					.optional()
					.describe('The client company this deal is for.'),
				contact_id: identifier
					.nullable()
					.optional()
					.describe('The client contact person for this deal.'),
				contact_ids: z
					.array(identifier)
					.optional()
					.describe(
						'The list may replace the one that is there, so send every entry.',
					),
				deal_status_id: identifier
					.optional()
					.describe('Current pipeline stage of this deal.'),
				document_type_id: identifier
					.optional()
					.describe('The PDF template used for deal documents.'),
				lost_reason_id: identifier
					.nullable()
					.optional()
					.describe('The reason this deal was lost, if applicable.'),
				origin_deal_id: identifier
					.nullable()
					.optional()
					.describe('The original deal if this was duplicated or generated.'),
				project_id: identifier
					.nullable()
					.optional()
					.describe('The project linked to this deal.'),
				proposal_document_type_id: identifier
					.optional()
					.describe('The PDF template used for proposals.'),
				responsible_id: identifier.optional().describe('The person in charge.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'People who get updates about it. The list may replace the one that is there, so send every entry.',
					),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe('The billing subsidiary for this deal.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'deals.remove': z.strictObject({ id: segment }),
	'deals.updateFinancials': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				currency: z
					.string()
					.optional()
					.describe('Deal currency code (budget currency).'),
				manual_invoicing_status_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe('Manual invoicing tracking status.'),
				rounding_interval_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe(
						'Time rounding interval for billable time (e.g. 15 minutes).',
					),
				rounding_method_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
						identifier,
					])
					.nullable()
					.optional()
					.describe('How billable time is rounded (up, down, nearest).'),
				tax_rate_id: identifier
					.nullable()
					.optional()
					.describe("Default tax rate applied to this deal's invoices."),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'deals.setClientAccess': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				client_access: z
					.boolean()
					.optional()
					.describe("Whether client contacts can view this deal's details."),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'deals.close': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				delivered_on: day
					.nullable()
					.optional()
					.describe('Date when the deal was marked as delivered.'),
				destroy_future_bookings: z
					.boolean()
					.optional()
					.describe(
						'Whether to cancel future bookings when the deal is closed.',
					),
				confirm_revenue_distribution_variance: z
					.boolean()
					.optional()
					.describe(
						'Close only, not persisted. Delivers a budget with custom revenue distribution even when its periods do not add up to the fixed revenue; without it such a close is rejected with a 409 `revenue_distribution_variance`.',
					),
			})
			.optional(),
	}),
	'deals.open': z.strictObject({ id: segment }),
	'deals.copy': z.strictObject({
		body: z.strictObject({
			color_id: identifier
				.optional()
				.describe('Color used for visual identification in pipeline views.'),
			currency: z
				.string()
				.optional()
				.describe('Deal currency code (budget currency).'),
			custom_fields: customFields.optional(),
			date: day.optional().describe('Start date of the deal.'),
			deal_value: z
				.number()
				.optional()
				.describe(
					"The configured deal value in the deal's currency, in cents.",
				),
			deal_value_source: z
				.enum(['from_services', 'manual'])
				.optional()
				.describe(
					'The source used to determine the deal value (e.g., from services or manually set).',
				),
			editor_config: z
				.record(z.string(), z.json())
				.optional()
				.describe('Rich text editor configuration for deal notes.'),
			end_date: day.nullable().optional().describe('End date of the deal.'),
			name: z.string().max(255).describe('Descriptive name for the deal.'),
			retainer_deal_value_type: z
				.enum(['total', 'per_interval'])
				.nullable()
				.optional()
				.describe(
					'Determines how the deal value is calculated for retainer deals (e.g., per period or total).',
				),
			retainer_interval: z
				.enum(['week', 'two_weeks', 'month', 'quarter', 'half_year', 'year'])
				.nullable()
				.optional()
				.describe(
					'The billing interval of this retainer deal (e.g., monthly, quarterly).',
				),
			retainer_interval_count: z
				.number()
				.int()
				.min(1)
				.max(24)
				.nullable()
				.optional()
				.describe(
					'The number of interval units per retainer period (e.g., 3 for quarterly when interval is monthly).',
				),
			tag_list: z
				.array(z.string())
				.optional()
				.describe('Tags applied to this deal.'),
			company_id: identifier
				.optional()
				.describe('The client company this deal is for.'),
			deal_status_id: identifier
				.optional()
				.describe('Current pipeline stage of this deal.'),
			document_type_id: identifier
				.optional()
				.describe('The PDF template used for deal documents.'),
			project_id: identifier
				.optional()
				.describe('The project linked to this deal.'),
			responsible_id: identifier.optional().describe('The person in charge.'),
			subsidiary_id: identifier
				.optional()
				.describe('The billing subsidiary for this deal.'),
			template_id: identifier
				.optional()
				.describe('The deal template this was created from, if applicable.'),
		}),
	}),
	'deals.createBudgetFromDeal': z.strictObject({
		body: z
			.strictObject({
				budget_warning: z
					.number()
					.int()
					.optional()
					.describe('Budget consumption percentage that triggers a warning.'),
				client_access: z
					.boolean()
					.optional()
					.describe("Whether client contacts can view this deal's details."),
				confirm_tentative_bookings: z.boolean().optional(),
				contract_copy_expenses: z.boolean().optional(),
				contract_copy_purchase_order_number: z.boolean().optional(),
				copy_memberships: z.boolean().optional(),
				currency: z
					.string()
					.optional()
					.describe('Deal currency code (budget currency).'),
				custom_fields: customFields.optional(),
				date: day.optional().describe('Start date of the deal.'),
				editor_config: z
					.record(z.string(), z.json())
					.optional()
					.describe('Rich text editor configuration for deal notes.'),
				end_date: day.optional().describe('End date of the deal.'),
				man_day_minutes: z
					.number()
					.int()
					.optional()
					.describe(
						'How many minutes equal one man-day for this deal (for man-day billing).',
					),
				move_expenses: z.boolean().optional(),
				move_future_bookings: z.boolean().optional(),
				move_time_entries: z.boolean().optional(),
				name: z.string().optional().describe('Descriptive name for the deal.'),
				tracking_type_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.nullable()
					.optional()
					.describe("How time is tracked on this deal's services."),
				document_type_id: identifier
					.optional()
					.describe('The PDF template used for deal documents.'),
				origin_deal_id: identifier
					.optional()
					.describe('The original deal if this was duplicated or generated.'),
				project_id: identifier
					.optional()
					.describe('The project linked to this deal.'),
				responsible_id: identifier.optional().describe('The person in charge.'),
				subsidiary_id: identifier
					.optional()
					.describe('The billing subsidiary for this deal.'),
			})
			.optional(),
	}),
	'pipelines.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, subsidiary_id, pipeline_type_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, subsidiary.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'pipelines.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, subsidiary.',
			),
	}),
	'pipelines.create': z.strictObject({
		body: z
			.strictObject({
				icon_id: identifier
					.optional()
					.describe('Icon ID used to visually identify this pipeline.'),
				name: z
					.string()
					.max(140)
					.optional()
					.describe('Display name of the pipeline.'),
				pipeline_type_id: z
					.union([z.literal(1), z.literal(2)])
					.nullable()
					.optional()
					.describe(
						'Pipeline type: 1 = sales (opportunities), 2 = production (budgets).',
					),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'Display order of this pipeline relative to other pipelines.',
					),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'pipelines.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				icon_id: identifier
					.optional()
					.describe('Icon ID used to visually identify this pipeline.'),
				name: z
					.string()
					.max(140)
					.optional()
					.describe('Display name of the pipeline.'),
				pipeline_type_id: z
					.union([z.literal(1), z.literal(2)])
					.nullable()
					.optional()
					.describe(
						'Pipeline type: 1 = sales (opportunities), 2 = production (budgets).',
					),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'Display order of this pipeline relative to other pipelines.',
					),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'dealStatuses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: booking_tracking_enabled, expense_tracking_enabled, id, lost_reason_enabled, pipeline_id, pipeline_type_id, probability_enabled, query, status_id, time_tracking_enabled.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, id, name, pipeline_id, position, status_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, pipeline.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'dealStatuses.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, pipeline.'),
	}),
	'dealStatuses.create': z.strictObject({
		body: z.strictObject({
			booking_tracking_enabled: z
				.boolean()
				.optional()
				.describe(
					'When true, bookings can be tracked for deals in this pipeline stage.',
				),
			color_id: identifier
				.optional()
				.describe(
					'The color ID used to visually distinguish this pipeline stage.',
				),
			expense_tracking_enabled: z
				.boolean()
				.optional()
				.describe(
					'When true, expenses can be tracked for deals in this pipeline stage.',
				),
			lost_reason_enabled: z
				.boolean()
				.optional()
				.describe(
					'When true, a lost reason must be provided when a deal is moved to this stage.',
				),
			name: z
				.string()
				.max(40)
				.describe('The display name of the pipeline stage.'),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'The display order position of this stage within the pipeline.',
				),
			probability: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The default win probability percentage for deals in this stage.',
				),
			probability_enabled: z
				.boolean()
				.optional()
				.describe(
					'When true, win probability is tracked for deals in this pipeline stage.',
				),
			status_id: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe(
					'Numeric identifier for the outcome status of this stage (e.g. open, won, lost, delivered).',
				),
			time_tracking_enabled: z
				.boolean()
				.optional()
				.describe(
					'When true, time entries can be logged for deals in this pipeline stage.',
				),
			pipeline_id: identifier
				.optional()
				.describe('The pipeline this stage belongs to.'),
		}),
	}),
	'dealStatuses.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				booking_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, bookings can be tracked for deals in this pipeline stage.',
					),
				color_id: identifier
					.optional()
					.describe(
						'The color ID used to visually distinguish this pipeline stage.',
					),
				expense_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, expenses can be tracked for deals in this pipeline stage.',
					),
				lost_reason_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, a lost reason must be provided when a deal is moved to this stage.',
					),
				name: z
					.string()
					.max(40)
					.optional()
					.describe('The display name of the pipeline stage.'),
				position: z
					.number()
					.int()
					.optional()
					.describe(
						'The display order position of this stage within the pipeline.',
					),
				probability: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'The default win probability percentage for deals in this stage.',
					),
				probability_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, win probability is tracked for deals in this pipeline stage.',
					),
				status_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'Numeric identifier for the outcome status of this stage (e.g. open, won, lost, delivered).',
					),
				time_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, time entries can be logged for deals in this pipeline stage.',
					),
				pipeline_id: identifier
					.optional()
					.describe('The pipeline this stage belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'lostReasons.list': z.strictObject({
		filter: filter.optional().describe('Fields: subsidiary_id, id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: position.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'lostReasons.get': z.strictObject({ id: segment }),
	'lostReasons.create': z.strictObject({
		body: z.strictObject({
			name: z
				.string()
				.describe('Label text displayed on the deal when marked as lost.'),
			position: z.number().int().min(1).optional(),
			subsidiary_id: identifier.nullable().optional(),
		}),
	}),
	'lostReasons.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe('Label text displayed on the deal when marked as lost.'),
				position: z.number().int().min(1).optional(),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'services.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: bookable_date_for_period, explicit_access, billing_method, overtime_time, future_tentative_booked_time, net_unplanned_time, tentative_booked_time, after, before, billable, billable_time, billing_type, bookable_after, bookable_before, bookable_date, booked_time, booking_tracking_enabled, budget_cap_enabled, budget_date, budget_id, budget_remaining, budget_status, budget_total, budget_used, budgeted_time, budgets_and_deals, company_id, contract_id, cost, custom_fields, deal_id, deal_stage_id, deal_status_id, discount, discount_amount, estimated_cost, estimated_time, expense_cost, expense_tracking_enabled, for_tracking, future_booked_time, future_budget_used, id, initial_service_id, left_to_schedule_time, limitation_type, markup, markup_amount, name, origin_deal_id, origin_service_id, person_id, pipeline_id, price, probability, profit, profit_margin, project_id, project_type and more.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: budget, company, custom_fields, name, position, project_name, section_position.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service_type, deal, budget, person, section, import, custom_field_people, custom_field_attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'services.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service_type, deal, budget, person, section, import, custom_field_people, custom_field_attachments.',
			),
	}),
	'services.create': z.strictObject({
		body: z.strictObject({
			billing_method: z
				.enum(['service', 'role'])
				.optional()
				.describe(
					"How the service is billed. `role` is only allowed on billable Hour services of client deals and budgets, and only while the organization's role bill rate setting is on; a stored `role` service keeps it when the setting is turned off. A role-billed service has quantity and price 0 and takes its `budget_total` as input.",
				),
			budget_total: z
				.number()
				.optional()
				.describe('Total budget for this service.'),
			billing_type_id: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional()
				.describe(
					'How this service is billed: hourly, daily, fixed price, or non-billable.',
				),
			booking_tracking_enabled: z
				.boolean()
				.optional()
				.describe('Whether resource bookings are enabled for this service.'),
			budget_cap_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether a hard budget cap prevents tracking beyond the budget total.',
				),
			custom_fields: customFields.optional(),
			description: z.string().optional(),
			discount: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe(
					'Percentage discount. On write, a positive value selects the percentage discount and resets `discount_amount` to 0, `0` or `null` clears it, and omitting the attribute leaves it untouched. A request with positive values in both `discount` and `discount_amount` is rejected with `discount_mode_ambiguous` — send only the discount you are setting.',
				),
			discount_amount: z
				.number()
				.min(0)
				.optional()
				.describe('Total discount in monetary terms.'),
			editor_config: z
				.record(z.string(), z.json())
				.optional()
				.describe('Rich text editor configuration.'),
			estimated_cost: z
				.number()
				.optional()
				.describe('Estimated cost based on estimated time and cost rates.'),
			estimated_time: z
				.number()
				.int()
				.max(2147483647)
				.optional()
				.describe('Estimated hours for this service.'),
			expense_tracking_enabled: z
				.boolean()
				.optional()
				.describe('Whether expenses can be logged against this service.'),
			limitation_type: z
				.enum([
					'no_limitation',
					'estimate_limitation',
					'quantity_limitation',
					'budget_fully_used',
				])
				.describe('Budget cap enforcement type (soft warning vs hard cap).'),
			markup: z
				.number()
				.min(0)
				.optional()
				.describe('Markup amount added to the service price.'),
			name: z.string().describe('Name of the service.'),
			position: z
				.number()
				.int()
				.optional()
				.describe("Sort order within the deal's service list."),
			price: z.number().optional().describe('Unit price for this service.'),
			quantity: z
				.number()
				.optional()
				.describe('Number of units (hours, days, or pieces) for this service.'),
			rolled_over_time: z
				.number()
				.int()
				.max(2147483647)
				.optional()
				.describe('Time rolled over from a previous retainer period.'),
			time_tracking_enabled: z
				.boolean()
				.optional()
				.describe('Whether team members can track time against this service.'),
			unit_id: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe('Tracking unit: hours, days, or pieces.'),
			markup_amount: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Must be 0 or more and at most price only when the write leaves a fixed service in amount mode: sent with markup_type amount, or on a service already in amount mode with no markup_type and no markup above 0. In percentage mode it is ignored, so the derived amount a read returns, negative on a negative price, can be sent back.',
				),
			markup_type: z.enum(['amount', 'percentage']).nullable().optional(),
			deal_id: identifier.describe(
				'The deal or budget this service is part of.',
			),
			person_id: identifier
				.nullable()
				.optional()
				.describe(
					'The person assigned to this service (for person-scoped services).',
				),
			section_id: identifier
				.nullable()
				.optional()
				.describe('The section grouping this service within the deal.'),
			service_type_id: identifier
				.optional()
				.describe('The work category this service belongs to.'),
		}),
	}),
	'services.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				billing_method: z
					.enum(['service', 'role'])
					.optional()
					.describe(
						"How the service is billed. `role` is only allowed on billable Hour services of client deals and budgets, and only while the organization's role bill rate setting is on; a stored `role` service keeps it when the setting is turned off. A role-billed service has quantity and price 0 and takes its `budget_total` as input.",
					),
				budget_total: z
					.number()
					.optional()
					.describe('Total budget for this service.'),
				billing_type_id: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional()
					.describe(
						'How this service is billed: hourly, daily, fixed price, or non-billable.',
					),
				booking_tracking_enabled: z
					.boolean()
					.optional()
					.describe('Whether resource bookings are enabled for this service.'),
				budget_cap_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether a hard budget cap prevents tracking beyond the budget total.',
					),
				custom_fields: customFields.optional(),
				description: z.string().optional(),
				discount: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe(
						'Percentage discount. On write, a positive value selects the percentage discount and resets `discount_amount` to 0, `0` or `null` clears it, and omitting the attribute leaves it untouched. A request with positive values in both `discount` and `discount_amount` is rejected with `discount_mode_ambiguous` — send only the discount you are setting.',
					),
				discount_amount: z
					.number()
					.min(0)
					.optional()
					.describe('Total discount in monetary terms.'),
				editor_config: z
					.record(z.string(), z.json())
					.optional()
					.describe('Rich text editor configuration.'),
				estimated_cost: z
					.number()
					.optional()
					.describe('Estimated cost based on estimated time and cost rates.'),
				estimated_time: z
					.number()
					.int()
					.max(2147483647)
					.optional()
					.describe('Estimated hours for this service.'),
				expense_tracking_enabled: z
					.boolean()
					.optional()
					.describe('Whether expenses can be logged against this service.'),
				limitation_type: z
					.enum([
						'no_limitation',
						'estimate_limitation',
						'quantity_limitation',
						'budget_fully_used',
					])
					.optional()
					.describe('Budget cap enforcement type (soft warning vs hard cap).'),
				markup: z
					.number()
					.min(0)
					.optional()
					.describe('Markup amount added to the service price.'),
				name: z.string().optional().describe('Name of the service.'),
				position: z
					.number()
					.int()
					.optional()
					.describe("Sort order within the deal's service list."),
				price: z.number().optional().describe('Unit price for this service.'),
				quantity: z
					.number()
					.optional()
					.describe(
						'Number of units (hours, days, or pieces) for this service.',
					),
				rolled_over_time: z
					.number()
					.int()
					.max(2147483647)
					.optional()
					.describe('Time rolled over from a previous retainer period.'),
				time_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'Whether team members can track time against this service.',
					),
				unit_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe('Tracking unit: hours, days, or pieces.'),
				markup_amount: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Must be 0 or more and at most price only when the write leaves a fixed service in amount mode: sent with markup_type amount, or on a service already in amount mode with no markup_type and no markup above 0. In percentage mode it is ignored, so the derived amount a read returns, negative on a negative price, can be sent back.',
					),
				markup_type: z.enum(['amount', 'percentage']).nullable().optional(),
				deal_id: identifier
					.optional()
					.describe('The deal or budget this service is part of.'),
				person_id: identifier
					.nullable()
					.optional()
					.describe(
						'The person assigned to this service (for person-scoped services).',
					),
				section_id: identifier
					.nullable()
					.optional()
					.describe('The section grouping this service within the deal.'),
				service_type_id: identifier
					.optional()
					.describe('The work category this service belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'services.remove': z.strictObject({ id: segment }),
	'services.move': z.strictObject({
		id: segment,
		body: z
			.strictObject({ target_id: identifier.optional() })
			.refine((v) => Object.keys(v).length > 0),
	}),
	'serviceTypes.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: description, subsidiary_id, id, name, person_id, query, status.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'serviceTypes.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
	}),
	'serviceTypes.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of this service type.'),
			description: z.string().nullable().optional(),
			subsidiary_id: identifier.nullable().optional(),
		}),
	}),
	'serviceTypes.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				description: z.string().nullable().optional(),
				name: z.string().optional().describe('The name of this service type.'),
				subsidiary_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'serviceTypes.archive': z.strictObject({ id: segment }),
	'serviceTypes.restore': z.strictObject({ id: segment }),
	'serviceAssignments.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, person_id, service_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, service.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'serviceAssignments.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, service.',
			),
	}),
	'serviceAssignments.create': z.strictObject({
		body: z
			.strictObject({
				person_id: identifier
					.optional()
					.describe('The person assigned to this service.'),
				service_id: identifier
					.optional()
					.describe('The service this assignment belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'serviceAssignments.remove': z.strictObject({ id: segment }),
	'sections.list': z.strictObject({
		filter: filter.optional().describe('Fields: budget_id, deal_id, id, name.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, deal, budget.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'sections.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, deal, budget.',
			),
	}),
	'sections.create': z.strictObject({
		body: z.strictObject({
			editor_config: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					"Rich text editor configuration and content for this section's description.",
				),
			name: z.string().max(255).optional().describe('The name of the section.'),
			position: z
				.number()
				.int()
				.optional()
				.describe('The sort position of this section within the deal.'),
			preferences: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'User-specific display preferences for this section, stored as key-value settings.',
				),
			description: z.string().optional(),
			deal_id: identifier.describe('The deal this section belongs to.'),
		}),
	}),
	'sections.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				description: z.string().optional(),
				editor_config: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						"Rich text editor configuration and content for this section's description.",
					),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The name of this section.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('The sort position of this section within the deal.'),
				preferences: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'User-specific display preferences for this section, stored as key-value settings.',
					),
				deal_id: identifier
					.optional()
					.describe('The deal this section belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'sections.remove': z.strictObject({ id: segment }),
	'rateCards.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, company_id, created_at, name, status.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, creator.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'rateCards.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, company, creator.',
			),
	}),
	'rateCards.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(140).describe('The display name of the rate card.'),
			company_id: identifier.describe(
				'The company this rate card is associated with.',
			),
		}),
	}),
	'rateCards.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.max(140)
					.optional()
					.describe('The name of this rate card.'),
				company_id: identifier
					.optional()
					.describe('The company this rate card is associated with.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'rateCards.remove': z.strictObject({ id: segment }),
	'rateCards.archive': z.strictObject({ id: segment }),
	'rateCards.restore': z.strictObject({ id: segment }),
	'prices.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: query, section_id, billing_method, billing_type_id, booking_tracking_enabled, company_id, custom_fields, expense_tracking_enabled, id, rate_card_id, rate_card_status, service_type_id, time_tracking_enabled, unit_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: billing_type_id, booking_tracking_enabled, custom_fields, description, discount, estimated_cost, expense_tracking_enabled, markup, name, position, quantity, rate, service_type, time_tracking_enabled, unit_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service_type, company, updater, rate_card, section, custom_field_people, custom_field_attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'prices.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service_type, company, updater, rate_card, section, custom_field_people, custom_field_attachments.',
			),
	}),
	'prices.create': z.strictObject({
		body: z
			.strictObject({
				position: z.number().int().optional(),
				section_id: identifier.optional(),
				billing_type_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.nullable()
					.optional()
					.describe(
						'Billing type for services using this price: hourly, daily, fixed-fee, etc.',
					),
				booking_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, resource bookings can be tracked against this price entry.',
					),
				budget_cap_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, the price entry has a budget cap configured for spending limits.',
					),
				currency: z
					.string()
					.optional()
					.describe('Currency code for this price (e.g. USD, EUR).'),
				custom_fields: customFields.optional(),
				description: z.string().optional(),
				discount: z
					.number()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe(
						'The discount percentage applied to the rate of this price entry.',
					),
				discount_amount: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The money value of the discount in effect. On read, it is the user-set fixed amount in amount mode, otherwise the value computed from `discount` and the line total (quantity × rate) — check `discount_type` for which one you are looking at. On write, a positive value selects the fixed-amount discount (allowed only on fixed-price services, capped at the line total) and resets `discount` to 0, `0` or `null` clears it, and omitting the attribute leaves it untouched.',
					),
				editor_config: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Configuration for the rich-text editor associated with this price entry.',
					),
				estimated_cost: z
					.number()
					.nullable()
					.optional()
					.describe(
						"The estimated cost of this price entry in the entry's currency, in whole currency units.",
					),
				estimated_hours: z
					.number()
					.nullable()
					.optional()
					.describe('The estimated number of hours for this price entry.'),
				expense_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, expenses can be tracked against this price entry.',
					),
				markup: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The markup percentage added on top of the cost for this price entry.',
					),
				name: z
					.string()
					.max(140)
					.optional()
					.describe(
						'Display name for this rate card line item (typically the service type name).',
					),
				quantity: z
					.number()
					.nullable()
					.optional()
					.describe(
						'For a service-billed price, sending null on create stores 0.0. Sending null on update clears a previously nonzero quantity to null.',
					),
				rate: z
					.number()
					.optional()
					.describe("Billing rate in the rate card's currency."),
				time_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, time entries can be tracked against this price entry.',
					),
				unit_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'ID of the unit used for this price entry (e.g. hours, days).',
					),
				billing_method: z
					.enum(['service', 'role'])
					.optional()
					.describe(
						"How the rate is billed. `role` is only allowed on Fixed or Time and materials rates in hours, and only while the organization's role bill rate setting is on; a stored `role` rate keeps it when the setting is turned off. A role-billed rate is stored with quantity 0, rate 0, no discount, no fixed discount amount and no markup, whatever is sent for them, and takes its `budget_total` as input. A role-billed rate that stops being a Fixed or Time and materials rate in hours is stored as `service` with `budget_total` 0.",
					),
				budget_total: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Applied on role-billed rates only, where it must be 0 or more; a rate billed by service stores 0 whatever is sent.',
					),
				markup_amount: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Must be 0 or more only when the write leaves a fixed rate in amount mode: sent with markup_type amount, or on a rate already in amount mode with no markup_type and no markup above 0; it has no upper limit. In percentage mode it is ignored, and a price stores and returns 0 for it, so the value a read returns can be sent back.',
					),
				markup_type: z.enum(['amount', 'percentage']).nullable().optional(),
				company_id: identifier
					.optional()
					.describe('The client company associated with this price entry.'),
				rate_card_id: identifier
					.optional()
					.describe('The rate card this price entry belongs to, if any.'),
				service_type_id: identifier
					.nullable()
					.optional()
					.describe('The service type associated with this price entry.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'prices.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				position: z.number().int().optional(),
				section_id: identifier.optional(),
				billing_type_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.nullable()
					.optional()
					.describe(
						'Billing type for services using this price: hourly, daily, fixed-fee, etc.',
					),
				booking_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, resource bookings can be tracked against this price entry.',
					),
				budget_cap_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, the price entry has a budget cap configured for spending limits.',
					),
				currency: z
					.string()
					.optional()
					.describe('Currency code for this price (e.g. USD, EUR).'),
				custom_fields: customFields.optional(),
				description: z.string().optional(),
				discount: z
					.number()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe(
						'The discount percentage applied to the rate of this price entry.',
					),
				discount_amount: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The money value of the discount in effect. On read, it is the user-set fixed amount in amount mode, otherwise the value computed from `discount` and the line total (quantity × rate) — check `discount_type` for which one you are looking at. On write, a positive value selects the fixed-amount discount (allowed only on fixed-price services, capped at the line total) and resets `discount` to 0, `0` or `null` clears it, and omitting the attribute leaves it untouched.',
					),
				editor_config: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'Configuration for the rich-text editor associated with this price entry.',
					),
				estimated_cost: z
					.number()
					.nullable()
					.optional()
					.describe(
						"The estimated cost of this price entry in the entry's currency, in whole currency units.",
					),
				estimated_hours: z
					.number()
					.nullable()
					.optional()
					.describe('The estimated number of hours for this price entry.'),
				expense_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, expenses can be tracked against this price entry.',
					),
				markup: z
					.number()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The markup percentage added on top of the cost for this price entry.',
					),
				name: z
					.string()
					.max(140)
					.optional()
					.describe(
						'Display name for this rate card line item (typically the service type name).',
					),
				quantity: z
					.number()
					.nullable()
					.optional()
					.describe(
						'For a service-billed price, sending null on create stores 0.0. Sending null on update clears a previously nonzero quantity to null.',
					),
				rate: z
					.number()
					.optional()
					.describe("Billing rate in the rate card's currency."),
				time_tracking_enabled: z
					.boolean()
					.optional()
					.describe(
						'When true, time entries can be tracked against this price entry.',
					),
				unit_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'ID of the unit used for this price entry (e.g. hours, days).',
					),
				billing_method: z
					.enum(['service', 'role'])
					.optional()
					.describe(
						"How the rate is billed. `role` is only allowed on Fixed or Time and materials rates in hours, and only while the organization's role bill rate setting is on; a stored `role` rate keeps it when the setting is turned off. A role-billed rate is stored with quantity 0, rate 0, no discount, no fixed discount amount and no markup, whatever is sent for them, and takes its `budget_total` as input. A role-billed rate that stops being a Fixed or Time and materials rate in hours is stored as `service` with `budget_total` 0.",
					),
				budget_total: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Applied on role-billed rates only, where it must be 0 or more; a rate billed by service stores 0 whatever is sent.',
					),
				markup_amount: z
					.number()
					.nullable()
					.optional()
					.describe(
						'Must be 0 or more only when the write leaves a fixed rate in amount mode: sent with markup_type amount, or on a rate already in amount mode with no markup_type and no markup above 0; it has no upper limit. In percentage mode it is ignored, and a price stores and returns 0 for it, so the value a read returns can be sent back.',
					),
				markup_type: z.enum(['amount', 'percentage']).nullable().optional(),
				service_type_id: identifier
					.nullable()
					.optional()
					.describe('The service type associated with this price entry.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'prices.remove': z.strictObject({ id: segment }),
	'proposals.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: budget_total, company_id, created_at, creator_id, link_status, responsible_id, sent_at, status_changed_at, updated_at, awaiting_approval_from_approver_id, approval_status, approved_by_actual_approver_id, approved_for_assigned_approver_id, deal_id, id, status.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, client, deal, scenario, document_type, proposal_from, proposal_to, responsible, subsidiary, tax_rate, contact, creator, deal_creator, project, attachment, approval_requester, rejecter, approval_statuses.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'proposals.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, client, deal, scenario, document_type, proposal_from, proposal_to, responsible, subsidiary, tax_rate, contact, creator, deal_creator, project, attachment, approval_requester, rejecter, approval_statuses.',
			),
	}),
	'proposals.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255).describe('The display name of the proposal.'),
			note: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The body text of the proposal note, may contain interpolation variables.',
				),
			attachment_id: identifier.nullable().optional(),
			deal_id: identifier
				.optional()
				.describe('The deal (sales opportunity) this proposal belongs to.'),
			document_type_id: identifier
				.optional()
				.describe(
					'The document type template applied to this proposal for PDF generation.',
				),
			scenario_id: identifier
				.nullable()
				.optional()
				.describe(
					"The scenario this proposal was created from; set when the proposal's `source` is a scenario.",
				),
			tax_rate_id: identifier
				.nullable()
				.optional()
				.describe('The tax rate applied to proposal line items.'),
		}),
	}),
	'proposals.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				decline_reason: z.string().max(5000).nullable().optional(),
				disclaimer: z
					.string()
					.nullable()
					.optional()
					.describe('The optional disclaimer text appended to the proposal.'),
				disclaimer_enabled: z
					.boolean()
					.optional()
					.describe('When true, the disclaimer text is shown on the proposal.'),
				identity_confirmation_enabled: z.boolean().optional(),
				link_expires_at: stamp.nullable().optional(),
				name: z
					.string()
					.max(255)
					.optional()
					.describe('The display name of the proposal.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The body text of the proposal note, may contain interpolation variables.',
					),
				password: z.string().nullable().optional(),
				attachment_id: identifier.nullable().optional(),
				document_type_id: identifier
					.optional()
					.describe(
						'The document type template applied to this proposal for PDF generation.',
					),
				scenario_id: identifier
					.nullable()
					.optional()
					.describe(
						"The scenario this proposal was created from; set when the proposal's `source` is a scenario.",
					),
				tax_rate_id: identifier
					.nullable()
					.optional()
					.describe('The tax rate applied to proposal line items.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'proposals.remove': z.strictObject({ id: segment }),
	'proposals.send': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				bcc: z.array(z.string()).optional(),
				body: z.string().optional().describe('HTML.'),
				cc: z.array(z.string()).optional(),
				from: z.string().optional(),
				publish_proposal: z.boolean().optional(),
				subject: z.string().optional(),
				to: z.array(z.string()).optional(),
				attachment_ids: z.array(identifier).optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'proposals.publish': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				link_status: z
					.enum(['active', 'inactive'])
					.optional()
					.describe(
						'The public sharing link status of the proposal (e.g. active, disabled).',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'proposals.approve': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				approver_id: identifier
					.optional()
					.describe(
						'The approver whose approval status is changed; the caller when omitted',
					),
			})
			.optional(),
	}),
	'proposals.reject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				approver_id: identifier
					.optional()
					.describe(
						'The approver whose approval status is rejected; the caller when omitted',
					),
				rejected_reason: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'invoices.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: payment_terms_type, parent_company_id, einvoice_status, fiscalization_status, tax_rates, tags, amount, amount_credited, amount_credited_with_tax, amount_paid, amount_tax, amount_unpaid, amount_with_tax, amount_written_off, automatically_created, company_id, created_at, creator_id, credited, currency, custom_fields, deal_id, delivery_on, export_status, full_query, id, invoice_aging, invoice_state, invoice_status, invoice_type, invoiced_on, invoicing_method, issuer_id, last_activity_at, number, overdue_status, paid_on, parent_invoice_id, pay_on, payment_status, payment_terms, project_id, purchase_order_number, query, responsible_id, sent_on, sent_status, status, subscriber_id, subsidiary_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: amount, amount_credited, amount_credited_with_tax, amount_paid, amount_tax, amount_with_tax, amount_written_off, company_name, created_at, credited, custom_fields, deleted_at, delivery_on, discount, invoiced_on, last_activity_at, number, pay_on, purchase_order_number, sent_on, subject.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, bill_to, bill_from, company, document_type, creator, subsidiary, parent_invoice, issuer, bank_account, invoice_attributions, invoiced_budgets, custom_field_people, custom_field_attachments, attachment.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'invoices.get': z.strictObject({ id: segment }),
	'invoices.create': z.strictObject({
		body: z
			.strictObject({
				bank_account_details: z
					.record(z.string(), z.json())
					.optional()
					.describe('Bank account details shown on the invoice.'),
				custom_fields: customFields.optional(),
				delivery_on: day
					.nullable()
					.optional()
					.describe('Date when the goods or services were delivered.'),
				discount: z
					.number()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe('Discount percentage applied to the invoice total.'),
				invoiced_on: day
					.optional()
					.describe('Date when the invoice was issued.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('Internal notes on the invoice.'),
				pay_on: day.optional().describe('Due date for payment.'),
				payment_terms_days: z
					.number()
					.int()
					.min(0)
					.nullable()
					.optional()
					.describe(
						"Day offset positioning the due date relative to `invoiced_on`, per `payment_terms_type`: `days_after_invoice_date` — > 0, days after `invoiced_on`; `end_of_month` — >= 0, days after the invoice month's end; `due_upon_receipt` — ignored.",
					),
				payment_terms_type: z
					.enum(['days_after_invoice_date', 'end_of_month', 'due_upon_receipt'])
					.optional()
					.describe(
						"Defines how the due date (`pay_on`) is set relative to the invoice date (`invoiced_on`), so it shifts when `invoiced_on` changes: `days_after_invoice_date` — `payment_terms_days` days after `invoiced_on`; `end_of_month` — `payment_terms_days` days after the invoice month's end; `due_upon_receipt` — equals `invoiced_on`.",
					),
				purchase_order_number: z
					.string()
					.nullable()
					.optional()
					.describe('Client-provided purchase order number for reference.'),
				subject: z
					.string()
					.optional()
					.describe('Short description of what is being invoiced.'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe('Tags applied to this invoice.'),
				tax1_name: z
					.string()
					.optional()
					.describe('Name of the primary tax (e.g. VAT).'),
				tax1_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe('Primary tax rate percentage.'),
				tax2_name: z
					.string()
					.optional()
					.describe('Name of the secondary tax, if applicable.'),
				tax2_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe('Secondary tax rate percentage.'),
				currency: z
					.string()
					.optional()
					.describe('Currency code of the invoice.'),
				invoice_type_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe('Whether this is a standard invoice or a credit note.'),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('The generated PDF document attached to this invoice.'),
				bank_account_id: identifier
					.nullable()
					.optional()
					.describe('The bank account for payment.'),
				company_id: identifier
					.optional()
					.describe('The client company being billed.'),
				document_type_id: identifier
					.nullable()
					.optional()
					.describe('The PDF template used for rendering this invoice.'),
				issuer_id: identifier
					.nullable()
					.optional()
					.describe('The person issuing or finalizing this invoice.'),
				parent_invoice_id: identifier
					.nullable()
					.optional()
					.describe('The original invoice this credit note credits.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe('People who get updates about it.'),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe('The subsidiary issuing this invoice.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'invoices.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				bank_account_details: z
					.record(z.string(), z.json())
					.optional()
					.describe('Bank account details shown on the invoice.'),
				custom_fields: customFields.optional(),
				delivery_on: day
					.nullable()
					.optional()
					.describe('Date when the goods or services were delivered.'),
				discount: z
					.number()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe('Discount percentage applied to the invoice total.'),
				invoiced_on: day
					.optional()
					.describe('Date when the invoice was issued.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('Internal notes on the invoice.'),
				pay_on: day.optional().describe('Due date for payment.'),
				payment_terms_days: z
					.number()
					.int()
					.min(0)
					.nullable()
					.optional()
					.describe(
						"Day offset positioning the due date relative to `invoiced_on`, per `payment_terms_type`: `days_after_invoice_date` — > 0, days after `invoiced_on`; `end_of_month` — >= 0, days after the invoice month's end; `due_upon_receipt` — ignored.",
					),
				payment_terms_type: z
					.enum(['days_after_invoice_date', 'end_of_month', 'due_upon_receipt'])
					.optional()
					.describe(
						"Defines how the due date (`pay_on`) is set relative to the invoice date (`invoiced_on`), so it shifts when `invoiced_on` changes: `days_after_invoice_date` — `payment_terms_days` days after `invoiced_on`; `end_of_month` — `payment_terms_days` days after the invoice month's end; `due_upon_receipt` — equals `invoiced_on`.",
					),
				purchase_order_number: z
					.string()
					.nullable()
					.optional()
					.describe('Client-provided purchase order number for reference.'),
				subject: z
					.string()
					.optional()
					.describe('Short description of what is being invoiced.'),
				tag_list: z
					.array(z.string())
					.optional()
					.describe(
						'Tags applied to this invoice. The list may replace the one that is there, so send every entry.',
					),
				tax1_name: z
					.string()
					.optional()
					.describe('Name of the primary tax (e.g. VAT).'),
				tax1_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe('Primary tax rate percentage.'),
				tax2_name: z
					.string()
					.optional()
					.describe('Name of the secondary tax, if applicable.'),
				tax2_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe('Secondary tax rate percentage.'),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('The generated PDF document attached to this invoice.'),
				bank_account_id: identifier
					.nullable()
					.optional()
					.describe('The bank account for payment.'),
				document_type_id: identifier
					.nullable()
					.optional()
					.describe('The PDF template used for rendering this invoice.'),
				issuer_id: identifier
					.nullable()
					.optional()
					.describe('The person issuing or finalizing this invoice.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'People who get updates about it. The list may replace the one that is there, so send every entry.',
					),
				subsidiary_id: identifier
					.nullable()
					.optional()
					.describe('The subsidiary issuing this invoice.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'invoices.remove': z.strictObject({ id: segment }),
	'invoices.finalize': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				number: z.string().optional().describe('Unique invoice number.'),
			})
			.optional(),
	}),
	'invoices.send': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				bcc: z.union([z.string(), z.array(z.string())]).optional(),
				body: z.string().optional().describe('HTML.'),
				cc: z.union([z.string(), z.array(z.string())]).optional(),
				e_invoice_url: z
					.string()
					.optional()
					.describe(
						'The link `download_xml` answered with; it is never requested. It has to be an https link on the files host to an e-invoice file of the organization (422 `e_invoice_url_invalid`), and the file has to be readable from storage (422 `e_invoice_url_unreachable`). The file is attached to the email.',
					),
				from: z.string().optional(),
				send_invoice_pdf: z.boolean().optional(),
				send_verifactu: z.boolean().optional(),
				subject: z
					.string()
					.optional()
					.describe('Short description of what is being invoiced.'),
				to: z.union([z.string(), z.array(z.string())]).optional(),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe('The generated PDF document attached to this invoice.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'invoices.createCreditNote': z.strictObject({
		body: z.strictObject({
			invoiced_on: day.optional().describe('Date when the invoice was issued.'),
			subject: z
				.string()
				.optional()
				.describe('Short description of what is being invoiced.'),
			parent_invoice_id: identifier.describe(
				'The original invoice this credit note credits.',
			),
		}),
	}),
	'invoices.copy': z.strictObject({
		body: z.strictObject({
			copy_comments: z.boolean().optional(),
			copy_subscribers: z.boolean().optional(),
			tax_mapper: z.record(z.string(), z.json()).optional(),
			template_id: identifier,
		}),
	}),
	'lineItems.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: description, company_id, creator_id, discount, expense_id, id, invoice_id, service_id, service_type_id, tax_name, tax_value, unit_id, updater_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, invoice, service, expense, credited_line_item, service_type, tax_rate, kpd_code.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'lineItems.get': z.strictObject({ id: segment }),
	'lineItems.create': z.strictObject({
		body: z.strictObject({
			description: z.string(),
			discount: z
				.number()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe(
					'The discount applied to this line item, expressed as a percentage (0–100).',
				),
			position: z
				.number()
				.int()
				.optional()
				.describe('The display order of this line item within the invoice.'),
			quantity: z
				.union([z.number(), z.string()])
				.describe(
					'The quantity of units for this line item; for percentage billing types, expressed as a percentage value.',
				),
			tax_name: z
				.string()
				.optional()
				.describe(
					'The display name of the tax applied to this line item (e.g. VAT).',
				),
			tax_value: z
				.number()
				.optional()
				.describe(
					'The computed tax amount for this line item (amount × tax_value).',
				),
			unit_id: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe(
					'ID of the unit of measure for this line item (e.g. hour, day, piece).',
				),
			unit_price: z
				.union([z.number().int(), z.string()])
				.describe(
					"The price per unit for this line item in the invoice's currency.",
				),
			budget_ids: z.array(identifier).optional(),
			expense_id: identifier
				.nullable()
				.optional()
				.describe(
					'The project expense linked to this line item, if this line item was generated from an expense.',
				),
			invoice_id: identifier.describe('The invoice this line item belongs to.'),
			kpd_code_id: identifier
				.nullable()
				.optional()
				.describe(
					'The KPD classification code assigned to this line item, used for e-invoicing compliance in Croatia.',
				),
			service_id: identifier
				.nullable()
				.optional()
				.describe(
					'The budget service linked to this line item, if this line item was generated from a service.',
				),
			service_type_id: identifier
				.nullable()
				.optional()
				.describe('The service type categorizing this line item.'),
			tax_rate_id: identifier
				.optional()
				.describe('The tax rate applied to this line item.'),
		}),
	}),
	'lineItems.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				description: z.string().optional(),
				discount: z
					.number()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe(
						'The discount applied to this line item, expressed as a percentage (0–100).',
					),
				position: z
					.number()
					.int()
					.optional()
					.describe('The display order of this line item within the invoice.'),
				quantity: z
					.number()
					.optional()
					.describe(
						'The quantity of units for this line item; for percentage billing types, expressed as a percentage value.',
					),
				tax_name: z
					.string()
					.optional()
					.describe(
						'The display name of the tax applied to this line item (e.g. VAT).',
					),
				tax_value: z
					.number()
					.optional()
					.describe(
						'The computed tax amount for this line item (amount × tax_value).',
					),
				unit_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'ID of the unit of measure for this line item (e.g. hour, day, piece).',
					),
				unit_price: z
					.number()
					.int()
					.optional()
					.describe(
						"The price per unit for this line item in the invoice's currency.",
					),
				budget_ids: z.array(identifier).optional(),
				expense_id: identifier
					.nullable()
					.optional()
					.describe(
						'The project expense linked to this line item, if this line item was generated from an expense.',
					),
				invoice_id: identifier
					.optional()
					.describe('The invoice this line item belongs to.'),
				kpd_code_id: identifier
					.nullable()
					.optional()
					.describe(
						'The KPD classification code assigned to this line item, used for e-invoicing compliance in Croatia.',
					),
				service_id: identifier
					.nullable()
					.optional()
					.describe(
						'The budget service linked to this line item, if this line item was generated from a service.',
					),
				service_type_id: identifier
					.nullable()
					.optional()
					.describe('The service type categorizing this line item.'),
				tax_rate_id: identifier
					.optional()
					.describe('The tax rate applied to this line item.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'lineItems.remove': z.strictObject({ id: segment }),
	'payments.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: amount, budget_id, company_id, external_id, id, invoice_id, number, paid_after, paid_before, paid_on, project_id, query, subsidiary_id, written_off_on.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: amount, date, invoice_number, note, paid_on, written_off_on.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, invoice.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'payments.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, invoice.'),
	}),
	'payments.create': z.strictObject({
		body: z.strictObject({
			amount: z
				.number()
				.int()
				.describe("The payment amount in the invoice's currency."),
			note: z
				.string()
				.nullable()
				.optional()
				.describe('An optional note or memo about this payment.'),
			paid_on: day
				.nullable()
				.optional()
				.describe('Date when the payment was received (paid).'),
			written_off_on: day
				.nullable()
				.optional()
				.describe(
					'Date when this payment was written off as uncollectable, or null if the payment is not written off.',
				),
			invoice_id: identifier.describe(
				'The invoice this payment was applied to.',
			),
		}),
	}),
	'payments.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				amount: z
					.number()
					.int()
					.optional()
					.describe("The payment amount in the invoice's currency."),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('An optional note or memo about this payment.'),
				paid_on: day
					.nullable()
					.optional()
					.describe('Date when the payment was received (paid).'),
				written_off_on: day
					.nullable()
					.optional()
					.describe(
						'Date when this payment was written off as uncollectable, or null if the payment is not written off.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'payments.remove': z.strictObject({ id: segment }),
	'invoiceAttributions.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, budget_id, invoice_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, invoice, budget, service.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'invoiceAttributions.get': z.strictObject({ id: segment }),
	'invoiceAttributions.create': z.strictObject({
		body: z.strictObject({
			amount: z
				.number()
				.int()
				.describe("The attributed amount in the invoice's currency."),
			date_from: day
				.nullable()
				.optional()
				.describe(
					'Date from which the attributed period starts, or null if not specified.',
				),
			date_to: day
				.nullable()
				.optional()
				.describe(
					'Date on which the attributed period ends, or null if not specified.',
				),
			budget_id: identifier
				.optional()
				.describe('The budget (deal) this invoice attribution is linked to.'),
			invoice_id: identifier
				.optional()
				.describe('The invoice this attribution belongs to.'),
			service_id: identifier.optional(),
		}),
	}),
	'invoiceAttributions.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				amount: z
					.number()
					.int()
					.optional()
					.describe("The attributed amount in the invoice's currency."),
				date_from: day
					.nullable()
					.optional()
					.describe(
						'Date from which the attributed period starts, or null if not specified.',
					),
				date_to: day
					.nullable()
					.optional()
					.describe(
						'Date on which the attributed period ends, or null if not specified.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'invoiceAttributions.remove': z.strictObject({ id: segment }),
	'paymentReminders.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: id, invoice_id, payment_reminder_sequence_id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: scheduled_on.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, invoice, payment_reminder_sequence.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'paymentReminders.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, invoice, payment_reminder_sequence.',
			),
	}),
	'paymentReminders.create': z.strictObject({
		body: z
			.strictObject({
				bcc: z.array(z.string()).optional(),
				before_due_date: z.boolean().optional(),
				body: z.string().optional().describe('HTML.'),
				cc: z.array(z.string()).optional(),
				from: z.string().optional(),
				reminder_period: z.number().int().optional(),
				subject: z.string().optional(),
				to: z.array(z.string()).nullable().optional(),
				invoice_id: identifier.nullable().optional(),
				payment_reminder_sequence_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'paymentReminders.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				bcc: z.array(z.string()).optional(),
				before_due_date: z.boolean().optional(),
				body: z.string().optional().describe('HTML.'),
				cc: z.array(z.string()).optional(),
				from: z.string().optional(),
				reminder_period: z.number().int().optional(),
				subject: z.string().optional(),
				to: z.array(z.string()).nullable().optional(),
				invoice_id: identifier.nullable().optional(),
				payment_reminder_sequence_id: identifier.nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'paymentReminders.remove': z.strictObject({ id: segment }),
	'paymentReminderSequences.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, default_sequence.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: default_sequence.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, payment_reminders.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'paymentReminderSequences.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, creator, updater, payment_reminders.',
			),
	}),
	'automaticInvoicingRules.list': z.strictObject({
		filter: filter.optional().describe('Fields: budget_id, creator_id, id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, budget, creator.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'automaticInvoicingRules.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, budget, creator.',
			),
	}),
	'automaticInvoicingRules.create': z.strictObject({
		body: z
			.strictObject({
				creation_offset: z
					.number()
					.int()
					.optional()
					.describe(
						'Number of time units to offset invoice creation from the reference date.',
					),
				creation_offset_unit: z
					.enum(['day', 'week', 'month'])
					.optional()
					.describe(
						'The time unit for the creation offset (e.g. days, weeks, months).',
					),
				reference_date: z
					.enum(['start_date', 'end_date'])
					.optional()
					.describe(
						'The reference date used to calculate when invoices are created (e.g. period_start, period_end).',
					),
				skip_weekends: z
					.boolean()
					.optional()
					.describe(
						'When true, invoice creation is shifted to the next working day if the scheduled date falls on a weekend.',
					),
				current_period: z
					.enum(['create_now', 'skip'])
					.nullable()
					.optional()
					.describe(
						'What to do when the computed `next_invoice_date` is today or earlier in the account time zone. Write-only, never returned and never stored.',
					),
				budget_id: identifier
					.optional()
					.describe('The budget this automatic invoicing rule applies to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'automaticInvoicingRules.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				creation_offset: z
					.number()
					.int()
					.optional()
					.describe(
						'Number of time units to offset invoice creation from the reference date.',
					),
				creation_offset_unit: z
					.enum(['day', 'week', 'month'])
					.optional()
					.describe(
						'The time unit for the creation offset (e.g. days, weeks, months).',
					),
				reference_date: z
					.enum(['start_date', 'end_date'])
					.optional()
					.describe(
						'The reference date used to calculate when invoices are created (e.g. period_start, period_end).',
					),
				skip_weekends: z
					.boolean()
					.optional()
					.describe(
						'When true, invoice creation is shifted to the next working day if the scheduled date falls on a weekend.',
					),
				current_period: z
					.enum(['create_now', 'skip'])
					.nullable()
					.optional()
					.describe(
						'What to do when the computed `next_invoice_date` is today or earlier in the account time zone. Write-only, never returned and never stored.',
					),
				budget_id: identifier
					.optional()
					.describe('The budget this automatic invoicing rule applies to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'automaticInvoicingRules.remove': z.strictObject({ id: segment }),
	'taxRates.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, name, primary_component_name, primary_component_value, secondary_component_name, secondary_component_value, status.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: name, subsidiary_name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'taxRates.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
	}),
	'taxRates.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The display name of this tax rate.'),
			primary_component_name: z
				.string()
				.nullable()
				.optional()
				.describe('The name of the primary tax component (e.g. VAT, GST).'),
			primary_component_value: z
				.number()
				.min(-100)
				.max(100)
				.nullable()
				.optional()
				.describe('The percentage value of the primary tax component.'),
			secondary_component_name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The name of the secondary tax component (e.g. a regional surtax).',
				),
			secondary_component_value: z
				.number()
				.min(-100)
				.max(100)
				.nullable()
				.optional()
				.describe('The percentage value of the secondary tax component.'),
			subsidiary_id: identifier.describe(
				'The subsidiary this tax rate is associated with.',
			),
		}),
	}),
	'taxRates.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe('The display name of this tax rate.'),
				primary_component_name: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The label for the primary tax component (e.g. VAT or GST).',
					),
				primary_component_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe('The percentage value of the primary tax component.'),
				secondary_component_name: z
					.string()
					.nullable()
					.optional()
					.describe(
						'The label for the optional secondary tax component (e.g. PST in Canada).',
					),
				secondary_component_value: z
					.number()
					.min(-100)
					.max(100)
					.nullable()
					.optional()
					.describe(
						'The percentage value of the optional secondary tax component.',
					),
				subsidiary_id: identifier
					.optional()
					.describe('The subsidiary this tax rate is associated with.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'taxRates.archive': z.strictObject({ id: segment }),
	'taxRates.restore': z.strictObject({ id: segment }),
	'documentTypes.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: document_template_id, exportable_type_id, id, status, subsidiary_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, subsidiary, document_style, attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'documentTypes.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, subsidiary, document_style, attachments.',
			),
	}),
	'bankAccounts.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: bank_name, id, name, status, subsidiary_id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: id, name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'bankAccounts.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
	}),
	'exchangeRates.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, date, out_of_date.'),
		sort: z
			.string()
			.optional()
			.describe('Put - in front for newest or highest first. Fields: date.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'expenses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: allocation_status, approved_at, designated_approver_id, updated_at, updater_id, approved_by_actual_approver_id, approved_for_assigned_approver_id, amount, amount_with_tax, approval_status, approver_id, assigned_approver_id, awaiting_approval_from_approver_id, billable_amount, company_id, created_at, creator_id, currency, custom_fields, date, date_after, date_before, deal_id, draft, export_status, full_query, id, invoice_id, invoiced, invoicing_status, name, paid_on, paid_on_after, paid_on_before, pay_on, pay_on_after, pay_on_before, person_id, profit, project_id, purchase_order_id, quantity, query, quote_type, recognized_revenue, reimbursable, reimbursed_on, reimbursement, responsible_id, section_name, service_id, service_type_id, stage_type, status, tax_rate_id, vendor_id, with_draft.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: amount, amount_with_tax, billable_amount, created_at, custom_fields, date, deal_company_name, deal_name, deal_project_name, draft, id, name, paid_on, pay_on, profit, recognized_revenue, service_name, service_type_name, tax_rate_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, deal, budget, service_type, person, creator, updater, approver, rejecter, vendor, import, service, purchase_order, tax_rate, invoice_attribution, line_item, credited_line_item, attachment, custom_field_people, custom_field_attachments, approval_statuses, expense_line_items.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'expenses.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, deal, budget, service_type, person, creator, updater, approver, rejecter, vendor, import, service, purchase_order, tax_rate, invoice_attribution, line_item, credited_line_item, attachment, custom_field_people, custom_field_attachments, approval_statuses, expense_line_items.',
			),
	}),
	'expenses.create': z.strictObject({
		body: z
			.strictObject({
				amount: z
					.number()
					.int()
					.optional()
					.describe('Unit cost of the expense in the expense currency.'),
				billable_amount: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Amount to be billed to the client in the expense currency. Ignored if markup is sent in the same request — `markup` takes precedence and `billable_amount` is recalculated from it.',
					),
				currency: z
					.string()
					.optional()
					.describe('Currency code of the expense.'),
				custom_fields: customFields.optional(),
				date: day.optional().describe('Date when the expense was incurred.'),
				description: z.string().nullable().optional(),
				expense_line_items: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							position: z.number().int().optional(),
							quantity: z.number().optional(),
							unit_price: z.number().int().optional(),
						}),
					)
					.optional()
					.describe('Individual line items if the expense has multiple items.'),
				markup: z
					.union([z.string(), z.number()])
					.optional()
					.describe(
						'The markup percentage applied on top of the expense cost when billing to the client. Takes precedence over `billable_amount` if both are sent in the same request.',
					),
				name: z
					.string()
					.optional()
					.describe(
						'What the expense was for (travel, software, external costs, etc.).',
					),
				paid_on: day
					.nullable()
					.optional()
					.describe('Date when the expense was actually paid.'),
				pay_on: day.nullable().optional().describe('Due date for payment.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('Position of this expense.'),
				quantity: z
					.union([z.string(), z.number()])
					.nullable()
					.optional()
					.describe('Number of units on the expense.'),
				reimbursable: z
					.boolean()
					.optional()
					.describe(
						'Whether this expense is eligible for reimbursement to the person.',
					),
				tax_inclusion: z
					.boolean()
					.optional()
					.describe('Whether the amount includes tax or is tax-exclusive.'),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('Receipt or document attached to this expense.'),
				person_id: identifier
					.nullable()
					.optional()
					.describe('The person the expense was incurred for.'),
				purchase_order_id: identifier
					.nullable()
					.optional()
					.describe('The purchase order this expense belongs to, if any.'),
				service_id: identifier
					.nullable()
					.optional()
					.describe('The budget service this expense is allocated to.'),
				tax_rate_id: identifier
					.nullable()
					.optional()
					.describe('The tax rate applied to this expense.'),
				vendor_id: identifier
					.nullable()
					.optional()
					.describe('The vendor company this expense was paid to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'expenses.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				custom_fields: customFields.optional(),
				date: day.optional().describe('Date when the expense was incurred.'),
				description: z.string().nullable().optional(),
				name: z
					.string()
					.optional()
					.describe(
						'What the expense was for (travel, software, external costs, etc.).',
					),
				pay_on: day.nullable().optional().describe('Due date for payment.'),
				position: z
					.number()
					.int()
					.optional()
					.describe('Position of this expense.'),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('Receipt or document attached to this expense.'),
				person_id: identifier
					.nullable()
					.optional()
					.describe('The person the expense was incurred for.'),
				purchase_order_id: identifier
					.nullable()
					.optional()
					.describe('The purchase order this expense belongs to, if any.'),
				service_id: identifier
					.nullable()
					.optional()
					.describe('The budget service this expense is allocated to.'),
				vendor_id: identifier
					.nullable()
					.optional()
					.describe('The vendor company this expense was paid to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'expenses.remove': z.strictObject({ id: segment }),
	'expenses.updateAmounts': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				amount: z
					.number()
					.int()
					.optional()
					.describe('Unit cost of the expense in the expense currency.'),
				billable_amount: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Amount to be billed to the client in the expense currency. Ignored if markup is sent in the same request — `markup` takes precedence and `billable_amount` is recalculated from it.',
					),
				currency: z
					.string()
					.optional()
					.describe('Currency code of the expense.'),
				expense_line_items: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							position: z.number().int().optional(),
							quantity: z.number().optional(),
							unit_price: z.number().int().optional(),
						}),
					)
					.optional()
					.describe('Individual line items if the expense has multiple items.'),
				markup: z
					.union([z.string(), z.number()])
					.optional()
					.describe(
						'The markup percentage applied on top of the expense cost when billing to the client. Takes precedence over `billable_amount` if both are sent in the same request.',
					),
				paid_on: day
					.nullable()
					.optional()
					.describe('Date when the expense was actually paid.'),
				quantity: z
					.union([z.string(), z.number()])
					.nullable()
					.optional()
					.describe('Number of units on the expense.'),
				reimbursable: z
					.boolean()
					.optional()
					.describe(
						'Whether this expense is eligible for reimbursement to the person.',
					),
				tax_inclusion: z
					.boolean()
					.optional()
					.describe('Whether the amount includes tax or is tax-exclusive.'),
				tax_rate_id: identifier
					.nullable()
					.optional()
					.describe('The tax rate applied to this expense.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'expenses.approve': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z.string().optional(),
				approver_id: identifier
					.optional()
					.describe('The person who approved this expense.'),
			})
			.optional(),
	}),
	'expenses.unapprove': z.strictObject({ id: segment }),
	'expenses.reject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z.string().optional(),
				rejected_reason: z
					.string()
					.optional()
					.describe('Reason why the expense was rejected.'),
				approver_id: identifier
					.optional()
					.describe('The person who approved this expense.'),
			})
			.optional(),
	}),
	'expenses.unreject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				note: z.string().optional(),
				approver_id: identifier
					.optional()
					.describe('The person who approved this expense.'),
			})
			.optional(),
	}),
	'bills.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: date, description, due_date, id, invoice_number, purchase_order_id, total_cost, total_received.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: id, purchase_order_id, invoice_number, description, date, due_date, created_at, total_cost, total_received.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, purchase_order, creator, deal, attachment.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'bills.get': z.strictObject({ id: segment }),
	'bills.create': z.strictObject({
		body: z
			.strictObject({
				date: day
					.nullable()
					.optional()
					.describe('The date the bill was issued.'),
				description: z.string().nullable().optional(),
				due_date: day
					.nullable()
					.optional()
					.describe('The payment due date for this bill.'),
				invoice_number: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The vendor's invoice number or reference code for this bill.",
					),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe(
						'The attachment (receipt or document) associated with this bill.',
					),
				purchase_order_id: identifier
					.optional()
					.describe('The purchase order this bill is received against.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'bills.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: day
					.nullable()
					.optional()
					.describe('The date the bill was issued.'),
				description: z.string().nullable().optional(),
				due_date: day
					.nullable()
					.optional()
					.describe('The payment due date for this bill.'),
				invoice_number: z
					.string()
					.nullable()
					.optional()
					.describe(
						"The vendor's invoice number or reference code for this bill.",
					),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe(
						'The attachment (receipt or document) associated with this bill.',
					),
				purchase_order_id: identifier
					.optional()
					.describe('The purchase order this bill is received against.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'bills.remove': z.strictObject({ id: segment }),
	'purchaseOrders.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, deal_id, delivery_on, id, issued_on, number, payment_status_id, project_id, query, received_on, sent_on, sent_status, status_id, total_cost, total_cost_with_tax, total_received, vendor_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, deal_id, deal_name, delivery_on, id, issued_on, number, payment_status_id, received_on, sent_on, sent_status, status_id, total_cost, total_cost_with_tax, total_received, vendor, vendor_id.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, vendor, deal, creator, document_type, attachment, bill_to, bill_from.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'purchaseOrders.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, vendor, deal, creator, document_type, attachment, bill_to, bill_from.',
			),
	}),
	'purchaseOrders.create': z.strictObject({
		body: z
			.strictObject({
				currency: z
					.string()
					.optional()
					.describe('The currency of this purchase order.'),
				delivery_on: day
					.optional()
					.describe(
						'Date when the goods or services covered by this purchase order are expected to be delivered.',
					),
				issued_on: day
					.optional()
					.describe('Date when this purchase order was issued.'),
				note: z
					.string()
					.optional()
					.describe('The note or description body of this purchase order.'),
				subject: z
					.string()
					.optional()
					.describe('The subject line of this purchase order.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Array of IDs of users subscribed to receive notifications about this purchase order.',
					),
				deal_id: z
					.json()
					.optional()
					.describe(
						'ID of the deal (budget) this purchase order is linked to.',
					),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('The file attachment associated with this purchase order.'),
				document_type_id: identifier
					.optional()
					.describe('The document type associated with this purchase order.'),
				vendor_id: identifier
					.optional()
					.describe(
						'The vendor (client/company) this purchase order was sent to.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'purchaseOrders.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				currency: z
					.string()
					.optional()
					.describe('The currency of this purchase order.'),
				delivery_on: day
					.optional()
					.describe(
						'Date when the goods or services covered by this purchase order are expected to be delivered.',
					),
				issued_on: day
					.optional()
					.describe('Date when this purchase order was issued.'),
				note: z
					.string()
					.optional()
					.describe('The note or description body of this purchase order.'),
				subject: z
					.string()
					.optional()
					.describe('The subject line of this purchase order.'),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Array of IDs of users subscribed to receive notifications about this purchase order. The list may replace the one that is there, so send every entry.',
					),
				attachment_id: identifier
					.nullable()
					.optional()
					.describe('The file attachment associated with this purchase order.'),
				deal_id: identifier
					.optional()
					.describe('The deal (budget) this purchase order is linked to.'),
				document_type_id: identifier
					.optional()
					.describe('The document type associated with this purchase order.'),
				vendor_id: identifier
					.optional()
					.describe(
						'The vendor (client/company) this purchase order was sent to.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'purchaseOrders.remove': z.strictObject({ id: segment }),
	'purchaseOrders.send': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				bcc: z
					.array(z.string())
					.optional()
					.describe('List of BCC recipient email addresses.'),
				body: z.string().optional().describe('HTML.'),
				cc: z
					.array(z.string())
					.optional()
					.describe('List of CC recipient email addresses.'),
				from: z
					.string()
					.optional()
					.describe(
						'Sender email address. Must belong to a connected email integration account.',
					),
				subject: z
					.string()
					.optional()
					.describe(
						'Short title or reference shown at the top of the purchase order document.',
					),
				to: z
					.array(z.string())
					.optional()
					.describe(
						'List of recipient email addresses. At least one is required.',
					),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe('The file attachment associated with this purchase order.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'bookings.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: parent_company_id, absence_type, date, service_id, service_type_id, time, tags, after, approval_status, approved_at, approver_id, autotracking, before, billing_type_id, booking_type, budget_id, canceled, canceled_at, company_id, created_at, custom_fields, draft, ended_on, event_id, id, last_activity_at, note, origin_id, people_custom_fields, person_id, person_subsidiary_id, person_type, project_id, project_type, rejected_at, resource_request_id, stage_type, started_on, status, task_id, updated_at, with_draft.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: draft, last_activity_at, started_on.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: approval_statuses, approver, attachments, canceler, creator, custom_field_attachments, custom_field_people, event, organization, origin, person, rejecter, resource_request, scenario_item, service, task, updater.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'bookings.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: approval_statuses, approver, attachments, canceler, creator, custom_field_attachments, custom_field_people, event, organization, origin, person, rejecter, resource_request, scenario_item, service, task, updater.',
			),
	}),
	'bookings.create': z.strictObject({
		body: z.strictObject({
			autotracking: z
				.boolean()
				.optional()
				.describe(
					'When true, time entries are automatically tracked against this booking.',
				),
			booking_method_id: z
				.union([
					z.union([z.literal(1), z.literal(2), z.literal(3)]),
					z.enum(['1', '2', '3']),
				])
				.optional()
				.describe(
					'ID of the booking method used to create this booking (e.g. hours per day, percentage, total hours).',
				),
			custom_fields: customFields.optional(),
			draft: z
				.boolean()
				.optional()
				.describe('Whether the booking is tentative (draft) or confirmed.'),
			ended_on: day.describe('Booking end date.'),
			event_id: identifier
				.nullable()
				.optional()
				.describe('ID of the absence event category for this booking.'),
			note: z
				.string()
				.nullable()
				.optional()
				.describe('An optional note or description for this booking.'),
			percentage: z
				.number()
				.int()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe(
					"Scheduled time as a percentage of the person's daily capacity.",
				),
			started_on: day.describe('The start date of the booking.'),
			time: z
				.number()
				.int()
				.min(0)
				.max(1440)
				.nullable()
				.optional()
				.describe('Minutes.'),
			total_time: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'The total booked time in minutes across the entire booking period.',
				),
			attachment_ids: z
				.array(identifier)
				.optional()
				.describe('Files attached to this booking.'),
			origin_id: identifier
				.nullable()
				.optional()
				.describe(
					'The booking origin (e.g. the resource request that generated this booking).',
				),
			person_id: identifier.describe('The person assigned to this booking.'),
			resource_request_id: identifier
				.nullable()
				.optional()
				.describe('The resource request this booking fulfills, if applicable.'),
			service_id: identifier
				.nullable()
				.optional()
				.describe('The budget service being scheduled in this booking.'),
			task_id: identifier
				.nullable()
				.optional()
				.describe('The task associated with this booking, if applicable.'),
		}),
	}),
	'bookings.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				autotracking: z
					.boolean()
					.optional()
					.describe(
						'When true, time entries are automatically tracked against this booking.',
					),
				booking_method_id: z
					.union([
						z.union([z.literal(1), z.literal(2), z.literal(3)]),
						z.enum(['1', '2', '3']),
					])
					.optional()
					.describe(
						'ID of the booking method used to create this booking (e.g. hours per day, percentage, total hours).',
					),
				custom_fields: customFields.optional(),
				draft: z
					.boolean()
					.optional()
					.describe('Whether the booking is tentative (draft) or confirmed.'),
				ended_on: day.optional().describe('Booking end date.'),
				event_id: identifier
					.nullable()
					.optional()
					.describe('ID of the absence event category for this booking.'),
				note: z
					.string()
					.nullable()
					.optional()
					.describe('An optional note or description for this booking.'),
				percentage: z
					.number()
					.int()
					.min(0)
					.max(100)
					.nullable()
					.optional()
					.describe(
						"Scheduled time as a percentage of the person's daily capacity.",
					),
				started_on: day.optional().describe('The start date of the booking.'),
				time: z
					.number()
					.int()
					.min(0)
					.max(1440)
					.nullable()
					.optional()
					.describe('Minutes.'),
				total_time: z
					.number()
					.int()
					.min(0)
					.nullable()
					.optional()
					.describe(
						'The total booked time in minutes across the entire booking period.',
					),
				attachment_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Files attached to this booking. The list may replace the one that is there, so send every entry.',
					),
				origin_id: identifier
					.nullable()
					.optional()
					.describe(
						'The booking origin (e.g. the resource request that generated this booking).',
					),
				person_id: identifier
					.optional()
					.describe('The person assigned to this booking.'),
				resource_request_id: identifier
					.nullable()
					.optional()
					.describe(
						'The resource request this booking fulfills, if applicable.',
					),
				service_id: identifier
					.nullable()
					.optional()
					.describe('The budget service being scheduled in this booking.'),
				task_id: identifier
					.nullable()
					.optional()
					.describe('The task associated with this booking, if applicable.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'bookings.remove': z.strictObject({ id: segment }),
	'resourceRequests.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: tags, created_at, creator_id, custom_fields, deleted_at, ended_on, id, job_title, query, resolved_at, resolver_id, service_id, service_type_id, started_on, status, subsidiary_id, team_id, time, time_to_close, title, workplace_id, job_role_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: booking_method_id, created_at, creator, ended_on, id, percentage, resolved_at, resolver, service, started_on, status, time, total_time.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service, creator, resolver, custom_field_people, custom_field_attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'resourceRequests.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, service, creator, resolver, custom_field_people, custom_field_attachments.',
			),
	}),
	'resourceRequests.create': z.strictObject({
		body: z.strictObject({
			booking_method_id: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.describe(
					'The booking method ID specifying how the requested time is tracked.',
				),
			currency: z
				.string()
				.describe(
					'The currency code used for cost calculations on this resource request.',
				),
			custom_fields: customFields.optional(),
			ended_on: day.describe(
				'The end date of the requested resource allocation period.',
			),
			fields: z
				.strictObject({
					tags: z.array(z.string()).optional(),
					job_role_id: identifier.optional(),
					job_title: z.string().optional(),
					preferred_person_ids: z.array(identifier).optional(),
					service_type_ids: z.array(identifier).optional(),
					subsidiary_id: identifier.optional(),
					team_ids: z.array(identifier).optional(),
				})
				.optional()
				.describe(
					'A JSON object containing additional structured fields such as job_title, subsidiary_id, team_ids, service_type_ids, and tags.',
				),
			max_cost_per_hour: z
				.number()
				.int()
				.optional()
				.describe(
					'The maximum cost per hour for the requested resource in the request currency.',
				),
			note: z
				.string()
				.optional()
				.describe(
					'An optional HTML note providing additional context for this resource request.',
				),
			percentage: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe(
					'The requested allocation percentage from 0 to 100 when using percentage-based booking.',
				),
			started_on: day.describe(
				'The start date of the requested resource allocation period.',
			),
			time: z.number().int().min(0).optional().describe('Minutes.'),
			title: z
				.string()
				.describe('The title describing the resource being requested.'),
			total_time: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'The total requested time in minutes when using total-hours booking.',
				),
			service_id: identifier
				.optional()
				.describe(
					'The JSON:API relationship object for the service this resource request belongs to.',
				),
			subscriber_ids: z
				.array(identifier)
				.optional()
				.describe('People who get updates about it.'),
		}),
	}),
	'resourceRequests.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				booking_method_id: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'The booking method ID specifying how the requested time is tracked.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency code used for cost calculations on this resource request.',
					),
				custom_fields: customFields.optional(),
				ended_on: day
					.optional()
					.describe(
						'The end date of the requested resource allocation period.',
					),
				fields: z
					.strictObject({
						tags: z.array(z.string()).optional(),
						job_role_id: identifier.optional(),
						job_title: z.string().optional(),
						preferred_person_ids: z.array(identifier).optional(),
						service_type_ids: z.array(identifier).optional(),
						subsidiary_id: identifier.optional(),
						team_ids: z.array(identifier).optional(),
					})
					.optional()
					.describe(
						'A JSON object containing additional structured fields such as job_title, subsidiary_id, team_ids, service_type_ids, and tags.',
					),
				max_cost_per_hour: z
					.number()
					.int()
					.optional()
					.describe(
						'The maximum cost per hour for the requested resource in the request currency.',
					),
				note: z
					.string()
					.optional()
					.describe(
						'An optional HTML note providing additional context for this resource request.',
					),
				percentage: z
					.number()
					.int()
					.min(0)
					.max(100)
					.optional()
					.describe(
						'The requested allocation percentage from 0 to 100 when using percentage-based booking.',
					),
				started_on: day
					.optional()
					.describe(
						'The start date of the requested resource allocation period.',
					),
				time: z.number().int().min(0).optional().describe('Minutes.'),
				title: z
					.string()
					.optional()
					.describe('The title describing the resource being requested.'),
				total_time: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'The total requested time in minutes when using total-hours booking.',
					),
				service_id: identifier
					.optional()
					.describe(
						'The JSON:API relationship object for the service this resource request belongs to.',
					),
				subscriber_ids: z
					.array(identifier)
					.optional()
					.describe(
						'People who get updates about it. The list may replace the one that is there, so send every entry.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'resourceRequests.remove': z.strictObject({ id: segment }),
	'resourceRequests.resolve': z.strictObject({
		id: segment,
		body: z.strictObject({ bookings: z.array(z.record(z.string(), z.json())) }),
	}),
	'resourceRequests.reject': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				rejected_reason: z
					.string()
					.optional()
					.describe(
						'The reason provided when the resource request was rejected.',
					),
			})
			.optional(),
	}),
	'resourceRequests.cancel': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				rejected_reason: z
					.string()
					.optional()
					.describe(
						'The reason provided when the resource request was rejected.',
					),
			})
			.optional(),
	}),
	'absenceTypes.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: name, absence_type, half_day_bookings, id, limitation_type, limited, status, sync_personal_integrations.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'absenceTypes.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
	}),
	'entitlements.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: description, allocated, date, end_date, event_id, id, person_id, start_date, used.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: end_date, event, person, start_date.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, event, person, approval_workflow.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'entitlements.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, event, person, approval_workflow.',
			),
	}),
	'entitlements.create': z.strictObject({
		body: z.strictObject({
			allocated: z
				.number()
				.describe(
					'The number of days (or hours) allocated to the person for this time-off category.',
				),
			end_date: day.describe(
				'The date when this entitlement period ends. After this date, unused hours may expire.',
			),
			event_id: identifier
				.optional()
				.describe(
					'The ID of the absence category (event) this entitlement applies to.',
				),
			note: z
				.string()
				.nullable()
				.optional()
				.describe(
					'An optional note explaining the reason for this entitlement.',
				),
			start_date: day.describe('The date when this entitlement period starts.'),
			person_id: identifier.describe('The person this entitlement applies to.'),
		}),
	}),
	'entitlements.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				allocated: z
					.number()
					.optional()
					.describe(
						'Total hours allocated to this person for the absence category in the entitlement period.',
					),
				end_date: day
					.optional()
					.describe(
						'The date when this entitlement period ends. After this date, unused hours may expire.',
					),
				event_id: identifier
					.optional()
					.describe(
						'The ID of the absence category (event) this entitlement covers.',
					),
				note: z
					.string()
					.nullable()
					.optional()
					.describe(
						'Optional note providing additional context for this entitlement allocation.',
					),
				start_date: day
					.optional()
					.describe('The date when this entitlement period starts.'),
				person_id: identifier
					.optional()
					.describe('The person this entitlement applies to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'entitlements.remove': z.strictObject({ id: segment }),
	'jobRoles.list': z.strictObject({
		filter: filter.optional().describe('Fields: id, query, status.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, name.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'jobRoles.get': z.strictObject({ id: segment }),
	'holidayCalendars.list': z.strictObject({
		filter: filter.optional().describe('Fields: subsidiary_id, id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, subsidiary.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'holidayCalendars.get': z.strictObject({ id: segment }),
	'holidays.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: date, id, after, before, holiday_calendar_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, holiday_calendar, creator.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'holidays.get': z.strictObject({ id: segment }),
	'holidays.create': z.strictObject({
		body: z.strictObject({
			date: day.describe('The date of this holiday.'),
			name: z
				.string()
				.describe('The name of this holiday (e.g. Christmas Day).'),
			holiday_calendar_id: identifier.describe(
				'The holiday calendar this holiday belongs to.',
			),
		}),
	}),
	'holidays.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				date: day.optional().describe('The date of this holiday.'),
				name: z
					.string()
					.optional()
					.describe('The name of this holiday (e.g. Christmas Day).'),
				holiday_calendar_id: identifier
					.optional()
					.describe('The holiday calendar this holiday belongs to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'holidays.remove': z.strictObject({ id: segment }),
	'salaries.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: ended_on, id, started_on, after, before, person_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, holiday_calendar.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'salaries.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, person, holiday_calendar.',
			),
	}),
	'salaries.create': z.strictObject({
		body: z.strictObject({
			alternating_hours: z
				.boolean()
				.optional()
				.describe(
					'Alternating working hours schedule, if the organization has the alternating work hours feature enabled.',
				),
			cost: z
				.number()
				.int()
				.describe(
					"The person's cost in the salary's native currency (amount in cents).",
				),
			currency: z
				.string()
				.describe('The currency code of this salary record (e.g. USD, EUR).'),
			ended_on: day
				.nullable()
				.optional()
				.describe('The date this salary period ends, or null for ongoing.'),
			note: z
				.string()
				.optional()
				.describe('An optional note or description for this salary record.'),
			overhead: z
				.boolean()
				.optional()
				.describe(
					'When true, this salary entry is counted as overhead cost rather than direct project cost.',
				),
			salary_type_id: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				])
				.describe('The salary type ID (e.g. hourly, monthly, annual).'),
			started_on: day
				.optional()
				.describe('Date when this salary record becomes effective.'),
			working_hours: z
				.array(z.number())
				.min(14)
				.max(14)
				.describe('The working hours per day for this salary.'),
			holiday_calendar_id: identifier
				.nullable()
				.optional()
				.describe(
					"The associated holiday calendar that determines the person's non-working days.",
				),
			person_id: identifier.describe(
				'The person this salary record applies to.',
			),
		}),
	}),
	'salaries.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				alternating_hours: z
					.boolean()
					.optional()
					.describe(
						'Alternating working hours schedule, if the organization has the alternating work hours feature enabled.',
					),
				cost: z
					.number()
					.int()
					.optional()
					.describe(
						"The person's cost in the salary's native currency (amount in cents).",
					),
				currency: z
					.string()
					.optional()
					.describe('The currency code of this salary record (e.g. USD, EUR).'),
				ended_on: day
					.nullable()
					.optional()
					.describe(
						'The date when this salary record ends. Null if the record is currently active.',
					),
				note: z
					.string()
					.optional()
					.describe('An optional note or description for this salary record.'),
				overhead: z
					.boolean()
					.optional()
					.describe(
						'When true, this salary entry is counted as overhead cost rather than direct project cost.',
					),
				salary_type_id: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
					])
					.optional()
					.describe(
						'ID of the salary type for this record (e.g. hourly, monthly).',
					),
				started_on: day
					.optional()
					.describe('Date when this salary record becomes effective.'),
				working_hours: z
					.array(z.number())
					.min(14)
					.max(14)
					.optional()
					.describe(
						'The weekly working hours schedule for this salary record.',
					),
				holiday_calendar_id: identifier
					.nullable()
					.optional()
					.describe(
						"The associated holiday calendar that determines the person's non-working days.",
					),
				person_id: identifier
					.optional()
					.describe('The person this salary record applies to.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'salaries.remove': z.strictObject({ id: segment }),
	'surveys.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, editable, id, project_id, query, title.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: id, title.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, creator, updater, memberships.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'surveys.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, project, creator, updater, memberships.',
			),
	}),
	'surveys.create': z.strictObject({
		body: z.strictObject({
			description: z.string().nullable().optional(),
			title: z.string().max(255).describe('The title of this survey.'),
			project_id: identifier
				.optional()
				.describe('The project this survey is associated with.'),
		}),
	}),
	'surveys.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				description: z.string().nullable().optional(),
				title: z
					.string()
					.max(255)
					.optional()
					.describe('The title of this survey.'),
				project_id: identifier
					.optional()
					.describe('The project this survey is associated with.'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'surveys.remove': z.strictObject({ id: segment }),
	'surveys.updateAccess': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				anonymous_responses: z.boolean().optional(),
				submission_access: z
					.enum(['nobody', 'project_members', 'organization', 'public'])
					.optional()
					.describe(
						'Controls who can submit responses to this survey: nobody, project_members, organization, or public.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'surveyFields.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: id, include_blocks, archived, global, name, origin_field_id, project_id, show_in_add_edit_views, survey_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, id, name, project_id, survey_id, updated_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, survey, origin_field, options, custom_field_people.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'surveyFields.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, survey, origin_field, options, custom_field_people.',
			),
	}),
	'surveyResponses.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, custom_fields, id, survey_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: created_at, creator, creator_id, custom_fields, id, survey_id, updated_at.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, survey, creator, custom_field_attachments.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'surveyResponses.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: organization, survey, creator, custom_field_attachments.',
			),
	}),
	'notifications.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: last_action_at, after, before, date_after, date_before, dismissed, id, important, mention, project_id, type.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, actor.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'notifications.get': z.strictObject({ id: segment }),
	'notifications.markRead': z.strictObject({ id: segment }),
	'notifications.markUnread': z.strictObject({ id: segment }),
	'webhooks.list': z.strictObject({
		filter: filter
			.optional()
			.describe('Fields: event_id, id, state_id, type_id.'),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, creator.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'webhooks.get': z.strictObject({
		id: segment,
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, creator.'),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			event_id: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(10),
					z.literal(11),
					z.literal(12),
					z.literal(13),
					z.literal(14),
					z.literal(15),
					z.literal(16),
					z.literal(17),
					z.literal(18),
					z.literal(19),
					z.literal(20),
					z.literal(21),
					z.literal(22),
					z.literal(23),
					z.literal(24),
					z.literal(25),
					z.literal(26),
					z.literal(27),
					z.literal(28),
					z.literal(29),
					z.literal(30),
					z.literal(31),
					z.literal(32),
					z.literal(33),
					z.literal(34),
					z.literal(35),
				])
				.describe('The event type that triggers this webhook.'),
			name: z.string().optional().describe('The display name of this webhook.'),
			target_url: z
				.string()
				.refine((value) => !masked(value), hiddenPart)
				.describe('The URL where webhook event payloads are delivered.'),
			type_id: z
				.union([z.literal(1), z.literal(2)])
				.describe('The integration type of this webhook: 1=Webhook, 2=Zapier.'),
		}),
	}),
	'webhooks.update': z.strictObject({
		id: segment,
		body: z
			.strictObject({
				event_id: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
						z.literal(8),
						z.literal(9),
						z.literal(10),
						z.literal(11),
						z.literal(12),
						z.literal(13),
						z.literal(14),
						z.literal(15),
						z.literal(16),
						z.literal(17),
						z.literal(18),
						z.literal(19),
						z.literal(20),
						z.literal(21),
						z.literal(22),
						z.literal(23),
						z.literal(24),
						z.literal(25),
						z.literal(26),
						z.literal(27),
						z.literal(28),
						z.literal(29),
						z.literal(30),
						z.literal(31),
						z.literal(32),
						z.literal(33),
						z.literal(34),
						z.literal(35),
					])
					.optional()
					.describe('The event type that triggers this webhook.'),
				name: z
					.string()
					.optional()
					.describe('The display name of this webhook.'),
				target_url: z
					.string()
					.refine((value) => !masked(value), hiddenPart)
					.optional()
					.describe('The URL where webhook event payloads are delivered.'),
				type_id: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe(
						'The integration type of this webhook: 1=Webhook, 2=Zapier.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'webhooks.remove': z.strictObject({ id: segment }),
	'webhooks.activate': z.strictObject({ id: segment }),
	'webhooks.deactivate': z.strictObject({ id: segment }),
	'webhookLogs.list': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, after, before, id, retry_attempt, retry_job_id, webhook_id.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe('Linked records to return in full: organization, webhook.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.automation': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: automation_created_at, automation_updated_at, count, created_at, creator, description, enabled, name, project, target_id, type_id, updated_at.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: automation, created_at, creator, enabled, organization, project, target, type, updated_at. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.balancingHour': z.strictObject({
		filter: filter.optional().describe('Fields: date, person_id.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, person.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: organization, person. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.bill': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: creator_id, date, deal_id, description, due_date, id, invoice_number, purchase_order_id, total_cost, total_received.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: bill_date, bill_due_date, bill_invoice_number, count, creator, date, deal, due_date, number, payment_status_id, purchase_order, sent_status, status_id, total_cost, total_received, vendor.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: bill, creator, date, deal, due_date, number, organization, payment_status_id, purchase_order, sent_status, status_id, vendor. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.booking': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: parent_company_id, id, tags, absence_type, after, approval_status, approved_at, approver_id, autotracking, before, billing_type_id, booking_type, budget_id, canceled_at, company_id, created_at, custom_fields, date, date_after, date_before, draft, ended_on, ended_on_after, ended_on_before, event_id, formulas, note, people_custom_fields, person_id, person_subsidiary_id, project_id, project_type, rejected_at, service_id, service_type_id, stage_type, started_on, started_on_after, started_on_before, task_id, time, with_draft.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: absence_type, approval_status, approved_at, autotracking, average_blended_rate, average_recognized_margin, billing_type, booking, booking_approved_at, booking_canceled_at, booking_created_at, booking_ended_on, booking_rejected_at, booking_started_on, budget, canceled_at, company, count, created_at, custom_fields, date, deal, draft, event, mandays, people_custom_fields, person, project, project_type, rejected_at, responsible, service, service_type, stage_type, task, time, total_base_cost, total_c.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: absence_type, approval_status, approved_at, autotracking, billing_type, booking, booking_type, budget, canceled_at, company, created_at, custom_fields, date, draft, event, organization, people_custom_fields, person, project, project_type, rejected_at, responsible, service, service_type, stage_type, task. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.budget': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: days_in_current_stage, days_since_created, days_since_last_activity, designated_approver_id, parent_company_id, retainer_interval, overtime_time, budgeted_time_usage, current_occurrence, deal_value_source, estimated_time_usage, retainer, revenue_distribution_base, revenue_distribution_end_on, revenue_distribution_start_on, stage_type, time_entry_mandatory_note, time_entry_mandatory_task, time_entry_requirements, time_to_close, member_person_id, tags, accessible_by_person, actual_rate, approval_policy_id, billable_time, budget_remaining, budget_status, budget_total, budget_usage, budget_used, budget_warning, budgeted_time, closed_at, color_id, company_id, contact_id, contract_id, cost, created_at, creator_id, credited, currency, custom_fields, date, deal_status_id, deal_type_id, delivered_on, discount, draft_invoiced, end_date, estimated_cost, estimated_remaining_time and more.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: applied_scenario_margin, average_actual_rate, average_budget_usage, average_estimated_time_usage, average_forecasted_budget_overrun, average_forecasted_budget_usage, average_forecasted_time_usage, average_invoiced_percentage, average_invoiced_rate, average_profit_margin, budget, budget_client_access, budget_closed_at, budget_created_at, budget_custom_fields, budget_date, budget_delivered_on, budget_end_date, budget_last_activity_at, budget_next_occurrence_on, budget_number, budget_purchase_order.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: budget, closed_at, company, contract, created_at, custom_fields, date, deal_type, delivered_on, designated_approver, end_date, last_activity_at, month, next_occurrence_on, organization, origin_deal, primary_contact, project, project_type, purchase_order_number, quarter, recurring, recurring_ends_on, recurring_interval, recurring_starts_on, responsible, revenue_distribution_type, status, subsidiary, tracking_type_id, week, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.company': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: category, company, company_billing_name, company_code, company_created_at, company_custom_fields, company_last_activity_at, company_name, contact_address, contact_city, contact_country, contact_email, contact_phone, contact_state, contact_website, contact_zipcode, count, created_at, custom_fields, last_activity_at, month, parent_company, payment_terms, payment_terms_type, quarter, status, subsidiary, week, year.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: category, company, contact_address, contact_city, contact_country, contact_email, contact_phone, contact_state, contact_website, contact_zipcode, created_at, custom_fields, last_activity_at, month, organization, parent_company, quarter, status, subsidiary, week, year. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: company, parent_company, subsidiary, parent_company_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.dealFunnel': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: budget_total, created_at, date, formulas, pipeline_id, projected_revenue.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: deal_funnel, deal_status, organization, pipeline. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.deal': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: applied_scenario_margin, average_actual_rate, average_rate, average_retainer_interval_count, average_time_to_close, budget_status, company, contact, count, created_at, creator, custom_fields, date, deal, deal_average_days_in_current_stage, deal_average_days_since_created, deal_average_days_since_last_activity, deal_budget_warning, deal_client_access, deal_closed_at, deal_created_at, deal_custom_fields, deal_date, deal_end_date, deal_last_activity_at, deal_lost_date, deal_number, deal_previous_pr.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, contact, created_at, creator, custom_fields, date, deal, deal_status, deal_value_source, designated_approver, last_activity_at, lost_reason, month, organization, pipeline, previous_deal_status, primary_contact, project, quarter, responsible, revenue_distribution_base, revenue_distribution_end_on, revenue_distribution_start_on, sales_closed_at, sales_closed_on, sales_status_id, stage_status_id, stage_updated_at, subsidiary, tracking_type_id, week, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.entitlement': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: description, absence_type, allocated, date, end_date, event_id, formulas, id, person_id, start_date, used.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: absence_type, count, end_date, entitlement, entitlement_end_date, entitlement_start_date, event, people_custom_fields, person, start_date, subsidiary, total_allocated, total_allocated_minutes, total_available, total_available_minutes, total_pending, total_pending_minutes, total_used, total_used_minutes.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: absence_type, end_date, entitlement, event, organization, people_custom_fields, person, start_date, subsidiary. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.expenseLineItem': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: company, count, date, deal, expense, name, quantity, tax_rate, total_amount, total_amount_tax, total_amount_with_tax, unit_price.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, date, deal, expense, expense_line_item, organization, person, project, service, tax_rate, vendor. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.expense': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: approval_status, approved_at, approver, average_profit_margin, company, count, created_at, creator, custom_fields, date, deal, designated_approver, draft, expense, expense_created_at, expense_date, expense_name, expense_paid_on, expense_pay_on, expense_reimbursed_on, invoiced, invoicing_status, month, name, paid_on, pay_on, person, project, project_id, purchase_order, quantity, quarter, quote_type, reimbursed_on, reimbursement, responsible, section_name, service, service_type, stage_type, status.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: approval_status, approved_at, approver, company, created_at, creator, custom_fields, date, deal, designated_approver, expense, invoice, invoiced, invoicing_status, month, organization, paid_on, pay_on, person, project, purchase_order, quarter, quote_type, reimbursed_on, reimbursement, responsible, section_name, service, service_type, stage_type, status, tax_rate, updated_at, updater, vendor, week, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.financialItem': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: draft_invoiced, parent_company_id, unit, total_billable_worked_time, description, total_billable_scheduled_time, total_overtime_time, total_future_scheduled_time, id, approval_status, billing_type, blended_rate, budget_id, budget_status, budget_total, budget_used, company_id, cost, credited, custom_fields, date, deal_status_id, estimated_cost, financial_item_type, formulas, future, invoiced, origin_deal_id, overhead_cost, person_id, pipeline_id, probability, profit, project_id, project_type_id, responsible_id, revenue, scheduled_cost, scheduled_revenue, section_id, service_id, service_type_id, stage_status, stage_type, subsidiary_id, total_billable_time, total_budgeted_time, total_estimated_time, total_recognized_time, total_scheduled_time, total_time, total_worked_time.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: approval_status, average_blended_rate, average_margin, average_recognized_margin, billing_type, budget, company, company_billing_name, count, custom_fields, date, deal_status, financial_item_date, financial_item_description, financial_item_type, future, origin_deal, person, project, project_type_id, responsible, section, service, service_type, stage_status, stage_type, subsidiary, total_billable_scheduled_time, total_billable_time, total_billable_worked_time, total_budget_total, total_budget_use.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: approval_status, billing_type, budget, company, custom_fields, date, deal_status, financial_item, financial_item_type, future, organization, origin_deal, person, project, project_type, responsible, section, service, service_type, stage_status, stage_type, subsidiary. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		after: z
			.literal('')
			.optional()
			.describe(
				'Send an empty text to read the whole list, then follow links.next with nextLink. Not together with page.',
			),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.invoice': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: automatically_created, average_due_in, average_paid_in, budget, company, company_billing_name, count, created_at, creator, currency, custom_fields, delivery_method, delivery_on, einvoice_status, fiscalization_status, invoice, invoice_aging, invoice_created_at, invoice_custom_fields, invoice_delivery_on, invoice_discount, invoice_invoiced_on, invoice_last_activity_at, invoice_number, invoice_paid_on, invoice_pay_on, invoice_purchase_order_number, invoice_sent_on, invoice_state, invoice_status, in.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, created_at, creator, currency, custom_fields, delivery_method, delivery_on, einvoice_status, fiscalization_status, invoice, invoice_aging, invoice_state, invoice_status, invoice_type, invoiced_on, issuer, last_activity_at, month, organization, overdue_status, paid_on, pay_on, payment_status, quarter, sent_on, sent_status, subsidiary, week, year. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: invoice, company, subsidiary, creator, issuer, company_report, issuer_report, creator_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.lineItem': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: budget, company, count, creator, expense, invoice, kpd_code, service, tax_rate, total_amount, total_amount_tax, total_amount_with_tax, unit_id, unit_price, updater.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, creator, expense, invoice, kpd_code, line_item, organization, service, service_type, unit, updater. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: line_item, invoice, service, expense, creator, updater, company, service_type, kpd_code, invoice_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.page': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, custom_fields, edited_at, full_query, id, last_activity_at, parent_page_id, person_type, project_id, project_status, query, root_page_id, status, subscriber_id, template.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, created_at, creator, custom_fields, edited_at, page, page_id, page_last_activity_at, project, title, updater.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: creator, custom_fields, organization, page, project, updater. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, page, creator, updater, project.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.payment': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: company, count, date, deal, invoice, month, payment, payment_date, payment_external_id, payment_note, payment_paid_on, payment_written_off_on, project, quarter, subsidiary, total_amount, week, year.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, date, invoice, month, organization, payment, quarter, subsidiary, week, year. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, payment, invoice, company, subsidiary, invoice_report, company_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.payrollItem': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: parent_company_id, booking_id, company_id, custom_fields, date, formulas, group, payroll_item_type, person_id, person_status, person_type, role_id, salary_id, salary_type_id, subsidiary_id, time_entry_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: company_id, count, custom_fields, date, end_date, payroll_item_id, payroll_item_type, person, person_status, person_type, role_id, salary_id, salary_type_id, start_date, subsidiary_id, total_availability, total_capacity, total_cost, total_scheduled_time, total_time, total_time_off_cost, total_time_off_time.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: booking, company, custom_fields, date, organization, payroll_item, payroll_item_type, person, person_status, person_type, role, salary, salary_type, subsidiary, time_entry. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, person, salary, time_entry, booking, company, subsidiary, person_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.person': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: approval_policy, autotracking, company, contact_address, contact_city, contact_country, contact_email, contact_phone, contact_state, contact_website, contact_zipcode, count, created_at, custom_fields, custom_role, deactivated_at, job_role, joined_at, last_activity_at, manager, month, offboarding_status, person, person_active_teams, person_created_at, person_custom_fields, person_deactivated_at, person_email, person_first_name, person_joined_at, person_last_activity_at, person_last_name, person_n.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: approval_policy, autotracking, company, contact_address, contact_city, contact_country, contact_email, contact_phone, contact_state, contact_website, contact_zipcode, created_at, custom_fields, custom_role, deactivated_at, job_role, joined_at, last_activity_at, manager, month, offboarding_status, organization, person, quarter, role_id, shared_seat, status, subsidiary, type, week, year. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, person, company, subsidiary, custom_role, job_role, manager, approval_policy, company_report, manager_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.price': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: query, billing_method, billing_type_id, booking_tracking_enabled, company_id, custom_fields, expense_tracking_enabled, id, rate_card_id, rate_card_status, service_type_id, time_tracking_enabled, unit_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: average_discount, average_discount_amount, average_discounted_rate, average_estimated_cost, average_markup, average_markup_amount, average_rate, billing_method, booking_tracking_enabled, company, count, expense_tracking_enabled, price, price_description, price_name, price_quantity, rate_card, rate_card_status, service_type, time_tracking_enabled.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: billing_method, booking_tracking_enabled, company, currency, expense_tracking_enabled, organization, price, rate_card, rate_card_status, service_type, time_tracking_enabled. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.projectMilestone': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: after, assignee_id, before, date, formulas, id, project_id, query, upcoming.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: assignee, color_id, count, created_at, creator, date, icon_id, project, title, upcoming, updated_at.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: assignee, color, created_at, creator, date, icon, organization, project, project_milestone, upcoming, updated_at. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.project': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: parent_company_id, for_tracking, archived_at, subsidiary_id, budget_id, company_id, cost, created_at, custom_fields, estimated_time, formulas, full_query, id, name, number, pending_invoicing, person_id, profit, profit_margin, project_color, project_id, project_number, project_type, projected_revenue, query, responsible_id, revenue, status, template, total_worked_time, worked_time, workflow_id.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: average_profit_margin, company, count, created_at, custom_fields, last_activity_at, month, project, project_created_at, project_custom_fields, project_last_activity_at, project_manager, project_name, project_number, project_status, project_type, quarter, total_cost, total_estimated_time, total_needs_invoicing, total_pending_invoicing, total_profit, total_projected_revenue, total_revenue, total_worked_time, week, year.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: company, created_at, custom_fields, last_activity_at, month, organization, project, project_manager, project_status, project_type, quarter, week, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.proposal': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: budget_total, company_id, created_at, creator_id, date_signed, deal_id, formulas, id, link_status, responsible_id, sent_at, status, status_changed_at, tax_amount, updated_at, approved_by_actual_approver_id, approved_for_assigned_approver_id, awaiting_approval_from_approver_id, approval_status.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: approval_requested_at, approval_status, approved_at, average_tax_rate_value, company, count, created_at, creator, date_signed, deal, link_status, name, responsible, sent_at, signed, signed_by_email, status, status_changed_at, subsidiary, total_budget_total, total_tax_amount, updated_at.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: approval_requested_at, approval_status, approved_at, company, created_at, creator, currency, date_signed, deal, link_status, organization, proposal, responsible, sent_at, signed, status, status_changed_at, subsidiary, updated_at. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, company, deal, creator, proposal, responsible, subsidiary, company_report, deal_report, creator_report, responsible_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.purchaseOrder': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, created_at, creator, deal, delivery_on, issued_on, number, payment_status_id, purchase_order, purchase_order_delivery_on, purchase_order_issued_on, purchase_order_received_on, purchase_order_sent_on, received_on, sent_on, sent_status, status_id, total_cost, total_cost_with_tax, total_received, vendor.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: creator, deal, delivery_on, issued_on, organization, payment_status, project, purchase_order, received_on, sent_on, sent_status, status, vendor. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: report, purchase_order, vendor, creator, deal, project.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.resourceRequest': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: booking_method, created_at, creator, custom_fields, deal_or_budget_report.custom_fields, ended_on, job_role, resolver, resource_request, resource_request_created_at, resource_request_ended_on, resource_request_started_on, service, service_type, started_on, status, subsidiary, time.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: booking_method, created_at, creator, custom_fields, deal_or_budget_report.custom_fields, ended_on, job_role, organization, resolver, resource_request, service, service_type, started_on, status, subsidiary. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.salary': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: annuall_cost, bi_weekly_cost, date, ended_on, estimated_weekly_hours, formulas, holiday_calendar_id, hourly_cost, id, monthly_cost, overhead, people_custom_fields, person_id, salary_id, salary_type_id, started_on, time, weekly_cost.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, date, engagement_ended_on, engagement_started_on, estimated_weekly_hours, overhead, people_custom_fields, person, salary_id, salary_type_id, time, total_annually_cost, total_bi_weekly_cost, total_hourly_cost, total_monthly_cost, total_weekly_cost.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: date, organization, overhead, people_custom_fields, person, salary, salary_type_id. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: person, salary, person_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.service': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: average_actual_rate, average_budget_usage, average_discount, average_forecasted_budget_usage, average_forecasted_time_usage, average_markup, average_profit_margin, billable, billing_method, billing_type, booking_tracking_enabled, budget, budget_cap_enabled, budget_custom_fields, budget_status, company, count, custom_fields, date, deal_custom_fields, deal_status, expense_tracking_enabled, limitation_type, origin_deal, pipeline, project, project_type, responsible, sales_status_id, section, section.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: billable, billing_method, billing_type, booking_tracking_enabled, budget, budget_cap_enabled, budget_custom_fields, budget_status, company, custom_fields, date, deal_custom_fields, deal_status, expense_tracking_enabled, limitation_type, organization, origin_deal, pipeline, project, project_type, recurring, responsible, sales_status, section, section_name, service, service_type, stage_status, stage_type, subsidiary, time_tracking_enabled, unit. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.survey': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: created_at, creator_id, editable, id, project_id, query, title.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, created_at, creator, project, survey, survey_id, title, updater.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: creator, organization, project, survey, updater. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.task': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: assignee, closed_at, company, count, created_at, creator, custom_fields, due_date, folder, last_activity_at, last_actor, month, parent_task, placement, project, quarter, root_task, service, start_date, status, task, task_closed_at, task_created_at, task_custom_fields, task_due_date, task_last_activity_at, task_list, task_number, task_start_date, title, total_billable_time, total_booked_time, total_estimate_at_completion, total_estimation_offset_time, total_future_booked_time, total_initial_estim.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: assignee, closed_at, company, created_at, creator, custom_fields, due_date, folder, last_activity_at, last_actor, month, organization, parent_task, project, quarter, repeating, root_task, service, start_date, status, task, task_list, week, workflow, workflow_status, workflow_status_category_id, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.timeEntry': z.strictObject({
		filter: filter.optional().describe('Field names with values.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: approval_policy, approved_at, approver, autotracked, average_blended_rate, average_recognized_margin, billing_type, budget, company, count, created_at, creator, custom_fields, date, day, deal_subsidiary, designated_approver, ended_at, intercompany_hours, invoiced, invoicing_status, jira_issue_id, jira_issue_status, jira_issue_summary, last_activity_at, last_actor, month, overhead, overtime, overtime_cost_multiplier, people_custom_fields, person, person_manager, person_subsidiary, project, projec.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: approval_policy, approved_at, approver, autotracked, billing_type, budget, company, created_at, creator, custom_fields, date, day, deal_subsidiary, designated_approver, ended_at, intercompany_hours, invoice, invoiced, invoicing_status, jira_issue_id, jira_issue_status, jira_issue_summary, last_activity_at, last_actor, month, organization, overhead, overtime, people_custom_fields, person, person_manager, person_subsidiary, project, project_type_id, quarter, responsible, section_name, service, service_type, stage_type, started_at, status, task, task_list, time_entry, track_method_id, unit_id, week, year. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.time': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: role_type, job_role_id, after, before, billing_type, bookings_after, bookings_before, bookings_custom_fields, budget_id, budget_tags, company_id, date, day, event_id, formulas, future, month, people_custom_fields, person_id, person_tags, person_type, project_id, project_type, quarter, role_id, service_id, service_type_id, stage_type, subsidiary_id, week, year.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: available_time, average_cost_rate, billable_time, billing_type, bookings_custom_fields, budget, capacity, client_time, company, count, date, day, draft_scheduled_billable_time, draft_scheduled_client_time, draft_scheduled_internal_time, draft_scheduled_time, event, event_time, future, holiday_time, internal_time, job_role, manager, month, overtime_time, paid_event_time, people_custom_fields, person, person_company, person_title, person_type, project, quarter, recognized_scheduled_time, recognize.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: billing_type, budget, company, date, day, event, future, job_role, manager, month, organization, people_custom_fields, person, project, quarter, service, service_type, stage_type, subsidiary, week, year. Several with a comma.',
			),
		include: z
			.array(z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/))
			.min(1)
			.optional()
			.describe(
				'Linked records to return in full: person, budget, project, company, service, service_type, event, subsidiary, job_role, manager, deal_or_budget_report, company_report, person_report, project_report.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
	'reports.timesheet': z.strictObject({
		filter: filter
			.optional()
			.describe(
				'Fields: date, tags, after, before, people_custom_fields, person_id, person_status, query, week_submission_status.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Put - in front for newest or highest first. Fields: count, friday_capacity, friday_time, monday_capacity, monday_time, person, saturday_capacity, saturday_time, sunday_capacity, sunday_time, thursday_capacity, thursday_time, tuesday_capacity, tuesday_time, wednesday_capacity, wednesday_time, week, week_submission_status.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'What each row stands for: organization, person, week. Several with a comma.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. The reply then holds the total.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records to return, up to 200. 30 if you leave it out.'),
		nextLink: z
			.string()
			.optional()
			.describe('links.next from the page before. Send it alone.'),
	}),
};
export const productiveEndpointOutputSchemas = {
	'projects.list': z.looseObject({
		data: z.array(projectRecord),
		links,
		included,
		meta,
	}),
	'projects.get': z.looseObject({ data: projectRecord, included, meta }),
	'projects.create': z.looseObject({ data: projectRecord, included, meta }),
	'projects.update': z.looseObject({ data: projectRecord, included, meta }),
	'projects.remove': z.null(),
	'projects.archive': z.looseObject({ data: projectRecord, included, meta }),
	'projects.restore': z.looseObject({ data: projectRecord, included, meta }),
	'projects.changeWorkflow': z.looseObject({
		data: projectRecord,
		included,
		meta,
	}),
	'projects.copy': z.looseObject({ data: projectRecord, included, meta }),
	'projects.subscribe': z.looseObject({ data: projectRecord, included, meta }),
	'projects.unsubscribe': z.looseObject({
		data: projectRecord,
		included,
		meta,
	}),
	'tasks.list': z.looseObject({
		data: z.array(taskRecord),
		links,
		included,
		meta,
	}),
	'tasks.get': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.create': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.update': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.remove': z.null(),
	'tasks.move': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.setPrivacy': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.reposition': z.null(),
	'tasks.moveDependent': z.looseObject({ data: taskRecord, included, meta }),
	'tasks.copy': z.looseObject({ data: taskRecord, included, meta }),
	'taskLists.list': z.looseObject({
		data: z.array(taskListRecord),
		links,
		included,
		meta,
	}),
	'taskLists.get': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.create': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.update': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.archive': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.restore': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.reposition': z.looseObject({
		data: taskListRecord,
		included,
		meta,
	}),
	'taskLists.move': z.looseObject({ data: taskListRecord, included, meta }),
	'taskLists.copy': z.looseObject({ data: taskListRecord, included, meta }),
	'folders.list': z.looseObject({
		data: z.array(folderRecord),
		links,
		included,
		meta,
	}),
	'folders.get': z.looseObject({ data: folderRecord, included, meta }),
	'folders.create': z.looseObject({ data: folderRecord, included, meta }),
	'folders.update': z.looseObject({ data: folderRecord, included, meta }),
	'folders.archive': z.looseObject({ data: folderRecord, included, meta }),
	'folders.restore': z.looseObject({ data: folderRecord, included, meta }),
	'folders.setVisibility': z.looseObject({
		data: folderRecord,
		included,
		meta,
	}),
	'folders.reposition': z.looseObject({ data: folderRecord, included, meta }),
	'folders.move': z.looseObject({ data: folderRecord, included, meta }),
	'taskDependencies.list': z.looseObject({
		data: z.array(taskDependencyRecord),
		links,
		included,
		meta,
	}),
	'taskDependencies.get': z.looseObject({
		data: taskDependencyRecord,
		included,
		meta,
	}),
	'taskDependencies.create': z.looseObject({
		data: taskDependencyRecord,
		included,
		meta,
	}),
	'taskDependencies.update': z.looseObject({
		data: taskDependencyRecord,
		included,
		meta,
	}),
	'taskDependencies.remove': z.null(),
	'todos.list': z.looseObject({
		data: z.array(todoRecord),
		links,
		included,
		meta,
	}),
	'todos.get': z.looseObject({ data: todoRecord, included, meta }),
	'todos.create': z.looseObject({ data: todoRecord, included, meta }),
	'todos.update': z.looseObject({ data: todoRecord, included, meta }),
	'todos.remove': z.null(),
	'milestones.list': z.looseObject({
		data: z.array(projectMilestoneRecord),
		links,
		included,
		meta,
	}),
	'milestones.get': z.looseObject({
		data: projectMilestoneRecord,
		included,
		meta,
	}),
	'milestones.create': z.looseObject({
		data: projectMilestoneRecord,
		included,
		meta,
	}),
	'milestones.update': z.looseObject({
		data: projectMilestoneRecord,
		included,
		meta,
	}),
	'milestones.remove': z.null(),
	'workflows.list': z.looseObject({
		data: z.array(workflowRecord),
		links,
		included,
		meta,
	}),
	'workflows.get': z.looseObject({ data: workflowRecord, included, meta }),
	'workflows.create': z.looseObject({ data: workflowRecord, included, meta }),
	'workflows.update': z.looseObject({ data: workflowRecord, included, meta }),
	'workflows.archive': z.looseObject({ data: workflowRecord, included, meta }),
	'workflows.restore': z.looseObject({ data: workflowRecord, included, meta }),
	'workflowStatuses.list': z.looseObject({
		data: z.array(workflowStatusRecord),
		links,
		included,
		meta,
	}),
	'workflowStatuses.get': z.looseObject({
		data: workflowStatusRecord,
		included,
		meta,
	}),
	'workflowStatuses.create': z.looseObject({
		data: workflowStatusRecord,
		included,
		meta,
	}),
	'workflowStatuses.update': z.looseObject({
		data: workflowStatusRecord,
		included,
		meta,
	}),
	'workflowStatuses.remove': z.null(),
	'comments.list': z.looseObject({
		data: z.array(commentRecord),
		links,
		included,
		meta,
	}),
	'comments.get': z.looseObject({ data: commentRecord, included, meta }),
	'comments.create': z.looseObject({ data: commentRecord, included, meta }),
	'comments.update': z.looseObject({ data: commentRecord, included, meta }),
	'comments.remove': z.null(),
	'comments.createDraft': z.looseObject({
		data: commentRecord,
		included,
		meta,
	}),
	'comments.addReaction': z.looseObject({
		data: commentRecord,
		included,
		meta,
	}),
	'comments.removeReaction': z.looseObject({
		data: commentRecord,
		included,
		meta,
	}),
	'comments.pin': z.looseObject({ data: commentRecord, included, meta }),
	'comments.unpin': z.looseObject({ data: commentRecord, included, meta }),
	'discussions.list': z.looseObject({
		data: z.array(discussionRecord),
		links,
		included,
		meta,
	}),
	'discussions.get': z.looseObject({ data: discussionRecord, included, meta }),
	'discussions.create': z.looseObject({
		data: discussionRecord,
		included,
		meta,
	}),
	'discussions.update': z.looseObject({
		data: discussionRecord,
		included,
		meta,
	}),
	'discussions.remove': z.null(),
	'discussions.resolve': z.looseObject({
		data: discussionRecord,
		included,
		meta,
	}),
	'discussions.reopen': z.looseObject({
		data: discussionRecord,
		included,
		meta,
	}),
	'docs.list': z.looseObject({
		data: z.array(pageRecord),
		links,
		included,
		meta,
	}),
	'docs.get': z.looseObject({ data: pageRecord, included, meta }),
	'docs.remove': z.null(),
	'docs.appendMarkdown': z.looseObject({ data: pageRecord, included, meta }),
	'docs.appendHtml': z.looseObject({ data: pageRecord, included, meta }),
	'docs.replaceMarkdown': z.looseObject({ data: pageRecord, included, meta }),
	'docs.replaceHtml': z.looseObject({ data: pageRecord, included, meta }),
	'docs.createUnder': z.looseObject({ data: pageRecord, included, meta }),
	'docs.create': z.looseObject({ data: pageRecord, included, meta }),
	'docs.copy': z.looseObject({ data: pageRecord, included, meta }),
	'docs.move': z.looseObject({ data: pageRecord, included, meta }),
	'docs.publish': z.looseObject({ data: pageRecord, included, meta }),
	'docs.unpublish': z.looseObject({ data: pageRecord, included, meta }),
	'attachments.list': z.looseObject({
		data: z.array(attachmentRecord),
		links,
		included,
		meta,
	}),
	'attachments.get': z.looseObject({ data: attachmentRecord, included, meta }),
	'attachments.remove': z.null(),
	'activities.list': z.looseObject({
		data: z.array(activityRecord),
		links,
		included,
		meta,
	}),
	'activities.get': z.looseObject({ data: activityRecord, included, meta }),
	'timeEntries.list': z.looseObject({
		data: z.array(timeEntryRecord),
		links,
		included,
		meta,
	}),
	'timeEntries.get': z.looseObject({ data: timeEntryRecord, included, meta }),
	'timeEntries.create': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.update': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.remove': z.null(),
	'timeEntries.approve': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.unapprove': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.reject': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.unreject': z.looseObject({
		data: timeEntryRecord,
		included,
		meta,
	}),
	'timeEntries.start': z.looseObject({ data: timeEntryRecord, included, meta }),
	'timeEntries.stop': z.looseObject({ data: timeEntryRecord, included, meta }),
	'timers.list': z.looseObject({
		data: z.array(timerRecord),
		links,
		included,
		meta,
	}),
	'timers.get': z.looseObject({ data: timerRecord, included, meta }),
	'timers.create': z.looseObject({ data: timerRecord, included, meta }),
	'timers.stop': z.looseObject({ data: timerRecord, included, meta }),
	'timesheets.list': z.looseObject({
		data: z.array(timesheetRecord),
		links,
		included,
		meta,
	}),
	'timesheets.get': z.looseObject({ data: timesheetRecord, included, meta }),
	'timesheets.create': z.looseObject({ data: timesheetRecord, included, meta }),
	'timesheets.remove': z.null(),
	'approvals.list': z.looseObject({
		data: z.array(approvalStatusRecord),
		links,
		included,
		meta,
	}),
	'approvals.get': z.looseObject({
		data: approvalStatusRecord,
		included,
		meta,
	}),
	'approvals.approve': z.looseObject({
		data: approvalStatusRecord,
		included,
		meta,
	}),
	'approvals.reject': z.looseObject({
		data: approvalStatusRecord,
		included,
		meta,
	}),
	'companies.list': z.looseObject({
		data: z.array(companyRecord),
		links,
		included,
		meta,
	}),
	'companies.get': z.looseObject({ data: companyRecord, included, meta }),
	'companies.create': z.looseObject({ data: companyRecord, included, meta }),
	'companies.update': z.looseObject({ data: companyRecord, included, meta }),
	'companies.archive': z.looseObject({ data: companyRecord, included, meta }),
	'companies.restore': z.looseObject({ data: companyRecord, included, meta }),
	'companies.updateBilling': z.looseObject({
		data: companyRecord,
		included,
		meta,
	}),
	'people.list': z.looseObject({
		data: z.array(personRecord),
		links,
		included,
		meta,
	}),
	'people.get': z.looseObject({ data: personRecord, included, meta }),
	'people.create': z.looseObject({ data: personRecord, included, meta }),
	'people.update': z.looseObject({ data: personRecord, included, meta }),
	'people.updateEmail': z.looseObject({ data: personRecord, included, meta }),
	'people.updateAccess': z.looseObject({ data: personRecord, included, meta }),
	'people.invite': z.looseObject({ data: personRecord, included, meta }),
	'people.resendInvitation': z.looseObject({
		data: personRecord,
		included,
		meta,
	}),
	'people.activate': z.looseObject({ data: personRecord, included, meta }),
	'people.deactivate': z.looseObject({ data: personRecord, included, meta }),
	'people.archive': z.looseObject({ data: personRecord, included, meta }),
	'people.restore': z.looseObject({ data: personRecord, included, meta }),
	'contactEntries.list': z.looseObject({
		data: z.array(contactEntryRecord),
		links,
		included,
		meta,
	}),
	'contactEntries.get': z.looseObject({
		data: contactEntryRecord,
		included,
		meta,
	}),
	'contactEntries.create': z.looseObject({
		data: contactEntryRecord,
		included,
		meta,
	}),
	'contactEntries.update': z.looseObject({
		data: contactEntryRecord,
		included,
		meta,
	}),
	'contactEntries.remove': z.null(),
	'contactEntries.updateBilling': z.looseObject({
		data: contactEntryRecord,
		included,
		meta,
	}),
	'teams.list': z.looseObject({
		data: z.array(teamRecord),
		links,
		included,
		meta,
	}),
	'teams.get': z.looseObject({ data: teamRecord, included, meta }),
	'teams.create': z.looseObject({ data: teamRecord, included, meta }),
	'teams.update': z.looseObject({ data: teamRecord, included, meta }),
	'teams.remove': z.null(),
	'teamMemberships.list': z.looseObject({
		data: z.array(teamMembershipRecord),
		links,
		included,
		meta,
	}),
	'teamMemberships.get': z.looseObject({
		data: teamMembershipRecord,
		included,
		meta,
	}),
	'teamMemberships.create': z.looseObject({
		data: teamMembershipRecord,
		included,
		meta,
	}),
	'teamMemberships.remove': z.null(),
	'memberships.list': z.looseObject({
		data: z.array(membershipRecord),
		links,
		included,
		meta,
	}),
	'memberships.get': z.looseObject({ data: membershipRecord, included, meta }),
	'memberships.create': z.looseObject({
		data: membershipRecord,
		included,
		meta,
	}),
	'memberships.update': z.looseObject({
		data: membershipRecord,
		included,
		meta,
	}),
	'memberships.remove': z.null(),
	'organizationMemberships.list': z.looseObject({
		data: z.array(organizationMembershipRecord),
		links,
		included,
		meta,
	}),
	'organizationMemberships.get': z.looseObject({
		data: organizationMembershipRecord,
		included,
		meta,
	}),
	'organizations.list': z.looseObject({
		data: z.array(organizationRecord),
		links,
		included,
		meta,
	}),
	'organizations.get': z.looseObject({
		data: organizationRecord,
		included,
		meta,
	}),
	'subsidiaries.list': z.looseObject({
		data: z.array(subsidiaryRecord),
		links,
		included,
		meta,
	}),
	'subsidiaries.get': z.looseObject({ data: subsidiaryRecord, included, meta }),
	'roles.list': z.looseObject({
		data: z.array(roleRecord),
		links,
		included,
		meta,
	}),
	'roles.get': z.looseObject({ data: roleRecord, included, meta }),
	'customFields.list': z.looseObject({
		data: z.array(customFieldRecord),
		links,
		included,
		meta,
	}),
	'customFields.get': z.looseObject({
		data: customFieldRecord,
		included,
		meta,
	}),
	'customFields.create': z.looseObject({
		data: customFieldRecord,
		included,
		meta,
	}),
	'customFields.update': z.looseObject({
		data: customFieldRecord,
		included,
		meta,
	}),
	'customFields.archive': z.looseObject({
		data: customFieldRecord,
		included,
		meta,
	}),
	'customFieldOptions.list': z.looseObject({
		data: z.array(customFieldOptionRecord),
		links,
		included,
		meta,
	}),
	'customFieldOptions.get': z.looseObject({
		data: customFieldOptionRecord,
		included,
		meta,
	}),
	'customFieldOptions.create': z.looseObject({
		data: customFieldOptionRecord,
		included,
		meta,
	}),
	'customFieldOptions.update': z.looseObject({
		data: customFieldOptionRecord,
		included,
		meta,
	}),
	'customFieldOptions.archive': z.looseObject({
		data: customFieldOptionRecord,
		included,
		meta,
	}),
	'tags.list': z.looseObject({
		data: z.array(tagRecord),
		links,
		included,
		meta,
	}),
	'tags.get': z.looseObject({ data: tagRecord, included, meta }),
	'deals.list': z.looseObject({
		data: z.array(dealRecord),
		links,
		included,
		meta,
	}),
	'deals.get': z.looseObject({ data: dealRecord, included, meta }),
	'deals.create': z.looseObject({ data: dealRecord, included, meta }),
	'deals.update': z.looseObject({ data: dealRecord, included, meta }),
	'deals.remove': z.null(),
	'deals.updateFinancials': z.looseObject({ data: dealRecord, included, meta }),
	'deals.setClientAccess': z.looseObject({ data: dealRecord, included, meta }),
	'deals.close': z.looseObject({ data: dealRecord, included, meta }),
	'deals.open': z.looseObject({ data: dealRecord, included, meta }),
	'deals.copy': z.looseObject({ data: dealRecord, included, meta }),
	'deals.createBudgetFromDeal': z.looseObject({
		data: dealRecord,
		included,
		meta,
	}),
	'pipelines.list': z.looseObject({
		data: z.array(pipelineRecord),
		links,
		included,
		meta,
	}),
	'pipelines.get': z.looseObject({ data: pipelineRecord, included, meta }),
	'pipelines.create': z.looseObject({ data: pipelineRecord, included, meta }),
	'pipelines.update': z.looseObject({ data: pipelineRecord, included, meta }),
	'dealStatuses.list': z.looseObject({
		data: z.array(dealStatusRecord),
		links,
		included,
		meta,
	}),
	'dealStatuses.get': z.looseObject({ data: dealStatusRecord, included, meta }),
	'dealStatuses.create': z.looseObject({
		data: dealStatusRecord,
		included,
		meta,
	}),
	'dealStatuses.update': z.looseObject({
		data: dealStatusRecord,
		included,
		meta,
	}),
	'lostReasons.list': z.looseObject({
		data: z.array(lostReasonRecord),
		links,
		included,
		meta,
	}),
	'lostReasons.get': z.looseObject({ data: lostReasonRecord, included, meta }),
	'lostReasons.create': z.looseObject({
		data: lostReasonRecord,
		included,
		meta,
	}),
	'lostReasons.update': z.looseObject({
		data: lostReasonRecord,
		included,
		meta,
	}),
	'services.list': z.looseObject({
		data: z.array(serviceRecord),
		links,
		included,
		meta,
	}),
	'services.get': z.looseObject({ data: serviceRecord, included, meta }),
	'services.create': z.looseObject({ data: serviceRecord, included, meta }),
	'services.update': z.looseObject({ data: serviceRecord, included, meta }),
	'services.remove': z.null(),
	'services.move': z.looseObject({ data: serviceRecord, included, meta }),
	'serviceTypes.list': z.looseObject({
		data: z.array(serviceTypeRecord),
		links,
		included,
		meta,
	}),
	'serviceTypes.get': z.looseObject({
		data: serviceTypeRecord,
		included,
		meta,
	}),
	'serviceTypes.create': z.looseObject({
		data: serviceTypeRecord,
		included,
		meta,
	}),
	'serviceTypes.update': z.looseObject({
		data: serviceTypeRecord,
		included,
		meta,
	}),
	'serviceTypes.archive': z.looseObject({
		data: serviceTypeRecord,
		included,
		meta,
	}),
	'serviceTypes.restore': z.looseObject({
		data: serviceTypeRecord,
		included,
		meta,
	}),
	'serviceAssignments.list': z.looseObject({
		data: z.array(serviceAssignmentRecord),
		links,
		included,
		meta,
	}),
	'serviceAssignments.get': z.looseObject({
		data: serviceAssignmentRecord,
		included,
		meta,
	}),
	'serviceAssignments.create': z.looseObject({
		data: serviceAssignmentRecord,
		included,
		meta,
	}),
	'serviceAssignments.remove': z.null(),
	'sections.list': z.looseObject({
		data: z.array(sectionRecord),
		links,
		included,
		meta,
	}),
	'sections.get': z.looseObject({ data: sectionRecord, included, meta }),
	'sections.create': z.looseObject({ data: sectionRecord, included, meta }),
	'sections.update': z.looseObject({ data: sectionRecord, included, meta }),
	'sections.remove': z.null(),
	'rateCards.list': z.looseObject({
		data: z.array(rateCardRecord),
		links,
		included,
		meta,
	}),
	'rateCards.get': z.looseObject({ data: rateCardRecord, included, meta }),
	'rateCards.create': z.looseObject({ data: rateCardRecord, included, meta }),
	'rateCards.update': z.looseObject({ data: rateCardRecord, included, meta }),
	'rateCards.remove': z.null(),
	'rateCards.archive': z.looseObject({ data: rateCardRecord, included, meta }),
	'rateCards.restore': z.looseObject({ data: rateCardRecord, included, meta }),
	'prices.list': z.looseObject({
		data: z.array(priceRecord),
		links,
		included,
		meta,
	}),
	'prices.get': z.looseObject({ data: priceRecord, included, meta }),
	'prices.create': z.looseObject({ data: priceRecord, included, meta }),
	'prices.update': z.looseObject({ data: priceRecord, included, meta }),
	'prices.remove': z.null(),
	'proposals.list': z.looseObject({
		data: z.array(proposalRecord),
		links,
		included,
		meta,
	}),
	'proposals.get': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.create': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.update': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.remove': z.null(),
	'proposals.send': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.publish': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.approve': z.looseObject({ data: proposalRecord, included, meta }),
	'proposals.reject': z.looseObject({ data: proposalRecord, included, meta }),
	'invoices.list': z.looseObject({
		data: z.array(invoiceRecord),
		links,
		included,
		meta,
	}),
	'invoices.get': z.looseObject({ data: invoiceRecord, included, meta }),
	'invoices.create': z.looseObject({ data: invoiceRecord, included, meta }),
	'invoices.update': z.looseObject({ data: invoiceRecord, included, meta }),
	'invoices.remove': z.null(),
	'invoices.finalize': z.looseObject({ data: invoiceRecord, included, meta }),
	'invoices.send': z.looseObject({ data: invoiceRecord, included, meta }),
	'invoices.createCreditNote': z.looseObject({
		data: invoiceRecord,
		included,
		meta,
	}),
	'invoices.copy': z.looseObject({ data: invoiceRecord, included, meta }),
	'lineItems.list': z.looseObject({
		data: z.array(lineItemRecord),
		links,
		included,
		meta,
	}),
	'lineItems.get': z.looseObject({ data: lineItemRecord, included, meta }),
	'lineItems.create': z.looseObject({ data: lineItemRecord, included, meta }),
	'lineItems.update': z.looseObject({ data: lineItemRecord, included, meta }),
	'lineItems.remove': z.null(),
	'payments.list': z.looseObject({
		data: z.array(paymentRecord),
		links,
		included,
		meta,
	}),
	'payments.get': z.looseObject({ data: paymentRecord, included, meta }),
	'payments.create': z.looseObject({ data: paymentRecord, included, meta }),
	'payments.update': z.looseObject({ data: paymentRecord, included, meta }),
	'payments.remove': z.null(),
	'invoiceAttributions.list': z.looseObject({
		data: z.array(invoiceAttributionRecord),
		links,
		included,
		meta,
	}),
	'invoiceAttributions.get': z.looseObject({
		data: invoiceAttributionRecord,
		included,
		meta,
	}),
	'invoiceAttributions.create': z.looseObject({
		data: invoiceAttributionRecord,
		included,
		meta,
	}),
	'invoiceAttributions.update': z.looseObject({
		data: invoiceAttributionRecord,
		included,
		meta,
	}),
	'invoiceAttributions.remove': z.null(),
	'paymentReminders.list': z.looseObject({
		data: z.array(paymentReminderRecord),
		links,
		included,
		meta,
	}),
	'paymentReminders.get': z.looseObject({
		data: paymentReminderRecord,
		included,
		meta,
	}),
	'paymentReminders.create': z.looseObject({
		data: paymentReminderRecord,
		included,
		meta,
	}),
	'paymentReminders.update': z.looseObject({
		data: paymentReminderRecord,
		included,
		meta,
	}),
	'paymentReminders.remove': z.null(),
	'paymentReminderSequences.list': z.looseObject({
		data: z.array(paymentReminderSequenceRecord),
		links,
		included,
		meta,
	}),
	'paymentReminderSequences.get': z.looseObject({
		data: paymentReminderSequenceRecord,
		included,
		meta,
	}),
	'automaticInvoicingRules.list': z.looseObject({
		data: z.array(automaticInvoicingRuleRecord),
		links,
		included,
		meta,
	}),
	'automaticInvoicingRules.get': z.looseObject({
		data: automaticInvoicingRuleRecord,
		included,
		meta,
	}),
	'automaticInvoicingRules.create': z.looseObject({
		data: automaticInvoicingRuleRecord,
		included,
		meta,
	}),
	'automaticInvoicingRules.update': z.looseObject({
		data: automaticInvoicingRuleRecord,
		included,
		meta,
	}),
	'automaticInvoicingRules.remove': z.null(),
	'taxRates.list': z.looseObject({
		data: z.array(taxRateRecord),
		links,
		included,
		meta,
	}),
	'taxRates.get': z.looseObject({ data: taxRateRecord, included, meta }),
	'taxRates.create': z.looseObject({ data: taxRateRecord, included, meta }),
	'taxRates.update': z.looseObject({ data: taxRateRecord, included, meta }),
	'taxRates.archive': z.looseObject({ data: taxRateRecord, included, meta }),
	'taxRates.restore': z.looseObject({ data: taxRateRecord, included, meta }),
	'documentTypes.list': z.looseObject({
		data: z.array(documentTypeRecord),
		links,
		included,
		meta,
	}),
	'documentTypes.get': z.looseObject({
		data: documentTypeRecord,
		included,
		meta,
	}),
	'bankAccounts.list': z.looseObject({
		data: z.array(bankAccountRecord),
		links,
		included,
		meta,
	}),
	'bankAccounts.get': z.looseObject({
		data: bankAccountRecord,
		included,
		meta,
	}),
	'exchangeRates.list': z.looseObject({
		data: z.array(exchangeRateRecord),
		links,
		included,
		meta,
	}),
	'expenses.list': z.looseObject({
		data: z.array(expenseRecord),
		links,
		included,
		meta,
	}),
	'expenses.get': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.create': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.update': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.remove': z.null(),
	'expenses.updateAmounts': z.looseObject({
		data: expenseRecord,
		included,
		meta,
	}),
	'expenses.approve': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.unapprove': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.reject': z.looseObject({ data: expenseRecord, included, meta }),
	'expenses.unreject': z.looseObject({ data: expenseRecord, included, meta }),
	'bills.list': z.looseObject({
		data: z.array(billRecord),
		links,
		included,
		meta,
	}),
	'bills.get': z.looseObject({ data: billRecord, included, meta }),
	'bills.create': z.looseObject({ data: billRecord, included, meta }),
	'bills.update': z.looseObject({ data: billRecord, included, meta }),
	'bills.remove': z.null(),
	'purchaseOrders.list': z.looseObject({
		data: z.array(purchaseOrderRecord),
		links,
		included,
		meta,
	}),
	'purchaseOrders.get': z.looseObject({
		data: purchaseOrderRecord,
		included,
		meta,
	}),
	'purchaseOrders.create': z.looseObject({
		data: purchaseOrderRecord,
		included,
		meta,
	}),
	'purchaseOrders.update': z.looseObject({
		data: purchaseOrderRecord,
		included,
		meta,
	}),
	'purchaseOrders.remove': z.null(),
	'purchaseOrders.send': z.looseObject({
		data: purchaseOrderRecord,
		included,
		meta,
	}),
	'bookings.list': z.looseObject({
		data: z.array(bookingRecord),
		links,
		included,
		meta,
	}),
	'bookings.get': z.looseObject({ data: bookingRecord, included, meta }),
	'bookings.create': z.looseObject({ data: bookingRecord, included, meta }),
	'bookings.update': z.looseObject({ data: bookingRecord, included, meta }),
	'bookings.remove': z.null(),
	'resourceRequests.list': z.looseObject({
		data: z.array(resourceRequestRecord),
		links,
		included,
		meta,
	}),
	'resourceRequests.get': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'resourceRequests.create': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'resourceRequests.update': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'resourceRequests.remove': z.null(),
	'resourceRequests.resolve': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'resourceRequests.reject': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'resourceRequests.cancel': z.looseObject({
		data: resourceRequestRecord,
		included,
		meta,
	}),
	'absenceTypes.list': z.looseObject({
		data: z.array(eventRecord),
		links,
		included,
		meta,
	}),
	'absenceTypes.get': z.looseObject({ data: eventRecord, included, meta }),
	'entitlements.list': z.looseObject({
		data: z.array(entitlementRecord),
		links,
		included,
		meta,
	}),
	'entitlements.get': z.looseObject({
		data: entitlementRecord,
		included,
		meta,
	}),
	'entitlements.create': z.looseObject({
		data: entitlementRecord,
		included,
		meta,
	}),
	'entitlements.update': z.looseObject({
		data: entitlementRecord,
		included,
		meta,
	}),
	'entitlements.remove': z.null(),
	'jobRoles.list': z.looseObject({
		data: z.array(jobRoleRecord),
		links,
		included,
		meta,
	}),
	'jobRoles.get': z.looseObject({ data: jobRoleRecord, included, meta }),
	'holidayCalendars.list': z.looseObject({
		data: z.array(holidayCalendarRecord),
		links,
		included,
		meta,
	}),
	'holidayCalendars.get': z.looseObject({
		data: holidayCalendarRecord,
		included,
		meta,
	}),
	'holidays.list': z.looseObject({
		data: z.array(holidayRecord),
		links,
		included,
		meta,
	}),
	'holidays.get': z.looseObject({ data: holidayRecord, included, meta }),
	'holidays.create': z.looseObject({ data: holidayRecord, included, meta }),
	'holidays.update': z.looseObject({ data: holidayRecord, included, meta }),
	'holidays.remove': z.null(),
	'salaries.list': z.looseObject({
		data: z.array(salaryRecord),
		links,
		included,
		meta,
	}),
	'salaries.get': z.looseObject({ data: salaryRecord, included, meta }),
	'salaries.create': z.looseObject({ data: salaryRecord, included, meta }),
	'salaries.update': z.looseObject({ data: salaryRecord, included, meta }),
	'salaries.remove': z.null(),
	'surveys.list': z.looseObject({
		data: z.array(surveyRecord),
		links,
		included,
		meta,
	}),
	'surveys.get': z.looseObject({ data: surveyRecord, included, meta }),
	'surveys.create': z.looseObject({ data: surveyRecord, included, meta }),
	'surveys.update': z.looseObject({ data: surveyRecord, included, meta }),
	'surveys.remove': z.null(),
	'surveys.updateAccess': z.looseObject({ data: surveyRecord, included, meta }),
	'surveyFields.list': z.looseObject({
		data: z.array(surveyFieldRecord),
		links,
		included,
		meta,
	}),
	'surveyFields.get': z.looseObject({
		data: surveyFieldRecord,
		included,
		meta,
	}),
	'surveyResponses.list': z.looseObject({
		data: z.array(surveyResponseRecord),
		links,
		included,
		meta,
	}),
	'surveyResponses.get': z.looseObject({
		data: surveyResponseRecord,
		included,
		meta,
	}),
	'notifications.list': z.looseObject({
		data: z.array(notificationRecord),
		links,
		included,
		meta,
	}),
	'notifications.get': z.looseObject({
		data: notificationRecord,
		included,
		meta,
	}),
	'notifications.markRead': z.looseObject({
		data: notificationRecord,
		included,
		meta,
	}),
	'notifications.markUnread': z.looseObject({
		data: notificationRecord,
		included,
		meta,
	}),
	'webhooks.list': z.looseObject({
		data: z.array(webhookRecord),
		links,
		included,
		meta,
	}),
	'webhooks.get': z.looseObject({ data: webhookRecord, included, meta }),
	'webhooks.create': z.looseObject({ data: webhookRecord, included, meta }),
	'webhooks.update': z.looseObject({ data: webhookRecord, included, meta }),
	'webhooks.remove': z.null(),
	'webhooks.activate': z.looseObject({ data: webhookRecord, included, meta }),
	'webhooks.deactivate': z.looseObject({ data: webhookRecord, included, meta }),
	'webhookLogs.list': z.looseObject({
		data: z.array(webhookLogRecord),
		links,
		included,
		meta,
	}),
	'reports.automation': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.balancingHour': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.bill': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.booking': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.budget': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.company': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.dealFunnel': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.deal': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.entitlement': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.expenseLineItem': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.expense': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.financialItem': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.invoice': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.lineItem': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.page': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.payment': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.payrollItem': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.person': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.price': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.projectMilestone': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.project': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.proposal': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.purchaseOrder': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.resourceRequest': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.salary': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.service': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.survey': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.task': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.timeEntry': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.time': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
	'reports.timesheet': z.looseObject({
		data: z.array(reportRow),
		links,
		included,
		meta,
	}),
};
