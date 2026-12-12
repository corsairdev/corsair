// Generated from OpnForm's OpenAPI spec (https://docs.opnform.com/api-reference/openapi.yaml,
// fetched 2026-12-12); opnform-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type OpnFormJsonValue =
	| null
	| boolean
	| number
	| string
	| OpnFormJsonValue[]
	| { [key: string]: OpnFormJsonValue | undefined };

export const OPNFORM_OPERATION_IDS = [
	'forms.create',
	'forms.delete',
	'forms.get',
	'forms.listByWorkspace',
	'forms.update',
	'integrationEvents.list',
	'integrationEvents.retry',
	'integrations.createWebhook',
	'integrations.delete',
	'integrations.list',
	'integrations.updateWebhook',
	'invites.cancel',
	'invites.list',
	'invites.resend',
	'members.add',
	'members.leave',
	'members.list',
	'members.remove',
	'members.updateRole',
	'submissions.create',
	'submissions.delete',
	'submissions.export',
	'submissions.get',
	'submissions.getExport',
	'submissions.list',
	'submissions.update',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.list',
	'workspaces.update',
] as const;

export type OpnFormOperationId = (typeof OPNFORM_OPERATION_IDS)[number];

/** A single field or layout block within a form. */
export type OpnFormFormPropertyInput = {
	/** A unique identifier for the block. */
	id?: string;
	/** The type of block. */
	type: string;
	/** The label or name of the field. */
	name?: string;
	/** Help text displayed with the field. */
	help?: string;
	/** Whether the field is hidden from view. */
	hidden?: boolean;
	/** Whether the field is required. */
	required?: boolean;
	/** Placeholder text for the input. */
	placeholder?: string;
	/** The width of the block in the form layout. */
	width?: 'full' | '1/2' | '1/3' | '2/3' | '1/4' | '3/4';
};

/** Allowlisted campaign attribution. Values are strings with a maximum length of 2,048 characters. */
export type OpnFormSubmissionAttributionInput = {
	utm_source?: string;
	utm_medium?: string;
	utm_campaign?: string;
	utm_id?: string;
	utm_term?: string;
	utm_content?: string;
	utm_source_platform?: string;
	utm_creative_format?: string;
	utm_marketing_tactic?: string;
	gclid?: string;
	gbraid?: string;
	wbraid?: string;
	dclid?: string;
	fbclid?: string;
	ttclid?: string;
	msclkid?: string;
};

export type OpnFormExportFile = {
	contentBase64?: string | null;
	text?: string | null;
	fileId?: string | null;
	contentType?: string | null;
	byteLength?: number | null;
	filename?: string | null;
};

export type OpnFormExportJobStatus = {
	/** Current status of the export job */
	status?: string | null;
	/** Completion percentage (0-100) */
	progress?: number | null;
	/** Export job identifier */
	job_id?: string | null;
	/** Number of submissions processed so far */
	processed_submissions?: number | null;
	/** Total number of submissions to process */
	total_submissions?: number | null;
	/** File expiration timestamp (workspace policy, 24 hours by default) */
	expires_at?: string | null;
	/** Error description for failed exports */
	error_message?: string | null;
	/** Job creation timestamp */
	created_at?: string | null;
	/** Last update timestamp */
	updated_at?: string | null;
	file?: OpnFormExportFile | null;
	downloadError?: string | null;
};

export type OpnFormForm = {
	/** The unique identifier for the form. */
	id?: number | null;
	/** The URL-friendly slug for the form. */
	slug?: string | null;
	/** ID of the workspace that owns the form. */
	workspace_id?: number | null;
	/** The title of the form. */
	title?: string | null;
	/** The current visibility state of the form. */
	visibility?: string | null;
	tags?: Array<string> | null;
	/** Two-letter ISO language code. */
	language?: string | null;
	custom_domain?: string | null;
	theme?: string | null;
	font_family?: string | null;
	color?: string | null;
	dark_mode?: string | null;
	width?: string | null;
	size?: string | null;
	border_radius?: string | null;
	layout_rtl?: boolean | null;
	uppercase_labels?: boolean | null;
	cover_picture?: string | null;
	logo_picture?: string | null;
	/** Whether to hide the OpnForm branding. */
	no_branding?: boolean | null;
	/** Transparent background when form is embedded. */
	transparent_background?: boolean | null;
	submit_button_text?: string | null;
	submitted_text?: string | null;
	redirect_url?: string | null;
	re_fillable?: boolean | null;
	re_fill_button_text?: string | null;
	confetti_on_submission?: boolean | null;
	show_progress_bar?: boolean | null;
	/** Number of retention units before a submission is permanently deleted. Set this and submission_retention_unit to null to disable automatic deletion. */
	submission_retention_value?: number | null;
	/** Calendar unit used by submission_retention_value. Both retention fields must be provided together. */
	submission_retention_unit?: string | null;
	closes_at?: string | null;
	closed_text?: string | null;
	max_submissions_count?: number | null;
	max_submissions_reached_text?: string | null;
	auto_save?: boolean | null;
	auto_focus?: boolean | null;
	enable_partial_submissions?: boolean | null;
	editable_submissions?: boolean | null;
	editable_submissions_button_text?: string | null;
	use_captcha?: boolean | null;
	captcha_provider?: string | null;
	can_be_indexed?: boolean | null;
	/** Custom page title (page_title), description (page_description), link preview image (page_thumbnail), and favicon (page_favicon). Published on cloud Pro and higher plans, on both OpnForm URLs and custom domains. */
	seo_meta?: Record<string, OpnFormJsonValue> | null;
	database_fields_update?: Array<OpnFormJsonValue> | null;
	/** An array of field and layout blocks that make up the form. */
	properties?: Array<OpnFormFormProperty> | null;
};

export type OpnFormFormIntegration = {
	/** Unique identifier for the integration. */
	id?: number | null;
	/** The ID of the associated form. */
	form_id?: number | null;
	/** Type of integration exposed via API, including "webhook" and the provider-specific "make" integration. */
	integration_id?: string | null;
	/** Whether the integration is active. */
	status?: string | null;
	data?: Record<string, OpnFormJsonValue> | null;
};

/** A lightweight form summary returned by list endpoints. Use the Get Form endpoint to retrieve full form details including properties. */
export type OpnFormFormListItem = {
	/** The unique identifier for the form. */
	id?: number | null;
	/** The URL-friendly slug for the form. */
	slug?: string | null;
	/** The title of the form. */
	title?: string | null;
	/** The current visibility state of the form. */
	visibility?: string | null;
	tags?: Array<string> | null;
	/** Total number of form views. */
	views_count?: number | null;
	/** Total number of completed submissions. */
	submissions_count?: number | null;
	/** ISO 8601 timestamp of when the form was created. */
	created_at?: string | null;
	/** ISO 8601 timestamp of when the form was last modified. */
	updated_at?: string | null;
	/** Human-readable time since last edit (e.g., "2 hours ago"). */
	last_edited_human?: string | null;
	/** When the form will close for submissions. */
	closes_at?: string | null;
	/** Whether the form is currently closed. */
	is_closed?: boolean | null;
	/** Maximum number of submissions allowed. */
	max_submissions_count?: number | null;
	/** Whether the submission limit has been reached. */
	max_number_of_submissions_reached?: boolean | null;
	/** Whether the form's workspace has a Pro subscription. */
	is_pro?: boolean | null;
	/** ID of the workspace that owns the form. */
	workspace_id?: number | null;
	/** Public URL to share the form. */
	share_url?: string | null;
};

/** A single field or layout block within a form. */
export type OpnFormFormProperty = {
	/** A unique identifier for the block. */
	id?: string | null;
	/** The type of block. */
	type?: string | null;
	/** The label or name of the field. */
	name?: string | null;
	/** Help text displayed with the field. */
	help?: string | null;
	/** Whether the field is hidden from view. */
	hidden?: boolean | null;
	/** Whether the field is required. */
	required?: boolean | null;
	/** Placeholder text for the input. */
	placeholder?: string | null;
	/** The width of the block in the form layout. */
	width?: string | null;
};

export type OpnFormIntegrationEvent = {
	id?: number | null;
	/** Event date formatted as YYYY-MM-DD HH:mm. */
	date?: string | null;
	status?: string | null;
	tracking_id?: string | null;
	email_tracking?: boolean | null;
	legacy_email?: boolean | null;
	updated_at?: string | null;
	/** Submission ID, failure details, or email recipient outcomes. */
	data?: Record<string, OpnFormJsonValue> | null;
	/** Whether this is the latest eligible failed attempt for an available completed submission. */
	can_retry?: boolean | null;
	/** Why retry is unavailable; null when eligible. */
	retry_unavailable_reason?: string | null;
};

export type OpnFormInvite = {
	id?: number | null;
	email?: string | null;
	role?: string | null;
	status?: string | null;
	/** Expiration timestamp for the invite */
	valid_until?: string | null;
};

export type OpnFormSubmission = {
	/** Unique submission ID */
	id?: number | null;
	/** ID of the parent form */
	form_id?: number | null;
	/** Time taken to complete the form in seconds */
	completion_time?: number | null;
	/** Contains form field responses plus metadata (status, created_at, id) */
	data?: Record<string, OpnFormJsonValue> | null;
	meta?: {
		attribution?: OpnFormSubmissionAttribution | null;
	} | null;
	file?: OpnFormExportFile | null;
	downloadError?: string | null;
};

/** Allowlisted campaign attribution. Values are strings with a maximum length of 2,048 characters. */
export type OpnFormSubmissionAttribution = {
	utm_source?: string | null;
	utm_medium?: string | null;
	utm_campaign?: string | null;
	utm_id?: string | null;
	utm_term?: string | null;
	utm_content?: string | null;
	utm_source_platform?: string | null;
	utm_creative_format?: string | null;
	utm_marketing_tactic?: string | null;
	gclid?: string | null;
	gbraid?: string | null;
	wbraid?: string | null;
	dclid?: string | null;
	fbclid?: string | null;
	ttclid?: string | null;
	msclkid?: string | null;
};

export type OpnFormUserWorkspaceMember = {
	id?: number | null;
	name?: string | null;
	email?: string | null;
	/** Role of the user inside the workspace (admin, member, viewer). */
	role?: string | null;
};

export type OpnFormWorkspace = {
	/** The unique identifier for the workspace. */
	id?: number | null;
	/** The name of the workspace. */
	name?: string | null;
	/** The emoji or icon representing the workspace. */
	icon?: string | null;
	/** General settings for the workspace. */
	settings?: Record<string, OpnFormJsonValue> | null;
};

export type OpnFormOperationInputs = {
	'forms.create': {
		workspace_id: number;
		title: string;
		/** The current visibility state of the form. */
		visibility: 'public' | 'draft' | 'closed';
		tags?: Array<string> | null;
		/** Two-letter ISO language code. */
		language: string;
		custom_domain?: string | null;
		theme: 'default' | 'simple' | 'notion' | 'minimal' | 'transparent';
		font_family?: string | null;
		color: string;
		dark_mode: 'light' | 'dark' | 'auto';
		width: 'centered' | 'full';
		size: 'sm' | 'md' | 'lg';
		border_radius: 'none' | 'small' | 'full';
		layout_rtl?: boolean;
		uppercase_labels: boolean;
		cover_picture?: string | null;
		logo_picture?: string | null;
		/** Whether to hide the OpnForm branding. */
		no_branding: boolean;
		/** Transparent background when form is embedded. */
		transparent_background: boolean;
		submit_button_text?: string;
		submitted_text?: string;
		redirect_url?: string | null;
		re_fillable?: boolean;
		re_fill_button_text?: string;
		confetti_on_submission?: boolean;
		show_progress_bar?: boolean;
		/** Number of retention units before a submission is permanently deleted. Set this and submission_retention_unit to null to disable automatic deletion. */
		submission_retention_value?: number | null;
		/** Calendar unit used by submission_retention_value. Both retention fields must be provided together. */
		submission_retention_unit?: 'day' | 'week' | 'month' | 'year' | null;
		closes_at?: string | null;
		closed_text?: string | null;
		max_submissions_count?: number | null;
		max_submissions_reached_text?: string | null;
		auto_save?: boolean;
		auto_focus?: boolean;
		enable_partial_submissions?: boolean;
		editable_submissions?: boolean;
		editable_submissions_button_text?: string;
		password?: string | null;
		use_captcha?: boolean;
		captcha_provider?: 'recaptcha' | 'hcaptcha';
		can_be_indexed?: boolean;
		seo_meta?: {
			page_title?: string;
			page_description?: string;
			page_thumbnail?: string;
			page_favicon?: string;
		} | null;
		custom_code?: string | null;
		database_fields_update?: Array<OpnFormJsonValue> | null;
		/** An array of field and layout blocks that make up the form. */
		properties: Array<OpnFormFormPropertyInput>;
		presentation_style: 'classic' | 'focused';
		description?: string | null;
	};
	'forms.delete': {
		id: number;
	};
	'forms.get': {
		slug: string;
		version_id?: number;
	};
	'forms.listByWorkspace': {
		workspaceId: number;
		/** Pagination page number */
		page?: number;
		/** Number of forms per page */
		per_page?: number;
	};
	'forms.update': {
		id: number;
		title: string;
		/** The current visibility state of the form. */
		visibility: 'public' | 'draft' | 'closed';
		tags?: Array<string> | null;
		/** Two-letter ISO language code. */
		language: string;
		custom_domain?: string | null;
		theme: 'default' | 'simple' | 'notion' | 'minimal' | 'transparent';
		font_family?: string | null;
		color: string;
		dark_mode: 'light' | 'dark' | 'auto';
		width: 'centered' | 'full';
		size: 'sm' | 'md' | 'lg';
		border_radius: 'none' | 'small' | 'full';
		layout_rtl?: boolean;
		uppercase_labels: boolean;
		cover_picture?: string | null;
		logo_picture?: string | null;
		/** Whether to hide the OpnForm branding. */
		no_branding: boolean;
		/** Transparent background when form is embedded. */
		transparent_background: boolean;
		submit_button_text?: string;
		submitted_text?: string;
		redirect_url?: string | null;
		re_fillable?: boolean;
		re_fill_button_text?: string;
		confetti_on_submission?: boolean;
		show_progress_bar?: boolean;
		/** Number of retention units before a submission is permanently deleted. Set this and submission_retention_unit to null to disable automatic deletion. */
		submission_retention_value?: number | null;
		/** Calendar unit used by submission_retention_value. Both retention fields must be provided together. */
		submission_retention_unit?: 'day' | 'week' | 'month' | 'year' | null;
		closes_at?: string | null;
		closed_text?: string | null;
		max_submissions_count?: number | null;
		max_submissions_reached_text?: string | null;
		auto_save?: boolean;
		auto_focus?: boolean;
		enable_partial_submissions?: boolean;
		editable_submissions?: boolean;
		editable_submissions_button_text?: string;
		password?: string | null;
		use_captcha?: boolean;
		captcha_provider?: 'recaptcha' | 'hcaptcha';
		can_be_indexed?: boolean;
		seo_meta?: {
			page_title?: string;
			page_description?: string;
			page_thumbnail?: string;
			page_favicon?: string;
		} | null;
		custom_code?: string | null;
		database_fields_update?: Array<OpnFormJsonValue> | null;
		/** An array of field and layout blocks that make up the form. */
		properties: Array<OpnFormFormPropertyInput>;
		presentation_style: 'classic' | 'focused';
		description?: string | null;
	};
	'integrationEvents.list': {
		form: number;
		integrationid: number;
	};
	'integrationEvents.retry': {
		form: number;
		integrationid: number;
		event: number;
	};
	'integrations.createWebhook': {
		form: number;
		integration_id: 'webhook' | 'make';
		status: 'active' | 'inactive';
		data: {
			webhook_url: string;
			provider_url?: string | null;
		};
		logic?: Record<string, OpnFormJsonValue>;
	};
	'integrations.delete': {
		form: number;
		integrationid: number;
	};
	'integrations.list': {
		form: number;
	};
	'integrations.updateWebhook': {
		form: number;
		integrationid: number;
		integration_id: 'webhook' | 'make';
		status: 'active' | 'inactive';
		data: {
			webhook_url: string;
			provider_url?: string | null;
		};
		logic?: Record<string, OpnFormJsonValue>;
		reactivate?: boolean;
	};
	'invites.cancel': {
		workspaceId: string;
		inviteId: string;
	};
	'invites.list': {
		workspaceId: string;
	};
	'invites.resend': {
		workspaceId: string;
		inviteId: string;
	};
	'members.add': {
		workspaceId: string;
		email: string;
		role: 'admin' | 'user' | 'readonly';
	};
	'members.leave': {
		workspaceId: string;
	};
	'members.list': {
		workspaceId: string;
	};
	'members.remove': {
		workspaceId: string;
		userId: string;
	};
	'members.updateRole': {
		workspaceId: string;
		userId: string;
		/** New role for the user. */
		role: 'admin' | 'user' | 'readonly';
	};
	'submissions.create': {
		slug: string;
		answers: Record<string, OpnFormJsonValue>;
		completion_time?: number | null;
		tracking_parameters?: OpnFormSubmissionAttributionInput | null;
		is_partial?: boolean;
		submission_id?: string | null;
	};
	'submissions.delete': {
		id: number;
		submission_id: number;
	};
	'submissions.export': {
		id: number;
		/** Object mapping field IDs, system columns, or namespaced attribution columns (for example meta.attribution.utm_source) to booleans. */
		columns: Record<string, boolean>;
		format?: 'csv';
		submissionIds?: Array<number> | null;
	};
	'submissions.get': {
		id: number;
		submission_id: number;
		attachment_field?: string;
		attachment_index?: number;
	};
	'submissions.getExport': {
		id: number;
		/** Export job identifier */
		job_id: string;
		/** Fetch the completed file in the same call. No private file URL is returned. */
		download?: boolean;
	};
	'submissions.list': {
		id: number;
		/** Pagination page number */
		page?: number;
		/** Number of results per page */
		per_page?: number;
		/** Search term to filter submissions by field values */
		search?: string;
		/** Filter by submission status */
		status?: 'completed' | 'partial' | 'all';
	};
	'submissions.update': {
		id: number;
		submission_id: number;
		answers: Record<string, OpnFormJsonValue>;
		completion_time?: number | null;
		tracking_parameters?: OpnFormSubmissionAttributionInput | null;
	};
	'workspaces.create': {
		name: string;
		emoji?: string;
	};
	'workspaces.delete': {
		workspaceId: number;
	};
	'workspaces.list': Record<string, never>;
	'workspaces.update': {
		workspaceId: number;
		name: string;
		emoji?: string;
	};
};

type OpnFormDocumentedOutputs = {
	'forms.create':
		| OpnFormForm
		| {
				message?: string | null;
				form?: OpnFormForm | null;
				users_first_form?: boolean | null;
		  };
	'forms.delete':
		| {
				message?: string | null;
		  }
		| {
				/** OpnForm accepted the call; it answered with no body. */ success: true;
		  };
	'forms.get': OpnFormForm;
	'forms.listByWorkspace': {
		data?: Array<OpnFormFormListItem> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: string | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'forms.update':
		| OpnFormForm
		| {
				message?: string | null;
				form?: OpnFormForm | null;
				users_first_form?: boolean | null;
		  };
	'integrationEvents.list': Array<OpnFormIntegrationEvent>;
	'integrationEvents.retry': {
		type?: string | null;
		message?: string | null;
		event?: OpnFormIntegrationEvent | null;
	};
	'integrations.createWebhook': {
		message?: string | null;
		form_integration?: OpnFormFormIntegration | null;
	};
	'integrations.delete': {
		message?: string | null;
	};
	'integrations.list': Array<OpnFormFormIntegration>;
	'integrations.updateWebhook': {
		message?: string | null;
		form_integration?: OpnFormFormIntegration | null;
	};
	'invites.cancel': {
		message?: string | null;
	};
	'invites.list': Array<OpnFormInvite>;
	'invites.resend': {
		message?: string | null;
	};
	'members.add': {
		/** OpnForm accepted the call; it answered with no body. */
		success: true;
	};
	'members.leave': {
		/** OpnForm accepted the call; it answered with no body. */
		success: true;
	};
	'members.list': Array<OpnFormUserWorkspaceMember>;
	'members.remove': {
		message?: string | null;
	};
	'members.updateRole': {
		/** OpnForm accepted the call; it answered with no body. */
		success: true;
	};
	'submissions.create': {
		type?: string | null;
		message?: string | null;
		submission_id?: string | null;
		is_first_submission?: boolean | null;
		redirect?: boolean | null;
	};
	'submissions.delete': {
		message?: string | null;
	};
	'submissions.export': {
		job_id?: string | null;
		message?: string | null;
		is_async?: boolean | null;
		file?: OpnFormExportFile | null;
		downloadError?: string | null;
	};
	'submissions.get': OpnFormSubmission;
	'submissions.getExport': OpnFormExportJobStatus;
	'submissions.list': {
		data?: Array<OpnFormSubmission> | null;
		links?: {
			first?: string | null;
			last?: string | null;
			prev?: string | null;
			next?: string | null;
		} | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'submissions.update': {
		message?: string | null;
		data?: OpnFormSubmission | null;
	};
	'workspaces.create': {
		message?: string | null;
		workspace_id?: number | null;
		workspace?: OpnFormWorkspace | null;
	};
	'workspaces.delete': {
		/** OpnForm accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.list': Array<OpnFormWorkspace>;
	'workspaces.update': {
		message?: string | null;
		workspace_id?: number | null;
		workspace?: OpnFormWorkspace | null;
	};
};

type OpnFormAcceptedResponse = { ok: true; status: number; response?: unknown };

export type OpnFormOperationOutputs = {
	[Id in keyof OpnFormDocumentedOutputs]:
		| OpnFormDocumentedOutputs[Id]
		| OpnFormAcceptedResponse;
};
