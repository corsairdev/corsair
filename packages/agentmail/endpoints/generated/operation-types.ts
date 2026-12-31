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
	account_id?: Out_accounts_AccountId | null;
	app_id?: Out_apps_AppId | null;
	app_name?: string | null;
	inbox_id?: Out_inboxes_InboxId | null;
	pod_id?: Out_pods_PodId | null;
	organization_id?: Out_OrganizationId | null;
	first_signed_in_at?: string | null;
	last_signed_in_at?: string | null;
	sign_in_count?: number | null;
	status?: Out_accounts_AccountStatus | null;
	disabled_at?: string | null;
} & { [key: string]: unknown };
type Out_accounts_AccountId = string;
type Out_accounts_AccountStatus = 'disabled' | (string & {});
type Out_accounts_ListAccountsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	accounts?: Array<Out_accounts_Account> | null;
} & { [key: string]: unknown };
type Out_addresses_AddressAvailability = {
	available?: boolean | null;
	suggestions?: Array<string> | null;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorFeedback = {
	feedback_id?: string | null;
	feedback?: Out_agentArmor_AgentArmorFeedbackValue | null;
	notes?: string | null;
	actor?: Out_agentArmor_AgentArmorFeedbackActor | null;
	original_verdict?: Out_agentArmor_AgentArmorVerdict | null;
	model?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorFeedbackActor =
	| ({
			kind?: 'api_key' | (string & {}) | null;
			api_key_id?: string | null;
	  } & { [key: string]: unknown })
	| ({
			kind?: 'console' | (string & {}) | null;
	  } & { [key: string]: unknown });
type Out_agentArmor_AgentArmorFeedbackValue =
	| 'correct_review'
	| 'incorrect_review'
	| 'missed_threat'
	| 'legitimate_agent_instruction'
	| 'spam_or_phishing'
	| (string & {});
type Out_agentArmor_AgentArmorManualOverride = {
	override_id?: string | null;
	actor?: Out_agentArmor_AgentArmorReleaseActor | null;
	reason?: string | null;
	original_verdict?: 'review' | (string & {}) | null;
	released_at?: string | null;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorReleaseActor =
	| ({
			kind?: 'api_key' | (string & {}) | null;
			api_key_id?: string | null;
	  } & { [key: string]: unknown })
	| ({
			kind?: 'console' | (string & {}) | null;
	  } & { [key: string]: unknown });
type Out_agentArmor_AgentArmorResult =
	| ({
			status?: 'pending' | (string & {}) | null;
			started_at?: string | null;
			deadline_at?: string | null;
	  } & { [key: string]: unknown })
	| ({
			status?: 'complete' | (string & {}) | null;
			verdict?: Out_agentArmor_AgentArmorVerdict | null;
			reason?: string | null;
			model?: string | null;
			completed_at?: string | null;
			manual_override?: Out_agentArmor_AgentArmorManualOverride | null;
	  } & { [key: string]: unknown })
	| ({
			status?: 'unavailable' | (string & {}) | null;
			unavailable_reason?: Out_agentArmor_AgentArmorUnavailableReason | null;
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
	manual_override?: Out_agentArmor_AgentArmorManualOverride | null;
} & { [key: string]: unknown };
type Out_agent_AgentAttachHumanResponse = {
	human_email?: string | null;
	instructions?: string | null;
} & { [key: string]: unknown };
type Out_agent_AgentSignupResponse = {
	organization_id?: string | null;
	inbox_id?: string | null;
	api_key?: string | null;
} & { [key: string]: unknown };
type Out_agent_AgentVerifyResponse = {
	verified?: boolean | null;
} & { [key: string]: unknown };
type Out_apiKeys_ApiKey =
	| Out_apiKeys_BearerApiKey
	| Out_apiKeys_PublicKeyCredential;
type Out_apiKeys_ApiKeyClientId = string;
type Out_apiKeys_ApiKeyCreator = {
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	browser_id?: string | null;
	oauth_client_id?: string | null;
} & { [key: string]: unknown };
type Out_apiKeys_ApiKeyId = string;
type Out_apiKeys_ApiKeyPermissions = {
	inbox_read?: boolean | null;
	inbox_create?: boolean | null;
	inbox_update?: boolean | null;
	inbox_delete?: boolean | null;
	message_read?: boolean | null;
	message_reply?: boolean | null;
	message_send?: boolean | null;
	message_update?: boolean | null;
	message_delete?: boolean | null;
	agent_armor_release?: boolean | null;
	label_spam_read?: boolean | null;
	label_blocked_read?: boolean | null;
	label_unauthenticated_read?: boolean | null;
	label_trash_read?: boolean | null;
	draft_read?: boolean | null;
	draft_create?: boolean | null;
	draft_update?: boolean | null;
	draft_delete?: boolean | null;
	draft_send?: boolean | null;
	webhook_read?: boolean | null;
	webhook_create?: boolean | null;
	webhook_update?: boolean | null;
	webhook_delete?: boolean | null;
	domain_read?: boolean | null;
	domain_create?: boolean | null;
	domain_update?: boolean | null;
	domain_delete?: boolean | null;
	list_entry_read?: boolean | null;
	list_entry_create?: boolean | null;
	list_entry_delete?: boolean | null;
	metrics_read?: boolean | null;
	audit_log_read?: boolean | null;
	api_key_read?: boolean | null;
	api_key_create?: boolean | null;
	api_key_update?: boolean | null;
	api_key_delete?: boolean | null;
	app_connect?: boolean | null;
	app_share_owner?: boolean | null;
	account_update?: boolean | null;
	pod_read?: boolean | null;
	pod_create?: boolean | null;
	pod_update?: boolean | null;
	pod_delete?: boolean | null;
	calendar_read?: boolean | null;
	calendar_update?: boolean | null;
	calendar_event_read?: boolean | null;
	calendar_event_create?: boolean | null;
	calendar_event_update?: boolean | null;
	calendar_event_delete?: boolean | null;
	file_read?: boolean | null;
	file_create?: boolean | null;
	file_update?: boolean | null;
	file_delete?: boolean | null;
	credential_read?: boolean | null;
	credential_create?: boolean | null;
	credential_update?: boolean | null;
	credential_delete?: boolean | null;
	credential_retrieve?: boolean | null;
	credential_use?: boolean | null;
	browser_read?: boolean | null;
	browser_create?: boolean | null;
	browser_update?: boolean | null;
} & { [key: string]: unknown };
type Out_apiKeys_BearerApiKey = {
	type?: 'bearer' | (string & {}) | null;
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	client_id?: Out_apiKeys_ApiKeyClientId | null;
	prefix?: Out_apiKeys_Prefix | null;
	name?: Out_apiKeys_Name | null;
	pod_id?: Out_apiKeys_PodScopeId | null;
	inbox_id?: Out_apiKeys_InboxScopeId | null;
	used_at?: Out_apiKeys_UsedAt | null;
	permissions?: Out_apiKeys_ApiKeyPermissions | null;
	created_at?: Out_apiKeys_CreatedAt | null;
	updated_at?: Out_apiKeys_UpdatedAt | null;
	expires_at?: Out_apiKeys_ExpiresAt | null;
} & { [key: string]: unknown };
type Out_apiKeys_CreateApiKeyResponse = {
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	client_id?: Out_apiKeys_ApiKeyClientId | null;
	api_key?: string | null;
	prefix?: Out_apiKeys_Prefix | null;
	name?: Out_apiKeys_Name | null;
	pod_id?: Out_apiKeys_PodScopeId | null;
	inbox_id?: Out_apiKeys_InboxScopeId | null;
	permissions?: Out_apiKeys_ApiKeyPermissions | null;
	created_at?: Out_apiKeys_CreatedAt | null;
	expires_at?: Out_apiKeys_ExpiresAt | null;
} & { [key: string]: unknown };
type Out_apiKeys_CreateApiKeyResult =
	| Out_apiKeys_CreateApiKeyResponse
	| Out_apiKeys_PublicKeyCredential;
type Out_apiKeys_CreatedAt = string;
type Out_apiKeys_ExpiresAt = string;
type Out_apiKeys_InboxScopeId = string;
type Out_apiKeys_ListApiKeysResponse = {
	count?: Out_Count | null;
	next_page_token?: Out_PageToken | null;
	api_keys?: Array<Out_apiKeys_ApiKey> | null;
} & { [key: string]: unknown };
type Out_apiKeys_Name = string;
type Out_apiKeys_PodScopeId = string;
type Out_apiKeys_Prefix = string;
type Out_apiKeys_PublicJwk = {
	kty?: 'EC' | (string & {}) | null;
	crv?: 'P-256' | (string & {}) | null;
	x?: Out_apiKeys_PublicJwkCoordinate | null;
	y?: Out_apiKeys_PublicJwkCoordinate | null;
} & { [key: string]: unknown };
type Out_apiKeys_PublicJwkCoordinate = string;
type Out_apiKeys_PublicKeyClientId = string;
type Out_apiKeys_PublicKeyCredential = {
	type?: 'public_key' | (string & {}) | null;
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	client_id?: Out_apiKeys_PublicKeyClientId | null;
	name?: Out_apiKeys_Name | null;
	public_key?: Out_apiKeys_PublicKeyMaterial | null;
	pod_id?: Out_apiKeys_PodScopeId | null;
	inbox_id?: Out_apiKeys_InboxScopeId | null;
	status?: Out_apiKeys_PublicKeyStatus | null;
	used_at?: Out_apiKeys_UsedAt | null;
	permissions?: Out_apiKeys_ApiKeyPermissions | null;
	created_by?: Out_apiKeys_ApiKeyCreator | null;
	created_at?: Out_apiKeys_CreatedAt | null;
	updated_at?: Out_apiKeys_UpdatedAt | null;
	expires_at?: Out_apiKeys_ExpiresAt | null;
} & { [key: string]: unknown };
type Out_apiKeys_PublicKeyMaterial = {
	jwk?: Out_apiKeys_PublicJwk | null;
	fingerprint?: string | null;
} & { [key: string]: unknown };
type Out_apiKeys_PublicKeyStatus = 'pending' | 'active' | (string & {});
type Out_apiKeys_UpdatedAt = string;
type Out_apiKeys_UsedAt = string;
type Out_apps_App = {
	app_id?: Out_apps_AppId | null;
	slug?: string | null;
	name?: string | null;
	updated_at?: string | null;
	description?: string | null;
	logo_url?: string | null;
	terms_url?: string | null;
	privacy_url?: string | null;
	categories?: Array<Out_apps_AppCategory> | null;
	owner_signup_limit?: number | null;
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
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	magic_url?: Out_apps_MagicUrl | null;
	expires_at?: Out_apiKeys_ExpiresAt | null;
} & { [key: string]: unknown };
type Out_apps_ListAppAccountsResponse = {
	app?: Out_apps_App | null;
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	accounts?: Array<Out_accounts_Account> | null;
} & { [key: string]: unknown };
type Out_apps_ListAppsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	apps?: Array<Out_apps_App> | null;
} & { [key: string]: unknown };
type Out_apps_MagicUrl = string;
type Out_apps_SearchAppsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	apps?: Array<Out_apps_App> | null;
} & { [key: string]: unknown };
type Out_attachments_Attachment = {
	attachment_id?: Out_attachments_AttachmentId | null;
	filename?: Out_attachments_AttachmentFilename | null;
	size?: Out_attachments_AttachmentSize | null;
	content_type?: Out_attachments_AttachmentContentType | null;
	content_disposition?: Out_attachments_AttachmentContentDisposition | null;
	content_id?: Out_attachments_AttachmentContentId | null;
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
	attachment_id?: Out_attachments_AttachmentId | null;
	filename?: Out_attachments_AttachmentFilename | null;
	size?: Out_attachments_AttachmentSize | null;
	content_type?: Out_attachments_AttachmentContentType | null;
	content_disposition?: Out_attachments_AttachmentContentDisposition | null;
	content_id?: Out_attachments_AttachmentContentId | null;
	download_url?: string | null;
	text_url?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_attachments_AttachmentSize = number;
type Out_auditLogs_AuditLog = {
	event_id?: Out_auditLogs_AuditLogEventId | null;
	occurred_at?: string | null;
	action?: string | null;
	actor?: Out_auditLogs_AuditLogActor | null;
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	targets?: Array<Out_auditLogs_AuditLogTarget> | null;
	changes?: Out_auditLogs_AuditLogChanges | null;
	request?: Out_auditLogs_AuditLogRequest | null;
	error?: Out_auditLogs_AuditLogError | null;
	use?: Out_auditLogs_AuditLogUse | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogActor = {
	type?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogChangeValue = boolean | string;
type Out_auditLogs_AuditLogChangeValues = {
	[key: string]: Out_auditLogs_AuditLogChangeValue | null;
};
type Out_auditLogs_AuditLogChanges = {
	fields?: Array<string> | null;
	values?: Out_auditLogs_AuditLogChangeValues | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogError = {
	name?: Out_ErrorName | null;
	message?: Out_ErrorMessage | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogEventId = string;
type Out_auditLogs_AuditLogRequest = {
	request_id?: string | null;
	ip?: string | null;
	user_agent?: string | null;
	route?: string | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogTarget = {
	type?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_auditLogs_AuditLogUse = {
	action?: string | null;
	origin?: string | null;
	autofill?: boolean | null;
} & { [key: string]: unknown };
type Out_auditLogs_ListAuditLogsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	has_more?: boolean | null;
	next_page_token?: Out_PageToken | null;
	audit_logs?: Array<Out_auditLogs_AuditLog> | null;
} & { [key: string]: unknown };
type Out_auth_Identity = {
	scope_type?: Out_auth_ScopeType | null;
	scope_id?: string | null;
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	api_key_id?: string | null;
	permissions?: Array<string> | null;
} & { [key: string]: unknown };
type Out_auth_ScopeType = 'organization' | 'pod' | 'inbox' | (string & {});
type Out_browsers_Browser = {
	browser_id?: Out_browsers_BrowserId | null;
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	status?: Out_browsers_BrowserStatus | null;
	stealth?: boolean | null;
	proxy?: boolean | null;
	autofill?: boolean | null;
	created_at?: string | null;
	expires_at?: string | null;
	stopped_at?: string | null;
	cdp_url?: string | null;
	live_url?: string | null;
	extension_url?: string | null;
} & { [key: string]: unknown };
type Out_browsers_BrowserId = string;
type Out_browsers_BrowserItem = {
	browser_id?: Out_browsers_BrowserId | null;
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	status?: Out_browsers_BrowserStatus | null;
	stealth?: boolean | null;
	proxy?: boolean | null;
	autofill?: boolean | null;
	created_at?: string | null;
	expires_at?: string | null;
	stopped_at?: string | null;
} & { [key: string]: unknown };
type Out_browsers_BrowserStatus =
	| 'starting'
	| 'active'
	| 'stopped'
	| 'expired'
	| (string & {});
type Out_browsers_ListBrowsersResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	browsers?: Array<Out_browsers_BrowserItem> | null;
} & { [key: string]: unknown };
type Out_calendar_Attendee = {
	email?: string | null;
	name?: string | null;
	status?: Out_calendar_AttendeeStatus | null;
	role?: Out_calendar_AttendeeRole | null;
	comment?: string | null;
	responded_at?: string | null;
} & { [key: string]: unknown };
type Out_calendar_AttendeeRole = 'required' | 'optional' | (string & {});
type Out_calendar_AttendeeStatus =
	| 'needs_action'
	| 'accepted'
	| 'declined'
	| 'tentative'
	| (string & {});
type Out_calendar_Calendar = {
	inbox_id?: Out_inboxes_InboxId | null;
	timezone?: Out_calendar_IanaTimezone | null;
	event_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	etag?: string | null;
} & { [key: string]: unknown };
type Out_calendar_CalendarEvent = {
	event_id?: Out_calendar_CalendarEventId | null;
	kind?: Out_calendar_CalendarEventKind | null;
	series_id?: string | null;
	original_start?: Out_calendar_WallTime | null;
	original_start_at?: string | null;
	is_exception?: boolean | null;
	title?: string | null;
	description?: string | null;
	location?: string | null;
	metadata?: unknown | null;
	status?: Out_calendar_CalendarEventStatus | null;
	all_day?: boolean | null;
	start?: Out_calendar_WallTime | null;
	end?: Out_calendar_WallTime | null;
	timezone?: Out_calendar_IanaTimezone | null;
	duration_mode?: Out_calendar_DurationMode | null;
	duration_value?: number | null;
	start_at?: string | null;
	end_at?: string | null;
	recurrence?: Out_calendar_Recurrence | null;
	attendees?: Array<Out_calendar_Attendee> | null;
	attendee_count?: number | null;
	response_status?: Out_calendar_AttendeeStatus | null;
	uid?: string | null;
	sequence?: number | null;
	source?: Out_calendar_CalendarEventSource | null;
	organizer_email?: string | null;
	origin_message_id?: string | null;
	resource_revision?: Out_calendar_ResourceRevision | null;
	created_at?: string | null;
	updated_at?: string | null;
	etag?: string | null;
} & { [key: string]: unknown };
type Out_calendar_CalendarEventId = string;
type Out_calendar_CalendarEventKind =
	| 'single'
	| 'series'
	| 'instance'
	| (string & {});
type Out_calendar_CalendarEventMutationResponse = {
	event?: Out_calendar_CalendarEvent | null;
	operation_id?: Out_calendar_OperationId | null;
} & { [key: string]: unknown };
type Out_calendar_CalendarEventSource = 'api' | 'email' | (string & {});
type Out_calendar_CalendarEventStatus =
	| 'confirmed'
	| 'tentative'
	| 'cancelled'
	| (string & {});
type Out_calendar_DeleteCalendarEventResponse = {
	deletion_id?: Out_calendar_DeletionId | null;
	event?: Out_calendar_CalendarEvent | null;
	operation_id?: Out_calendar_OperationId | null;
} & { [key: string]: unknown };
type Out_calendar_DeletionId = string;
type Out_calendar_DurationMode = 'nominal' | 'exact' | (string & {});
type Out_calendar_IanaTimezone = string;
type Out_calendar_ListCalendarEventsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	events?: Array<Out_calendar_CalendarEvent> | null;
} & { [key: string]: unknown };
type Out_calendar_OperationId = string;
type Out_calendar_Recurrence = {
	rule?: string | null;
	exdates?: Array<Out_calendar_WallTime> | null;
	rdates?: Array<Out_calendar_RecurrenceDate> | null;
	truncate_before?: Out_calendar_WallTime | null;
} & { [key: string]: unknown };
type Out_calendar_RecurrenceDate =
	| Out_calendar_WallTime
	| Out_calendar_RecurrencePeriod;
type Out_calendar_RecurrencePeriod = {
	start?: Out_calendar_WallTime | null;
	end?: Out_calendar_WallTime | null;
	duration?: string | null;
} & { [key: string]: unknown };
type Out_calendar_ResourceRevision = number;
type Out_calendar_WallTime = string;
type Out_credentials_ApiKeyAuth =
	| ({
			in?: 'header' | (string & {}) | null;
			name?: string | null;
			prefix?: string | null;
	  } & { [key: string]: unknown })
	| ({
			in?: 'query' | (string & {}) | null;
			name?: string | null;
	  } & { [key: string]: unknown });
type Out_credentials_AssertCredentialResponse = {
	credential_id?: Out_credentials_CredentialId | null;
	assertion?: Out_credentials_AuthenticationResponse | null;
} & { [key: string]: unknown };
type Out_credentials_AuthenticationResponse = {
	id?: string | null;
	rawId?: string | null;
	type?: 'public-key' | (string & {}) | null;
	response?: Out_credentials_AuthenticatorAssertionResponse | null;
	authenticatorAttachment?: 'platform' | (string & {}) | null;
	clientExtensionResults?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_credentials_AuthenticatorAssertionResponse = {
	clientDataJSON?: string | null;
	authenticatorData?: string | null;
	signature?: string | null;
	userHandle?: string | null;
} & { [key: string]: unknown };
type Out_credentials_AuthenticatorAttestationResponse = {
	clientDataJSON?: string | null;
	attestationObject?: string | null;
	authenticatorData?: string | null;
	publicKey?: string | null;
	publicKeyAlgorithm?: number | null;
	transports?: Array<string> | null;
} & { [key: string]: unknown };
type Out_credentials_CallMcpToolResponse = {
	content?: Array<Out_credentials_McpContent> | null;
	structuredContent?: { [key: string]: unknown } | null;
	isError?: boolean | null;
} & { [key: string]: unknown };
type Out_credentials_Credential =
	| ({
			type?: 'password' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			user?: Out_credentials_PasswordUser | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'totp' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			user?: Out_credentials_TotpUser | null;
			totp?: Out_credentials_TotpSettings | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'secret' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'signing_key' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			public_key?: Out_credentials_CredentialPublicKey | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'passkey' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			user?: Out_credentials_CredentialUser | null;
			rp?: Out_credentials_CredentialRp | null;
			public_key?: Out_credentials_CredentialPublicKey | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'api_key' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			auth?: Out_credentials_ApiKeyAuth | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'oauth' | (string & {}) | null;
			credential_id?: Out_credentials_CredentialId | null;
			organization_id?: Out_OrganizationId | null;
			pod_id?: string | null;
			inbox_id?: string | null;
			key?: Out_credentials_CredentialKey | null;
			name?: Out_credentials_CredentialName | null;
			origins?: Array<Out_credentials_CredentialOrigin> | null;
			expires_at?: Out_credentials_CredentialExpiresAt | null;
			version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_used_at?: string | null;
			grant_type?: Out_credentials_OAuthGrantType | null;
			resource?: string | null;
			status?: Out_credentials_OAuthStatus | null;
			public_key?: Out_credentials_OAuthPublicKey | null;
			granted_scopes?: Array<string> | null;
			authorization_url?: string | null;
			authorization_expires_at?: string | null;
	  } & { [key: string]: unknown });
type Out_credentials_CredentialExpiresAt = string;
type Out_credentials_CredentialId = string;
type Out_credentials_CredentialItem = {
	credential_id?: Out_credentials_CredentialId | null;
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	key?: Out_credentials_CredentialKey | null;
	type?: Out_credentials_CredentialType | null;
	name?: Out_credentials_CredentialName | null;
	origins?: Array<Out_credentials_CredentialOrigin> | null;
	user?: Out_credentials_CredentialUser | null;
	rp?: Out_credentials_CredentialRp | null;
	totp?: Out_credentials_TotpSettings | null;
	auth?: Out_credentials_ApiKeyAuth | null;
	expires_at?: Out_credentials_CredentialExpiresAt | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_credentials_CredentialKey = string;
type Out_credentials_CredentialName = string;
type Out_credentials_CredentialOrigin = string;
type Out_credentials_CredentialPublicKey = {
	algorithm?: string | null;
	jwk?: { [key: string]: unknown } | null;
	webauthn_id?: string | null;
} & { [key: string]: unknown };
type Out_credentials_CredentialRp = {
	id?: string | null;
	name?: string | null;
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
	id?: string | null;
	name?: string | null;
	display_name?: string | null;
} & { [key: string]: unknown };
type Out_credentials_GetMcpPromptResponse = {
	description?: string | null;
	messages?: Array<Out_credentials_McpPromptMessage> | null;
} & { [key: string]: unknown };
type Out_credentials_ListCredentialsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	credentials?: Array<Out_credentials_CredentialItem> | null;
} & { [key: string]: unknown };
type Out_credentials_ListMcpPromptsResponse = {
	prompts?: Array<Out_credentials_McpPrompt> | null;
	nextCursor?: string | null;
} & { [key: string]: unknown };
type Out_credentials_ListMcpResourceTemplatesResponse = {
	resourceTemplates?: Array<Out_credentials_McpResourceTemplate> | null;
	nextCursor?: string | null;
} & { [key: string]: unknown };
type Out_credentials_ListMcpResourcesResponse = {
	resources?: Array<Out_credentials_McpResource> | null;
	nextCursor?: string | null;
} & { [key: string]: unknown };
type Out_credentials_ListMcpToolsResponse = {
	tools?: Array<Out_credentials_McpTool> | null;
	nextCursor?: string | null;
} & { [key: string]: unknown };
type Out_credentials_McpContent = {
	type?: string | null;
	text?: string | null;
	data?: string | null;
	mimeType?: string | null;
	uri?: string | null;
	resource?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_credentials_McpPrompt = {
	name?: string | null;
	title?: string | null;
	description?: string | null;
	arguments?: Array<Out_credentials_McpPromptArgument> | null;
} & { [key: string]: unknown };
type Out_credentials_McpPromptArgument = {
	name?: string | null;
	description?: string | null;
	required?: boolean | null;
} & { [key: string]: unknown };
type Out_credentials_McpPromptMessage = {
	role?: Out_credentials_McpPromptRole | null;
	content?: Out_credentials_McpContent | null;
} & { [key: string]: unknown };
type Out_credentials_McpPromptRole = 'user' | 'assistant' | (string & {});
type Out_credentials_McpResource = {
	uri?: string | null;
	name?: string | null;
	title?: string | null;
	description?: string | null;
	mimeType?: string | null;
	size?: number | null;
} & { [key: string]: unknown };
type Out_credentials_McpResourceContents = {
	uri?: string | null;
	mimeType?: string | null;
	text?: string | null;
	blob?: string | null;
} & { [key: string]: unknown };
type Out_credentials_McpResourceTemplate = {
	uriTemplate?: string | null;
	name?: string | null;
	title?: string | null;
	description?: string | null;
	mimeType?: string | null;
} & { [key: string]: unknown };
type Out_credentials_McpTool = {
	name?: string | null;
	title?: string | null;
	description?: string | null;
	inputSchema?: { [key: string]: unknown } | null;
	outputSchema?: { [key: string]: unknown } | null;
	annotations?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_credentials_OAuthGrantType =
	| 'authorization_code'
	| 'client_credentials'
	| (string & {});
type Out_credentials_OAuthPublicKey = {
	jwk?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_credentials_OAuthStatus =
	| 'pending'
	| 'active'
	| 'needs_reauth'
	| (string & {});
type Out_credentials_PasswordUser = {
	name?: string | null;
	display_name?: string | null;
} & { [key: string]: unknown };
type Out_credentials_ProxyBodyEncoding = 'utf8' | 'base64' | (string & {});
type Out_credentials_ProxyCredentialResponse = {
	status?: number | null;
	headers?: { [key: string]: string } | null;
	body?: string | null;
	body_encoding?: Out_credentials_ProxyBodyEncoding | null;
} & { [key: string]: unknown };
type Out_credentials_ReadMcpResourceResponse = {
	contents?: Array<Out_credentials_McpResourceContents> | null;
} & { [key: string]: unknown };
type Out_credentials_RegisterPasskeyResponse = {
	credential?: Out_credentials_Credential | null;
	registration?: Out_credentials_RegistrationResponse | null;
} & { [key: string]: unknown };
type Out_credentials_RegistrationResponse = {
	id?: string | null;
	rawId?: string | null;
	type?: 'public-key' | (string & {}) | null;
	response?: Out_credentials_AuthenticatorAttestationResponse | null;
	authenticatorAttachment?: 'platform' | (string & {}) | null;
	clientExtensionResults?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_credentials_RetrieveCredentialResponse =
	| ({
			type?: 'password' | (string & {}) | null;
			user?: Out_credentials_CredentialUser | null;
			password?: string | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'totp' | (string & {}) | null;
			code?: string | null;
			expires_at?: string | null;
	  } & { [key: string]: unknown })
	| ({
			type?: 'secret' | (string & {}) | null;
			value?: string | null;
	  } & { [key: string]: unknown });
type Out_credentials_SignCredentialResponse = {
	type?: 'signing_key' | (string & {}) | null;
	signature?: string | null;
	algorithm?: Out_credentials_SigningAlgorithm | null;
	version?: number | null;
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
	algorithm?: Out_credentials_TotpAlgorithm | null;
	digits?: number | null;
	period?: number | null;
	issuer?: string | null;
} & { [key: string]: unknown };
type Out_credentials_TotpUser = {
	name?: string | null;
	display_name?: string | null;
} & { [key: string]: unknown };
type Out_domains_ClientId = string;
type Out_domains_Domain = {
	pod_id?: Out_pods_PodId | null;
	domain_id?: Out_domains_DomainId | null;
	domain?: Out_domains_DomainName | null;
	status?: Out_domains_Status | null;
	reason?: string | null;
	feedback_enabled?: Out_domains_FeedbackEnabled | null;
	inbound_enabled?: Out_domains_InboundEnabled | null;
	subdomains_enabled?: Out_domains_SubdomainsEnabled | null;
	tracking_enabled?: Out_domains_TrackingEnabled | null;
	tracking_status?: Out_domains_TrackingStatus | null;
	tracking_reason?: string | null;
	records?: Array<Out_domains_VerificationRecord> | null;
	client_id?: Out_domains_ClientId | null;
	updated_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_domains_DomainId = string;
type Out_domains_DomainItem = {
	pod_id?: Out_pods_PodId | null;
	domain_id?: Out_domains_DomainId | null;
	domain?: Out_domains_DomainName | null;
	feedback_enabled?: Out_domains_FeedbackEnabled | null;
	inbound_enabled?: Out_domains_InboundEnabled | null;
	subdomains_enabled?: Out_domains_SubdomainsEnabled | null;
	tracking_enabled?: Out_domains_TrackingEnabled | null;
	client_id?: Out_domains_ClientId | null;
	updated_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_domains_DomainName = string;
type Out_domains_FeedbackEnabled = boolean;
type Out_domains_GetSetupLinkResponse = {
	supported?: boolean | null;
	provider_name?: string | null;
	url?: string | null;
	width?: number | null;
	height?: number | null;
	state?: string | null;
	conflicting_provider?: string | null;
} & { [key: string]: unknown };
type Out_domains_InboundEnabled = boolean;
type Out_domains_ListDomainsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	domains?: Array<Out_domains_DomainItem> | null;
} & { [key: string]: unknown };
type Out_domains_RecordStatus = 'MISSING' | 'INVALID' | 'VALID' | (string & {});
type Out_domains_RecordType = 'TXT' | 'CNAME' | 'MX' | 'CAA' | (string & {});
type Out_domains_Status = Out_domains_VerificationStatus;
type Out_domains_SubdomainsEnabled = boolean;
type Out_domains_TrackingEnabled = boolean;
type Out_domains_TrackingStatus = Out_domains_VerificationStatus;
type Out_domains_VerificationRecord = {
	type?: Out_domains_RecordType | null;
	name?: string | null;
	value?: string | null;
	status?: Out_domains_RecordStatus | null;
	priority?: number | null;
	reason?: string | null;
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
	inbox_id?: Out_inboxes_InboxId | null;
	draft_id?: Out_drafts_DraftId | null;
	client_id?: Out_drafts_DraftClientId | null;
	labels?: Out_drafts_DraftLabels | null;
	reply_to?: Out_drafts_DraftReplyTo | null;
	to?: Out_drafts_DraftTo | null;
	cc?: Out_drafts_DraftCc | null;
	bcc?: Out_drafts_DraftBcc | null;
	subject?: Out_drafts_DraftSubject | null;
	preview?: Out_drafts_DraftPreview | null;
	text?: Out_drafts_DraftText | null;
	html?: Out_drafts_DraftHtml | null;
	attachments?: Out_drafts_DraftAttachments | null;
	in_reply_to?: Out_drafts_DraftInReplyTo | null;
	forward_of?: Out_drafts_DraftForwardOf | null;
	references?: Array<string> | null;
	send_status?: Out_drafts_DraftSendStatus | null;
	send_at?: Out_drafts_DraftSendAt | null;
	updated_at?: Out_drafts_DraftUpdatedAt | null;
	created_at?: string | null;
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
	inbox_id?: Out_inboxes_InboxId | null;
	draft_id?: Out_drafts_DraftId | null;
	labels?: Out_drafts_DraftLabels | null;
	to?: Out_drafts_DraftTo | null;
	cc?: Out_drafts_DraftCc | null;
	bcc?: Out_drafts_DraftBcc | null;
	subject?: Out_drafts_DraftSubject | null;
	preview?: Out_drafts_DraftPreview | null;
	attachments?: Out_drafts_DraftAttachments | null;
	in_reply_to?: Out_drafts_DraftInReplyTo | null;
	forward_of?: Out_drafts_DraftForwardOf | null;
	send_status?: Out_drafts_DraftSendStatus | null;
	send_at?: Out_drafts_DraftSendAt | null;
	updated_at?: Out_drafts_DraftUpdatedAt | null;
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
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	drafts?: Array<Out_drafts_DraftItem> | null;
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
	file_id?: Out_files_FileId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	email?: Out_inboxes_Email | null;
	path?: Out_files_FilePath | null;
	name?: Out_files_FileName | null;
	size?: Out_files_FileSize | null;
	content_type?: Out_files_FileContentType | null;
	sha256?: Out_files_FileSha256 | null;
	status?: Out_files_FileStatus | null;
	created_at?: string | null;
	updated_at?: string | null;
	expires_at?: Out_files_FileExpiresAt | null;
	download_url?: string | null;
	download_expires_at?: string | null;
	upload?: Out_files_FileUpload | null;
} & { [key: string]: unknown };
type Out_files_File = {
	file_id?: Out_files_FileId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	email?: Out_inboxes_Email | null;
	path?: Out_files_FilePath | null;
	name?: Out_files_FileName | null;
	size?: Out_files_FileSize | null;
	content_type?: Out_files_FileContentType | null;
	sha256?: Out_files_FileSha256 | null;
	status?: Out_files_FileStatus | null;
	created_at?: string | null;
	updated_at?: string | null;
	expires_at?: Out_files_FileExpiresAt | null;
	download_url?: string | null;
	download_expires_at?: string | null;
} & { [key: string]: unknown };
type Out_files_FileContentType = string;
type Out_files_FileExpiresAt = string;
type Out_files_FileId = string;
type Out_files_FileItem = {
	file_id?: Out_files_FileId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	email?: Out_inboxes_Email | null;
	path?: Out_files_FilePath | null;
	name?: Out_files_FileName | null;
	size?: Out_files_FileSize | null;
	content_type?: Out_files_FileContentType | null;
	sha256?: Out_files_FileSha256 | null;
	status?: Out_files_FileStatus | null;
	created_at?: string | null;
	updated_at?: string | null;
	expires_at?: Out_files_FileExpiresAt | null;
} & { [key: string]: unknown };
type Out_files_FileName = string;
type Out_files_FilePath = string;
type Out_files_FileSha256 = string;
type Out_files_FileSize = number;
type Out_files_FileStatus = 'pending' | 'ready' | (string & {});
type Out_files_FileUpload = {
	method?: 'PUT' | (string & {}) | null;
	url?: string | null;
	headers?: { [key: string]: string } | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_files_ListFilesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	files?: Array<Out_files_FileItem> | null;
} & { [key: string]: unknown };
type Out_forwarding_Forwarding = {
	destinations?: Array<Out_forwarding_ForwardingDestination> | null | null;
	unverified?: Array<Out_forwarding_ForwardingDestination> | null;
} & { [key: string]: unknown };
type Out_forwarding_ForwardingDestination = string;
type Out_forwarding_ForwardingVerificationConfirmed = {
	verified_at?: string | null;
} & { [key: string]: unknown };
type Out_forwarding_ForwardingVerificationStarted = {
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_forwarding_UpdateForwardingResponse = {
	destinations?: Array<Out_forwarding_ForwardingDestination> | null;
} & { [key: string]: unknown };
type Out_inboxEvents_InboxEvent = {
	organization_id?: Out_OrganizationId | null;
	pod_id?: string | null;
	inbox_id?: Out_inboxes_InboxId | null;
	event_id?: Out_inboxEvents_InboxEventId | null;
	event_type?: Out_inboxEvents_InboxEventType | null;
	message_id?: string | null;
	label?: string | null;
	event_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_inboxEvents_InboxEventId = string;
type Out_inboxEvents_InboxEventType =
	| 'label.added'
	| 'label.removed'
	| (string & {});
type Out_inboxEvents_ListInboxEventsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	events?: Array<Out_inboxEvents_InboxEvent> | null;
} & { [key: string]: unknown };
type Out_inboxes_AuthorizeInboxResponse = {
	api_key_id?: Out_apiKeys_ApiKeyId | null;
	instructions?:
		| 'Authorization complete. Return to browser.'
		| (string & {})
		| null;
} & { [key: string]: unknown };
type Out_inboxes_ClientId = string;
type Out_inboxes_DeactivateAt = string;
type Out_inboxes_DisplayName = string;
type Out_inboxes_Email = string;
type Out_inboxes_Inbox = {
	pod_id?: Out_pods_PodId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	email?: Out_inboxes_Email | null;
	aliases?: Array<string> | null;
	display_name?: Out_inboxes_DisplayName | null;
	client_id?: Out_inboxes_ClientId | null;
	status?: Out_inboxes_InboxStatus | null;
	deactivate_at?: Out_inboxes_DeactivateAt | null;
	signature?: Out_inboxes_InboxSignature | null;
	metadata?: Out_inboxes_Metadata | null;
	updated_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_inboxes_InboxId = string;
type Out_inboxes_InboxSignature = {
	text?: string | null;
	html?: string | null;
} & { [key: string]: unknown };
type Out_inboxes_InboxStatus =
	| 'active'
	| 'inactive'
	| 'deactivated'
	| (string & {});
type Out_inboxes_ListInboxesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	inboxes?: Array<Out_inboxes_Inbox> | null;
} & { [key: string]: unknown };
type Out_inboxes_Metadata = { [key: string]: Out_inboxes_MetadataValue };
type Out_inboxes_MetadataValue = string | number | boolean;
type Out_inboxes_SearchInboxesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	inboxes?: Array<Out_inboxes_Inbox> | null;
} & { [key: string]: unknown };
type Out_lists_Direction = 'send' | 'receive' | 'reply' | (string & {});
type Out_lists_EntryType = 'email' | 'domain' | (string & {});
type Out_lists_ListEntry = {
	entry?: string | null;
	organization_id?: Out_OrganizationId | null;
	reason?: string | null;
	direction?: Out_lists_Direction | null;
	list_type?: Out_lists_ListType | null;
	entry_type?: Out_lists_EntryType | null;
	created_at?: string | null;
	read_only?: boolean | null;
} & { [key: string]: unknown };
type Out_lists_ListListEntriesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	entries?: Array<Out_lists_ListEntry> | null;
} & { [key: string]: unknown };
type Out_lists_ListType = 'allow' | 'block' | (string & {});
type Out_lists_PodListEntry = {
	entry?: string | null;
	organization_id?: Out_OrganizationId | null;
	reason?: string | null;
	direction?: Out_lists_Direction | null;
	list_type?: Out_lists_ListType | null;
	entry_type?: Out_lists_EntryType | null;
	created_at?: string | null;
	read_only?: boolean | null;
	pod_id?: string | null;
	inbox_id?: string | null;
} & { [key: string]: unknown };
type Out_lists_PodListListEntriesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	entries?: Array<Out_lists_PodListEntry> | null;
} & { [key: string]: unknown };
type Out_messages_BatchGetMessagesResponse = {
	limit?: Out_Limit | null;
	count?: Out_Count | null;
	messages?: Array<Out_messages_Message> | null;
} & { [key: string]: unknown };
type Out_messages_BatchUpdateMessagesResponse = {
	limit?: Out_Limit | null;
	count?: Out_Count | null;
	updates?: Array<Out_messages_UpdateMessageResponse> | null;
} & { [key: string]: unknown };
type Out_messages_ListMessagesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	messages?: Array<Out_messages_MessageItem> | null;
} & { [key: string]: unknown };
type Out_messages_Message = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	labels?: Out_messages_MessageLabels | null;
	timestamp?: Out_messages_MessageTimestamp | null;
	from?: Out_messages_MessageFrom | null;
	reply_to?: Array<string> | null;
	to?: Out_messages_MessageTo | null;
	cc?: Out_messages_MessageCc | null;
	bcc?: Out_messages_MessageBcc | null;
	subject?: Out_messages_MessageSubject | null;
	preview?: Out_messages_MessagePreview | null;
	text?: Out_messages_MessageText | null;
	html?: Out_messages_MessageHtml | null;
	extracted_text?: string | null;
	extracted_html?: string | null;
	attachments?: Out_messages_MessageAttachments | null;
	in_reply_to?: Out_messages_MessageInReplyTo | null;
	calendar_event_id?: Out_messages_MessageCalendarEventId | null;
	track_opens?: Out_messages_MessageTrackOpens | null;
	opened_at?: Out_messages_MessageOpenedAt | null;
	references?: Out_messages_MessageReferences | null;
	headers?: Out_messages_MessageHeaders | null;
	authentication_results?: Out_messages_MessageAuthenticationResults | null;
	smart_label_scores?: Out_messages_MessageSmartLabelScores | null;
	agent_armor?: Out_agentArmor_AgentArmorResult | null;
	size?: Out_messages_MessageSize | null;
	updated_at?: Out_messages_MessageUpdatedAt | null;
	created_at?: Out_messages_MessageCreatedAt | null;
} & { [key: string]: unknown };
type Out_messages_MessageAttachments = Array<Out_attachments_Attachment>;
type Out_messages_MessageAuthenticationDomain = string;
type Out_messages_MessageAuthenticationResults = {
	spf?: Out_messages_MessageAuthenticationVerdict | null;
	dkim?: Out_messages_MessageAuthenticationVerdict | null;
	dmarc?: Out_messages_MessageAuthenticationVerdict | null;
	spf_domain?: Out_messages_MessageAuthenticationDomain | null;
	dkim_domain?: Out_messages_MessageAuthenticationDomain | null;
	dmarc_domain?: Out_messages_MessageAuthenticationDomain | null;
	arc_sealer?: Out_messages_MessageAuthenticationDomain | null;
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
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	labels?: Out_messages_MessageLabels | null;
	timestamp?: Out_messages_MessageTimestamp | null;
	from?: Out_messages_MessageFrom | null;
	to?: Out_messages_MessageTo | null;
	cc?: Out_messages_MessageCc | null;
	bcc?: Out_messages_MessageBcc | null;
	subject?: Out_messages_MessageSubject | null;
	preview?: Out_messages_MessagePreview | null;
	attachments?: Out_messages_MessageAttachments | null;
	in_reply_to?: Out_messages_MessageInReplyTo | null;
	calendar_event_id?: Out_messages_MessageCalendarEventId | null;
	track_opens?: Out_messages_MessageTrackOpens | null;
	opened_at?: Out_messages_MessageOpenedAt | null;
	references?: Out_messages_MessageReferences | null;
	headers?: Out_messages_MessageHeaders | null;
	authentication_results?: Out_messages_MessageAuthenticationResults | null;
	smart_label_scores?: Out_messages_MessageSmartLabelScores | null;
	agent_armor?: Out_agentArmor_AgentArmorResult | null;
	size?: Out_messages_MessageSize | null;
	updated_at?: Out_messages_MessageUpdatedAt | null;
	created_at?: Out_messages_MessageCreatedAt | null;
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
	message_id?: Out_messages_MessageId | null;
	size?: Out_messages_MessageSize | null;
	download_url?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_messages_SearchMessageHighlights = {
	from?: Array<string> | null;
	recipients?: Array<string> | null;
	subject?: Array<string> | null;
	text?: Array<string> | null;
} & { [key: string]: unknown };
type Out_messages_SearchMessageItem = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	labels?: Out_messages_MessageLabels | null;
	timestamp?: Out_messages_MessageTimestamp | null;
	from?: Out_messages_MessageFrom | null;
	to?: Out_messages_MessageTo | null;
	cc?: Out_messages_MessageCc | null;
	bcc?: Out_messages_MessageBcc | null;
	subject?: Out_messages_MessageSubject | null;
	preview?: Out_messages_MessagePreview | null;
	attachments?: Out_messages_MessageAttachments | null;
	in_reply_to?: Out_messages_MessageInReplyTo | null;
	calendar_event_id?: Out_messages_MessageCalendarEventId | null;
	track_opens?: Out_messages_MessageTrackOpens | null;
	opened_at?: Out_messages_MessageOpenedAt | null;
	references?: Out_messages_MessageReferences | null;
	headers?: Out_messages_MessageHeaders | null;
	authentication_results?: Out_messages_MessageAuthenticationResults | null;
	smart_label_scores?: Out_messages_MessageSmartLabelScores | null;
	agent_armor?: Out_agentArmor_AgentArmorResult | null;
	size?: Out_messages_MessageSize | null;
	updated_at?: Out_messages_MessageUpdatedAt | null;
	created_at?: Out_messages_MessageCreatedAt | null;
	highlights?: Out_messages_SearchMessageHighlights | null;
} & { [key: string]: unknown };
type Out_messages_SearchMessagesResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	messages?: Array<Out_messages_SearchMessageItem> | null;
} & { [key: string]: unknown };
type Out_messages_SendMessageResponse = {
	message_id?: Out_messages_MessageId | null;
	thread_id?: Out_threads_ThreadId | null;
} & { [key: string]: unknown };
type Out_messages_UpdateMessageResponse = {
	message_id?: Out_messages_MessageId | null;
	labels?: Out_messages_MessageLabels | null;
} & { [key: string]: unknown };
type Out_metrics_MetricBucket = {
	timestamp?: string | null;
	count?: number | null;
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
	timestamp?: string | null;
	rate?: number | null;
	sent?: number | null;
} & { [key: string]: unknown };
type Out_metrics_UsagePoint = {
	timestamp?: string | null;
	value?: number | null;
} & { [key: string]: unknown };
type Out_organizations_Organization = {
	organization_id?: Out_OrganizationId | null;
	inbox_count?: number | null;
	domain_count?: number | null;
	inbox_limit?: number | null;
	domain_limit?: number | null;
	billing_id?: string | null;
	billing_type?: string | null;
	billing_subscription_id?: string | null;
	authentication_id?: string | null;
	authentication_type?: string | null;
	suspended_at?: string | null;
	suspended_reason?: string | null;
	updated_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_organizations_OrganizationLabs = {
	enabled?: boolean | null;
	enabled_at?: string | null | null;
	available?: boolean | null;
} & { [key: string]: unknown };
type Out_pods_ClientId = string;
type Out_pods_ListPodsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	pods?: Array<Out_pods_Pod> | null;
} & { [key: string]: unknown };
type Out_pods_Name = string;
type Out_pods_Pod = {
	pod_id?: Out_pods_PodId | null;
	name?: Out_pods_Name | null;
	updated_at?: string | null;
	created_at?: string | null;
	client_id?: Out_pods_ClientId | null;
} & { [key: string]: unknown };
type Out_pods_PodId = string;
type Out_smartLabels_InheritedSmartLabel = {
	name?: Out_smartLabels_SmartLabelName | null;
	description?: string | null;
	threshold?: number | null;
	scope?: Out_smartLabels_SmartLabelScope | null;
	overridden?: boolean | null;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabel = {
	name?: Out_smartLabels_SmartLabelName | null;
	description?: string | null;
	threshold?: number | null;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabelName = string;
type Out_smartLabels_SmartLabelScope = {
	type?: Out_smartLabels_SmartLabelScopeType | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabelScopeType =
	| 'organization'
	| 'pod'
	| 'inbox'
	| (string & {});
type Out_smartLabels_SmartLabelScore = {
	smart_label?: string | null;
	scope?: Out_smartLabels_SmartLabelScopeType | null;
	score?: number | null;
	threshold?: number | null;
} & { [key: string]: unknown };
type Out_smartLabels_SmartLabels = {
	scope?: Out_smartLabels_SmartLabelScope | null;
	smart_labels?: Array<Out_smartLabels_SmartLabel> | null;
	inherited?: Array<Out_smartLabels_InheritedSmartLabel> | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_threads_ListThreadsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	threads?: Array<Out_threads_ThreadItem> | null;
} & { [key: string]: unknown };
type Out_threads_SearchThreadHighlights = {
	from?: Array<string> | null;
	recipients?: Array<string> | null;
	subject?: Array<string> | null;
	text?: Array<string> | null;
} & { [key: string]: unknown };
type Out_threads_SearchThreadItem = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	labels?: Out_threads_ThreadLabels | null;
	smart_labels?: Out_threads_ThreadSmartLabels | null;
	timestamp?: Out_threads_ThreadTimestamp | null;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp | null;
	sent_timestamp?: Out_threads_ThreadSentTimestamp | null;
	senders?: Out_threads_ThreadSenders | null;
	recipients?: Out_threads_ThreadRecipients | null;
	subject?: Out_threads_ThreadSubject | null;
	preview?: Out_threads_ThreadPreview | null;
	attachments?: Out_threads_ThreadAttachments | null;
	last_message_id?: Out_threads_ThreadLastMessageId | null;
	message_count?: Out_threads_ThreadMessageCount | null;
	size?: Out_threads_ThreadSize | null;
	updated_at?: Out_threads_ThreadUpdatedAt | null;
	created_at?: Out_threads_ThreadCreatedAt | null;
	highlights?: Out_threads_SearchThreadHighlights | null;
} & { [key: string]: unknown };
type Out_threads_SearchThreadsResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	threads?: Array<Out_threads_SearchThreadItem> | null;
} & { [key: string]: unknown };
type Out_threads_Thread = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	labels?: Out_threads_ThreadLabels | null;
	smart_labels?: Out_threads_ThreadSmartLabels | null;
	timestamp?: Out_threads_ThreadTimestamp | null;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp | null;
	sent_timestamp?: Out_threads_ThreadSentTimestamp | null;
	senders?: Out_threads_ThreadSenders | null;
	recipients?: Out_threads_ThreadRecipients | null;
	subject?: Out_threads_ThreadSubject | null;
	preview?: Out_threads_ThreadPreview | null;
	attachments?: Out_threads_ThreadAttachments | null;
	last_message_id?: Out_threads_ThreadLastMessageId | null;
	message_count?: Out_threads_ThreadMessageCount | null;
	size?: Out_threads_ThreadSize | null;
	updated_at?: Out_threads_ThreadUpdatedAt | null;
	created_at?: Out_threads_ThreadCreatedAt | null;
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	messages?: Array<Out_messages_Message> | null;
} & { [key: string]: unknown };
type Out_threads_ThreadAttachments = Array<Out_attachments_Attachment>;
type Out_threads_ThreadCreatedAt = string;
type Out_threads_ThreadId = string;
type Out_threads_ThreadItem = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	labels?: Out_threads_ThreadLabels | null;
	smart_labels?: Out_threads_ThreadSmartLabels | null;
	timestamp?: Out_threads_ThreadTimestamp | null;
	received_timestamp?: Out_threads_ThreadReceivedTimestamp | null;
	sent_timestamp?: Out_threads_ThreadSentTimestamp | null;
	senders?: Out_threads_ThreadSenders | null;
	recipients?: Out_threads_ThreadRecipients | null;
	subject?: Out_threads_ThreadSubject | null;
	preview?: Out_threads_ThreadPreview | null;
	attachments?: Out_threads_ThreadAttachments | null;
	last_message_id?: Out_threads_ThreadLastMessageId | null;
	message_count?: Out_threads_ThreadMessageCount | null;
	size?: Out_threads_ThreadSize | null;
	updated_at?: Out_threads_ThreadUpdatedAt | null;
	created_at?: Out_threads_ThreadCreatedAt | null;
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
	thread_id?: Out_threads_ThreadId | null;
	labels?: Out_threads_ThreadLabels | null;
} & { [key: string]: unknown };
type Out_webhooks_ClientId = string;
type Out_webhooks_ListWebhooksResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	webhooks?: Array<Out_webhooks_WebhookItem> | null;
} & { [key: string]: unknown };
type Out_webhooks_Url = string;
type Out_webhooks_Webhook = {
	webhook_id?: Out_webhooks_WebhookId | null;
	description?: Out_webhooks_WebhookDescription | null;
	url?: Out_webhooks_Url | null;
	event_types?: Out_events_EventTypes | null;
	pod_ids?: Out_events_PodIds | null;
	inbox_ids?: Out_events_InboxIds | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	enabled?: boolean | null;
	updated_at?: string | null;
	created_at?: string | null;
	client_id?: Out_webhooks_ClientId | null;
	secret?: string | null;
} & { [key: string]: unknown };
type Out_webhooks_WebhookDescription = string;
type Out_webhooks_WebhookHeaderNamesResponse = {
	header_names?: Array<string> | null;
} & { [key: string]: unknown };
type Out_webhooks_WebhookId = string;
type Out_webhooks_WebhookItem = {
	webhook_id?: Out_webhooks_WebhookId | null;
	description?: Out_webhooks_WebhookDescription | null;
	url?: Out_webhooks_Url | null;
	event_types?: Out_events_EventTypes | null;
	pod_ids?: Out_events_PodIds | null;
	inbox_ids?: Out_events_InboxIds | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	enabled?: boolean | null;
	updated_at?: string | null;
	created_at?: string | null;
	client_id?: Out_webhooks_ClientId | null;
} & { [key: string]: unknown };
type Out_webhooks_polling_CreatePollingWebhookResponse = {
	webhook_id?: Out_webhooks_WebhookId | null;
	client_id?: Out_webhooks_polling_PollingClientId | null;
	event_types?: Out_events_EventTypes | null;
	pod_ids?: Out_events_PodIds | null;
	inbox_ids?: Out_events_InboxIds | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	enabled?: boolean | null;
	updated_at?: string | null;
	created_at?: string | null;
	token?: Out_webhooks_polling_PollingToken | null;
} & { [key: string]: unknown };
type Out_webhooks_polling_ListPollingWebhooksResponse = {
	count?: Out_Count | null;
	limit?: Out_Limit | null;
	next_page_token?: Out_PageToken | null;
	polling_webhooks?: Array<Out_webhooks_polling_PollingWebhook> | null;
} & { [key: string]: unknown };
type Out_webhooks_polling_PollingClientId = Out_webhooks_ClientId;
type Out_webhooks_polling_PollingToken = string;
type Out_webhooks_polling_PollingWebhook = {
	webhook_id?: Out_webhooks_WebhookId | null;
	client_id?: Out_webhooks_polling_PollingClientId | null;
	event_types?: Out_events_EventTypes | null;
	pod_ids?: Out_events_PodIds | null;
	inbox_ids?: Out_events_InboxIds | null;
	pod_id?: string | null;
	inbox_id?: string | null;
	enabled?: boolean | null;
	updated_at?: string | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_agentArmor_AgentArmorCompletedEventResult = {
	verdict?: Out_agentArmor_AgentArmorVerdict | null;
	reason?: string | null;
	model?: string | null;
	completed_at?: string | null;
	manual_override?: Out_agentArmor_AgentArmorManualOverride | null;
	status?: 'complete' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_events_Bounce = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
	type?: string | null;
	sub_type?: string | null;
	recipients?: Array<Out_events_Recipient> | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventCreatedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.created' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventDeletedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.deleted' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventEndingEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.ending' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
	scheduled_at?: string | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventPrevious = {
	title?: string | null;
	description?: string | null;
	location?: string | null;
	metadata?: unknown | null;
	status?: Out_calendar_CalendarEventStatus | null;
	all_day?: boolean | null;
	start?: Out_calendar_WallTime | null;
	end?: Out_calendar_WallTime | null;
	timezone?: Out_calendar_IanaTimezone | null;
	duration_mode?: Out_calendar_DurationMode | null;
	recurrence?: Out_calendar_Recurrence | null;
	attendees?: Array<Out_calendar_Attendee> | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventRespondedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.responded' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventStartingEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.starting' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
	scheduled_at?: string | null;
} & { [key: string]: unknown };
type Out_events_CalendarEventUpdatedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'calendar.event.updated' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	calendar_event?: Out_calendar_CalendarEvent | null;
	previous?: Out_events_CalendarEventPrevious | null;
} & { [key: string]: unknown };
type Out_events_Complaint = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
	type?: string | null;
	sub_type?: string | null;
	recipients?: Array<string> | null;
} & { [key: string]: unknown };
type Out_events_Delivery = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
	recipients?: Array<string> | null;
} & { [key: string]: unknown };
type Out_events_DomainVerifiedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'domain.verified' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	domain?: Out_domains_Domain | null;
} & { [key: string]: unknown };
type Out_events_EventId = string;
type Out_events_MessageBouncedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.bounced' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	bounce?: Out_events_Bounce | null;
} & { [key: string]: unknown };
type Out_events_MessageComplainedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.complained' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	complaint?: Out_events_Complaint | null;
} & { [key: string]: unknown };
type Out_events_MessageDeliveredEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.delivered' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	delivery?: Out_events_Delivery | null;
} & { [key: string]: unknown };
type Out_events_MessageOpenedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.opened' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	open?: Out_events_Open | null;
} & { [key: string]: unknown };
type Out_events_MessageReceivedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: Out_events_MessageReceivedEventType | null;
	event_id?: Out_events_EventId | null;
	message?: Out_events_ReceivedMessage | null;
	thread?: Out_threads_ThreadItem | null;
} & { [key: string]: unknown };
type Out_events_MessageReceivedEventType =
	| 'message.received'
	| 'message.received.spam'
	| 'message.received.blocked'
	| 'message.received.unauthenticated'
	| (string & {});
type Out_events_MessageRejectedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.rejected' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	reject?: Out_events_Reject | null;
} & { [key: string]: unknown };
type Out_events_MessageSecurity = {
	organization_id?: Out_OrganizationId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	message_id?: Out_messages_MessageId | null;
	agent_armor?: Out_agentArmor_AgentArmorCompletedEventResult | null;
} & { [key: string]: unknown };
type Out_events_MessageSecurityCompletedEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.security.completed' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	message?: Out_events_MessageSecurity | null;
} & { [key: string]: unknown };
type Out_events_MessageSecurityOverride = {
	organization_id?: Out_OrganizationId | null;
	inbox_id?: Out_inboxes_InboxId | null;
	message_id?: Out_messages_MessageId | null;
	manual_override?: Out_agentArmor_AgentArmorManualOverride | null;
} & { [key: string]: unknown };
type Out_events_MessageSecurityOverrideEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.security.override' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	message?: Out_events_MessageSecurityOverride | null;
} & { [key: string]: unknown };
type Out_events_MessageSecurityReviewEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.security.review' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	message?: Out_events_MessageSecurity | null;
} & { [key: string]: unknown };
type Out_events_MessageSentEvent = {
	type?: 'event' | (string & {}) | null;
	event_type?: 'message.sent' | (string & {}) | null;
	event_id?: Out_events_EventId | null;
	send?: Out_events_Send | null;
} & { [key: string]: unknown };
type Out_events_Open = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
} & { [key: string]: unknown };
type Out_events_ReceivedMessage = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	labels?: Out_messages_MessageLabels | null;
	timestamp?: Out_messages_MessageTimestamp | null;
	from?: Out_messages_MessageFrom | null;
	reply_to?: Array<string> | null;
	to?: Out_messages_MessageTo | null;
	cc?: Out_messages_MessageCc | null;
	bcc?: Out_messages_MessageBcc | null;
	subject?: Out_messages_MessageSubject | null;
	preview?: Out_messages_MessagePreview | null;
	text?: Out_messages_MessageText | null;
	html?: Out_messages_MessageHtml | null;
	extracted_text?: string | null;
	extracted_html?: string | null;
	attachments?: Out_messages_MessageAttachments | null;
	in_reply_to?: Out_messages_MessageInReplyTo | null;
	calendar_event_id?: Out_messages_MessageCalendarEventId | null;
	track_opens?: Out_messages_MessageTrackOpens | null;
	opened_at?: Out_messages_MessageOpenedAt | null;
	references?: Out_messages_MessageReferences | null;
	headers?: Out_messages_MessageHeaders | null;
	authentication_results?: Out_messages_MessageAuthenticationResults | null;
	smart_label_scores?: Out_messages_MessageSmartLabelScores | null;
	agent_armor?: Out_agentArmor_AgentArmorResult | null;
	size?: Out_messages_MessageSize | null;
	updated_at?: Out_messages_MessageUpdatedAt | null;
	created_at?: Out_messages_MessageCreatedAt | null;
	body_url?: string | null;
	body_expires_at?: string | null;
} & { [key: string]: unknown };
type Out_events_Recipient = {
	address?: string | null;
	status?: string | null;
} & { [key: string]: unknown };
type Out_events_Reject = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
	reason?: string | null;
} & { [key: string]: unknown };
type Out_events_Send = {
	inbox_id?: Out_inboxes_InboxId | null;
	thread_id?: Out_threads_ThreadId | null;
	message_id?: Out_messages_MessageId | null;
	timestamp?: Out_events_Timestamp | null;
	recipients?: Array<string> | null;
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
		ok?: boolean | null;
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
		ok?: boolean | null;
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
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'domains.get': Out_domains_Domain;
	'domains.getSetupLink': Out_domains_GetSetupLinkResponse;
	'domains.getZoneFile': {
		text?: string | null;
	} & { [key: string]: unknown };
	'domains.list': Out_domains_ListDomainsResponse;
	'domains.search': Out_domains_ListDomainsResponse;
	'domains.update': Out_domains_Domain;
	'domains.verify': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'drafts.create': Out_drafts_Draft;
	'drafts.delete': {
		ok?: boolean | null;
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
		ok?: boolean | null;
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
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'inboxes.get': Out_inboxes_Inbox;
	'inboxes.list': Out_inboxes_ListInboxesResponse;
	'inboxes.search': Out_inboxes_SearchInboxesResponse;
	'inboxes.update': Out_inboxes_Inbox;
	'lists.create': Out_lists_ListEntry | Out_lists_PodListEntry;
	'lists.delete': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'lists.get': Out_lists_ListEntry | Out_lists_PodListEntry;
	'lists.list':
		| Out_lists_ListListEntriesResponse
		| Out_lists_PodListListEntriesResponse;
	'messages.batchGet': Out_messages_BatchGetMessagesResponse;
	'messages.batchUpdate': Out_messages_BatchUpdateMessagesResponse;
	'messages.delete': {
		ok?: boolean | null;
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
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'pods.get': Out_pods_Pod;
	'pods.list': Out_pods_ListPodsResponse;
	'pods.search': Out_pods_ListPodsResponse;
	'pollingWebhooks.create': Out_webhooks_polling_CreatePollingWebhookResponse;
	'pollingWebhooks.delete': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'pollingWebhooks.get': Out_webhooks_polling_PollingWebhook;
	'pollingWebhooks.list': Out_webhooks_polling_ListPollingWebhooksResponse;
	'pollingWebhooks.update': Out_webhooks_polling_PollingWebhook;
	'smartLabels.delete': Out_smartLabels_SmartLabels;
	'smartLabels.get': Out_smartLabels_SmartLabels;
	'smartLabels.update': Out_smartLabels_SmartLabels;
	'threads.delete': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'threads.get': Out_threads_Thread;
	'threads.getAttachment': Out_attachments_AttachmentResponse;
	'threads.list': Out_threads_ListThreadsResponse;
	'threads.search': Out_threads_SearchThreadsResponse;
	'threads.update': Out_threads_UpdateThreadResponse;
	'webhooks.create': Out_webhooks_Webhook;
	'webhooks.delete': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
	'webhooks.get': Out_webhooks_Webhook;
	'webhooks.getHeaders': Out_webhooks_WebhookHeaderNamesResponse;
	'webhooks.list': Out_webhooks_ListWebhooksResponse;
	'webhooks.rotateSecret': Out_webhooks_Webhook;
	'webhooks.update': Out_webhooks_Webhook;
	'webhooks.updateHeaders': {
		ok?: boolean | null;
	} & { [key: string]: unknown };
};
export type AgentMailOperationId = keyof AgentMailOperationInputs;
