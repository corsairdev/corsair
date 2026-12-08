// Generated from Mailgun's OpenAPI spec (https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.json?download=,
// fetched 2026-12-08); mailgun-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type MailgunJsonValue =
	| null
	| boolean
	| number
	| string
	| MailgunJsonValue[]
	| { [key: string]: MailgunJsonValue | undefined };

export const MAILGUN_OPERATION_IDS = [
	'accountManagement.accounts.update',
	'accountManagement.authRecipients.add',
	'accountManagement.authRecipients.delete',
	'accountManagement.authRecipients.list',
	'accountManagement.features.update',
	'accountManagement.httpSigningKey.create',
	'accountManagement.httpSigningKey.get',
	'accountManagement.resendActivationEmail.resend',
	'accountTemplates.copy.update',
	'accountTemplates.rename.update',
	'accountTemplates.templates.create',
	'accountTemplates.templates.delete',
	'accountTemplates.templates.deleteAll',
	'accountTemplates.templates.get',
	'accountTemplates.templates.list',
	'accountTemplates.templates.update',
	'accountTemplates.versions.create',
	'accountTemplates.versions.delete',
	'accountTemplates.versions.get',
	'accountTemplates.versions.list',
	'accountTemplates.versions.update',
	'accountTemplates.versionsCopy.update',
	'accountWebhooks.delete',
	'accountWebhooks.deleteMany',
	'accountWebhooks.list',
	'accountWebhooks.webhooks.create',
	'accountWebhooks.webhooks.get',
	'accountWebhooks.webhooks.update',
	'alerts.email.test',
	'alerts.events.list',
	'alerts.settings.list',
	'alerts.settingsEvents.add',
	'alerts.settingsEvents.delete',
	'alerts.settingsEvents.update',
	'alerts.settingsSlack.delete',
	'alerts.settingsSlack.update',
	'alerts.settingsWebhooksSigningKey.update',
	'alerts.slack.test',
	'alerts.slackChannels.get',
	'alerts.slackChannels.list',
	'alerts.slackOauth.delete',
	'alerts.webhooks.test',
	'allowlist.delete',
	'allowlist.deleteMany',
	'allowlist.import.create',
	'allowlist.whitelists.add',
	'allowlist.whitelists.get',
	'allowlist.whitelists.list',
	'bounceClassification.metrics.create',
	'bounces.add',
	'bounces.delete',
	'bounces.deleteAll',
	'bounces.get',
	'bounces.import.create',
	'bounces.list',
	'complaints.add',
	'complaints.delete',
	'complaints.deleteAll',
	'complaints.get',
	'complaints.import.create',
	'complaints.list',
	'credentials.create',
	'credentials.delete',
	'credentials.deleteAll',
	'credentials.list',
	'credentials.update',
	'customMessageLimit.limitCustomEnable.update',
	'customMessageLimit.limitCustomMonthly.delete',
	'customMessageLimit.limitCustomMonthly.get',
	'customMessageLimit.limitCustomMonthly.update',
	'dkimSecurity.domains.rotate',
	'dkimSecurity.domainsRotation.update',
	'domainKeys.dkimAuthority.update',
	'domainKeys.dkimSelector.update',
	'domainKeys.keys.activate',
	'domainKeys.keys.create',
	'domainKeys.keys.deactivate',
	'domainKeys.keys.delete',
	'domainKeys.list',
	'domainKeys.listByDomain',
	'domainTemplates.copy.update',
	'domainTemplates.rename.update',
	'domainTemplates.templates.create',
	'domainTemplates.templates.delete',
	'domainTemplates.templates.deleteAll',
	'domainTemplates.templates.get',
	'domainTemplates.templates.list',
	'domainTemplates.templates.update',
	'domainTemplates.versions.create',
	'domainTemplates.versions.delete',
	'domainTemplates.versions.get',
	'domainTemplates.versions.list',
	'domainTemplates.versions.update',
	'domainTemplates.versionsCopy.update',
	'domainTracking.status.list',
	'domainTracking.tracking.list',
	'domainTracking.trackingClick.update',
	'domainTracking.trackingOpen.update',
	'domainTracking.trackingUnsubscribe.update',
	'domainTracking.x509.create',
	'domainTracking.x509.update',
	'domainWebhooks.createMany',
	'domainWebhooks.deleteMany',
	'domainWebhooks.list',
	'domainWebhooks.updateMany',
	'domainWebhooks.webhooks.get',
	'domains.create',
	'domains.delete',
	'domains.get',
	'domains.list',
	'domains.update',
	'domains.verify',
	'dynamicIpPools.configureDomain',
	'dynamicIpPools.domains.list',
	'dynamicIpPools.domainsHistory.list',
	'dynamicIpPools.domainsOverride.delete',
	'dynamicIpPools.domainsOverride.update',
	'dynamicIpPools.domainsPreview.get',
	'dynamicIpPools.dynamicPools.add',
	'dynamicIpPools.dynamicPools.delete',
	'dynamicIpPools.dynamicPools.deleteAll',
	'dynamicIpPools.dynamicPools.list',
	'dynamicIpPools.dynamicPools.update',
	'dynamicIpPools.dynamicPoolsAssignable.list',
	'dynamicIpPools.dynamicPoolsEnroll.create',
	'dynamicIpPools.enrollAll',
	'dynamicIpPools.history.list',
	'events.list',
	'forwards.create',
	'forwards.delete',
	'forwards.get',
	'forwards.list',
	'forwards.update',
	'ipAddressWarmup.ipWarmups.create',
	'ipAddressWarmup.ipWarmups.delete',
	'ipAddressWarmup.ipWarmups.get',
	'ipAddressWarmup.ipWarmups.list',
	'ipAllowlist.ipWhitelist.add',
	'ipAllowlist.ipWhitelist.delete',
	'ipAllowlist.ipWhitelist.list',
	'ipAllowlist.ipWhitelist.update',
	'ipPools.add',
	'ipPools.delegate.delete',
	'ipPools.delegate.update',
	'ipPools.delete',
	'ipPools.domains.list',
	'ipPools.get',
	'ipPools.ips.add',
	'ipPools.ips.delete',
	'ipPools.ipsJson.add',
	'ipPools.list',
	'ipPools.update',
	'ips.accountSettings.list',
	'ips.accountSettings.update',
	'ips.delete',
	'ips.details.list',
	'ips.domain.get',
	'ips.domain.update',
	'ips.domains.assign',
	'ips.domains.deleteAll',
	'ips.domains.list',
	'ips.get',
	'ips.ipBand.create',
	'ips.list',
	'ips.pool.delete',
	'ips.requestNew.add',
	'ips.requestNew.list',
	'ips.subaccounts.update',
	'keys.create',
	'keys.delete',
	'keys.list',
	'keys.public.regenerate',
	'limits.create',
	'limits.delete',
	'limits.get',
	'limits.limitsPrimary.create',
	'limits.limitsPrimary.delete',
	'limits.limitsPrimary.list',
	'limits.limitsPrimary.update',
	'limits.list',
	'limits.update',
	'logs.create',
	'mailingLists.lists.create',
	'mailingLists.lists.delete',
	'mailingLists.lists.get',
	'mailingLists.lists.list',
	'mailingLists.lists.update',
	'mailingLists.members.create',
	'mailingLists.members.delete',
	'mailingLists.members.get',
	'mailingLists.members.list',
	'mailingLists.members.update',
	'mailingLists.membersCsv.create',
	'mailingLists.membersJson.create',
	'mailingLists.membersPages.list',
	'mailingLists.pages.list',
	'messages.envelopes.delete',
	'messages.get',
	'messages.resend',
	'messages.send',
	'messages.sendMime',
	'messages.sendingQueues.list',
	'metrics.create',
	'metrics.usageMetrics.create',
	'routes.create',
	'routes.delete',
	'routes.get',
	'routes.list',
	'routes.match.list',
	'routes.update',
	'sendAlerts.alertsSend.create',
	'sendAlerts.alertsSend.delete',
	'sendAlerts.alertsSend.get',
	'sendAlerts.alertsSend.list',
	'sendAlerts.alertsSend.update',
	'sendAlerts.hits.list',
	'subaccounts.create',
	'subaccounts.delete',
	'subaccounts.disable',
	'subaccounts.enable',
	'subaccounts.get',
	'subaccounts.list',
	'subaccounts.subaccountsFeatures.update',
	'subaccounts.subaccountsLimitCustomMonthly.delete',
	'subaccounts.subaccountsLimitCustomMonthly.get',
	'subaccounts.subaccountsLimitCustomMonthly.update',
	'tagsNew.tags.create',
	'tagsNew.tags.delete',
	'tagsNew.tags.update',
	'tagsNew.tagsLimits.get',
	'unsubscribe.import.create',
	'unsubscribe.unsubscribes.add',
	'unsubscribe.unsubscribes.delete',
	'unsubscribe.unsubscribes.deleteAll',
	'unsubscribe.unsubscribes.get',
	'unsubscribe.unsubscribes.list',
	'users.get',
	'users.list',
	'users.me.list',
] as const;

export type MailgunOperationId = (typeof MAILGUN_OPERATION_IDS)[number];

/** Filter by event severity, if exists. Currently for failed events only. See [Tracking Failures](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/#tracking-failures) */
export type MailgunEventSeverityTypeInput = 'temporary' | 'permanent';

export type MailgunListMemberRequestInput = {
	name?: string;
	address?: string;
	subscribed?: boolean;
	vars?: Record<string, MailgunJsonValue>;
};

/** Alert channel type. */
export type MailgunGithubComMailgunAlertsChannelsChannelInput =
	| 'email'
	| 'webhook'
	| 'slack';

export type MailgunGithubComMailgunAlertsInternalSettingsChannelSettingsInput =
	{
		/** For webhook channel. */
		url?: string;
		/** For email channel */
		emails?: Array<string>;
		/** For slack channel */
		channel_ids?: Array<string>;
		/** List of disabled Slack channels. */
		disabled_channel_ids?: {
			[
				key: string
			]: MailgunGithubComMailgunAlertsInternalSettingsDisabledChannelInput;
		};
	};

export type MailgunGithubComMailgunAlertsInternalSettingsDisabledChannelInput =
	{
		/** When the channel was disabled. */
		disabled_at: string;
		/** Why the channel was disabled. */
		reason: string;
	};

/** Dimension */
export type MailgunGithubComMailgunAnalyticsClientGolangDimensionNameInput =
	| 'bot'
	| 'country'
	| 'ip_pool'
	| 'recipient_domain'
	| 'recipient_provider'
	| 'ip'
	| 'domain'
	| 'tag'
	| 'device'
	| 'subaccount'
	| 'time';

/** Filter attribute */
export type MailgunGithubComMailgunAnalyticsClientGolangFilterAttributeInput =
	| 'bot'
	| 'country'
	| 'ip_pool'
	| 'recipient_domain'
	| 'recipient_provider'
	| 'ip'
	| 'domain'
	| 'tag'
	| 'device'
	| 'subaccount';

/** Filter comparator */
export type MailgunGithubComMailgunAnalyticsClientGolangFilterComparatorInput =
	| '='
	| '!='
	| 'contains'
	| 'not contains';

export type MailgunGithubComMailgunAnalyticsClientGolangFilterPredicateInput = {
	attribute: MailgunGithubComMailgunAnalyticsClientGolangFilterAttributeInput;
	comparator: MailgunGithubComMailgunAnalyticsClientGolangFilterComparatorInput;
	values?: Array<MailgunGithubComMailgunAnalyticsClientGolangLabeledValueInput>;
};

export type MailgunGithubComMailgunAnalyticsClientGolangFilterPredicateGroupInput =
	{
		AND: Array<MailgunGithubComMailgunAnalyticsClientGolangFilterPredicateInput>;
	};

export type MailgunGithubComMailgunAnalyticsClientGolangLabeledValueInput = {
	label: string;
	value: string;
};

/** Metric */
export type MailgunGithubComMailgunAnalyticsClientGolangMetricInput =
	| 'accepted_incoming_count'
	| 'accepted_outgoing_count'
	| 'accepted_count'
	| 'delivered_smtp_count'
	| 'delivered_http_count'
	| 'delivered_optimized_count'
	| 'delivered_count'
	| 'processed_count'
	| 'sent_count'
	| 'opened_count'
	| 'clicked_count'
	| 'unique_opened_count'
	| 'unique_clicked_count'
	| 'unsubscribed_count'
	| 'complained_count'
	| 'failed_count'
	| 'temporary_failed_count'
	| 'permanent_failed_count'
	| 'temporary_failed_esp_block_count'
	| 'permanent_failed_esp_block_count'
	| 'webhook_count'
	| 'rate_limit_count'
	| 'permanent_failed_optimized_count'
	| 'permanent_failed_old_count'
	| 'bounced_count'
	| 'hard_bounces_count'
	| 'soft_bounces_count'
	| 'delayed_bounce_count'
	| 'suppressed_bounces_count'
	| 'suppressed_unsubscribed_count'
	| 'suppressed_complaints_count'
	| 'delivered_first_attempt_count'
	| 'delayed_first_attempt_count'
	| 'delivered_two_plus_attempts_count'
	| 'delivered_rate'
	| 'opened_rate'
	| 'clicked_rate'
	| 'unique_opened_rate'
	| 'unique_opened_rate'
	| 'unsubscribed_rate'
	| 'complained_rate'
	| 'bounce_rate'
	| 'permanent_fail_rate'
	| 'temporary_fail_rate'
	| 'delayed_rate'
	| 'delayed_first_attempt_rate';

/** Usage Dimension */
export type MailgunGithubComMailgunAnalyticsClientGolangUsageDimensionNameInput =
	| 'subaccount'
	| 'time';

/** Usage Metric */
export type MailgunGithubComMailgunAnalyticsClientGolangUsageMetricInput =
	| 'email_validation_count'
	| 'email_validation_public_count'
	| 'email_validation_valid_count'
	| 'email_validation_single_count'
	| 'email_validation_bulk_count'
	| 'email_validation_list_count'
	| 'email_validation_mailgun_count'
	| 'email_validation_mailjet_count'
	| 'email_preview_count'
	| 'email_preview_failed_count'
	| 'link_validation_count'
	| 'link_validation_failed_count'
	| 'seed_test_count'
	| 'ip_blocklist_monitoring_count'
	| 'domain_blocklist_monitoring_count'
	| 'accessibility_count'
	| 'accessibility_failed_count'
	| 'image_validation_count'
	| 'image_validation_failed_count'
	| 'spam_content_check_count'
	| 'spam_content_check_failed_count'
	| 'archived_count'
	| 'processed_count';

export type MailgunGithubComMailgunBlackbookApiBouncesListInput =
	Array<MailgunGithubComMailgunBlackbookModelBounceInput>;

export type MailgunGithubComMailgunBlackbookApiComplaintsListInput =
	Array<MailgunGithubComMailgunBlackbookModelComplaintInput>;

export type MailgunGithubComMailgunBlackbookApiUnsubscribesListInput =
	Array<MailgunGithubComMailgunBlackbookModelUnsubscribeInput>;

export type MailgunGithubComMailgunBlackbookModelBounceInput = {
	/** Email address for the original recipient */
	address: string;
	/** SMTP error code */
	code: string;
	/** SMTP error message */
	error: string;
	/** Timestamp for when the Bounce event was received in RFC822 format */
	created_at: MailgunGithubComMailgunMimeRFC822TimeInput;
};

export type MailgunGithubComMailgunBlackbookModelComplaintInput = {
	/** Email address for the original recipient */
	address: string;
	/** Timestamp for when the Complaint event was received in RFC822 format */
	created_at: MailgunGithubComMailgunMimeRFC822TimeInput;
};

export type MailgunGithubComMailgunBlackbookModelUnsubscribeInput = {
	/** Email address for the original recipient */
	address: string;
	/** Any tags present on the message the user clicked Unsubscribe on */
	tags: Array<string>;
	/** Timestamp for when the unsubscribe request was received in RFC822 format */
	created_at: MailgunGithubComMailgunMimeRFC822TimeInput;
};

/** Resolution of the metrics. */
export type MailgunGithubComMailgunBounceClassificationEntitiesResolutionInput =
	| 'day'
	| 'hour';

/** Dimension */
export type MailgunGithubComMailgunBounceClassificationInternalApiDimensionInput =
	| 'entity-name'
	| 'domain.name'
	| 'envelope.sending-ip'
	| 'account.name'
	| 'envelope.i-ip-pool-name'
	| 'tags'
	| 'tag'
	| 'recipient-domain'
	| 'group-id'
	| 'criticality'
	| 'severity'
	| 'category'
	| 'timestamp';

/** Filter attribute */
export type MailgunGithubComMailgunBounceClassificationInternalApiFilterAttributeInput =
	| 'entity-name'
	| 'domain.name'
	| 'envelope.sending-ip'
	| 'account.name'
	| 'envelope.i-ip-pool-name'
	| 'tags'
	| 'tag'
	| 'recipient-domain'
	| 'group-id'
	| 'criticality'
	| 'severity'
	| 'category';

export type MailgunGithubComMailgunBounceClassificationInternalApiFilterPredicateInput =
	{
		attribute: MailgunGithubComMailgunBounceClassificationInternalApiFilterAttributeInput;
		comparator: string;
		values?: Array<MailgunGithubComMailgunBounceClassificationInternalApiLabeledValueInput>;
	};

export type MailgunGithubComMailgunBounceClassificationInternalApiFilterPredicateGroupInput =
	{
		AND: Array<MailgunGithubComMailgunBounceClassificationInternalApiFilterPredicateInput>;
	};

export type MailgunGithubComMailgunBounceClassificationInternalApiLabeledValueInput =
	{
		label: string;
		value: string;
	};

export type MailgunGithubComMailgunBounceClassificationInternalApiPaginationReqInput =
	{
		/** Colon-separated value indicating column name and sort direction e.g. 'entity-name:asc'. */
		sort?: string;
		/** The number of items to skip over when satisfying the request. To get the first page of data set skip to zero. Then increment the skip by the limit for subsequent calls. */
		skip?: number;
		/** The maximum number of items returned in the response. */
		limit?: number;
	};

export type MailgunGithubComMailgunHolsterV4ClockRFC822TimeInput = string;

/** Events */
export type MailgunGithubComMailgunLogsApiPkgApiModelEventInput =
	| 'accepted'
	| 'delivered'
	| 'failed'
	| 'opened'
	| 'unique_opened'
	| 'clicked'
	| 'unique_clicked'
	| 'unsubscribed'
	| 'complained'
	| 'rejected'
	| 'stored'
	| 'email_validation'
	| 'list_uploaded'
	| 'list_member_uploaded'
	| 'list_member_upload_error'
	| 'trapped';

/** Filter Attribute */
export type MailgunGithubComMailgunLogsApiPkgApiModelFilterAttributeInput =
	| 'id'
	| 'domain'
	| 'ip'
	| 'ip_pool'
	| 'recipient_domain'
	| 'recipient_provider'
	| 'country'
	| 'bot'
	| 'device'
	| 'subaccount'
	| 'event'
	| 'attachment_filename'
	| 'from'
	| 'message_id'
	| 'subject'
	| 'mailing_list_address'
	| 'to'
	| 'size'
	| 'recipient'
	| 'tag'
	| 'severity'
	| 'user_variables'
	| 'delivered_at'
	| 'delivery_status_code'
	| 'delivery_status_bounce_type'
	| 'delivery_status_message'
	| 'is_routed'
	| 'i_classification_rule_id'
	| 'i_classification_group_id'
	| 'recipients';

export type MailgunGithubComMailgunLogsApiPkgApiModelFilterPredicateInput = {
	attribute: MailgunGithubComMailgunLogsApiPkgApiModelFilterAttributeInput;
	comparator: string;
	values: Array<MailgunGithubComMailgunLogsApiPkgApiModelLabeledValueInput>;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelFilterPredicateGroupInput =
	{
		AND: Array<MailgunGithubComMailgunLogsApiPkgApiModelFilterPredicateInput>;
	};

export type MailgunGithubComMailgunLogsApiPkgApiModelLabeledValueInput = {
	label: string;
	value: string;
};

/** Metric Events */
export type MailgunGithubComMailgunLogsApiPkgApiModelMetricEventInput =
	| 'accepted_incoming'
	| 'accepted_outgoing'
	| 'accepted'
	| 'delivered_smtp'
	| 'delivered_http'
	| 'delivered_optimized'
	| 'delivered'
	| 'stored'
	| 'opened'
	| 'clicked'
	| 'unique_opened'
	| 'unique_clicked'
	| 'complained'
	| 'unsubscribed'
	| 'failed'
	| 'processed'
	| 'sent'
	| 'temporary_failed'
	| 'permanent_failed'
	| 'esp_block'
	| 'temporary_failed_esp_block'
	| 'permanent_failed_esp_block'
	| 'webhook_failure'
	| 'permanent_failed_optimized'
	| 'permanent_failed_old'
	| 'bounced'
	| 'hard_bounces'
	| 'soft_bounces'
	| 'delayed_bounce'
	| 'suppressed_bounces'
	| 'suppressed_unsubscribed'
	| 'suppressed_complaints'
	| 'delivered_first_attempt'
	| 'delivered_subsequent'
	| 'delivered_two_plus_attempts'
	| 'delayed_first_attempt';

export type MailgunGithubComMailgunLogsApiPkgApiModelPaginationInput = {
	/** Colon-separated value indicating column name and sort direction e.g. 'timestamp:desc'. */
	sort?: string;
	/** A token to the requested page. */
	token?: string;
	/** The maximum number of items returned (100 max). */
	limit?: number;
};

export type MailgunGithubComMailgunMimeRFC822TimeInput = string;

export type MailgunGithubComMailgunTagsApiPkgApiModelPaginationInput = {
	/** Colon-separated value indicating column name and sort direction e.g. 'lastseen:desc'. */
	sort?: string;
	/** The number of items to skip over when satisfying the request. To get the first page of data set skip to zero. Then increment the skip by the limit for subsequent calls. */
	skip?: number;
	/** The maximum number of items returned in the response. Default 10 max 1000. */
	limit?: number;
	/** The total number of tags matching the search criteria. */
	total?: number;
	/** Boolean indicating whether or not to include total number of items. Default false. */
	include_total?: boolean;
};

export type MailgunGithubComMailgunTempleHttpapiTemplateCopyRequestInput = {
	/** Target account ID to copy the template to */
	account_id: string;
	/** Name of the new template in the target account */
	name: string;
	/** Domain of the new template in the target account */
	domain?: string;
};

/** Alert Channel */
export type MailgunGithubComMailgunThresholdsApiAlertChannelInput =
	| 'email'
	| 'slack'
	| 'webhook';

/** Dimension */
export type MailgunGithubComMailgunThresholdsApiDimensionInput =
	| 'domain'
	| 'ip'
	| 'ip_pool'
	| 'recipient_provider'
	| 'subaccount';

export type MailgunGithubComMailgunThresholdsApiFilterInput = {
	/** The dimension to filter by. */
	dimension: MailgunGithubComMailgunThresholdsApiDimensionInput;
	/** The comparison operator. */
	comparator: MailgunGithubComMailgunThresholdsApiFilterComparatorInput;
	/** The dimension values to apply to filter. */
	values: Array<string>;
};

/** Filter Comparator */
export type MailgunGithubComMailgunThresholdsApiFilterComparatorInput =
	| '='
	| '!='
	| 'contains'
	| 'not contains'
	| '<'
	| '<='
	| '>'
	| '>=';

/** Limit Metric */
export type MailgunGithubComMailgunThresholdsApiLimitMetricInput =
	| 'email_preview_success_count'
	| 'seed_test_count';

/** Metric */
export type MailgunGithubComMailgunThresholdsApiMetricInput =
	| 'hard_bounce_rate'
	| 'temporary_fail_rate'
	| 'delivered_rate'
	| 'complained_rate';

/** Metric Comparator */
export type MailgunGithubComMailgunThresholdsApiMetricComparatorInput =
	| '='
	| '!='
	| '<'
	| '<='
	| '>'
	| '>=';

export type MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverRequestInput =
	{
		/** the ID of the IP pool that spillover IPs are assigned to */
		pool_id: string | null;
	};

export type MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverRequestInput =
	{
		/** the ID of the IP pool that spillover IPs are assigned to */
		pool_id: string | null;
	};

export type MailgunDeliveryStatusObject = {
	/** SMTP status code received as a result of the ESP session */
	code?: number | null;
	/** The current attempt number trying to deliver the message to the ESP */
	'attempt-no'?: number | null;
	message?: string | null;
	description?: string | null;
	/** A more specific SMTP error code from the ESP */
	'enhanced-code'?: string | null;
	/** The mailing host connected to for the SMTP session */
	mxhost?: string | null;
	'certificate-verified'?: boolean | null;
	/** True if the SMTP session was performed over a TLS connection with the ESP */
	tls?: boolean | null;
	/** True if the SMTP session was able to use UTF-8 encoding */
	utf8?: boolean | null;
	/** Time elapsed between when the message is accepted by us and the first delivery attempt to the email service provider (ESP) */
	'first-delivery-attempt-seconds'?: number | null;
	/** The time, in seconds, the SMTP session for this message took */
	'session-seconds'?: number | null;
	/** If the message failed for a reason that can be retried, the number of seconds between retry attempts. This value changes as the number of retries grows! */
	'retry-seconds'?: number | null;
};

export type MailgunEnvelopeObject = {
	/** The sender address */
	sender?: string | null;
	/** The recipient address */
	targets?: string | null;
	/** The protocol used to make the send. Either http or smtp */
	transport?: string | null;
	/** The Mailgun IP the email has been sent from */
	'sending-ip'?: string | null;
};

export type MailgunEventResponse = {
	method?: string | null;
	/** GUID identifying the individual event */
	id?: string | null;
	event?: MailgunEventType | null;
	/** Unix epoch, in nanoseconds, when the event was first created */
	timestamp?: number | null;
	/** Logging categorization between */
	'log-level'?: string | null;
	flags?: {
		/** `true` if it’s an outgoing message. `false` if it’s incoming. */
		'is-authenticated'?: boolean | null;
		/** `true` if the message was sent as a result of a Route match */
		'is-routed'?: boolean | null;
		/** Tells if the message has AMP component in */
		'is-amp'?: boolean | null;
		/** Tells if the message has been encrypted before stored */
		'is-encrypted'?: boolean | null;
		/** If `true`, the message has been marked as delivered but the actual send stop before sending to the ESP */
		'is-test-mode'?: boolean | null;
	} | null;
	reject?: {
		reason?: string | null;
		description?: string | null;
	} | null;
	message?: MailgunMessageObject | null;
	tags?: Array<string> | null;
	/** Variables included in the email */
	'user-variables'?: Record<string, MailgunJsonValue> | null;
	storage?: {
		/** Key ID for the stored MIME */
		key?: string | null;
		/** URL for the stored MIME for retrieval, if required */
		url?: string | null;
		/** The datacenter region the message is stored in */
		region?: string | null;
	} | null;
	/** Location data based on the client IP */
	geolocation?: {
		country?: string | null;
		region?: string | null;
		city?: string | null;
	} | null;
	'client-info'?: {
		/** Categorize client between: mobile browser, library, email client, robot, feed reader or other */
		'client-type'?: string | null;
		/** The client Operating System */
		'client-os'?: string | null;
		/** Could be: desktop, mobile, table or unknown */
		'device-type'?: string | null;
		/** The client product identifier */
		'client-name'?: string | null;
		'user-agent'?: string | null;
	} | null;
	ip?: string | null;
	'delivery-status'?: MailgunDeliveryStatusObject | null;
	batch?: {
		id?: string | null;
	} | null;
	severity?: MailgunEventSeverityType | null;
	/** ESP domain */
	'recipient-domain'?: string | null;
	/** Name of the Inbox Provider for the given recipient, if known */
	'recipient-provider'?: string | null;
	template?: {
		/** Name of the template the message was rendered from, if given */
		name?: string | null;
		/** The version of the template that was rendered */
		version?: string | null;
		/** Tell if the template is considered as plain text (in opposition to ‘html’) */
		'is-text'?: string | null;
	} | null;
	envelope?: MailgunEnvelopeObject | null;
};

/** Filter by event severity, if exists. Currently for failed events only. See [Tracking Failures](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/#tracking-failures) */
export type MailgunEventSeverityType = string;

/** The event name. See [Events](https://documentation.mailgun.com/docs/mailgun/user-manual/events/#introduction-to-events) */
export type MailgunEventType = string;

export type MailgunListMemberResponse = {
	/** The email address of the mailing list */
	address?: string | null;
	/** The name of the mailing list */
	name?: string | null;
	/** A JSON-encoded dictionary string with arbitrary parameters, e.g. {"gender":"female","age":27} */
	vars?: Record<string, MailgunJsonValue> | null;
	/** Whether the member is subscribed or not */
	subscribed?: boolean | null;
};

export type MailgunMailingListResponse = {
	/** The email address of the mailing list */
	address?: string | null;
	/** The name of the mailing list */
	name?: string | null;
	/** A description of the mailing list */
	description?: string | null;
	/** List access level, one of: readonly, members, everyone */
	access_level?: string | null;
	/** Set where replies should go: list or sender */
	reply_preference?: string | null;
	/** Timestamp indicating the mailing list creation time in RFC 5322 format */
	created_at?: string | null;
	/** The number of members on the mailing list */
	members_count?: number | null;
};

export type MailgunMessageObject = {
	attachments?: Array<{
		/** The name of the file attached to the message */
		filename?: string | null;
		/** The type of the content attached to the message */
		'content-type'?: string | null;
		/** The attachment size in bytes */
		size?: number | null;
	}> | null;
	headers?: {
		'message-id'?: string | null;
		/** Message FROM header */
		from?: string | null;
		/** Message TO header */
		to?: string | null;
		/** Message Subject */
		subject?: string | null;
	} | null;
	/** Total message size, in bytes */
	size?: number | null;
	/** Date/Time the message was scheduled for delivery on ingest */
	'scheduled-for'?: string | null;
};

export type MailgunPaginateListMemberResponse = {
	paging?: {
		first?: string | null;
		next?: string | null;
		last?: string | null;
		previous?: string | null;
	} | null;
	items?: Array<MailgunListMemberResponse> | null;
};

export type MailgunPaginateMailingListResponse = {
	paging?: {
		/** URL to the first page */
		first?: string | null;
		/** URL to the next page */
		next?: string | null;
		/** URL to the previous page */
		previous?: string | null;
		/** URL to the last page */
		last?: string | null;
	} | null;
	items?: Array<MailgunMailingListResponse> | null;
};

export type MailgunRouteResponse = {
	/** Unique identifier of the route */
	id?: string | null;
	/** Smaller number indicates higher priority. Higher priority routes are handled first. */
	priority?: number | null;
	/** An arbitrary string. */
	description?: string | null;
	/** The filtering rule. */
	expression?: string | null;
	/** These actions are executed when the expression evaluates to True. */
	actions?: Array<string> | null;
	/** Timestamp indicating when the route was created in RFC1123 format */
	created_at?: string | null;
};

export type MailgunGithubComMailgunAccountsApiCustomMessageLimitResponse = {
	/** The custom limit set for the account */
	limit?: number | null;
	/** The number of messages already sent */
	current?: number | null;
	/** The timeframe for which the limit applies - m for months, d for days, h for hours */
	period?: string | null;
};

export type MailgunGithubComMailgunAccountsApiFeaturesResponse = Record<
	string,
	MailgunJsonValue
>;

export type MailgunGithubComMailgunAccountsApiGenericMessage = {
	/** Response message */
	message?: string | null;
};

export type MailgunGithubComMailgunAccountsApiGenericSuccess = {
	/** Indicates success of request */
	success?: boolean | null;
};

export type MailgunGithubComMailgunAccountsApiHTTPSigningKey = {
	/** Success message */
	message?: string | null;
	/** Decoded webhook signing key */
	http_signing_key?: string | null;
};

export type MailgunGithubComMailgunAccountsApiRecipientResponse = {
	/** Email address of sandbox domain recipient */
	email?: string | null;
	/** Activated/verified status of the recipient */
	activated?: boolean | null;
};

export type MailgunGithubComMailgunAccountsApiSubaccount = {
	/** The ID of the subaccount */
	id?: string | null;
	/** The name of the subaccount */
	name?: string | null;
	/** The date when the account was created serialized as RFC 1123 (HTTP-date) string in GMT (UTC) */
	created_at?: string | null;
	/** The date when the account was last updated serialized as RFC 1123 (HTTP-date) string in GMT (UTC) */
	updated_at?: string | null;
	status?: MailgunGithubComMailgunAccountsApiSubaccountStatus | null;
	features?: MailgunGithubComMailgunAccountsApiFeaturesResponse | null;
};

export type MailgunGithubComMailgunAccountsApiSubaccountListResponse = {
	subaccounts?: Array<MailgunGithubComMailgunAccountsApiSubaccount> | null;
	/** The total number of subaccounts */
	total?: number | null;
};

export type MailgunGithubComMailgunAccountsApiSubaccountResponse = {
	subaccount?: MailgunGithubComMailgunAccountsApiSubaccount | null;
};

/** The status of the subaccount */
export type MailgunGithubComMailgunAccountsApiSubaccountStatus = string;

/** Alert channel type. */
export type MailgunGithubComMailgunAlertsChannelsChannel = string;

export type MailgunGithubComMailgunAlertsInternalApiListAlertsEventsResp = {
	events?: Array<string> | null;
};

export type MailgunGithubComMailgunAlertsInternalApiListSlackChannelsResp = {
	items?: Array<MailgunGithubComMailgunAlertsInternalApiSlackChannel> | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunAlertsInternalApiResetWebhooksSigningKeyResp =
	{
		signing_key?: string | null;
	};

export type MailgunGithubComMailgunAlertsInternalApiSettingsResponse = {
	events?: Array<MailgunGithubComMailgunAlertsInternalSettingsEventSettings> | null;
	webhooks?: MailgunGithubComMailgunAlertsInternalSettingsWebhooks | null;
	slack?: MailgunGithubComMailgunAlertsInternalSettingsSlack | null;
};

export type MailgunGithubComMailgunAlertsInternalApiSlackChannel = {
	id?: string | null;
	name?: string | null;
	is_archived?: boolean | null;
};

export type MailgunGithubComMailgunAlertsInternalSettingsChannelSettings = {
	/** For webhook channel. */
	url?: string | null;
	/** For email channel */
	emails?: Array<string> | null;
	/** For slack channel */
	channel_ids?: Array<string> | null;
	/** List of disabled Slack channels. */
	disabled_channel_ids?: {
		[key: string]: MailgunGithubComMailgunAlertsInternalSettingsDisabledChannel;
	} | null;
};

export type MailgunGithubComMailgunAlertsInternalSettingsDisabledChannel = {
	/** When the channel was disabled. */
	disabled_at?: string | null;
	/** Why the channel was disabled. */
	reason?: string | null;
};

export type MailgunGithubComMailgunAlertsInternalSettingsEventSettings = {
	/** The unique identifier for the alert settings record. */
	id?: string | null;
	/** The event type that is alerted on. Check GET /v1/alerts/events for possible values. */
	event_type?: string | null;
	/** The delivery channel for the alert. */
	channel?: MailgunGithubComMailgunAlertsChannelsChannel | null;
	/** This object contains channel-specific settings. */
	settings?: MailgunGithubComMailgunAlertsInternalSettingsChannelSettings | null;
	/** When present, the timestamp indicating when a webhook endpoint was disabled. */
	disabled_at?: string | null;
};

export type MailgunGithubComMailgunAlertsInternalSettingsSlack = {
	token?: string | null;
	team_id?: string | null;
	team_name?: string | null;
	scope?: string | null;
};

export type MailgunGithubComMailgunAlertsInternalSettingsWebhooks = {
	signing_key?: string | null;
};

export type MailgunGithubComMailgunAnalyticsClientGolangDimension = {
	/** The dimension */
	dimension?: string | null;
	/** The dimension value */
	value?: string | null;
	/** The dimension value in displayable form */
	display_value?: string | null;
};

export type MailgunGithubComMailgunAnalyticsClientGolangMetrics = {
	accepted_incoming_count?: number | null;
	accepted_outgoing_count?: number | null;
	accepted_count?: number | null;
	delivered_smtp_count?: number | null;
	delivered_http_count?: number | null;
	delivered_optimized_count?: number | null;
	delivered_count?: number | null;
	stored_count?: number | null;
	sent_count?: number | null;
	opened_count?: number | null;
	clicked_count?: number | null;
	unique_opened_count?: number | null;
	unique_clicked_count?: number | null;
	unsubscribed_count?: number | null;
	complained_count?: number | null;
	failed_count?: number | null;
	temporary_failed_count?: number | null;
	permanent_failed_count?: number | null;
	esp_block_count?: number | null;
	temporary_failed_esp_block_count?: number | null;
	permanent_failed_esp_block_count?: number | null;
	rate_limit_count?: number | null;
	webhook_count?: number | null;
	permanent_failed_optimized_count?: number | null;
	permanent_failed_old_count?: number | null;
	bounced_count?: number | null;
	hard_bounces_count?: number | null;
	soft_bounces_count?: number | null;
	delayed_bounce_count?: number | null;
	suppressed_bounces_count?: number | null;
	suppressed_unsubscribed_count?: number | null;
	suppressed_complaints_count?: number | null;
	delivered_first_attempt_count?: number | null;
	delayed_first_attempt_count?: number | null;
	delivered_subsequent_count?: number | null;
	delivered_two_plus_attempts_count?: number | null;
	processed_count?: number | null;
	delivered_rate?: string | null;
	opened_rate?: string | null;
	clicked_rate?: string | null;
	unique_opened_rate?: string | null;
	unique_clicked_rate?: string | null;
	unsubscribed_rate?: string | null;
	complained_rate?: string | null;
	bounce_rate?: string | null;
	hard_bounce_rate?: string | null;
	soft_bounce_rate?: string | null;
	fail_rate?: string | null;
	permanent_fail_rate?: string | null;
	temporary_fail_rate?: string | null;
	delayed_rate?: string | null;
	email_validation_count?: number | null;
	email_validation_public_count?: number | null;
	email_validation_valid_count?: number | null;
	email_validation_single_count?: number | null;
	email_validation_bulk_count?: number | null;
	email_validation_list_count?: number | null;
	email_validation_mailgun_count?: number | null;
	email_validation_mailjet_count?: number | null;
	email_preview_count?: number | null;
	email_preview_failed_count?: number | null;
	link_validation_count?: number | null;
	link_validation_failed_count?: number | null;
	seed_test_count?: number | null;
	accessibility_count?: number | null;
	accessibility_failed_count?: number | null;
	image_validation_count?: number | null;
	image_validation_failed_count?: number | null;
};

export type MailgunGithubComMailgunAnalyticsClientGolangPagination = {
	/** Colon-separated value indicating column name and sort direction e.g. 'domain:asc'. */
	sort?: string | null;
	/** The number of items to skip over when satisfying the request. To get the first page of data set skip to zero. Then increment the skip by the limit for subsequent calls. */
	skip?: number | null;
	/** The maximum number of items returned in the response. */
	limit?: number | null;
	/** The total number of items in the query result set. */
	total?: number | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiRegularAggregates = {
	metrics?: MailgunGithubComMailgunAnalyticsInternalApiRegularMetrics | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiRegularItem = {
	dimensions?: Array<MailgunGithubComMailgunAnalyticsClientGolangDimension> | null;
	metrics?: MailgunGithubComMailgunAnalyticsInternalApiRegularMetrics | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiRegularMetrics = {
	accepted_incoming_count?: number | null;
	accepted_outgoing_count?: number | null;
	accepted_count?: number | null;
	delivered_smtp_count?: number | null;
	delivered_http_count?: number | null;
	delivered_optimized_count?: number | null;
	delivered_count?: number | null;
	stored_count?: number | null;
	processed_count?: number | null;
	sent_count?: number | null;
	opened_count?: number | null;
	clicked_count?: number | null;
	unique_opened_count?: number | null;
	unique_clicked_count?: number | null;
	unsubscribed_count?: number | null;
	complained_count?: number | null;
	failed_count?: number | null;
	temporary_failed_count?: number | null;
	permanent_failed_count?: number | null;
	/** Use instead of esp_block_count. */
	temporary_failed_esp_block_count?: number | null;
	permanent_failed_esp_block_count?: number | null;
	rate_limit_count?: number | null;
	webhook_count?: number | null;
	permanent_failed_optimized_count?: number | null;
	permanent_failed_old_count?: number | null;
	bounced_count?: number | null;
	hard_bounces_count?: number | null;
	soft_bounces_count?: number | null;
	delayed_bounce_count?: number | null;
	suppressed_bounces_count?: number | null;
	suppressed_unsubscribed_count?: number | null;
	suppressed_complaints_count?: number | null;
	delivered_first_attempt_count?: number | null;
	delayed_first_attempt_count?: number | null;
	delivered_subsequent_count?: number | null;
	delivered_two_plus_attempts_count?: number | null;
	delivered_rate?: string | null;
	opened_rate?: string | null;
	clicked_rate?: string | null;
	unique_opened_rate?: string | null;
	unique_clicked_rate?: string | null;
	unsubscribed_rate?: string | null;
	complained_rate?: string | null;
	bounce_rate?: string | null;
	fail_rate?: string | null;
	permanent_fail_rate?: string | null;
	temporary_fail_rate?: string | null;
	delayed_rate?: string | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiRegularMetricsResponse =
	{
		start?: string | null;
		end?: string | null;
		resolution?: string | null;
		duration?: string | null;
		dimensions?: Array<string> | null;
		pagination?: MailgunGithubComMailgunAnalyticsClientGolangPagination | null;
		items?: Array<MailgunGithubComMailgunAnalyticsInternalApiRegularItem> | null;
		aggregates?: MailgunGithubComMailgunAnalyticsInternalApiRegularAggregates | null;
	};

export type MailgunGithubComMailgunAnalyticsInternalApiUsageAggregates = {
	metrics?: MailgunGithubComMailgunAnalyticsInternalApiUsageMetrics | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiUsageItem = {
	dimensions?: Array<MailgunGithubComMailgunAnalyticsClientGolangDimension> | null;
	metrics?: MailgunGithubComMailgunAnalyticsInternalApiUsageMetrics | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiUsageMetrics = {
	processed_count?: number | null;
	email_validation_count?: number | null;
	email_validation_public_count?: number | null;
	email_validation_valid_count?: number | null;
	email_validation_single_count?: number | null;
	email_validation_bulk_count?: number | null;
	email_validation_list_count?: number | null;
	email_validation_mailgun_count?: number | null;
	email_validation_mailjet_count?: number | null;
	email_preview_count?: number | null;
	email_preview_failed_count?: number | null;
	link_validation_count?: number | null;
	link_validation_failed_count?: number | null;
	seed_test_count?: number | null;
	ip_blocklist_monitoring_count?: number | null;
	domain_blocklist_monitoring_count?: number | null;
};

export type MailgunGithubComMailgunAnalyticsInternalApiUsageMetricsResponse = {
	start?: string | null;
	end?: string | null;
	resolution?: string | null;
	duration?: string | null;
	dimensions?: Array<string> | null;
	pagination?: MailgunGithubComMailgunAnalyticsClientGolangPagination | null;
	items?: Array<MailgunGithubComMailgunAnalyticsInternalApiUsageItem> | null;
	aggregates?: MailgunGithubComMailgunAnalyticsInternalApiUsageAggregates | null;
};

export type MailgunGithubComMailgunBandersnatchApiDomainListResponse = {
	items?: Array<MailgunGithubComMailgunBandersnatchModelDomain> | null;
	total_items?: number | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingURLs | null;
};

export type MailgunGithubComMailgunBandersnatchApiListHistoryResponse = {
	items?: Array<MailgunGithubComMailgunBandersnatchModelHistoryRecord> | null;
	total_items?: number | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingURLs | null;
};

export type MailgunGithubComMailgunBandersnatchModelDomain = {
	id?: string | null;
	account_id?: string | null;
	account_name?: string | null;
	name?: string | null;
	registered_at?: string | null;
	pool?: string | null;
	override?: boolean | null;
	bounce_rate?: number | null;
	complaint_rate?: number | null;
	processed_count?: number | null;
};

export type MailgunGithubComMailgunBandersnatchModelHistoryRecord = {
	id?: string | null;
	owning_account_id?: string | null;
	account_id?: string | null;
	account_name?: string | null;
	domain_id?: string | null;
	domain_name?: string | null;
	new_band?: string | null;
	prev_band?: string | null;
	reason?: string | null;
	bounce_rate?: number | null;
	complaint_rate?: number | null;
	processed_count?: number | null;
	initiated_by?: string | null;
	timestamp?: string | null;
};

export type MailgunGithubComMailgunBlackbookApiDeleteWhitelistRecordResponse = {
	/** Response message */
	message?: string | null;
	/** Domain or address */
	value?: string | null;
};

export type MailgunGithubComMailgunBlackbookApiGetBouncesPaginationResponse = {
	items?: Array<MailgunGithubComMailgunBlackbookModelBounce> | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunBlackbookApiGetComplaintsPaginationResponse =
	{
		items?: Array<MailgunGithubComMailgunBlackbookModelComplaint> | null;
		paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
	};

export type MailgunGithubComMailgunBlackbookApiGetUnsubscribesPaginationResponse =
	{
		items?: Array<MailgunGithubComMailgunBlackbookModelUnsubscribe> | null;
		paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
	};

export type MailgunGithubComMailgunBlackbookApiGetWhitelistPaginationResponse =
	{
		items?: Array<MailgunGithubComMailgunBlackbookModelWhitelist> | null;
		paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
	};

export type MailgunGithubComMailgunBlackbookApiInsertWhitelistRecordResponse = {
	/** Response message */
	message?: string | null;
	/** Type of allowlist */
	type?: string | null;
	/** Domain or address */
	value?: string | null;
};

export type MailgunGithubComMailgunBlackbookApiSuppressionResponse = {
	/** Response message */
	message?: string | null;
	/** Email address */
	address?: string | null;
};

export type MailgunGithubComMailgunBlackbookModelBounce = {
	/** Email address for the original recipient */
	address?: string | null;
	/** SMTP error code */
	code?: string | null;
	/** SMTP error message */
	error?: string | null;
	/** Timestamp for when the Bounce event was received in RFC822 format */
	created_at?: MailgunGithubComMailgunMimeRFC822Time | null;
};

export type MailgunGithubComMailgunBlackbookModelComplaint = {
	/** Email address for the original recipient */
	address?: string | null;
	/** Timestamp for when the Complaint event was received in RFC822 format */
	created_at?: MailgunGithubComMailgunMimeRFC822Time | null;
};

export type MailgunGithubComMailgunBlackbookModelUnsubscribe = {
	/** Email address for the original recipient */
	address?: string | null;
	/** Any tags present on the message the user clicked Unsubscribe on */
	tags?: Array<string> | null;
	/** Timestamp for when the unsubscribe request was received in RFC822 format */
	created_at?: MailgunGithubComMailgunMimeRFC822Time | null;
};

export type MailgunGithubComMailgunBlackbookModelWhitelist = {
	/** Type of allowlist */
	type?: string | null;
	/** Domain or address allowlisted */
	value?: string | null;
	/** Timestamp for when the entry was created in RFC822 format */
	createdAt?: MailgunGithubComMailgunMimeRFC822Time | null;
	/** User-provided reason for allowlisting */
	reason?: string | null;
};

export type MailgunGithubComMailgunBounceClassificationEntitiesMetricsCountsAndRates =
	{
		critical_bounce_count?: number | null;
		non_critical_bounce_count?: number | null;
		critical_delay_count?: number | null;
		non_critical_delay_count?: number | null;
		/** Total bounces and delays */
		classified_failures_count?: number | null;
		/** null for Spam Filters */
		delivered_smtp_count?: number | null;
		/** Percentages; null for Spam Filters */
		critical_bounce_rate?: number | null;
		/** Percentages; null for Spam Filters */
		non_critical_bounce_rate?: number | null;
		/** Percentages; null for Spam Filters */
		critical_delay_rate?: number | null;
		/** Percentages; null for Spam Filters */
		non_critical_delay_rate?: number | null;
	};

export type MailgunGithubComMailgunBounceClassificationEntitiesMetricsItem = {
	'account.id'?: string | null;
	'account.name'?: string | null;
	'entity-name'?: string | null;
	'recipient-provider'?: string | null;
	'recipient-domain'?: string | null;
	'domain.name'?: string | null;
	'envelope.i-ip-pool-id'?: string | null;
	'envelope.i-ip-pool-name'?: string | null;
	'envelope.sending-ip'?: string | null;
	timestamp?: string | null;
	/** Concatenated tags, e.g. 'tag1, tag2' */
	tags?: string | null;
	tag?: string | null;
	criticality?: string | null;
	severity?: string | null;
	category?: string | null;
	'group-id'?: string | null;
	'sample-text'?: string | null;
	explanation?: string | null;
	/** Counts and rates */
	metrics?: MailgunGithubComMailgunBounceClassificationEntitiesMetricsCountsAndRates | null;
};

/** Resolution of the metrics. */
export type MailgunGithubComMailgunBounceClassificationEntitiesResolution =
	string;

/** Dimension */
export type MailgunGithubComMailgunBounceClassificationInternalApiDimension =
	string;

export type MailgunGithubComMailgunBounceClassificationInternalApiMetricsResponse =
	{
		/** A start timestamp in RFC 2822 format: https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format */
		start?: string | null;
		/** An end timestamp in RFC 2822 format: https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format */
		end?: string | null;
		/** 'resolution' from the request */
		resolution?: MailgunGithubComMailgunBounceClassificationEntitiesResolution | null;
		/** 'duration' from the request */
		duration?: string | null;
		/** 'dimensions' from the request */
		dimensions?: Array<MailgunGithubComMailgunBounceClassificationInternalApiDimension> | null;
		pagination?: MailgunGithubComMailgunBounceClassificationInternalApiPaginationResp | null;
		items?: Array<MailgunGithubComMailgunBounceClassificationEntitiesMetricsItem | null> | null;
	};

export type MailgunGithubComMailgunBounceClassificationInternalApiPaginationResp =
	{
		/** 'sort' from the request */
		sort?: string | null;
		/** 'skip' from the request */
		skip?: number | null;
		/** 'limit' from the request */
		limit?: number | null;
		/** The total number of items in the query result set. */
		total?: number | null;
	};

export type MailgunGithubComMailgunCerberusCredentialsCreateCredsResp = {
	/** Response message */
	message?: string | null;
	/** Note to store password (when generated by Mailgun) */
	note?: string | null;
	/** Credential username/password values (when generated by Mailgun) */
	credentials?: { [key: string]: string } | null;
};

export type MailgunGithubComMailgunCerberusCredentialsCredentialMetadata = {
	/** The email address-style username associated with this credential */
	mailbox?: string | null;
	/** The email address-style username associated with this credential */
	login?: string | null;
	/** When the credential was created in RFC 2822 format with numeric timezone offset (UTC time) */
	created_at?: string | null;
	size_bytes?: string | null;
	is_disabled?: boolean | null;
	disabled_reason?: string | null;
};

export type MailgunGithubComMailgunCerberusCredentialsDeleteCredsResp = {
	/** Response message */
	message?: string | null;
	/** The mailbox username associated with the deleted credentials */
	spec?: string | null;
};

export type MailgunGithubComMailgunCerberusCredentialsDeleteDomainCredsResp = {
	/** Response message */
	message?: string | null;
	/** The number of credentials deleted */
	count?: number | null;
};

export type MailgunGithubComMailgunCerberusCredentialsListCredsResp = {
	items?: Array<MailgunGithubComMailgunCerberusCredentialsCredentialMetadata> | null;
	/** The number of credentials described in 'items' */
	total_count?: number | null;
};

export type MailgunGithubComMailgunCerberusKeysCreateKeyResp = {
	/** Response message */
	message?: string | null;
	key?: MailgunGithubComMailgunCerberusKeysKeyInfoSecretResp | null;
};

export type MailgunGithubComMailgunCerberusKeysKeyInfoResp = {
	/** The ID for the key */
	id?: string | null;
	/** The description provided for the key upon its creation */
	description?: string | null;
	/** The type of the key which determines how it can be used */
	kind?: MailgunGithubComMailgunCerberusKeysKind | null;
	/** The role of the key which determines its scope in CRUD operations that have role-based access control */
	role?: MailgunGithubComMailgunCerberusKeysRole | null;
	/** When the key was created in ISO 8601 date-time format without timezone offset (UTC time) */
	created_at?: string | null;
	/** When the key was last updated in ISO 8601 date-time format without timezone offset (UTC time) */
	updated_at?: string | null;
	/** When the key will expire in ISO 8601 date-time format without timezone offset (UTC time) */
	expires_at?: string | null;
	/** The reason for the key's disablement if applicable */
	disabled_reason?: string | null;
	/** Whether or not the key is disabled from use */
	is_disabled?: boolean | null;
	domain_name?: string | null;
	requestor?: string | null;
	user_name?: string | null;
};

export type MailgunGithubComMailgunCerberusKeysKeyInfoSecretResp = {
	/** The ID for the key */
	id?: string | null;
	/** The description provided for the key upon its creation */
	description?: string | null;
	/** The type of the key which determines how it can be used */
	kind?: MailgunGithubComMailgunCerberusKeysKind | null;
	/** The role of the key which determines its scope in CRUD operations that have role-based access control */
	role?: MailgunGithubComMailgunCerberusKeysRole | null;
	/** When the key was created in ISO 8601 date-time format without timezone offset (UTC time) */
	created_at?: string | null;
	/** When the key was last updated in ISO 8601 date-time format without timezone offset (UTC time) */
	updated_at?: string | null;
	/** When the key will expire in ISO 8601 date-time format without timezone offset (UTC time) */
	expires_at?: string | null;
	/** The reason for the key's disablement if applicable */
	disabled_reason?: string | null;
	/** Whether or not the key is disabled from use */
	is_disabled?: boolean | null;
	domain_name?: string | null;
	requestor?: string | null;
	user_name?: string | null;
	/** The full API key secret in plain text returned only once upon key creation */
	secret?: string | null;
};

export type MailgunGithubComMailgunCerberusKeysKeysResp = {
	/** The number of keys returned in 'items' */
	total_count?: number | null;
	items?: Array<MailgunGithubComMailgunCerberusKeysKeyInfoResp> | null;
};

/** Kind */
export type MailgunGithubComMailgunCerberusKeysKind = string;

export type MailgunGithubComMailgunCerberusKeysPublicKeyResp = {
	/** The account public key */
	key?: string | null;
	/** Response message */
	message?: string | null;
};

/** Role */
export type MailgunGithubComMailgunCerberusKeysRole = string;

export type MailgunGithubComMailgunCerberusWhitelistV2WhitelistResp = {
	/** Allowlisted IP address entries on the account */
	addresses?: Array<MailgunGithubComMailgunCerberusWhitelistWhitelistRespEntry> | null;
};

export type MailgunGithubComMailgunCerberusWhitelistWhitelistRespEntry = {
	/** Allowlisted IP address */
	ip_address?: string | null;
	/** Description of the allowlisted IP address */
	description?: string | null;
};

export type MailgunGithubComMailgunDomainsClientGolangDisabled = {
	/** Code indicating the reason for the domain being disabled */
	code?: string | null;
	/** Additional information about why the domain was disabled */
	note?: string | null;
	/** Indicates whether the domain is permanently disabled */
	permanently?: boolean | null;
	/** Additional information about why the domain was disabled */
	reason?: string | null;
	/** Timestamp in RFC1123 format indicating when the domain will be re-enabled if the disablement is temporary */
	until?: string | null;
};

export type MailgunGithubComMailgunDomainsClientGolangDomain = {
	/** URL that a copy of each successfully delivered message is going to be posted to. */
	archive_to?: string | null;
	/** Timestamp indicating when the domain was created in RFC1123 format */
	created_at?: string | null;
	/** Unique identifier of the domain */
	id?: string | null;
	/** Indicates whether the domain is currently disabled */
	is_disabled?: boolean | null;
	/** Fully qualified domain name registered with Mailgun */
	name?: string | null;
	/** If true Mailgun will only send messages over a TLS connection */
	require_tls?: boolean | null;
	/** If true Mailgun will not verify the certificate and hostname when setting up a TLS connection */
	skip_verification?: boolean | null;
	/** SMTP login username for the domain, only present if the user provides an smtp_password. Use the Credentials API for SMTP credentials management */
	smtp_login?: string | null;
	/** Optional SMTP password for the domain used for SMTP authentication */
	smtp_password?: string | null;
	/** Action to take when a message is flagged as spam. Options are disabled, tag, or block */
	spam_action?: string | null;
	/** The subaccount ID the domain belongs to. This field is only present if the domain is associated with a subaccount */
	subaccount_id?: string | null;
	/** Current verification status of the domain */
	state?: string | null;
	/** Classification of the domain. Possible values are custom or sandbox */
	type?: string | null;
	/** Custom tracking host for the domain used for tracking opens and clicks if configured */
	tracking_host?: string | null;
	/** If true Mailgun manages DKIM key generation and DNS record configuration automatically */
	use_automatic_sender_security?: boolean | null;
	/** If true Personally Identifiable Information (PII) will be redacted from the payload of any webhook posted for this domain */
	webhooks_redact_pii?: boolean | null;
	/** Subdomain prefix used for open and click tracking */
	web_prefix?: string | null;
	/** Protocol scheme used for tracking */
	web_scheme?: string | null;
	/** Indicates if the domain is a wildcard domain and can receive emails for any subdomain */
	wildcard?: boolean | null;
	/** Optional field containing additional details about the domain's disabled status if applicable */
	disabled?: MailgunGithubComMailgunDomainsClientGolangDisabled | null;
	/** If true incoming messages to this domain will be encrypted */
	encrypt_incoming_message?: boolean | null;
	/** Specifies the time-to-live (TTL) in seconds for retrieving both incoming and outgoing messages. The maximum TTL value is determined by your subscription plan */
	message_ttl?: number | null;
};

export type MailgunGithubComMailgunDomainsClientGolangRecord = {
	/** Indicates whether the DNS record is currently active */
	is_active?: boolean | null;
	/** List of Mailguns cached values for the DNS record */
	cached?: Array<string> | null;
	/** Name of the DNS record if applicable */
	name?: string | null;
	/** Priority value for MX DNS records */
	priority?: string | null;
	/** Type of DNS record such as MX TXT or CNAME */
	record_type?: string | null;
	/** Indicates whether the DNS record is valid */
	valid?: string | null;
	/** Expected value of the DNS record */
	value?: string | null;
};

export type MailgunGithubComMailgunDomainsHttpapiAccountLevelWebhookView = {
	/** Unique identifier for the webhook */
	webhook_id?: string | null;
	/** User-provided description of the webhook */
	description?: string | null;
	/** The endpoint URL where webhook events are delivered */
	url?: string | null;
	/** List of event types that trigger this webhook */
	event_types?: Array<string> | null;
	/** Timestamp indicating when the webhook was created in RFC3339 format */
	created_at?: string | null;
	/** If true, the webhook applies only to domains on this account and not to domains on its subaccounts */
	exclude_subaccounts?: boolean | null;
};

export type MailgunGithubComMailgunDomainsHttpapiAccountLevelWebhooksResp = {
	webhooks?: Array<MailgunGithubComMailgunDomainsHttpapiAccountLevelWebhookView> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiAuthorityKeysResponse = {
	items?: Array<MailgunGithubComMailgunDomainsHttpapiDomainKeyResponse | null> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiCreateAccountLevelWebhookResp =
	{
		/** Unique identifier for the webhook */
		webhook_id?: string | null;
	};

export type MailgunGithubComMailgunDomainsHttpapiCreateDomainResp = {
	/** Response message */
	message?: string | null;
	/** Details of the newly created domain */
	domain?: MailgunGithubComMailgunDomainsClientGolangDomain | null;
	/** List of DNS records required for receiving emails */
	receiving_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
	/** List of DNS records required for sending emails */
	sending_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiDomainKeyListResponse = {
	items?: Array<MailgunGithubComMailgunDomainsHttpapiDomainKeyResponse | null> | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunDomainsHttpapiDomainKeyResponse = {
	signing_domain?: string | null;
	selector?: string | null;
	dns_record?: MailgunGithubComMailgunDomainsClientGolangRecord | null;
};

export type MailgunGithubComMailgunDomainsHttpapiExceededQueueQuotaDisabledJSON =
	{
		/** End date in RFC-822 date format */
		until?: string | null;
		/** Cause description */
		reason?: string | null;
	};

export type MailgunGithubComMailgunDomainsHttpapiExceededQueueQuotaJSON = {
	/** Flag indicating no new messages are able to be submitted */
	is_disabled?: boolean | null;
	/** Disabled info */
	disabled?: MailgunGithubComMailgunDomainsHttpapiExceededQueueQuotaDisabledJSON | null;
};

export type MailgunGithubComMailgunDomainsHttpapiFindDomainByNameResp = {
	/** Domain details */
	domain?: MailgunGithubComMailgunDomainsClientGolangDomain | null;
	/** List of DNS records required for receiving emails */
	receiving_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
	/** List of DNS records required for sending emails */
	sending_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiGetAllDomainWebhooksResp = {
	/** List of webhooks */
	webhooks?: MailgunGithubComMailgunDomainsHttpapiWebhooksResponse | null;
};

export type MailgunGithubComMailgunDomainsHttpapiGetDomainSendingQueuesResp = {
	/** Message queue response */
	regular?: MailgunGithubComMailgunDomainsHttpapiExceededQueueQuotaJSON | null;
	/** Scheduled message queue response */
	scheduled?: MailgunGithubComMailgunDomainsHttpapiExceededQueueQuotaJSON | null;
};

export type MailgunGithubComMailgunDomainsHttpapiGetDomainTrackingResp = {
	tracking?: MailgunGithubComMailgunDomainsHttpapiTrackingSettings | null;
};

export type MailgunGithubComMailgunDomainsHttpapiGetDomainWebhookResp = {
	/** List of webhooks */
	webhook?: MailgunGithubComMailgunDomainsHttpapiWebhookResponse | null;
};

export type MailgunGithubComMailgunDomainsHttpapiListDomainResponse = {
	/** Total number of domains */
	total_count?: number | null;
	/** List of domains */
	items?: Array<MailgunGithubComMailgunDomainsClientGolangDomain> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiReassignDkimAuthorityResp = {
	message?: string | null;
	sending_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
	changed?: boolean | null;
};

export type MailgunGithubComMailgunDomainsHttpapiUpdateDomainKeyResp = {
	message?: string | null;
	authority?: string | null;
	selector?: string | null;
	active?: boolean | null;
};

export type MailgunGithubComMailgunDomainsHttpapiUpdateDomainResp = {
	/** Success message */
	message?: string | null;
	/** Domain object */
	domain?: MailgunGithubComMailgunDomainsClientGolangDomain | null;
	/** List of DNS records required for receiving emails */
	receiving_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
	/** List of DNS records required for sending emails */
	sending_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingClickResp =
	{
		/** A message indicating success */
		message?: string | null;
		/** Click settings */
		click?: MailgunGithubComMailgunDomainsHttpapiClickSettings | null;
	};

export type MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingOpenResp =
	{
		/** A message indicating success */
		message?: string | null;
		/** Open settings */
		open?: MailgunGithubComMailgunDomainsHttpapiOpenSettings | null;
	};

export type MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingUnsubscribeResp =
	{
		/** A message indicating success */
		message?: string | null;
		/** Unsubscribe settings */
		unsubscribe?: MailgunGithubComMailgunDomainsHttpapiUnsubscribeSettings | null;
	};

export type MailgunGithubComMailgunDomainsHttpapiVerifyDomainResponse = {
	/** Response message */
	message?: string | null;
	/** Domain record information */
	domain?: MailgunGithubComMailgunDomainsClientGolangDomain | null;
	/** List of DNS records required for sending emails */
	sending_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
	/** List of DNS records required for receiving emails */
	receiving_dns_records?: Array<MailgunGithubComMailgunDomainsClientGolangRecord | null> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiWebhookResponse = {
	/** List of webhooks */
	urls?: Array<string> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiWebhookURLs = {
	/** List of URLs */
	urls?: Array<string> | null;
};

export type MailgunGithubComMailgunDomainsHttpapiWebhooksResponse = {
	/** Accepted webhook URLs */
	accepted?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Delivered webhook URLs */
	delivered?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Opened webhook URLs */
	opened?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Clicked webhook URLs */
	clicked?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Unsubscribed webhook URLs */
	unsubscribed?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Complained webhook URLs */
	complained?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Temporary fail webhook URLs */
	temporary_fail?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
	/** Permanent fail webhook URLs */
	permanent_fail?: MailgunGithubComMailgunDomainsHttpapiWebhookURLs | null;
};

export type MailgunGithubComMailgunDomainsHttpapiClickSettings = {
	/** Whether click tracking is enabled or not */
	active?: boolean | null;
};

export type MailgunGithubComMailgunDomainsHttpapiOpenSettings = {
	/** Whether open tracking is enabled or not */
	active?: boolean | null;
	/** If the pixel should be placed at the top of the email */
	place_at_the_top?: boolean | null;
};

export type MailgunGithubComMailgunDomainsHttpapiTrackingSettings = {
	/** Open tracking settings */
	open?: MailgunGithubComMailgunDomainsHttpapiOpenSettings | null;
	/** Click tracking settings */
	click?: MailgunGithubComMailgunDomainsHttpapiClickSettings | null;
	/** Unsubscribe tracking settings */
	unsubscribe?: MailgunGithubComMailgunDomainsHttpapiUnsubscribeSettings | null;
	/** The web scheme for the domain */
	web_scheme?: string | null;
};

export type MailgunGithubComMailgunDomainsHttpapiUnsubscribeSettings = {
	/** Whether unsubscribe tracking is enabled or not */
	active?: boolean | null;
	/** The HTML footer for the unsubscribe link */
	html_footer?: string | null;
	/** The text footer for the unsubscribe link */
	text_footer?: string | null;
};

export type MailgunGithubComMailgunInfluxHttpapiGetMessageResponseBasicExample =
	{
		/** The content transfer encoding if enabled */
		'Content-Transfer-Encoding'?: string | null;
		/** The content type sent with the message with a possible boundary */
		'Content-Type'?: string | null;
		/** The full 'From' email address entry of the email */
		From?: string | null;
		/** The unique identifier of the message as defined by [RFC-2392](https://datatracker.ietf.org/doc/html/rfc2392) */
		'Message-Id'?: string | null;
		/** The MIME version of the email */
		'Mime-Version'?: string | null;
		/** Subject of the email */
		Subject?: string | null;
		/** The full 'To' email address entries */
		To?: string | null;
		/** The raw tags of the message if provided */
		'X-Mailgun-Tag'?: string | null;
		/** Just the email address from the provided 'From'' field */
		sender?: string | null;
		/** A list of email addresses from the 'To'' field */
		recipients?: string | null;
		/** The full HTML body of the full message */
		'body-html'?: string | null;
		/** The plain text body of the full message */
		'body-plain'?: string | null;
		/** Only the body of the email in HTML */
		'stripped-html'?: string | null;
		/** Only the body of the email in plain text */
		'stripped-text'?: string | null;
		/** The signature stripped from the body */
		'stripped-signature'?: string | null;
		/** The full list of headers of the MIME upon send */
		'message-headers'?: Array<Array<string>> | null;
		/** The name of the template if one was used */
		'X-Mailgun-Template-Name'?: string | null;
		/** The variables used in the template if one was used */
		'X-Mailgun-Template-Variables'?: string | null;
	};

export type MailgunGithubComMailgunInfluxHttpapiSendMessageResponse = {
	/** The unique identifier of the message as defined by [RFC-2392](https://datatracker.ietf.org/doc/html/rfc2392). */
	id?: string | null;
	/** A success message */
	message?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelAccount = {
	'parent-id'?: string | null;
	id?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelAggregates = {
	all?: number | null;
	metrics?: { [key: string]: number } | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelAttachment = {
	filename?: string | null;
	'content-type'?: string | null;
	size?: number | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelCampaign = {
	id?: string | null;
	name?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelClientInfo = {
	'client-name'?: string | null;
	'client-os'?: string | null;
	'client-type'?: string | null;
	'device-type'?: string | null;
	'user-agent'?: string | null;
	ip?: string | null;
	bot?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelDeliveryStatus = {
	message?: string | null;
	'attempt-no'?: number | null;
	code?: number | null;
	'bounce-type'?: string | null;
	description?: string | null;
	'session-seconds'?: number | null;
	'retry-seconds'?: number | null;
	'enhanced-code'?: string | null;
	'mx-host'?: string | null;
	'certificate-verified'?: boolean | null;
	tls?: boolean | null;
	utf8?: boolean | null;
	'first-delivery-attempt-seconds'?: number | null;
	'last-code'?: number | null;
	'last-message'?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelDomain = {
	name?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelEnvelope = {
	sender?: string | null;
	transport?: string | null;
	'sending-ip'?: string | null;
	targets?: string | null;
	'i-ip-pool-id'?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelFlags = {
	'is-authenticated'?: boolean | null;
	'is-system-test'?: boolean | null;
	'is-routed'?: boolean | null;
	'is-amp'?: boolean | null;
	'is-test-mode'?: boolean | null;
	'is-delayed-bounce'?: boolean | null;
	'is-callback'?: boolean | null;
	'is-encrypted'?: boolean | null;
	'is-webhook'?: boolean | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelGeoLocation = {
	city?: string | null;
	country?: string | null;
	region?: string | null;
	timezone?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelLogEvent = {
	id?: string | null;
	event?: string | null;
	'@timestamp'?: string | null;
	account?: MailgunGithubComMailgunLogsApiPkgApiModelAccount | null;
	campaigns?: Array<MailgunGithubComMailgunLogsApiPkgApiModelCampaign> | null;
	tags?: Array<string> | null;
	method?: string | null;
	'originating-ip'?: string | null;
	'api-key-id'?: string | null;
	'delivered-at'?: string | null;
	'delivery-status'?: MailgunGithubComMailgunLogsApiPkgApiModelDeliveryStatus | null;
	'i-delivery-optimizer'?: string | null;
	domain?: MailgunGithubComMailgunLogsApiPkgApiModelDomain | null;
	recipient?: string | null;
	'recipient-domain'?: string | null;
	'recipient-provider'?: string | null;
	envelope?: MailgunGithubComMailgunLogsApiPkgApiModelEnvelope | null;
	storage?: MailgunGithubComMailgunLogsApiPkgApiModelStorage | null;
	template?: MailgunGithubComMailgunLogsApiPkgApiModelTemplate | null;
	'log-level'?: string | null;
	'user-variables'?: string | null;
	message?: MailgunGithubComMailgunLogsApiPkgApiModelMessage | null;
	flags?: MailgunGithubComMailgunLogsApiPkgApiModelFlags | null;
	'primary-dkim'?: string | null;
	ip?: string | null;
	geolocation?: MailgunGithubComMailgunLogsApiPkgApiModelGeoLocation | null;
	'client-info'?: MailgunGithubComMailgunLogsApiPkgApiModelClientInfo | null;
	severity?: string | null;
	reason?: string | null;
	routes?: MailgunGithubComMailgunLogsApiPkgApiModelRoutes | null;
	'mailing-list'?: MailgunGithubComMailgunLogsApiPkgApiModelMailingList | null;
	url?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelLogsResponse = {
	start?: string | null;
	end?: string | null;
	items?: Array<MailgunGithubComMailgunLogsApiPkgApiModelLogEvent> | null;
	pagination?: MailgunGithubComMailgunLogsApiPkgApiModelPagingResponse | null;
	aggregates?: MailgunGithubComMailgunLogsApiPkgApiModelAggregates | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelMailingList = {
	address?: string | null;
	'list-id'?: string | null;
	sid?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelMessage = {
	headers?: MailgunGithubComMailgunLogsApiPkgApiModelMessageHeaders | null;
	attachments?: Array<MailgunGithubComMailgunLogsApiPkgApiModelAttachment> | null;
	recipients?: Array<string> | null;
	size?: number | null;
	'scheduled-for'?: number | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelMessageHeaders = {
	to?: string | null;
	'message-id'?: string | null;
	from?: string | null;
	subject?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelPagingResponse = {
	/** Token to previous page */
	previous?: string | null;
	/** Token to next page */
	next?: string | null;
	/** Token to first page */
	first?: string | null;
	/** Token to last page */
	last?: string | null;
	/** Total number of items */
	total?: number | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelRoutes = {
	actions?: string | null;
	description?: string | null;
	expression?: string | null;
	id?: string | null;
	priority?: number | null;
	match?: MailgunGithubComMailgunLogsApiPkgApiModelRoutesMatch | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelRoutesMatch = {
	recipient?: string | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelStorage = {
	region?: string | null;
	env?: string | null;
	key?: string | null;
	url?: Array<string> | null;
};

export type MailgunGithubComMailgunLogsApiPkgApiModelTemplate = {
	name?: string | null;
	version?: string | null;
	'is-text'?: boolean | null;
};

export type MailgunGithubComMailgunMimeRFC822Time = string;

export type MailgunGithubComMailgunPathfinderHttpapiForward = {
	urls?: Array<string> | null;
	recipients?: Array<string> | null;
	store?: string | null;
};

export type MailgunGithubComMailgunPathfinderHttpapiForwardsRule = {
	id?: string | null;
	account_id?: string | null;
	domain_name?: string | null;
	domain_id?: string | null;
	match?: string | null;
	forward?: MailgunGithubComMailgunPathfinderHttpapiForward | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type MailgunGithubComMailgunPathfinderHttpapiListForwardsRulesResp = {
	items?: Array<MailgunGithubComMailgunPathfinderHttpapiForwardsRule> | null;
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunPendulumApiDomain = {
	id?: string | null;
	account_id?: string | null;
	sid?: string | null;
	name?: string | null;
	state?: string | null;
	active_selector?: string | null;
	rotation_enabled?: string | null;
	rotation_interval?: string | null;
	records?: Array<MailgunGithubComMailgunPendulumDkimDNSRecord> | null;
};

export type MailgunGithubComMailgunPendulumApiDomainResponse = {
	domain?: MailgunGithubComMailgunPendulumApiDomain | null;
};

export type MailgunGithubComMailgunPendulumDkimDNSRecord = {
	name?: string | null;
	type?: string | null;
	identifier?: string | null;
	value?: string | null;
	comment?: string | null;
};

export type MailgunGithubComMailgunScaffoldHttpapiGenericResponse = {
	/** Response message */
	message?: string | null;
};

export type MailgunGithubComMailgunScaffoldHttpapiResponse = {
	[key: string]: Record<string, MailgunJsonValue>;
};

export type MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse = {
	/** Previous page URL */
	previous?: string | null;
	/** First page URL */
	first?: string | null;
	/** Next page URL */
	next?: string | null;
	/** Last page URL */
	last?: string | null;
};

export type MailgunGithubComMailgunScaffoldHttpapiPagingPagingURLs = {
	Next?: string | null;
	Previous?: string | null;
	First?: string | null;
	Last?: string | null;
};

export type MailgunGithubComMailgunTagsApiPkgApiModelCustomTime = Record<
	string,
	MailgunJsonValue
>;

export type MailgunGithubComMailgunTagsApiPkgApiModelPagination = {
	/** Colon-separated value indicating column name and sort direction e.g. 'lastseen:desc'. */
	sort?: string | null;
	/** The number of items to skip over when satisfying the request. To get the first page of data set skip to zero. Then increment the skip by the limit for subsequent calls. */
	skip?: number | null;
	/** The maximum number of items returned in the response. Default 10 max 1000. */
	limit?: number | null;
	/** The total number of tags matching the search criteria. */
	total?: number | null;
	/** Boolean indicating whether or not to include total number of items. Default false. */
	include_total?: boolean | null;
};

export type MailgunGithubComMailgunTagsApiPkgApiModelTag = {
	account_id?: string | null;
	parent_account_id?: string | null;
	tag?: string | null;
	description?: string | null;
	first_seen?: MailgunGithubComMailgunTagsApiPkgApiModelCustomTime | null;
	last_seen?: MailgunGithubComMailgunTagsApiPkgApiModelCustomTime | null;
	metrics?: MailgunGithubComMailgunAnalyticsClientGolangMetrics | null;
	account_name?: string | null;
};

export type MailgunGithubComMailgunTagsApiPkgApiModelTagLimitCountResponse = {
	limit?: number | null;
	count?: number | null;
	limit_reached?: boolean | null;
};

export type MailgunGithubComMailgunTagsApiPkgApiModelTagsResponse = {
	items?: Array<MailgunGithubComMailgunTagsApiPkgApiModelTag> | null;
	pagination?: MailgunGithubComMailgunTagsApiPkgApiModelPagination | null;
};

export type MailgunGithubComMailgunTempleHttpapiTemplateCopyRequest = {
	/** Target account ID to copy the template to */
	account_id?: string | null;
	/** Name of the new template in the target account */
	name?: string | null;
	/** Domain of the new template in the target account */
	domain?: string | null;
};

export type MailgunGithubComMailgunTempleHttpapiTemplateCopyResponse = {
	/** Response message */
	message?: string | null;
	/** Failed copy requests */
	failed_copies?: Array<MailgunGithubComMailgunTempleHttpapiTemplateCopyRequest> | null;
	/** A error that occurred during copying */
	error?: string | null;
};

export type MailgunGithubComMailgunTempleHttpapiCreateTemplateOrVersionResponse =
	{
		/** Response message */
		message?: string | null;
		/** Template details */
		template?: MailgunGithubComMailgunTempleModelTemplate | null;
	};

export type MailgunGithubComMailgunTempleHttpapiGetPageResponse = {
	/** List of items */
	items?: Array<MailgunGithubComMailgunTempleModelTemplate> | null;
	/** Pagination details */
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunTempleHttpapiGetTemplateOrVersionResponse = {
	/** Template details */
	template?: MailgunGithubComMailgunTempleModelTemplate | null;
};

export type MailgunGithubComMailgunTempleHttpapiGetVersionsPageResponse = {
	/** Template details */
	template?: MailgunGithubComMailgunTempleModelTemplate | null;
	/** Pagination details */
	paging?: MailgunGithubComMailgunScaffoldHttpapiPagingPagingResponse | null;
};

export type MailgunGithubComMailgunTempleHttpapiTemplateUpdate = {
	/** Name of the template */
	name?: string | null;
	/** Template version details */
	version?: MailgunGithubComMailgunTempleHttpapiVersionUpdate | null;
};

export type MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse =
	{
		/** Response message */
		message?: string | null;
		/** Template change details */
		template?: MailgunGithubComMailgunTempleHttpapiTemplateUpdate | null;
	};

export type MailgunGithubComMailgunTempleHttpapiVersionCopyResponse = {
	/** Response message */
	message?: string | null;
	/** Created version details */
	version?: MailgunGithubComMailgunTempleModelVersion | null;
	/** Deprecated: Use 'version' field */
	template?: MailgunGithubComMailgunTempleModelVersion | null;
};

export type MailgunGithubComMailgunTempleHttpapiVersionUpdate = {
	/** Tag of the version. Must be unique to the template */
	tag?: string | null;
};

export type MailgunGithubComMailgunTempleModelTemplate = {
	/** Name of the template */
	name?: string | null;
	/** Description of the template */
	description?: string | null;
	/** Creation date in RFC822 format */
	createdAt?: string | null;
	/** Indicate who created the template */
	createdBy?: string | null;
	/** Template ID */
	id?: string | null;
	/** Domain of the template */
	domain?: string | null;
	/** Active version information */
	version?: MailgunGithubComMailgunTempleModelVersion | null;
	/** List of template's versions */
	versions?: Array<MailgunGithubComMailgunTempleModelVersion> | null;
};

export type MailgunGithubComMailgunTempleModelVersion = {
	/** Tag of the version. Must be unique to the template */
	tag?: string | null;
	/** Template content */
	template?: string | null;
	/** Rendering engine */
	engine?: string | null;
	/** Template source */
	mjml?: string | null;
	/** Creation date in RFC822 format */
	createdAt?: string | null;
	/** Comment related to the version */
	comment?: string | null;
	/** If this flag is true */
	active?: boolean | null;
	/** Template ID */
	id?: string | null;
	/** Key value JSON object of headers to be stored with the template. Where key is the header name and value is the header value. The header names `From` */
	headers?: { [key: string]: string } | null;
};

export type MailgunGithubComMailgunTerminatorHttpapiGenerateResponse = {
	/** A message indicating the status of the request. */
	message?: string | null;
	/** The URL path to check the status of the certificate. */
	location?: string | null;
};

export type MailgunGithubComMailgunTerminatorHttpapiStatusResponse = {
	/** Status of certificate. Either 'expired' 'processing' 'active' or 'error' */
	status?: string | null;
	/** An error message if an error occurred. Null if there is no error. */
	error?: string | null;
	/** The x509 certificate in PEM format. Present only if the certificate status is 'active' 'error' or 'expired' */
	certificate?: string | null;
};

/** Alert Channel */
export type MailgunGithubComMailgunThresholdsApiAlertChannel = string;

/** Dimension */
export type MailgunGithubComMailgunThresholdsApiDimension = string;

export type MailgunGithubComMailgunThresholdsApiFilter = {
	/** The dimension to filter by. */
	dimension?: MailgunGithubComMailgunThresholdsApiDimension | null;
	/** The comparison operator. */
	comparator?: MailgunGithubComMailgunThresholdsApiFilterComparator | null;
	/** The dimension values to apply to filter. */
	values?: Array<string> | null;
};

/** Filter Comparator */
export type MailgunGithubComMailgunThresholdsApiFilterComparator = string;

export type MailgunGithubComMailgunThresholdsApiHitListItem = {
	updated_at?: string | null;
	expires_at?: string | null;
	created_at?: string | null;
	latest_value?: string | null;
	name?: string | null;
	id?: string | null;
	metric?: MailgunGithubComMailgunThresholdsApiMetric | null;
	comparator?: MailgunGithubComMailgunThresholdsApiMetricComparator | null;
	limit?: string | null;
	parent_account_id?: string | null;
	subaccount_id?: string | null;
	dimension?: MailgunGithubComMailgunThresholdsApiDimension | null;
	dimension_value?: string | null;
	warning_percent?: number | null;
	warning_level?: number | null;
	triggered?: boolean | null;
};

export type MailgunGithubComMailgunThresholdsApiHitListResponse = {
	items?: Array<MailgunGithubComMailgunThresholdsApiHitListItem> | null;
	total?: number | null;
};

/** Metric */
export type MailgunGithubComMailgunThresholdsApiMetric = string;

/** Metric Comparator */
export type MailgunGithubComMailgunThresholdsApiMetricComparator = string;

export type MailgunGithubComMailgunThresholdsApiSendAlertItem = {
	/** Timestamp of when the alert was created. */
	created_at?: string | null;
	/** Timestamp of the alert was last checked. */
	last_checked?: string | null;
	/** Timestamp of when the alert was last updated. */
	updated_at?: string | null;
	/** A description of what the alert does. */
	description?: string | null;
	/** A user-friendly name for the alert. */
	name?: string | null;
	/** The group this account belongs to. */
	account_group?: string | null;
	/** The subaccount ID this alert belongs to. */
	subaccount_id?: string | null;
	/** The parent account ID. */
	parent_account_id?: string | null;
	/** The unique identifier for the alert. */
	id?: string | null;
	/** The metric being monitored. */
	metric?: MailgunGithubComMailgunThresholdsApiMetric | null;
	/** The comparison operator. */
	comparator?: MailgunGithubComMailgunThresholdsApiMetricComparator | null;
	/** The threshold limit for the alert. */
	limit?: string | null;
	/** The dimension to apply to the metric. */
	dimension?: MailgunGithubComMailgunThresholdsApiDimension | null;
	/** The time period for the metric aggregation in the format of '1h' '1d'. */
	period?: string | null;
	/** A list of alert channels to notify. */
	alert_channels?: Array<MailgunGithubComMailgunThresholdsApiAlertChannel> | null;
	/** A list of filters to apply to the alert. */
	filters?: Array<MailgunGithubComMailgunThresholdsApiFilter> | null;
};

export type MailgunGithubComMailgunThresholdsApiSendAlertListResponse = {
	/** List of send alerts. */
	items?: Array<MailgunGithubComMailgunThresholdsApiSendAlertItem> | null;
	/** Total number of send alerts. */
	total?: number | null;
};

export type MailgunGithubComMailgunThresholdsInternalApiListTrackerListResponse =
	{
		items?: Array<MailgunGithubComMailgunThresholdsInternalModelLimittrackerTracker> | null;
		total?: number | null;
	};

export type MailgunGithubComMailgunThresholdsInternalModelCheckersCheckFilter =
	{
		dimension?: string | null;
		comparator?: string | null;
		values?: Array<string> | null;
	};

export type MailgunGithubComMailgunThresholdsInternalModelCheckersChecker = {
	created_at?: string | null;
	last_checked?: string | null;
	next_check?: string | null;
	updated_at?: string | null;
	watch_interval?: string | null;
	comparator?: string | null;
	account_group?: string | null;
	subaccount_id?: string | null;
	parent_account_id?: string | null;
	id?: string | null;
	description?: string | null;
	metric?: string | null;
	limit?: string | null;
	name?: string | null;
	dimension?: string | null;
	period?: string | null;
	warning_perc_two?: string | null;
	warning_perc_one?: string | null;
	alert_channels?: Array<string> | null;
	filters?: Array<MailgunGithubComMailgunThresholdsInternalModelCheckersCheckFilter> | null;
};

export type MailgunGithubComMailgunThresholdsInternalModelLimittrackerTracker =
	{
		id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		subaccount_id?: string | null;
		parent_account_id?: string | null;
		metric?: string | null;
		limit?: string | null;
	};

export type MailgunGithubComMailgunTowerApiStartSagaResponse = {
	message?: string | null;
	reference_id?: string | null;
};

export type MailgunGithubComMailgunTowerApiAccountItem = {
	/** list of IPs linked to the domain */
	ips?: Array<string> | null;
	/** domain name */
	domain?: string | null;
	/** a UTC timestamp in RFC3339 format representing when the IP was linked to the domain */
	linked_at?: string | null;
};

export type MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverDoc =
	{
		/** the ID of the IP pool that spillover IPs are assigned to */
		pool_id?: string | null;
	};

export type MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverResponseDoc =
	{
		/** the DIPP spillover settings for the account. This value will apply to all domains under the account */
		extra_dedicated_ips?: MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverDoc | null;
	};

export type MailgunGithubComMailgunTowerApiAccountDomainsResponse = {
	/** list of domains with the IP assigned, along with the IPs assigned to each domain */
	items?: Array<MailgunGithubComMailgunTowerApiAccountItem> | null;
	/** total number of domains with the IP assigned for the given query */
	total_count?: number | null;
};

export type MailgunGithubComMailgunTowerApiAccountGetDocResponse = {
	/** whether the IP is dedicated or shared */
	dedicated?: boolean | null;
	/** IP address */
	ip?: string | null;
	/** reverse DNS of the IP address */
	rdns?: string | null;
};

export type MailgunGithubComMailgunTowerApiAccountListIpsAccountIPDoc = {
	/** the IP address */
	address?: string | null;
	/** the id of the parent account */
	parent_account_id?: string | null;
	/** the id of the account */
	account_id?: string | null;
	/** list of pool ids */
	pool_ids?: Array<string> | null;
	/** whether the IP is dedicated */
	dedicated?: boolean | null;
	/** the time the IP was created */
	created_at?: string | null;
	/** the last time the pool was modified */
	pool_last_modified_at?: string | null;
	/** the last time the domains were modified */
	domains_last_modified_at?: string | null;
};

export type MailgunGithubComMailgunTowerApiAccountListIpsDetailedIPsResponseDoc =
	{
		/** list of IPs belonging to the account and subaccounts */
		items?: Array<MailgunGithubComMailgunTowerApiAccountListIpsAccountIPDoc> | null;
		/** total number of account IPs */
		total_count?: number | null;
	};

export type MailgunGithubComMailgunTowerApiAccountListIpsDetailsDocResponse = {
	/** the IP address */
	ip?: string | null;
	/** whether the IP is on warmup */
	is_on_warmup?: boolean | null;
	/** whether the IP is dedicated */
	dedicated?: boolean | null;
	/** whether the IP is enabled */
	enabled?: boolean | null;
};

export type MailgunGithubComMailgunTowerApiAccountListIpsDocResponse = {
	/** list of IPs that can be assigned to dedicated IP pools. */
	assignable_to_pools?: Array<string> | null;
	/** list of detailed information for each IP */
	details?: Array<MailgunGithubComMailgunTowerApiAccountListIpsDetailsDocResponse> | null;
	/** list of IPs */
	items?: Array<string> | null;
	/** total number of IPs for the given query */
	total_count?: number | null;
};

export type MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverDoc =
	{
		/** the ID of the IP pool that spillover IPs are assigned to */
		pool_id?: string | null;
	};

export type MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverResponseDoc =
	{
		/** the DIPP spillover settings for the account */
		extra_dedicated_ips?: MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverDoc | null;
	};

export type MailgunGithubComMailgunTowerApiIpPoolsListDIPPDetailsResponse = {
	/** long description of the dedicated IP pool */
	description?: string | null;
	/** list of IPs in the dedicated IP pool */
	ips?: Array<string> | null;
	/** metadata for the dedicated IP pool */
	metadata?: MailgunGithubComMailgunTowerApiIpPoolsListPoolMetadata | null;
	/** indicates if the IP pool is inherited */
	is_inherited?: boolean | null;
	/** indicates if the IP pool is linked to any domains */
	is_linked?: boolean | null;
	/** short name of the dedicated IP pool */
	name?: string | null;
	/** the id of the dedicated IP pool */
	pool_id?: string | null;
};

export type MailgunGithubComMailgunTowerApiIpPoolsListIPAssignment = {
	/** a UTC timestamp in RFC3339 format representing when the IP was linked to the pool */
	linked_at?: string | null;
};

export type MailgunGithubComMailgunTowerApiIpPoolsListPoolMetadata = {
	/** assignment metadata keyed by IP address */
	assignments?: {
		[key: string]: MailgunGithubComMailgunTowerApiIpPoolsListIPAssignment;
	} | null;
};

export type MailgunGithubComMailgunTowerApiIpPoolsListSuccessResponse = {
	/** list of dedicated IP pools of the account */
	ip_pools?: Array<MailgunGithubComMailgunTowerApiIpPoolsListDIPPDetailsResponse> | null;
	/** success if the request was successful, otherwise contains a description of the error */
	message?: string | null;
};

export type MailgunGithubComMailgunUsersApiUserAuthResponse = {
	/** The user-level auth method */
	method?: string | null;
	/** The previous auth method for the user, if applicable */
	prior_method?: string | null;
	/** Details that may be needed for an auth method */
	prior_details?: Record<string, MailgunJsonValue> | null;
};

export type MailgunGithubComMailgunUsersApiUserListResponse = {
	users?: Array<MailgunGithubComMailgunUsersApiUserResponse> | null;
	/** total number of users on the account or the total number of users that match the query */
	total?: number | null;
};

export type MailgunGithubComMailgunUsersApiUserResponse = {
	/** the user ID */
	id?: string | null;
	/** user activation status */
	activated?: boolean | null;
	/** full name of user */
	name?: string | null;
	/** disablement status of user */
	is_disabled?: boolean | null;
	/** user email address */
	email?: string | null;
	email_details?: {
		/** the full email address */
		address?: string | null;
		/** whether the email address is valid */
		is_valid?: boolean | null;
		/** reason why user email is not valid, if applicable */
		reason?: string | null;
		parts?: {
			/** email domain */
			domain?: string | null;
			/** user email identifier */
			local_part?: string | null;
			/** email display name, if applicable */
			display_name?: string | null;
		} | null;
	} | null;
	/** role of user on the account */
	role?: string | null;
	/** account ID */
	account_id?: string | null;
	/** IP address from which the user opened the account, if applicable */
	opened_ip?: string | null;
	/** whether the user is the account owner */
	is_master?: boolean | null;
	/** any optional metadata for the user */
	metadata?: Record<string, MailgunJsonValue> | null;
	/** whether 2-factor auth has been enabled for the user */
	tfa_enabled?: boolean | null;
	/** whether 2-factor auth has been activated for the user */
	tfa_active?: boolean | null;
	tfa_created_at?: string | null;
	password_updated_at?: string | null;
	preferences?: {
		/** time zone for the user */
		time_zone?: string | null;
		/** preferred timestamp format for the user's in-app experience */
		time_format?: string | null;
		/** preferred programming language */
		programming_language?: string | null;
	} | null;
	auth?: MailgunGithubComMailgunUsersApiUserAuthResponse | null;
	github_user_id?: string | null;
	salesforce_user_id?: string | null;
	/** status of migration to Sinch ID for user authentication, if applicable */
	migration_status?: string | null;
};

export type MailgunString = string;

export type MailgunOperationInputs = {
	'accountManagement.accounts.update': {
		/** The new account organization name */
		name?: string;
		/** The login session timeout period for inactivity */
		inactive_session_timeout?: number;
		/** The login session timeout period limit */
		absolute_session_timeout?: number;
		/** The url to redirect to upon logout */
		logout_redirect_url?: string;
	};
	'accountManagement.authRecipients.add': {
		/** The email address of the new recipient */
		email: string;
	};
	'accountManagement.authRecipients.delete': {
		/** The email address of the authorized recipient to be removed */
		email: string;
	};
	'accountManagement.authRecipients.list': Record<string, never>;
	'accountManagement.features.update': {
		/** JSON object encoded as a string */
		webhooks_redact_pii?: string;
		/** JSON object encoded as a string */
		ai_insights?: string;
		/** JSON object encoded as a string */
		spam_content_check_ai_analysis?: string;
	};
	'accountManagement.httpSigningKey.create': Record<string, never>;
	'accountManagement.httpSigningKey.get': Record<string, never>;
	'accountManagement.resendActivationEmail.resend': Record<string, never>;
	'accountTemplates.copy.update': {
		/** The name of the source template */
		template_name: string;
		/** List of copy requests */
		requests: Array<MailgunGithubComMailgunTempleHttpapiTemplateCopyRequestInput>;
		/** Versions to copy or all versions if empty. */
		source_versions?: Array<string>;
	};
	'accountTemplates.rename.update': {
		/** The current name of the template. */
		template_name: string;
		/** The name for the new template. */
		new_template_name: string;
	};
	'accountTemplates.templates.create': {
		/** Name of the template being stored. Supports utf-8 characters and name will be down cased. */
		name: string;
		/** Description of the template being stored */
		description?: string;
		/** Optional metadata field api user can indicate who created the template. */
		createdBy?: string;
		/** Content of the template. */
		template?: string;
		/** Initial tag of the created version. If the template parameter is provided and the tag is missing, the default value `initial` is used. */
		tag?: string;
		/** Version comment. This is valid only if a new version is being created. (template parameter is provided.) */
		comment?: string;
		/** Key value JSON object of headers to be stored with the template. Where key is the header name and value is the header value. The header names `From`, `Subject`, and `Reply-To` are the only ones currently supported. */
		headers?: string;
	};
	'accountTemplates.templates.delete': {
		/** Template name to be deleted. */
		template_name: string;
	};
	'accountTemplates.templates.deleteAll': Record<string, never>;
	'accountTemplates.templates.get': {
		/** Template name to fetch. */
		template_name: string;
		/** If this flag is set to yes the active version of the template is included in the response. */
		active?: string;
	};
	'accountTemplates.templates.list': {
		/** Name of the page to retrieve. Value can be `first`, `last`, `next`, or `previous`. Defaults to `first`. */
		page?: 'first' | 'last' | 'next' | 'previous';
		/** Number of templates to retrieve. Default and max limit is 100. */
		limit?: number;
		/** Pivot used to retrieve the next page of templates. */
		p?: string;
	};
	'accountTemplates.templates.update': {
		/** The template name. */
		template_name: string;
		/** Update description of the template being updated. */
		description: string;
	};
	'accountTemplates.versions.create': {
		/** Template name to create the new version for. */
		template_name: string;
		/** Content of the template. */
		template: string;
		/** Tag of the version that is being created. Must be unique to the template. */
		tag: string;
		/** Comment related to the version that is being created. */
		comment?: string;
		/** If this flag is set to yes, this version becomes active */
		active?: string;
		/** Key value JSON object of headers to be stored with the template. */
		headers?: string;
	};
	'accountTemplates.versions.delete': {
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version of the template to be deleted. */
		version_name: string;
	};
	'accountTemplates.versions.get': {
		/** Template name the version is for. */
		template_name: string;
		/** Tag of the version of the template to fetch. */
		version_name: string;
	};
	'accountTemplates.versions.list': {
		/** Template name to fetch the versions for. */
		template_name: string;
		/** Name of the page to retrieve. Value can be `first`, `last`, `next`, or `previous`. Defaults to `first`. */
		page?: 'first' | 'last' | 'next' | 'previous';
		/** Number of versions to retrieve. Default and max limit is 100. */
		limit?: number;
		/** Pivot used to retrieve the next page of versions. */
		p?: string;
	};
	'accountTemplates.versions.update': {
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version of the template to be updated. */
		version_name: string;
		/** Content of the template. */
		template?: string;
		/** Comment related to the version. */
		comment?: string;
		/** If this flag is set to yes, this version becomes active */
		active?: string;
		/** Key value JSON object of headers to be stored with the template. */
		headers?: string;
	};
	'accountTemplates.versionsCopy.update': {
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version to copy. */
		version_name: string;
		/** The name for the new version. If the version name already exists, the copy will fail. */
		new_version_name: string;
		/** Comment to be used for the new version. */
		comment?: string;
	};
	'accountWebhooks.delete': {
		/** The webhook ID to delete */
		webhook_id: string;
	};
	'accountWebhooks.deleteMany': {
		/** Comma-separated list of webhook IDs to delete. If provided, only these specific webhooks will be deleted. */
		webhook_ids?: string;
		/** Set to 'true' to delete all account-level webhooks. This acts as a safety mechanism to prevent accidental deletion of all webhooks. */
		all?: boolean;
	};
	'accountWebhooks.list': {
		/** Comma-separated list of webhook IDs to filter results. If specified, only webhooks with matching IDs will be returned. */
		webhook_ids?: string;
	};
	'accountWebhooks.webhooks.create': {
		/** Description for the webhook */
		description?: string;
		/** Event types to subscribe to. Use multiple times to specify multiple event types. Maximum of 3 unique URLs per event type. */
		event_types:
			| 'accepted'
			| 'clicked'
			| 'opened'
			| 'unsubscribed'
			| 'delivered'
			| 'permanent_fail'
			| 'temporary_fail'
			| 'complained'
			| Array<
					| 'accepted'
					| 'clicked'
					| 'opened'
					| 'unsubscribed'
					| 'delivered'
					| 'permanent_fail'
					| 'temporary_fail'
					| 'complained'
			  >;
		/** URL for webhook to be sent to */
		url: string;
		/** If true, the webhook applies only to domains on this account and not to domains on its subaccounts */
		exclude_subaccounts?: boolean;
	};
	'accountWebhooks.webhooks.get': {
		/** The webhook ID to retrieve */
		webhook_id: string;
	};
	'accountWebhooks.webhooks.update': {
		/** The webhook ID to update */
		webhook_id: string;
		/** Description for the webhook */
		description?: string;
		/** Event types to subscribe to. Use multiple times to specify multiple event types. Maximum of 3 unique URLs per event type. */
		event_types:
			| 'accepted'
			| 'clicked'
			| 'opened'
			| 'unsubscribed'
			| 'delivered'
			| 'permanent_fail'
			| 'temporary_fail'
			| 'complained'
			| Array<
					| 'accepted'
					| 'clicked'
					| 'opened'
					| 'unsubscribed'
					| 'delivered'
					| 'permanent_fail'
					| 'temporary_fail'
					| 'complained'
			  >;
		/** URL for webhook to be sent to */
		url: string;
		/** If true, the webhook applies only to domains on this account and not to domains on its subaccounts */
		exclude_subaccounts?: boolean;
	};
	'alerts.email.test': {
		event_type: string;
		emails: Array<string>;
	};
	'alerts.events.list': Record<string, never>;
	'alerts.settings.list': Record<string, never>;
	'alerts.settingsEvents.add': {
		/** The type of event for which you would like to receive alerts. */
		event_type: string;
		/** The delivery method for the alert. */
		channel: MailgunGithubComMailgunAlertsChannelsChannelInput;
		/** The details pertaining to the specified channel. Please note that the contents of this object differ per channel type. */
		settings: MailgunGithubComMailgunAlertsInternalSettingsChannelSettingsInput;
	};
	'alerts.settingsEvents.delete': {
		/** The settings ID. */
		id: string;
	};
	'alerts.settingsEvents.update': {
		/** The settings ID. */
		id: string;
		/** The type of event for which you would like to receive alerts. */
		event_type: string;
		/** The delivery method for the alert. */
		channel: MailgunGithubComMailgunAlertsChannelsChannelInput;
		/** The details pertaining to the specified channel. Please note that the contents of this object differ per channel type. */
		settings: MailgunGithubComMailgunAlertsInternalSettingsChannelSettingsInput;
	};
	'alerts.settingsSlack.delete': Record<string, never>;
	'alerts.settingsSlack.update': {
		token: string;
		team_id: string | null;
		team_name: string | null;
		scope: string | null;
	};
	'alerts.settingsWebhooksSigningKey.update': Record<string, never>;
	'alerts.slack.test': {
		event_type: string;
		/** If omitted would be taken from the event settings */
		channel_ids?: Array<string>;
	};
	'alerts.slackChannels.get': {
		/** The Slack channel ID. */
		id: string;
	};
	'alerts.slackChannels.list': {
		/** Encoded paging information, provided via 'next', 'first' links */
		page?: string;
		/** Limits the number of items returned in a request */
		limit?: number;
	};
	'alerts.slackOauth.delete': Record<string, never>;
	'alerts.webhooks.test': {
		event_type: string;
		url: string;
	};
	'allowlist.delete': {
		/** Domain to delete the allowlist entry from */
		domain_name: string;
		/** The address to remove */
		value: string;
	};
	'allowlist.deleteMany': {
		/** Domain to delete allowlist entries from */
		domain_name: string;
	};
	'allowlist.import.create': {
		/** Domain to update allowlist for */
		domain_name: string;
		/** CSV file to upload */
		file: FileInput;
	};
	'allowlist.whitelists.add': {
		/** Domain to add the allowlist entry to */
		domain_name: string;
		/** Valid email address if you would like to allowlist email address (prior over 'domain' parameter) */
		address: string;
		/** Valid domain name if you would like allowlist entire domain name */
		domain?: string;
	};
	'allowlist.whitelists.get': {
		/** Domain to retrieve the allowlist entry from */
		domain_name: string;
		/** The address to search for */
		value: string;
	};
	'allowlist.whitelists.list': {
		/** Domain to retrieve allowlist entries from */
		domain_name: string;
		/** Maximum number of records to return (optional, default: 100, max: 1000) */
		limit?: number;
		/** Page direction relative to the above address, can be `next`, `previous` or `last`, if empty, returns the first page */
		page?: string;
		/** address serving as a "divider" between pages */
		address: string;
		/** Filter records based on addresses that start with the specified substring. */
		term: string;
	};
	'bounceClassification.metrics.create': {
		/** A start timestamp (default: 7 days before current time). Must be in RFC 2822 format: https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format */
		start?: MailgunGithubComMailgunHolsterV4ClockRFC822TimeInput;
		/** An end timestamp (default: current time). Must be in RFC 2822 format: https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format */
		end?: MailgunGithubComMailgunHolsterV4ClockRFC822TimeInput;
		resolution?: MailgunGithubComMailgunBounceClassificationEntitiesResolutionInput;
		/** A duration in the format of '48h' '60m' '30s'. If duration is provided then it is calculated from the end date and overwrites the start date. */
		duration?: string;
		/** Dimensions. */
		dimensions?: Array<MailgunGithubComMailgunBounceClassificationInternalApiDimensionInput>;
		/** Metrics to return. See example. */
		metrics?: Array<string>;
		/** Filters to apply to the query. */
		filter?: MailgunGithubComMailgunBounceClassificationInternalApiFilterPredicateGroupInput;
		/** Include stats from all subaccounts. */
		include_subaccounts?: boolean;
		/** Attributes used for pagination and sorting. */
		pagination?: MailgunGithubComMailgunBounceClassificationInternalApiPaginationReqInput;
	};
	'bounces.add': {
		/** Domain to add the bounce to */
		domain_name: string;
		body: MailgunGithubComMailgunBlackbookApiBouncesListInput;
	};
	'bounces.delete': {
		/** Domain to delete the bounce from */
		domain_name: string;
		/** The address to remove */
		address: string;
	};
	'bounces.deleteAll': {
		/** Domain to delete bounces from */
		domain_name: string;
	};
	'bounces.get': {
		/** Domain to retrieve the bounce from */
		domain_name: string;
		/** The address to search for */
		address: string;
	};
	'bounces.import.create': {
		/** Domain to update bounces for */
		domain_name: string;
		/** CSV file to upload */
		file: FileInput;
	};
	'bounces.list': {
		/** Domain to retrieve bounces from */
		domain_name: string;
		/** Maximum number of records to return (optional, default: 100, max: 1000) */
		limit: number;
		/** Page direction relative to the above address, can be `next`, `previous` or `last`, if empty, returns the first page */
		page: string;
		/** Filter records based on addresses that start with the specified substring. */
		term: string;
	};
	'complaints.add': {
		/** Domain to add the complaint to */
		domain_name: string;
		body: MailgunGithubComMailgunBlackbookApiComplaintsListInput;
	};
	'complaints.delete': {
		/** Domain to delete the complaint from */
		domain_name: string;
		/** The address to remove */
		address: string;
	};
	'complaints.deleteAll': {
		/** Domain to delete complaints from */
		domain_name: string;
	};
	'complaints.get': {
		/** Domain to retrieve the complaint from */
		domain_name: string;
		/** The address to search for */
		address: string;
	};
	'complaints.import.create': {
		/** Domain to update complaints for */
		domain_name: string;
		/** CSV file to upload */
		file: FileInput;
	};
	'complaints.list': {
		/** Domain to retrieve complaints from */
		domain_name: string;
		/** Maximum number of records to return (optional, default: 100, max: 1000) */
		limit?: number;
		/** Page direction relative to the above address, can be `next`, `previous` or `last`, if empty, returns the first page */
		page?: string;
		/** address serving as a "divider" between pages */
		address: string;
		/** Filter records based on addresses that start with the specified substring. */
		term: string;
	};
	'credentials.create': {
		/** Hostname for new credentials */
		domain_name: string;
		/** Email address of SMTP credential user; accepts multiple values */
		login: string;
		/** Email address of SMTP credential user, may be used in place of 'login'; accepts multiple values */
		mailbox?: string;
		/** Identify if these are system account credentials, defaults to false */
		system?: boolean;
		/** Supply desired password(s) for the new credentials if preferred over generated ones; accepts multiple values */
		password?: string;
	};
	'credentials.delete': {
		/** Hostname of credentials to be deleted */
		domain_name: string;
		/** Login specification of credentials to be deleted (email address) */
		spec: string;
	};
	'credentials.deleteAll': {
		/** Hostname of credentials to be deleted */
		domain_name: string;
	};
	'credentials.list': {
		/** Hostname filter for credential results */
		domain_name: string;
		/** Number of results to skip, to help with pagination */
		skip?: number;
		/** Limit results to this many */
		limit?: number;
	};
	'credentials.update': {
		/** Hostname of credentials to be updated */
		domain_name: string;
		/** Login specification of credentials to be updated (email address) */
		spec: string;
		/** Supply desired password for the credentials to update if preferred over a generated one */
		password?: string;
	};
	'customMessageLimit.limitCustomEnable.update': Record<string, never>;
	'customMessageLimit.limitCustomMonthly.delete': Record<string, never>;
	'customMessageLimit.limitCustomMonthly.get': Record<string, never>;
	'customMessageLimit.limitCustomMonthly.update': {
		/** The limit to set */
		limit: number;
	};
	'dkimSecurity.domains.rotate': {
		/** The Domain name */
		name: string;
	};
	'dkimSecurity.domainsRotation.update': {
		/** The Domain name */
		name: string;
		/** If true, enables DKIM Auto-Rotation. If false, disables it */
		rotation_enabled: boolean;
		/** The interval at which to rotate keys. Example, '5d' for five days */
		rotation_interval?: string;
	};
	'domainKeys.dkimAuthority.update': {
		/** The domain name */
		name: string;
		/** Change the DKIM authority for a domain. If set to true, the domain will be the DKIM authority for itself even if the root domain is registered on the same mailgun account If set to false, the domain will have the same DKIM authority as the root domain registered on the same mailgun account. */
		self?: boolean;
	};
	'domainKeys.dkimSelector.update': {
		/** The domain name */
		name: string;
		/** Update the DKIM selector for a domain. If omitted no change is committed. */
		dkim_selector?: string;
	};
	'domainKeys.keys.activate': {
		/** The domain authority name you want to activate. Must be a valid domain */
		authority_name: string;
		/** The selector you want to activate for the domain key. Must be a valid dot atom */
		selector: string;
	};
	'domainKeys.keys.create': {
		/** Signing domain to be used for the new domain key */
		signing_domain: string;
		/** Selector to be used for the new domain key */
		selector: string;
		/** Key size, can be 1024 or 2048 */
		bits?: number;
		/** Private key PEM file */
		pem?: string;
	};
	'domainKeys.keys.deactivate': {
		/** The domain authority name you want to deactivate. Must be a valid domain */
		authority_name: string;
		/** The selector you want to deactivate for the domain key. Must be a valid dot atom */
		selector: string;
	};
	'domainKeys.keys.delete': {
		/** Signing Domain */
		signing_domain: string;
		/** Selector */
		selector: string;
	};
	'domainKeys.list': {
		/** Encoded paging information, provided via 'next', 'previous' links */
		page?: string;
		/** Limits the number of items returned in a request */
		limit?: number;
		/** Filter by signing domain */
		signing_domain?: string;
		/** Filter by selector */
		selector?: string;
	};
	'domainKeys.listByDomain': {
		/** The domain authority name you want to list the domain keys for. Must be a valid domain */
		authority_name: string;
	};
	'domainTemplates.copy.update': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** The name of the source template */
		template_name: string;
		/** List of copy requests */
		requests: Array<MailgunGithubComMailgunTempleHttpapiTemplateCopyRequestInput>;
		/** Versions to copy or all versions if empty. */
		source_versions?: Array<string>;
	};
	'domainTemplates.rename.update': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** The current name of the template. */
		template_name: string;
		/** The name for the new template. */
		new_template_name: string;
	};
	'domainTemplates.templates.create': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Name of the template being stored. Supports utf-8 characters and name will be down cased. */
		name: string;
		/** Description of the template being stored */
		description?: string;
		/** Optional metadata field api user can indicate who created the template. */
		createdBy?: string;
		/** Content of the template. */
		template?: string;
		/** Initial tag of the created version. If the template parameter is provided and the tag is missing, the default value `initial` is used. */
		tag?: string;
		/** Version comment. This is valid only if a new version is being created. (template parameter is provided.) */
		comment?: string;
		/** Key value JSON object of headers to be stored with the template. Where key is the header name and value is the header value. The header names `From`, `Subject`, and `Reply-To` are the only ones currently supported. These headers will be inserted into the MIME at the time we attempt delivery.… */
		headers?: string;
	};
	'domainTemplates.templates.delete': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Template name to be deleted. */
		template_name: string;
	};
	'domainTemplates.templates.deleteAll': {
		/** Domain name the template is associated with. */
		domain_name: string;
	};
	'domainTemplates.templates.get': {
		/** Domain name the template is stored under. */
		domain_name: string;
		/** Template name to fetch. */
		template_name: string;
		/** If this flag is set to yes the active version of the template is included in the response. */
		active?: string;
	};
	'domainTemplates.templates.list': {
		/** Domain name to fetch the templates for. */
		domain_name: string;
		/** Name of the page to retrieve. Value can be `first`, `last`, `next`, or `previous`. Defaults to `first`. */
		page?: 'first' | 'last' | 'next' | 'previous';
		/** Number of templates to retrieve. Default and max limit is 100. */
		limit?: number;
		/** Pivot used to retrieve the next page of templates. */
		p?: string;
	};
	'domainTemplates.templates.update': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** The template name. */
		template_name: string;
		/** Update description of the template being updated. */
		description: string;
	};
	'domainTemplates.versions.create': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Template name to create the new version for. */
		template_name: string;
		/** Content of the template. */
		template: string;
		/** Tag of the version that is being created. Must be unique to the template. */
		tag: string;
		/** Comment related to the version that is being created. */
		comment?: string;
		/** If this flag is set to yes, this version becomes active */
		active?: string;
		/** Key value JSON object of headers to be stored with the template. Where key is the header name and value is the header value. The header names `From`, `Subject`, and `Reply-To` are the only ones currently supported. These headers will be inserted into the MIME at the time we attempt delivery.… */
		headers?: string;
	};
	'domainTemplates.versions.delete': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version of the template to be deleted. */
		version_name: string;
	};
	'domainTemplates.versions.get': {
		/** Domain name the template is stored under. */
		domain_name: string;
		/** Template name the version is for. */
		template_name: string;
		/** Tag of the version of the template to fetch. */
		version_name: string;
	};
	'domainTemplates.versions.list': {
		/** Domain name to fetch the templates for. */
		domain_name: string;
		/** Template name to fetch the versions for. */
		template_name: string;
		/** Name of the page to retrieve. Value can be `first`, `last`, `next`, or `previous`. Defaults to `first`. */
		page?: 'first' | 'last' | 'next' | 'previous';
		/** Number of templates to retrieve. Default and max limit is 100. */
		limit?: number;
		/** Pivot used to retrieve the next page of templates. */
		p?: string;
	};
	'domainTemplates.versions.update': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version of the template to be updated */
		version_name: string;
		/** Content of the template. */
		template?: string;
		/** Comment related to the version that is being created. */
		comment?: string;
		/** If this flag is set to yes, this version becomes active */
		active?: string;
		/** Key value JSON object of headers to be stored with the template. Where key is the header name and value is the header value. The header names `From`, `Subject`, and `Reply-To` are the only ones currently supported. These headers will be inserted into the MIME at the time we attempt delivery. */
		headers?: string;
	};
	'domainTemplates.versionsCopy.update': {
		/** Domain name the template is associated with. */
		domain_name: string;
		/** Template name the version is stored under. */
		template_name: string;
		/** Tag of the version to copy. */
		version_name: string;
		/** The name for the new version. If the version name already exists, the copy will fail. */
		new_version_name: string;
		/** Comment to be used for the new version. */
		comment?: string;
	};
	'domainTracking.status.list': {
		/** The tracking domain of the TLS certificate, formatted as `web_prefix.domain_name` (`web_prefix` is configured in your domains settings) */
		domain: string;
	};
	'domainTracking.tracking.list': {
		/** The name of the domain to fetch tracking details for. */
		name: string;
	};
	'domainTracking.trackingClick.update': {
		/** The name of the domain you want to update */
		name: string;
		/** Set param to `htmlonly`, `true`, or `false`. Omit this param to make no change to the active status. Click tracking is consider as active if it's in the 'htmlonly' or 'true' state */
		active?: string;
	};
	'domainTracking.trackingOpen.update': {
		/** The name of the domain you want to update */
		name: string;
		/** Set this param to true or false to toggle open tracking active status. Omit this param to keep current settings. */
		active?: boolean;
		/** Setting this param to true will place the open tracking pixel at the top of the HTML body when inserted into the email mime. Omit this param to keep current setting. */
		place_at_the_top?: boolean;
	};
	'domainTracking.trackingUnsubscribe.update': {
		/** The name of the domain you want to update */
		name: string;
		/** This param will toggle the active status of unsubscribe tracking on the domain. */
		active?: boolean;
		/** Updates the html footer for the unsubscribe link inserted into the email html part of the mime. */
		html_footer?: string;
		/** Updates the text footer for the unsubscribe link inserted into the email plain part of the mime. */
		text_footer?: string;
	};
	'domainTracking.x509.create': {
		/** The tracking domain of the TLS certificate, formatted as webPrefix.domainName from domains settings */
		domain: string;
	};
	'domainTracking.x509.update': {
		/** The tracking domain of the TLS certificate, formatted as webPrefix.domainName from domains settings */
		domain: string;
	};
	'domainWebhooks.createMany': {
		/** The domain name to create webhooks for */
		domain: string;
		/** The webhook URL that will receive POST requests */
		url: string;
		/** Event types. Use multiple times to specify multiple event types. */
		event_types:
			| 'accepted'
			| 'clicked'
			| 'opened'
			| 'unsubscribed'
			| 'delivered'
			| 'permanent_fail'
			| 'temporary_fail'
			| 'complained'
			| Array<
					| 'accepted'
					| 'clicked'
					| 'opened'
					| 'unsubscribed'
					| 'delivered'
					| 'permanent_fail'
					| 'temporary_fail'
					| 'complained'
			  >;
	};
	'domainWebhooks.deleteMany': {
		/** The domain name to delete webhooks from */
		domain: string;
		/** The webhook URL to delete. The URL is removed from all event types it's associated with. To delete multiple URLs in one request, repeat the parameter (e.g., `?url=https://a.example&url=https://b.example`). */
		url: Array<string>;
	};
	'domainWebhooks.list': {
		/** Domain name you want webhooks for */
		domain: string;
	};
	'domainWebhooks.updateMany': {
		/** The domain name to update webhooks for */
		domain: string;
		/** The webhook URL to update */
		url: string;
		/** Event types to associate with this URL. Use multiple times to specify multiple event types. This replaces the existing associations. */
		event_types:
			| 'accepted'
			| 'clicked'
			| 'opened'
			| 'unsubscribed'
			| 'delivered'
			| 'permanent_fail'
			| 'temporary_fail'
			| 'complained'
			| Array<
					| 'accepted'
					| 'clicked'
					| 'opened'
					| 'unsubscribed'
					| 'delivered'
					| 'permanent_fail'
					| 'temporary_fail'
					| 'complained'
			  >;
	};
	'domainWebhooks.webhooks.get': {
		/** Domain name you want webhooks for */
		domain_name: string;
		/** The webhook type you wish to retrieve. */
		webhook_name:
			| 'accepted'
			| 'clicked'
			| 'opened'
			| 'unsubscribed'
			| 'delivered'
			| 'permanent_fail'
			| 'temporary_fail'
			| 'complained';
	};
	'domains.create': {
		/** If set to a URL, then each successfully delivered message will be submitted in an HTTP POST request to the URL. The Content-Type of the POST requests is application/mime and the request body is exactly what the recipient SMTP server received. */
		archive_to?: string;
		/** Set the DKIM host name for the domain that is being created. Note, the value must be a valid domain name, and can be the domain name being created or the root domain. This parameter cannot be used in conjunction with force_dkim_authority or force_root_dkim_host. */
		dkim_host_name?: string;
		/** The size of the new domain's DKIM key. Shall be either 1024 or 2048. */
		dkim_key_size?: string;
		/** Explicitly set the value of the DKIM selector for the domain being created. If the domain key does not already exist, one will be created. The selector must be a valid atom per RFC2822. e.g valid value `foobar`, invalid value `foo.bar` https://datatracker.ietf.org/doc/html/rfc2822#section-3.2.4 */
		dkim_selector?: string;
		/** Enable encrypting incoming messages for the given domain. This cannot be altered via API after being set for security purposes. Reach out to Support to disable if necessary. Default to false */
		encrypt_incoming_message?: boolean;
		/** If set to true, the domain will be the DKIM authority for itself even if the root domain is registered on the same mailgun account. If set to false, the domain will have the same DKIM authority as the root domain registered on the same mailgun account. Default to false. */
		force_dkim_authority?: boolean;
		/** If set to true, the root domain will be the DKIM Host for the domain being created even if the root domain itself is not registered with Mailgun. The domain being created will still need to pass domain verification with valid spf records for the domain and valid DKIM record for the root domain.… */
		force_root_dkim_host?: boolean;
		/** Allows domain to accept inbound messages received on subdomains that have MX records pointed to Mailgun. Default is false. */
		wildcard?: boolean;
		/** The name of the new domain */
		name: string;
		/** Requested IP Pool to be assigned to the domain at creation. */
		pool_id?: string;
		/** An optional, comma-separated list of IP addresses to be assigned to this domain. If not specified, all dedicated IP addresses on the account will be assigned. If the request cannot be fulfilled (e.g. a requested IP is not assigned to the account, etc), a 400 will be returned. */
		ips?: string;
		/** If set to true, this requires messages for the domain only be sent over a TLS connection. If a TLS connection cannot be established, Mailgun will not deliver the message. If set to false, Mailgun will still try and upgrade the connection, but if Mailgun cannot, the message will be delivered over… */
		require_tls?: boolean;
		/** If set to true, the certificate and hostname will not be verified when trying to establish a TLS connection and Mailgun will accept any certificate during delivery of a message. If set to false, Mailgun will verify the certificate and hostname. If either one can not be verified, a TLS connection… */
		skip_verification?: boolean;
		/** Disabled, block or tag. Default to disabled. If disabled, no spam filtering will occur for inbound messages. If block, inbound spam messages will not be delivered. If tag, inbound messages will be tagged with a spam header. See Spam Filter. */
		spam_action?: string;
		/** Password for SMTP authentication */
		smtp_password?: string;
		/** Enable Automatic Sender Security. This requires setting DNS CNAME entries for DKIM keys instead of a TXT record. Defaults to false. */
		use_automatic_sender_security?: boolean;
		/** If set to true, Personally Identifiable Information (PII) will be redacted from the payload of any webhook posted for this domain */
		webhooks_redact_pii?: boolean;
		/** Sets your open, click and unsubscribe URLs domain name prefix. Links rewritten or added by Mailgun in your emails will look like <web_scheme>://<web_prefix>.<domain_name>/... Default to email */
		web_prefix?: string;
		/** Sets your open, click and unsubscribe URLs to use http or https. Value either `http` or `https`. Defaults to http. In order for https to work, you must have a valid cert created for your domain. See Domain Tracking for TLS cert generation. */
		web_scheme?: string;
		/** Specifies the time-to-live (TTL) in seconds for retrieving both incoming and outgoing messages. The maximum TTL value is determined by your subscription plan. */
		message_ttl?: number;
	};
	'domains.delete': {
		/** The name of the domain to delete */
		name: string;
	};
	'domains.get': {
		/** The name of the domain you want to fetch */
		name: string;
	};
	'domains.list': {
		/** Max count of items. Max: 1000. Default: 100 */
		limit?: number;
		/** Get the list of items starting at the nth element. Default: 0 */
		skip?: number;
		/** Get only domains with a specific state. Can be either active, unverified or disabled. */
		state?: string;
		/** Valid sort options are `name` which defaults to asc order, `name:asc`, or `name:desc`. If sorting is not specified domains are returned in reverse creation date order. */
		sort?: string;
		/** Get only domains with a specific authority. If state is specified then only state filtering will be proceed */
		authority?: string;
		/** Search domains by the given partial or complete name. Does not support wildcards */
		search?: string;
		/** Search on every domain that belongs to any subaccounts under this account. Default to false. */
		include_subaccounts?: boolean;
	};
	'domains.update': {
		/** The name of the domain you want to update */
		name: string;
		/** If set to a URL, then each successfully delivered message will be submitted in an HTTP POST request to the URL. The Content-Type of the POST requests is application/mime and the request body is exactly what the recipient SMTP server received. */
		archive_to?: string;
		/** The hostname to update to. Must be in lower case */
		mailfrom_host?: string;
		/** Specifies the time-to-live (TTL) in seconds for retrieving both incoming and outgoing messages. The maximum TTL value is determined by your subscription plan. */
		message_ttl?: number;
		/** If set to true, this requires messages for the domain only be sent over a TLS connection. If a TLS connection cannot be established, Mailgun will not deliver the message. If set to false, Mailgun will still try and upgrade the connection, but if Mailgun cannot, the message will be delivered over… */
		require_tls?: boolean;
		/** If set to true, the certificate and hostname will not be verified when trying to establish a TLS connection and Mailgun will accept any certificate during delivery of a message. If set to false, Mailgun will verify the certificate and hostname. If either one can not be verified, a TLS connection… */
		skip_verification?: boolean;
		/** Updates the domain's SMTP credentials with the given string */
		smtp_password?: string;
		/** Updates the domain's spam action. Valid values are 'disabled', 'tag', and 'block' */
		spam_action?: string;
		/** Enable or disable Automatic Sender Security. If enabled, requires setting DNS CNAME entries for DKIM keys instead of a TXT record. Domain must be reverified after changing this field. Defaults to false */
		use_automatic_sender_security?: boolean;
		/** If set to true, Personally Identifiable Information (PII) will be redacted from the payload of any webhook posted for this domain */
		webhooks_redact_pii?: boolean;
		/** Updates your open, click and unsubscribe URLs to use http or https. Value either `http` or `https`. Defaults to http. In order for https to work, you must have a valid cert created for your domain. See Domain Tracking for TLS cert generation. */
		web_scheme?: string;
		/** This updates the web prefix used for a domain's tracking features. Must be a valid atom. Nothing will be updated if omitted. This impacts click, open, and unsubscribe tracking features. Note: Updating the web prefix for a domain will require also updating the domain's DNS to include the CNAME… */
		web_prefix?: string;
		/** Updates the domain's wildcard status with the given boolean */
		wildcard?: boolean;
	};
	'domains.verify': {
		/** The name of the domain you want to verify */
		name: string;
	};
	'dynamicIpPools.configureDomain': {
		/** Domain name */
		name: string;
		/** A valid IP address or 'shared' */
		replacement_ip: string;
	};
	'dynamicIpPools.domains.list': {
		/** The maximum number of domains to return */
		limit?: number;
		/** Filter domains by account ID. Can be specified multiple times. */
		account?: string;
		/** Filter domains to a specific Dynamic IP Pool. Can be specified multiple times. */
		pool?: string;
		/** Specify which field to use to sort domains */
		sort_by?: 'bounce_rate' | 'complaint_rate' | 'name';
		/** Specify which field to use to sort domains */
		sort_order?: 'ascending' | 'descending';
	};
	'dynamicIpPools.domainsHistory.list': {
		/** The domain name */
		name: string;
	};
	'dynamicIpPools.domainsOverride.delete': {
		/** The domain name */
		name: string;
	};
	'dynamicIpPools.domainsOverride.update': {
		/** The domain name */
		name: string;
		/** The name of the Dynamic IP pool to override the domain with. Must be a valid pool name (ex: dynamic_good, dynamic_new, etc.) */
		pool: string;
	};
	'dynamicIpPools.domainsPreview.get': {
		/** The domain name */
		name: string;
	};
	'dynamicIpPools.dynamicPools.add': {
		/** The name of the Dynamic IP Pool to add the IP to (ex: dynamic_good, dynamic_poor, etc.) */
		pool_name: string;
		/** The ip to add to the given Dynamic IP Pool */
		ip: string;
	};
	'dynamicIpPools.dynamicPools.delete': {
		/** Domain name */
		name: string;
		/** A valid IP address or 'shared'. This field can be specified multiple times if all provided IPs are dedicated. Cannot be provided if providing 'replacement_pool_id' param */
		replacement_ip?: string | Array<string>;
		/** A valid dedicated IP pool ID to assign to the domain. Cannot be provided if providing 'replacement_ip' param */
		replacement_pool_id?: string;
	};
	'dynamicIpPools.dynamicPools.deleteAll': Record<string, never>;
	'dynamicIpPools.dynamicPools.list': Record<string, never>;
	'dynamicIpPools.dynamicPools.update': {
		/** The name of the dynamic IP pool */
		pool_name: string;
		/** IP(s) to add to the pool */
		add_ip: string;
		/** IP(s) to remove from the pool */
		remove_ip: string;
	};
	'dynamicIpPools.dynamicPoolsAssignable.list': {
		/** If provided, queries domains belonging to the subaccount. Must be a valid account ID */
		subaccount_id?: string;
		/** Regex search term to query a domain by name */
		domain?: string;
	};
	'dynamicIpPools.dynamicPoolsEnroll.create': {
		/** If true, domains belonging to subaccounts will also be enrolled in Dynamic IP Pools */
		include_subaccounts: boolean;
	};
	'dynamicIpPools.enrollAll': {
		/** IP(s) to include in the good_reputation pool */
		good_reputation: string;
		/** IP(s) to include in the poor_reputation pool */
		poor_reputation: string;
		/** IP(s) to include in the new_senders pool */
		new_senders: string;
	};
	'dynamicIpPools.history.list': {
		/** The maximum number of events to return */
		Limit?: number;
		/** If true, includes events from all subaccounts in addition to events from the parent account */
		include_subaccounts?: boolean;
		/** Filter events by domain name */
		domain?: string;
		/** Filter events emitted before a given timestamp (Format: Mon, 02 Jan 2006 15:04:05 MST) */
		before?: string;
		/** Filter events emitted after a given timestamp (Format: Mon, 02 Jan 2006 15:04:05 MST) */
		after?: string;
		/** Filter events by which Dynamic Pool a domain was moved to (ex. dynamic_good, dynamic_poor, etc.) */
		moved_to?: string;
		/** Filter events by which Dynamic Pool a domain was moved from (ex. dynamic_good, dynamic_poor, etc.) */
		moved_from?: string;
	};
	'events.list': {
		/** The beginning of the search time range in epoch seconds */
		begin?: string;
		/** The end of the search time range in epoch seconds */
		end?: string;
		/** Sort direction by time. Must be provided if the range end time is not specified. Can be either yes or no */
		ascending?: 'yes' | 'no';
		/** The number of entries to return (300 max) */
		limit?: number;
		/** Filter by event type */
		event?: string;
		/** Filter by mailing list email address that message was originally sent to */
		list?: string;
		/** Filter by the name of an attached file */
		attachment?: string;
		/** Filter by email address mentioned in the From MIME header */
		from?: string;
		/** Filter by Mailgun message id returned by the messages API */
		'message-id'?: string;
		/** Filter by subject line */
		subject?: string;
		/** Filter by email address mentioned in the To MIME header */
		to?: string;
		/** Filter by message size. Mostly intended to be used with range filtering expressions */
		size?: string;
		/** Filter by email address of a recipient. While messages are addressable to one or more recipients, each event (with one exception) tracks one recipient. See stored events for use of recipients */
		recipient?: string;
		/** Specific to stored events, this field tracks all of the potential message recipients. */
		recipients?: string;
		/** Filter by user defined tags */
		tags?: string;
		/** Filter by event severity, if exists. Currently for failed events only. See [Tracking Failures](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/#tracking-failures) */
		severity?: MailgunEventSeverityTypeInput;
		/** Filter by sending domain */
		domain_name: string;
	};
	'forwards.create': {
		/** A wildcard expression which matches the recipient address to forward. This is a insensitive match address */
		match: string;
		/** A URL to forward when the rule matches the recipient. May be repeated up to 3 times. Must be a valid URL that resolves */
		'forward.url': string;
		/** A email address to forward to when the rule matches the recipient. May be repeated up to 5 times */
		'forward.recipient': string;
		/** A URL which will be used to notify you when the email arrives along with a URL you can use to retrieve the message. Must be a valid URL that resolves */
		'forward.store': string;
	};
	'forwards.delete': {
		/** The ID of the forward rule */
		id: string;
		/** The name of the domain the rule is scoped to */
		'domain.name'?: string;
	};
	'forwards.get': {
		/** The ID of the forward rule */
		id: string;
	};
	'forwards.list': {
		/** Encoded paging information, provided via 'next', 'previous' links */
		page: string;
		/** Limits the number of items returned in a request */
		limit: number;
		/** The name of the domain the rule is scoped to */
		'domain.name'?: string;
		/** A case-insensitive literal substring to search for in match expressions and forwarding destinations (recipients, URLs, and store URLs) */
		search?: string;
	};
	'forwards.update': {
		/** The ID of the forward rule */
		id: string;
		/** A wildcard expression which matches the recipient address to forward. This is an insensitive match address */
		match?: string;
		/** A URL to forward when the rule matches the recipient. May be repeated up to 3 times. Must be a valid URL that resolves. Submit an explicit empty value to clear all URL destinations. */
		'forward.url'?: string;
		/** An email address to forward to when the rule matches the recipient. May be repeated up to 5 times. Submit an explicit empty value to clear all recipient destinations. */
		'forward.recipient'?: string;
		/** A URL which will be used to notify you when the email arrives along with a URL you can use to retrieve the message. Must be a valid URL that resolves. Submit an explicit empty value to clear the store destination. */
		'forward.store'?: string;
	};
	'ipAddressWarmup.ipWarmups.create': {
		/** The IP address to create the warmup plan for. */
		addr: string;
	};
	'ipAddressWarmup.ipWarmups.delete': {
		/** The IP address to cancel the warmup plan for. */
		addr: string;
	};
	'ipAddressWarmup.ipWarmups.get': {
		/** The IP address to retrieve the warmup status for. */
		addr: string;
	};
	'ipAddressWarmup.ipWarmups.list': {
		/** The page to retrieve. If not specified, the first page is returned. */
		page?: string;
		/** The number of results to return per page. Defaults to 10 if not specified. */
		limit?: string;
	};
	'ipAllowlist.ipWhitelist.add': {
		/** Address to be added to the allowlist */
		address: string;
		/** Description of the address to be added to the allowlist, defaults to empty string */
		description?: string;
	};
	'ipAllowlist.ipWhitelist.delete': {
		/** Address to be deleted from allowlist */
		address: string;
	};
	'ipAllowlist.ipWhitelist.list': Record<string, never>;
	'ipAllowlist.ipWhitelist.update': {
		/** Address to be updated in the allowlist */
		address: string;
		/** Description of the address to be updated in the allowlist, defaults to empty string */
		description?: string;
	};
	'ipPools.add': {
		/** Description of the DIPP */
		description: string;
		/** IP address to add to the DIPP (may be specified multiple times) */
		ip?: string;
		/** Short name of the DIPP */
		name: string;
	};
	'ipPools.delegate.delete': {
		/** The ID of the dedicated IP pool to revoke */
		pool_id: string;
		/** The ID of the subaccount to revoke the pool from */
		subaccount_id: string;
	};
	'ipPools.delegate.update': {
		/** The ID of the dedicated IP pool to delegate */
		pool_id: string;
		/** The ID of the subaccount to delegate the pool to */
		subaccount_id: string;
	};
	'ipPools.delete': {
		/** Id of the DIPP to delete */
		pool_id: string;
		/** Replacement IP or a special value `shared` */
		ip: string;
		/** Id of the replacement DIPP */
		replacement_pool_id: string;
	};
	'ipPools.domains.list': {
		/** Id of the DIPP to get details about */
		pool_id: string;
		/** The maximum number of records to return */
		limit?: number;
		/** Encoded page identifier retrieved from previous call */
		page?: string;
		/** Filter domains by name (substring match) */
		search?: string;
		/** Field to sort by. One of: `name`, `linked_at`. Defaults to `name` */
		sort_by?: string;
		/** Sort direction. One of: `ascending`, `descending`. Defaults to `ascending` */
		sort_order?: string;
	};
	'ipPools.get': {
		/** Id of the DIPP to get details about */
		pool_id: string;
	};
	'ipPools.ips.add': {
		/** IP to add to the DIPP */
		ip: string;
		/** Id of the DIPP to update */
		pool_id: string;
	};
	'ipPools.ips.delete': {
		/** The IP to remove */
		ip: string;
		/** The id of the DIPP */
		pool_id: string;
	};
	'ipPools.ipsJson.add': {
		/** Id of the DIPP to update */
		pool_id: string;
		/** IPs to add to the DIPP */
		ips: Array<string>;
	};
	'ipPools.list': Record<string, never>;
	'ipPools.update': {
		/** Id of the DIPP to edit */
		pool_id: string;
		/** The IP to add to the DIPP (may be specified multiple times) */
		add_ip?: string;
		/** The new description for the DIPP */
		description?: string;
		/** The ID of the domain link to the DIPP (may be specified multiple times) */
		link_domain?: string;
		/** The new short for the DIPP */
		name?: string;
		/** The IP to remove from the DIPP (may be specified multiple times) */
		remove_ip?: string;
		/** The ID of the domain to unlink from the DIPP (may be specified multiple times) */
		unlink_domain?: string;
	};
	'ips.accountSettings.list': Record<string, never>;
	'ips.accountSettings.update': {
		/** the DIPP spillover settings for the account. This value will apply to all domains under the account */
		extra_dedicated_ips: MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverRequestInput;
	};
	'ips.delete': {
		/** One of the following: `all`, `ip_pool` or a valid IP address. */
		ip: string;
		/** Domain name. Converted to `X-Mailgun-Domain-Id` header by the middleware. */
		name: string;
		/** Replacement IP or special value `shared`. */
		replacement_ip?: string;
		/** Replacement DIPP id. */
		pool_id?: string;
	};
	'ips.details.list': {
		/** Maximum records to return */
		limit?: number;
		/** The amount of returned records to skip */
		skip?: number;
		/** Filter IPs linked to a pool. Value can be a specific pool ID, 'any' or 'none' */
		pool_id?: string;
		/** Filter IPs linked to a domain. Value can be a specific domain ID, 'any' or 'none' */
		domain_id?: string;
		/** Filter IPs linked to a subaccount. Value can be a specific subaccount ID, 'any' or 'none' */
		subaccount_id?: string;
		/** Search for IPs containing this text (supports partial matching) */
		ip?: string;
		/** Name of the field to sort results by */
		sort_by?: string;
		/** Sort results 'descending' or 'ascending' */
		sort_order?: string;
	};
	'ips.domain.get': {
		/** Id of the domain to get DIPP spillover settings for */
		name: string;
	};
	'ips.domain.update': {
		/** Id of the domain to update DIPP spillover settings for */
		name: string;
		/** the DIPP spillover settings for the account */
		extra_dedicated_ips: MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverRequestInput;
	};
	'ips.domains.assign': {
		/** The IP to Add */
		ip: string;
	};
	'ips.domains.deleteAll': {
		/** The IP to Remove */
		ip: string;
		/** An IP that will replace the removed IP on all domains */
		alternative: string;
	};
	'ips.domains.list': {
		/** The IP to filter on */
		ip: string;
		/** The limit to apply to the returned domains */
		limit: number;
		/** The search query that the returned domains' names must match */
		search: string;
		/** The number of matching domains to skip in the response */
		skip: number;
	};
	'ips.get': {
		/** IP address to get details about */
		ip: string;
	};
	'ips.ipBand.create': {
		/** IP address */
		addr: string;
		/** Dedicated IP band to place the IP address into */
		ip_band: string;
	};
	'ips.list': {
		/** Return only dedicated IPs */
		dedicated?: boolean;
		/** Return only enabled IPs */
		enabled?: boolean;
	};
	'ips.pool.delete': {
		/** One of the following: `all`, `ip_pool` or a valid IP address. */
		ip: string;
		/** Domain name. Converted to `X-Mailgun-Domain-Id` header by the middleware. */
		name: string;
		/** Replacement IP or special value `shared`. */
		replacement_ip?: string;
		/** Replacement DIPP id. */
		pool_id?: string;
	};
	'ips.requestNew.add': Record<string, never>;
	'ips.requestNew.list': Record<string, never>;
	'ips.subaccounts.update': Record<string, never>;
	'keys.create': {
		/** Web domain to associate with the key, for keys of 'domain' kind */
		domain_name?: string;
		/** Type of API key ('domain', 'user', or 'web'). Defaults to 'user' if not provided. Note: web keys are not subject to IP allowlisting and have a default/maximum validity period of 1 day. */
		kind?: 'domain' | 'user' | 'web';
		/** Key description */
		description?: string;
		/** Key lifetime in seconds, must be greater than 0 if set */
		expiration?: number;
		/** Key role ('admin', 'basic' [use in place of analyst], 'sending' [use with keys of domain kind], or 'developer') */
		role: 'admin' | 'basic' | 'sending' | 'developer';
		/** API Key user's string user ID; should be provided for all keys of 'web' kind. The user must belong to the authenticated account */
		user_id?: string;
		/** API Key user's name */
		user_name?: string;
		/** API Key user's email address; should be provided for all keys of 'web' kind */
		email?: string;
	};
	'keys.delete': {
		/** The Key ID generated by Mailgun on key creation */
		key_id: string;
	};
	'keys.list': {
		/** Domain name filter for domain keys */
		domain_name?: string;
		/** Key kind filter */
		kind?: 'domain' | 'user' | 'web';
	};
	'keys.public.regenerate': Record<string, never>;
	'limits.create': {
		/** The metric being monitored. */
		metric: MailgunGithubComMailgunThresholdsApiLimitMetricInput;
		/** The threshold limit. */
		limit: string;
		/** Subaccount to set the limit on if using parent account */
		subaccount_id: string;
	};
	'limits.delete': {
		/** The metric that identifies this limit */
		metric: string;
	};
	'limits.get': {
		/** The metric that identifies this limit */
		metric: string;
		/** Subaccount ID */
		on_behalf_of?: string;
	};
	'limits.limitsPrimary.create': {
		/** A list of alert channels to notify. */
		alert_channels: Array<MailgunGithubComMailgunThresholdsApiAlertChannelInput>;
		/** The percentage of the limit at which a warning will be sent given as an integer 1-99. Defaults to 50 */
		warning_perc_one?: number;
		/** The percentage of the limit at which a second warning will be sent given as an integer 1-99. Defaults to 75 */
		warning_perc_two?: number;
	};
	'limits.limitsPrimary.delete': Record<string, never>;
	'limits.limitsPrimary.list': Record<string, never>;
	'limits.limitsPrimary.update': {
		/** A list of alert channels to notify. */
		alert_channels: Array<MailgunGithubComMailgunThresholdsApiAlertChannelInput>;
		/** The percentage of the limit at which a warning will be sent given as an integer 1-99. Defaults to 50 */
		warning_perc_one?: number;
		/** The percentage of the limit at which a second warning will be sent given as an integer 1-99. Defaults to 75 */
		warning_perc_two?: number;
	};
	'limits.list': Record<string, never>;
	'limits.update': {
		/** The metric that identifies this limit */
		metric: string;
		/** The threshold limit. */
		limit: string;
		/** Subaccount to set the limit on if using parent account */
		subaccount_id: string;
	};
	'logs.create': {
		/** The start date (default: 1 day before current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		start?: string;
		/** The end date (default: current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		end?: string;
		/** A duration in the format of '1d' '2h'. If duration is provided then it is calculated from the end date and overwrites the start date. */
		duration: string;
		/** The set of events to include. */
		events?: Array<MailgunGithubComMailgunLogsApiPkgApiModelEventInput>;
		/** Optional set of analytics metric events. Will be converted into corresponding events. */
		metric_events?: Array<MailgunGithubComMailgunLogsApiPkgApiModelMetricEventInput>;
		/** Filters to apply to the query. */
		filter?: MailgunGithubComMailgunLogsApiPkgApiModelFilterPredicateGroupInput;
		/** Include logs from all subaccounts. */
		include_subaccounts?: boolean;
		/** Include total number of log entries. */
		include_totals?: boolean;
		pagination?: MailgunGithubComMailgunLogsApiPkgApiModelPaginationInput;
	};
	'mailingLists.lists.create': {
		/** A valid email address for the mailing list, e.g. developers@mailgun.net, or Developers <devs@mg.net> */
		address: string;
		/** Mailing list name, e.g. Developers */
		name?: string;
		/** A description */
		description?: string;
		/** List access level, one of: readonly, members, everyone. Defaults to readonly */
		access_level?: string;
		/** Set where replies should go: list or sender. Defaults to list */
		reply_preference?: string;
	};
	'mailingLists.lists.delete': {
		/** The mailing list's address */
		list_address: string;
	};
	'mailingLists.lists.get': {
		/** The mailing list's address */
		list_address: string;
	};
	'mailingLists.lists.list': {
		/** Set limit for the list length returned. Defaults to 100. */
		limit?: string;
		/** Skip the first n values in the list. Defaults to 0. */
		skip?: string;
		/** Filter mailing lists matching a specific address */
		address?: string;
	};
	'mailingLists.lists.update': {
		/** The mailing list's address */
		list_address: string;
		/** The new mailing list address. */
		address?: string;
		description?: string;
		name?: string;
		/** One of: readonly, members, everyone. Defaults to readonly. */
		access_level?: string;
		/** Set where replies should go. Can be list or sender. Defaults to list. */
		reply_reference?: string;
		'list-id'?: string;
	};
	'mailingLists.members.create': {
		/** The mailing list's address */
		list_address: string;
		/** Valid email address specification. */
		address?: string;
		/** An optional member name. */
		name?: string;
		/** JSON-encoded dictionary string with arbitrary parameters. */
		vars?: Record<string, MailgunJsonValue>;
		/** Set the member as subscribed or not. Defaults to true. */
		subscribed?: boolean;
		/** Set to True to update member if present, False to raise error in case of a duplicate member. Defaults to false. */
		upsert?: boolean;
	};
	'mailingLists.members.delete': {
		/** The mailing list's address */
		list_address: string;
		/** The member's address */
		member_address: string;
	};
	'mailingLists.members.get': {
		/** The mailing list's address */
		list_address: string;
		/** The member's address */
		member_address: string;
	};
	'mailingLists.members.list': {
		/** A valid email address specification. */
		address?: string;
		/** Filtering list on whether the member is subscribed or not. */
		subscribed?: boolean;
		/** Maximum number of records to return. Max is 100. Defaults to 100. */
		limit?: number;
		skip?: number;
		/** The mailing list's address */
		list_address: string;
	};
	'mailingLists.members.update': {
		/** The mailing list's address */
		list_address: string;
		/** The member's address */
		member_address: string;
		/** A valid email address specification. */
		address?: string;
		/** An optional member name. */
		name?: string;
		/** JSON-encoded dictionary string with arbitrary parameters. */
		vars?: Record<string, MailgunJsonValue>;
		/** Set the member to subscribed or not. Defaults to True. */
		subscribed?: boolean;
	};
	'mailingLists.membersCsv.create': {
		/** The mailing list's address */
		list_address: string;
		subscribed?: boolean;
		upsert?: boolean;
		/** CSV file to upload */
		members?: FileInput;
	};
	'mailingLists.membersJson.create': {
		/** The mailing list's address */
		list_address: string;
		/** Mailing list recipients in JSON array format. Can be, either, an array of string addresses or an array of ListMemberRequest JSON objects. */
		members: string | Array<string> | Array<MailgunListMemberRequestInput>;
		/** If true, an existing member will be updated. Defaults to false. */
		upsert?: boolean;
	};
	'mailingLists.membersPages.list': {
		/** Filtering list on whether the member is subscribed or not. */
		subscribed?: boolean;
		/** Set limit for the list length returned. Defaults to 100. */
		limit?: number;
		/** Use as pivot for pagination. */
		address?: string;
		/** Could be either: first, last, next or prev */
		page?: string;
		/** The mailing list's address */
		list_address: string;
	};
	'mailingLists.pages.list': {
		/** Set limit for the list length returned. Defaults to 100. */
		limit?: number;
	};
	'messages.envelopes.delete': {
		/** The name of the domain you want to delete envelope from */
		domain_name: string;
	};
	'messages.get': {
		/** Domain name that was used to send the email */
		domain_name: string;
		/** Storage key from the email's associated events (Example: Accepted/Delivered events `storage.key` field). Note: Storage keys are available for the duration of your domain's message retention policy. */
		storage_key: string;
	};
	'messages.resend': {
		/** Domain name used to send the message */
		domain_name: string;
		/** Storage key from the email's associated events (Example: Accepted/Delivered events `storage.key` field). Note: Storage keys are available for the duration of your domain's message retention policy. */
		storage_key: string;
		/** Email address of the recipient(s). Supports friendly name format. Example: `Bob <bob@host.com>`. If a friendly name contains a comma, we recommend submitting each recipient in a separate `to` field. Alternatively, use commas to separate multiple recipients. Duplicate addresses are automatically… */
		to: string;
	};
	'messages.send': {
		/** Domain name used to send the message */
		domain_name: string;
		/** Email address of the `From` header. Can include a friendly name using the format `Friendly Name <email@domain.com>`. Note: not required if sending with a template that has a pre-set From header, but will override the template's From header if provided. Friendly names (display names) with special… */
		from?: string;
		/** Email address of the recipient(s). Supports friendly name format. Example: `Bob <bob@host.com>`. If a friendly name contains a comma, we recommend submitting each recipient in a separate `to` field. Alternatively, use commas to separate multiple recipients. Duplicate addresses are automatically… */
		to: Array<string>;
		/** Same as `to` but for carbon copy recipients. Supports friendly name format. See `to` for guidance on quoting friendly names. */
		cc?: Array<string>;
		/** Same as `to` but for blind carbon copy recipients. Supports friendly name format. See `to` for guidance on quoting friendly names. */
		bcc?: Array<string>;
		/** Message subject. Note: not required if sending with a template that has a pre-set Subject header, but it will override it if provided. */
		subject?: string;
		/** Body of the message (text version) */
		text?: string;
		/** Body of the message (HTML version) */
		html?: string;
		/** AMP part of the message. Please follow Google guidelines to compose and send AMP emails */
		'amp-html'?: string;
		/** File attachment. You can post multiple `attachment` values. **Important:** You must use `multipart/form-data` encoding for sending attachments */
		attachment?: Array<FileInput>;
		/** Attachment with `inline` disposition. Can be used to send inline images (see example). You can post multiple `inline` values */
		inline?: Array<FileInput>;
		/** Name of a template stored via the Templates API to use to render the email body. See [Templates](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-templates) for more information */
		template?: string;
		/** Render a specific version of the given template instead of the latest version. `template` option must also be provided. */
		't:version'?: string;
		/** Generates a plain text version of the template alongside the HTML version when sending templated emails. When set to 'yes', instructs Mailgun to create a text/plain MIME part based on the template content, ensuring compatibility with email clients that don't support HTML or have HTML rendering… */
		't:text'?: 'yes';
		/** A valid JSON-encoded dictionary used as the input for template variable expansion. See [Templates](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-templates) for more information */
		't:variables'?: string;
		/** Tag string. See [Tagging](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/track-tagging) for more information */
		'o:tag'?: Array<string>;
		/** Enables or disables DKIM signatures on a per-message basis. Overrides the domain-level DKIM setting for this specific message. */
		'o:dkim'?: 'yes' | 'no' | 'true' | 'false';
		/** Specify a second domain key to sign the email with. The value is formatted as `signing_domain/selector`, e.g. `example.com/s1`. This tells Mailgun to sign the message with the signing domain `example.com` using the selector `s1`. Note: the domain key specified must have been previously created… */
		'o:secondary-dkim'?: string;
		/** Specify an alias of the domain key specified in `o:secondary-dkim`. Also formatted as `public_signing_domain/selector`. `o:secondary-dkim` option must also be provided. Mailgun will sign the message with the provided key of the secondary DKIM, but use the public secondary DKIM name and selector.… */
		'o:secondary-dkim-public'?: string;
		/** Specifies the scheduled delivery time in [RFC-2822 format](https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format). Depending on your plan, you can schedule messages up to 3 or 7 days in advance. If your domain has a custom message_ttl (time-to-live) setting, this… */
		'o:deliverytime'?: string;
		/** Specifies the maximum time window for delivering the message. Accepts values in format `[0-9]+h[0-9]+m` (e.g., `1h30m`, `30m`, `24h`), with a minimum of `5m` and maximum of `24h`. For scheduled messages, the delivery window starts from the scheduled time. The standard retry schedule applies… */
		'o:deliver-within'?: string;
		/** Toggles Send Time Optimization (STO) on a per-message basis. String should be set to the number of hours in `[0-9]+h` format, with the minimum being `24h` and the maximum being `72h`. This value defines the time window in which Mailgun will run the optimization algorithm based on prior… */
		'o:deliverytime-optimize-period'?: string;
		/** Toggles Timezone Optimization (TZO) on a per message basis. String should be set to preferred delivery time in `HH:mm` or `hh:mmaa` format, where `HH:mm` is used for 24 hour format without AM/PM and hh:mmaa is used for 12 hour format with AM/PM. See [Sending a Message with… */
		'o:time-zone-localize'?: string;
		/** Enables sending in test mode. Messages are processed normally but not actually delivered to recipients. Useful for testing without sending real emails. See [Sending in Test Mode](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/test-mode) */
		'o:testmode'?: 'yes';
		/** Toggles both click and open tracking on a per-message basis */
		'o:tracking'?: 'yes' | 'no' | 'true' | 'false' | 'htmlonly';
		/** Toggles click tracking on a per-message basis, see [Tracking Clicks](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/tracking-clicks). This overrides the domain-level click tracking setting. */
		'o:tracking-clicks'?: 'yes' | 'no' | 'true' | 'false' | 'htmlonly';
		/** Toggles opens tracking on a per-message basis, see [Tracking Opens](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/tracking-opens). Has higher priority than domain-level setting. */
		'o:tracking-opens'?: 'yes' | 'no' | 'true' | 'false';
		/** When set to 'yes', requires the message to be sent only over a TLS connection to the Email Service Provider. If TLS cannot be established, the message will not be delivered. When set to 'no' (default), Mailgun attempts TLS but falls back to plaintext SMTP if needed. */
		'o:require-tls'?: 'yes' | 'no' | 'true' | 'false';
		/** If `true`, the certificate and hostname of the resolved MX Host will not be verified when trying to establish a TLS connection. If `false`, Mailgun will verify the certificate and hostname. If either one can not be verified, a TLS connection will not be established. The default is `false` */
		'o:skip-verification'?: 'yes' | 'no' | 'true' | 'false';
		/** Used to specify an IP Address to send an email that is owned by your account */
		'o:sending-ip'?: string;
		/** If an IP Pool ID is provided, the email will be delivered with an IP that belongs in that pool */
		'o:sending-ip-pool'?: string;
		/** Places the tracking pixel at the top of emails instead of the bottom. Useful for long emails that may be truncated or have rendering issues, ensuring open tracking works accurately. */
		'o:tracking-pixel-location-top'?:
			| 'yes'
			| 'no'
			| 'true'
			| 'false'
			| 'htmlonly';
		/** Sends a copy of successfully delivered messages to the specified URL via HTTP POST. The request uses Content-Type: application/mime and contains the exact message the recipient's SMTP server received. NOTE: These are accounted for and billed as delivered messages */
		'o:archive-to'?: string;
		/** Removes specified X-Mailgun headers from the delivered message. Provide header names separated by commas (e.g., 'X-Mailgun-Variables,X-Mailgun-Tag') or use 'all' to remove all X-Mailgun headers.Note: X-Mailgun-Sid header is currently used to process complains received via feedback loops. */
		'o:suppress-headers'?: string;
		/** Triggers an Inbox Placement test for this message using the provided value as an idempotency key. Retried or duplicate send requests that use the same key will not create additional tests. Requires Inbox Placement to be enabled for your account. */
		'o:inbox-placement-test-key'?: string;
		/** Adds custom headers to the email. Use 'h:' prefix followed by header name and value. Example: 'h:X-Custom-Header=my-value' */
		'h:X-My-Header'?: string;
		/** Attaches custom data to the message using the 'v:' prefix followed by a variable name. When sending with templates, provides values for template variable substitution (overridden by 't:variables' if both are provided). When not using templates, treated as metadata and included in… */
		'v:my-var'?: string;
		/** A JSON-encoded dictionary for batch sending with personalized variables per recipient. Each key is a recipient email address, each value is a dictionary of variables for that recipient. Variables can be referenced in the message using %recipient.variablename%. Example: '{"alice@example.com":… */
		'recipient-variables'?: string;
	};
	'messages.sendMime': {
		/** Domain name used to send the message */
		domain_name: string;
		/** Email address of the recipient(s). Supports friendly name format. Example: `Bob <bob@host.com>`. If a friendly name contains a comma, we recommend submitting each recipient in a separate `to` field. Alternatively, use commas to separate multiple recipients. Duplicate addresses are automatically… */
		to: Array<string>;
		/** MIME string of the message. Make sure to use `multipart/form-data` content type to send this as a file upload */
		message: FileInput;
		/** Name of a template stored via template API to use to render the email body. See [Templates](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-templates) for more information */
		template?: string;
		/** Render a specific version of the given template instead of the latest version. `template` option must also be provided. */
		't:version'?: string;
		/** Generates a plain text version of the template alongside the HTML version when sending templated emails. When set to 'yes', instructs Mailgun to create a text/plain MIME part based on the template content, ensuring compatibility with email clients that don't support HTML or have HTML rendering… */
		't:text'?: 'yes';
		/** A valid JSON-encoded dictionary used as the input for template variable expansion. See [Templates](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-templates) for more information */
		't:variables'?: string;
		/** Tag string. See [Tags](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/track-tagging) for more information */
		'o:tag'?: Array<string>;
		/** Enables or disables DKIM signatures on a per-message basis. Overrides the domain-level DKIM setting for this specific message. */
		'o:dkim'?: 'yes' | 'no' | 'true' | 'false';
		/** Specify a second domain key to sign the email with. The value is formatted as `signing_domain/selector`, e.g. `example.com/s1`. This tells Mailgun to sign the message with the signing domain `example.com` using the selector `s1`. Note: the domain key specified must have been previously created… */
		'o:secondary-dkim'?: string;
		/** Specify an alias of the domain key specified in `o:secondary-dkim`. Also formatted as `public_signing_domain/selector`. `o:secondary-dkim` option must also be provided. Mailgun will sign the message with the provided key of the secondary DKIM, but use the public secondary DKIM name and selector.… */
		'o:secondary-dkim-public'?: string;
		/** Specifies the scheduled delivery time in [RFC-2822 format](https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview#date-format). Depending on your plan, you can schedule messages up to 3 or 7 days in advance. If your domain has a custom message_ttl (time-to-live) setting, this… */
		'o:deliverytime'?: string;
		/** Specifies the maximum time window for delivering the message. Accepts values in format `[0-9]+h[0-9]+m` (e.g., `1h30m`, `30m`, `24h`), with a minimum of `5m` and maximum of `24h`. For scheduled messages, the delivery window starts from the scheduled time. The standard retry schedule applies… */
		'o:deliver-within'?: string;
		/** Toggles Send Time Optimization (STO) on a per-message basis. String should be set to the number of hours in `[0-9]+h` format, with the minimum being `24h` and the maximum being `72h`. This value defines the time window in which Mailgun will run the optimization algorithm based on prior… */
		'o:deliverytime-optimize-period'?: string;
		/** Toggles Timezone Optimization (TZO) on a per message basis. String should be set to preferred delivery time in `HH:mm` or `hh:mmaa` format, where `HH:mm` is used for 24 hour format without AM/PM and hh:mmaa is used for 12 hour format with AM/PM. See [Sending a Message with… */
		'o:time-zone-localize'?: string;
		/** Enables sending in test mode. Messages are processed normally but not actually delivered to recipients. Useful for testing without sending real emails. See [Sending in Test Mode](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/test-mode) */
		'o:testmode'?: 'yes';
		/** Toggles both click and open tracking on a per-message basis, see [Tracking Messages](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages) for details. */
		'o:tracking'?: 'yes' | 'no' | 'true' | 'false' | 'htmlonly';
		/** Toggles click tracking on a per-message basis, see [Tracking Clicks](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/tracking-clicks). This overrides the domain-level click tracking setting */
		'o:tracking-clicks'?: 'yes' | 'no' | 'true' | 'false' | 'htmlonly';
		/** Toggles opens tracking on a per-message basis, see [Tracking Opens](https://documentation.mailgun.com/docs/mailgun/user-manual/tracking-messages/tracking-opens). Has higher priority than domain-level setting. */
		'o:tracking-opens'?: 'yes' | 'no' | 'true' | 'false';
		/** When set to 'yes', requires the message to be sent only over a TLS connection. If TLS cannot be established, the message will not be delivered. When set to 'no' (default), Mailgun attempts TLS but falls back to plaintext SMTP if needed. */
		'o:require-tls'?: 'yes' | 'no' | 'true' | 'false';
		/** When set to 'true', skips certificate and hostname verification for TLS connections. When 'false' (default), Mailgun verifies certificates and hostnames - if verification fails, TLS connection is not established. */
		'o:skip-verification'?: 'yes' | 'no' | 'true' | 'false';
		/** Used to specify an IP Address to send an email that is owned by your account */
		'o:sending-ip'?: string;
		/** If an IP Pool ID is provided, the email will be delivered with an IP that belongs in that pool */
		'o:sending-ip-pool'?: string;
		/** Places the tracking pixel at the top of emails instead of the bottom. Useful for long emails that may be truncated or have rendering issues, ensuring open tracking works accurately. */
		'o:tracking-pixel-location-top'?:
			| 'yes'
			| 'no'
			| 'true'
			| 'false'
			| 'htmlonly';
		/** Sends a copy of successfully delivered messages to the specified URL via HTTP POST. The request uses Content-Type: application/mime and contains the exact message the recipient's SMTP server received. NOTE: These are accounted for and billed as delivered messages */
		'o:archive-to'?: string;
		/** Removes specified X-Mailgun headers from the delivered message. Provide header names separated by commas (e.g., 'X-Mailgun-Variables,X-Mailgun-Tag') or use 'all' to remove all X-Mailgun headers.Note: X-Mailgun-Sid header is currently used to process complains received via feedback loops. */
		'o:suppress-headers'?: string;
		/** Triggers an Inbox Placement test for this message using the provided value as an idempotency key. Retried or duplicate send requests that use the same key will not create additional tests. Requires Inbox Placement to be enabled for your account. */
		'o:inbox-placement-test-key'?: string;
		/** Adds custom headers to the email. Use 'h:' prefix followed by header name and value. Example: 'h:X-Custom-Header=my-value' */
		'h:X-My-Header'?: string;
		/** Attaches custom data to the message using the 'v:' prefix followed by a variable name. When sending with templates, provides values for template variable substitution (overridden by 't:variables' if both are provided). When not using templates, treated as metadata and included in… */
		'v:my-var'?: string;
		/** A JSON-encoded dictionary for batch sending with personalized variables per recipient. Each key is a recipient email address, each value is a dictionary of variables for that recipient. Variables can be referenced in the message using %recipient.variablename%. Example: '{"alice@example.com":… */
		'recipient-variables'?: string;
	};
	'messages.sendingQueues.list': {
		/** The name of the domain you want get sending queues from */
		name: string;
	};
	'metrics.create': {
		/** A start date (default: 7 days before current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		start?: string;
		/** An end date (default: current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		end?: string;
		/** A resolution in the format of 'day' 'hour' 'month'. Default is day. */
		resolution?: string;
		/** A duration in the format of '1d' '2h' '2m'. If duration is provided then it is calculated from the end date and overwrites the start date. */
		duration?: string;
		/** Attributes of the metric data such as 'subaccount'. See [dimensions](https://documentation.mailgun.com/docs/mailgun/user-manual/reporting/dimensions) */
		dimensions?: Array<MailgunGithubComMailgunAnalyticsClientGolangDimensionNameInput>;
		/** Name of the metrics to receive the stats for such as 'processed_count'. See [metrics](https://documentation.mailgun.com/docs/mailgun/user-manual/reporting/metric-definitions) */
		metrics?: Array<MailgunGithubComMailgunAnalyticsClientGolangMetricInput>;
		/** Filters to apply to the query. */
		filter?: MailgunGithubComMailgunAnalyticsClientGolangFilterPredicateGroupInput;
		/** Include stats from all subaccounts. */
		include_subaccounts?: boolean;
		/** Include top-level aggregate metrics. */
		include_aggregates?: boolean;
	};
	'metrics.usageMetrics.create': {
		/** A start date (default: 7 days before current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		start?: string;
		/** An end date (default: current time). Must be in RFC 2822 format: https://datatracker.ietf.org/doc/html/rfc2822.html#page-14 */
		end?: string;
		/** A resolution in the format of 'day' 'hour' 'month'. Default is day. */
		resolution?: string;
		/** A duration in the format of '1d' '2h' '2m'. If duration is provided then it is calculated from the end date and overwrites the start date. */
		duration?: string;
		/** Attributes of the metric data such as 'subaccount'. See [dimensions](https://documentation.mailgun.com/docs/mailgun/user-manual/reporting/dimensions) */
		dimensions?: Array<MailgunGithubComMailgunAnalyticsClientGolangUsageDimensionNameInput>;
		/** Name of the metrics to receive the stats for such as 'processed_count'. */
		metrics?: Array<MailgunGithubComMailgunAnalyticsClientGolangUsageMetricInput>;
		/** Filters to apply to the query. */
		filter?: MailgunGithubComMailgunAnalyticsClientGolangFilterPredicateGroupInput;
		/** Include stats from all subaccounts. */
		include_subaccounts?: boolean;
		/** Include top-level aggregate metrics. */
		include_aggregates?: boolean;
	};
	'routes.create': {
		/** Smaller number indicates higher priority. Higher priority routes are handled first. Defaults to 0. */
		priority?: number;
		/** An arbitrary string. */
		description?: string;
		/** The filtering rule. */
		expression: string;
		/** This action is executed when the expression evaluates to True. You can pass multiple parameters. */
		action?: Array<string>;
	};
	'routes.delete': {
		/** ID of the route */
		id: string;
	};
	'routes.get': {
		/** The unique identifier of the route */
		id: string;
	};
	'routes.list': {
		/** Number of records to skip. Defaults to 0. */
		skip?: string;
		/** Maximum number of records to return. Defaults to 100. */
		limit?: string;
	};
	'routes.match.list': {
		/** address to match routes on */
		address: string;
	};
	'routes.update': {
		/** ID of the route */
		id: string;
		/** Smaller number indicates higher priority. Higher priority routes are handled first. */
		priority?: number;
		/** An arbitrary string. */
		description?: string;
		/** The filtering rule. */
		expression?: string;
		/** This action is executed when the expression evaluates to True. You can pass multiple parameters. */
		action?: Array<string>;
	};
	'sendAlerts.alertsSend.create': {
		/** A user-friendly name for the alert. */
		name: string;
		/** The metric being monitored. */
		metric: MailgunGithubComMailgunThresholdsApiMetricInput;
		/** The comparison operator. */
		comparator: MailgunGithubComMailgunThresholdsApiMetricComparatorInput;
		/** The threshold limit for the alert. */
		limit: string;
		/** The dimension to apply to the metric. */
		dimension: MailgunGithubComMailgunThresholdsApiDimensionInput;
		/** The time period for the metric aggregation in the format of '1h' '1d'. */
		period?: string;
		/** A description of what the alert does. */
		description?: string;
		/** A list of alert channels to notify. */
		alert_channels?: Array<MailgunGithubComMailgunThresholdsApiAlertChannelInput>;
		/** A list of filters to apply to the alert. */
		filters?: Array<MailgunGithubComMailgunThresholdsApiFilterInput>;
	};
	'sendAlerts.alertsSend.delete': {
		/** Threshold name that identifies this threshold */
		name: string;
	};
	'sendAlerts.alertsSend.get': {
		/** Threshold name that identifies this threshold */
		name: string;
	};
	'sendAlerts.alertsSend.list': Record<string, never>;
	'sendAlerts.alertsSend.update': {
		/** Threshold name that identifies this threshold */
		name: string;
		/** The metric being monitored. */
		metric: MailgunGithubComMailgunThresholdsApiMetricInput;
		/** The comparison operator. */
		comparator: MailgunGithubComMailgunThresholdsApiMetricComparatorInput;
		/** The threshold limit for the alert. */
		limit: string;
		/** The dimension to apply to the metric. */
		dimension: MailgunGithubComMailgunThresholdsApiDimensionInput;
		/** The time period for the metric aggregation in the format of '1h' '1d'. */
		period?: string;
		/** A description of what the alert does. */
		description?: string;
		/** A list of alert channels to notify. */
		alert_channels?: Array<MailgunGithubComMailgunThresholdsApiAlertChannelInput>;
		/** A list of filters to apply to the alert. */
		filters?: Array<MailgunGithubComMailgunThresholdsApiFilterInput>;
	};
	'sendAlerts.hits.list': Record<string, never>;
	'subaccounts.create': {
		/** The name of the subaccount */
		name: string;
	};
	'subaccounts.delete': {
		/** The ID of the subaccount */
		xMailgunOnBehalfOf: string;
	};
	'subaccounts.disable': {
		/** The ID of the subaccount */
		subaccount_id: string;
		/** The reason for disabling the subaccount */
		reason?: string;
		/** A note for the subaccount */
		note?: string;
	};
	'subaccounts.enable': {
		/** The ID of the subaccount */
		subaccount_id: string;
	};
	'subaccounts.get': {
		/** The ID of the subaccount */
		subaccount_id: string;
	};
	'subaccounts.list': {
		/** Sort order */
		sort?: 'asc' | 'desc';
		/** Name of account to filter by */
		filter?: string;
		/** Number of subaccounts to return */
		limit?: number;
		/** Number of subaccounts to skip */
		skip?: number;
		/** Indicate to include enabled subaccounts (true) or disabled accounts (false). Leave unspecified to allow for either, depending on other parameters provided. */
		enabled?: boolean;
		/** Indicate to include closed subaccounts (true) or exclude closed accounts (false). Leave unspecified to allow for either, depending on other parameters provided. */
		closed?: boolean;
	};
	'subaccounts.subaccountsFeatures.update': {
		/** The ID of the subaccount */
		subaccount_id: string;
		/** JSON object encoded as a string */
		email_preview?: string;
		/** JSON object encoded as a string */
		inbox_placement?: string;
		/** JSON object encoded as a string */
		sending?: string;
		/** JSON object encoded as a string */
		validations?: string;
		/** JSON object encoded as a string */
		validations_bulk?: string;
	};
	'subaccounts.subaccountsLimitCustomMonthly.delete': {
		/** The ID of the subaccount */
		subaccount_id: string;
	};
	'subaccounts.subaccountsLimitCustomMonthly.get': {
		/** The ID of the subaccount */
		subaccount_id: string;
	};
	'subaccounts.subaccountsLimitCustomMonthly.update': {
		/** The ID of the subaccount */
		subaccount_id: string;
		/** The limit to set */
		limit: number;
	};
	'tagsNew.tags.create': {
		pagination?: MailgunGithubComMailgunTagsApiPkgApiModelPaginationInput;
		/** Boolean indicating whether or not to include data from all subaccounts. Default false. */
		include_subaccounts?: boolean;
		/** Boolean indicating whether or not to include metrics for tags. Default false. When true max limit is 20. */
		include_metrics?: boolean;
		/** The tag or tag prefix. */
		tag?: string;
	};
	'tagsNew.tags.delete': {
		/** The tag to delete. */
		tag?: string;
	};
	'tagsNew.tags.update': {
		/** The tag to update. */
		tag?: string;
		/** The updated tag description. */
		description?: string;
	};
	'tagsNew.tagsLimits.get': Record<string, never>;
	'unsubscribe.import.create': {
		/** Domain to update unsubscribes for */
		domain_name: string;
		/** CSV file to upload */
		file: FileInput;
	};
	'unsubscribe.unsubscribes.add': {
		/** Domain to add the unsubscribe to */
		domain_name: string;
		body: MailgunGithubComMailgunBlackbookApiUnsubscribesListInput;
	};
	'unsubscribe.unsubscribes.delete': {
		/** Domain to delete the unsubscribe from */
		domain_name: string;
		/** The address to remove */
		address: string;
	};
	'unsubscribe.unsubscribes.deleteAll': {
		/** Domain to delete unsubscribes from */
		domain_name: string;
	};
	'unsubscribe.unsubscribes.get': {
		/** Domain to retrieve the unsubscribe from */
		domain_name: string;
		/** The address to search for */
		address: string;
	};
	'unsubscribe.unsubscribes.list': {
		/** Domain to retrieve unsubscribes from */
		domain_name: string;
		/** Maximum number of records to return (optional, default: 100, max: 1000) */
		limit?: number;
		/** Page direction relative to the above address, can be `next`, `previous` or `last`, if empty, returns the first page */
		page?: string;
		/** address serving as a "divider" between pages */
		address: string;
		/** Filter records based on addresses that start with the specified substring. */
		term: string;
	};
	'users.get': {
		/** The ID of the user on the account */
		user_id: string;
	};
	'users.list': {
		/** The user role by which to filter results (basic == analyst) */
		role?: 'basic' | 'billing' | 'support' | 'developer' | 'admin';
		/** The number of users to return */
		limit?: number;
		/** The number of users to skip */
		skip?: number;
	};
	'users.me.list': Record<string, never>;
};

export type MailgunOperationOutputs = {
	'accountManagement.accounts.update': MailgunGithubComMailgunAccountsApiGenericMessage;
	'accountManagement.authRecipients.add': {
		recipient?: MailgunGithubComMailgunAccountsApiRecipientResponse | null;
	};
	'accountManagement.authRecipients.delete': MailgunGithubComMailgunAccountsApiGenericMessage;
	'accountManagement.authRecipients.list': {
		recipients?: Array<MailgunGithubComMailgunAccountsApiRecipientResponse> | null;
	};
	'accountManagement.features.update': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'accountManagement.httpSigningKey.create': MailgunGithubComMailgunAccountsApiHTTPSigningKey;
	'accountManagement.httpSigningKey.get': MailgunGithubComMailgunAccountsApiHTTPSigningKey;
	'accountManagement.resendActivationEmail.resend': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'accountTemplates.copy.update': MailgunGithubComMailgunTempleHttpapiTemplateCopyResponse;
	'accountTemplates.rename.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'accountTemplates.templates.create': MailgunGithubComMailgunTempleHttpapiCreateTemplateOrVersionResponse;
	'accountTemplates.templates.delete': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'accountTemplates.templates.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'accountTemplates.templates.get': MailgunGithubComMailgunTempleHttpapiGetTemplateOrVersionResponse;
	'accountTemplates.templates.list': MailgunGithubComMailgunTempleHttpapiGetPageResponse;
	'accountTemplates.templates.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'accountTemplates.versions.create': MailgunGithubComMailgunTempleHttpapiCreateTemplateOrVersionResponse;
	'accountTemplates.versions.delete': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'accountTemplates.versions.get': MailgunGithubComMailgunTempleHttpapiGetTemplateOrVersionResponse;
	'accountTemplates.versions.list': MailgunGithubComMailgunTempleHttpapiGetVersionsPageResponse;
	'accountTemplates.versions.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'accountTemplates.versionsCopy.update': MailgunGithubComMailgunTempleHttpapiVersionCopyResponse;
	'accountWebhooks.delete': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'accountWebhooks.deleteMany': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'accountWebhooks.list': MailgunGithubComMailgunDomainsHttpapiAccountLevelWebhooksResp;
	'accountWebhooks.webhooks.create': MailgunGithubComMailgunDomainsHttpapiCreateAccountLevelWebhookResp;
	'accountWebhooks.webhooks.get': MailgunGithubComMailgunDomainsHttpapiAccountLevelWebhookView;
	'accountWebhooks.webhooks.update': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.email.test': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'alerts.events.list': MailgunGithubComMailgunAlertsInternalApiListAlertsEventsResp;
	'alerts.settings.list': MailgunGithubComMailgunAlertsInternalApiSettingsResponse;
	'alerts.settingsEvents.add': MailgunGithubComMailgunAlertsInternalSettingsEventSettings;
	'alerts.settingsEvents.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'alerts.settingsEvents.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'alerts.settingsSlack.delete': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.settingsSlack.update': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.settingsWebhooksSigningKey.update': MailgunGithubComMailgunAlertsInternalApiResetWebhooksSigningKeyResp;
	'alerts.slack.test': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'alerts.slackChannels.get': MailgunGithubComMailgunAlertsInternalApiSlackChannel;
	'alerts.slackChannels.list': MailgunGithubComMailgunAlertsInternalApiListSlackChannelsResp;
	'alerts.slackOauth.delete': {
		/** Mailgun accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.webhooks.test': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'allowlist.delete': MailgunGithubComMailgunBlackbookApiDeleteWhitelistRecordResponse;
	'allowlist.deleteMany': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'allowlist.import.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'allowlist.whitelists.add': MailgunGithubComMailgunBlackbookApiInsertWhitelistRecordResponse;
	'allowlist.whitelists.get': MailgunGithubComMailgunBlackbookModelWhitelist;
	'allowlist.whitelists.list': MailgunGithubComMailgunBlackbookApiGetWhitelistPaginationResponse;
	'bounceClassification.metrics.create': MailgunGithubComMailgunBounceClassificationInternalApiMetricsResponse;
	'bounces.add': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'bounces.delete': MailgunGithubComMailgunBlackbookApiSuppressionResponse;
	'bounces.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'bounces.get': MailgunGithubComMailgunBlackbookModelBounce;
	'bounces.import.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'bounces.list': MailgunGithubComMailgunBlackbookApiGetBouncesPaginationResponse;
	'complaints.add': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'complaints.delete': MailgunGithubComMailgunBlackbookApiSuppressionResponse;
	'complaints.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'complaints.get': MailgunGithubComMailgunBlackbookModelComplaint;
	'complaints.import.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'complaints.list': MailgunGithubComMailgunBlackbookApiGetComplaintsPaginationResponse;
	'credentials.create': MailgunGithubComMailgunCerberusCredentialsCreateCredsResp;
	'credentials.delete': MailgunGithubComMailgunCerberusCredentialsDeleteCredsResp;
	'credentials.deleteAll': MailgunGithubComMailgunCerberusCredentialsDeleteDomainCredsResp;
	'credentials.list': MailgunGithubComMailgunCerberusCredentialsListCredsResp;
	'credentials.update': MailgunGithubComMailgunCerberusCredentialsCreateCredsResp;
	'customMessageLimit.limitCustomEnable.update': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'customMessageLimit.limitCustomMonthly.delete': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'customMessageLimit.limitCustomMonthly.get': MailgunGithubComMailgunAccountsApiCustomMessageLimitResponse;
	'customMessageLimit.limitCustomMonthly.update': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'dkimSecurity.domains.rotate': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dkimSecurity.domainsRotation.update': MailgunGithubComMailgunPendulumApiDomainResponse;
	'domainKeys.dkimAuthority.update': MailgunGithubComMailgunDomainsHttpapiReassignDkimAuthorityResp;
	'domainKeys.dkimSelector.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'domainKeys.keys.activate': MailgunGithubComMailgunDomainsHttpapiUpdateDomainKeyResp;
	'domainKeys.keys.create': MailgunGithubComMailgunDomainsHttpapiDomainKeyResponse;
	'domainKeys.keys.deactivate': MailgunGithubComMailgunDomainsHttpapiUpdateDomainKeyResp;
	'domainKeys.keys.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'domainKeys.list': MailgunGithubComMailgunDomainsHttpapiDomainKeyListResponse;
	'domainKeys.listByDomain': MailgunGithubComMailgunDomainsHttpapiAuthorityKeysResponse;
	'domainTemplates.copy.update': MailgunGithubComMailgunTempleHttpapiTemplateCopyResponse;
	'domainTemplates.rename.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'domainTemplates.templates.create': MailgunGithubComMailgunTempleHttpapiCreateTemplateOrVersionResponse;
	'domainTemplates.templates.delete': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'domainTemplates.templates.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'domainTemplates.templates.get': MailgunGithubComMailgunTempleHttpapiGetTemplateOrVersionResponse;
	'domainTemplates.templates.list': MailgunGithubComMailgunTempleHttpapiGetPageResponse;
	'domainTemplates.templates.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'domainTemplates.versions.create': MailgunGithubComMailgunTempleHttpapiCreateTemplateOrVersionResponse;
	'domainTemplates.versions.delete': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'domainTemplates.versions.get': MailgunGithubComMailgunTempleHttpapiGetTemplateOrVersionResponse;
	'domainTemplates.versions.list': MailgunGithubComMailgunTempleHttpapiGetVersionsPageResponse;
	'domainTemplates.versions.update': MailgunGithubComMailgunTempleHttpapiUpdateOrDeleteTemplateOrVersionResponse;
	'domainTemplates.versionsCopy.update': MailgunGithubComMailgunTempleHttpapiVersionCopyResponse;
	'domainTracking.status.list': MailgunGithubComMailgunTerminatorHttpapiStatusResponse;
	'domainTracking.tracking.list': MailgunGithubComMailgunDomainsHttpapiGetDomainTrackingResp;
	'domainTracking.trackingClick.update': MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingClickResp;
	'domainTracking.trackingOpen.update': MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingOpenResp;
	'domainTracking.trackingUnsubscribe.update': MailgunGithubComMailgunDomainsHttpapiUpdateDomainTrackingUnsubscribeResp;
	'domainTracking.x509.create': MailgunGithubComMailgunTerminatorHttpapiGenerateResponse;
	'domainTracking.x509.update': MailgunGithubComMailgunTerminatorHttpapiGenerateResponse;
	'domainWebhooks.createMany': MailgunGithubComMailgunDomainsHttpapiGetAllDomainWebhooksResp;
	'domainWebhooks.deleteMany': MailgunGithubComMailgunDomainsHttpapiGetAllDomainWebhooksResp;
	'domainWebhooks.list': MailgunGithubComMailgunDomainsHttpapiGetAllDomainWebhooksResp;
	'domainWebhooks.updateMany': MailgunGithubComMailgunDomainsHttpapiGetAllDomainWebhooksResp;
	'domainWebhooks.webhooks.get': MailgunGithubComMailgunDomainsHttpapiGetDomainWebhookResp;
	'domains.create': MailgunGithubComMailgunDomainsHttpapiCreateDomainResp;
	'domains.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'domains.get': MailgunGithubComMailgunDomainsHttpapiFindDomainByNameResp;
	'domains.list': MailgunGithubComMailgunDomainsHttpapiListDomainResponse;
	'domains.update': MailgunGithubComMailgunDomainsHttpapiUpdateDomainResp;
	'domains.verify': MailgunGithubComMailgunDomainsHttpapiVerifyDomainResponse;
	'dynamicIpPools.configureDomain': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.domains.list': MailgunGithubComMailgunBandersnatchApiDomainListResponse;
	'dynamicIpPools.domainsHistory.list': MailgunGithubComMailgunBandersnatchModelHistoryRecord;
	'dynamicIpPools.domainsOverride.delete': MailgunGithubComMailgunScaffoldHttpapiResponse;
	'dynamicIpPools.domainsOverride.update': MailgunGithubComMailgunScaffoldHttpapiResponse;
	'dynamicIpPools.domainsPreview.get': MailgunGithubComMailgunScaffoldHttpapiResponse;
	'dynamicIpPools.dynamicPools.add': MailgunString;
	'dynamicIpPools.dynamicPools.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.dynamicPools.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.dynamicPools.list': MailgunGithubComMailgunScaffoldHttpapiResponse;
	'dynamicIpPools.dynamicPools.update': {
		message?: string | null;
	};
	'dynamicIpPools.dynamicPoolsAssignable.list': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.dynamicPoolsEnroll.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.enrollAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'dynamicIpPools.history.list': MailgunGithubComMailgunBandersnatchApiListHistoryResponse;
	'events.list': {
		items?: Array<MailgunEventResponse> | null;
		paging?: {
			next?: string | null;
			previous?: string | null;
		} | null;
	};
	'forwards.create': MailgunGithubComMailgunPathfinderHttpapiForwardsRule;
	'forwards.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'forwards.get': MailgunGithubComMailgunPathfinderHttpapiForwardsRule;
	'forwards.list': MailgunGithubComMailgunPathfinderHttpapiListForwardsRulesResp;
	'forwards.update': MailgunGithubComMailgunPathfinderHttpapiForwardsRule;
	'ipAddressWarmup.ipWarmups.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ipAddressWarmup.ipWarmups.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ipAddressWarmup.ipWarmups.get': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ipAddressWarmup.ipWarmups.list': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ipAllowlist.ipWhitelist.add': MailgunGithubComMailgunCerberusWhitelistV2WhitelistResp;
	'ipAllowlist.ipWhitelist.delete': MailgunGithubComMailgunCerberusWhitelistV2WhitelistResp;
	'ipAllowlist.ipWhitelist.list': MailgunGithubComMailgunCerberusWhitelistV2WhitelistResp;
	'ipAllowlist.ipWhitelist.update': MailgunGithubComMailgunCerberusWhitelistV2WhitelistResp;
	'ipPools.add': {
		message?: string | null;
		pool_id?: string | null;
	};
	'ipPools.delegate.delete': {
		message?: string | null;
	};
	'ipPools.delegate.update': {
		message?: string | null;
	};
	'ipPools.delete': {
		allowed?: {
			dedicated?: number | null;
			shared?: number | null;
		} | null;
	};
	'ipPools.domains.list': {
		domains?: Array<{
			id?: string | null;
			name?: string | null;
			linked_at?: string | null;
		}> | null;
		paging?: {
			first?: string | null;
			next?: string | null;
		} | null;
	};
	'ipPools.get': {
		details?: {
			description?: string | null;
			ips?: Array<string> | null;
			is_linked?: boolean | null;
			linked_domains?: Array<string> | null;
			name?: string | null;
			pool_id?: string | null;
		} | null;
		message?: string | null;
	};
	'ipPools.ips.add': {
		message?: string | null;
	};
	'ipPools.ips.delete': {
		message?: string | null;
	};
	'ipPools.ipsJson.add': {
		message?: string | null;
	};
	'ipPools.list': MailgunGithubComMailgunTowerApiIpPoolsListSuccessResponse;
	'ipPools.update': {
		message?: string | null;
	};
	'ips.accountSettings.list': MailgunGithubComMailgunTowerApiAccountDippSpilloverDIPPSpilloverResponseDoc;
	'ips.accountSettings.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ips.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ips.details.list': MailgunGithubComMailgunTowerApiAccountListIpsDetailedIPsResponseDoc;
	'ips.domain.get': MailgunGithubComMailgunTowerApiDomainDippSpilloverDIPPSpilloverResponseDoc;
	'ips.domain.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ips.domains.assign': MailgunGithubComMailgunTowerApiStartSagaResponse;
	'ips.domains.deleteAll': MailgunGithubComMailgunTowerApiStartSagaResponse;
	'ips.domains.list': MailgunGithubComMailgunTowerApiAccountDomainsResponse;
	'ips.get': MailgunGithubComMailgunTowerApiAccountGetDocResponse;
	'ips.ipBand.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ips.list': MailgunGithubComMailgunTowerApiAccountListIpsDocResponse;
	'ips.pool.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'ips.requestNew.add': {
		message?: string | null;
	};
	'ips.requestNew.list': {
		allowed?: {
			dedicated?: number | null;
			shared?: number | null;
		} | null;
	};
	'ips.subaccounts.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'keys.create': MailgunGithubComMailgunCerberusKeysCreateKeyResp;
	'keys.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'keys.list': MailgunGithubComMailgunCerberusKeysKeysResp;
	'keys.public.regenerate': MailgunGithubComMailgunCerberusKeysPublicKeyResp;
	'limits.create': MailgunGithubComMailgunThresholdsInternalModelLimittrackerTracker;
	'limits.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'limits.get': MailgunGithubComMailgunThresholdsInternalModelLimittrackerTracker;
	'limits.limitsPrimary.create': MailgunGithubComMailgunThresholdsInternalModelCheckersChecker;
	'limits.limitsPrimary.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'limits.limitsPrimary.list': MailgunGithubComMailgunThresholdsInternalModelCheckersChecker;
	'limits.limitsPrimary.update': MailgunGithubComMailgunThresholdsInternalModelCheckersChecker;
	'limits.list': MailgunGithubComMailgunThresholdsInternalApiListTrackerListResponse;
	'limits.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'logs.create': MailgunGithubComMailgunLogsApiPkgApiModelLogsResponse;
	'mailingLists.lists.create': {
		list?: MailgunMailingListResponse | null;
	};
	'mailingLists.lists.delete': {
		/** The email address of the mailing list */
		address?: string | null;
		/** Success message */
		message?: string | null;
	};
	'mailingLists.lists.get': {
		list?: MailgunMailingListResponse | null;
	};
	'mailingLists.lists.list': {
		total_count?: number | null;
		items?: Array<MailgunMailingListResponse> | null;
	};
	'mailingLists.lists.update': {
		/** Success message */
		message?: string | null;
		list?: MailgunMailingListResponse | null;
	};
	'mailingLists.members.create': {
		member?: MailgunListMemberResponse | null;
		/** Success message */
		message?: string | null;
	};
	'mailingLists.members.delete': {
		member?: {
			/** The email address of the member */
			address?: string | null;
		} | null;
	};
	'mailingLists.members.get': MailgunListMemberResponse;
	'mailingLists.members.list': {
		/** Total number of members in the mailing list */
		total_count?: number | null;
		items?: Array<MailgunListMemberResponse> | null;
	};
	'mailingLists.members.update': {
		member?: MailgunListMemberResponse | null;
		/** Success message */
		message?: string | null;
	};
	'mailingLists.membersCsv.create': {
		list?: MailgunMailingListResponse | null;
		/** Unique identifier for the background upload task */
		'task-id'?: string | null;
		/** Success message */
		message?: string | null;
	};
	'mailingLists.membersJson.create': {
		list?: MailgunMailingListResponse | null;
		/** Unique identifier for the background upload task */
		'task-id'?: string | null;
		/** Success message */
		message?: string | null;
	};
	'mailingLists.membersPages.list': MailgunPaginateListMemberResponse;
	'mailingLists.pages.list': MailgunPaginateMailingListResponse;
	'messages.envelopes.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'messages.get': MailgunGithubComMailgunInfluxHttpapiGetMessageResponseBasicExample;
	'messages.resend': MailgunGithubComMailgunInfluxHttpapiSendMessageResponse;
	'messages.send': MailgunGithubComMailgunInfluxHttpapiSendMessageResponse;
	'messages.sendMime': MailgunGithubComMailgunInfluxHttpapiSendMessageResponse;
	'messages.sendingQueues.list': MailgunGithubComMailgunDomainsHttpapiGetDomainSendingQueuesResp;
	'metrics.create': MailgunGithubComMailgunAnalyticsInternalApiRegularMetricsResponse;
	'metrics.usageMetrics.create': MailgunGithubComMailgunAnalyticsInternalApiUsageMetricsResponse;
	'routes.create': {
		/** A string describing the result of the operation */
		message?: string | null;
		/** The created route */
		route?: MailgunRouteResponse | null;
	};
	'routes.delete': {
		/** A string describing the result of the operation */
		message?: string | null;
		/** ID of the deleted route */
		id?: string | null;
	};
	'routes.get': {
		route?: MailgunRouteResponse | null;
	};
	'routes.list': {
		/** Total number of routes in the account */
		total_count?: number | null;
		/** List of routes */
		items?: Array<MailgunRouteResponse> | null;
	};
	'routes.match.list': {
		route?: MailgunRouteResponse | null;
	};
	'routes.update': {
		/** A string describing the result of the operation */
		message?: string | null;
		route?: MailgunRouteResponse | null;
	};
	'sendAlerts.alertsSend.create': MailgunGithubComMailgunThresholdsApiSendAlertItem;
	'sendAlerts.alertsSend.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'sendAlerts.alertsSend.get': MailgunGithubComMailgunThresholdsApiSendAlertItem;
	'sendAlerts.alertsSend.list': MailgunGithubComMailgunThresholdsApiSendAlertListResponse;
	'sendAlerts.alertsSend.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'sendAlerts.hits.list': MailgunGithubComMailgunThresholdsApiHitListResponse;
	'subaccounts.create': MailgunGithubComMailgunAccountsApiSubaccountResponse;
	'subaccounts.delete': MailgunGithubComMailgunAccountsApiGenericMessage;
	'subaccounts.disable': MailgunGithubComMailgunAccountsApiSubaccountResponse;
	'subaccounts.enable': MailgunGithubComMailgunAccountsApiSubaccountResponse;
	'subaccounts.get': MailgunGithubComMailgunAccountsApiSubaccountResponse;
	'subaccounts.list': MailgunGithubComMailgunAccountsApiSubaccountListResponse;
	'subaccounts.subaccountsFeatures.update': {
		features?: MailgunGithubComMailgunAccountsApiFeaturesResponse | null;
	};
	'subaccounts.subaccountsLimitCustomMonthly.delete': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'subaccounts.subaccountsLimitCustomMonthly.get': MailgunGithubComMailgunAccountsApiCustomMessageLimitResponse;
	'subaccounts.subaccountsLimitCustomMonthly.update': MailgunGithubComMailgunAccountsApiGenericSuccess;
	'tagsNew.tags.create': MailgunGithubComMailgunTagsApiPkgApiModelTagsResponse;
	'tagsNew.tags.delete': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'tagsNew.tags.update': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'tagsNew.tagsLimits.get': MailgunGithubComMailgunTagsApiPkgApiModelTagLimitCountResponse;
	'unsubscribe.import.create': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'unsubscribe.unsubscribes.add': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'unsubscribe.unsubscribes.delete': MailgunGithubComMailgunBlackbookApiSuppressionResponse;
	'unsubscribe.unsubscribes.deleteAll': MailgunGithubComMailgunScaffoldHttpapiGenericResponse;
	'unsubscribe.unsubscribes.get': MailgunGithubComMailgunBlackbookModelUnsubscribe;
	'unsubscribe.unsubscribes.list': MailgunGithubComMailgunBlackbookApiGetUnsubscribesPaginationResponse;
	'users.get': MailgunGithubComMailgunUsersApiUserResponse;
	'users.list': MailgunGithubComMailgunUsersApiUserListResponse;
	'users.me.list': MailgunGithubComMailgunUsersApiUserResponse;
};
