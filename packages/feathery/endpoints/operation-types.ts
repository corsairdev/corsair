// Generated from Feathery's public endpoint reference (https://api-docs.feathery.io/,
// fetched 2026-12-12); feathery-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type FeatheryJsonValue =
	| null
	| boolean
	| number
	| string
	| FeatheryJsonValue[]
	| { [key: string]: FeatheryJsonValue | undefined };

export const FEATHERY_OPERATION_IDS = [
	'accounts.get',
	'accounts.invite',
	'accounts.removeMany',
	'accounts.updateMany',
	'computerAgents.getRun',
	'computerAgents.listRuns',
	'dataHubEntries.act',
	'dataHubEntries.list',
	'documents.fill',
	'documents.list',
	'documents.uploadMany',
	'envelopes.delete',
	'envelopes.list',
	'extractionRuns.list',
	'extractions.get',
	'extractions.list',
	'extractions.run',
	'formDefaults.get',
	'formDefaults.update',
	'forms.copy',
	'forms.create',
	'forms.delete',
	'forms.get',
	'forms.list',
	'forms.update',
	'hiddenFields.create',
	'hiddenFields.deleteMany',
	'hiddenFields.list',
	'hiddenFields.updateMany',
	'logs.listAudit',
	'logs.listConnectorErrors',
	'logs.listEmailIssues',
	'logs.listExtractionEmails',
	'logs.listFormEmails',
	'logs.listQuikRequests',
	'logs.listWebhookErrors',
	'oneTimeLinks.create',
	'oneTimeLinks.list',
	'oneTimeLinks.revoke',
	'submissions.exportPdf',
	'submissions.list',
	'submissions.upsert',
	'users.delete',
	'users.ensure',
	'users.getSession',
	'users.list',
	'users.listEvents',
	'users.listFields',
	'workspaces.create',
	'workspaces.createForm',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.listFormReport',
	'workspaces.listSubmissionReport',
	'workspaces.update',
] as const;

export type FeatheryOperationId = (typeof FEATHERY_OPERATION_IDS)[number];

export type FeatheryOperationInputs = {
	'accounts.get': Record<string, never>;
	'accounts.invite': {
		items: Array<{
			/** The email of the new user to invite */
			email: string;
			role?: 'admin' | 'editor' | 'viewer';
			/** If they're allowed to edit form results. Defaults to true. */
			permission_edit_form_results?: boolean;
			/** If they're allowed to invite form collaborators. Defaults to true. */
			permission_invite_collaborators?: boolean;
			/** If they're allowed to edit form collaborator settings. Defaults to true. */
			permission_edit_collaborator_template?: boolean;
			/** If they're allowed to edit form custom logic rules. Defaults to true. */
			permission_edit_logic?: boolean;
			/** If they're allowed to edit form themes. Defaults to true. */
			permission_edit_theme?: boolean;
			/** An array of user group names to add the invited account to */
			user_groups?: Array<string>;
		}>;
	};
	'accounts.removeMany': {
		items: Array<{
			/** The email of the user to remove. Either the account ID or the email needs to be specified. */
			email?: string;
			/** The account ID of the user to remove. Either the account ID or the email needs to be specified. */
			account_id?: string;
		}>;
	};
	'accounts.updateMany': {
		items: Array<{
			/** The email of the account to edit */
			email?: string;
			/** The ID of the account to edit. Either the account ID or the email must be specified. */
			account_id?: string;
			role?: 'admin' | 'editor' | 'viewer';
			/** If they're allowed to edit form results. */
			permission_edit_form_results?: boolean;
			/** If they're allowed to invite form collaborators. */
			permission_invite_collaborators?: boolean;
			/** If they're allowed to edit form collaborator settings. */
			permission_edit_collaborator_template?: boolean;
			/** If they're allowed to edit form custom logic rules. */
			permission_edit_logic?: boolean;
			/** Iif they're allowed to edit form themes. */
			permission_edit_theme?: boolean;
		}>;
	};
	'computerAgents.getRun': {
		agent_id: string;
		run_id: string;
	};
	'computerAgents.listRuns': {
		agent_id: string;
		page?: number;
	};
	'dataHubEntries.act': {
		hub_id: string;
		/** The action to perform on hub entries. */
		operation: 'create' | 'get' | 'update' | 'delete';
		/** A mapping of hub field keys to values. Used as the entry data for create/update, or as filter criteria for get. Relation fields go in relations instead. See File Fields for writing a file field. */
		data?: Record<string, FeatheryJsonValue>;
		relations?: Record<
			string,
			| (
					| Array<string>
					| {
							add?: Array<string>;
							remove?: Array<string>;
					  }
			  )
			| null
		>;
		/** The ID of an existing entry. Required for update and delete unless where is sent. If provided for get, returns that single entry. */
		entry_id?: string;
		where?: Array<
			| {
					entry_id: string;
			  }
			| {
					field_id: string;
					operator?:
						| 'equals'
						| 'not_equals'
						| 'in'
						| 'not_in'
						| 'greater_than'
						| 'greater_than_or_equal'
						| 'less_than'
						| 'less_than_or_equal'
						| 'contains'
						| 'not_contains'
						| 'starts_with'
						| 'ends_with'
						| 'is_empty'
						| 'is_filled';
					value?: FeatheryJsonValue;
			  }
		>;
		/** For get only. A list of field keys to include in the response. If omitted, all fields are returned. Name a relation field to get its links, or <relation>.<column> to also get that column of each linked record. Keys that don't match a field are ignored. */
		fields?: Array<string>;
		/** For get only. A field key, or <relation>.<column> to sort by a linked record's column. Entries without a value come last. */
		sort?: string;
		/** For get only. Defaults to asc. */
		sort_direction?: 'asc' | 'desc';
		/** For get only. Return at most this many entries, from 1 to 1,000. With no sort, the newest entries are returned first. */
		limit?: number;
	};
	'dataHubEntries.list': {
		hub_id: string;
		/** Comma-separated field keys to return. If omitted, every field and relation field is returned. Can include up to 10 <relation>.<column> paths, which add that column of each linked record. */
		fields?: string;
		/** A stringified JSON object of field keys to values. Only entries whose fields exactly equal those values are returned. Relation fields can't be filtered here. */
		filter?: Record<string, FeatheryJsonValue>;
		/** verified (default), unverified or all. */
		verification?: string;
		/** Only return entries whose data or links changed at or after this time. */
		updated_after?: string;
		/** Only return entries whose data or links changed at or before this time. */
		updated_before?: string;
		/** created_at or updated_at, where updated_at is the last time the entry's data or links changed. Defaults to updated_at when updated_after or updated_before is sent, otherwise created_at. */
		sort?: string;
		/** ascending or descending. Defaults to ascending when updated_after or updated_before is sent, otherwise descending. */
		sort_direction?: string;
		/** The page to return. Defaults to 1. */
		page?: number;
		/** Entries per page. Defaults to 50, at most 100. */
		page_size?: number;
	};
	'documents.fill': {
		/** The ID of the document to fill */
		document: string;
		/** A mapping of field ID to field value to fill the document */
		field_values?: Record<string, FeatheryJsonValue>;
		/** The document will route to the specified email for signature after being filled */
		signer_email?: string;
		/** Associate an existing Feathery user with the generated document */
		user_id?: string;
		/** A hub association object. The generated document is filed into that data hub record. If it's sent for signature, the signed copy becomes a new version of the same hub file once signing completes. */
		hub_association?: {
			hub_id: string;
			entry_id: string;
			field?: string | null;
			label?: string;
			tags?: string[];
		};
	};
	'documents.list': {
		/** Get a list of document templates whose names contain this value. */
		name?: string;
		/** Tag filter. Use ;; to match any tag in a set (OR operation). Use multiple tags to require multiple sets (AND operation). */
		tags?: string;
	};
	'documents.uploadMany': {
		files: Array<FileInput>;
		metadata?: Record<
			string,
			{
				name?: string;
				tags?: Array<string>;
				type?: 'docx' | 'idml' | 'pdf' | 'pptx' | 'xlsx';
			}
		>;
	};
	'envelopes.delete': {
		envelope_id: string;
	};
	'envelopes.list': {
		/** Either document or user, specifying how to look up envelopes of interest. */
		type: string;
		/** If method is document, this is the document ID. If method is user, this is the user ID. */
		id: string;
	};
	'extractionRuns.list': {
		extraction_id: string;
		/** Fetch runs that started after this start time */
		start_time?: string;
		/** Fetch runs that started before this end time */
		end_time?: string;
		/** Fetch runs that were triggered for a specific user / submission */
		user_id?: string;
	};
	'extractions.get': {
		extraction_id: string;
	};
	'extractions.list': {
		page?: number;
	};
	'extractions.run': {
		extraction_id: string;
		files: Array<FileInput>;
		webhook?: {
			url: string;
			waitForBoundingBoxes?: boolean;
			waitForConfidenceScores?: boolean;
		};
		hub_association?: {
			hub_id: string;
			entry_id: string;
			field?: string | null;
			label?: string;
			tags?: string[];
		};
	};
	'formDefaults.get': Record<string, never>;
	'formDefaults.update': {
		/** null */
		redirect_url?: string | null;
		/** html5 */
		error_type?: string;
		/** true */
		autocomplete?: boolean;
		/** true */
		autofocus?: boolean;
		/** true */
		enter_submit?: boolean;
		/** top_of_form */
		autoscroll?: string;
		/** bottom_right */
		brand_position?: string;
		/** true */
		complete_required_fields_submission?: boolean;
		/** "" */
		completion_behavior?: string;
		/** true */
		track_users?: boolean;
		/** true */
		save_user_data?: boolean;
		/** false */
		save_user_location?: boolean;
		/** none */
		is_authenticated?: string;
		/** false */
		hide_logout_button?: boolean;
		/** true */
		allow_edits?: boolean;
		/** false */
		save_hide_if_fields?: boolean;
		/** false */
		clear_hide_if_fields?: boolean;
		/** false */
		save_url_params?: boolean;
		/** true */
		track_hashes?: boolean;
	};
	'forms.copy': {
		/** The name of your new form */
		form_name: string;
		/** The ID of the form to be copied */
		copy_form_id: string;
	};
	'forms.create': {
		/** The name of the new form being created (must be unique) */
		form_name: string;
		/** The ID of the template form to copy from */
		template_form_id: string;
		steps: Array<{
			/** The ID of the new step to create, unique to the form */
			step_id: string;
			/** The ID of the step to copy from the original form. If not specified, a step will be auto-created with a single column layout. */
			template_step_id?: string;
			/** true if this step is the first of the form. Defaults to false */
			origin?: boolean;
			images?: Array<{
				/** The ID of the image to edit. If template_step_id is specified, it must be from that step. */
				id: string;
				/** A new image URL */
				source_url: string;
				/** The name of the image asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
			videos?: Array<{
				/** The ID of the video to edit. If template_step_id is specified, it must be from that step. */
				id: string;
				/** A new video URL */
				source_url: string;
				/** The name of the video asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
			progress_bars?: Array<{
				/** The ID of the progress bar to edit. If template_step_id is specified, it must be from that step. */
				id: string;
				/** The percentage of progress to display between 0 and 100 */
				progress: number;
				/** The name of the progress bar asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
			texts?: Array<{
				/** The ID of the text element to edit. If template_step_id is specified, it must be from that step. */
				id: string;
				/** The new text to display */
				text: string;
				/** The name of the text asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
			buttons?: Array<{
				/** The ID of the button to edit. If template_step_id is specified, it must be from that step. */
				id: string;
				/** Text to display on the new button */
				text: string;
				/** The name of the button asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
			fields?: Array<{
				/** The ID of the field to copy. If template_step_id is specified, it must be from that step. */
				id: string;
				/** The ID to set for the field on the new step. If this ID references an existing field, it will automatically link to the field's properties and user data. If field_id isn't specified, it will be automatically generated. */
				field_id?: string;
				/** The new field type */
				type?: string;
				/** The label / description of the field */
				description?: string;
				/** Does the user need to fill out this field before submitting the step? Defaults to true */
				required?: boolean;
				/** Maximum length of the field value */
				max_length?: number;
				/** Minimum length of the field value */
				min_length?: number;
				/** New placeholder text for the field */
				placeholder?: string;
				/** New tooltip text for the field */
				tooltipText?: string;
				/** Does filling out the field trigger submission of the current step? Options are "auto" or "none" */
				submit_trigger?: string;
				/** Specifies field options and file types */
				metadata?: Record<string, FeatheryJsonValue>;
				/** The name of the field asset to inherit from. This asset must belong to the template form's theme. */
				asset?: string;
			}>;
		}>;
		navigation_rules: Array<{
			/** The step the user is coming from. */
			previous_step_id: string;
			/** The step the user is going to. */
			next_step_id: string;
			/** How navigation is trigger - "click", "change", or "load" */
			trigger: string;
			/** What type of element triggers navigation - "button", "field", or "text" */
			element_type: string;
			/** The ID of the element on the previous step that triggers navigation. */
			element_id: string;
			rules: Array<{
				/** Comparison - "equal", "not_equal" */
				comparison: string;
				/** The ID of the field whose value is being used for this comparison */
				field_key: string;
				/** The value to compare the field value against */
				value: string;
			}>;
		}>;
		logic_rules?: Array<{
			/** The name of the logic rule */
			name: string;
			/** The Javascript code to run in the logic rule */
			code: string;
			/** The event that triggers the logic rule to run */
			trigger_event:
				| 'change'
				| 'load'
				| 'form_complete'
				| 'submit'
				| 'error'
				| 'view'
				| 'action';
			/** If trigger_event is 'submit' or 'load', the step IDs that will trigger the rule to run. */
			steps?: Array<string>;
			/** If trigger_event is 'change', 'error', 'view', 'or 'action', the elements that will trigger the rule to run. */
			elements?: Array<string>;
			/** A description of the logic rule */
			description?: string;
			index?: number;
		}>;
		/** If the created form should be enabled or disabled. If not specified, will inherit the status of the template form. */
		enabled?: boolean;
	};
	'forms.delete': {
		form_id: string;
		confirm_delete: true;
	};
	'forms.get': {
		form_id: string;
	};
	'forms.list': {
		/** Only return forms that have all of these tags in a comma-separated list. */
		tags?: string;
		/** Only return forms that are active or inactive. */
		active?: boolean;
	};
	'forms.update': {
		form_id: string;
		/** Whether the form should be enabled or disabled */
		enabled?: boolean;
		/** The new name to set for the form */
		form_name?: string;
		/** A mapping of default text to translations */
		translations?: Record<string, FeatheryJsonValue>;
		integrations?: Array<{
			type: 'webhook';
			active?: boolean;
			metadata: {
				webhook: string;
				test_webhook?: string;
				trigger?: 'data_received' | 'form_completion';
			};
		}>;
		logic_rules?: Array<{
			/** The name of the logic rule */
			name: string;
			code: Record<string, FeatheryJsonValue>;
			/** The event that triggers the logic rule to run */
			trigger_event:
				| 'change'
				| 'load'
				| 'form_complete'
				| 'submit'
				| 'error'
				| 'view'
				| 'action';
			/** If trigger_event is 'submit' or 'load', the step IDs that will trigger the rule to run. */
			steps?: Array<string>;
			/** If trigger_event is 'change', 'error', 'view', 'or 'action', the elements that will trigger the rule to run. */
			elements?: Array<string>;
			/** A description of the logic rule */
			description?: string;
			index?: number;
			id?: string;
		}>;
		shared_codes?: Array<{
			id?: string;
			name: string;
			code: Record<string, FeatheryJsonValue>;
		}>;
		fields?: Array<{
			id: string;
			tags: Record<string, FeatheryJsonValue>;
		}>;
	};
	'hiddenFields.create': {
		/** A new unique ID for the hidden field to create */
		id: string;
		type:
			| 'text_value'
			| 'number_value'
			| 'boolean_value'
			| 'json_value'
			| 'file_value';
		/** Whether the field is server-side only */
		server_side: boolean;
		/** An object mapping string keys to string values. Max 10KB. */
		tags?: Record<string, FeatheryJsonValue>;
	};
	'hiddenFields.deleteMany': {
		/** The unique IDs of the hidden fields to delete */
		field_ids: Array<string>;
	};
	'hiddenFields.list': Record<string, never>;
	'hiddenFields.updateMany': {
		items: Array<{
			/** The unique ID of the hidden field to edit */
			id: string;
			type?:
				| 'text_value'
				| 'number_value'
				| 'boolean_value'
				| 'json_value'
				| 'file_value';
			/** Whether the field is server-side only */
			server_side?: boolean;
			/** An object mapping string keys to string values. Replaces the field's existing tags. Max 10KB. */
			tags?: Record<string, FeatheryJsonValue>;
		}>;
	};
	'logs.listAudit': {
		/** Only return events at or after this time. Defaults to 7 days before end. */
		start?: string;
		/** Only return events at or before this time. Defaults to now. The range between start and end may span at most 90 days. */
		end?: string;
		category?:
			| 'login'
			| 'data'
			| 'bulk_export'
			| 'config_change'
			| 'permission_denied';
		/** Only return events with this action, e.g. view, create, update, delete, login, publish, export. */
		action?: string;
		/** Only return events performed by this actor: a dashboard user's ID, or the ID of the mode (Live/Test) whose API key was used. */
		actor_id?: string;
		/** Only return events about this resource, e.g. a form or submission internal ID. */
		resource_id?: string;
		/** Events per page. Defaults to 100, maximum 500. May be sent alongside cursor to change the page size. */
		limit?: number;
		/** The next_cursor from a previous response. Resumes a pending query or fetches the next page. Cannot be combined with the filters above. */
		cursor?: string;
	};
	'logs.listConnectorErrors': {
		form_id: string;
		/** Only return errors after this time. */
		start_time?: string;
		/** Only return errors before this time. */
		end_time?: string;
	};
	'logs.listEmailIssues': {
		/** Either 'Bounce' or 'Complaint'. Defaults to both. */
		event_type?: string;
		/** Only return emails sent after this time. */
		start_time?: string;
		/** Only return emails sent before this time. */
		end_time?: string;
	};
	'logs.listExtractionEmails': {
		extraction_id: string;
		/** Only return emails forwarded after this time. */
		start_time?: string;
		/** Only return emails forwarded before this time. */
		end_time?: string;
		/** The user (if identified) who triggered the AI extraction. */
		user_id?: string;
	};
	'logs.listFormEmails': {
		form_id: string;
		/** Only return emails sent after this time. */
		start_time?: string;
		/** Only return emails sent before this time. */
		end_time?: string;
	};
	'logs.listQuikRequests': {
		form_id: string;
		/** Only return requests after this time. */
		start_time?: string;
		/** Only return errors before this time. */
		end_time?: string;
	};
	'logs.listWebhookErrors': {
		form_id: string;
		/** Only return errors after this time. */
		start_time?: string;
		/** Only return errors before this time. */
		end_time?: string;
	};
	'oneTimeLinks.create': {
		/** The ID, slug, or name of the form the link opens. */
		form: string;
		/** A new or existing user ID. If not provided, a random ID is generated and returned. An existing user ID reuses that submission instead of starting a new one, except with collaborator_email, which needs a new user ID. */
		user_id?: string;
		/** A mapping from field identifier (ID or Internal ID) to the value to prefill on the submission. Prefilled values do not trigger field change rules or integrations. */
		fields?: Record<string, FeatheryJsonValue>;
		expires_in?: number | null;
		expires_at?: string | null;
		/** A single-use link binds to the first device that opens it, and is refused everywhere else. Defaults to true. Send false for a link that can be reopened on any device until it expires. */
		single_use?: boolean;
		/** The collaborator the link is for. Only supported on collaborative forms, and required when the form accepts collaborative submissions only. */
		collaborator_email?: string;
	};
	'oneTimeLinks.list': {
		/** Only return links for this form, specified by ID, slug, or name. */
		form?: string;
		/** Only return links for this submission. */
		user_id?: string;
		page?: number;
	};
	'oneTimeLinks.revoke': {
		link_id: string;
	};
	'submissions.exportPdf': {
		/** The unique ID of the form whose submission(s) you want to export. */
		form_id: string;
		/** The unique ID of a specific Feathery user/submission to export. Mutually exclusive with date range filters. */
		user_id?: string;
		/** Export submissions last submitted at or after this time. Pair with end_time. */
		start_time?: string;
		/** Export submissions last submitted at or before this time. Pair with start_time. */
		end_time?: string;
		/** Export submissions created at or after this time. Pair with created_before. */
		created_after?: string;
		/** Export submissions created at or before this time. Pair with created_after. */
		created_before?: string;
		/** Filter bulk exports to only completed (true) or incomplete (false) submissions. */
		completed?: boolean;
		/** Callback URL. Once a submission's PDF has finished generating (or fails to generate), Feathery will POST a notification to this URL instead of you needing to poll pdf_url. */
		webhook?: string;
	};
	'submissions.list': {
		/** The ID of the Form to get data for. */
		form_id: string;
		/** If specified, only return submissions for the user with this ID. */
		user_id?: string;
		/** Limit submissions to after this update time */
		start_time?: string;
		/** Limit submissions to before this update time */
		end_time?: string;
		/** Limit submissions to after this creation time */
		created_after?: string;
		/** Limit submissions to before this creation time */
		created_before?: string;
		/** Limit the number of returned submissions to the specified number (sorted by either last submission time or similarity if fuzzy search is leveraged). */
		count?: number;
		/** If specified, only fetch submissions that are either completed or incomplete */
		completed?: boolean;
		field_search?: {
			field_id: string;
			value: FeatheryJsonValue;
		};
		fuzzy_search?: {
			threshold: number;
			parameters: Array<{
				field_id: string;
				term: string;
				weight: number;
			}>;
		};
		/** Comma-separated list of field IDs. If specified, limit returned data to the specified field IDs. */
		fields?: string;
		/** Don't return field data. If this is enabled, you may fetch more records and the endpoint is more performant. */
		no_field_values?: boolean;
		/** If "layout", the returned field values will be sorted in the way fields are laid out in the form. Otherwise, values will be sorted by field ID alphabetically. */
		sort?: string;
		/** By default the API pagination returns 500 results in each page. You can specify a different page size using this parameter up to a maximum of 1000. */
		page_size?: number;
		/** If true, results are obtained from a cached source which reduces response time but the data might not reflect the live results and could be a few minutes old. Cached results don't include value_created_at or value_updated_at. */
		use_cache?: boolean;
		page?: number;
	};
	'submissions.upsert': {
		/** A mapping from field identifier (ID or Internal ID) to associated field values to create. For a signature field, pass {"file": <base64 string>, "name": <file name>} */
		fields: Record<string, FeatheryJsonValue>;
		/** A new or existing user ID. If not provided, a random ID will be generated and returned. */
		user_id?: string;
		/** An array of form IDs to initialize submissions for */
		forms?: Array<string>;
		/** If this submission is complete or incomplete. If the submission already exists and this flag is not specified, the completion status will not be changed. */
		complete?: boolean;
		documents?: Array<{
			id: string;
			output_location?: {
				sheet: string;
				cell: string;
			};
		}>;
	};
	'users.delete': {
		id: string;
	};
	'users.ensure': {
		/** Your unique user ID */
		id: string;
	};
	'users.getSession': {
		user_id: string;
	};
	'users.list': {
		/** Limit users to after this creation time */
		created_after?: string;
		/** Limit users to before this creation time */
		created_before?: string;
		/** The ID of a form or hidden field to filter users by. */
		filter_field_id?: string;
		/** The value of the field to filter on. Paired with filter_field_id to only return users who have this field value. */
		filter_field_value?: string;
	};
	'users.listEvents': {
		user_id: string;
	};
	'users.listFields': {
		/** Your unique user ID */
		id?: string;
	};
	'workspaces.create': {
		/** The human-readable name of the workspace, e.g. "Company 1" */
		name: string;
		/** A URL to the logo to display in this workspace */
		logo?: string;
		/** A link to the brand website */
		brand_url?: string;
		/** A link to the brand favicon to display */
		brand_favicon?: string;
		/** The name of the white label brand */
		brand_name?: string;
		/** 6-digit hex code of the primary color of the brand */
		brand_primary_color?: string;
		/** 6-digit hex code of the secondary color of the brand */
		brand_secondary_color?: string;
		/** Key-value pairs of account features. Available options are live_forms (# of live forms available), submissions (# of submissions available in current cycle), cycle_interval (month or year for billing tracking), and ab_testing (is AB testing enabled) */
		features?: Record<string, FeatheryJsonValue>;
		/** Hide specific tabs from the global workspace dashboard. */
		disabled_global_tabs?: Array<'themes' | 'ab_tests' | 'all_users'>;
		/** Hide specific tabs from the form editor. */
		disabled_form_tabs?: Array<
			'flow' | 'integrations' | 'results' | 'settings'
		>;
		/** Hide specific tabs from form settings. */
		disabled_form_settings?: Array<
			| 'form_properties'
			| 'form_behavior'
			| 'user_tracking'
			| 'data_tracking'
			| 'seo'
			| 'international_support'
			| 'form_promotion'
			| 'delete'
		>;
		/** Hide specific elements from the form designer element selector. Element type enums can be found here. */
		disabled_form_elements?: Array<string>;
		/** Only enable specific form integrations for the workspace. Specify a list of integration types to enable. */
		enabled_integrations?: Array<string>;
		/** Key-value pairs of arbitrary metadata to configure and identify this workspace */
		metadata?: Record<string, FeatheryJsonValue>;
	};
	'workspaces.createForm': {
		workspace_id: string;
		/** The name of the new form to create. */
		form_name: string;
		/** The ID of the form template to populate in the workspace. */
		template_id: string;
	};
	'workspaces.delete': {
		workspace_id: string;
	};
	'workspaces.get': {
		workspace_id: string;
		/** If set to true, each workspace's submission data will be fetched as well. */
		submission_data?: boolean;
	};
	'workspaces.list': {
		/** If set to true, each workspace's submission data will be fetched as well. */
		submission_data?: boolean;
	};
	'workspaces.listFormReport': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Results per page. Defaults to 50, max 100. */
		page_size?: number;
	};
	'workspaces.listSubmissionReport': {
		/** Page number. Defaults to 1. */
		page?: number;
		/** Results per page. Defaults to 50, max 100. */
		page_size?: number;
		billing_cycle_offset?: number;
		/** Hidden field ID(s) to include per-workspace submission counts for. Can be repeated (?hidden_field_id=a&hidden_field_id=b). Max 10 distinct values. */
		hidden_field_id?: string;
	};
	'workspaces.update': {
		workspace_id: string;
		/** The human-readable name of the workspace, e.g. "Company 1" */
		name?: string;
		/** A URL to the logo to display in this workspace */
		logo?: string;
		/** A link to the brand website */
		brand_url?: string;
		/** A link to the brand favicon to display */
		brand_favicon?: string;
		/** The name of the white label brand */
		brand_name?: string;
		/** 6-digit hex code of the primary color of the brand */
		brand_primary_color?: string;
		/** 6-digit hex code of the secondary color of the brand */
		brand_secondary_color?: string;
		/** Key-value pairs of account features. Available options are live_forms (# of live forms available), submissions (# of submissions available in current cycle), cycle_interval (month or year for billing tracking), and ab_testing (is AB testing enabled) */
		features?: Record<string, FeatheryJsonValue>;
		/** Hide specific tabs from the global workspace dashboard. */
		disabled_global_tabs?: Array<'themes' | 'ab_tests' | 'all_users'>;
		/** Hide specific tabs from the form editor. */
		disabled_form_tabs?: Array<
			'flow' | 'integrations' | 'results' | 'settings'
		>;
		/** Hide specific tabs from form settings. */
		disabled_form_settings?: Array<
			| 'form_properties'
			| 'form_behavior'
			| 'user_tracking'
			| 'data_tracking'
			| 'seo'
			| 'international_support'
			| 'delete'
		>;
		/** Hide specific elements from the form designer element selector. Element type enums can be found here. */
		disabled_form_elements?: Array<string>;
		/** Only enable specific form integrations for the workspace. Specify a list of integration types to enable. */
		enabled_integrations?: Array<string>;
		/** Key-value pairs of arbitrary metadata to configure and identify this workspace */
		metadata?: Record<string, FeatheryJsonValue>;
	};
};

type FeatheryDocumentedOutputs = {
	'accounts.get': {
		team?: string | null;
		accounts?: Array<{
			email?: string | null;
			role?: string | null;
			id?: string | null;
		}> | null;
	};
	'accounts.invite':
		| Array<Record<string, FeatheryJsonValue>>
		| Record<string, FeatheryJsonValue>;
	'accounts.removeMany':
		| Array<Record<string, FeatheryJsonValue>>
		| Record<string, FeatheryJsonValue>;
	'accounts.updateMany':
		| Array<Record<string, FeatheryJsonValue>>
		| Record<string, FeatheryJsonValue>;
	'computerAgents.getRun': {
		id?: string | null;
		agent?: string | null;
		status?: string | null;
		result?: {
			status?: string | null;
			notes?: string | null;
			confirmation_number?: string | null;
			field_mismatches?: Array<FeatheryJsonValue> | null;
		} | null;
		error?: string | null;
		run_url?: string | null;
		user_id?: string | null;
		data?: {
			policy_number?: string | null;
			loss_date?: string | null;
		} | null;
		file_values?: {
			claim_receipt?: Array<Record<string, FeatheryJsonValue>> | null;
		} | null;
		created_at?: string | null;
		started_at?: string | null;
		finished_at?: string | null;
	};
	'computerAgents.listRuns': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			id?: string | null;
			agent?: string | null;
			status?: string | null;
			result?: Record<string, FeatheryJsonValue> | null;
			error?: string | null;
			run_url?: string | null;
			user_id?: string | null;
			data?: Record<string, FeatheryJsonValue> | null;
			file_values?: Record<string, FeatheryJsonValue> | null;
			created_at?: string | null;
			started_at?: string | null;
			finished_at?: string | null;
		}> | null;
	};
	'dataHubEntries.act':
		| {
				id?: string | null;
				data?: {
					name?: string | null;
					age?: number | null;
				} | null;
		  }
		| Array<{
				id?: string | null;
				data?: {
					name?: string | null;
					age?: number | null;
				} | null;
		  }>
		| {
				deleted?: boolean | null;
		  };
	'dataHubEntries.list': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			id?: string | null;
			verified?: boolean | null;
			data?: Record<string, FeatheryJsonValue> | null;
			relations?: Record<string, FeatheryJsonValue> | null;
			created_at?: string | null;
			updated_at?: string | null;
			relations_updated_at?: string | null;
		}> | null;
	};
	'documents.fill': {
		file_url?: string | null;
	};
	'documents.list': Array<{
		id?: string | null;
		name?: string | null;
		type?: string | null;
		file?: string | null;
		tags?: Array<string> | null;
		updated_at?: string | null;
		created_at?: string | null;
	}>;
	'documents.uploadMany': Array<{
		id?: string | null;
		name?: string | null;
		type?: string | null;
		file?: string | null;
		tags?: Array<string> | null;
		updated_at?: string | null;
		created_at?: string | null;
	}>;
	'envelopes.delete':
		| Record<string, FeatheryJsonValue>
		| {
				/** Feathery accepted the call; it answered with no body. */ success: true;
		  };
	'envelopes.list': Array<{
		id?: string | null;
		document?: string | null;
		user?: string | null;
		signer?: string | null;
		sender?: string | null;
		file?: string | null;
		type?: string | null;
		viewed?: boolean | null;
		signed?: boolean | null;
		tags?: Array<string> | null;
		created_at?: string | null;
	}>;
	'extractionRuns.list': Array<{
		id?: string | null;
		user_id?: string | null;
		file_name?: string | null;
		success?: boolean | null;
		approved?: boolean | null;
		approver?: string | null;
		identity?: string | null;
		inbound_message?: FeatheryJsonValue | null;
		email_extracted_at?: string | null;
		document_extracted_at?: string | null;
		data?: Array<Record<string, FeatheryJsonValue>> | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'extractions.get': {
		id?: string | null;
		name?: string | null;
		file_type?: string | null;
		extraction_type?: string | null;
		merge_files?: boolean | null;
		check_continuous_pages?: boolean | null;
		accept_spreadsheets?: boolean | null;
		confidence_scores_enabled?: boolean | null;
		context_rules?: Array<string> | null;
		file_sources?: Array<{
			id?: string | null;
			internal_id?: string | null;
			source?: string | null;
			type?: string | null;
		}> | null;
		file_filter_query?: string | null;
		page_filter?: FeatheryJsonValue | null;
		queries?: Array<{
			id?: string | null;
			question_type?: string | null;
			entities?: Array<string> | null;
			criteria?: string | null;
			data_validation_rules?: Array<FeatheryJsonValue> | null;
			properties?: Record<string, FeatheryJsonValue> | null;
			save_to_fields?: Array<Record<string, FeatheryJsonValue>> | null;
			run_email_mode?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		variants?: Array<FeatheryJsonValue> | null;
		rules?: Array<FeatheryJsonValue> | null;
		integrations?: Array<{
			type?: string | null;
		}> | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'extractions.list': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			file_type?: string | null;
			extraction_type?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'extractions.run': {
		user_id?: string | null;
	};
	'formDefaults.get': {
		defaults?: {
			clear_hide_if_fields?: boolean | null;
			track_users?: boolean | null;
		} | null;
	};
	'formDefaults.update': {
		defaults?: {
			clear_hide_if_fields?: boolean | null;
			error_type?: string | null;
			track_users?: boolean | null;
		} | null;
	};
	'forms.copy': {
		id?: string | null;
		name?: string | null;
		active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'forms.create': {
		id?: string | null;
		name?: string | null;
	};
	'forms.delete':
		| Record<string, FeatheryJsonValue>
		| {
				/** Feathery accepted the call; it answered with no body. */ success: true;
		  };
	'forms.get': Record<string, FeatheryJsonValue>;
	'forms.list': Array<{
		id?: string | null;
		name?: string | null;
		active?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'forms.update': {
		enabled?: boolean | null;
		form_name?: string | null;
		rules?: Array<{
			id?: string | null;
			name?: string | null;
			description?: string | null;
			trigger_event?: string | null;
			index?: number | null;
			steps?: Array<FeatheryJsonValue> | null;
			code?: Record<string, FeatheryJsonValue> | null;
			elements?: Array<FeatheryJsonValue> | null;
			enabled?: boolean | null;
			valid?: boolean | null;
			mode?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
		shared_codes?: Array<{
			id?: string | null;
			name?: string | null;
			code?: string | null;
			valid?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'hiddenFields.create': {
		id?: string | null;
		internal_id?: string | null;
		type?: string | null;
		server_side?: boolean | null;
		tags?: {
			category?: string | null;
			group?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'hiddenFields.deleteMany': {
		field_ids?: Array<string> | null;
	};
	'hiddenFields.list': Array<{
		id?: string | null;
		internal_id?: string | null;
		type?: string | null;
		server_side?: boolean | null;
		tags?: {
			category?: string | null;
			group?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'hiddenFields.updateMany': Array<{
		id?: string | null;
		internal_id?: string | null;
		type?: string | null;
		server_side?: boolean | null;
		tags?: {
			category?: string | null;
			group?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'logs.listAudit': {
		status?: string | null;
		next_cursor?: string | null;
		events?: Array<{
			event_id?: string | null;
			timestamp?: string | null;
			category?: string | null;
			action?: string | null;
			actor_type?: string | null;
			actor_id?: string | null;
			actor_label?: string | null;
			resource_type?: string | null;
			resource_id?: string | null;
			resource_label?: string | null;
			form_id?: string | null;
			ip?: string | null;
			user_agent?: string | null;
		}> | null;
	};
	'logs.listConnectorErrors': Array<{
		url?: string | null;
		status_code?: number | null;
		created_at?: string | null;
	}>;
	'logs.listEmailIssues': Array<{
		event_type?: string | null;
		recipients?: Array<string> | null;
		rejected_recipients?: Array<string> | null;
		subject?: string | null;
		sender?: string | null;
		created_at?: string | null;
	}>;
	'logs.listExtractionEmails': Array<{
		sender?: string | null;
		subject?: string | null;
		group_name?: string | null;
		prefix?: string | null;
		recipients?: Array<string> | null;
		created_at?: string | null;
		user_id?: string | null;
	}>;
	'logs.listFormEmails': Array<{
		template_id?: string | null;
		recipients?: Array<string> | null;
		subject?: string | null;
		created_at?: string | null;
	}>;
	'logs.listQuikRequests': Array<{
		url?: string | null;
		status_code?: number | null;
		created_at?: string | null;
	}>;
	'logs.listWebhookErrors': Array<{
		url?: string | null;
		status_code?: number | null;
		created_at?: string | null;
	}>;
	'oneTimeLinks.create': {
		id?: string | null;
		url?: string | null;
		user_id?: string | null;
		collaborator_id?: FeatheryJsonValue | null;
		expires_at?: string | null;
		single_use?: boolean | null;
		status?: string | null;
		redeemed_at?: FeatheryJsonValue | null;
		revoked_at?: FeatheryJsonValue | null;
	};
	'oneTimeLinks.list': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			id?: string | null;
			user_id?: string | null;
			collaborator_id?: FeatheryJsonValue | null;
			expires_at?: string | null;
			single_use?: boolean | null;
			status?: string | null;
			redeemed_at?: string | null;
			revoked_at?: FeatheryJsonValue | null;
		}> | null;
	};
	'oneTimeLinks.revoke': {
		id?: string | null;
		user_id?: string | null;
		collaborator_id?: FeatheryJsonValue | null;
		expires_at?: string | null;
		single_use?: boolean | null;
		status?: string | null;
		redeemed_at?: string | null;
		revoked_at?: string | null;
	};
	'submissions.exportPdf': {
		pdf_url?: string | null;
		results?: Array<{
			pdf_url?: string | null;
			user_id?: string | null;
		}> | null;
		submission_count?: number | null;
	};
	'submissions.list': {
		count?: number | null;
		next?: string | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			values?: Array<Record<string, FeatheryJsonValue>> | null;
			user_id?: string | null;
			submission_start?: string | null;
			last_submitted?: string | null;
			collaborators?: Array<Record<string, FeatheryJsonValue>> | null;
		}> | null;
	};
	'submissions.upsert': Record<string, FeatheryJsonValue>;
	'users.delete':
		| Record<string, FeatheryJsonValue>
		| {
				/** Feathery accepted the call; it answered with no body. */ success: true;
		  };
	'users.ensure': {
		id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'users.getSession': {
		auth_id?: string | null;
		internal_id?: string | null;
		forms?: Array<{
			current_step_id?: string | null;
			completed_at?: FeatheryJsonValue | null;
			name?: string | null;
			track_location?: boolean | null;
		}> | null;
	};
	'users.list': Array<{
		id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		collaborators?: Array<FeatheryJsonValue> | null;
	}>;
	'users.listEvents': Array<{
		form_name?: string | null;
		events?: Array<Record<string, FeatheryJsonValue>> | null;
	}>;
	'users.listFields': Array<{
		id?: string | null;
		type?: string | null;
		display_text?: string | null;
		value?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		value_created_at?: string | null;
		value_updated_at?: string | null;
		internal_id?: string | null;
	}>;
	'workspaces.create': {
		id?: string | null;
		name?: string | null;
		logo?: string | null;
		brand_url?: string | null;
		brand_favicon?: string | null;
		brand_name?: string | null;
		brand_primary_color?: string | null;
		brand_secondary_color?: string | null;
		features?: Record<string, FeatheryJsonValue> | null;
		disabled_global_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_settings?: Array<FeatheryJsonValue> | null;
		disabled_form_elements?: Array<FeatheryJsonValue> | null;
		enabled_integrations?: Array<FeatheryJsonValue> | null;
		metadata?: {
			tag1?: string | null;
		} | null;
		accounts?: Array<{
			email?: string | null;
			role?: string | null;
		}> | null;
		created_at?: string | null;
	};
	'workspaces.createForm': Record<string, FeatheryJsonValue>;
	'workspaces.delete':
		| Record<string, FeatheryJsonValue>
		| {
				/** Feathery accepted the call; it answered with no body. */ success: true;
		  };
	'workspaces.get': {
		id?: string | null;
		name?: string | null;
		logo?: string | null;
		brand_url?: string | null;
		brand_favicon?: string | null;
		brand_name?: string | null;
		brand_primary_color?: string | null;
		brand_secondary_color?: string | null;
		features?: Record<string, FeatheryJsonValue> | null;
		disabled_global_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_settings?: Array<FeatheryJsonValue> | null;
		disabled_form_elements?: Array<FeatheryJsonValue> | null;
		enabled_integrations?: Array<FeatheryJsonValue> | null;
		metadata?: {
			tag1?: string | null;
		} | null;
		accounts?: Array<{
			email?: string | null;
			role?: string | null;
		}> | null;
		created_at?: string | null;
	};
	'workspaces.list': Array<{
		id?: string | null;
		name?: string | null;
		logo?: string | null;
		brand_url?: string | null;
		brand_favicon?: string | null;
		brand_name?: string | null;
		brand_primary_color?: string | null;
		brand_secondary_color?: string | null;
		features?: Record<string, FeatheryJsonValue> | null;
		disabled_global_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_settings?: Array<FeatheryJsonValue> | null;
		disabled_form_elements?: Array<FeatheryJsonValue> | null;
		enabled_integrations?: Array<FeatheryJsonValue> | null;
		metadata?: {
			tag1?: string | null;
		} | null;
		accounts?: Array<Record<string, FeatheryJsonValue>> | null;
		created_at?: string | null;
	}>;
	'workspaces.listFormReport': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			forms?: Array<Record<string, FeatheryJsonValue>> | null;
			form_field_stats?: Record<string, FeatheryJsonValue> | null;
		}> | null;
		field_types?: Array<string> | null;
	};
	'workspaces.listSubmissionReport': {
		count?: number | null;
		next?: FeatheryJsonValue | null;
		previous?: FeatheryJsonValue | null;
		total_pages?: number | null;
		current_page?: number | null;
		results?: Array<{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			submissions?: number | null;
			hidden_field_counts?: Record<string, FeatheryJsonValue> | null;
		}> | null;
		cycle_start?: string | null;
		cycle_end?: string | null;
	};
	'workspaces.update': {
		id?: string | null;
		name?: string | null;
		logo?: string | null;
		brand_url?: string | null;
		brand_favicon?: string | null;
		brand_name?: string | null;
		brand_primary_color?: string | null;
		brand_secondary_color?: string | null;
		features?: Record<string, FeatheryJsonValue> | null;
		disabled_global_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_tabs?: Array<FeatheryJsonValue> | null;
		disabled_form_settings?: Array<FeatheryJsonValue> | null;
		disabled_form_elements?: Array<FeatheryJsonValue> | null;
		enabled_integrations?: Array<FeatheryJsonValue> | null;
		metadata?: {
			tag1?: string | null;
		} | null;
		accounts?: Array<{
			email?: string | null;
			role?: string | null;
		}> | null;
		created_at?: string | null;
	};
};

type FeatheryAcceptedResponse = {
	ok: true;
	status: number;
	response?: unknown;
};

export type FeatheryOperationOutputs = {
	[Id in keyof FeatheryDocumentedOutputs]:
		| FeatheryDocumentedOutputs[Id]
		| FeatheryAcceptedResponse;
};
