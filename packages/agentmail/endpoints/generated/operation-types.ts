// Generated from AgentMail's OpenAPI 1.0.0 (docs.agentmail.to/openapi.json). Run the AgentMail generator (corsair-brain kits/plugin-gen/agentmail) to update.
// `unknown` marks values AgentMail's spec leaves open (free-form maps and fields with no declared type): the spec gives no narrower type, so none is invented here.
type In_After = string;
type In_Ascending = boolean;
type In_Before = string;
type In_IncludeBlocked = boolean;
type In_IncludeSpam = boolean;
type In_IncludeTrash = boolean;
type In_IncludeUnauthenticated = boolean;
type In_Labels = Array<string>;
type In_Limit = number;
type In_PageToken = string;
type In_Query = string;
type In_accounts_AccountId = string;
type In_accounts_UpdateAccountStatus = 'enabled' | 'disabled';
type In_agentArmor_AgentArmorFeedbackValue =
	| 'correct_review'
	| 'incorrect_review'
	| 'missed_threat'
	| 'legitimate_agent_instruction'
	| 'spam_or_phishing';
type In_apiKeys_AcceptDisclosure = boolean;
type In_apiKeys_ApiKeyClientId = string;
type In_apiKeys_ApiKeyId = string;
type In_apiKeys_ApiKeyPermissions = {
	inbox_read?: boolean;
	inbox_create?: boolean;
	inbox_update?: boolean;
	inbox_delete?: boolean;
	message_read?: boolean;
	message_reply?: boolean;
	message_send?: boolean;
	message_update?: boolean;
	message_delete?: boolean;
	agent_armor_release?: boolean;
	label_spam_read?: boolean;
	label_blocked_read?: boolean;
	label_unauthenticated_read?: boolean;
	label_trash_read?: boolean;
	draft_read?: boolean;
	draft_create?: boolean;
	draft_update?: boolean;
	draft_delete?: boolean;
	draft_send?: boolean;
	webhook_read?: boolean;
	webhook_create?: boolean;
	webhook_update?: boolean;
	webhook_delete?: boolean;
	domain_read?: boolean;
	domain_create?: boolean;
	domain_update?: boolean;
	domain_delete?: boolean;
	list_entry_read?: boolean;
	list_entry_create?: boolean;
	list_entry_delete?: boolean;
	metrics_read?: boolean;
	audit_log_read?: boolean;
	api_key_read?: boolean;
	api_key_create?: boolean;
	api_key_update?: boolean;
	api_key_delete?: boolean;
	app_connect?: boolean;
	app_share_owner?: boolean;
	account_update?: boolean;
	pod_read?: boolean;
	pod_create?: boolean;
	pod_update?: boolean;
	pod_delete?: boolean;
	calendar_read?: boolean;
	calendar_update?: boolean;
	calendar_event_read?: boolean;
	calendar_event_create?: boolean;
	calendar_event_update?: boolean;
	calendar_event_delete?: boolean;
	file_read?: boolean;
	file_create?: boolean;
	file_update?: boolean;
	file_delete?: boolean;
	credential_read?: boolean;
	credential_create?: boolean;
	credential_update?: boolean;
	credential_delete?: boolean;
	credential_retrieve?: boolean;
	credential_use?: boolean;
	browser_read?: boolean;
	browser_create?: boolean;
	browser_update?: boolean;
};
type In_apiKeys_ApiKeyType = 'bearer' | 'public_key';
type In_apiKeys_AuthToken = string;
type In_apiKeys_ExpiresAt = string;
type In_apiKeys_Name = string;
type In_apiKeys_PublicJwk = {
	kty: 'EC';
	crv: 'P-256';
	x: In_apiKeys_PublicJwkCoordinate;
	y: In_apiKeys_PublicJwkCoordinate;
};
type In_apiKeys_PublicJwkCoordinate = string;
type In_apiKeys_PublicKeyClientId = string;
type In_apps_AppCategory =
	| 'ai'
	| 'search'
	| 'scraping'
	| 'browser'
	| 'data'
	| 'developer-tools'
	| 'communication'
	| 'productivity'
	| 'payments'
	| 'finance'
	| 'commerce'
	| 'marketing'
	| 'analytics'
	| 'security'
	| 'infrastructure'
	| 'other';
type In_apps_ConnectInboxId = In_inboxes_InboxId;
type In_attachments_AttachmentContentDisposition = 'inline' | 'attachment';
type In_attachments_AttachmentContentId = string;
type In_attachments_AttachmentContentType = string;
type In_attachments_AttachmentFilename = string;
type In_attachments_AttachmentId = string;
type In_attachments_SendAttachment = {
	filename?: In_attachments_AttachmentFilename;
	content_type?: In_attachments_AttachmentContentType;
	content_disposition?: In_attachments_AttachmentContentDisposition;
	content_id?: In_attachments_AttachmentContentId;
	content?: string;
	url?: string;
};
type In_browsers_BrowserDurationMinutes = number;
type In_browsers_BrowserId = string;
type In_browsers_BrowserStatus = 'starting' | 'active' | 'stopped' | 'expired';
type In_browsers_UpdateBrowserStatus = 'stopped';
type In_calendar_Attendee = {
	email: string;
	name?: string;
	status?: In_calendar_AttendeeStatus;
	role?: In_calendar_AttendeeRole;
	comment?: string;
	responded_at?: string;
};
type In_calendar_AttendeeRole = 'required' | 'optional';
type In_calendar_AttendeeStatus =
	| 'needs_action'
	| 'accepted'
	| 'declined'
	| 'tentative';
type In_calendar_CalendarConsistency = 'eventual' | 'primary';
type In_calendar_CalendarEventId = string;
type In_calendar_CalendarEventStatus = 'confirmed' | 'tentative' | 'cancelled';
type In_calendar_CalendarLimit = number;
type In_calendar_DurationMode = 'nominal' | 'exact';
type In_calendar_IanaTimezone = string;
type In_calendar_IncludeOverlapping = boolean;
type In_calendar_InstanceMutationMode = 'single' | 'future';
type In_calendar_RecurrenceDate =
	| In_calendar_WallTime
	| In_calendar_RecurrencePeriod;
type In_calendar_RecurrenceInput = {
	rule: string;
	exdates?: Array<In_calendar_WallTime>;
	rdates?: Array<In_calendar_RecurrenceDate>;
};
type In_calendar_RecurrencePeriod = {
	start: In_calendar_WallTime;
	end?: In_calendar_WallTime;
	duration?: string;
};
type In_calendar_RespondStatus = 'accepted' | 'declined' | 'tentative';
type In_calendar_WallTime = string;
type In_calendar_WindowAfter = string;
type In_calendar_WindowBefore = string;
type In_credentials_ApiKeyAuth =
	| {
			in: 'header';
			name: string;
			prefix?: string;
	  }
	| {
			in: 'query';
			name: string;
	  };
type In_credentials_CredentialExpiresAt = string;
type In_credentials_CredentialId = string;
type In_credentials_CredentialKey = string;
type In_credentials_CredentialName = string;
type In_credentials_CredentialOrigin = string;
type In_credentials_OAuthGrantType =
	| 'authorization_code'
	| 'client_credentials';
type In_credentials_PasswordUser = {
	name: string;
	display_name?: string;
};
type In_credentials_ProxyMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type In_credentials_PublicKeyCredentialCreationOptions = {
	rp: In_credentials_PublicKeyCredentialRpEntity;
	user: In_credentials_PublicKeyCredentialUserEntity;
	challenge: string;
	pubKeyCredParams?: Array<In_credentials_PublicKeyCredentialParameters>;
	excludeCredentials?: Array<In_credentials_PublicKeyCredentialDescriptor>;
	extensions?: { [key: string]: unknown };
};
type In_credentials_PublicKeyCredentialDescriptor = {
	id: string;
	type?: string;
	transports?: Array<string>;
};
type In_credentials_PublicKeyCredentialParameters = {
	type: string;
	alg: number;
};
type In_credentials_PublicKeyCredentialRequestOptions = {
	challenge: string;
	rpId?: string;
	allowCredentials?: Array<In_credentials_PublicKeyCredentialDescriptor>;
};
type In_credentials_PublicKeyCredentialRpEntity = {
	id?: string;
	name?: string;
};
type In_credentials_PublicKeyCredentialUserEntity = {
	id: string;
	name?: string;
	displayName?: string;
};
type In_credentials_SigningAlgorithm = 'ECDSA_SHA_256' | 'ED25519';
type In_credentials_TotpAlgorithm = 'SHA1' | 'SHA256' | 'SHA512';
type In_credentials_TotpSettings = {
	algorithm?: In_credentials_TotpAlgorithm;
	digits?: number;
	period?: number;
	issuer?: string;
};
type In_credentials_TotpUser = {
	name?: string;
	display_name?: string;
};
type In_credentials_UpdateCredentialRp = {
	name?: string | null;
};
type In_credentials_UpdateCredentialTotp = {
	issuer?: string | null;
};
type In_credentials_UpdateCredentialUser = {
	name?: string | null;
	display_name?: string | null;
};
type In_domains_ClientId = string;
type In_domains_DomainId = string;
type In_domains_DomainName = string;
type In_domains_FeedbackEnabled = boolean;
type In_domains_InboundEnabled = boolean;
type In_domains_IncludeOrganization = boolean;
type In_domains_SubdomainsEnabled = boolean;
type In_domains_TrackingEnabled = boolean;
type In_drafts_DraftBcc = Array<string>;
type In_drafts_DraftCc = Array<string>;
type In_drafts_DraftClientId = string;
type In_drafts_DraftForwardOf = string;
type In_drafts_DraftHtml = string;
type In_drafts_DraftId = string;
type In_drafts_DraftInReplyTo = string;
type In_drafts_DraftLabels = Array<string>;
type In_drafts_DraftReplyAll = boolean;
type In_drafts_DraftReplyTo = Array<string>;
type In_drafts_DraftSendAt = string;
type In_drafts_DraftSubject = string;
type In_drafts_DraftText = string;
type In_drafts_DraftTo = Array<string>;
type In_events_EventType =
	| 'message.received'
	| 'message.received.spam'
	| 'message.received.blocked'
	| 'message.received.unauthenticated'
	| 'message.security.completed'
	| 'message.security.review'
	| 'message.security.override'
	| 'message.sent'
	| 'message.delivered'
	| 'message.bounced'
	| 'message.complained'
	| 'message.rejected'
	| 'message.opened'
	| 'domain.verified'
	| 'audit_log.created'
	| 'calendar.event.created'
	| 'calendar.event.updated'
	| 'calendar.event.deleted'
	| 'calendar.event.responded'
	| 'calendar.event.starting'
	| 'calendar.event.ending';
type In_events_EventTypes = Array<In_events_EventType>;
type In_events_InboxIds = Array<string>;
type In_events_PodIds = Array<string>;
type In_files_FileContentType = string;
type In_files_FileExpiresAt = string;
type In_files_FileId = string;
type In_files_FilePath = string;
type In_files_FileSha256 = string;
type In_files_FileSize = number;
type In_forwarding_ForwardingDestination = string;
type In_inboxes_ClientId = string;
type In_inboxes_DeactivateAt = string;
type In_inboxes_DisplayName = string;
type In_inboxes_Email = string;
type In_inboxes_InboxId = string;
type In_inboxes_InboxSignature = {
	text: string;
	html?: string;
};
type In_inboxes_InboxStatus = 'active' | 'inactive' | 'deactivated';
type In_inboxes_Metadata = { [key: string]: In_inboxes_MetadataValue };
type In_inboxes_MetadataValue = string | number | boolean;
type In_inboxes_UpdateMetadata = {
	[key: string]: In_inboxes_MetadataValue | null;
};
type In_lists_Direction = 'send' | 'receive' | 'reply';
type In_lists_ListType = 'allow' | 'block';
type In_messages_Addresses = string | Array<string>;
type In_messages_BatchGetMessagesMessageIds = Array<In_messages_MessageId>;
type In_messages_BatchUpdateMessagesMessageIds = Array<In_messages_MessageId>;
type In_messages_MessageHtml = string;
type In_messages_MessageId = string;
type In_messages_MessageLabels = Array<string>;
type In_messages_MessageSubject = string;
type In_messages_MessageText = string;
type In_messages_ReplyAll = boolean;
type In_messages_SendMessageAttachments = Array<In_attachments_SendAttachment>;
type In_messages_SendMessageBcc = In_messages_Addresses;
type In_messages_SendMessageCc = In_messages_Addresses;
type In_messages_SendMessageHeaders = { [key: string]: string };
type In_messages_SendMessageReplyTo = In_messages_Addresses;
type In_messages_SendMessageTo = In_messages_Addresses;
type In_messages_TrackOpens = boolean;
type In_messages_UpdateMessageLabels = string | Array<string>;
type In_metrics_Descending = boolean;
type In_metrics_End = string;
type In_metrics_MetricEventType =
	| 'message.received'
	| 'message.received.spam'
	| 'message.received.blocked'
	| 'message.received.unauthenticated'
	| 'message.sent'
	| 'message.delivered'
	| 'message.bounced'
	| 'message.complained'
	| 'message.rejected'
	| 'domain.verified';
type In_metrics_MetricEventTypes = Array<In_metrics_MetricEventType>;
type In_metrics_MetricLimit = number;
type In_metrics_Period = number;
type In_metrics_RatePeriod = number;
type In_metrics_RateType = 'bounce' | 'complaint';
type In_metrics_RateTypes = Array<In_metrics_RateType>;
type In_metrics_Start = string;
type In_metrics_UsageType =
	| 'storage_bytes'
	| 'message_count'
	| 'thread_count'
	| 'inbox_count'
	| 'pod_count'
	| 'domain_count';
type In_metrics_UsageTypes = Array<In_metrics_UsageType>;
type In_metrics_Window = number;
type In_pods_ClientId = string;
type In_pods_Name = string;
type In_pods_PodId = string;
type In_smartLabels_SmartLabelInput = {
	name: In_smartLabels_SmartLabelName;
	description: string;
	threshold?: number;
};
type In_smartLabels_SmartLabelName = string;
type In_threads_ThreadId = string;
type In_webhooks_ClientId = string;
type In_webhooks_CreateWebhookEventTypes = In_events_EventTypes;
type In_webhooks_UpdateWebhookEventTypes = In_events_EventTypes;
type In_webhooks_Url = string;
type In_webhooks_WebhookDescription = string;
type In_webhooks_WebhookHeaders = { [key: string]: string };
type In_webhooks_WebhookId = string;
type In_webhooks_polling_PollingClientId = In_webhooks_ClientId;
type Out_Count = number;
type Out_ErrorMessage = string;
type Out_ErrorName = string;
type Out_Limit = number;
type Out_OrganizationId = string;
type Out_PageToken = string;
type Out_accounts_Account = {
	account_id: Out_accounts_AccountId;
	app_id: Out_apps_AppId;
	app_name?: string;
	inbox_id: Out_inboxes_InboxId;
	pod_id: Out_pods_PodId;
	organization_id: Out_OrganizationId;
	first_signed_in_at: string;
	last_signed_in_at: string;
	sign_in_count: number;
	status?: Out_accounts_AccountStatus;
	disabled_at?: string;
} & { [key: string]: unknown };
type Out_accounts_AccountId = string;
type Out_accounts_AccountStatus = 'disabled' | (string & {});
type Out_accounts_ListAccountsResponse = {
	count: Out_Count;
	limit: Out_Limit;
	next_page_token?: Out_PageToken;
	accounts: Array<Out_accounts_Account>;
} & { [key: string]: unknown };
type Out_addresses_AddressAvailability = {
	available: boolean;
	suggestions: Array<string>;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorFeedback = {
	feedback_id: string;
	feedback: Out_agentArmor_AgentArmorFeedbackValue;
	notes?: string;
	actor: Out_agentArmor_AgentArmorFeedbackActor;
	original_verdict: Out_agentArmor_AgentArmorVerdict;
	model: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorFeedbackActor =
	| ({
			kind: 'api_key' | (string & {});
			api_key_id: string;
	  } & { [key: string]: unknown })
	| ({
			kind: 'console' | (string & {});
	  } & { [key: string]: unknown });
type Out_agentArmor_AgentArmorFeedbackValue =
	| 'correct_review'
	| 'incorrect_review'
	| 'missed_threat'
	| 'legitimate_agent_instruction'
	| 'spam_or_phishing'
	| (string & {});
type Out_agentArmor_AgentArmorManualOverride = {
	override_id: string;
	actor: Out_agentArmor_AgentArmorReleaseActor;
	reason: string;
	original_verdict: 'review' | (string & {});
	released_at: string;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorReleaseActor =
	| ({
			kind: 'api_key' | (string & {});
			api_key_id: string;
	  } & { [key: string]: unknown })
	| ({
			kind: 'console' | (string & {});
	  } & { [key: string]: unknown });
type Out_agentArmor_AgentArmorResult =
	| ({
			status: 'pending' | (string & {});
			started_at: string;
			deadline_at: string;
	  } & { [key: string]: unknown })
	| ({
			status: 'complete' | (string & {});
			verdict: Out_agentArmor_AgentArmorVerdict;
			reason: string;
			model: string;
			completed_at: string;
			manual_override?: Out_agentArmor_AgentArmorManualOverride;
	  } & { [key: string]: unknown })
	| ({
			status: 'unavailable' | (string & {});
			unavailable_reason: Out_agentArmor_AgentArmorUnavailableReason;
	  } & { [key: string]: unknown });
type Out_agentArmor_AgentArmorUnavailableReason =
	| 'unsupported_dsn'
	| 'payload_too_large'
	| 'no_scannable_content'
	| 'enqueue_failed'
	| 'scorer_failed'
	| 'contract_error'
	| 'deadline_exceeded'
	| (string & {});
type Out_agentArmor_AgentArmorVerdict = 'clear' | 'review' | (string & {});
type Out_agentArmor_ReleaseAgentArmorMessageResponse = {
	manual_override: Out_agentArmor_AgentArmorManualOverride;
} & { [key: string]: unknown };
type Out_agent_AgentAttachHumanResponse = {
	human_email: string;
	instructions: string;
} & { [key: string]: unknown };
type Out_agent_AgentSignupResponse = {
	organization_id: string;
	inbox_id: string;
	api_key: string;
} & { [key: string]: unknown };
type Out_agent_AgentVerifyResponse = {
	verified: boolean;
} & { [key: string]: unknown };
type Out_apiKeys_ApiKey =
	| Out_apiKeys_BearerApiKey
	| Out_apiKeys_PublicKeyCredential;
type Out_apiKeys_ApiKeyClientId = string;
type Out_apiKeys_ApiKeyCreator = {
	api_key_id?: Out_apiKeys_ApiKeyId;
	browser_id?: string;
	oauth_client_id?: string;
} & { [key: string]: unknown };
type Out_apiKeys_ApiKeyId = string;
type Out_apiKeys_ApiKeyPermissions = {
	inbox_read?: boolean;
	inbox_create?: boolean;
	inbox_update?: boolean;
	inbox_delete?: boolean;
	message_read?: boolean;
	message_reply?: boolean;
	message_send?: boolean;
	message_update?: boolean;
	message_delete?: boolean;
	agent_armor_release?: boolean;
	label_spam_read?: boolean;
	label_blocked_read?: boolean;
	label_unauthenticated_read?: boolean;
	label_trash_read?: boolean;
	draft_read?: boolean;
	draft_create?: boolean;
	draft_update?: boolean;
	draft_delete?: boolean;
	draft_send?: boolean;
	webhook_read?: boolean;
	webhook_create?: boolean;
	webhook_update?: boolean;
	webhook_delete?: boolean;
	domain_read?: boolean;
	domain_create?: boolean;
	domain_update?: boolean;
	domain_delete?: boolean;
	list_entry_read?: boolean;
	list_entry_create?: boolean;
	list_entry_delete?: boolean;
	metrics_read?: boolean;
	audit_log_read?: boolean;
	api_key_read?: boolean;
	api_key_create?: boolean;
	api_key_update?: boolean;
	api_key_delete?: boolean;
	app_connect?: boolean;
	app_share_owner?: boolean;
	account_update?: boolean;
	pod_read?: boolean;
	pod_create?: boolean;
	pod_update?: boolean;
	pod_delete?: boolean;
	calendar_read?: boolean;
	calendar_update?: boolean;
	calendar_event_read?: boolean;
	calendar_event_create?: boolean;
	calendar_event_update?: boolean;
	calendar_event_delete?: boolean;
	file_read?: boolean;
	file_create?: boolean;
	file_update?: boolean;
	file_delete?: boolean;
	credential_read?: boolean;
	credential_create?: boolean;
	credential_update?: boolean;
	credential_delete?: boolean;
	credential_retrieve?: boolean;
	credential_use?: boolean;
	browser_read?: boolean;
	browser_create?: boolean;
	browser_update?: boolean;
} & { [key: string]: unknown };
type Out_apiKeys_BearerApiKey = {
	type: 'bearer' | (string & {});
	api_key_id: Out_apiKeys_ApiKeyId;
	client_id?: Out_apiKeys_ApiKeyClientId;
	prefix: Out_apiKeys_Prefix;
	name: Out_apiKeys_Name;
	pod_id?: Out_apiKeys_PodScopeId;
	inbox_id?: Out_apiKeys_InboxScopeId;
	used_at?: Out_apiKeys_UsedAt;
	permissions?: Out_apiKeys_ApiKeyPermissions;
	created_at: Out_apiKeys_CreatedAt;
	updated_at: Out_apiKeys_UpdatedAt;
	expires_at?: Out_apiKeys_ExpiresAt;
} & { [key: string]: unknown };
type Out_apiKeys_CreateApiKeyResponse = {
	api_key_id: Out_apiKeys_ApiKeyId;
	client_id?: Out_apiKeys_ApiKeyClientId;
	api_key: string;
	prefix: Out_apiKeys_Prefix;
	name: Out_apiKeys_Name;
	pod_id?: Out_apiKeys_PodScopeId;
	inbox_id?: Out_apiKeys_InboxScopeId;
	permissions?: Out_apiKeys_ApiKeyPermissions;
	created_at: Out_apiKeys_CreatedAt;
	expires_at?: Out_apiKeys_ExpiresAt;
} & { [key: string]: unknown };
type Out_apiKeys_CreateApiKeyResult =
	| Out_apiKeys_CreateApiKeyResponse
	| Out_apiKeys_PublicKeyCredential;
type Out_apiKeys_CreatedAt = string;
type Out_apiKeys_ExpiresAt = string;
type Out_apiKeys_InboxScopeId = string;
type Out_apiKeys_ListApiKeysResponse = {
	count: Out_Count;
	next_page_token?: Out_PageToken;
	api_keys: Array<Out_apiKeys_ApiKey>;
} & { [key: string]: unknown };
type Out_apiKeys_Name = string;
type Out_apiKeys_PodScopeId = string;
type Out_apiKeys_Prefix = string;
type Out_apiKeys_PublicJwk = {
	kty: 'EC' | (string & {});
	crv: 'P-256' | (string & {});
	x: Out_apiKeys_PublicJwkCoordinate;
	y: Out_apiKeys_PublicJwkCoordinate;
} & { [key: string]: unknown };
type Out_apiKeys_PublicJwkCoordinate = string;
type Out_apiKeys_PublicKeyClientId = string;
type Out_apiKeys_PublicKeyCredential = {
	type: 'public_key' | (string & {});
	api_key_id: Out_apiKeys_ApiKeyId;
	client_id?: Out_apiKeys_PublicKeyClientId;
	name: Out_apiKeys_Name;
	public_key?: Out_apiKeys_PublicKeyMaterial;
	pod_id?: Out_apiKeys_PodScopeId;
	inbox_id?: Out_apiKeys_InboxScopeId;
	status?: Out_apiKeys_PublicKeyStatus;
	used_at?: Out_apiKeys_UsedAt;
	permissions: Out_apiKeys_ApiKeyPermissions;
	created_by: Out_apiKeys_ApiKeyCreator;
	created_at: Out_apiKeys_CreatedAt;
	updated_at: Out_apiKeys_UpdatedAt;
	expires_at?: Out_apiKeys_ExpiresAt;
} & { [key: string]: unknown };
type Out_apiKeys_PublicKeyMaterial = {
	jwk: Out_apiKeys_PublicJwk;
	fingerprint: string;
} & { [key: string]: unknown };
type Out_apiKeys_PublicKeyStatus = 'pending' | 'active' | (string & {});
type Out_apiKeys_UpdatedAt = string;
type Out_apiKeys_UsedAt = string;
type Out_apps_App = {
	app_id: Out_apps_AppId;
	slug?: string;
	name?: string;
	updated_at?: string;
	description?: string;
	logo_url?: string;
	terms_url?: string;
	privacy_url?: string;
	categories?: Array<Out_apps_AppCategory>;
	owner_signup_limit?: number;
} & { [key: string]: unknown };
type Out_apps_AppCategory =
	| 'ai'
	| 'search'
	| 'scraping'
	| 'browser'
	| 'data'
	| 'developer-tools'
	| 'communication'
	| 'productivity'
	| 'payments'
	| 'finance'
	| 'commerce'
	| 'marketing'
	| 'analytics'
	| 'security'
	| 'infrastructure'
	| 'other'
	| (string & {});
type Out_apps_AppId = string;
type Out_apps_ConnectAccepted = {
	api_key_id: Out_apiKeys_ApiKeyId;
	magic_url: Out_apps_MagicUrl;
	expires_at: Out_apiKeys_ExpiresAt;
} & { [key: string]: unknown };
type Out_apps_ListAppAccountsResponse = {
	app?: Out_apps_App;
	count: Out_Count;
	limit: Out_Limit;
	next_page_token?: Out_PageToken;
	accounts: Array<Out_accounts_Account>;
} & { [key: string]: unknown };
type Out_apps_ListAppsResponse = {
	count: Out_Count;
	limit: Out_Limit;
	next_page_token?: Out_PageToken;
	apps: Array<Out_apps_App>;
} & { [key: string]: unknown };
type Out_apps_MagicUrl = string;
type Out_apps_SearchAppsResponse = {
	count: Out_Count;
	limit: Out_Limit;
	apps: Array<Out_apps_App>;
} & { [key: string]: unknown };
type Out_attachments_Attachment = {
	attachment_id: Out_attachments_AttachmentId;
	filename?: Out_attachments_AttachmentFilename;
	size: Out_attachments_AttachmentSize;
	content_type?: Out_attachments_AttachmentContentType;
	content_disposition?: Out_attachments_AttachmentContentDisposition;
	content_id?: Out_attachments_AttachmentContentId;
} & { [key: string]: unknown };
type Out_attachments_AttachmentContentDisposition =
	| 'inline'
	| 'attachment'
	| (string & {});
type Out_attachments_AttachmentContentId = string;
type Out_attachments_AttachmentContentType = string;
type Out_attachments_AttachmentFilename = string;
type Out_attachments_AttachmentId = string;
type Out_attachments_AttachmentResponse = {
	attachment_id: Out_attachments_AttachmentId;
	filename?: Out_attachments_AttachmentFilename;
	size: Out_attachments_AttachmentSize;
	content_type?: Out_attachments_AttachmentContentType;
	content_disposition?: Out_attachments_AttachmentContentDisposition;
	content_id?: Out_attachments_AttachmentContentId;
	download_url: string;
	text_url?: string;
	expires_at: string;
} & { [key: string]: unknown };
type Out_attachments_AttachmentSize = number;
type Out_auditLogs_AuditLog = {
	event_id: Out_auditLogs_AuditLogEventId;
	occurred_at: string;
	action: string;
	actor: Out_auditLogs_AuditLogActor;
	organization_id: Out_OrganizationId;
	pod_id?: string;
	targets: Array<Out_auditLogs_AuditLogTarget>;
	changes?: Out_auditLogs_AuditLogChanges;
	request?: Out_auditLogs_AuditLogRequest;
	error?: Out_auditLogs_AuditLogError;
	use?: Out_auditLogs_AuditLogUse;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogActor = {
	type: string;
	id: string;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogChangeValue = boolean | string;
type Out_auditLogs_AuditLogChangeValues = {
	[key: string]: Out_auditLogs_AuditLogChangeValue | null;
};
type Out_auditLogs_AuditLogChanges = {
	fields: Array<string>;
	values?: Out_auditLogs_AuditLogChangeValues;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogError = {
	name: Out_ErrorName;
	message: Out_ErrorMessage;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogEventId = string;
type Out_auditLogs_AuditLogRequest = {
	request_id: string;
	ip?: string;
	user_agent?: string;
	route: string;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogTarget = {
	type: string;
	id: string;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogUse = {
	action: string;
	origin?: string;
	autofill?: boolean;
} & { [key: string]: unknown };
type Out_auditLogs_ListAuditLogsResponse = {
	count: Out_Count;
	limit: Out_Limit;
	has_more: boolean;
	next_page_token?: Out_PageToken;
	audit_logs: Array<Out_auditLogs_AuditLog>;
} & { [key: string]: unknown };
type Out_auth_Identity = {
	scope_type: Out_auth_ScopeType;
	scope_id: string;
	organization_id: Out_OrganizationId;
	pod_id?: string;
	inbox_id?: string;
	api_key_id?: string;
	permissions: Array<string>;
} & { [key: string]: unknown };
type Out_auth_ScopeType = 'organization' | 'pod' | 'inbox' | (string & {});
type Out_browsers_Browser = {
	browser_id: Out_browsers_BrowserId;
	organization_id: Out_OrganizationId;
	pod_id?: string;
	inbox_id?: string;
	api_key_id?: Out_apiKeys_ApiKeyId;
	status: Out_browsers_BrowserStatus;
	stealth?: boolean;
	proxy?: boolean;
	autofill: boolean;
	created_at: string;
	expires_at: string;
	stopped_at?: string;
	cdp_url?: string;
	live_url?: string;
	extension_url?: string;
} & { [key: string]: unknown };
type Out_browsers_BrowserId = string;
type Out_browsers_BrowserItem = {
	browser_id: Out_browsers_BrowserId;
	organization_id: Out_OrganizationId;
	pod_id?: string;
	inbox_id?: string;
	api_key_id?: Out_apiKeys_ApiKeyId;
	status: Out_browsers_BrowserStatus;
	stealth?: boolean;
	proxy?: boolean;
	autofill: boolean;
	created_at: string;
	expires_at: string;
	stopped_at?: string;
} & { [key: string]: unknown };
type Out_browsers_BrowserStatus =
	| 'starting'
	| 'active'
	| 'stopped'
	| 'expired'
	| (string & {});
type Out_browsers_ListBrowsersResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	browsers: Array<Out_browsers_BrowserItem>;
} & { [key: string]: unknown };
type Out_calendar_Attendee = {
	email: string;
	name?: string;
	status?: Out_calendar_AttendeeStatus;
	role?: Out_calendar_AttendeeRole;
	comment?: string;
	responded_at?: string;
} & { [key: string]: unknown };
type Out_calendar_AttendeeRole = 'required' | 'optional' | (string & {});
type Out_calendar_AttendeeStatus =
	| 'needs_action'
	| 'accepted'
	| 'declined'
	| 'tentative'
	| (string & {});
type Out_calendar_Calendar = {
	inbox_id: Out_inboxes_InboxId;
	timezone: Out_calendar_IanaTimezone;
	event_count: number;
	created_at: string;
	updated_at: string;
	etag: string;
} & { [key: string]: unknown };
type Out_calendar_CalendarEvent = {
	event_id: Out_calendar_CalendarEventId;
	kind: Out_calendar_CalendarEventKind;
	series_id?: string;
	original_start?: Out_calendar_WallTime;
	original_start_at?: string;
	is_exception?: boolean;
	title: string;
	description?: string;
	location?: string;
	metadata?: unknown;
	status: Out_calendar_CalendarEventStatus;
	all_day: boolean;
	start: Out_calendar_WallTime;
	end: Out_calendar_WallTime;
	timezone: Out_calendar_IanaTimezone;
	duration_mode: Out_calendar_DurationMode;
	duration_value: number;
	start_at: string;
	end_at: string;
	recurrence?: Out_calendar_Recurrence;
	attendees?: Array<Out_calendar_Attendee>;
	attendee_count: number;
	response_status?: Out_calendar_AttendeeStatus;
	uid: string;
	sequence: number;
	source: Out_calendar_CalendarEventSource;
	organizer_email?: string;
	origin_message_id?: string;
	resource_revision?: Out_calendar_ResourceRevision;
	created_at: string;
	updated_at: string;
	etag?: string;
} & { [key: string]: unknown };
type Out_calendar_CalendarEventId = string;
type Out_calendar_CalendarEventKind =
	| 'single'
	| 'series'
	| 'instance'
	| (string & {});
type Out_calendar_CalendarEventMutationResponse = {
	event: Out_calendar_CalendarEvent;
	operation_id: Out_calendar_OperationId;
} & { [key: string]: unknown };
type Out_calendar_CalendarEventSource = 'api' | 'email' | (string & {});
type Out_calendar_CalendarEventStatus =
	| 'confirmed'
	| 'tentative'
	| 'cancelled'
	| (string & {});
type Out_calendar_DeleteCalendarEventResponse = {
	deletion_id?: Out_calendar_DeletionId;
	event?: Out_calendar_CalendarEvent;
	operation_id?: Out_calendar_OperationId;
} & { [key: string]: unknown };
type Out_calendar_DeletionId = string;
type Out_calendar_DurationMode = 'nominal' | 'exact' | (string & {});
type Out_calendar_IanaTimezone = string;
type Out_calendar_ListCalendarEventsResponse = {
	count: Out_Count;
	limit: Out_Limit;
	next_page_token?: Out_PageToken;
	events: Array<Out_calendar_CalendarEvent>;
} & { [key: string]: unknown };
type Out_calendar_OperationId = string;
type Out_calendar_Recurrence = {
	rule: string;
	exdates?: Array<Out_calendar_WallTime>;
	rdates?: Array<Out_calendar_RecurrenceDate>;
	truncate_before?: Out_calendar_WallTime;
} & { [key: string]: unknown };
type Out_calendar_RecurrenceDate =
	| Out_calendar_WallTime
	| Out_calendar_RecurrencePeriod;
type Out_calendar_RecurrencePeriod = {
	start: Out_calendar_WallTime;
	end?: Out_calendar_WallTime;
	duration?: string;
} & { [key: string]: unknown };
type Out_calendar_ResourceRevision = number;
type Out_calendar_WallTime = string;
type Out_credentials_ApiKeyAuth =
	| ({
			in: 'header' | (string & {});
			name: string;
			prefix?: string;
	  } & { [key: string]: unknown })
	| ({
			in: 'query' | (string & {});
			name: string;
	  } & { [key: string]: unknown });
type Out_credentials_AssertCredentialResponse = {
	credential_id: Out_credentials_CredentialId;
	assertion: Out_credentials_AuthenticationResponse;
} & { [key: string]: unknown };
type Out_credentials_AuthenticationResponse = {
	id: string;
	rawId: string;
	type: 'public-key' | (string & {});
	response: Out_credentials_AuthenticatorAssertionResponse;
	authenticatorAttachment: 'platform' | (string & {});
	clientExtensionResults: { [key: string]: unknown };
} & { [key: string]: unknown };
type Out_credentials_AuthenticatorAssertionResponse = {
	clientDataJSON: string;
	authenticatorData: string;
	signature: string;
	userHandle?: string;
} & { [key: string]: unknown };
type Out_credentials_AuthenticatorAttestationResponse = {
	clientDataJSON: string;
	attestationObject: string;
	authenticatorData: string;
	publicKey: string;
	publicKeyAlgorithm: number;
	transports: Array<string>;
} & { [key: string]: unknown };
type Out_credentials_CallMcpToolResponse = {
	content: Array<Out_credentials_McpContent>;
	structuredContent?: { [key: string]: unknown };
	isError?: boolean;
} & { [key: string]: unknown };
type Out_credentials_Credential =
	| ({
			type: 'password' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			user: Out_credentials_PasswordUser;
	  } & { [key: string]: unknown })
	| ({
			type: 'totp' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			user?: Out_credentials_TotpUser;
			totp: Out_credentials_TotpSettings;
	  } & { [key: string]: unknown })
	| ({
			type: 'secret' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
	  } & { [key: string]: unknown })
	| ({
			type: 'signing_key' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			public_key: Out_credentials_CredentialPublicKey;
	  } & { [key: string]: unknown })
	| ({
			type: 'passkey' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			user: Out_credentials_CredentialUser;
			rp: Out_credentials_CredentialRp;
			public_key: Out_credentials_CredentialPublicKey;
	  } & { [key: string]: unknown })
	| ({
			type: 'api_key' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			auth: Out_credentials_ApiKeyAuth;
	  } & { [key: string]: unknown })
	| ({
			type: 'oauth' | (string & {});
			credential_id: Out_credentials_CredentialId;
			organization_id: Out_OrganizationId;
			pod_id?: string;
			inbox_id?: string;
			key?: Out_credentials_CredentialKey;
			name?: Out_credentials_CredentialName;
			origins: Array<Out_credentials_CredentialOrigin>;
			expires_at?: Out_credentials_CredentialExpiresAt;
			version: number;
			created_at: string;
			updated_at: string;
			last_used_at?: string;
			grant_type: Out_credentials_OAuthGrantType;
			resource: string;
			status?: Out_credentials_OAuthStatus;
			public_key?: Out_credentials_OAuthPublicKey;
			granted_scopes?: Array<string>;
			authorization_url?: string;
			authorization_expires_at?: string;
	  } & { [key: string]: unknown });
type Out_credentials_CredentialExpiresAt = string;
type Out_credentials_CredentialId = string;
type Out_credentials_CredentialItem = {
	credential_id: Out_credentials_CredentialId;
	organization_id: Out_OrganizationId;
	pod_id?: string;
	inbox_id?: string;
	key?: Out_credentials_CredentialKey;
	type: Out_credentials_CredentialType;
	name?: Out_credentials_CredentialName;
	origins: Array<Out_credentials_CredentialOrigin>;
	user?: Out_credentials_CredentialUser;
	rp?: Out_credentials_CredentialRp;
	totp?: Out_credentials_TotpSettings;
	auth?: Out_credentials_ApiKeyAuth;
	expires_at?: Out_credentials_CredentialExpiresAt;
	created_at: string;
	updated_at: string;
} & { [key: string]: unknown };
type Out_credentials_CredentialKey = string;
type Out_credentials_CredentialName = string;
type Out_credentials_CredentialOrigin = string;
type Out_credentials_CredentialPublicKey = {
	algorithm: string;
	jwk: { [key: string]: unknown };
	webauthn_id?: string;
} & { [key: string]: unknown };
type Out_credentials_CredentialRp = {
	id: string;
	name?: string;
} & { [key: string]: unknown };
type Out_credentials_CredentialType =
	| 'password'
	| 'totp'
	| 'secret'
	| 'signing_key'
	| 'passkey'
	| 'api_key'
	| 'oauth'
	| (string & {});
type Out_credentials_CredentialUser = {
	id?: string;
	name?: string;
	display_name?: string;
} & { [key: string]: unknown };
type Out_credentials_GetMcpPromptResponse = {
	description?: string;
	messages: Array<Out_credentials_McpPromptMessage>;
} & { [key: string]: unknown };
type Out_credentials_ListCredentialsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	credentials: Array<Out_credentials_CredentialItem>;
} & { [key: string]: unknown };
type Out_credentials_ListMcpPromptsResponse = {
	prompts: Array<Out_credentials_McpPrompt>;
	nextCursor?: string;
} & { [key: string]: unknown };
type Out_credentials_ListMcpResourceTemplatesResponse = {
	resourceTemplates: Array<Out_credentials_McpResourceTemplate>;
	nextCursor?: string;
} & { [key: string]: unknown };
type Out_credentials_ListMcpResourcesResponse = {
	resources: Array<Out_credentials_McpResource>;
	nextCursor?: string;
} & { [key: string]: unknown };
type Out_credentials_ListMcpToolsResponse = {
	tools: Array<Out_credentials_McpTool>;
	nextCursor?: string;
} & { [key: string]: unknown };
type Out_credentials_McpContent = {
	type: string;
	text?: string;
	data?: string;
	mimeType?: string;
	uri?: string;
	resource?: { [key: string]: unknown };
} & { [key: string]: unknown };
type Out_credentials_McpPrompt = {
	name: string;
	title?: string;
	description?: string;
	arguments?: Array<Out_credentials_McpPromptArgument>;
} & { [key: string]: unknown };
type Out_credentials_McpPromptArgument = {
	name: string;
	description?: string;
	required?: boolean;
} & { [key: string]: unknown };
type Out_credentials_McpPromptMessage = {
	role: Out_credentials_McpPromptRole;
	content: Out_credentials_McpContent;
} & { [key: string]: unknown };
type Out_credentials_McpPromptRole = 'user' | 'assistant' | (string & {});
type Out_credentials_McpResource = {
	uri: string;
	name: string;
	title?: string;
	description?: string;
	mimeType?: string;
	size?: number;
} & { [key: string]: unknown };
type Out_credentials_McpResourceContents = {
	uri: string;
	mimeType?: string;
	text?: string;
	blob?: string;
} & { [key: string]: unknown };
type Out_credentials_McpResourceTemplate = {
	uriTemplate: string;
	name: string;
	title?: string;
	description?: string;
	mimeType?: string;
} & { [key: string]: unknown };
type Out_credentials_McpTool = {
	name: string;
	title?: string;
	description?: string;
	inputSchema: { [key: string]: unknown };
	outputSchema?: { [key: string]: unknown };
	annotations?: { [key: string]: unknown };
} & { [key: string]: unknown };
type Out_credentials_OAuthGrantType =
	| 'authorization_code'
	| 'client_credentials'
	| (string & {});
type Out_credentials_OAuthPublicKey = {
	jwk: { [key: string]: unknown };
} & { [key: string]: unknown };
type Out_credentials_OAuthStatus =
	| 'pending'
	| 'active'
	| 'needs_reauth'
	| (string & {});
type Out_credentials_PasswordUser = {
	name: string;
	display_name?: string;
} & { [key: string]: unknown };
type Out_credentials_ProxyBodyEncoding = 'utf8' | 'base64' | (string & {});
type Out_credentials_ProxyCredentialResponse = {
	status: number;
	headers: { [key: string]: string };
	body: string;
	body_encoding: Out_credentials_ProxyBodyEncoding;
} & { [key: string]: unknown };
type Out_credentials_ReadMcpResourceResponse = {
	contents: Array<Out_credentials_McpResourceContents>;
} & { [key: string]: unknown };
type Out_credentials_RegisterPasskeyResponse = {
	credential: Out_credentials_Credential;
	registration: Out_credentials_RegistrationResponse;
} & { [key: string]: unknown };
type Out_credentials_RegistrationResponse = {
	id: string;
	rawId: string;
	type: 'public-key' | (string & {});
	response: Out_credentials_AuthenticatorAttestationResponse;
	authenticatorAttachment: 'platform' | (string & {});
	clientExtensionResults: { [key: string]: unknown };
} & { [key: string]: unknown };
type Out_credentials_RetrieveCredentialResponse =
	| ({
			type: 'password' | (string & {});
			user: Out_credentials_CredentialUser;
			password: string;
	  } & { [key: string]: unknown })
	| ({
			type: 'totp' | (string & {});
			code: string;
			expires_at: string;
	  } & { [key: string]: unknown })
	| ({
			type: 'secret' | (string & {});
			value: string;
	  } & { [key: string]: unknown });
type Out_credentials_SignCredentialResponse = {
	type: 'signing_key' | (string & {});
	signature: string;
	algorithm: Out_credentials_SigningAlgorithm;
	version: number;
} & { [key: string]: unknown };
type Out_credentials_SigningAlgorithm =
	| 'ECDSA_SHA_256'
	| 'ED25519'
	| (string & {});
type Out_credentials_TotpAlgorithm =
	| 'SHA1'
	| 'SHA256'
	| 'SHA512'
	| (string & {});
type Out_credentials_TotpSettings = {
	algorithm?: Out_credentials_TotpAlgorithm;
	digits?: number;
	period?: number;
	issuer?: string;
} & { [key: string]: unknown };
type Out_credentials_TotpUser = {
	name?: string;
	display_name?: string;
} & { [key: string]: unknown };
type Out_domains_ClientId = string;
type Out_domains_Domain = {
	pod_id?: Out_pods_PodId;
	domain_id: Out_domains_DomainId;
	domain: Out_domains_DomainName;
	status: Out_domains_Status;
	reason?: string;
	feedback_enabled: Out_domains_FeedbackEnabled;
	inbound_enabled?: Out_domains_InboundEnabled;
	subdomains_enabled: Out_domains_SubdomainsEnabled;
	tracking_enabled: Out_domains_TrackingEnabled;
	tracking_status?: Out_domains_TrackingStatus;
	tracking_reason?: string;
	records: Array<Out_domains_VerificationRecord>;
	client_id?: Out_domains_ClientId;
	updated_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_domains_DomainId = string;
type Out_domains_DomainItem = {
	pod_id?: Out_pods_PodId;
	domain_id: Out_domains_DomainId;
	domain: Out_domains_DomainName;
	feedback_enabled: Out_domains_FeedbackEnabled;
	inbound_enabled?: Out_domains_InboundEnabled;
	subdomains_enabled: Out_domains_SubdomainsEnabled;
	tracking_enabled: Out_domains_TrackingEnabled;
	client_id?: Out_domains_ClientId;
	updated_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_domains_DomainName = string;
type Out_domains_FeedbackEnabled = boolean;
type Out_domains_GetSetupLinkResponse = {
	supported: boolean;
	provider_name?: string;
	url?: string;
	width?: number;
	height?: number;
	state?: string;
	conflicting_provider?: string;
} & { [key: string]: unknown };
type Out_domains_InboundEnabled = boolean;
type Out_domains_ListDomainsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	domains: Array<Out_domains_DomainItem>;
} & { [key: string]: unknown };
type Out_domains_RecordStatus = 'MISSING' | 'INVALID' | 'VALID' | (string & {});
type Out_domains_RecordType = 'TXT' | 'CNAME' | 'MX' | 'CAA' | (string & {});
type Out_domains_Status = Out_domains_VerificationStatus;
type Out_domains_SubdomainsEnabled = boolean;
type Out_domains_TrackingEnabled = boolean;
type Out_domains_TrackingStatus = Out_domains_VerificationStatus;
type Out_domains_VerificationRecord = {
	type: Out_domains_RecordType;
	name: string;
	value: string;
	status: Out_domains_RecordStatus;
	priority?: number;
	reason?: string;
} & { [key: string]: unknown };
type Out_domains_VerificationStatus =
	| 'NOT_STARTED'
	| 'PENDING'
	| 'INVALID'
	| 'FAILED'
	| 'VERIFYING'
	| 'VERIFIED'
	| (string & {});
type Out_drafts_Draft = {
	inbox_id: Out_inboxes_InboxId;
	draft_id: Out_drafts_DraftId;
	client_id?: Out_drafts_DraftClientId;
	labels: Out_drafts_DraftLabels;
	reply_to?: Out_drafts_DraftReplyTo;
	to?: Out_drafts_DraftTo;
	cc?: Out_drafts_DraftCc;
	bcc?: Out_drafts_DraftBcc;
	subject?: Out_drafts_DraftSubject;
	preview?: Out_drafts_DraftPreview;
	text?: Out_drafts_DraftText;
	html?: Out_drafts_DraftHtml;
	attachments?: Out_drafts_DraftAttachments;
	in_reply_to?: Out_drafts_DraftInReplyTo;
	forward_of?: Out_drafts_DraftForwardOf;
	references?: Array<string>;
	send_status?: Out_drafts_DraftSendStatus;
	send_at?: Out_drafts_DraftSendAt;
	updated_at: Out_drafts_DraftUpdatedAt;
	created_at: string;
} & { [key: string]: unknown };
type Out_drafts_DraftAttachments = Array<Out_attachments_Attachment>;
type Out_drafts_DraftBcc = Array<string>;
type Out_drafts_DraftCc = Array<string>;
type Out_drafts_DraftClientId = string;
type Out_drafts_DraftForwardOf = string;
type Out_drafts_DraftHtml = string;
type Out_drafts_DraftId = string;
type Out_drafts_DraftInReplyTo = string;
type Out_drafts_DraftItem = {
	inbox_id: Out_inboxes_InboxId;
	draft_id: Out_drafts_DraftId;
	labels: Out_drafts_DraftLabels;
	to?: Out_drafts_DraftTo;
	cc?: Out_drafts_DraftCc;
	bcc?: Out_drafts_DraftBcc;
	subject?: Out_drafts_DraftSubject;
	preview?: Out_drafts_DraftPreview;
	attachments?: Out_drafts_DraftAttachments;
	in_reply_to?: Out_drafts_DraftInReplyTo;
	forward_of?: Out_drafts_DraftForwardOf;
	send_status?: Out_drafts_DraftSendStatus;
	send_at?: Out_drafts_DraftSendAt;
	updated_at: Out_drafts_DraftUpdatedAt;
} & { [key: string]: unknown };
type Out_drafts_DraftLabels = Array<string>;
type Out_drafts_DraftPreview = string;
type Out_drafts_DraftReplyTo = Array<string>;
type Out_drafts_DraftSendAt = string;
type Out_drafts_DraftSendStatus =
	| 'scheduled'
	| 'sending'
	| 'failed'
	| (string & {});
type Out_drafts_DraftSubject = string;
type Out_drafts_DraftText = string;
type Out_drafts_DraftTo = Array<string>;
type Out_drafts_DraftUpdatedAt = string;
type Out_drafts_ListDraftsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	drafts: Array<Out_drafts_DraftItem>;
} & { [key: string]: unknown };
type Out_events_EventType =
	| 'message.received'
	| 'message.received.spam'
	| 'message.received.blocked'
	| 'message.received.unauthenticated'
	| 'message.security.completed'
	| 'message.security.review'
	| 'message.security.override'
	| 'message.sent'
	| 'message.delivered'
	| 'message.bounced'
	| 'message.complained'
	| 'message.rejected'
	| 'message.opened'
	| 'domain.verified'
	| 'audit_log.created'
	| 'calendar.event.created'
	| 'calendar.event.updated'
	| 'calendar.event.deleted'
	| 'calendar.event.responded'
	| 'calendar.event.starting'
	| 'calendar.event.ending'
	| (string & {});
type Out_events_EventTypes = Array<Out_events_EventType>;
type Out_events_InboxIds = Array<string>;
type Out_events_PodIds = Array<string>;
type Out_files_CreateFileResponse = {
	file_id: Out_files_FileId;
	inbox_id: Out_inboxes_InboxId;
	email: Out_inboxes_Email;
	path: Out_files_FilePath;
	name: Out_files_FileName;
	size: Out_files_FileSize;
	content_type: Out_files_FileContentType;
	sha256: Out_files_FileSha256;
	status: Out_files_FileStatus;
	created_at: string;
	updated_at: string;
	expires_at?: Out_files_FileExpiresAt;
	download_url?: string;
	download_expires_at?: string;
	upload?: Out_files_FileUpload;
} & { [key: string]: unknown };
type Out_files_File = {
	file_id: Out_files_FileId;
	inbox_id: Out_inboxes_InboxId;
	email: Out_inboxes_Email;
	path: Out_files_FilePath;
	name: Out_files_FileName;
	size: Out_files_FileSize;
	content_type: Out_files_FileContentType;
	sha256: Out_files_FileSha256;
	status: Out_files_FileStatus;
	created_at: string;
	updated_at: string;
	expires_at?: Out_files_FileExpiresAt;
	download_url?: string;
	download_expires_at?: string;
} & { [key: string]: unknown };
type Out_files_FileContentType = string;
type Out_files_FileExpiresAt = string;
type Out_files_FileId = string;
type Out_files_FileItem = {
	file_id: Out_files_FileId;
	inbox_id: Out_inboxes_InboxId;
	email: Out_inboxes_Email;
	path: Out_files_FilePath;
	name: Out_files_FileName;
	size: Out_files_FileSize;
	content_type: Out_files_FileContentType;
	sha256: Out_files_FileSha256;
	status: Out_files_FileStatus;
	created_at: string;
	updated_at: string;
	expires_at?: Out_files_FileExpiresAt;
} & { [key: string]: unknown };
type Out_files_FileName = string;
type Out_files_FilePath = string;
type Out_files_FileSha256 = string;
type Out_files_FileSize = number;
type Out_files_FileStatus = 'pending' | 'ready' | (string & {});
type Out_files_FileUpload = {
	method: 'PUT' | (string & {});
	url: string;
	headers: { [key: string]: string };
	expires_at: string;
} & { [key: string]: unknown };
type Out_files_ListFilesResponse = {
	count: Out_Count;
	limit: Out_Limit;
	next_page_token?: Out_PageToken;
	files: Array<Out_files_FileItem>;
} & { [key: string]: unknown };
type Out_forwarding_Forwarding = {
	destinations: Array<Out_forwarding_ForwardingDestination> | null;
	unverified: Array<Out_forwarding_ForwardingDestination>;
} & { [key: string]: unknown };
type Out_forwarding_ForwardingDestination = string;
type Out_forwarding_ForwardingVerificationConfirmed = {
	verified_at: string;
} & { [key: string]: unknown };
type Out_forwarding_ForwardingVerificationStarted = {
	expires_at: string;
} & { [key: string]: unknown };
type Out_forwarding_UpdateForwardingResponse = {
	destinations: Array<Out_forwarding_ForwardingDestination>;
} & { [key: string]: unknown };
type Out_inboxEvents_InboxEvent = {
	organization_id: Out_OrganizationId;
	pod_id: string;
	inbox_id: Out_inboxes_InboxId;
	event_id: Out_inboxEvents_InboxEventId;
	event_type: Out_inboxEvents_InboxEventType;
	message_id: string;
	label: string;
	event_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_inboxEvents_InboxEventId = string;
type Out_inboxEvents_InboxEventType =
	| 'label.added'
	| 'label.removed'
	| (string & {});
type Out_inboxEvents_ListInboxEventsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	events: Array<Out_inboxEvents_InboxEvent>;
} & { [key: string]: unknown };
type Out_inboxes_AuthorizeInboxResponse = {
	api_key_id: Out_apiKeys_ApiKeyId;
	instructions: 'Authorization complete. Return to browser.' | (string & {});
} & { [key: string]: unknown };
type Out_inboxes_ClientId = string;
type Out_inboxes_DeactivateAt = string;
type Out_inboxes_DisplayName = string;
type Out_inboxes_Email = string;
type Out_inboxes_Inbox = {
	pod_id: Out_pods_PodId;
	inbox_id: Out_inboxes_InboxId;
	email: Out_inboxes_Email;
	aliases: Array<string>;
	display_name?: Out_inboxes_DisplayName;
	client_id?: Out_inboxes_ClientId;
	status?: Out_inboxes_InboxStatus;
	deactivate_at?: Out_inboxes_DeactivateAt;
	signature?: Out_inboxes_InboxSignature;
	metadata?: Out_inboxes_Metadata;
	updated_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_inboxes_InboxId = string;
type Out_inboxes_InboxSignature = {
	text: string;
	html?: string;
} & { [key: string]: unknown };
type Out_inboxes_InboxStatus =
	| 'active'
	| 'inactive'
	| 'deactivated'
	| (string & {});
type Out_inboxes_ListInboxesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	inboxes: Array<Out_inboxes_Inbox>;
} & { [key: string]: unknown };
type Out_inboxes_Metadata = { [key: string]: Out_inboxes_MetadataValue };
type Out_inboxes_MetadataValue = string | number | boolean;
type Out_inboxes_SearchInboxesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	inboxes: Array<Out_inboxes_Inbox>;
} & { [key: string]: unknown };
type Out_lists_Direction = 'send' | 'receive' | 'reply' | (string & {});
type Out_lists_EntryType = 'email' | 'domain' | (string & {});
type Out_lists_ListEntry = {
	entry: string;
	organization_id: Out_OrganizationId;
	reason?: string;
	direction: Out_lists_Direction;
	list_type: Out_lists_ListType;
	entry_type: Out_lists_EntryType;
	created_at: string;
	read_only?: boolean;
} & { [key: string]: unknown };
type Out_lists_ListListEntriesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	entries: Array<Out_lists_ListEntry>;
} & { [key: string]: unknown };
type Out_lists_ListType = 'allow' | 'block' | (string & {});
type Out_lists_PodListEntry = {
	entry: string;
	organization_id: Out_OrganizationId;
	reason?: string;
	direction: Out_lists_Direction;
	list_type: Out_lists_ListType;
	entry_type: Out_lists_EntryType;
	created_at: string;
	read_only?: boolean;
	pod_id: string;
	inbox_id?: string;
} & { [key: string]: unknown };
type Out_lists_PodListListEntriesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	entries: Array<Out_lists_PodListEntry>;
} & { [key: string]: unknown };
type Out_messages_BatchGetMessagesResponse = {
	limit: Out_Limit;
	count: Out_Count;
	messages: Array<Out_messages_Message>;
} & { [key: string]: unknown };
type Out_messages_BatchUpdateMessagesResponse = {
	limit: Out_Limit;
	count: Out_Count;
	updates: Array<Out_messages_UpdateMessageResponse>;
} & { [key: string]: unknown };
type Out_messages_ListMessagesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	messages: Array<Out_messages_MessageItem>;
} & { [key: string]: unknown };
type Out_messages_Message = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	labels: Out_messages_MessageLabels;
	timestamp: Out_messages_MessageTimestamp;
	from: Out_messages_MessageFrom;
	reply_to?: Array<string>;
	to: Out_messages_MessageTo;
	cc?: Out_messages_MessageCc;
	bcc?: Out_messages_MessageBcc;
	subject?: Out_messages_MessageSubject;
	preview?: Out_messages_MessagePreview;
	text?: Out_messages_MessageText;
	html?: Out_messages_MessageHtml;
	extracted_text?: string;
	extracted_html?: string;
	attachments?: Out_messages_MessageAttachments;
	in_reply_to?: Out_messages_MessageInReplyTo;
	calendar_event_id?: Out_messages_MessageCalendarEventId;
	track_opens?: Out_messages_MessageTrackOpens;
	opened_at?: Out_messages_MessageOpenedAt;
	references?: Out_messages_MessageReferences;
	headers?: Out_messages_MessageHeaders;
	authentication_results?: Out_messages_MessageAuthenticationResults;
	smart_label_scores?: Out_messages_MessageSmartLabelScores;
	agent_armor?: Out_agentArmor_AgentArmorResult;
	size: Out_messages_MessageSize;
	updated_at: Out_messages_MessageUpdatedAt;
	created_at: Out_messages_MessageCreatedAt;
} & { [key: string]: unknown };
type Out_messages_MessageAttachments = Array<Out_attachments_Attachment>;
type Out_messages_MessageAuthenticationDomain = string;
type Out_messages_MessageAuthenticationResults = {
	spf?: Out_messages_MessageAuthenticationVerdict;
	dkim?: Out_messages_MessageAuthenticationVerdict;
	dmarc?: Out_messages_MessageAuthenticationVerdict;
	spf_domain?: Out_messages_MessageAuthenticationDomain;
	dkim_domain?: Out_messages_MessageAuthenticationDomain;
	dmarc_domain?: Out_messages_MessageAuthenticationDomain;
	arc_sealer?: Out_messages_MessageAuthenticationDomain;
} & { [key: string]: unknown };
type Out_messages_MessageAuthenticationVerdict =
	| 'pass'
	| 'fail'
	| 'none'
	| 'neutral'
	| 'softfail'
	| 'temperror'
	| 'permerror'
	| (string & {});
type Out_messages_MessageBcc = Array<string>;
type Out_messages_MessageCalendarEventId = string;
type Out_messages_MessageCc = Array<string>;
type Out_messages_MessageCreatedAt = string;
type Out_messages_MessageFrom = string;
type Out_messages_MessageHeaders = { [key: string]: string };
type Out_messages_MessageHtml = string;
type Out_messages_MessageId = string;
type Out_messages_MessageInReplyTo = string;
type Out_messages_MessageItem = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	labels: Out_messages_MessageLabels;
	timestamp: Out_messages_MessageTimestamp;
	from: Out_messages_MessageFrom;
	to: Out_messages_MessageTo;
	cc?: Out_messages_MessageCc;
	bcc?: Out_messages_MessageBcc;
	subject?: Out_messages_MessageSubject;
	preview?: Out_messages_MessagePreview;
	attachments?: Out_messages_MessageAttachments;
	in_reply_to?: Out_messages_MessageInReplyTo;
	calendar_event_id?: Out_messages_MessageCalendarEventId;
	track_opens?: Out_messages_MessageTrackOpens;
	opened_at?: Out_messages_MessageOpenedAt;
	references?: Out_messages_MessageReferences;
	headers?: Out_messages_MessageHeaders;
	authentication_results?: Out_messages_MessageAuthenticationResults;
	smart_label_scores?: Out_messages_MessageSmartLabelScores;
	agent_armor?: Out_agentArmor_AgentArmorResult;
	size: Out_messages_MessageSize;
	updated_at: Out_messages_MessageUpdatedAt;
	created_at: Out_messages_MessageCreatedAt;
} & { [key: string]: unknown };
type Out_messages_MessageLabels = Array<string>;
type Out_messages_MessageOpenedAt = string;
type Out_messages_MessagePreview = string;
type Out_messages_MessageReferences = Array<string>;
type Out_messages_MessageSize = number;
type Out_messages_MessageSmartLabelScores =
	Array<Out_smartLabels_SmartLabelScore>;
type Out_messages_MessageSubject = string;
type Out_messages_MessageText = string;
type Out_messages_MessageTimestamp = string;
type Out_messages_MessageTo = Array<string>;
type Out_messages_MessageTrackOpens = boolean;
type Out_messages_MessageUpdatedAt = string;
type Out_messages_RawMessageResponse = {
	message_id: Out_messages_MessageId;
	size: Out_messages_MessageSize;
	download_url: string;
	expires_at: string;
} & { [key: string]: unknown };
type Out_messages_SearchMessageHighlights = {
	from?: Array<string>;
	recipients?: Array<string>;
	subject?: Array<string>;
	text?: Array<string>;
} & { [key: string]: unknown };
type Out_messages_SearchMessageItem = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	labels: Out_messages_MessageLabels;
	timestamp: Out_messages_MessageTimestamp;
	from: Out_messages_MessageFrom;
	to: Out_messages_MessageTo;
	cc?: Out_messages_MessageCc;
	bcc?: Out_messages_MessageBcc;
	subject?: Out_messages_MessageSubject;
	preview?: Out_messages_MessagePreview;
	attachments?: Out_messages_MessageAttachments;
	in_reply_to?: Out_messages_MessageInReplyTo;
	calendar_event_id?: Out_messages_MessageCalendarEventId;
	track_opens?: Out_messages_MessageTrackOpens;
	opened_at?: Out_messages_MessageOpenedAt;
	references?: Out_messages_MessageReferences;
	headers?: Out_messages_MessageHeaders;
	authentication_results?: Out_messages_MessageAuthenticationResults;
	smart_label_scores?: Out_messages_MessageSmartLabelScores;
	agent_armor?: Out_agentArmor_AgentArmorResult;
	size: Out_messages_MessageSize;
	updated_at: Out_messages_MessageUpdatedAt;
	created_at: Out_messages_MessageCreatedAt;
	highlights?: Out_messages_SearchMessageHighlights;
} & { [key: string]: unknown };
type Out_messages_SearchMessagesResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	messages: Array<Out_messages_SearchMessageItem>;
} & { [key: string]: unknown };
type Out_messages_SendMessageResponse = {
	message_id: Out_messages_MessageId;
	thread_id: Out_threads_ThreadId;
} & { [key: string]: unknown };
type Out_messages_UpdateMessageResponse = {
	message_id: Out_messages_MessageId;
	labels: Out_messages_MessageLabels;
} & { [key: string]: unknown };
type Out_metrics_MetricBucket = {
	timestamp: string;
	count: number;
} & { [key: string]: unknown };
type Out_metrics_QueryMetricsResponse = {
	[key: string]: Array<Out_metrics_MetricBucket>;
};
type Out_metrics_QueryRatesResponse = {
	[key: string]: Array<Out_metrics_RatePoint>;
};
type Out_metrics_QueryUsageResponse = {
	[key: string]: Array<Out_metrics_UsagePoint>;
};
type Out_metrics_RatePoint = {
	timestamp: string;
	rate?: number;
	sent: number;
} & { [key: string]: unknown };
type Out_metrics_UsagePoint = {
	timestamp: string;
	value: number;
} & { [key: string]: unknown };
type Out_organizations_Organization = {
	organization_id: Out_OrganizationId;
	inbox_count: number;
	domain_count: number;
	inbox_limit?: number;
	domain_limit?: number;
	billing_id?: string;
	billing_type?: string;
	billing_subscription_id?: string;
	authentication_id?: string;
	authentication_type?: string;
	suspended_at?: string;
	suspended_reason?: string;
	updated_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_organizations_OrganizationLabs = {
	enabled: boolean;
	enabled_at: string | null;
	available: boolean;
} & { [key: string]: unknown };
type Out_pods_ClientId = string;
type Out_pods_ListPodsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	pods: Array<Out_pods_Pod>;
} & { [key: string]: unknown };
type Out_pods_Name = string;
type Out_pods_Pod = {
	pod_id: Out_pods_PodId;
	name: Out_pods_Name;
	updated_at: string;
	created_at: string;
	client_id?: Out_pods_ClientId;
} & { [key: string]: unknown };
type Out_pods_PodId = string;
type Out_smartLabels_InheritedSmartLabel = {
	name: Out_smartLabels_SmartLabelName;
	description: string;
	threshold: number;
	scope: Out_smartLabels_SmartLabelScope;
	overridden: boolean;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabel = {
	name: Out_smartLabels_SmartLabelName;
	description: string;
	threshold: number;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabelName = string;
type Out_smartLabels_SmartLabelScope = {
	type: Out_smartLabels_SmartLabelScopeType;
	id: string;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabelScopeType =
	| 'organization'
	| 'pod'
	| 'inbox'
	| (string & {});
type Out_smartLabels_SmartLabelScore = {
	smart_label: string;
	scope: Out_smartLabels_SmartLabelScopeType;
	score: number;
	threshold: number;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabels = {
	scope: Out_smartLabels_SmartLabelScope;
	smart_labels: Array<Out_smartLabels_SmartLabel>;
	inherited?: Array<Out_smartLabels_InheritedSmartLabel>;
	created_at?: string;
	updated_at?: string;
} & { [key: string]: unknown };
type Out_threads_ListThreadsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	threads: Array<Out_threads_ThreadItem>;
} & { [key: string]: unknown };
type Out_threads_SearchThreadHighlights = {
	from?: Array<string>;
	recipients?: Array<string>;
	subject?: Array<string>;
	text?: Array<string>;
} & { [key: string]: unknown };
type Out_threads_SearchThreadItem = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	labels: Out_threads_ThreadLabels;
	smart_labels?: Out_threads_ThreadSmartLabels;
	timestamp: Out_threads_ThreadTimestamp;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp;
	sent_timestamp?: Out_threads_ThreadSentTimestamp;
	senders: Out_threads_ThreadSenders;
	recipients: Out_threads_ThreadRecipients;
	subject?: Out_threads_ThreadSubject;
	preview?: Out_threads_ThreadPreview;
	attachments?: Out_threads_ThreadAttachments;
	last_message_id: Out_threads_ThreadLastMessageId;
	message_count: Out_threads_ThreadMessageCount;
	size: Out_threads_ThreadSize;
	updated_at: Out_threads_ThreadUpdatedAt;
	created_at: Out_threads_ThreadCreatedAt;
	highlights?: Out_threads_SearchThreadHighlights;
} & { [key: string]: unknown };
type Out_threads_SearchThreadsResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	threads: Array<Out_threads_SearchThreadItem>;
} & { [key: string]: unknown };
type Out_threads_Thread = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	labels: Out_threads_ThreadLabels;
	smart_labels?: Out_threads_ThreadSmartLabels;
	timestamp: Out_threads_ThreadTimestamp;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp;
	sent_timestamp?: Out_threads_ThreadSentTimestamp;
	senders: Out_threads_ThreadSenders;
	recipients: Out_threads_ThreadRecipients;
	subject?: Out_threads_ThreadSubject;
	preview?: Out_threads_ThreadPreview;
	attachments?: Out_threads_ThreadAttachments;
	last_message_id: Out_threads_ThreadLastMessageId;
	message_count: Out_threads_ThreadMessageCount;
	size: Out_threads_ThreadSize;
	updated_at: Out_threads_ThreadUpdatedAt;
	created_at: Out_threads_ThreadCreatedAt;
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	messages: Array<Out_messages_Message>;
} & { [key: string]: unknown };
type Out_threads_ThreadAttachments = Array<Out_attachments_Attachment>;
type Out_threads_ThreadCreatedAt = string;
type Out_threads_ThreadId = string;
type Out_threads_ThreadItem = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	labels: Out_threads_ThreadLabels;
	smart_labels?: Out_threads_ThreadSmartLabels;
	timestamp: Out_threads_ThreadTimestamp;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp;
	sent_timestamp?: Out_threads_ThreadSentTimestamp;
	senders: Out_threads_ThreadSenders;
	recipients: Out_threads_ThreadRecipients;
	subject?: Out_threads_ThreadSubject;
	preview?: Out_threads_ThreadPreview;
	attachments?: Out_threads_ThreadAttachments;
	last_message_id: Out_threads_ThreadLastMessageId;
	message_count: Out_threads_ThreadMessageCount;
	size: Out_threads_ThreadSize;
	updated_at: Out_threads_ThreadUpdatedAt;
	created_at: Out_threads_ThreadCreatedAt;
} & { [key: string]: unknown };
type Out_threads_ThreadLabels = Array<string>;
type Out_threads_ThreadLastMessageId = string;
type Out_threads_ThreadMessageCount = number;
type Out_threads_ThreadPreview = string;
type Out_threads_ThreadReceivedTimestamp = string;
type Out_threads_ThreadRecipients = Array<string>;
type Out_threads_ThreadSenders = Array<string>;
type Out_threads_ThreadSentTimestamp = string;
type Out_threads_ThreadSize = number;
type Out_threads_ThreadSmartLabels = Array<string>;
type Out_threads_ThreadSubject = string;
type Out_threads_ThreadTimestamp = string;
type Out_threads_ThreadUpdatedAt = string;
type Out_threads_UpdateThreadResponse = {
	thread_id: Out_threads_ThreadId;
	labels: Out_threads_ThreadLabels;
} & { [key: string]: unknown };
type Out_webhooks_ClientId = string;
type Out_webhooks_ListWebhooksResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	webhooks: Array<Out_webhooks_WebhookItem>;
} & { [key: string]: unknown };
type Out_webhooks_Url = string;
type Out_webhooks_Webhook = {
	webhook_id: Out_webhooks_WebhookId;
	description?: Out_webhooks_WebhookDescription;
	url: Out_webhooks_Url;
	event_types?: Out_events_EventTypes;
	pod_ids?: Out_events_PodIds;
	inbox_ids?: Out_events_InboxIds;
	pod_id?: string;
	inbox_id?: string;
	enabled: boolean;
	updated_at: string;
	created_at: string;
	client_id?: Out_webhooks_ClientId;
	secret: string;
} & { [key: string]: unknown };
type Out_webhooks_WebhookDescription = string;
type Out_webhooks_WebhookHeaderNamesResponse = {
	header_names: Array<string>;
} & { [key: string]: unknown };
type Out_webhooks_WebhookId = string;
type Out_webhooks_WebhookItem = {
	webhook_id: Out_webhooks_WebhookId;
	description?: Out_webhooks_WebhookDescription;
	url: Out_webhooks_Url;
	event_types?: Out_events_EventTypes;
	pod_ids?: Out_events_PodIds;
	inbox_ids?: Out_events_InboxIds;
	pod_id?: string;
	inbox_id?: string;
	enabled: boolean;
	updated_at: string;
	created_at: string;
	client_id?: Out_webhooks_ClientId;
} & { [key: string]: unknown };
type Out_webhooks_polling_CreatePollingWebhookResponse = {
	webhook_id: Out_webhooks_WebhookId;
	client_id: Out_webhooks_polling_PollingClientId;
	event_types: Out_events_EventTypes;
	pod_ids?: Out_events_PodIds;
	inbox_ids?: Out_events_InboxIds;
	pod_id?: string;
	inbox_id?: string;
	enabled: boolean;
	updated_at: string;
	created_at: string;
	token: Out_webhooks_polling_PollingToken;
} & { [key: string]: unknown };
type Out_webhooks_polling_ListPollingWebhooksResponse = {
	count: Out_Count;
	limit?: Out_Limit;
	next_page_token?: Out_PageToken;
	polling_webhooks: Array<Out_webhooks_polling_PollingWebhook>;
} & { [key: string]: unknown };
type Out_webhooks_polling_PollingClientId = Out_webhooks_ClientId;
type Out_webhooks_polling_PollingToken = string;
type Out_webhooks_polling_PollingWebhook = {
	webhook_id: Out_webhooks_WebhookId;
	client_id: Out_webhooks_polling_PollingClientId;
	event_types: Out_events_EventTypes;
	pod_ids?: Out_events_PodIds;
	inbox_ids?: Out_events_InboxIds;
	pod_id?: string;
	inbox_id?: string;
	enabled: boolean;
	updated_at: string;
	created_at: string;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorCompletedEventResult = {
	verdict: Out_agentArmor_AgentArmorVerdict;
	reason: string;
	model: string;
	completed_at: string;
	manual_override?: Out_agentArmor_AgentArmorManualOverride;
	status: 'complete' | (string & {});
} & { [key: string]: unknown };
type Out_events_Bounce = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
	type: string;
	sub_type: string;
	recipients: Array<Out_events_Recipient>;
} & { [key: string]: unknown };
type Out_events_CalendarEventCreatedEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.created' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
} & { [key: string]: unknown };
type Out_events_CalendarEventDeletedEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.deleted' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
} & { [key: string]: unknown };
type Out_events_CalendarEventEndingEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.ending' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
	scheduled_at: string;
} & { [key: string]: unknown };
type Out_events_CalendarEventPrevious = {
	title?: string;
	description?: string;
	location?: string;
	metadata?: unknown;
	status?: Out_calendar_CalendarEventStatus;
	all_day?: boolean;
	start?: Out_calendar_WallTime;
	end?: Out_calendar_WallTime;
	timezone?: Out_calendar_IanaTimezone;
	duration_mode?: Out_calendar_DurationMode;
	recurrence?: Out_calendar_Recurrence;
	attendees?: Array<Out_calendar_Attendee>;
} & { [key: string]: unknown };
type Out_events_CalendarEventRespondedEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.responded' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
} & { [key: string]: unknown };
type Out_events_CalendarEventStartingEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.starting' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
	scheduled_at: string;
} & { [key: string]: unknown };
type Out_events_CalendarEventUpdatedEvent = {
	type: 'event' | (string & {});
	event_type: 'calendar.event.updated' | (string & {});
	event_id: Out_events_EventId;
	inbox_id: Out_inboxes_InboxId;
	calendar_event: Out_calendar_CalendarEvent;
	previous?: Out_events_CalendarEventPrevious;
} & { [key: string]: unknown };
type Out_events_Complaint = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
	type: string;
	sub_type: string;
	recipients: Array<string>;
} & { [key: string]: unknown };
type Out_events_Delivery = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
	recipients: Array<string>;
} & { [key: string]: unknown };
type Out_events_DomainVerifiedEvent = {
	type: 'event' | (string & {});
	event_type: 'domain.verified' | (string & {});
	event_id: Out_events_EventId;
	domain: Out_domains_Domain;
} & { [key: string]: unknown };
type Out_events_EventId = string;
type Out_events_MessageBouncedEvent = {
	type: 'event' | (string & {});
	event_type: 'message.bounced' | (string & {});
	event_id: Out_events_EventId;
	bounce: Out_events_Bounce;
} & { [key: string]: unknown };
type Out_events_MessageComplainedEvent = {
	type: 'event' | (string & {});
	event_type: 'message.complained' | (string & {});
	event_id: Out_events_EventId;
	complaint: Out_events_Complaint;
} & { [key: string]: unknown };
type Out_events_MessageDeliveredEvent = {
	type: 'event' | (string & {});
	event_type: 'message.delivered' | (string & {});
	event_id: Out_events_EventId;
	delivery: Out_events_Delivery;
} & { [key: string]: unknown };
type Out_events_MessageOpenedEvent = {
	type: 'event' | (string & {});
	event_type: 'message.opened' | (string & {});
	event_id: Out_events_EventId;
	open: Out_events_Open;
} & { [key: string]: unknown };
type Out_events_MessageReceivedEvent = {
	type: 'event' | (string & {});
	event_type: Out_events_MessageReceivedEventType;
	event_id: Out_events_EventId;
	message: Out_events_ReceivedMessage;
	thread: Out_threads_ThreadItem;
} & { [key: string]: unknown };
type Out_events_MessageReceivedEventType =
	| 'message.received'
	| 'message.received.spam'
	| 'message.received.blocked'
	| 'message.received.unauthenticated'
	| (string & {});
type Out_events_MessageRejectedEvent = {
	type: 'event' | (string & {});
	event_type: 'message.rejected' | (string & {});
	event_id: Out_events_EventId;
	reject: Out_events_Reject;
} & { [key: string]: unknown };
type Out_events_MessageSecurity = {
	organization_id: Out_OrganizationId;
	inbox_id: Out_inboxes_InboxId;
	message_id: Out_messages_MessageId;
	agent_armor: Out_agentArmor_AgentArmorCompletedEventResult;
} & { [key: string]: unknown };
type Out_events_MessageSecurityCompletedEvent = {
	type: 'event' | (string & {});
	event_type: 'message.security.completed' | (string & {});
	event_id: Out_events_EventId;
	message: Out_events_MessageSecurity;
} & { [key: string]: unknown };
type Out_events_MessageSecurityOverride = {
	organization_id: Out_OrganizationId;
	inbox_id: Out_inboxes_InboxId;
	message_id: Out_messages_MessageId;
	manual_override: Out_agentArmor_AgentArmorManualOverride;
} & { [key: string]: unknown };
type Out_events_MessageSecurityOverrideEvent = {
	type: 'event' | (string & {});
	event_type: 'message.security.override' | (string & {});
	event_id: Out_events_EventId;
	message: Out_events_MessageSecurityOverride;
} & { [key: string]: unknown };
type Out_events_MessageSecurityReviewEvent = {
	type: 'event' | (string & {});
	event_type: 'message.security.review' | (string & {});
	event_id: Out_events_EventId;
	message: Out_events_MessageSecurity;
} & { [key: string]: unknown };
type Out_events_MessageSentEvent = {
	type: 'event' | (string & {});
	event_type: 'message.sent' | (string & {});
	event_id: Out_events_EventId;
	send: Out_events_Send;
} & { [key: string]: unknown };
type Out_events_Open = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
} & { [key: string]: unknown };
type Out_events_ReceivedMessage = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	labels: Out_messages_MessageLabels;
	timestamp: Out_messages_MessageTimestamp;
	from: Out_messages_MessageFrom;
	reply_to?: Array<string>;
	to: Out_messages_MessageTo;
	cc?: Out_messages_MessageCc;
	bcc?: Out_messages_MessageBcc;
	subject?: Out_messages_MessageSubject;
	preview?: Out_messages_MessagePreview;
	text?: Out_messages_MessageText;
	html?: Out_messages_MessageHtml;
	extracted_text?: string;
	extracted_html?: string;
	attachments?: Out_messages_MessageAttachments;
	in_reply_to?: Out_messages_MessageInReplyTo;
	calendar_event_id?: Out_messages_MessageCalendarEventId;
	track_opens?: Out_messages_MessageTrackOpens;
	opened_at?: Out_messages_MessageOpenedAt;
	references?: Out_messages_MessageReferences;
	headers?: Out_messages_MessageHeaders;
	authentication_results?: Out_messages_MessageAuthenticationResults;
	smart_label_scores?: Out_messages_MessageSmartLabelScores;
	agent_armor?: Out_agentArmor_AgentArmorResult;
	size: Out_messages_MessageSize;
	updated_at: Out_messages_MessageUpdatedAt;
	created_at: Out_messages_MessageCreatedAt;
	body_url?: string;
	body_expires_at?: string;
} & { [key: string]: unknown };
type Out_events_Recipient = {
	address: string;
	status: string;
} & { [key: string]: unknown };
type Out_events_Reject = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
	reason: string;
} & { [key: string]: unknown };
type Out_events_Send = {
	inbox_id: Out_inboxes_InboxId;
	thread_id: Out_threads_ThreadId;
	message_id: Out_messages_MessageId;
	timestamp: Out_events_Timestamp;
	recipients: Array<string>;
} & { [key: string]: unknown };
type Out_events_Timestamp = string;
export type AgentMailEventPayloads = {
	'message.received': Out_events_MessageReceivedEvent;
	'message.receivedSpam': Out_events_MessageReceivedEvent;
	'message.receivedBlocked': Out_events_MessageReceivedEvent;
	'message.receivedUnauthenticated': Out_events_MessageReceivedEvent;
	'messageSecurity.completed': Out_events_MessageSecurityCompletedEvent;
	'messageSecurity.review': Out_events_MessageSecurityReviewEvent;
	'messageSecurity.override': Out_events_MessageSecurityOverrideEvent;
	'message.sent': Out_events_MessageSentEvent;
	'message.delivered': Out_events_MessageDeliveredEvent;
	'message.bounced': Out_events_MessageBouncedEvent;
	'message.complained': Out_events_MessageComplainedEvent;
	'message.rejected': Out_events_MessageRejectedEvent;
	'message.opened': Out_events_MessageOpenedEvent;
	'domain.verified': Out_events_DomainVerifiedEvent;
	'calendarEvent.created': Out_events_CalendarEventCreatedEvent;
	'calendarEvent.updated': Out_events_CalendarEventUpdatedEvent;
	'calendarEvent.deleted': Out_events_CalendarEventDeletedEvent;
	'calendarEvent.responded': Out_events_CalendarEventRespondedEvent;
	'calendarEvent.starting': Out_events_CalendarEventStartingEvent;
	'calendarEvent.ending': Out_events_CalendarEventEndingEvent;
};
export type AgentMailOperationInputs = {
	'accounts.get': {
		pod_id?: string;
		inbox_id?: string;
		account_id: In_accounts_AccountId;
	};
	'accounts.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'accounts.update': {
		account_id: In_accounts_AccountId;
		status?: In_accounts_UpdateAccountStatus;
	};
	'addresses.checkAvailability': {
		pod_id?: string;
		username: string;
		domain?: string;
	};
	'agent.attachHuman': {
		human_email: string;
	};
	'agent.signUp': {
		human_email?: string;
		username: string;
		source?: string;
		referrer?: string;
	};
	'agent.verify': {
		otp_code: string;
	};
	'apiKeys.create': {
		pod_id?: string;
		inbox_id?: string;
		name?: In_apiKeys_Name;
		permissions?: In_apiKeys_ApiKeyPermissions;
		client_id?: In_apiKeys_ApiKeyClientId | In_apiKeys_PublicKeyClientId;
		expires_at?: In_apiKeys_ExpiresAt;
		public_key?: In_apiKeys_PublicJwk;
	};
	'apiKeys.delete': {
		pod_id?: string;
		inbox_id?: string;
		api_key_id: In_apiKeys_ApiKeyId;
	};
	'apiKeys.get': {
		api_key_id: In_apiKeys_ApiKeyId;
	};
	'apiKeys.list': {
		pod_id?: string;
		inbox_id?: string;
		type?: In_apiKeys_ApiKeyType;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'apiKeys.update': {
		pod_id?: string;
		inbox_id?: string;
		api_key_id: In_apiKeys_ApiKeyId;
		name?: In_apiKeys_Name;
		permissions?: In_apiKeys_ApiKeyPermissions;
	};
	'apps.connect': {
		app_id: string;
		inbox_id?: In_apps_ConnectInboxId;
		accept_disclosure?: In_apiKeys_AcceptDisclosure;
	};
	'apps.get': {
		app_id: string;
	};
	'apps.list': {
		limit?: In_Limit;
		page_token?: In_PageToken;
		category?: In_apps_AppCategory;
	};
	'apps.listAccounts': {
		app_id: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'apps.search': {
		q: string;
		limit?: In_Limit;
	};
	'auditLogs.list': {
		pod_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
		after?: In_After;
		before?: In_Before;
	};
	'auth.me': { [key: string]: unknown };
	'browsers.create': {
		pod_id?: string;
		inbox_id?: string;
		duration_minutes?: In_browsers_BrowserDurationMinutes;
		stealth?: boolean;
		proxy?: boolean;
		autofill?: boolean;
	};
	'browsers.get': {
		pod_id?: string;
		inbox_id?: string;
		browser_id: In_browsers_BrowserId;
	};
	'browsers.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
		status?: In_browsers_BrowserStatus;
	};
	'browsers.update': {
		pod_id?: string;
		inbox_id?: string;
		browser_id: In_browsers_BrowserId;
		status: In_browsers_UpdateBrowserStatus;
	};
	'calendar.createEvent': {
		inbox_id: In_inboxes_InboxId;
		client_id?: string;
		title: string;
		description?: string;
		location?: string;
		metadata?: unknown;
		status?: In_calendar_CalendarEventStatus;
		all_day?: boolean;
		start: In_calendar_WallTime;
		end: In_calendar_WallTime;
		timezone?: In_calendar_IanaTimezone;
		duration_mode?: In_calendar_DurationMode;
		recurrence?: In_calendar_RecurrenceInput;
		attendees?: Array<In_calendar_Attendee>;
		send_invites?: boolean;
	};
	'calendar.deleteEvent': {
		inbox_id: In_inboxes_InboxId;
		event_id: In_calendar_CalendarEventId;
		mode?: In_calendar_InstanceMutationMode;
		send_invites?: boolean;
		if_match?: string;
		idempotency_key?: string;
	};
	'calendar.get': {
		inbox_id: In_inboxes_InboxId;
		consistency?: In_calendar_CalendarConsistency;
	};
	'calendar.getAgenda': {
		inbox_id: In_inboxes_InboxId;
		consistency?: In_calendar_CalendarConsistency;
		after?: In_calendar_WindowAfter;
		before?: In_calendar_WindowBefore;
		include_overlapping?: In_calendar_IncludeOverlapping;
		limit?: In_calendar_CalendarLimit;
		page_token?: In_PageToken;
	};
	'calendar.getEvent': {
		inbox_id: In_inboxes_InboxId;
		event_id: In_calendar_CalendarEventId;
		consistency?: In_calendar_CalendarConsistency;
	};
	'calendar.listEventInstances': {
		inbox_id: In_inboxes_InboxId;
		event_id: string;
		consistency?: In_calendar_CalendarConsistency;
		after?: In_calendar_WindowAfter;
		before?: In_calendar_WindowBefore;
		include_overlapping?: In_calendar_IncludeOverlapping;
		limit?: In_calendar_CalendarLimit;
		page_token?: In_PageToken;
	};
	'calendar.listEvents': {
		inbox_id: In_inboxes_InboxId;
		limit?: In_calendar_CalendarLimit;
		page_token?: In_PageToken;
	};
	'calendar.respondToEvent': {
		inbox_id: In_inboxes_InboxId;
		event_id: In_calendar_CalendarEventId;
		if_match?: string;
		status: In_calendar_RespondStatus;
		comment?: string;
		send_reply?: boolean;
	};
	'calendar.update': {
		inbox_id: In_inboxes_InboxId;
		if_match?: string;
		timezone: In_calendar_IanaTimezone;
	};
	'calendar.updateEvent': {
		inbox_id: In_inboxes_InboxId;
		event_id: In_calendar_CalendarEventId;
		mode?: In_calendar_InstanceMutationMode;
		if_match?: string;
		title?: string;
		description?: string | null;
		location?: string | null;
		metadata?: unknown | null;
		status?: In_calendar_CalendarEventStatus;
		all_day?: boolean;
		start?: In_calendar_WallTime;
		end?: In_calendar_WallTime;
		timezone?: In_calendar_IanaTimezone;
		duration_mode?: In_calendar_DurationMode;
		recurrence?: In_calendar_RecurrenceInput | null;
		attendees?: Array<In_calendar_Attendee>;
		send_invites?: boolean;
	};
	'credentialMcp.callTool': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		name: string;
		arguments?: { [key: string]: unknown };
	};
	'credentialMcp.getPrompt': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		name: string;
		arguments?: { [key: string]: string };
	};
	'credentialMcp.listPrompts': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		cursor?: string;
	};
	'credentialMcp.listResourceTemplates': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		cursor?: string;
	};
	'credentialMcp.listResources': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		cursor?: string;
	};
	'credentialMcp.listTools': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		cursor?: string;
	};
	'credentialMcp.readResource': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		uri: string;
	};
	'credentials.assert': {
		pod_id?: string;
		inbox_id?: string;
		origin: string;
		options: In_credentials_PublicKeyCredentialRequestOptions;
		credential_id?: In_credentials_CredentialId;
	};
	'credentials.create': {
		pod_id?: string;
		inbox_id?: string;
		type: 'password' | 'totp' | 'secret' | 'signing_key' | 'api_key' | 'oauth';
		name?: In_credentials_CredentialName;
		key?: In_credentials_CredentialKey;
		origins?: Array<In_credentials_CredentialOrigin>;
		user?: In_credentials_PasswordUser | In_credentials_TotpUser;
		password?: string;
		expires_at?: In_credentials_CredentialExpiresAt;
		seed?: string;
		otpauth_uri?: string;
		totp?: In_credentials_TotpSettings;
		value?: string;
		algorithm?: In_credentials_SigningAlgorithm;
		private_key?: string;
		auth?: In_credentials_ApiKeyAuth;
		grant_type?: In_credentials_OAuthGrantType;
		resource?: string;
		scopes?: Array<string>;
	};
	'credentials.delete': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
	};
	'credentials.get': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
	};
	'credentials.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: boolean;
		origin?: string;
		rp_id?: string;
		site?: string;
		name?: string;
	};
	'credentials.proxy': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		method?: In_credentials_ProxyMethod;
		url: string;
		headers?: { [key: string]: string };
		body?: string;
	};
	'credentials.register': {
		pod_id?: string;
		inbox_id?: string;
		name?: In_credentials_CredentialName;
		key?: In_credentials_CredentialKey;
		origin: string;
		options: In_credentials_PublicKeyCredentialCreationOptions;
	};
	'credentials.retrieve': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		origin?: string;
	};
	'credentials.rotate': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		password?: string;
		seed?: string;
		otpauth_uri?: string;
		totp?: In_credentials_TotpSettings;
		value?: string;
		private_key?: string;
		expires_at?: In_credentials_CredentialExpiresAt;
	};
	'credentials.search': {
		pod_id?: string;
		inbox_id?: string;
		q: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'credentials.sign': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		data: string;
	};
	'credentials.update': {
		pod_id?: string;
		inbox_id?: string;
		credential_id: In_credentials_CredentialId;
		oauth_client_id?: string;
		origins?: Array<In_credentials_CredentialOrigin>;
		add_origins?: Array<In_credentials_CredentialOrigin>;
		remove_origins?: Array<In_credentials_CredentialOrigin>;
		name?: In_credentials_CredentialName | null;
		user?: In_credentials_UpdateCredentialUser;
		rp?: In_credentials_UpdateCredentialRp;
		totp?: In_credentials_UpdateCredentialTotp;
		expires_at?: In_credentials_CredentialExpiresAt | null;
	};
	'domains.create': {
		pod_id?: string;
		domain: In_domains_DomainName;
		client_id?: In_domains_ClientId;
		allow_conflicting_provider?: boolean;
		feedback_enabled?: In_domains_FeedbackEnabled;
		inbound_enabled?: In_domains_InboundEnabled;
		subdomains_enabled?: In_domains_SubdomainsEnabled;
		tracking_enabled?: In_domains_TrackingEnabled;
	};
	'domains.delete': {
		pod_id?: string;
		domain_id: In_domains_DomainId;
	};
	'domains.get': {
		pod_id?: string;
		domain_id: In_domains_DomainId;
	};
	'domains.getSetupLink': {
		domain_id: In_domains_DomainId;
	};
	'domains.getZoneFile': {
		pod_id?: string;
		domain_id: In_domains_DomainId;
	};
	'domains.list': {
		pod_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
		include_organization?: In_domains_IncludeOrganization;
	};
	'domains.search': {
		pod_id?: string;
		q: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		include_organization?: In_domains_IncludeOrganization;
	};
	'domains.update': {
		pod_id?: string;
		domain_id: In_domains_DomainId;
		feedback_enabled?: In_domains_FeedbackEnabled;
		inbound_enabled?: In_domains_InboundEnabled;
		subdomains_enabled?: In_domains_SubdomainsEnabled;
		tracking_enabled?: In_domains_TrackingEnabled;
	};
	'domains.verify': {
		pod_id?: string;
		domain_id: In_domains_DomainId;
	};
	'drafts.create': {
		inbox_id: In_inboxes_InboxId;
		labels?: In_drafts_DraftLabels;
		reply_to?: In_drafts_DraftReplyTo;
		to?: In_drafts_DraftTo;
		cc?: In_drafts_DraftCc;
		bcc?: In_drafts_DraftBcc;
		subject?: In_drafts_DraftSubject;
		text?: In_drafts_DraftText;
		html?: In_drafts_DraftHtml;
		attachments?: Array<In_attachments_SendAttachment>;
		in_reply_to?: In_drafts_DraftInReplyTo;
		forward_of?: In_drafts_DraftForwardOf;
		reply_all?: In_drafts_DraftReplyAll;
		client_id?: In_drafts_DraftClientId;
	};
	'drafts.delete': {
		inbox_id: In_inboxes_InboxId;
		draft_id: In_drafts_DraftId;
	};
	'drafts.get': {
		pod_id?: string;
		inbox_id?: string;
		draft_id: In_drafts_DraftId;
	};
	'drafts.getAttachment': {
		pod_id?: string;
		inbox_id?: string;
		draft_id: In_drafts_DraftId;
		attachment_id: In_attachments_AttachmentId;
	};
	'drafts.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		labels?: In_Labels;
		before?: In_Before;
		after?: In_After;
		ascending?: In_Ascending;
	};
	'drafts.schedule': {
		inbox_id: In_inboxes_InboxId;
		draft_id: In_drafts_DraftId;
		send_at: In_drafts_DraftSendAt | null;
	};
	'drafts.send': {
		inbox_id: In_inboxes_InboxId;
		draft_id: In_drafts_DraftId;
		idempotency_key?: string;
		add_labels?: In_messages_UpdateMessageLabels;
		remove_labels?: In_messages_UpdateMessageLabels;
	};
	'drafts.update': {
		inbox_id: In_inboxes_InboxId;
		draft_id: In_drafts_DraftId;
		reply_to?: In_drafts_DraftReplyTo | null;
		to?: In_drafts_DraftTo | null;
		cc?: In_drafts_DraftCc | null;
		bcc?: In_drafts_DraftBcc | null;
		subject?: In_drafts_DraftSubject | null;
		text?: In_drafts_DraftText | null;
		html?: In_drafts_DraftHtml | null;
		add_attachments?: Array<In_attachments_SendAttachment>;
		remove_attachments?: Array<In_attachments_AttachmentId>;
		add_labels?: In_drafts_DraftLabels;
		remove_labels?: In_drafts_DraftLabels;
	};
	'events.list': {
		inbox_id: In_inboxes_InboxId;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'files.complete': {
		inbox_id: In_inboxes_InboxId;
		file_id: In_files_FileId;
	};
	'files.create': {
		inbox_id: In_inboxes_InboxId;
		path: In_files_FilePath;
		size: In_files_FileSize;
		sha256: In_files_FileSha256;
		content_type?: In_files_FileContentType;
		expires_at?: In_files_FileExpiresAt;
	};
	'files.delete': {
		inbox_id: In_inboxes_InboxId;
		file_id: In_files_FileId;
	};
	'files.get': {
		inbox_id: In_inboxes_InboxId;
		file_id: In_files_FileId;
	};
	'files.list': {
		inbox_id: In_inboxes_InboxId;
		path_prefix?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: boolean;
	};
	'forwarding.confirmVerification': {
		destination: In_forwarding_ForwardingDestination;
		code: string;
	};
	'forwarding.delete': {
		pod_id?: string;
		inbox_id?: string;
	};
	'forwarding.get': {
		pod_id?: string;
		inbox_id?: string;
	};
	'forwarding.startVerification': {
		destination: In_forwarding_ForwardingDestination;
	};
	'forwarding.update': {
		pod_id?: string;
		inbox_id?: string;
		destinations: Array<In_forwarding_ForwardingDestination>;
	};
	'inboxes.authorize': {
		inbox_id: In_inboxes_InboxId;
		auth_token: In_apiKeys_AuthToken;
		accept_disclosure?: In_apiKeys_AcceptDisclosure;
	};
	'inboxes.create': {
		pod_id?: string;
		username?: string;
		domain?: string;
		display_name?: In_inboxes_DisplayName;
		client_id?: In_inboxes_ClientId;
		status?: In_inboxes_InboxStatus;
		deactivate_at?: In_inboxes_DeactivateAt;
		signature?: In_inboxes_InboxSignature;
		metadata?: In_inboxes_Metadata;
	};
	'inboxes.delete': {
		pod_id?: string;
		inbox_id: In_inboxes_InboxId;
	};
	'inboxes.get': {
		pod_id?: string;
		inbox_id: In_inboxes_InboxId;
	};
	'inboxes.list': {
		pod_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'inboxes.search': {
		pod_id?: string;
		q: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'inboxes.update': {
		pod_id?: string;
		inbox_id: In_inboxes_InboxId;
		email?: In_inboxes_Email;
		add_aliases?: Array<string>;
		remove_aliases?: Array<string>;
		display_name?: In_inboxes_DisplayName;
		status?: In_inboxes_InboxStatus;
		deactivate_at?: In_inboxes_DeactivateAt | null;
		signature?: In_inboxes_InboxSignature | null;
		metadata?: In_inboxes_UpdateMetadata | null;
	};
	'lists.create': {
		pod_id?: string;
		inbox_id?: string;
		direction: In_lists_Direction;
		type: In_lists_ListType;
		entry: string;
		reason?: string;
	};
	'lists.delete': {
		pod_id?: string;
		inbox_id?: string;
		direction: In_lists_Direction;
		type: In_lists_ListType;
		entry: string;
	};
	'lists.get': {
		pod_id?: string;
		inbox_id?: string;
		direction: In_lists_Direction;
		type: In_lists_ListType;
		entry: string;
	};
	'lists.list': {
		pod_id?: string;
		inbox_id?: string;
		direction: In_lists_Direction;
		type: In_lists_ListType;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'messages.batchGet': {
		inbox_id: In_inboxes_InboxId;
		message_ids: In_messages_BatchGetMessagesMessageIds;
	};
	'messages.batchUpdate': {
		inbox_id: In_inboxes_InboxId;
		message_ids: In_messages_BatchUpdateMessagesMessageIds;
		add_labels?: In_messages_UpdateMessageLabels;
		remove_labels?: In_messages_UpdateMessageLabels;
	};
	'messages.delete': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
	};
	'messages.forward': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		idempotency_key?: string;
		labels?: In_messages_MessageLabels;
		reply_to?: In_messages_SendMessageReplyTo;
		to?: In_messages_SendMessageTo;
		cc?: In_messages_SendMessageCc;
		bcc?: In_messages_SendMessageBcc;
		subject?: In_messages_MessageSubject;
		text?: In_messages_MessageText;
		html?: In_messages_MessageHtml;
		attachments?: In_messages_SendMessageAttachments;
		headers?: In_messages_SendMessageHeaders;
		track_opens?: In_messages_TrackOpens;
	};
	'messages.get': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
	};
	'messages.getAttachment': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		attachment_id: In_attachments_AttachmentId;
	};
	'messages.getRaw': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
	};
	'messages.list': {
		inbox_id: In_inboxes_InboxId;
		limit?: In_Limit;
		page_token?: In_PageToken;
		labels?: In_Labels;
		before?: In_Before;
		after?: In_After;
		ascending?: In_Ascending;
		include_spam?: In_IncludeSpam;
		include_blocked?: In_IncludeBlocked;
		include_unauthenticated?: In_IncludeUnauthenticated;
		include_trash?: In_IncludeTrash;
		from?: Array<string>;
		to?: Array<string>;
		subject?: Array<string>;
	};
	'messages.releaseHeldMessage': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		reason: string;
	};
	'messages.reply': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		idempotency_key?: string;
		labels?: In_messages_MessageLabels;
		reply_to?: In_messages_SendMessageReplyTo;
		to?: In_messages_SendMessageTo;
		cc?: In_messages_SendMessageCc;
		bcc?: In_messages_SendMessageBcc;
		reply_all?: In_messages_ReplyAll;
		text?: In_messages_MessageText;
		html?: In_messages_MessageHtml;
		attachments?: In_messages_SendMessageAttachments;
		headers?: In_messages_SendMessageHeaders;
		track_opens?: In_messages_TrackOpens;
	};
	'messages.replyAll': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		idempotency_key?: string;
		labels?: In_messages_MessageLabels;
		reply_to?: In_messages_SendMessageReplyTo;
		text?: In_messages_MessageText;
		html?: In_messages_MessageHtml;
		attachments?: In_messages_SendMessageAttachments;
		headers?: In_messages_SendMessageHeaders;
		track_opens?: In_messages_TrackOpens;
	};
	'messages.search': {
		inbox_id: In_inboxes_InboxId;
		q: In_Query;
		limit?: In_Limit;
		page_token?: In_PageToken;
		before?: In_Before;
		after?: In_After;
	};
	'messages.send': {
		inbox_id: In_inboxes_InboxId;
		idempotency_key?: string;
		labels?: In_messages_MessageLabels;
		reply_to?: In_messages_SendMessageReplyTo;
		to?: In_messages_SendMessageTo;
		cc?: In_messages_SendMessageCc;
		bcc?: In_messages_SendMessageBcc;
		subject?: In_messages_MessageSubject;
		text?: In_messages_MessageText;
		html?: In_messages_MessageHtml;
		attachments?: In_messages_SendMessageAttachments;
		headers?: In_messages_SendMessageHeaders;
		track_opens?: In_messages_TrackOpens;
	};
	'messages.sendAgentArmorFeedback': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		feedback: In_agentArmor_AgentArmorFeedbackValue;
		notes?: string;
	};
	'messages.update': {
		inbox_id: In_inboxes_InboxId;
		message_id: In_messages_MessageId;
		add_labels?: In_messages_UpdateMessageLabels;
		remove_labels?: In_messages_UpdateMessageLabels;
	};
	'metrics.queryEvents': {
		pod_id?: string;
		inbox_id?: string;
		event_types?: In_metrics_MetricEventTypes;
		start?: In_metrics_Start;
		end?: In_metrics_End;
		period?: In_metrics_Period;
		limit?: In_metrics_MetricLimit;
		descending?: In_metrics_Descending;
	};
	'metrics.queryRates': {
		pod_id?: string;
		inbox_id?: string;
		rate_types?: In_metrics_RateTypes;
		start?: In_metrics_Start;
		end?: In_metrics_End;
		period?: In_metrics_RatePeriod;
		window?: In_metrics_Window;
		limit?: In_metrics_MetricLimit;
		descending?: In_metrics_Descending;
	};
	'metrics.queryUsage': {
		pod_id?: string;
		inbox_id?: string;
		usage_types?: In_metrics_UsageTypes;
		start?: In_metrics_Start;
		end?: In_metrics_End;
		period?: In_metrics_Period;
		limit?: In_metrics_MetricLimit;
		descending?: In_metrics_Descending;
	};
	'organizations.get': { [key: string]: unknown };
	'organizations.getLabs': { [key: string]: unknown };
	'organizations.joinLabs': { [key: string]: unknown };
	'pods.create': {
		name?: In_pods_Name;
		client_id?: In_pods_ClientId;
	};
	'pods.delete': {
		pod_id: In_pods_PodId;
	};
	'pods.get': {
		pod_id: In_pods_PodId;
	};
	'pods.list': {
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'pods.search': {
		q: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'pollingWebhooks.create': {
		pod_id?: string;
		inbox_id?: string;
		client_id: In_webhooks_polling_PollingClientId;
		event_types: In_webhooks_CreateWebhookEventTypes;
		inbox_ids?: In_events_InboxIds;
		pod_ids?: In_events_PodIds;
	};
	'pollingWebhooks.delete': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
	};
	'pollingWebhooks.get': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
	};
	'pollingWebhooks.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'pollingWebhooks.update': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
		enabled?: boolean;
	};
	'smartLabels.delete': {
		pod_id?: string;
		inbox_id?: string;
	};
	'smartLabels.get': {
		pod_id?: string;
		inbox_id?: string;
	};
	'smartLabels.update': {
		pod_id?: string;
		inbox_id?: string;
		smart_labels: Array<In_smartLabels_SmartLabelInput>;
	};
	'threads.delete': {
		pod_id?: string;
		inbox_id?: string;
		thread_id: In_threads_ThreadId;
	};
	'threads.get': {
		pod_id?: string;
		inbox_id?: string;
		thread_id: In_threads_ThreadId;
		limit?: In_Limit;
		page_token?: In_PageToken;
	};
	'threads.getAttachment': {
		pod_id?: string;
		inbox_id?: string;
		thread_id: In_threads_ThreadId;
		attachment_id: In_attachments_AttachmentId;
	};
	'threads.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		labels?: In_Labels;
		before?: In_Before;
		after?: In_After;
		ascending?: In_Ascending;
		include_spam?: In_IncludeSpam;
		include_blocked?: In_IncludeBlocked;
		include_unauthenticated?: In_IncludeUnauthenticated;
		include_trash?: In_IncludeTrash;
		senders?: Array<string>;
		recipients?: Array<string>;
		subject?: Array<string>;
	};
	'threads.search': {
		pod_id?: string;
		inbox_id?: string;
		q: In_Query;
		limit?: In_Limit;
		page_token?: In_PageToken;
		before?: In_Before;
		after?: In_After;
	};
	'threads.update': {
		pod_id?: string;
		inbox_id?: string;
		thread_id: In_threads_ThreadId;
		add_labels?: Array<string>;
		remove_labels?: Array<string>;
	};
	'webhooks.create': {
		pod_id?: string;
		inbox_id?: string;
		url: In_webhooks_Url;
		event_types: In_webhooks_CreateWebhookEventTypes;
		client_id?: In_webhooks_ClientId;
		description?: In_webhooks_WebhookDescription;
		headers?: In_webhooks_WebhookHeaders;
		inbox_ids?: In_events_InboxIds;
		pod_ids?: In_events_PodIds;
	};
	'webhooks.delete': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
	};
	'webhooks.get': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
	};
	'webhooks.getHeaders': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
	};
	'webhooks.list': {
		pod_id?: string;
		inbox_id?: string;
		limit?: In_Limit;
		page_token?: In_PageToken;
		ascending?: In_Ascending;
	};
	'webhooks.rotateSecret': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
		idempotency_key?: string;
		grace_period_seconds?: number;
	};
	'webhooks.update': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
		url?: In_webhooks_Url;
		description?: In_webhooks_WebhookDescription | null;
		event_types?: In_webhooks_UpdateWebhookEventTypes;
		enabled?: boolean;
		add_inbox_ids?: In_events_InboxIds;
		remove_inbox_ids?: In_events_InboxIds;
		add_pod_ids?: In_events_PodIds;
		remove_pod_ids?: In_events_PodIds;
	};
	'webhooks.updateHeaders': {
		pod_id?: string;
		inbox_id?: string;
		webhook_id: In_webhooks_WebhookId;
		headers?: In_webhooks_WebhookHeaders;
		remove_headers?: Array<string>;
	};
};
export type AgentMailOperationOutputs = {
	'accounts.get': Out_accounts_Account;
	'accounts.list': Out_accounts_ListAccountsResponse;
	'accounts.update': Out_accounts_Account;
	'addresses.checkAvailability': Out_addresses_AddressAvailability;
	'agent.attachHuman': Out_agent_AgentAttachHumanResponse;
	'agent.signUp': Out_agent_AgentSignupResponse;
	'agent.verify': Out_agent_AgentVerifyResponse;
	'apiKeys.create':
		| Out_apiKeys_CreateApiKeyResult
		| Out_apiKeys_CreateApiKeyResponse;
	'apiKeys.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'apiKeys.get': Out_apiKeys_ApiKey;
	'apiKeys.list': Out_apiKeys_ListApiKeysResponse;
	'apiKeys.update': Out_apiKeys_ApiKey;
	'apps.connect': Out_apps_ConnectAccepted;
	'apps.get': Out_apps_App;
	'apps.list': Out_apps_ListAppsResponse;
	'apps.listAccounts': Out_apps_ListAppAccountsResponse;
	'apps.search': Out_apps_SearchAppsResponse;
	'auditLogs.list': Out_auditLogs_ListAuditLogsResponse;
	'auth.me': Out_auth_Identity;
	'browsers.create': Out_browsers_Browser;
	'browsers.get': Out_browsers_Browser;
	'browsers.list': Out_browsers_ListBrowsersResponse;
	'browsers.update': Out_browsers_BrowserItem;
	'calendar.createEvent': Out_calendar_CalendarEventMutationResponse;
	'calendar.deleteEvent': Out_calendar_DeleteCalendarEventResponse;
	'calendar.get': Out_calendar_Calendar;
	'calendar.getAgenda': Out_calendar_ListCalendarEventsResponse;
	'calendar.getEvent': Out_calendar_CalendarEvent;
	'calendar.listEventInstances': Out_calendar_ListCalendarEventsResponse;
	'calendar.listEvents': Out_calendar_ListCalendarEventsResponse;
	'calendar.respondToEvent': Out_calendar_CalendarEventMutationResponse;
	'calendar.update': Out_calendar_Calendar;
	'calendar.updateEvent': Out_calendar_CalendarEventMutationResponse;
	'credentialMcp.callTool': Out_credentials_CallMcpToolResponse;
	'credentialMcp.getPrompt': Out_credentials_GetMcpPromptResponse;
	'credentialMcp.listPrompts': Out_credentials_ListMcpPromptsResponse;
	'credentialMcp.listResourceTemplates': Out_credentials_ListMcpResourceTemplatesResponse;
	'credentialMcp.listResources': Out_credentials_ListMcpResourcesResponse;
	'credentialMcp.listTools': Out_credentials_ListMcpToolsResponse;
	'credentialMcp.readResource': Out_credentials_ReadMcpResourceResponse;
	'credentials.assert': Out_credentials_AssertCredentialResponse;
	'credentials.create': Out_credentials_Credential;
	'credentials.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'credentials.get': Out_credentials_Credential;
	'credentials.list': Out_credentials_ListCredentialsResponse;
	'credentials.proxy': Out_credentials_ProxyCredentialResponse;
	'credentials.register': Out_credentials_RegisterPasskeyResponse;
	'credentials.retrieve': Out_credentials_RetrieveCredentialResponse;
	'credentials.rotate': Out_credentials_Credential;
	'credentials.search': Out_credentials_ListCredentialsResponse;
	'credentials.sign': Out_credentials_SignCredentialResponse;
	'credentials.update': Out_credentials_Credential;
	'domains.create': Out_domains_Domain;
	'domains.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'domains.get': Out_domains_Domain;
	'domains.getSetupLink': Out_domains_GetSetupLinkResponse;
	'domains.getZoneFile': {
		text?: string;
	} & { [key: string]: unknown };
	'domains.list': Out_domains_ListDomainsResponse;
	'domains.search': Out_domains_ListDomainsResponse;
	'domains.update': Out_domains_Domain;
	'domains.verify': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'drafts.create': Out_drafts_Draft;
	'drafts.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'drafts.get': Out_drafts_Draft;
	'drafts.getAttachment': Out_attachments_AttachmentResponse;
	'drafts.list': Out_drafts_ListDraftsResponse;
	'drafts.schedule': Out_drafts_Draft;
	'drafts.send': Out_messages_SendMessageResponse;
	'drafts.update': Out_drafts_Draft;
	'events.list': Out_inboxEvents_ListInboxEventsResponse;
	'files.complete': Out_files_File;
	'files.create': Out_files_CreateFileResponse;
	'files.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'files.get': Out_files_File;
	'files.list': Out_files_ListFilesResponse;
	'forwarding.confirmVerification': Out_forwarding_ForwardingVerificationConfirmed;
	'forwarding.delete': Out_forwarding_Forwarding;
	'forwarding.get': Out_forwarding_Forwarding;
	'forwarding.startVerification': Out_forwarding_ForwardingVerificationStarted;
	'forwarding.update': Out_forwarding_UpdateForwardingResponse;
	'inboxes.authorize': Out_inboxes_AuthorizeInboxResponse;
	'inboxes.create': Out_inboxes_Inbox;
	'inboxes.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'inboxes.get': Out_inboxes_Inbox;
	'inboxes.list': Out_inboxes_ListInboxesResponse;
	'inboxes.search': Out_inboxes_SearchInboxesResponse;
	'inboxes.update': Out_inboxes_Inbox;
	'lists.create': Out_lists_ListEntry | Out_lists_PodListEntry;
	'lists.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'lists.get': Out_lists_ListEntry | Out_lists_PodListEntry;
	'lists.list':
		| Out_lists_ListListEntriesResponse
		| Out_lists_PodListListEntriesResponse;
	'messages.batchGet': Out_messages_BatchGetMessagesResponse;
	'messages.batchUpdate': Out_messages_BatchUpdateMessagesResponse;
	'messages.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'messages.forward': Out_messages_SendMessageResponse;
	'messages.get': Out_messages_Message;
	'messages.getAttachment': Out_attachments_AttachmentResponse;
	'messages.getRaw': Out_messages_RawMessageResponse;
	'messages.list': Out_messages_ListMessagesResponse;
	'messages.releaseHeldMessage': Out_agentArmor_ReleaseAgentArmorMessageResponse;
	'messages.reply': Out_messages_SendMessageResponse;
	'messages.replyAll': Out_messages_SendMessageResponse;
	'messages.search': Out_messages_SearchMessagesResponse;
	'messages.send': Out_messages_SendMessageResponse;
	'messages.sendAgentArmorFeedback': Out_agentArmor_AgentArmorFeedback;
	'messages.update': Out_messages_UpdateMessageResponse;
	'metrics.queryEvents': Out_metrics_QueryMetricsResponse;
	'metrics.queryRates': Out_metrics_QueryRatesResponse;
	'metrics.queryUsage': Out_metrics_QueryUsageResponse;
	'organizations.get': Out_organizations_Organization;
	'organizations.getLabs': Out_organizations_OrganizationLabs;
	'organizations.joinLabs': Out_organizations_OrganizationLabs;
	'pods.create': Out_pods_Pod;
	'pods.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'pods.get': Out_pods_Pod;
	'pods.list': Out_pods_ListPodsResponse;
	'pods.search': Out_pods_ListPodsResponse;
	'pollingWebhooks.create': Out_webhooks_polling_CreatePollingWebhookResponse;
	'pollingWebhooks.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'pollingWebhooks.get': Out_webhooks_polling_PollingWebhook;
	'pollingWebhooks.list': Out_webhooks_polling_ListPollingWebhooksResponse;
	'pollingWebhooks.update': Out_webhooks_polling_PollingWebhook;
	'smartLabels.delete': Out_smartLabels_SmartLabels;
	'smartLabels.get': Out_smartLabels_SmartLabels;
	'smartLabels.update': Out_smartLabels_SmartLabels;
	'threads.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'threads.get': Out_threads_Thread;
	'threads.getAttachment': Out_attachments_AttachmentResponse;
	'threads.list': Out_threads_ListThreadsResponse;
	'threads.search': Out_threads_SearchThreadsResponse;
	'threads.update': Out_threads_UpdateThreadResponse;
	'webhooks.create': Out_webhooks_Webhook;
	'webhooks.delete': {
		ok?: boolean;
	} & { [key: string]: unknown };
	'webhooks.get': Out_webhooks_Webhook;
	'webhooks.getHeaders': Out_webhooks_WebhookHeaderNamesResponse;
	'webhooks.list': Out_webhooks_ListWebhooksResponse;
	'webhooks.rotateSecret': Out_webhooks_Webhook;
	'webhooks.update': Out_webhooks_Webhook;
	'webhooks.updateHeaders': {
		ok?: boolean;
	} & { [key: string]: unknown };
};
export type AgentMailOperationId = keyof AgentMailOperationInputs;
