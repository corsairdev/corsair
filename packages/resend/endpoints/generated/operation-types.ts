// Generated from Resend's OpenAPI 1.5.1 (github.com/resend/resend-openapi resend.yaml). Run the Resend generator (corsair-brain kits/plugin-gen/resend) to update.
import type { FileInput } from 'corsair/http';

// `unknown` marks values Resend's spec leaves open (free-form maps such as contact properties and event payloads, and fields with no declared type): the spec gives no narrower type, so none is invented here.
type In_Attachment = {
	content?: string;
	filename?: string;
	path?: string;
	content_type?: string;
	content_id?: string;
};
type In_AutomationConnection = {
	from: string;
	to: string;
	type?:
		| 'default'
		| 'condition_met'
		| 'condition_not_met'
		| 'timeout'
		| 'event_received';
};
type In_AutomationContactUpdateStep = {
	key: string;
	type: 'contact_update';
	config: In_AutomationContactUpdateStepConfig;
};
type In_AutomationContactUpdateStepConfig = {
	first_name?: (string | null) | In_VariableRef;
	last_name?: (string | null) | In_VariableRef;
	unsubscribed?: boolean | In_VariableRef;
	properties?: {
		[key: string]: ((string | number | boolean) | null) | In_VariableRef;
	};
};
type In_AutomationGenericStep = {
	key: string;
	type:
		| 'trigger'
		| 'delay'
		| 'wait_for_event'
		| 'condition'
		| 'contact_delete'
		| 'add_to_segment';
	config: { [key: string]: unknown };
};
type In_AutomationSendEmailStep = {
	key: string;
	type: 'send_email';
	config: In_AutomationSendEmailStepConfig;
};
type In_AutomationSendEmailStepConfig = {
	template: {
		id: string;
		variables?: { [key: string]: In_TemplateVariableValue };
	};
	subject?: string;
	from?: string;
	reply_to?: string;
	topic_id?: string;
};
type In_AutomationStep =
	| In_AutomationSendEmailStep
	| In_AutomationContactUpdateStep
	| In_AutomationGenericStep;
type In_DomainCapabilities = {
	sending?: 'enabled' | 'disabled';
	receiving?: 'enabled' | 'disabled';
};
type In_InboxDraftAttachmentInput = {
	content?: string;
	path?: string;
	filename: string;
	content_type?: string;
};
type In_TemplateVariableInput = {
	key: string;
	type: 'string' | 'number' | 'boolean' | 'object' | 'list';
	fallback_value?:
		| string
		| number
		| boolean
		| { [key: string]: unknown }
		| Array<unknown>;
};
type In_TemplateVariableValue =
	| (string | number | boolean)
	| In_VariableRef
	| { [key: string]: string | number | boolean }
	| Array<
			(string | number | boolean) | { [key: string]: string | number | boolean }
	  >;
type In_VariableRef = {
	var: string;
};
type Out_AddContactToSegmentResponseSuccess = {
	id?: string | null;
	audienceId?: string | null;
} & { [key: string]: unknown };
type Out_AddInboxThreadLabelsResponseSuccess = Out_InboxThreadLabelList;
type Out_ApiKey = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
	last_used_at?: string | null | null;
} & { [key: string]: unknown };
type Out_Automation = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	status?: 'enabled' | 'disabled' | 'draining' | (string & {}) | null;
	created_at?: string | null;
	updated_at?: string | null | null;
	steps?: Array<Out_AutomationStepResponse> | null;
	connections?: Array<Out_AutomationConnection> | null;
} & { [key: string]: unknown };
type Out_AutomationConnection = {
	from?: string | null;
	to?: string | null;
	type?:
		| 'default'
		| 'condition_met'
		| 'condition_not_met'
		| 'timeout'
		| 'event_received'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_AutomationListItem = {
	id?: string | null;
	name?: string | null;
	status?: 'enabled' | 'disabled' | 'draining' | (string & {}) | null;
	created_at?: string | null;
	updated_at?: string | null | null;
} & { [key: string]: unknown };
type Out_AutomationRun = {
	object?: string | null;
	id?: string | null;
	status?:
		| 'running'
		| 'completed'
		| 'failed'
		| 'cancelled'
		| 'quota_exceeded'
		| 'skipped'
		| (string & {})
		| null;
	status_reason?: string | null;
	started_at?: string | null | null;
	completed_at?: string | null | null;
	created_at?: string | null;
	steps?: Array<Out_AutomationRunStep> | null;
} & { [key: string]: unknown };
type Out_AutomationRunListItem = {
	id?: string | null;
	status?:
		| 'running'
		| 'completed'
		| 'failed'
		| 'cancelled'
		| 'quota_exceeded'
		| 'skipped'
		| (string & {})
		| null;
	status_reason?: string | null;
	started_at?: string | null | null;
	completed_at?: string | null | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_AutomationRunStep = {
	key?: string | null;
	type?:
		| 'trigger'
		| 'send_email'
		| 'delay'
		| 'wait_for_event'
		| 'condition'
		| 'contact_update'
		| 'contact_delete'
		| 'add_to_segment'
		| (string & {})
		| null;
	status?: string | null;
	started_at?: string | null | null;
	completed_at?: string | null | null;
	output?: { [key: string]: unknown } | null | null;
	error?: { [key: string]: unknown } | null | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_AutomationStepResponse = {
	key?: string | null;
	type?:
		| 'trigger'
		| 'send_email'
		| 'delay'
		| 'wait_for_event'
		| 'condition'
		| 'contact_update'
		| 'contact_delete'
		| 'add_to_segment'
		| (string & {})
		| null;
	config?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_BatchAddSuppressionsResponseSuccess = {
	data?: Array<
		{
			object?: string | null;
			id?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_BatchRemoveSuppressionsResponseSuccess = {
	data?: Array<
		{
			object?: string | null;
			id?: string | null;
			deleted?: boolean | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_CancelAutomationRunResponse = {
	object?: string | null;
	id?: string | null;
	status?: string | null;
} & { [key: string]: unknown };
type Out_CancelBroadcastResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_ContactImport = {
	object?: string | null;
	id?: string | null;
	status?:
		| 'queued'
		| 'in_progress'
		| 'completed'
		| 'failed'
		| (string & {})
		| null;
	created_at?: string | null;
	completed_at?: string | null | null;
	counts?: Out_ContactImportCounts | null;
} & { [key: string]: unknown };
type Out_ContactImportCounts = {
	total?: number | null;
	created?: number | null;
	updated?: number | null;
	skipped?: number | null;
	failed?: number | null;
} & { [key: string]: unknown };
type Out_CreateApiKeyResponse = {
	object?: string | null;
	id?: string | null;
	token?: string | null;
} & { [key: string]: unknown };
type Out_CreateAutomationResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateBroadcastResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_CreateContactImportResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateContactPropertyResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_CreateEventResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateInboxDraftResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateInboxLabelResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateInboxResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateSegmentResponseSuccess = {
	id?: string | null;
	name?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_CreateSuppressionResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_CreateTemplateResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_CreateTopicResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_CreateWebhookResponse = {
	object?: string | null;
	id?: string | null;
	signing_secret?: string | null;
} & { [key: string]: unknown };
type Out_DeleteApiKeyResponse = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_DeleteAutomationResponse = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_DeleteWebhookResponse = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_Domain = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	status?:
		| 'pending'
		| 'verified'
		| 'failed'
		| 'not_started'
		| 'partially_verified'
		| 'partially_failed'
		| (string & {})
		| null;
	created_at?: string | null;
	region?: string | null;
	open_tracking?: boolean | null;
	click_tracking?: boolean | null;
	tracking_subdomain?: string | null;
	capabilities?: Out_DomainCapabilities | null;
	records?: Array<Out_DomainRecord> | null;
} & { [key: string]: unknown };
type Out_DomainCapabilities = {
	sending?: 'enabled' | 'disabled' | (string & {}) | null;
	receiving?: 'enabled' | 'disabled' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_DomainClaim = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	status?:
		| 'pending'
		| 'verified'
		| 'completed'
		| 'blocked'
		| 'expired'
		| 'superseded'
		| 'canceled'
		| 'failed'
		| (string & {})
		| null;
	domain_id?: string | null | null;
	region?:
		| ('us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1' | null)
		| null
		| null;
	record?: Out_DomainClaimRecord | null;
	blocked_reason?:
		| (
				| 'grace_period'
				| 'recent_owner_activity'
				| 'pending_scheduled_emails'
				| null
		  )
		| null
		| null;
	failure_reason?: string | null | null;
	created_at?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_DomainClaimRecord = {
	type?: 'TXT' | (string & {}) | null;
	name?: string | null;
	value?: string | null;
	ttl?: string | null;
} & { [key: string]: unknown };
type Out_DomainConnectLink = {
	purpose?: 'mail' | 'tracking' | (string & {}) | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_DomainConnectLinkResponse = {
	object?: string | null;
	supported?: boolean | null;
	dns_provider?: string | null;
	links?: Array<Out_DomainConnectLink> | null;
} & { [key: string]: unknown };
type Out_DomainRecord = {
	record?:
		| 'SPF'
		| 'DKIM'
		| 'Receiving'
		| 'Tracking'
		| 'TrackingCAA'
		| (string & {})
		| null;
	name?: string | null;
	type?: 'MX' | 'TXT' | 'CNAME' | 'CAA' | (string & {}) | null;
	ttl?: string | null;
	status?:
		| 'pending'
		| 'verified'
		| 'failed'
		| 'temporary_failure'
		| 'not_started'
		| (string & {})
		| null;
	value?: string | null;
	priority?: number | null;
} & { [key: string]: unknown };
type Out_DuplicateAutomationResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_DuplicateBroadcastResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_DuplicateTemplateResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_EmailMetricsDataRow = {
	period?: string | null;
	domain_id?: string | null;
	domain_name?: string | null;
	email_id?: string | null;
	broadcast_id?: string | null;
	broadcast_name?: string | null;
} & { [key: string]: number };
type Out_Event = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	schema?: { [key: string]: unknown } | null | null;
	created_at?: string | null;
	updated_at?: string | null | null;
} & { [key: string]: unknown };
type Out_EventSummary = {
	id?: string | null;
	name?: string | null;
	schema?: { [key: string]: unknown } | null | null;
	created_at?: string | null;
	updated_at?: string | null | null;
} & { [key: string]: unknown };
type Out_ForwardInboxThreadEmailResponseSuccess = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_GetBroadcastResponseSuccess = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	segment_id?: string | null | null;
	from?: string | null | null;
	subject?: string | null | null;
	reply_to?: Array<string> | null | null;
	preview_text?: string | null | null;
	status?: string | null;
	created_at?: string | null;
	scheduled_at?: string | null | null;
	sent_at?: string | null | null;
	text?: string | null | null;
	html?: string | null | null;
	topic_id?: string | null | null;
} & { [key: string]: unknown };
type Out_GetContactImportResponseSuccess = Out_ContactImport;
type Out_GetContactPropertyResponseSuccess = {
	object?: string | null;
	id?: string | null;
	key?: string | null;
	type?: string | null;
	fallback_value?: string | number | boolean | null | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_GetContactTopicsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null;
			description?: string | null | null;
			subscription?: 'opt_in' | 'opt_out' | (string & {}) | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_GetEmailsMetricsResponse = {
	object?: string | null;
	start_date?: string | null;
	end_date?: string | null;
	metrics?: Array<string> | null;
	dimensions?: Array<
		'period' | 'domain' | 'email' | 'broadcast' | (string & {})
	> | null;
	granularity?:
		| 'hourly'
		| 'daily'
		| 'weekly'
		| 'monthly'
		| (string & {})
		| null;
	totals?: { [key: string]: number } | null;
	data?: Array<Out_EmailMetricsDataRow> | null;
} & { [key: string]: unknown };
type Out_GetInboxAgentResponseSuccess = Out_InboxAgent;
type Out_GetInboxDraftResponseSuccess = Out_InboxDraft;
type Out_GetInboxResponseSuccess = Out_Inbox;
type Out_GetInboxThreadEmailResponseSuccess = Out_InboxThreadEmail;
type Out_GetInboxThreadResponseSuccess = Out_InboxThreadSummary;
type Out_GetReceivedEmailResponse = {
	object?: string | null;
	id?: string | null;
	to?: Array<string> | null;
	from?: string | null;
	subject?: string | null;
	message_id?: string | null;
	bcc?: Array<string> | null | null;
	cc?: Array<string> | null | null;
	reply_to?: Array<string> | null | null;
	received_for?: Array<string> | null;
	authentication?:
		| ({
				spf?:
					| 'pass'
					| 'fail'
					| 'gray'
					| 'processing_failed'
					| 'disabled'
					| 'unknown'
					| (string & {})
					| null;
				dkim?:
					| 'pass'
					| 'fail'
					| 'gray'
					| 'processing_failed'
					| 'disabled'
					| 'unknown'
					| (string & {})
					| null;
				dmarc?:
					| 'pass'
					| 'fail'
					| 'gray'
					| 'processing_failed'
					| 'disabled'
					| 'unknown'
					| (string & {})
					| null;
		  } & { [key: string]: unknown })
		| null
		| null;
	raw?:
		| ({
				download_url?: string | null;
				expires_at?: string | null;
		  } & { [key: string]: unknown })
		| null
		| null;
	html?: string | null | null;
	html_format?: 'data_uri' | 'cid' | (string & {}) | null;
	text?: string | null | null;
	headers?: { [key: string]: string } | null | null;
	created_at?: string | null;
	attachments?: Array<
		{
			id?: string | null;
			filename?: string | null | null;
			content_type?: string | null;
			content_id?: string | null | null;
			content_disposition?: ('inline' | 'attachment' | null) | null | null;
			size?: number | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_GetSegmentResponseSuccess = {
	id?: string | null;
	object?: string | null;
	name?: string | null;
	filter?: { [key: string]: unknown } | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_GetSuppressionResponseSuccess = {
	object?: string | null;
	id?: string | null;
	email?: string | null;
	origin?: 'bounce' | 'complaint' | 'manual' | (string & {}) | null;
	source_id?: string | null | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_GetTopicResponseSuccess = {
	id?: string | null;
	object?: string | null;
	name?: string | null;
	description?: string | null | null;
	default_subscription?: 'opt_in' | 'opt_out' | (string & {}) | null;
	visibility?: 'public' | 'private' | (string & {}) | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_GetUsageResponseSuccess = {
	object?: string | null;
	emails?:
		| ({
				daily?:
					| ({
							used?: number | null;
							limit?: number | null | null;
							sent?: number | null;
							received?: number | null;
							resets_at?: string | null;
					  } & { [key: string]: unknown })
					| null;
				monthly?:
					| ({
							used?: number | null;
							limit?: number | null;
							sent?: number | null;
							received?: number | null;
							resets_at?: string | null;
					  } & { [key: string]: unknown })
					| null;
		  } & { [key: string]: unknown })
		| null;
	contacts?:
		| ({
				used?: number | null;
				limit?: number | null;
		  } & { [key: string]: unknown })
		| null;
	segments?:
		| ({
				used?: number | null;
				limit?: number | null | null;
		  } & { [key: string]: unknown })
		| null;
	broadcasts?:
		| ({
				used?: number | null;
				limit?: null | null;
		  } & { [key: string]: unknown })
		| null;
	ai_credits?:
		| ({
				used?: number | null;
				limit?: number | null | null;
				next_increase_at?: string | null | null;
		  } & { [key: string]: unknown })
		| null;
	automation_runs?:
		| ({
				used?: number | null;
				limit?: number | null;
				resets_at?: string | null;
		  } & { [key: string]: unknown })
		| null;
	domains?:
		| ({
				used?: number | null;
				limit?: number | null | null;
		  } & { [key: string]: unknown })
		| null;
	rate_limit?:
		| ({
				limit?: number | null;
				duration?: string | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_GetWebhookEventResponse = {
	object?: string | null;
	id?: string | null;
	type?: string | null;
	created_at?: string | null;
	status?:
		| 'pending'
		| 'attempting'
		| 'success'
		| 'failed'
		| (string & {})
		| null;
	next_attempt_at?: string | null | null;
	payload?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_GetWebhookResponse = {
	object?: string | null;
	id?: string | null;
	endpoint?: string | null;
	events?: Array<string> | null | null;
	status?: 'enabled' | 'disabled' | (string & {}) | null;
	created_at?: string | null;
	signing_secret?: string | null;
} & { [key: string]: unknown };
type Out_Inbox = {
	object?: string | null;
	id?: string | null;
	name?: string | null;
	email_address?: string | null;
	domain_id?: string | null;
	receiving_address?: string | null | null;
	from_name?: string | null | null;
	unread?: number | null;
	drafts?: number | null;
	last_received?: string | null | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_InboxAgent = {
	object?: string | null;
	instructions?: string | null | null;
	tone?:
		| (
				| 'concise_professional'
				| 'concise_casual'
				| 'expanded_professional'
				| 'expanded_casual'
				| null
		  )
		| null
		| null;
	actions?: Array<
		| 'draft_reply'
		| 'forward_thread'
		| 'add_labels'
		| 'assign_thread'
		| 'mark_as_spam'
		| 'archive'
		| 'move_to_trash'
		| (string & {})
	> | null;
} & { [key: string]: unknown };
type Out_InboxDraft = {
	object?: string | null;
	id?: string | null;
	type?: 'standalone' | 'reply' | (string & {}) | null;
	to?: Array<string> | null | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
	subject?: string | null | null;
	html?: string | null | null;
	text?: string | null | null;
	thread_id?: string | null | null;
	reply_to_email_id?: string | null | null;
	email_id?: string | null | null;
	created_at?: string | null;
	updated_at?: string | null;
	attachments?: Array<Out_InboxDraftAttachment> | null;
} & { [key: string]: unknown };
type Out_InboxDraftAttachment = {
	id?: string | null;
	filename?: string | null;
	content_type?: string | null;
	size?: number | null;
} & { [key: string]: unknown };
type Out_InboxDraftListItem = {
	id?: string | null;
	type?: 'standalone' | 'reply' | (string & {}) | null;
	to?: Array<string> | null | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
	subject?: string | null | null;
	snippet?: string | null | null;
	thread_id?: string | null | null;
	reply_to_email_id?: string | null | null;
	updated_at?: string | null;
	attachments?: Array<Out_InboxDraftAttachment> | null;
} & { [key: string]: unknown };
type Out_InboxLabel = {
	id?: string | null;
	name?: string | null;
	color?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_InboxThread = {
	id?: string | null;
	subject?: string | null | null;
	from?: string | null | null;
	to?: Array<string> | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
	labels?: Array<Out_InboxThreadLabel> | null;
	email_count?: number | null;
	has_attachment?: boolean | null;
	has_draft?: boolean | null;
	read?: boolean | null;
	received_at?: string | null;
	folder?:
		| 'inbox'
		| 'archive'
		| 'spam'
		| 'sent'
		| 'trash'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_InboxThreadEmail = {
	id?: string | null;
	direction?: 'inbound' | 'outbound' | (string & {}) | null;
	from?: string | null;
	to?: Array<string> | null;
	cc?: Array<string> | null;
	bcc?: Array<string> | null;
	reply_to?: Array<string> | null;
	subject?: string | null | null;
	message_id?: string | null | null;
	html?: string | null | null;
	text?: string | null | null;
	attachments?: Array<Out_InboxThreadEmailAttachment> | null;
	read?: boolean | null;
	received_at?: string | null;
} & { [key: string]: unknown };
type Out_InboxThreadEmailAttachment = {
	id?: string | null;
	filename?: string | null | null;
	size?: number | null | null;
} & { [key: string]: unknown };
type Out_InboxThreadLabel = {
	id?: string | null;
	name?: string | null;
	color?: string | null;
} & { [key: string]: unknown };
type Out_InboxThreadLabelList = {
	object?: string | null;
	data?: Array<Out_InboxThreadLabel> | null;
} & { [key: string]: unknown };
type Out_InboxThreadSearchResult = Out_InboxThread &
	({
		matched_email_id?: string | null | null;
	} & { [key: string]: unknown });
type Out_InboxThreadSummary = {
	object?: string | null;
	id?: string | null;
	subject?: string | null | null;
	folder?:
		| 'inbox'
		| 'archive'
		| 'spam'
		| 'sent'
		| 'trash'
		| (string & {})
		| null;
	labels?: Array<Out_InboxThreadLabel> | null;
	read?: boolean | null;
} & { [key: string]: unknown };
type Out_ListApiKeysResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_ApiKey> | null;
} & { [key: string]: unknown };
type Out_ListAttachmentsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			filename?: string | null | null;
			content_type?: string | null;
			content_id?: string | null;
			content_disposition?: ('inline' | 'attachment' | null) | null | null;
			download_url?: string | null;
			expires_at?: string | null;
			size?: number | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListAutomationRunsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_AutomationRunListItem> | null;
} & { [key: string]: unknown };
type Out_ListAutomationsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_AutomationListItem> | null;
} & { [key: string]: unknown };
type Out_ListBroadcastClickedLinksResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			url?: string | null;
			clicks?: number | null;
			unique_clicks?: number | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListBroadcastRecipientsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			contact_id?: string | null | null;
			email?: string | null;
			count?: number | null;
			bounce_type?:
				| 'permanent'
				| 'transient'
				| 'undetermined'
				| (string & {})
				| null;
			clicked_links?: Array<
				{
					url?: string | null;
					clicks?: number | null;
				} & { [key: string]: unknown }
			> | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListBroadcastsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null;
			segment_id?: string | null | null;
			status?: string | null;
			created_at?: string | null;
			scheduled_at?: string | null | null;
			sent_at?: string | null | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListContactImportsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_ContactImport> | null;
} & { [key: string]: unknown };
type Out_ListContactPropertiesResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			key?: string | null;
			type?: string | null;
			fallback_value?: string | number | boolean | null | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListContactSegmentsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListContactsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			email?: string | null;
			first_name?: string | null | null;
			last_name?: string | null | null;
			created_at?: string | null;
			unsubscribed?: boolean | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListEventsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_EventSummary> | null;
} & { [key: string]: unknown };
type Out_ListInboxDraftsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_InboxDraftListItem> | null;
} & { [key: string]: unknown };
type Out_ListInboxLabelsResponseSuccess = {
	object?: string | null;
	data?: Array<Out_InboxLabel> | null;
} & { [key: string]: unknown };
type Out_ListInboxThreadEmailsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_InboxThreadEmail> | null;
} & { [key: string]: unknown };
type Out_ListInboxThreadsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_InboxThread> | null;
} & { [key: string]: unknown };
type Out_ListInboxesResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null | null;
			email_address?: string | null;
			from_name?: string | null | null;
			unread?: number | null;
			last_received?: string | null | null;
			created_at?: string | null;
			updated_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListLogsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_LogSummary> | null;
} & { [key: string]: unknown };
type Out_ListOAuthGrantsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_OAuthGrant> | null;
} & { [key: string]: unknown };
type Out_ListReceivedEmailsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			to?: Array<string> | null;
			from?: string | null;
			subject?: string | null;
			message_id?: string | null;
			bcc?: Array<string> | null | null;
			cc?: Array<string> | null | null;
			reply_to?: Array<string> | null | null;
			created_at?: string | null;
			attachments?: Array<
				{
					id?: string | null;
					filename?: string | null | null;
					content_type?: string | null;
					content_id?: string | null | null;
					content_disposition?: ('inline' | 'attachment' | null) | null | null;
					size?: number | null | null;
				} & { [key: string]: unknown }
			> | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListSegmentsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListSuppressionsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			email?: string | null;
			origin?: 'bounce' | 'complaint' | 'manual' | (string & {}) | null;
			source_id?: string | null | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListTemplatesResponseSuccess = {
	object?: string | null;
	data?: Array<Out_TemplateListItem> | null;
	has_more?: boolean | null;
} & { [key: string]: unknown };
type Out_ListTopicsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			name?: string | null;
			description?: string | null | null;
			default_subscription?: 'opt_in' | 'opt_out' | (string & {}) | null;
			visibility?: 'public' | 'private' | (string & {}) | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListWebhookEventAttemptsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			http_status_code?: number | null;
			response?: string | null;
			sent_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListWebhookEventsResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			type?: string | null;
			created_at?: string | null;
			status?:
				| 'pending'
				| 'attempting'
				| 'success'
				| 'failed'
				| (string & {})
				| null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_ListWebhooksResponse = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<
		{
			id?: string | null;
			endpoint?: string | null;
			events?: Array<string> | null | null;
			status?: 'enabled' | 'disabled' | (string & {}) | null;
			created_at?: string | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_Log = {
	object?: string | null;
	id?: string | null;
	created_at?: string | null;
	endpoint?: string | null;
	method?:
		| 'GET'
		| 'POST'
		| 'PUT'
		| 'DELETE'
		| 'PATCH'
		| 'OPTIONS'
		| (string & {})
		| null;
	response_status?: number | null;
	user_agent?: string | null | null;
	request_body?: { [key: string]: unknown } | null | null;
	response_body?: { [key: string]: unknown } | null | null;
} & { [key: string]: unknown };
type Out_LogSummary = {
	id?: string | null;
	created_at?: string | null;
	endpoint?: string | null;
	method?:
		| 'GET'
		| 'POST'
		| 'PUT'
		| 'DELETE'
		| 'PATCH'
		| 'OPTIONS'
		| (string & {})
		| null;
	response_status?: number | null;
	user_agent?: string | null | null;
} & { [key: string]: unknown };
type Out_OAuthGrant = {
	id?: string | null;
	client_id?: string | null;
	scopes?: Array<string> | null;
	created_at?: string | null;
	revoked_at?: string | null | null;
	revoked_reason?: string | null | null;
	client?:
		| ({
				name?: string | null;
				logo_uri?: string | null | null;
		  } & { [key: string]: unknown })
		| null;
} & { [key: string]: unknown };
type Out_PatchAutomationResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_PublishTemplateResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_RemoveBroadcastResponseSuccess = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveContactFromSegmentResponseSuccess = {
	object?: string | null;
	id?: string | null;
	audienceId?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveContactPropertyResponseSuccess = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveEventResponse = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveInboxDraftResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: true | null;
} & { [key: string]: unknown };
type Out_RemoveInboxLabelResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveInboxResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveInboxThreadLabelResponseSuccess = Out_InboxThreadLabelList;
type Out_RemoveInboxThreadResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveSegmentResponseSuccess = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveSuppressionResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveTemplateResponseSuccess = {
	object?: string | null;
	id?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_RemoveTopicResponseSuccess = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
} & { [key: string]: unknown };
type Out_ReplayWebhookEventResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_ReplyInboxThreadEmailResponseSuccess = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_RetrievedAttachment = {
	object?: string | null;
	id?: string | null;
	filename?: string | null | null;
	content_type?: string | null;
	content_id?: string | null;
	content_disposition?: ('inline' | 'attachment' | null) | null | null;
	download_url?: string | null;
	expires_at?: string | null;
	size?: number | null;
} & { [key: string]: unknown };
type Out_RevokeOAuthGrantResponse = {
	object?: string | null;
	id?: string | null;
	revoked_at?: string | null;
	revoked_reason?: string | null;
} & { [key: string]: unknown };
type Out_RotateWebhookSigningSecretResponse = {
	object?: string | null;
	id?: string | null;
	signing_secret?: string | null;
} & { [key: string]: unknown };
type Out_SearchInboxThreadsResponseSuccess = {
	object?: string | null;
	has_more?: boolean | null;
	data?: Array<Out_InboxThreadSearchResult> | null;
} & { [key: string]: unknown };
type Out_SendBroadcastResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_SendEventResponse = {
	object?: string | null;
	event?: string | null;
} & { [key: string]: unknown };
type Out_SendInboxDraftResponseSuccess = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_SetInboxThreadLabelsResponseSuccess = Out_InboxThreadLabelList;
type Out_ShareEmailResponse = {
	object?: string | null;
	id?: string | null;
	url?: string | null;
} & { [key: string]: unknown };
type Out_StopAutomationResponse = {
	object?: string | null;
	id?: string | null;
	status?: string | null;
} & { [key: string]: unknown };
type Out_Template = {
	object?: string | null;
	id?: string | null;
	current_version_id?: string | null;
	name?: string | null;
	alias?: string | null;
	from?: string | null | null;
	subject?: string | null | null;
	reply_to?: Array<string> | null | null;
	html?: string | null | null;
	text?: string | null | null;
	variables?: Array<Out_TemplateVariable> | null;
	created_at?: string | null;
	updated_at?: string | null | null;
	status?: 'draft' | 'published' | (string & {}) | null;
	published_at?: string | null | null;
	has_unpublished_versions?: boolean | null;
} & { [key: string]: unknown };
type Out_TemplateListItem = {
	id?: string | null;
	name?: string | null;
	status?: 'draft' | 'published' | (string & {}) | null;
	published_at?: string | null | null;
	created_at?: string | null;
	updated_at?: string | null | null;
	alias?: string | null;
} & { [key: string]: unknown };
type Out_TemplateVariable = {
	id?: string | null;
	key?: string | null;
	type?:
		| 'string'
		| 'number'
		| 'boolean'
		| 'object'
		| 'list'
		| (string & {})
		| null;
	fallback_value?: string | null | null;
	created_at?: string | null;
	updated_at?: string | null | null;
} & { [key: string]: unknown };
type Out_UpdateApiKeyResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateBroadcastResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateContactPropertyResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateContactTopicsResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateDomainResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateEmailResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateEventResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateInboxAgentResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateInboxDraftResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateInboxLabelResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateInboxResponseSuccess = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_UpdateInboxThreadResponseSuccess = Out_InboxThreadSummary;
type Out_UpdateSegmentResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateTemplateResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateTopicResponseSuccess = {
	id?: string | null;
	object?: string | null;
} & { [key: string]: unknown };
type Out_UpdateWebhookResponse = {
	object?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
export type ResendOperationInputs = {
	'apiKeys.create': {
		name: string;
		permission?: 'full_access' | 'sending_access';
		domain_id?: string;
	};
	'apiKeys.delete': {
		api_key_id: string;
	};
	'apiKeys.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'apiKeys.update': {
		api_key_id: string;
		name: string;
	};
	'automations.cancelRun': {
		automation_id: string;
		run_id: string;
	};
	'automations.create': {
		name: string;
		status?: 'enabled' | 'disabled';
		steps: Array<In_AutomationStep>;
		connections: Array<In_AutomationConnection>;
	};
	'automations.delete': {
		automation_id: string;
	};
	'automations.duplicate': {
		automation_id: string;
	};
	'automations.get': {
		automation_id: string;
	};
	'automations.getRun': {
		automation_id: string;
		run_id: string;
	};
	'automations.list': {
		status?: 'enabled' | 'disabled' | 'draining';
		limit?: number;
		after?: string;
		before?: string;
	};
	'automations.listRuns': {
		automation_id: string;
		status?: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'automations.stop': {
		automation_id: string;
	};
	'automations.update': {
		automation_id: string;
		name?: string;
		status?: 'enabled' | 'disabled';
		steps?: Array<In_AutomationStep>;
		connections?: Array<In_AutomationConnection>;
	};
	'broadcasts.cancel': {
		id: string;
	};
	'broadcasts.create': {
		name?: string;
		segment_id: string;
		from: string;
		subject: string;
		reply_to?: Array<string>;
		preview_text?: string;
		html?: string;
		text?: string;
		topic_id?: string;
		send?: boolean;
		scheduled_at?: string;
	};
	'broadcasts.delete': {
		id: string;
	};
	'broadcasts.duplicate': {
		id: string;
	};
	'broadcasts.get': {
		id: string;
	};
	'broadcasts.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'broadcasts.listClickedLinks': {
		id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'broadcasts.listRecipients': {
		id: string;
		type:
			| 'sent'
			| 'delivered'
			| 'opened'
			| 'clicked'
			| 'bounced'
			| 'complained'
			| 'unsubscribed'
			| 'suppressed';
		email?: string;
		bounce_type?: 'permanent' | 'transient' | 'undetermined';
		limit?: number;
		after?: string;
		before?: string;
	};
	'broadcasts.send': {
		id: string;
		scheduled_at?: string;
	};
	'broadcasts.update': {
		id: string;
		name?: string;
		segment_id?: string;
		from?: string;
		subject?: string;
		reply_to?: Array<string>;
		preview_text?: string;
		html?: string;
		text?: string;
		topic_id?: string;
	};
	'contactProperties.create': {
		key: string;
		type: 'string' | 'number' | 'boolean';
		fallback_value?: string | number | boolean | null;
	};
	'contactProperties.delete': {
		id: string;
	};
	'contactProperties.get': {
		id: string;
	};
	'contactProperties.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'contactProperties.update': {
		id: string;
		fallback_value?: string | number | boolean | null;
	};
	'contacts.addToSegment': {
		contact_id: string;
		segment_id: string;
	};
	'contacts.createImport': {
		file: FileInput;
		column_map?: string;
		on_conflict?: 'upsert' | 'skip';
		segments?: string;
		topics?: string;
	};
	'contacts.getImport': {
		id: string;
	};
	'contacts.listImports': {
		status?: 'queued' | 'in_progress' | 'completed' | 'failed';
		limit?: number;
		after?: string;
		before?: string;
	};
	'contacts.listSegments': {
		contact_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'contacts.listTopics': {
		contact_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'contacts.removeFromSegment': {
		contact_id: string;
		segment_id: string;
	};
	'contacts.updateTopics': {
		contact_id: string;
		topics?: Array<{
			id: string;
			subscription: 'opt_in' | 'opt_out';
		}>;
	};
	'domains.createClaim': {
		name: string;
		region?: 'us-east-1' | 'eu-west-1' | 'sa-east-1' | 'ap-northeast-1';
		custom_return_path?: string;
		open_tracking?: boolean;
		click_tracking?: boolean;
		tracking_subdomain?: string;
	};
	'domains.enableForge': {
		domain_id: string;
		custom_return_path?: string;
	};
	'domains.getClaim': {
		domain_id: string;
	};
	'domains.getConnectLink': {
		domain_id: string;
	};
	'domains.update': {
		domain_id: string;
		open_tracking?: boolean;
		click_tracking?: boolean;
		tls?: 'opportunistic' | 'enforced';
		capabilities?: In_DomainCapabilities;
		tracking_subdomain?: string;
	};
	'domains.verifyClaim': {
		domain_id: string;
	};
	'emails.getAttachment': {
		email_id: string;
		attachment_id: string;
	};
	'emails.listAttachments': {
		email_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'emails.metrics': {
		start_date?: string;
		end_date?: string;
		timezone?: string;
		granularity?: 'hourly' | 'daily' | 'weekly' | 'monthly';
		metrics?:
			| Array<
					| 'received'
					| 'delivered'
					| 'complained'
					| 'suppressed'
					| 'bounced'
					| 'bounced_transient'
					| 'bounced_permanent'
					| 'bounced_undetermined'
					| 'opened'
					| 'clicked'
					| 'unsubscribed'
					| 'delivery_delayed'
					| 'failed'
					| 'sent'
					| 'unique_opened'
					| 'unique_clicked'
					| 'delivery_rate'
					| 'open_rate'
					| 'click_rate'
					| 'bounce_rate'
					| 'complaint_rate'
					| 'unsubscribe_rate'
			  >
			| string;
		dimensions?: Array<'period' | 'domain' | 'email' | 'broadcast'> | string;
		domain_id?: Array<string> | string;
		email_id?: Array<string> | string;
		broadcast_id?: Array<string> | string;
	};
	'emails.share': {
		email_id: string;
		expires_in?: string;
	};
	'emails.update': {
		email_id: string;
		scheduled_at: string;
	};
	'events.create': {
		name: string;
		schema?: { [key: string]: unknown } | null;
	};
	'events.delete': {
		identifier: string;
	};
	'events.get': {
		identifier: string;
	};
	'events.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'events.send': {
		idempotency_key?: string;
		event: string;
		contact_id?: string;
		email?: string;
		payload?: { [key: string]: unknown };
	};
	'events.update': {
		identifier: string;
		schema: { [key: string]: unknown } | null;
	};
	'inboxes.addThreadLabels': {
		inbox_id: string;
		thread_id: string;
		labels: Array<string>;
	};
	'inboxes.create': {
		email_address: string;
		name?: string;
		from_name?: string;
		forwarding?: boolean;
	};
	'inboxes.createDraft': {
		idempotency_key?: string;
		inbox_id: string;
		to?: string | Array<string> | null;
		cc?: string | Array<string> | null;
		bcc?: string | Array<string> | null;
		subject?: string | null;
		html?: string | null;
		text?: string | null;
		attachments?: Array<In_InboxDraftAttachmentInput> | null;
		thread_id?: string;
		reply_to_email_id?: string;
	};
	'inboxes.createLabel': {
		inbox_id: string;
		name: string;
		color?: string;
	};
	'inboxes.delete': {
		inbox_id: string;
	};
	'inboxes.deleteDraft': {
		inbox_id: string;
		draft_id: string;
	};
	'inboxes.deleteLabel': {
		inbox_id: string;
		label_id: string;
	};
	'inboxes.forwardThreadEmail': {
		idempotency_key?: string;
		inbox_id: string;
		thread_id: string;
		email_id: string;
		to: string | Array<string>;
		cc?: string | Array<string> | null;
		bcc?: string | Array<string> | null;
		html?: string;
		text?: string;
		subject?: string;
		attachments?: Array<In_Attachment> | null;
		headers?: { [key: string]: string } | null;
	};
	'inboxes.get': {
		inbox_id: string;
	};
	'inboxes.getAgent': {
		inbox_id: string;
	};
	'inboxes.getDraft': {
		inbox_id: string;
		draft_id: string;
	};
	'inboxes.getThread': {
		inbox_id: string;
		thread_id: string;
	};
	'inboxes.getThreadEmail': {
		inbox_id: string;
		thread_id: string;
		email_id: string;
	};
	'inboxes.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'inboxes.listDrafts': {
		inbox_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'inboxes.listLabels': {
		inbox_id: string;
	};
	'inboxes.listThreadEmails': {
		inbox_id: string;
		thread_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'inboxes.listThreads': {
		inbox_id: string;
		folders?: Array<'inbox' | 'archive' | 'spam' | 'sent' | 'trash'> | string;
		labels?: Array<string> | string;
		read?: boolean;
		limit?: number;
		after?: string;
		before?: string;
	};
	'inboxes.removeThreadLabel': {
		inbox_id: string;
		thread_id: string;
		label_id: string;
	};
	'inboxes.replyToThreadEmail': {
		idempotency_key?: string;
		inbox_id: string;
		thread_id: string;
		email_id: string;
		cc?: string | Array<string> | null;
		bcc?: string | Array<string> | null;
		html?: string;
		text?: string;
		subject?: string;
		reply_all?: boolean;
		attachments?: Array<In_Attachment> | null;
		headers?: { [key: string]: string } | null;
	};
	'inboxes.searchThreads': {
		inbox_id: string;
		query?: string;
		from?: Array<string> | string;
		to?: Array<string> | string;
		cc?: Array<string> | string;
		bcc?: Array<string> | string;
		has_attachment?: boolean;
		start_date?: string;
		end_date?: string;
		folders?: Array<'inbox' | 'archive' | 'spam' | 'sent' | 'trash'> | string;
		labels?: Array<string> | string;
		read?: boolean;
		limit?: number;
		after?: string;
		before?: string;
	};
	'inboxes.sendDraft': {
		idempotency_key?: string;
		inbox_id: string;
		draft_id: string;
		headers?: { [key: string]: string } | null;
	};
	'inboxes.setThreadLabels': {
		inbox_id: string;
		thread_id: string;
		labels: Array<string>;
	};
	'inboxes.trashThread': {
		inbox_id: string;
		thread_id: string;
	};
	'inboxes.update': {
		inbox_id: string;
		name?: string;
		from_name?: string;
	};
	'inboxes.updateAgent': {
		inbox_id: string;
		instructions?: string | null;
		tone?:
			| (
					| 'concise_professional'
					| 'concise_casual'
					| 'expanded_professional'
					| 'expanded_casual'
					| null
			  )
			| null;
		actions?: Array<
			| 'draft_reply'
			| 'forward_thread'
			| 'add_labels'
			| 'assign_thread'
			| 'mark_as_spam'
			| 'archive'
			| 'move_to_trash'
		>;
	};
	'inboxes.updateDraft': {
		inbox_id: string;
		draft_id: string;
		to?: string | Array<string> | null;
		cc?: string | Array<string> | null;
		bcc?: string | Array<string> | null;
		subject?: string | null;
		html?: string | null;
		text?: string | null;
		attachments?: Array<In_InboxDraftAttachmentInput> | null;
	};
	'inboxes.updateLabel': {
		inbox_id: string;
		label_id: string;
		name?: string;
		color?: string;
	};
	'inboxes.updateThread': {
		inbox_id: string;
		thread_id: string;
		read?: boolean;
		folder?: 'inbox' | 'archive' | 'spam' | 'trash';
	};
	'logs.get': {
		log_id: string;
	};
	'logs.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'oauthGrants.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'oauthGrants.revoke': {
		oauth_grant_id: string;
	};
	'receivedEmails.get': {
		email_id: string;
		html_format?: 'data_uri' | 'cid';
	};
	'receivedEmails.getAttachment': {
		email_id: string;
		attachment_id: string;
	};
	'receivedEmails.list': {
		limit?: number;
		after?: string;
		before?: string;
		to?: Array<string> | string;
		start_date?: string;
		end_date?: string;
	};
	'receivedEmails.listAttachments': {
		email_id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'segments.create': {
		name: string;
		filter?: { [key: string]: unknown };
	};
	'segments.delete': {
		id: string;
	};
	'segments.get': {
		id: string;
	};
	'segments.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'segments.listContacts': {
		id: string;
		limit?: number;
		after?: string;
		before?: string;
	};
	'segments.update': {
		id: string;
		name: string;
	};
	'suppressions.add': {
		email: string;
	};
	'suppressions.batchAdd': {
		emails: Array<string>;
	};
	'suppressions.batchRemove': {
		emails?: Array<string>;
		ids?: Array<string>;
	};
	'suppressions.get': {
		suppression: string;
	};
	'suppressions.list': {
		origin?: 'bounce' | 'complaint' | 'manual';
		limit?: number;
		after?: string;
		before?: string;
	};
	'suppressions.remove': {
		suppression: string;
	};
	'templates.create': {
		name: string;
		alias?: string;
		from?: string;
		subject?: string;
		reply_to?: Array<string>;
		html: string;
		text?: string;
		variables?: Array<In_TemplateVariableInput>;
	};
	'templates.delete': {
		id: string;
	};
	'templates.duplicate': {
		id: string;
	};
	'templates.get': {
		id: string;
	};
	'templates.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'templates.publish': {
		id: string;
	};
	'templates.update': {
		id: string;
		name?: string;
		alias?: string;
		from?: string;
		subject?: string;
		reply_to?: Array<string>;
		html?: string;
		text?: string;
		variables?: Array<In_TemplateVariableInput>;
	};
	'topics.create': {
		name: string;
		default_subscription: 'opt_in' | 'opt_out';
		description?: string;
		visibility?: 'public' | 'private';
	};
	'topics.delete': {
		id: string;
	};
	'topics.get': {
		id: string;
	};
	'topics.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'topics.update': {
		id: string;
		name?: string;
		description?: string;
		visibility?: 'public' | 'private';
	};
	'usage.get': { [key: string]: unknown };
	'webhooks.create': {
		endpoint: string;
		events: Array<string>;
	};
	'webhooks.delete': {
		webhook_id: string;
	};
	'webhooks.get': {
		webhook_id: string;
	};
	'webhooks.getEvent': {
		webhook_id: string;
		event_id: string;
	};
	'webhooks.list': {
		limit?: number;
		after?: string;
		before?: string;
	};
	'webhooks.listEventAttempts': {
		webhook_id: string;
		event_id: string;
		limit?: number;
		after?: string;
	};
	'webhooks.listEvents': {
		webhook_id: string;
		limit?: number;
		after?: string;
	};
	'webhooks.replayEvent': {
		webhook_id: string;
		event_id: string;
	};
	'webhooks.rotateSigningSecret': {
		webhook_id: string;
	};
	'webhooks.update': {
		webhook_id: string;
		endpoint?: string;
		events?: Array<string>;
		status?: 'enabled' | 'disabled';
	};
};
export type ResendOperationOutputs = {
	'apiKeys.create': Out_CreateApiKeyResponse;
	'apiKeys.delete': Out_DeleteApiKeyResponse;
	'apiKeys.list': Out_ListApiKeysResponse;
	'apiKeys.update': Out_UpdateApiKeyResponse;
	'automations.cancelRun': Out_CancelAutomationRunResponse;
	'automations.create': Out_CreateAutomationResponse;
	'automations.delete': Out_DeleteAutomationResponse;
	'automations.duplicate': Out_DuplicateAutomationResponse;
	'automations.get': Out_Automation;
	'automations.getRun': Out_AutomationRun;
	'automations.list': Out_ListAutomationsResponse;
	'automations.listRuns': Out_ListAutomationRunsResponse;
	'automations.stop': Out_StopAutomationResponse;
	'automations.update': Out_PatchAutomationResponse;
	'broadcasts.cancel': Out_CancelBroadcastResponseSuccess;
	'broadcasts.create': Out_CreateBroadcastResponseSuccess;
	'broadcasts.delete': Out_RemoveBroadcastResponseSuccess;
	'broadcasts.duplicate': Out_DuplicateBroadcastResponseSuccess;
	'broadcasts.get': Out_GetBroadcastResponseSuccess;
	'broadcasts.list': Out_ListBroadcastsResponseSuccess;
	'broadcasts.listClickedLinks': Out_ListBroadcastClickedLinksResponseSuccess;
	'broadcasts.listRecipients': Out_ListBroadcastRecipientsResponseSuccess;
	'broadcasts.send': Out_SendBroadcastResponseSuccess;
	'broadcasts.update': Out_UpdateBroadcastResponseSuccess;
	'contactProperties.create': Out_CreateContactPropertyResponseSuccess;
	'contactProperties.delete': Out_RemoveContactPropertyResponseSuccess;
	'contactProperties.get': Out_GetContactPropertyResponseSuccess;
	'contactProperties.list': Out_ListContactPropertiesResponseSuccess;
	'contactProperties.update': Out_UpdateContactPropertyResponseSuccess;
	'contacts.addToSegment': Out_AddContactToSegmentResponseSuccess;
	'contacts.createImport': Out_CreateContactImportResponseSuccess;
	'contacts.getImport': Out_GetContactImportResponseSuccess;
	'contacts.listImports': Out_ListContactImportsResponseSuccess;
	'contacts.listSegments': Out_ListContactSegmentsResponseSuccess;
	'contacts.listTopics': Out_GetContactTopicsResponseSuccess;
	'contacts.removeFromSegment': Out_RemoveContactFromSegmentResponseSuccess;
	'contacts.updateTopics': Out_UpdateContactTopicsResponseSuccess;
	'domains.createClaim': Out_DomainClaim;
	'domains.enableForge': Out_Domain;
	'domains.getClaim': Out_DomainClaim;
	'domains.getConnectLink': Out_DomainConnectLinkResponse;
	'domains.update': Out_UpdateDomainResponseSuccess;
	'domains.verifyClaim': Out_DomainClaim;
	'emails.getAttachment': Out_RetrievedAttachment;
	'emails.listAttachments': Out_ListAttachmentsResponse;
	'emails.metrics': Out_GetEmailsMetricsResponse;
	'emails.share': Out_ShareEmailResponse;
	'emails.update': Out_UpdateEmailResponse;
	'events.create': Out_CreateEventResponse;
	'events.delete': Out_RemoveEventResponse;
	'events.get': Out_Event;
	'events.list': Out_ListEventsResponse;
	'events.send': Out_SendEventResponse;
	'events.update': Out_UpdateEventResponse;
	'inboxes.addThreadLabels': Out_AddInboxThreadLabelsResponseSuccess;
	'inboxes.create': Out_CreateInboxResponseSuccess;
	'inboxes.createDraft': Out_CreateInboxDraftResponseSuccess;
	'inboxes.createLabel': Out_CreateInboxLabelResponseSuccess;
	'inboxes.delete': Out_RemoveInboxResponseSuccess;
	'inboxes.deleteDraft': Out_RemoveInboxDraftResponseSuccess;
	'inboxes.deleteLabel': Out_RemoveInboxLabelResponseSuccess;
	'inboxes.forwardThreadEmail': Out_ForwardInboxThreadEmailResponseSuccess;
	'inboxes.get': Out_GetInboxResponseSuccess;
	'inboxes.getAgent': Out_GetInboxAgentResponseSuccess;
	'inboxes.getDraft': Out_GetInboxDraftResponseSuccess;
	'inboxes.getThread': Out_GetInboxThreadResponseSuccess;
	'inboxes.getThreadEmail': Out_GetInboxThreadEmailResponseSuccess;
	'inboxes.list': Out_ListInboxesResponseSuccess;
	'inboxes.listDrafts': Out_ListInboxDraftsResponseSuccess;
	'inboxes.listLabels': Out_ListInboxLabelsResponseSuccess;
	'inboxes.listThreadEmails': Out_ListInboxThreadEmailsResponseSuccess;
	'inboxes.listThreads': Out_ListInboxThreadsResponseSuccess;
	'inboxes.removeThreadLabel': Out_RemoveInboxThreadLabelResponseSuccess;
	'inboxes.replyToThreadEmail': Out_ReplyInboxThreadEmailResponseSuccess;
	'inboxes.searchThreads': Out_SearchInboxThreadsResponseSuccess;
	'inboxes.sendDraft': Out_SendInboxDraftResponseSuccess;
	'inboxes.setThreadLabels': Out_SetInboxThreadLabelsResponseSuccess;
	'inboxes.trashThread': Out_RemoveInboxThreadResponseSuccess;
	'inboxes.update': Out_UpdateInboxResponseSuccess;
	'inboxes.updateAgent': Out_UpdateInboxAgentResponseSuccess;
	'inboxes.updateDraft': Out_UpdateInboxDraftResponseSuccess;
	'inboxes.updateLabel': Out_UpdateInboxLabelResponseSuccess;
	'inboxes.updateThread': Out_UpdateInboxThreadResponseSuccess;
	'logs.get': Out_Log;
	'logs.list': Out_ListLogsResponse;
	'oauthGrants.list': Out_ListOAuthGrantsResponse;
	'oauthGrants.revoke': Out_RevokeOAuthGrantResponse;
	'receivedEmails.get': Out_GetReceivedEmailResponse;
	'receivedEmails.getAttachment': Out_RetrievedAttachment;
	'receivedEmails.list': Out_ListReceivedEmailsResponse;
	'receivedEmails.listAttachments': Out_ListAttachmentsResponse;
	'segments.create': Out_CreateSegmentResponseSuccess;
	'segments.delete': Out_RemoveSegmentResponseSuccess;
	'segments.get': Out_GetSegmentResponseSuccess;
	'segments.list': Out_ListSegmentsResponseSuccess;
	'segments.listContacts': Out_ListContactsResponseSuccess;
	'segments.update': Out_UpdateSegmentResponseSuccess;
	'suppressions.add': Out_CreateSuppressionResponseSuccess;
	'suppressions.batchAdd': Out_BatchAddSuppressionsResponseSuccess;
	'suppressions.batchRemove': Out_BatchRemoveSuppressionsResponseSuccess;
	'suppressions.get': Out_GetSuppressionResponseSuccess;
	'suppressions.list': Out_ListSuppressionsResponseSuccess;
	'suppressions.remove': Out_RemoveSuppressionResponseSuccess;
	'templates.create': Out_CreateTemplateResponseSuccess;
	'templates.delete': Out_RemoveTemplateResponseSuccess;
	'templates.duplicate': Out_DuplicateTemplateResponseSuccess;
	'templates.get': Out_Template;
	'templates.list': Out_ListTemplatesResponseSuccess;
	'templates.publish': Out_PublishTemplateResponseSuccess;
	'templates.update': Out_UpdateTemplateResponseSuccess;
	'topics.create': Out_CreateTopicResponseSuccess;
	'topics.delete': Out_RemoveTopicResponseSuccess;
	'topics.get': Out_GetTopicResponseSuccess;
	'topics.list': Out_ListTopicsResponseSuccess;
	'topics.update': Out_UpdateTopicResponseSuccess;
	'usage.get': Out_GetUsageResponseSuccess;
	'webhooks.create': Out_CreateWebhookResponse;
	'webhooks.delete': Out_DeleteWebhookResponse;
	'webhooks.get': Out_GetWebhookResponse;
	'webhooks.getEvent': Out_GetWebhookEventResponse;
	'webhooks.list': Out_ListWebhooksResponse;
	'webhooks.listEventAttempts': Out_ListWebhookEventAttemptsResponse;
	'webhooks.listEvents': Out_ListWebhookEventsResponse;
	'webhooks.replayEvent': Out_ReplayWebhookEventResponse;
	'webhooks.rotateSigningSecret': Out_RotateWebhookSigningSecretResponse;
	'webhooks.update': Out_UpdateWebhookResponse;
};
export type ResendOperationId = keyof ResendOperationInputs;
