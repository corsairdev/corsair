// Generated from Elastic Email's OpenAPI spec (https://docs.elasticemail.com/docs/api-reference/v5,
// fetched 2026-12-08); elasticemail-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ElasticEmailJsonValue =
	| null
	| boolean
	| number
	| string
	| ElasticEmailJsonValue[]
	| { [key: string]: ElasticEmailJsonValue | undefined };

export const ELASTICEMAIL_OPERATION_IDS = [
	'account.get',
	'accounts.list',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.get',
	'apiKeys.list',
	'apiKeys.update',
	'automations.trigger',
	'bounces.addMany',
	'bounces.import',
	'bounces.list',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.get',
	'campaigns.list',
	'campaigns.pause',
	'campaigns.update',
	'complaints.addMany',
	'complaints.import',
	'complaints.list',
	'contacts.create',
	'contacts.delete',
	'contacts.deleteMany',
	'contacts.export',
	'contacts.get',
	'contacts.getExportStatus',
	'contacts.import',
	'contacts.list',
	'contacts.update',
	'domains.checkRestriction',
	'domains.create',
	'domains.delete',
	'domains.generateDkimKeys',
	'domains.get',
	'domains.list',
	'domains.setDefaultSender',
	'domains.update',
	'domains.verify',
	'emails.getStatus',
	'emails.sendBulk',
	'emails.sendBulkWithAttachments',
	'emails.sendFromCsv',
	'emails.sendTransactional',
	'emails.sendTransactionalWithAttachments',
	'emails.view',
	'events.export',
	'events.exportChannel',
	'events.getChannelExportStatus',
	'events.getExportStatus',
	'events.list',
	'events.listByChannel',
	'events.listByMessage',
	'events.listByTransaction',
	'files.create',
	'files.delete',
	'files.download',
	'files.get',
	'files.list',
	'inboundRoutes.create',
	'inboundRoutes.delete',
	'inboundRoutes.get',
	'inboundRoutes.list',
	'inboundRoutes.reorder',
	'inboundRoutes.update',
	'listContacts.addMany',
	'listContacts.list',
	'listContacts.removeMany',
	'lists.create',
	'lists.delete',
	'lists.get',
	'lists.list',
	'lists.update',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.list',
	'segments.update',
	'smtpCredentials.create',
	'smtpCredentials.delete',
	'smtpCredentials.get',
	'smtpCredentials.list',
	'smtpCredentials.update',
	'statistics.getAccount',
	'statistics.getCampaign',
	'statistics.getChannel',
	'statistics.listCampaigns',
	'statistics.listChannels',
	'subAccounts.create',
	'subAccounts.delete',
	'subAccounts.get',
	'subAccounts.getApiKey',
	'subAccounts.list',
	'subAccounts.updateCredits',
	'subAccounts.updateEmailSettings',
	'suppressions.addMany',
	'suppressions.delete',
	'suppressions.get',
	'suppressions.list',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'unsubscribes.addMany',
	'unsubscribes.import',
	'unsubscribes.list',
	'verificationFiles.delete',
	'verificationFiles.downloadResult',
	'verificationFiles.getResult',
	'verificationFiles.listResults',
	'verificationFiles.start',
	'verificationFiles.upload',
	'verifications.delete',
	'verifications.get',
	'verifications.list',
	'verifications.verify',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.rotateSecret',
	'webhooks.update',
] as const;

export type ElasticEmailOperationId =
	(typeof ELASTICEMAIL_OPERATION_IDS)[number];

/** Type of body part */
export type ElasticEmailV4BodyContentTypeInput =
	| 'HTML'
	| 'PlainText'
	| 'AMP'
	| 'CSS';

/** Email body part with user-provided MIME type (text/html, text/plain, etc) */
export type ElasticEmailV4BodyPartInput = {
	ContentType: ElasticEmailV4BodyContentTypeInput;
	/** Actual content of the body part */
	Content?: string;
	/** Text value of charset encoding for example: iso-8859-1, windows-1251, utf-8, us-ascii, windows-1250 and more... */
	Charset?: string;
};

/** Different send options for a Campaign */
export type ElasticEmailV4CampaignOptionsInput = {
	DeliveryOptimization?: ElasticEmailV4DeliveryOptimizationTypeInput;
	/** Should the opens be tracked? If no value has been provided, Account's default setting will be used. */
	TrackOpens?: boolean | null;
	/** Should the clicks be tracked? If no value has been provided, Account's default setting will be used. */
	TrackClicks?: boolean | null;
	/** Date when this Campaign is scheduled to be sent on */
	ScheduleFor?: string | null;
	/** How often (in minutes) to send the campaign */
	TriggerFrequency?: number;
	/** How many times send the campaign */
	TriggerCount?: number;
	SplitOptions?: ElasticEmailV4SplitOptionsInput;
	/** Send email at local time of contact. */
	SendAtLocalTime?: boolean | null;
};

/** A set of lists and segments names to read recipients from */
export type ElasticEmailV4CampaignRecipientInput = {
	/** Names of lists from your Account to read recipients from */
	ListNames?: Array<string>;
	/** Names of segments from your Account to read recipients from */
	SegmentNames?: Array<string>;
};

export type ElasticEmailV4CampaignStatusInput =
	| 'Deleted'
	| 'Active'
	| 'Processing'
	| 'Sending'
	| 'Completed'
	| 'Paused'
	| 'Cancelled'
	| 'Draft';

/** Content of a Campaign */
export type ElasticEmailV4CampaignTemplateInput = {
	/** Name of your custom IP Pool to be used in the sending process */
	Poolname?: string;
	/** Your e-mail with an optional name (e.g.: John Doe <email@domain.com>) */
	From: string;
	/** To what addresses should the recipients reply to (e.g. John Doe <email@domain.com>) */
	ReplyTo?: string;
	/** Default subject of email. */
	Subject?: string;
	/** Name of template. */
	TemplateName?: string;
	/** Names of previously uploaded files that should be sent as downloadable attachments */
	AttachFiles?: Array<string>;
	Utm?: ElasticEmailV4UtmInput;
};

/** FileResponse compression format */
export type ElasticEmailV4CompressionFormatInput = 'None' | 'Zip';

export type ElasticEmailV4ConsentDataInput = {
	/** IP address of consent to send this contact(s) your email. If not provided your current public IP address is used for consent. */
	ConsentIP?: string;
	/** Date of consent to send this contact(s) your email. If not provided current date is used for consent. */
	ConsentDate?: string | null;
	ConsentTracking?: ElasticEmailV4ConsentTrackingInput;
};

export type ElasticEmailV4ConsentTrackingInput = 'Unknown' | 'Allow' | 'Deny';

export type ElasticEmailV4ContactPayloadInput = {
	/** Proper email address. */
	Email: string;
	Status?: ElasticEmailV4ContactStatusInput;
	/** First name. */
	FirstName?: string;
	/** Last name. */
	LastName?: string;
	/** A key-value collection of custom contact fields which can be used in the system. Only already existing custom fields will be saved. */
	CustomFields?: { [key: string]: string };
	Consent?: ElasticEmailV4ConsentDataInput;
};

export type ElasticEmailV4ContactStatusInput =
	| 'Transactional'
	| 'Engaged'
	| 'Active'
	| 'Bounced'
	| 'Unsubscribed'
	| 'Abuse'
	| 'Inactive'
	| 'Stale'
	| 'NotConfirmed';

export type ElasticEmailV4DeliveryOptimizationTypeInput =
	| 'None'
	| 'ToEngagedFirst'
	| 'ByOpenTime';

/** Format of the exported file. */
export type ElasticEmailV4ExportFileFormatsInput = 'Csv' | 'Xml' | 'Json';

export type ElasticEmailV4InboundRouteActionTypeInput =
	| 'ForwardToEmail'
	| 'NotifyViaHttp'
	| 'Stop';

export type ElasticEmailV4InboundRouteFilterTypeInput =
	| 'EmailAddress'
	| 'Subject';

/** Change the ordering of this inbound route for when matching the inbound */
export type ElasticEmailV4SortOrderItemInput = {
	/** ID of the route to change the order of */
	PublicInboundId: string;
	/** 1 - route will be used first */
	SortOrder: number;
};

export type ElasticEmailV4SplitOptimizationTypeInput = 'Opens' | 'Clicks';

/** Optional A/X split campaign options */
export type ElasticEmailV4SplitOptionsInput = {
	OptimizeFor?: ElasticEmailV4SplitOptimizationTypeInput;
	/** For how long should the results be measured until determining the winner template (content) */
	OptimizePeriodMinutes?: number;
};

/** Settings related to sending emails */
export type ElasticEmailV4SubaccountEmailSettingsPayloadInput = {
	/** True, if Account needs credits to send emails. Otherwise, false */
	RequiresEmailCredits?: boolean;
	/** Maximum size of email including attachments in MB's */
	EmailSizeLimit?: number;
	/** Amount of emails Account can send daily */
	DailySendLimit?: number;
	/** Maximum number of contacts the Account can have. 0 means that parent account's limit is used. */
	MaxContacts?: number;
	/** Can the SubAccount purchase Private IP for themselves */
	EnablePrivateIPPurchase?: boolean;
	/** Name of your custom IP Pool to be used in the sending process */
	PoolName?: string;
	ValidSenderDomainOnly?: boolean | null;
};

/** SubAccount settings */
export type ElasticEmailV4SubaccountSettingsInfoPayloadInput = {
	Email?: ElasticEmailV4SubaccountEmailSettingsPayloadInput;
};

/** Visibility of a template */
export type ElasticEmailV4TemplateScopeInput = 'Personal' | 'Global';

export type ElasticEmailV4TemplateTypeInput =
	| 'RawHTML'
	| 'DragDropEditor'
	| 'LandingPageEditor'
	| 'TemplateEditor'
	| 'FormTemplate'
	| 'LandingPageTemplate'
	| 'PaymentConfirmationTemplate'
	| 'LandingPageProductTemplate'
	| 'LandingPageCheckoutTemplate'
	| 'LandingPagePaymentConfirmationTemplate'
	| 'LandingPageNewsletterProductTemplate'
	| 'LandingPageNewsletterPaymentConfirmationTemplate'
	| 'NewsletterSubscriptionCancellationTemplate';

/** Utm marketing data to be attached to every link in this e-mail. */
export type ElasticEmailV4UtmInput = {
	/** utmsource value */
	Source?: string;
	/** utmmedium value */
	Medium?: string;
	/** utmcampaign value */
	Campaign?: string;
	/** utmcontent value */
	Content?: string;
};

/** A permission an API key holds. Every v5 operation names the one it requires in x-access-level, and a key without it is refused with forbidden, naming the level. View levels allow reading a part of the account, Modify levels allow changing it (and do not include reading it). SendHttp allows… */
export type ElasticEmailV5AccessLevelInput =
	| 'ViewAccount'
	| 'ViewContacts'
	| 'ViewForms'
	| 'ViewTemplates'
	| 'ViewCampaigns'
	| 'ViewChannels'
	| 'ViewAutomations'
	| 'ViewSurveys'
	| 'ViewSettings'
	| 'ViewBilling'
	| 'ViewSubAccounts'
	| 'ViewUsers'
	| 'ViewFiles'
	| 'ViewReports'
	| 'ModifyAccount'
	| 'ModifyContacts'
	| 'ModifyForms'
	| 'ModifyTemplates'
	| 'ModifyCampaigns'
	| 'ModifyChannels'
	| 'ModifyAutomations'
	| 'ModifySurveys'
	| 'ModifyFiles'
	| 'Export'
	| 'SendSmtp'
	| 'SendSMS'
	| 'ModifySettings'
	| 'ModifyBilling'
	| 'ModifyProfile'
	| 'ModifySubAccounts'
	| 'ModifyUsers'
	| 'Security'
	| 'ModifyLanguage'
	| 'ViewSupport'
	| 'SendHttp'
	| 'Modify2FAEmail'
	| 'ModifySupport'
	| 'ViewCustomFields'
	| 'ModifyCustomFields'
	| 'ModifyWebNotifications'
	| 'ExtendedLogs'
	| 'VerifyEmails'
	| 'Modify2FASms'
	| 'ViewVerifyEmails'
	| 'ViewAccessTokens'
	| 'ViewWebNotifications'
	| 'ModifyLandingPages'
	| 'ViewLandingPages'
	| 'ModifySuppressions'
	| 'ViewSuppressions'
	| 'ViewDragDropEditor'
	| 'ViewTemplateEditor'
	| 'ViewAITools'
	| 'ModifySubscriptionAntiSpam'
	| 'ViewLandingPagesCheckout'
	| 'ModifyLandingPagesCheckout'
	| 'ViewHTMLEditor'
	| 'ModifyAccessTokens'
	| 'ViewPaidNewsletters'
	| 'ModifyPaidNewsletters';

/** A predefined set of access levels for an API key. Full: everything the account's plan has, including billing, security, sub-accounts and creating further keys. Agent: what an AI agent needs to send and manage content (Plugin plus reading and editing templates, and reading campaigns, settings,… */
export type ElasticEmailV5ApiKeyPresetInput =
	| 'Full'
	| 'Agent'
	| 'Plugin'
	| 'ViewOnly';

/** An email sent separately to each recipient, each copy merged with that recipient's own fields, such as a newsletter. */
export type ElasticEmailV5BulkEmailInput = {
	/** The recipients. Each gets an email of their own and does not see the others. */
	Recipients: Array<ElasticEmailV5BulkEmailRecipientInput>;
	Content: ElasticEmailV5EmailContentInput;
	Options?: ElasticEmailV5EmailOptionsInput;
};

/** One recipient of a bulk email. */
export type ElasticEmailV5BulkEmailRecipientInput = {
	/** The recipient's address, e.g. anna@example.org. */
	Email: string;
	/** Merge fields for this recipient's copy, used in the content as {name}. A field named here wins over the content's shared Merge field of the same name. */
	Fields?: Array<ElasticEmailV5EmailMergeFieldInput>;
};

/** State of the tracking domain's HTTPS certificate. */
export type ElasticEmailV5DomainCertificateStatusInput =
	| 'NotSet'
	| 'InProgress'
	| 'Valid'
	| 'NotValid'
	| 'Failed';

/** Protocol tracked links use. */
export type ElasticEmailV5DomainTrackingTypeInput =
	| 'None'
	| 'Http'
	| 'ExternalHttps'
	| 'ManagedCertificateHttps'
	| 'LetsEncryptHttps';

/** One part of an email's body. */
export type ElasticEmailV5EmailBodyPartInput = {
	ContentType: ElasticEmailV5EmailBodyTypeInput;
	/** The part's content. */
	Content?: string;
	/** Character set of the content, e.g. utf-8. Leave it out for the default. */
	Charset?: string;
};

/** What a body part holds. */
export type ElasticEmailV5EmailBodyTypeInput = 'Html' | 'PlainText' | 'Amp';

/** What an email says and who it is from. Give a Body, a TemplateName, or both. */
export type ElasticEmailV5EmailContentInput = {
	/** The sender, with an optional name, e.g. John Doe <john@example.com>. Its domain must be verified on the account. May be left out when TemplateName names a template that has a sender. */
	From?: string;
	/** Where replies go, with an optional name, e.g. Support <support@example.com>. */
	ReplyTo?: string;
	/** The subject line. */
	Subject?: string;
	/** Name of a template on the account to send. Body parts given as well replace the template's own. */
	TemplateName?: string;
	/** The body, at most one part of each type. */
	Body?: Array<ElasticEmailV5EmailBodyPartInput>;
	/** Merge fields shared by every recipient, used in the content as {name}. */
	Merge?: Array<ElasticEmailV5EmailMergeFieldInput>;
	/** Custom email headers. */
	Headers?: Array<ElasticEmailV5EmailHeaderInput>;
	/** Value returned in the email's delivery notifications, to tie them to this send. */
	Postback?: string;
	/** The envelope (return-path) sender, with an optional name, when it should differ from From. */
	EnvelopeFrom?: string;
	/** Names of files already uploaded to the account, to attach. Files sent with the request itself go as parts of the operation that takes attachments, never here. */
	AttachFiles?: Array<string>;
	Utm?: ElasticEmailV5EmailUtmInput;
};

/** Transfer encoding of an email's body. */
export type ElasticEmailV5EmailEncodingInput =
	| 'UserProvided'
	| 'SevenBit'
	| 'EightBit'
	| 'QuotedPrintable'
	| 'Base64'
	| 'Uue';

/** A custom email header. */
export type ElasticEmailV5EmailHeaderInput = {
	/** The header's name, e.g. X-Campaign. */
	Name: string;
	/** The header's value. */
	Value: string;
};

/** A merge field: a value put into the content wherever {Name} appears. */
export type ElasticEmailV5EmailMergeFieldInput = {
	/** The field's name, as the content uses it between braces, e.g. firstname for {firstname}. */
	Name: string;
	/** The value put in its place. */
	Value?: string;
};

/** How an email is sent. */
export type ElasticEmailV5EmailOptionsInput = {
	/** How many minutes to hold the email before sending it, at most 50400 (35 days). Leave it out to send now. */
	DelayMinutes?: number | null;
	/** Name of the account's IP pool to send through. */
	PoolName?: string;
	/** Name of the channel the send is reported under. */
	ChannelName?: string;
	Encoding?: ElasticEmailV5EmailEncodingInput;
	/** Whether opens are tracked. Leave it out for the account's setting; only some accounts may turn it off. */
	TrackOpens?: boolean | null;
	/** Whether clicks are tracked. Leave it out for the account's setting; only some accounts may turn it off. */
	TrackClicks?: boolean | null;
};

/** UTM values added to every link in the email. */
export type ElasticEmailV5EmailUtmInput = {
	/** utm_source value. */
	Source?: string;
	/** utm_medium value. */
	Medium?: string;
	/** utm_campaign value. */
	Campaign?: string;
	/** utm_content value. */
	Content?: string;
};

/** Compression applied to an event export file. */
export type ElasticEmailV5EventExportCompressionFormatInput = 'None' | 'Zip';

/** File formats available for an event export. */
export type ElasticEmailV5EventExportFileFormatInput = 'Csv' | 'Xml' | 'Json';

/** Supported ordering for event timestamps. */
export type ElasticEmailV5EventOrderByInput =
	| 'DateDescending'
	| 'DateAscending';

/** Public delivery and engagement event types. */
export type ElasticEmailV5EventTypeInput =
	| 'Submission'
	| 'FailedAttempt'
	| 'Error'
	| 'Sent'
	| 'Open'
	| 'Click'
	| 'Unsubscribe'
	| 'Complaint'
	| 'Bounce'
	| 'TransactionalUnsubscribe'
	| 'Suppress';

/** An email sent separately to each recipient listed in a CSV file that is sent with it. */
export type ElasticEmailV5MergeFileEmailInput = {
	/** File name of the 'files' part that holds the recipients: a CSV with a header row, the email address in the first column, and one column per merge field used in the content as {name}. Every other file is attached. */
	MergeFileName: string;
	Content: ElasticEmailV5EmailContentInput;
	Options?: ElasticEmailV5EmailOptionsInput;
};

/** Why an address must not receive email. */
export type ElasticEmailV5SuppressionTypeInput =
	| 'Bounced'
	| 'Unsubscribed'
	| 'Complained';

/** An email to a few recipients who all see one another, such as a receipt or a password reset. */
export type ElasticEmailV5TransactionalEmailInput = {
	Recipients: ElasticEmailV5TransactionalEmailRecipientsInput;
	Content: ElasticEmailV5EmailContentInput;
	Options?: ElasticEmailV5EmailOptionsInput;
};

/** The recipients of a transactional email. To, CC and BCC together may hold at most 50 addresses. */
export type ElasticEmailV5TransactionalEmailRecipientsInput = {
	/** Addresses the email is sent to, e.g. anna@example.org. At least one is required. */
	To: Array<string>;
	/** Addresses copied in, visible to every recipient. */
	CC?: Array<string>;
	/** Addresses copied in without the other recipients seeing them. */
	BCC?: Array<string>;
};

/** How a webhook's notifications are sent. Get: an HTTP GET with the event's fields in the query string. PostJson: an HTTP POST with the event's fields as a JSON object body. Prefer PostJson for a signed webhook, because proxies and frameworks that re-encode a URL can break the signature of a GET. */
export type ElasticEmailV5WebhookDeliveryInput = 'Get' | 'PostJson';

/** Events to turn on or off. Each event left out, or sent as null, keeps its current setting; false turns it off. */
export type ElasticEmailV5WebhookEventChangesInput = {
	/** An email was delivered. */
	Sent?: boolean | null;
	/** A recipient opened an email. */
	Opened?: boolean | null;
	/** A recipient clicked a link in an email. */
	Clicked?: boolean | null;
	/** A recipient unsubscribed. */
	Unsubscribed?: boolean | null;
	/** A recipient reported an email as spam. */
	AbuseReport?: boolean | null;
	/** An email could not be delivered. */
	Error?: boolean | null;
};

/** The events to notify a new webhook of. Each event left out, or sent as null, is off. */
export type ElasticEmailV5WebhookEventsToAddInput = {
	/** An email was delivered. */
	Sent?: boolean | null;
	/** A recipient opened an email. */
	Opened?: boolean | null;
	/** A recipient clicked a link in an email. */
	Clicked?: boolean | null;
	/** A recipient unsubscribed. */
	Unsubscribed?: boolean | null;
	/** A recipient reported an email as spam. */
	AbuseReport?: boolean | null;
	/** An email could not be delivered. */
	Error?: boolean | null;
};

/** Public account information available to the account owner. */
export type ElasticEmailV4Account = {
	Identity?: ElasticEmailV4IdentityDetails | null;
	Profile?: ElasticEmailV4ProfileDetails | null;
	Branding?: ElasticEmailV4BrandingDetails | null;
	Usage?: ElasticEmailV4UsageDetails | null;
	Billing?: ElasticEmailV4BillingDetails | null;
	Sending?: ElasticEmailV4SendingDetails | null;
	Features?: ElasticEmailV4FeatureDetails | null;
};

export type ElasticEmailV4AccountStatusEnum = string;

/** An account the authenticated API key can use. */
export type ElasticEmailV4AccountSummary = {
	/** Public key for limited access to your Account such as contact/add so you can use it safely on public websites. */
	PublicAccountID?: string | null;
	/** Proper email address. */
	Email?: string | null;
	/** True, if this Account is a Sub-Account. Otherwise, false */
	IsSubaccount?: boolean | null;
	IsCurrentAccount?: boolean | null;
};

/** Current account balance, pricing, and automatic credit settings. */
export type ElasticEmailV4BillingDetails = {
	/** Current credit in Account for Pay as you go plans. */
	Credit?: number | null;
	/** Amount of email credits */
	EmailCredits?: number | null;
	/** Amount of emails sent from this Account */
	PricePerEmail?: number | null;
	/** URL for making payments. */
	AccountPaymentUrl?: string | null;
	/** Status of automatic payments configuration. */
	AutoCreditStatus?: string | null;
	/** When AutoCreditStatus is Enabled, the credit level that triggers the credit to be recharged. */
	AutoCreditLevel?: number | null;
	/** When AutoCreditStatus is Enabled, the amount of credit to be recharged. */
	AutoCreditAmount?: number | null;
};

/** Type of body part */
export type ElasticEmailV4BodyContentType = string;

/** Email body part with user-provided MIME type (text/html, text/plain, etc) */
export type ElasticEmailV4BodyPart = {
	ContentType?: ElasticEmailV4BodyContentType | null;
	/** Actual content of the body part */
	Content?: string | null;
	/** Text value of charset encoding for example: iso-8859-1, windows-1251, utf-8, us-ascii, windows-1250 and more... */
	Charset?: string | null;
};

/** Customer-visible branding configuration. */
export type ElasticEmailV4BrandingDetails = {
	/** URL form for payments. */
	PaymentFormUrl?: string | null;
	/** URL to your logo image. */
	LogoUrl?: string | null;
	/** HTTP address of your website. */
	Website?: string | null;
	AddLogoToSubAccountsEmails?: boolean | null;
	/** True: Turn on or off ability to send mails under your brand. Otherwise, false */
	EnablePrivateBranding?: boolean | null;
	EnablePrivateBrandingCustomHeader?: boolean | null;
	/** Address to your support. */
	SupportLink?: string | null;
	/** Subdomain for your rebranded service */
	PrivateBrandingUrl?: string | null;
	PrivateBrandingCustomHeader?: string | null;
};

export type ElasticEmailV4Campaign = {
	/** Campaign's email content. Provide multiple items to send an A/X Split Campaign */
	Content?: Array<ElasticEmailV4CampaignTemplate> | null;
	/** Campaign name */
	Name?: string | null;
	Status?: ElasticEmailV4CampaignStatus | null;
	Recipients?: ElasticEmailV4CampaignRecipient | null;
	ExcludedRecipients?: ElasticEmailV4CampaignRecipient | null;
	Options?: ElasticEmailV4CampaignOptions | null;
};

/** Different send options for a Campaign */
export type ElasticEmailV4CampaignOptions = {
	DeliveryOptimization?: ElasticEmailV4DeliveryOptimizationType | null;
	/** Should the opens be tracked? If no value has been provided, Account's default setting will be used. */
	TrackOpens?: boolean | null;
	/** Should the clicks be tracked? If no value has been provided, Account's default setting will be used. */
	TrackClicks?: boolean | null;
	/** Date when this Campaign is scheduled to be sent on */
	ScheduleFor?: string | null;
	/** How often (in minutes) to send the campaign */
	TriggerFrequency?: number | null;
	/** How many times send the campaign */
	TriggerCount?: number | null;
	SplitOptions?: ElasticEmailV4SplitOptions | null;
	/** Send email at local time of contact. */
	SendAtLocalTime?: boolean | null;
};

/** A set of lists and segments names to read recipients from */
export type ElasticEmailV4CampaignRecipient = {
	/** Names of lists from your Account to read recipients from */
	ListNames?: Array<string> | null;
	/** Names of segments from your Account to read recipients from */
	SegmentNames?: Array<string> | null;
};

export type ElasticEmailV4CampaignStatus = string;

/** Content of a Campaign */
export type ElasticEmailV4CampaignTemplate = {
	/** Name of your custom IP Pool to be used in the sending process */
	Poolname?: string | null;
	/** Your e-mail with an optional name (e.g.: John Doe <email@domain.com>) */
	From?: string | null;
	/** To what addresses should the recipients reply to (e.g. John Doe <email@domain.com>) */
	ReplyTo?: string | null;
	/** Default subject of email. */
	Subject?: string | null;
	/** Name of template. */
	TemplateName?: string | null;
	/** Names of previously uploaded files that should be sent as downloadable attachments */
	AttachFiles?: Array<string> | null;
	Utm?: ElasticEmailV4Utm | null;
};

export type ElasticEmailV4ConsentData = {
	/** IP address of consent to send this contact(s) your email. If not provided your current public IP address is used for consent. */
	ConsentIP?: string | null;
	/** Date of consent to send this contact(s) your email. If not provided current date is used for consent. */
	ConsentDate?: string | null;
	ConsentTracking?: ElasticEmailV4ConsentTracking | null;
};

export type ElasticEmailV4ConsentTracking = string;

/** Contact */
export type ElasticEmailV4Contact = {
	/** Proper email address. */
	Email?: string | null;
	Status?: ElasticEmailV4ContactStatus | null;
	/** First name. */
	FirstName?: string | null;
	/** Last name. */
	LastName?: string | null;
	/** A key-value collection of custom contact fields which can be used in the system. */
	CustomFields?: { [key: string]: string } | null;
	Consent?: ElasticEmailV4ConsentData | null;
	Source?: ElasticEmailV4ContactSource | null;
	SourceInfo?: string | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** Last change date */
	DateUpdated?: string | null;
	/** Date of last status change. */
	StatusChangeDate?: string | null;
	Activity?: ElasticEmailV4ContactActivity | null;
};

export type ElasticEmailV4ContactActivity = {
	/** Total emails sent. */
	TotalSent?: number | null;
	/** Total emails opened. */
	TotalOpened?: number | null;
	/** Total emails clicked */
	TotalClicked?: number | null;
	/** Total emails failed. */
	TotalFailed?: number | null;
	/** Last date when an email was sent to this contact */
	LastSent?: string | null;
	/** Date this contact last opened an email */
	LastOpened?: string | null;
	/** Date this contact last clicked an email */
	LastClicked?: string | null;
	/** Last date when an email sent to this contact bounced */
	LastFailed?: string | null;
	/** IP from which this contact opened or clicked their email last time */
	LastIP?: string | null;
	/** Last RFC Error code if any occurred */
	ErrorCode?: number | null;
	/** Last RFC error message if any occurred */
	FriendlyErrorMessage?: string | null;
};

export type ElasticEmailV4ContactSource = string;

export type ElasticEmailV4ContactStatus = string;

/** List of Lists, with detailed data about its contents. */
export type ElasticEmailV4ContactsList = {
	/** Name of your list. */
	ListName?: string | null;
	/** ID code of list. Please note that this is different from the listid field. */
	PublicListID?: string | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** True: Allow unsubscribing from this list. Otherwise, false */
	AllowUnsubscribe?: boolean | null;
};

export type ElasticEmailV4DeliveryOptimizationType = string;

export type ElasticEmailV4EmailPredictedValidationStatus = string;

export type ElasticEmailV4EmailValidationResult = {
	/** Local part of an email */
	Account?: string | null;
	/** Name of selected domain. */
	Domain?: string | null;
	/** Full email address that was verified */
	Email?: string | null;
	/** Suggested spelling if a possible mistake was found */
	SuggestedSpelling?: string | null;
	/** Does the email have a temporary domain */
	Disposable?: boolean | null;
	/** Is an email a role email (e.g. info@, noreply@ etc.) */
	Role?: boolean | null;
	/** All detected issues */
	Reason?: string | null;
	/** Added date */
	DateAdded?: string | null;
	Result?: ElasticEmailV4EmailValidationStatus | null;
	/** Predicted score */
	PredictedScore?: number | null;
	PredictedStatus?: ElasticEmailV4EmailPredictedValidationStatus | null;
};

export type ElasticEmailV4EmailValidationStatus = string;

export type ElasticEmailV4ExportLink = {
	/** Direct URL to the exported file */
	Link?: string | null;
	/** ID of the exported file */
	PublicExportID?: string | null;
};

/** Current status of the export. */
export type ElasticEmailV4ExportStatus = string;

/** Account capabilities and customer-configurable feature flags. */
export type ElasticEmailV4FeatureDetails = {
	/** True, if you want to use Contact Delivery Tools. Otherwise, false */
	EnableContactFeatures?: boolean | null;
	NeedsSMSVerification?: boolean | null;
	IsGoogleAccount?: boolean | null;
	IsEELogoRequired?: boolean | null;
	IsTrusted?: boolean | null;
	DisableGlobalContacts?: boolean | null;
	UntrustedDeviceAlertDisabled?: boolean | null;
};

/** File information */
export type ElasticEmailV4FileInfo = {
	/** Name of your file including extension. */
	FileName?: string | null;
	/** Size of your attachment (in bytes). */
	Size?: number | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** Date when the file will be deleted from your Account. */
	ExpirationDate?: string | null;
	/** Content type of the file. */
	ContentType?: string | null;
};

export type ElasticEmailV4FileUploadResult = {
	/** How many unique emails were detected the file */
	EmailsCount?: number | null;
	/** How many email duplicates were detected */
	DuplicatedEmailsCount?: number | null;
};

/** Public identity and lifecycle state of the account. */
export type ElasticEmailV4IdentityDetails = {
	/** Public key for limited access to your Account such as contact/add so you can use it safely on public websites. */
	PublicAccountID?: string | null;
	/** True, if Account is a Sub-Account. Otherwise, false */
	IsSub?: boolean | null;
	IsUser?: boolean | null;
	/** The number of Sub-Accounts this Account has. */
	SubAccountsCount?: number | null;
	/** Number of status: 1 - Active */
	StatusNumber?: number | null;
	/** Account status: Active */
	StatusFormatted?: string | null;
	/** Creation date. */
	DateCreated?: string | null;
};

export type ElasticEmailV4InboundRoute = {
	PublicId?: string | null;
	/** Name of this route */
	Name?: string | null;
	FilterType?: ElasticEmailV4InboundRouteFilterType | null;
	/** Filter of the inbound data */
	Filter?: string | null;
	ActionType?: ElasticEmailV4InboundRouteActionType | null;
	/** URL address or Email to notify about the inbound */
	ActionParameter?: string | null;
	/** Place of this route in your routes queue's order */
	SortOrder?: number | null;
};

export type ElasticEmailV4InboundRouteActionType = string;

export type ElasticEmailV4InboundRouteFilterType = string;

/** Contact and company profile of the account. */
export type ElasticEmailV4ProfileDetails = {
	/** Tax identifier. Can be null when it has not been provided. */
	TaxCode?: string | null;
	/** First name. */
	FirstName?: string | null;
	/** Last name. */
	LastName?: string | null;
	/** Company name. */
	Company?: string | null;
	/** First line of address. */
	Address1?: string | null;
	/** Second line of address. */
	Address2?: string | null;
	/** City. */
	City?: string | null;
	/** State or province. */
	State?: string | null;
	/** Zip/postal code. */
	Zip?: string | null;
	/** Numeric ID of country. A file with the list of countries is available <a href="http://api.elasticemail.com/public/countries"><b>here</b></a> */
	CountryID?: number | null;
	/** Phone number. Can be null when it has not been provided. */
	Phone?: string | null;
	/** Proper email address. */
	Email?: string | null;
	/** URL for affiliating. */
	AffiliateLink?: string | null;
};

/** Dynamic collection of Contacts, managed by SQL-like rule. */
export type ElasticEmailV4Segment = {
	/** Segment name */
	Name?: string | null;
	/** SQL-like rule to determine which Contacts belong to this Segment. */
	Rule?: string | null;
};

/** Customer-visible sending configuration. */
export type ElasticEmailV4SendingDetails = {
	/** Why your clients are receiving your emails. */
	DeliveryReason?: string | null;
	/** Address of SMTP server. */
	Smtp?: string | null;
	/** Address of alternative SMTP server. */
	SmtpAlternative?: string | null;
	/** Amount of emails Account can send daily */
	DailySendLimit?: number | null;
	/** True, if you have enabled link tracking. Otherwise, false */
	LinkTracking?: boolean | null;
	/** Type of content encoding */
	ContentTransferEncoding?: string | null;
};

export type ElasticEmailV4SplitOptimizationType = string;

/** Optional A/X split campaign options */
export type ElasticEmailV4SplitOptions = {
	OptimizeFor?: ElasticEmailV4SplitOptimizationType | null;
	/** For how long should the results be measured until determining the winner template (content) */
	OptimizePeriodMinutes?: number | null;
};

/** Detailed information about SubAccount. */
export type ElasticEmailV4SubAccountInfo = {
	/** Public key for limited access to your Account such as contact/add so you can use it safely on public websites. */
	PublicAccountID?: string | null;
	/** Proper email address. */
	Email?: string | null;
	Settings?: ElasticEmailV4SubaccountSettingsInfo | null;
	/** Date of last activity on Account */
	LastActivity?: string | null;
	/** Amount of email credits */
	EmailCredits?: number | null;
	/** Amount of emails sent from this Account */
	TotalEmailsSent?: number | null;
	/** Numeric reputation */
	Reputation?: number | null;
	Status?: ElasticEmailV4AccountStatusEnum | null;
	/** How many contacts this SubAccount has stored */
	ContactsCount?: number | null;
};

/** Settings related to sending emails */
export type ElasticEmailV4SubaccountEmailSettings = {
	/** Amount of credits added to Account automatically */
	MonthlyRefillCredits?: number | null;
	/** True, if Account needs credits to send emails. Otherwise, false */
	RequiresEmailCredits?: boolean | null;
	/** Maximum size of email including attachments in MB's */
	EmailSizeLimit?: number | null;
	/** Amount of emails Account can send daily */
	DailySendLimit?: number | null;
	/** Maximum number of contacts the Account can have. 0 means that parent account's limit is used. */
	MaxContacts?: number | null;
	/** Can the SubAccount purchase Private IP for themselves */
	EnablePrivateIPPurchase?: boolean | null;
	/** Name of your custom IP Pool to be used in the sending process */
	PoolName?: string | null;
	ValidSenderDomainOnly?: boolean | null;
};

/** SubAccount settings */
export type ElasticEmailV4SubaccountSettingsInfo = {
	Email?: ElasticEmailV4SubaccountEmailSettings | null;
};

/** Template info */
export type ElasticEmailV4Template = {
	TemplateType?: ElasticEmailV4TemplateType | null;
	/** Template name */
	Name?: string | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** Default subject of email. */
	Subject?: string | null;
	/** Email content of this template */
	Body?: Array<ElasticEmailV4BodyPart> | null;
	TemplateScope?: ElasticEmailV4TemplateScope | null;
};

/** Visibility of a template */
export type ElasticEmailV4TemplateScope = string;

export type ElasticEmailV4TemplateType = string;

/** Sending and email-verification usage totals. */
export type ElasticEmailV4UsageDetails = {
	/** Numeric reputation */
	Reputation?: number | null;
	/** Amount of emails sent from this Account */
	TotalEmailsSent?: number | null;
	/** Amount of emails sent from this Account */
	MonthlyEmailsSent?: number | null;
	VerifiedEmails?: number | null;
	VerificationLimit?: number | null;
};

/** Utm marketing data to be attached to every link in this e-mail. */
export type ElasticEmailV4Utm = {
	/** utmsource value */
	Source?: string | null;
	/** utmmedium value */
	Medium?: string | null;
	/** utmcampaign value */
	Campaign?: string | null;
	/** utmcontent value */
	Content?: string | null;
};

/** Simple verification file result info */
export type ElasticEmailV4VerificationFileResult = {
	/** Identifier of this verification result */
	VerificationID?: string | null;
	/** Origin file name */
	Filename?: string | null;
	VerificationStatus?: ElasticEmailV4VerificationStatus | null;
	FileUploadResult?: ElasticEmailV4FileUploadResult | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** Origin file extension */
	Source?: string | null;
};

/** Detailed verification file result info */
export type ElasticEmailV4VerificationFileResultDetails = {
	/** Verification result's details */
	VerificationResult?: Array<ElasticEmailV4EmailValidationResult> | null;
	/** Identifier of this verification result */
	VerificationID?: string | null;
	/** Origin file name */
	Filename?: string | null;
	VerificationStatus?: ElasticEmailV4VerificationStatus | null;
	FileUploadResult?: ElasticEmailV4FileUploadResult | null;
	/** Date of creation in YYYY-MM-DDThh:ii:ss format */
	DateAdded?: string | null;
	/** Origin file extension */
	Source?: string | null;
};

export type ElasticEmailV4VerificationStatus = string;

/** A permission an API key holds. Every v5 operation names the one it requires in x-access-level, and a key without it is refused with forbidden, naming the level. View levels allow reading a part of the account, Modify levels allow changing it (and do not include reading it). SendHttp allows… */
export type ElasticEmailV5AccessLevel = string;

export type ElasticEmailV5Api5Actor = string;

export type ElasticEmailV5Api5AgentNote = {
	code?: ElasticEmailV5Api5BlockerCode | null;
	text?: string | null;
};

export type ElasticEmailV5Api5Blocker = {
	code?: ElasticEmailV5Api5BlockerCode | null;
	title?: string | null;
	detail?: string | null;
	actor?: ElasticEmailV5Api5Actor | null;
	subject?: string | null;
	documentation_url?: string | null;
};

/** Stable, machine-readable reason a call could not be completed, or a reason the caller's goal is not yet achievable. An advisory code appears only in a successful response's blockers. Branch on codes you know and treat an unknown one as its status says. A retryable code's problem carries poll,… */
export type ElasticEmailV5Api5BlockerCode = string;

export type ElasticEmailV5Api5DnsRecord = {
	type?: string | null;
	name?: string | null;
	value?: string | null;
};

export type ElasticEmailV5Api5Envelope = {
	state?: ElasticEmailV5Api5State | null;
	data?: ElasticEmailJsonValue | null;
	blockers?: Array<ElasticEmailV5Api5Blocker> | null;
	next_steps?: Array<ElasticEmailV5Api5NextStep> | null;
	agent_notes?: Array<ElasticEmailV5Api5AgentNote> | null;
	poll?: ElasticEmailV5Api5Poll | null;
	page?: ElasticEmailV5Api5Page | null;
	locale?: string | null;
	meta?: ElasticEmailV5Api5Meta | null;
};

export type ElasticEmailV5Api5Meta = {
	request_id?: string | null;
};

export type ElasticEmailV5Api5NextStep = {
	id?: string | null;
	actor?: ElasticEmailV5Api5Actor | null;
	title?: string | null;
	operation?: ElasticEmailV5Api5Operation | null;
	dns_record?: ElasticEmailV5Api5DnsRecord | null;
	request_body?: ElasticEmailV5Api5RequestBody | null;
	clears?: Array<string> | null;
	documentation_url?: string | null;
};

export type ElasticEmailV5Api5Operation = {
	operation_id?: string | null;
	method?: string | null;
	path?: string | null;
};

export type ElasticEmailV5Api5Page = {
	limit?: number | null;
	offset?: number | null;
	has_more?: boolean | null;
	total?: number | null;
};

export type ElasticEmailV5Api5Poll = {
	operation?: ElasticEmailV5Api5Operation | null;
	after_seconds?: number | null;
	max_attempts?: number | null;
	until_state?: ElasticEmailV5Api5State | null;
};

export type ElasticEmailV5Api5RequestBody = {
	content_type?: string | null;
	parts?: Array<ElasticEmailV5Api5RequestPart> | null;
};

export type ElasticEmailV5Api5RequestPart = {
	name?: string | null;
	content_type?: string | null;
	required?: boolean | null;
	repeatable?: boolean | null;
};

export type ElasticEmailV5Api5State = string;

/** An API key, without its token, which is returned only when the key is created. */
export type ElasticEmailV5ApiKeyDetails = {
	/** Name of the key, unique on the account, used in its path. */
	Name?: string | null;
	/** Access levels the key holds. An operation the key calls is refused with forbidden unless the key holds the access level the operation names in x-access-level. */
	AccessLevels?: Array<ElasticEmailV5AccessLevel> | null;
	/** When the key was created. */
	CreatedAt?: string | null;
	/** When the key was last used, when it has been. */
	LastUsedAt?: string | null;
	/** When the key stops working, when it was given an expiry. A key without one works until it is deleted. */
	ExpiresAt?: string | null;
	/** IP addresses and ranges (single address, CIDR or a-b range) the key can be used from. Empty when it can be used from any address. */
	AllowedIpRanges?: Array<string> | null;
};

export type ElasticEmailV5ApiKeyDetailsApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5ApiKeyDetails | null;
	};

export type ElasticEmailV5ApiKeyDetailsListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5ApiKeyDetails> | null;
	};

/** Delivery and engagement totals available for one named channel or campaign. */
export type ElasticEmailV5ChannelStatisticsSummary = {
	/** Name of the channel or campaign these totals describe. */
	ChannelName?: string | null;
	/** Total email recipients. */
	Recipients?: number | null;
	/** Total email recipients. */
	EmailTotal?: number | null;
	/** Recipients whose messages were delivered. */
	Delivered?: number | null;
	/** Recipients whose messages bounced. */
	Bounced?: number | null;
	/** Messages opened by their recipients. */
	Opened?: number | null;
	/** Messages with at least one tracked link click. */
	Clicked?: number | null;
	/** Recipients who unsubscribed. */
	Unsubscribed?: number | null;
	/** Messages reported as spam or abuse. */
	Complaints?: number | null;
};

export type ElasticEmailV5ChannelStatisticsSummaryApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5ChannelStatisticsSummary | null;
	};

export type ElasticEmailV5ChannelStatisticsSummaryListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5ChannelStatisticsSummary> | null;
	};

/** Bounce handling set-up. */
export type ElasticEmailV5DomainBounces = {
	/** Whether bounces are tracked with VERP addresses. */
	UsesVerp?: boolean | null;
	/** Custom domain bounces are returned to, if set. */
	CustomDomain?: string | null;
	/** Whether the custom bounce domain is the account default. */
	IsCustomDomainDefault?: boolean | null;
};

/** HTTPS certificate of the tracking domain. */
export type ElasticEmailV5DomainCertificate = {
	Status?: ElasticEmailV5DomainCertificateStatus | null;
	/** When the certificate expires, if one is installed. */
	ExpiresAt?: string | null;
	/** Why installing the certificate failed, when Status is Failed. */
	Error?: string | null;
};

/** State of the tracking domain's HTTPS certificate. */
export type ElasticEmailV5DomainCertificateStatus = string;

/** A sending domain configured for the account, with the state of the DNS records Elastic Email checks. */
export type ElasticEmailV5DomainDetails = {
	/** The domain name, e.g. example.com. */
	Name?: string | null;
	/** Whether the account's default sender uses this domain. */
	IsDefault?: boolean | null;
	/** True while SPF, DKIM or the tracking domain still fail verification; emails from the domain may be delivered poorly until fixed. */
	RequiresVerification?: boolean | null;
	/** Whether the domain passed verification at least once. */
	HasEverBeenVerified?: boolean | null;
	Dns?: ElasticEmailV5DomainDnsChecks | null;
	DkimRecord?: ElasticEmailV5DomainDkimRecord | null;
	Tracking?: ElasticEmailV5DomainTracking | null;
	Bounces?: ElasticEmailV5DomainBounces | null;
	/** Whether the domain's HTTPS tracking is scheduled for removal. */
	IsMarkedForDeletion?: boolean | null;
};

export type ElasticEmailV5DomainDetailsApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5DomainDetails | null;
	};

export type ElasticEmailV5DomainDetailsListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5DomainDetails> | null;
	};

/** DKIM record to publish for the domain. */
export type ElasticEmailV5DomainDkimRecord = {
	/** DKIM selector. */
	Selector?: string | null;
	/** Fully qualified host name to create the TXT record under, e.g. api._domainkey.example.com. */
	HostName?: string | null;
	/** Value of the TXT record. */
	RecordValue?: string | null;
};

export type ElasticEmailV5DomainDkimRecordApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5DomainDkimRecord | null;
	};

/** Result of the latest DNS record checks. */
export type ElasticEmailV5DomainDnsChecks = {
	/** Whether a valid SPF record including Elastic Email was found. */
	Spf?: boolean | null;
	/** Whether a valid DKIM record was found. */
	Dkim?: boolean | null;
	/** Whether the domain has a valid MX record. */
	Mx?: boolean | null;
	/** Whether a valid DMARC record was found. */
	Dmarc?: boolean | null;
};

/** Whether a domain may be used as a sending domain at all. */
export type ElasticEmailV5DomainRestriction = {
	/** The domain that was checked. */
	Name?: string | null;
	/** Whether the domain is a free provider or otherwise not allowed as a sending domain. */
	IsRestricted?: boolean | null;
};

export type ElasticEmailV5DomainRestrictionApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5DomainRestriction | null;
	};

/** Click and open tracking set-up. */
export type ElasticEmailV5DomainTracking = {
	Type?: ElasticEmailV5DomainTrackingType | null;
	RequestedType?: ElasticEmailV5DomainTrackingType | null;
	/** Whether the tracking (rewrite) domain resolves correctly. */
	IsDomainValid?: boolean | null;
	Status?: ElasticEmailV5DomainTrackingStatus | null;
	Certificate?: ElasticEmailV5DomainCertificate | null;
};

/** Result of the periodic tracking domain validation. */
export type ElasticEmailV5DomainTrackingStatus = string;

/** Protocol tracked links use. */
export type ElasticEmailV5DomainTrackingType = string;

/** Why a recipient was not delivered. */
export type ElasticEmailV5EmailFailureReason = string;

/** One email that was sent, with its content and what happened to it. */
export type ElasticEmailV5EmailMessage = {
	/** The email's message id. */
	MessageId?: string | null;
	/** The send it belongs to. */
	TransactionId?: string | null;
	/** The sender. */
	From?: string | null;
	/** The envelope (return-path) sender. */
	EnvelopeFrom?: string | null;
	/** The recipient. */
	To?: string | null;
	/** The subject line. */
	Subject?: string | null;
	/** The body as HTML. */
	Body?: string | null;
	Status?: ElasticEmailV5EmailMessageStatus | null;
	/** When the status last changed. */
	StatusChangedAt?: string | null;
	/** When the email was sent, once it has been. */
	SentAt?: string | null;
	/** When the email was first opened, if it has been. */
	OpenedAt?: string | null;
	/** When a link in the email was first clicked, if one has been. */
	ClickedAt?: string | null;
	/** Why the email was not delivered, when it was not. */
	Error?: string | null;
	/** The files the email carried. */
	Attachments?: Array<ElasticEmailV5EmailMessageAttachment> | null;
};

export type ElasticEmailV5EmailMessageApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5EmailMessage | null;
	};

/** A file an email carried. */
export type ElasticEmailV5EmailMessageAttachment = {
	/** The file's name. */
	FileName?: string | null;
	/** The file's content type, when known. */
	ContentType?: string | null;
	/** The file's size in bytes, when known. */
	Size?: number | null;
};

/** What has happened to one email. */
export type ElasticEmailV5EmailMessageStatus = string;

/** A recipient that was not delivered. */
export type ElasticEmailV5EmailRecipientFailure = {
	/** The recipient's address. */
	Address?: string | null;
	Reason?: ElasticEmailV5EmailFailureReason | null;
	/** The explanation Elastic Email recorded, when there is one. */
	Error?: string | null;
};

/** A send that was accepted. Whether it reached its recipients is known later: follow the status operation. */
export type ElasticEmailV5EmailSendResult = {
	/** Identifies the send; read what happened to it with the status operation. */
	TransactionId?: string | null;
	/** Identifies the email itself, when the send has exactly one recipient; absent otherwise. */
	MessageId?: string | null;
};

export type ElasticEmailV5EmailSendResultApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5EmailSendResult | null;
	};

/** How far a send has got. */
export type ElasticEmailV5EmailTransactionProgress = string;

/** The addresses of a send's recipients, by what has happened to them. */
export type ElasticEmailV5EmailTransactionRecipients = {
	/** Recipients still waiting to be sent or retried. */
	Pending?: Array<string> | null;
	/** Recipients that were delivered. */
	Delivered?: Array<string> | null;
	/** Recipients that opened the email. */
	Opened?: Array<string> | null;
	/** Recipients that clicked a link. */
	Clicked?: Array<string> | null;
	/** Recipients that unsubscribed. */
	Unsubscribed?: Array<string> | null;
	/** Recipients that reported the email as spam. */
	AbuseReports?: Array<string> | null;
};

/** What has happened to a send so far. */
export type ElasticEmailV5EmailTransactionStatus = {
	/** The send's transaction id. */
	TransactionId?: string | null;
	Progress?: ElasticEmailV5EmailTransactionProgress | null;
	/** How many recipients the send has. */
	RecipientCount?: number | null;
	/** How many emails are still waiting to be sent or retried. */
	PendingCount?: number | null;
	/** How many emails were delivered. */
	DeliveredCount?: number | null;
	/** How many emails were not delivered; Failed says which and why. */
	FailedCount?: number | null;
	/** How many delivered emails were opened. */
	OpenedCount?: number | null;
	/** How many delivered emails had a link clicked. */
	ClickedCount?: number | null;
	/** How many recipients unsubscribed. */
	UnsubscribedCount?: number | null;
	/** How many recipients reported the email as spam. */
	AbuseReportCount?: number | null;
	/** Every recipient that was not delivered, and why. Empty when there is none. */
	Failed?: Array<ElasticEmailV5EmailRecipientFailure> | null;
	Recipients?: ElasticEmailV5EmailTransactionRecipients | null;
	/** The message id of every email in the send, when includeMessageIds was asked for. */
	MessageIds?: Array<string> | null;
};

export type ElasticEmailV5EmailTransactionStatusApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5EmailTransactionStatus | null;
	};

/** One delivery or engagement event recorded for a recipient. */
export type ElasticEmailV5EventDetails = {
	/** Transaction identifier of the send that produced this event. */
	TransactionId?: string | null;
	/** Message identifier for the recipient that produced this event. */
	MessageId?: string | null;
	/** Sender email address, when retained in the delivery log. */
	From?: string | null;
	/** Recipient email address, when retained in the delivery log. */
	To?: string | null;
	/** Email subject, when retained in the delivery log. */
	Subject?: string | null;
	Type?: ElasticEmailV5EventType | null;
	/** UTC timestamp at which the event was recorded. */
	Date?: string | null;
	/** Name of the channel that sent the message, when one was recorded. */
	ChannelName?: string | null;
	MessageCategory?: ElasticEmailV5EventMessageCategory | null;
	/** UTC timestamp at which a temporarily failed delivery will be retried. */
	NextTryOn?: string | null;
	/** Error or bounce detail, when the event includes one. */
	Message?: string | null;
	/** Sending IP address, when the event records one. */
	IpAddress?: string | null;
	/** Name of the sending IP pool, when the event records one. */
	PoolName?: string | null;
};

export type ElasticEmailV5EventDetailsListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5EventDetails> | null;
	};

/** Reference to an event export that was accepted for asynchronous generation. */
export type ElasticEmailV5EventExport = {
	/** Identifier used to retrieve the export status. */
	Id?: string | null;
	/** Direct URL to download the export after its status becomes Ready. */
	DownloadUrl?: string | null;
};

export type ElasticEmailV5EventExportApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5EventExport | null;
	};

/** Current state of an asynchronous event export. */
export type ElasticEmailV5EventExportStatus = string;

export type ElasticEmailV5EventExportStatusApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5EventExportStatus | null;
	};

/** Retention boundary for a message's event history. */
export type ElasticEmailV5EventHorizon = {
	/** True when delivery reached a final outcome. False while delivery is pending or when the log partition is no longer retained. */
	HistoryComplete?: boolean | null;
	/** Why the history is not final yet or why earlier history cannot be returned. */
	Detail?: string | null;
};

/** Categories that explain a delivery event. */
export type ElasticEmailV5EventMessageCategory = string;

/** Public delivery and engagement event types. */
export type ElasticEmailV5EventType = string;

/** One recorded delivery or engagement event. */
export type ElasticEmailV5MessageEvent = {
	Type?: ElasticEmailV5EventType | null;
	/** UTC time at which the event was recorded. */
	Date?: string | null;
	/** UTC time at which a temporarily failed delivery will be retried. */
	NextTryOn?: string | null;
	/** Error or bounce detail when the event includes one. */
	Message?: string | null;
	/** Recipient address associated with the event. */
	To?: string | null;
	MessageCategory?: ElasticEmailV5EventMessageCategory | null;
	/** Sending IP address, when the event records one. */
	IpAddress?: string | null;
	/** Name of the sending pool, when the event records one. */
	PoolName?: string | null;
};

/** All events recorded for one message, together with whether the account's retained log partition contains its complete history. */
export type ElasticEmailV5MessageEventHistory = {
	/** The message identifier that was read. */
	MessageId?: string | null;
	/** The transaction that sent this message, when retained event records identify it. */
	TransactionId?: string | null;
	/** Every retained public event for this recipient, in chronological order. */
	Events?: Array<ElasticEmailV5MessageEvent> | null;
	EventHorizon?: ElasticEmailV5EventHorizon | null;
};

export type ElasticEmailV5MessageEventHistoryApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5MessageEventHistory | null;
	};

/** An API key just created, with its token. The token is in this response only and can never be read again. */
export type ElasticEmailV5NewApiKey = {
	/** The key's secret, sent in the X-Auth-Token header to authenticate. Returned only in this response and never again: store it now. If it is lost, delete the key and create a new one. */
	Token?: string | null;
	ApiKey?: ElasticEmailV5ApiKeyDetails | null;
};

export type ElasticEmailV5NewApiKeyApi5Envelope = ElasticEmailV5Api5Envelope & {
	data?: ElasticEmailV5NewApiKey | null;
};

/** An SMTP credential just created, with its password. The password is in this response only and can never be read again. */
export type ElasticEmailV5NewSmtpCredential = {
	/** The SMTP password, used with Name as the SMTP username. Returned only in this response and never again: store it now. If it is lost, delete the credential and create a new one. */
	Password?: string | null;
	SmtpCredential?: ElasticEmailV5SmtpCredentialDetails | null;
};

export type ElasticEmailV5NewSmtpCredentialApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5NewSmtpCredential | null;
	};

/** An SMTP credential, without its password, which is returned only when the credential is created. An SMTP credential can only send email over SMTP. */
export type ElasticEmailV5SmtpCredentialDetails = {
	/** The SMTP username, an email address, unique across Elastic Email. Used in the credential's path. */
	Name?: string | null;
	/** When the credential was created. */
	CreatedAt?: string | null;
	/** When the credential was last used, when it has been. */
	LastUsedAt?: string | null;
	/** When the credential stops working, when it was given an expiry. */
	ExpiresAt?: string | null;
	/** IP addresses and ranges (single address, CIDR or a-b range) the credential can be used from. Empty when it can be used from any address. */
	AllowedIpRanges?: Array<string> | null;
};

export type ElasticEmailV5SmtpCredentialDetailsApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5SmtpCredentialDetails | null;
	};

export type ElasticEmailV5SmtpCredentialDetailsListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5SmtpCredentialDetails> | null;
	};

/** Delivery and engagement totals for a period or a single sending channel. */
export type ElasticEmailV5StatisticsSummary = {
	/** Total recipients across email and SMS sends. */
	Recipients?: number | null;
	/** Total email recipients. */
	EmailTotal?: number | null;
	/** Total SMS recipients. */
	SmsTotal?: number | null;
	/** Recipients whose messages were delivered. */
	Delivered?: number | null;
	/** Recipients whose messages bounced, excluding messages not delivered or manually cancelled. */
	Bounced?: number | null;
	/** Recipients with messages still being processed. */
	InProgress?: number | null;
	/** Messages opened by their recipients. */
	Opened?: number | null;
	/** Messages with at least one tracked link click. */
	Clicked?: number | null;
	/** Recipients who unsubscribed. */
	Unsubscribed?: number | null;
	/** Messages reported as spam or abuse. */
	Complaints?: number | null;
	/** Inbound messages received by the account. */
	Inbound?: number | null;
	/** Messages manually cancelled before delivery. */
	ManualCancel?: number | null;
	/** Messages not delivered for reasons other than a bounce. */
	NotDelivered?: number | null;
};

export type ElasticEmailV5StatisticsSummaryApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5StatisticsSummary | null;
	};

/** A suppressed recipient and the reason it cannot receive email. */
export type ElasticEmailV5Suppression = {
	/** Suppressed email address. */
	Email?: string | null;
	Type?: ElasticEmailV5SuppressionType | null;
	/** Explanation recorded when the address was suppressed, when available. */
	FriendlyErrorMessage?: string | null;
	/** SMTP error code that caused a bounce, when available. */
	ErrorCode?: number | null;
	/** When the suppression was last changed. */
	DateUpdated?: string | null;
};

export type ElasticEmailV5SuppressionApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5Suppression | null;
	};

/** A file accepted for asynchronous suppression import. */
export type ElasticEmailV5SuppressionImport = {
	Type?: ElasticEmailV5SuppressionType | null;
	/** Name of the imported file. */
	FileName?: string | null;
};

export type ElasticEmailV5SuppressionImportApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5SuppressionImport | null;
	};

export type ElasticEmailV5SuppressionListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5Suppression> | null;
	};

/** Why an address must not receive email. */
export type ElasticEmailV5SuppressionType = string;

/** Recipients added to the suppression list. */
export type ElasticEmailV5SuppressionsAdded = {
	/** Suppressions created or updated by the request. */
	Items?: Array<ElasticEmailV5Suppression> | null;
};

export type ElasticEmailV5SuppressionsAddedApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5SuppressionsAdded | null;
	};

/** How a webhook's notifications are sent. Get: an HTTP GET with the event's fields in the query string. PostJson: an HTTP POST with the event's fields as a JSON object body. Prefer PostJson for a signed webhook, because proxies and frameworks that re-encode a URL can break the signature of a GET. */
export type ElasticEmailV5WebhookDelivery = string;

/** A webhook: the endpoint Elastic Email notifies, and the events it is notified of. */
export type ElasticEmailV5WebhookDetails = {
	/** Identifier of the webhook, a UUID, used in its path and sent with every signed notification as X-ElasticEmail-Webhook-Id. */
	Id?: string | null;
	/** Name the webhook is listed under, when it was given one. */
	Name?: string | null;
	/** Endpoint the notifications are sent to. */
	Url?: string | null;
	/** Whether notifications are sent. A disabled webhook keeps its settings and sends nothing. */
	IsEnabled?: boolean | null;
	Events?: ElasticEmailV5WebhookEvents | null;
	/** Whether only the first occurrence of each event is sent for an email, rather than every occurrence. */
	NotifyOncePerEmail?: boolean | null;
	/** Whether every request carries an HMAC-SHA256 signature made with the webhook's signing secret. Chosen when the webhook is added and cannot be changed. */
	SigningEnabled?: boolean | null;
	DeliveryMethod?: ElasticEmailV5WebhookDelivery | null;
	/** Secret the signatures are made with. Present only in the response that adds a signed webhook and in the one that rotates its secret, and never returned again: store it when it is returned. */
	SigningSecret?: string | null;
	/** When the webhook was added, when known. */
	CreatedAt?: string | null;
	/** When the webhook was last changed, when it has been. */
	UpdatedAt?: string | null;
};

export type ElasticEmailV5WebhookDetailsApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: ElasticEmailV5WebhookDetails | null;
	};

export type ElasticEmailV5WebhookDetailsListApi5Envelope =
	ElasticEmailV5Api5Envelope & {
		data?: Array<ElasticEmailV5WebhookDetails> | null;
	};

/** The events a webhook is notified of. */
export type ElasticEmailV5WebhookEvents = {
	/** An email was delivered. */
	Sent?: boolean | null;
	/** A recipient opened an email. */
	Opened?: boolean | null;
	/** A recipient clicked a link in an email. */
	Clicked?: boolean | null;
	/** A recipient unsubscribed. */
	Unsubscribed?: boolean | null;
	/** A recipient reported an email as spam. */
	AbuseReport?: boolean | null;
	/** An email could not be delivered. */
	Error?: boolean | null;
};

export type ElasticEmailOperationInputs = {
	'account.get': Record<string, never>;
	'accounts.list': {
		/** Maximum number of accounts to return. Use 0 to return all accounts. Must not be negative. */
		limit?: number;
		/** Number of accounts to skip. Must not be negative. */
		offset?: number;
	};
	'apiKeys.create': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Name to create the key under, unique among the account's keys, at most 100 characters and without /, \, tab or line feed. */
		Name: string;
		/** Access levels to grant. Each must be on the account's plan and held by the key making this call. SendSmtp cannot be granted to an API key: create an SMTP credential for that. */
		AccessLevels?: Array<ElasticEmailV5AccessLevelInput>;
		Preset?: ElasticEmailV5ApiKeyPresetInput;
		/** When the key stops working, in UTC; it must be in the future. Left out, the key works until it is deleted. */
		ExpiresAt?: string | null;
		/** IP addresses and ranges (single address, CIDR or a-b range) the key can be used from. Left out or empty, the key can be used from any address. */
		AllowedIpRanges?: Array<string>;
	};
	'apiKeys.delete': {
		/** Name of the API key. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'apiKeys.get': {
		/** Name of the API key. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'apiKeys.list': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'apiKeys.update': {
		/** Name of the API key. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** New name, unique among the account's keys. Left out or null keeps the current one. */
		Name?: string;
		/** Access levels the key holds from now on, replacing the current ones. Left out or null keeps the current ones. Give either AccessLevels or Preset, not both. */
		AccessLevels?: Array<ElasticEmailV5AccessLevelInput>;
		Preset?: ElasticEmailV5ApiKeyPresetInput;
		/** New expiry, in UTC, in the future. Left out or null keeps the current one; use RemoveExpiry to remove it. */
		ExpiresAt?: string | null;
		/** True to remove the expiry, so the key works until it is deleted. Cannot be combined with ExpiresAt. */
		RemoveExpiry?: boolean;
		/** IP addresses and ranges the key can be used from from now on, replacing the current ones. An empty list lets the key be used from any address; left out or null keeps the current ones. */
		AllowedIpRanges?: Array<string>;
	};
	'automations.trigger': {
		/** string */
		name: string;
		/** string */
		contactEmail: string;
	};
	'bounces.addMany': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Email addresses to suppress. A request may contain at most 1,000. */
		Emails: Array<string>;
	};
	'bounces.import': {
		/** The file's name, as attachment; filename="name.ext" (or filename*= for a non-ASCII name). */
		contentDisposition?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as… */
		file: FileInput;
	};
	'bounces.list': {
		/** Optional text in the recipient address. */
		search?: string;
		/** How many suppressions to return. */
		limit?: number;
		/** How many suppressions to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'campaigns.create': {
		/** Campaign's email content. Provide multiple items to send an A/X Split Campaign */
		Content?: Array<ElasticEmailV4CampaignTemplateInput>;
		/** Campaign name */
		Name: string;
		Status?: ElasticEmailV4CampaignStatusInput;
		Recipients: ElasticEmailV4CampaignRecipientInput;
		ExcludedRecipients?: ElasticEmailV4CampaignRecipientInput;
		Options?: ElasticEmailV4CampaignOptionsInput;
	};
	'campaigns.delete': {
		/** Name of Campaign to delete */
		name: string;
	};
	'campaigns.get': {
		/** Name of Campaign to get */
		name: string;
	};
	'campaigns.list': {
		/** Text fragment used for searching in Campaign name (using the 'contains' rule) */
		search?: string;
		/** How many items should be returned ahead. */
		offset?: number;
		/** Maximum number of returned items. */
		limit?: number;
	};
	'campaigns.pause': {
		/** Name of Campaign to pause */
		name: string;
	};
	'campaigns.update': {
		/** Name of Campaign to update */
		name: string;
		/** Campaign's email content. Provide multiple items to send an A/X Split Campaign */
		Content?: Array<ElasticEmailV4CampaignTemplateInput>;
		/** Campaign name */
		Name: string;
		Status?: ElasticEmailV4CampaignStatusInput;
		Recipients: ElasticEmailV4CampaignRecipientInput;
		ExcludedRecipients?: ElasticEmailV4CampaignRecipientInput;
		Options?: ElasticEmailV4CampaignOptionsInput;
	};
	'complaints.addMany': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Email addresses to suppress. A request may contain at most 1,000. */
		Emails: Array<string>;
	};
	'complaints.import': {
		/** The file's name, as attachment; filename="name.ext" (or filename*= for a non-ASCII name). */
		contentDisposition?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as… */
		file: FileInput;
	};
	'complaints.list': {
		/** Optional text in the recipient address. */
		search?: string;
		/** How many suppressions to return. */
		limit?: number;
		/** How many suppressions to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'contacts.create': {
		/** Names of lists to which the uploaded contacts should be added to */
		listnames?: Array<string>;
		body: Array<ElasticEmailV4ContactPayloadInput>;
	};
	'contacts.delete': {
		/** Proper email address. */
		email: string;
	};
	'contacts.deleteMany': {
		/** SQL-like rule. Sending 'All' as a value loads all resources of the given type. Help for building a segment rule can be found here: https://help.elasticemail.com/en/articles/5162182-segment-rules */
		Rule?: string;
		/** Comma delimited list of contact emails */
		Emails?: Array<string>;
	};
	'contacts.export': {
		/** Format of the exported file */
		fileFormat?: ElasticEmailV4ExportFileFormatsInput;
		/** Query used for filtering. */
		rule?: string;
		/** Comma delimited list of contact emails */
		emails?: Array<string>;
		/** FileResponse compression format. None or Zip. */
		compressionFormat?: ElasticEmailV4CompressionFormatInput;
		/** Name of your file including extension. */
		fileName?: string;
	};
	'contacts.get': {
		/** Proper email address. */
		email: string;
	};
	'contacts.getExportStatus': {
		/** ID of the exported file */
		id: string;
	};
	'contacts.import': {
		/** Name of an existing list to add these contacts to */
		listName?: string;
		/** In what encoding the file is uploaded */
		encodingName?: string;
		/** Optional http or https URL of a CSV file to import. It must lead to a public internet address, not a private, loopback or other internal one. */
		fileUrl?: string;
		file?: FileInput;
	};
	'contacts.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'contacts.update': {
		/** Proper email address. */
		email: string;
		/** First name. */
		FirstName?: string;
		/** Last name. */
		LastName?: string;
		/** A key-value collection of custom contact fields which can be used in the system. */
		CustomFields?: { [key: string]: string };
	};
	'domains.checkRestriction': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.create': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** The domain name to send from, e.g. example.com. Without a protocol, port or path. */
		Name: string;
		/** Whether to make this domain the account's default sender. Applied once its SPF record verifies, not before. */
		SetAsDefault?: boolean;
	};
	'domains.delete': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.generateDkimKeys': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** DKIM selector the record is published under. Defaults to "api". */
		selector?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.get': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.list': {
		/** How many domains to return. */
		limit?: number;
		/** How many domains to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.setDefaultSender': {
		/** Address to send from by default, e.g. mail@example.com */
		email: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'domains.update': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Whether bounces for this domain are returned to a VERP address rather than the sender. */
		UsesVerp?: boolean;
		/** Domain that bounces are addressed to, e.g. bounces.example.com. Null leaves it unset. */
		CustomBouncesDomain?: string;
		/** Whether the custom bounces domain is used by default. */
		IsCustomBouncesDomainDefault?: boolean;
		CertificateStatus?: ElasticEmailV5DomainCertificateStatusInput;
	};
	'domains.verify': {
		/** Domain name, e.g. example.com */
		domain: string;
		/** Tracking set-up to verify against */
		trackingType?: ElasticEmailV5DomainTrackingTypeInput;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'emails.getStatus': {
		/** The TransactionId the send returned. */
		transactionId: string;
		/** Whether to list the addresses behind each count. */
		includeRecipients?: boolean;
		/** Whether to list the message id of every email in the send. */
		includeMessageIds?: boolean;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'emails.sendBulk': {
		/** Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept… */
		idempotencyKey?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** The recipients. Each gets an email of their own and does not see the others. */
		Recipients: Array<ElasticEmailV5BulkEmailRecipientInput>;
		Content: ElasticEmailV5EmailContentInput;
		Options?: ElasticEmailV5EmailOptionsInput;
	};
	'emails.sendBulkWithAttachments': {
		/** Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept… */
		idempotencyKey?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		message: ElasticEmailV5BulkEmailInput;
		/** The files to attach, one part per file, each with a file name. */
		attachments: Array<FileInput>;
	};
	'emails.sendFromCsv': {
		/** Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept… */
		idempotencyKey?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		message: ElasticEmailV5MergeFileEmailInput;
		/** The CSV of recipients, then any files to attach, one part per file, each with a file name. */
		files: Array<FileInput>;
	};
	'emails.sendTransactional': {
		/** Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept… */
		idempotencyKey?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		Recipients: ElasticEmailV5TransactionalEmailRecipientsInput;
		Content: ElasticEmailV5EmailContentInput;
		Options?: ElasticEmailV5EmailOptionsInput;
	};
	'emails.sendTransactionalWithAttachments': {
		/** Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept… */
		idempotencyKey?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		message: ElasticEmailV5TransactionalEmailInput;
		/** The files to attach, one part per file, each with a file name. */
		attachments: Array<FileInput>;
	};
	'emails.view': {
		/** The email's message id, as a single-recipient send or the status operation returns it. */
		messageId: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.export': {
		/** Event types to include. Omit to include every public event type. */
		eventTypes?: Array<ElasticEmailV5EventTypeInput>;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. */
		from?: string | null;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. */
		to?: string | null;
		/** Format of the generated export file. */
		fileFormat?: ElasticEmailV5EventExportFileFormatInput;
		/** Compression applied to the generated export file. */
		compressionFormat?: ElasticEmailV5EventExportCompressionFormatInput;
		/** Optional name for the generated export file. */
		fileName?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.exportChannel': {
		/** Name of the channel whose events are exported. */
		name: string;
		/** Event types to include. Omit to include every public event type. */
		eventTypes?: Array<ElasticEmailV5EventTypeInput>;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. */
		from?: string | null;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. */
		to?: string | null;
		/** Format of the generated export file. */
		fileFormat?: ElasticEmailV5EventExportFileFormatInput;
		/** Compression applied to the generated export file. */
		compressionFormat?: ElasticEmailV5EventExportCompressionFormatInput;
		/** Optional name for the generated export file. */
		fileName?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.getChannelExportStatus': {
		/** Export identifier returned when the export was started. */
		id: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.getExportStatus': {
		/** Export identifier returned when the export was started. */
		id: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.list': {
		/** Event types to include. Omit to include every public event type. */
		eventTypes?: Array<ElasticEmailV5EventTypeInput>;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. */
		from?: string | null;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. */
		to?: string | null;
		/** Ordering for event timestamps. */
		orderBy?: ElasticEmailV5EventOrderByInput;
		/** How many events to return. */
		limit?: number;
		/** How many matching events to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.listByChannel': {
		/** Name of the channel whose events are returned. */
		name: string;
		/** Event types to include. Omit to include every public event type. */
		eventTypes?: Array<ElasticEmailV5EventTypeInput>;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. */
		from?: string | null;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. */
		to?: string | null;
		/** Ordering for event timestamps. */
		orderBy?: ElasticEmailV5EventOrderByInput;
		/** How many events to return. */
		limit?: number;
		/** How many matching events to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.listByMessage': {
		/** Message identifier returned when the email was sent. */
		msgid: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'events.listByTransaction': {
		/** Transaction identifier returned when the email was sent. */
		transactionId: string;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. */
		from?: string | null;
		/** Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. */
		to?: string | null;
		/** Ordering for event timestamps. */
		orderBy?: ElasticEmailV5EventOrderByInput;
		/** How many events to return. */
		limit?: number;
		/** How many matching events to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'files.create': {
		/** After how many days should the file be deleted. */
		expiresAfterDays?: number | null;
		/** Content of the file sent as binary data */
		BinaryContent: string;
		/** Filename */
		Name?: string;
		/** Type of file's content (e.g. image/jpeg) */
		ContentType?: string;
	};
	'files.delete': {
		/** Name of your file including extension. */
		name: string;
	};
	'files.download': {
		/** Name of your file including extension. */
		name: string;
	};
	'files.get': {
		/** Name of your file including extension. */
		name: string;
	};
	'files.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'inboundRoutes.create': {
		/** Filter of the inbound data */
		Filter: string;
		/** Name of this route */
		Name: string;
		FilterType: ElasticEmailV4InboundRouteFilterTypeInput;
		ActionType: ElasticEmailV4InboundRouteActionTypeInput;
		/** Email to forward the inbound to */
		EmailAddress?: string;
		/** Address to notify about the inbound */
		HttpAddress?: string;
	};
	'inboundRoutes.delete': {
		/** string */
		id: string;
	};
	'inboundRoutes.get': {
		/** ID number of your attachment */
		id: string;
	};
	'inboundRoutes.list': Record<string, never>;
	'inboundRoutes.reorder': {
		body: Array<ElasticEmailV4SortOrderItemInput>;
	};
	'inboundRoutes.update': {
		/** string */
		id: string;
		/** Filter of the inbound data */
		Filter: string;
		/** Name of this route */
		Name: string;
		FilterType: ElasticEmailV4InboundRouteFilterTypeInput;
		ActionType: ElasticEmailV4InboundRouteActionTypeInput;
		/** Email to forward the inbound to */
		EmailAddress?: string;
		/** Address to notify about the inbound */
		HttpAddress?: string;
	};
	'listContacts.addMany': {
		/** Name of your list. */
		name: string;
		/** SQL-like rule. Sending 'All' as a value loads all resources of the given type. Help for building a segment rule can be found here: https://help.elasticemail.com/en/articles/5162182-segment-rules */
		Rule?: string;
		/** Comma delimited list of contact emails */
		Emails?: Array<string>;
	};
	'listContacts.list': {
		/** Name of your list. */
		listname: string;
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'listContacts.removeMany': {
		/** Name of your list. */
		name: string;
		/** SQL-like rule. Sending 'All' as a value loads all resources of the given type. Help for building a segment rule can be found here: https://help.elasticemail.com/en/articles/5162182-segment-rules */
		Rule?: string;
		/** Comma delimited list of contact emails */
		Emails?: Array<string>;
	};
	'lists.create': {
		/** Name of your list. */
		ListName: string;
		/** True: Allow unsubscribing from this list. Otherwise, false */
		AllowUnsubscribe?: boolean;
		/** Comma delimited list of existing contact emails that should be added to this list. Leave empty for all contacts */
		Emails?: Array<string>;
	};
	'lists.delete': {
		/** Name of your list. */
		name: string;
	};
	'lists.get': {
		/** Name of your list. */
		name: string;
	};
	'lists.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'lists.update': {
		/** Name of your list. */
		name: string;
		/** Name of your list if you want to change it. */
		NewListName?: string;
		/** True: Allow unsubscribing from this list. Otherwise, false */
		AllowUnsubscribe?: boolean;
	};
	'segments.create': {
		/** Segment name */
		Name: string;
		/** SQL-like rule to determine which Contacts belong to this Segment. Help for building a segment rule can be found here: https://help.elasticemail.com/en/articles/5162182-segment-rules */
		Rule: string;
	};
	'segments.delete': {
		/** Name of your segment. */
		name: string;
	};
	'segments.get': {
		/** Name of the segment you want to load. Will load all contacts if the 'All Contacts' name has been provided */
		name: string;
	};
	'segments.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'segments.update': {
		/** Name of your segment. */
		name: string;
		/** Segment name */
		Name: string;
		/** SQL-like rule to determine which Contacts belong to this Segment. Help for building a segment rule can be found here: https://help.elasticemail.com/en/articles/5162182-segment-rules */
		Rule: string;
	};
	'smtpCredentials.create': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** The SMTP username: a valid email address, at most 100 characters, that no credential anywhere on Elastic Email uses yet. */
		Name: string;
		/** When the credential stops working, in UTC; it must be in the future. Left out, it works until it is deleted. */
		ExpiresAt?: string | null;
		/** IP addresses and ranges (single address, CIDR or a-b range) the credential can be used from. Left out or empty, it can be used from any address. */
		AllowedIpRanges?: Array<string>;
	};
	'smtpCredentials.delete': {
		/** The SMTP username of the credential. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'smtpCredentials.get': {
		/** The SMTP username of the credential. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'smtpCredentials.list': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'smtpCredentials.update': {
		/** The SMTP username of the credential. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** New SMTP username, a valid email address no credential anywhere on Elastic Email uses yet. SMTP clients must be reconfigured with it. Left out or null keeps the current one. */
		Name?: string;
		/** New expiry, in UTC, in the future. Left out or null keeps the current one; use RemoveExpiry to remove it. */
		ExpiresAt?: string | null;
		/** True to remove the expiry, so the credential works until it is deleted. Cannot be combined with ExpiresAt. */
		RemoveExpiry?: boolean;
		/** IP addresses and ranges the credential can be used from from now on, replacing the current ones. An empty list lets it be used from any address; left out or null keeps the current ones. */
		AllowedIpRanges?: Array<string>;
	};
	'statistics.getAccount': {
		/** UTC date and time. Its UTC calendar day is included as the first day in the range. */
		from: string;
		/** Optional UTC date and time. Its UTC calendar day is included as the last day in the range; it must be later than from. */
		to?: string | null;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'statistics.getCampaign': {
		/** Name of the campaign to retrieve. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'statistics.getChannel': {
		/** Name of the channel to retrieve. */
		name: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'statistics.listCampaigns': {
		/** How many campaign statistics to return. */
		limit?: number;
		/** How many campaign statistics to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'statistics.listChannels': {
		/** How many channel statistics to return. */
		limit?: number;
		/** How many channel statistics to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'subAccounts.create': {
		/** Proper email address. */
		Email: string;
		/** Current password. */
		Password: string;
		/** True, if you want to send activation email to this Account to confirm the creation of a new SubAccount. Otherwise, false (SubAccount will immediately be Active). */
		SendActivation?: boolean;
		Settings?: ElasticEmailV4SubaccountSettingsInfoPayloadInput;
	};
	'subAccounts.delete': {
		/** Email address of Sub-Account */
		email: string;
	};
	'subAccounts.get': {
		/** Email address of Sub-Account */
		email: string;
	};
	'subAccounts.getApiKey': {
		/** Email address of Sub-Account */
		email: string;
	};
	'subAccounts.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'subAccounts.updateCredits': {
		/** Email address of Sub-Account */
		email: string;
		/** Positive or negative value; this will be added or subtracted from Subaccount's current email Credits pool. */
		Credits: number;
		/** Note to append to this credits change, for history. */
		Notes?: string;
	};
	'subAccounts.updateEmailSettings': {
		/** string */
		email: string;
		/** Amount of credits added to Account automatically */
		MonthlyRefillCredits?: number;
		/** True, if Account needs credits to send emails. Otherwise, false */
		RequiresEmailCredits?: boolean;
		/** Maximum size of email including attachments in MB's */
		EmailSizeLimit?: number;
		/** Amount of emails Account can send daily */
		DailySendLimit?: number;
		/** Maximum number of contacts the Account can have. 0 means that parent account's limit is used. */
		MaxContacts?: number;
		/** Can the SubAccount purchase Private IP for themselves */
		EnablePrivateIPPurchase?: boolean;
		/** Name of your custom IP Pool to be used in the sending process */
		PoolName?: string;
		ValidSenderDomainOnly?: boolean | null;
	};
	'suppressions.addMany': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Email addresses to suppress. A request may contain at most 1,000. */
		Emails: Array<string>;
		Type: ElasticEmailV5SuppressionTypeInput;
	};
	'suppressions.delete': {
		/** Suppressed email address to remove. */
		email: string;
		/** Set to true only after a person has approved removal after inspecting the suppression. This confirmation is not independently verifiable by the API. */
		humanApproved?: boolean;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'suppressions.get': {
		/** Suppressed email address. */
		email: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'suppressions.list': {
		/** How many suppressions to return. */
		limit?: number;
		/** How many suppressions to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'templates.create': {
		/** Template name */
		Name: string;
		/** Default subject of email. */
		Subject?: string;
		/** Email content of this template */
		Body?: Array<ElasticEmailV4BodyPartInput>;
		TemplateScope?: ElasticEmailV4TemplateScopeInput;
	};
	'templates.delete': {
		/** Name of template. */
		name: string;
	};
	'templates.get': {
		/** Name of template. */
		name: string;
	};
	'templates.list': {
		/** Return templates with specified scope only */
		scopeType: Array<ElasticEmailV4TemplateScopeInput>;
		/** Return templates with specified type only */
		templateTypes?: Array<ElasticEmailV4TemplateTypeInput>;
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'templates.update': {
		/** Name of template. */
		name: string;
		/** Template name */
		Name: string;
		/** Default subject of email. */
		Subject?: string;
		/** Email content of this template */
		Body?: Array<ElasticEmailV4BodyPartInput>;
		TemplateScope?: ElasticEmailV4TemplateScopeInput;
	};
	'unsubscribes.addMany': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Email addresses to suppress. A request may contain at most 1,000. */
		Emails: Array<string>;
	};
	'unsubscribes.import': {
		/** The file's name, as attachment; filename="name.ext" (or filename*= for a non-ASCII name). */
		contentDisposition?: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as… */
		file: FileInput;
	};
	'unsubscribes.list': {
		/** Optional text in the recipient address. */
		search?: string;
		/** How many suppressions to return. */
		limit?: number;
		/** How many suppressions to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'verificationFiles.delete': {
		/** ID of the exported file */
		id: string;
	};
	'verificationFiles.downloadResult': {
		/** Verification ID to download */
		id: string;
	};
	'verificationFiles.getResult': {
		/** ID of the Verification to display status of */
		id: string;
		/** Maximum number of returned email verification results */
		limit?: number;
		/** How many result items should be returned ahead */
		offset?: number;
	};
	'verificationFiles.listResults': Record<string, never>;
	'verificationFiles.start': {
		/** File ID to start verification */
		id: string;
	};
	'verificationFiles.upload': {
		file?: FileInput;
	};
	'verifications.delete': {
		/** Email address to verification */
		email: string;
	};
	'verifications.get': {
		/** Email address to view verification result of */
		email: string;
	};
	'verifications.list': {
		/** Maximum number of returned items. */
		limit?: number;
		/** How many items should be returned ahead. */
		offset?: number;
	};
	'verifications.verify': {
		/** Email address to verify */
		email: string;
	};
	'webhooks.create': {
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** Name to list the webhook under, at most 150 characters. */
		Name: string;
		/** Absolute http or https URL of the endpoint to notify, at most 200 characters, as final (redirects are not followed for PostJson or signed webhooks). It must lead to a public internet address, not a private, loopback or other internal one. It must answer a test notification with a 2xx status… */
		Url: string;
		Events?: ElasticEmailV5WebhookEventsToAddInput;
		/** Whether to send only the first occurrence of each event for an email, rather than every occurrence. Defaults to false. */
		NotifyOncePerEmail?: boolean | null;
		/** Whether to sign every request with HMAC-SHA256, so the endpoint can check that it came from Elastic Email; Add Webhook describes how to verify it. The secret is returned once, in this operation's response. Defaults to false. Cannot be changed after the webhook is added. */
		SigningEnabled?: boolean | null;
		DeliveryMethod?: ElasticEmailV5WebhookDeliveryInput;
	};
	'webhooks.delete': {
		/** Identifier of the webhook (a UUID), as returned when it was added. */
		webhookId: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'webhooks.get': {
		/** Identifier of the webhook (a UUID), as returned when it was added. */
		webhookId: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'webhooks.list': {
		/** How many webhooks to return. */
		limit?: number;
		/** How many webhooks to skip. */
		offset?: number;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'webhooks.rotateSecret': {
		/** Identifier of the webhook (a UUID), as returned when it was added. */
		webhookId: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
	};
	'webhooks.update': {
		/** Identifier of the webhook (a UUID), as returned when it was added. */
		webhookId: string;
		/** Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account. */
		impersonateAs?: string;
		/** New name, at most 150 characters. Left out or null keeps the current one; a blank name is refused. */
		Name?: string;
		/** New absolute http or https URL, at most 200 characters, that leads to a public internet address, not a private, loopback or other internal one. A URL other than the current one must answer a test notification, sent and signed the way the webhook sends, with a 2xx status before it is saved; the… */
		Url?: string;
		/** True to send notifications, false to stop sending them. Left out or null keeps the current state. */
		IsEnabled?: boolean | null;
		Events?: ElasticEmailV5WebhookEventChangesInput;
		/** True to send only the first occurrence of each event for an email, false to send every occurrence. Left out or null keeps the current setting. */
		NotifyOncePerEmail?: boolean | null;
	};
};

export type ElasticEmailOperationOutputs = {
	'account.get': ElasticEmailV4Account;
	'accounts.list': Array<ElasticEmailV4AccountSummary>;
	'apiKeys.create': ElasticEmailV5NewApiKeyApi5Envelope;
	'apiKeys.delete': ElasticEmailV5Api5Envelope;
	'apiKeys.get': ElasticEmailV5ApiKeyDetailsApi5Envelope;
	'apiKeys.list': ElasticEmailV5ApiKeyDetailsListApi5Envelope;
	'apiKeys.update': ElasticEmailV5ApiKeyDetailsApi5Envelope;
	'automations.trigger': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'bounces.addMany': ElasticEmailV5SuppressionsAddedApi5Envelope;
	'bounces.import': ElasticEmailV5SuppressionImportApi5Envelope;
	'bounces.list': ElasticEmailV5SuppressionListApi5Envelope;
	'campaigns.create': ElasticEmailV4Campaign;
	'campaigns.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.get': ElasticEmailV4Campaign;
	'campaigns.list': Array<ElasticEmailV4Campaign>;
	'campaigns.pause': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.update': ElasticEmailV4Campaign;
	'complaints.addMany': ElasticEmailV5SuppressionsAddedApi5Envelope;
	'complaints.import': ElasticEmailV5SuppressionImportApi5Envelope;
	'complaints.list': ElasticEmailV5SuppressionListApi5Envelope;
	'contacts.create': Array<ElasticEmailV4Contact>;
	'contacts.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteMany': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.export': ElasticEmailV4ExportLink;
	'contacts.get': ElasticEmailV4Contact;
	'contacts.getExportStatus': ElasticEmailV4ExportStatus;
	'contacts.import': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.list': Array<ElasticEmailV4Contact>;
	'contacts.update': ElasticEmailV4Contact;
	'domains.checkRestriction': ElasticEmailV5DomainRestrictionApi5Envelope;
	'domains.create': ElasticEmailV5DomainDetailsApi5Envelope;
	'domains.delete': ElasticEmailV5DomainDetailsApi5Envelope;
	'domains.generateDkimKeys': ElasticEmailV5DomainDkimRecordApi5Envelope;
	'domains.get': ElasticEmailV5DomainDetailsApi5Envelope;
	'domains.list': ElasticEmailV5DomainDetailsListApi5Envelope;
	'domains.setDefaultSender': ElasticEmailV5DomainDetailsApi5Envelope;
	'domains.update': ElasticEmailV5DomainDetailsApi5Envelope;
	'domains.verify': ElasticEmailV5DomainDetailsApi5Envelope;
	'emails.getStatus': ElasticEmailV5EmailTransactionStatusApi5Envelope;
	'emails.sendBulk': ElasticEmailV5EmailSendResultApi5Envelope;
	'emails.sendBulkWithAttachments': ElasticEmailV5EmailSendResultApi5Envelope;
	'emails.sendFromCsv': ElasticEmailV5EmailSendResultApi5Envelope;
	'emails.sendTransactional': ElasticEmailV5EmailSendResultApi5Envelope;
	'emails.sendTransactionalWithAttachments': ElasticEmailV5EmailSendResultApi5Envelope;
	'emails.view': ElasticEmailV5EmailMessageApi5Envelope;
	'events.export': ElasticEmailV5EventExportApi5Envelope;
	'events.exportChannel': ElasticEmailV5EventExportApi5Envelope;
	'events.getChannelExportStatus': ElasticEmailV5EventExportStatusApi5Envelope;
	'events.getExportStatus': ElasticEmailV5EventExportStatusApi5Envelope;
	'events.list': ElasticEmailV5EventDetailsListApi5Envelope;
	'events.listByChannel': ElasticEmailV5EventDetailsListApi5Envelope;
	'events.listByMessage': ElasticEmailV5MessageEventHistoryApi5Envelope;
	'events.listByTransaction': ElasticEmailV5EventDetailsListApi5Envelope;
	'files.create': ElasticEmailV4FileInfo;
	'files.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'files.download': FileOutput;
	'files.get': ElasticEmailV4FileInfo;
	'files.list': Array<ElasticEmailV4FileInfo>;
	'inboundRoutes.create': ElasticEmailV4InboundRoute;
	'inboundRoutes.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'inboundRoutes.get': ElasticEmailV4InboundRoute;
	'inboundRoutes.list': Array<ElasticEmailV4InboundRoute>;
	'inboundRoutes.reorder': Array<ElasticEmailV4InboundRoute>;
	'inboundRoutes.update': ElasticEmailV4InboundRoute;
	'listContacts.addMany': ElasticEmailV4ContactsList;
	'listContacts.list': Array<ElasticEmailV4Contact>;
	'listContacts.removeMany': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'lists.create': ElasticEmailV4ContactsList;
	'lists.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'lists.get': ElasticEmailV4ContactsList;
	'lists.list': Array<ElasticEmailV4ContactsList>;
	'lists.update': ElasticEmailV4ContactsList;
	'segments.create': ElasticEmailV4Segment;
	'segments.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': ElasticEmailV4Segment;
	'segments.list': Array<ElasticEmailV4Segment>;
	'segments.update': ElasticEmailV4Segment;
	'smtpCredentials.create': ElasticEmailV5NewSmtpCredentialApi5Envelope;
	'smtpCredentials.delete': ElasticEmailV5Api5Envelope;
	'smtpCredentials.get': ElasticEmailV5SmtpCredentialDetailsApi5Envelope;
	'smtpCredentials.list': ElasticEmailV5SmtpCredentialDetailsListApi5Envelope;
	'smtpCredentials.update': ElasticEmailV5SmtpCredentialDetailsApi5Envelope;
	'statistics.getAccount': ElasticEmailV5StatisticsSummaryApi5Envelope;
	'statistics.getCampaign': ElasticEmailV5ChannelStatisticsSummaryApi5Envelope;
	'statistics.getChannel': ElasticEmailV5ChannelStatisticsSummaryApi5Envelope;
	'statistics.listCampaigns': ElasticEmailV5ChannelStatisticsSummaryListApi5Envelope;
	'statistics.listChannels': ElasticEmailV5ChannelStatisticsSummaryListApi5Envelope;
	'subAccounts.create': ElasticEmailV4SubAccountInfo;
	'subAccounts.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'subAccounts.get': ElasticEmailV4SubAccountInfo;
	'subAccounts.getApiKey': string;
	'subAccounts.list': Array<ElasticEmailV4SubAccountInfo>;
	'subAccounts.updateCredits': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'subAccounts.updateEmailSettings': ElasticEmailV4SubaccountEmailSettings;
	'suppressions.addMany': ElasticEmailV5SuppressionsAddedApi5Envelope;
	'suppressions.delete': ElasticEmailV5SuppressionApi5Envelope;
	'suppressions.get': ElasticEmailV5SuppressionApi5Envelope;
	'suppressions.list': ElasticEmailV5SuppressionListApi5Envelope;
	'templates.create': ElasticEmailV4Template;
	'templates.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'templates.get': ElasticEmailV4Template;
	'templates.list': Array<ElasticEmailV4Template>;
	'templates.update': ElasticEmailV4Template;
	'unsubscribes.addMany': ElasticEmailV5SuppressionsAddedApi5Envelope;
	'unsubscribes.import': ElasticEmailV5SuppressionImportApi5Envelope;
	'unsubscribes.list': ElasticEmailV5SuppressionListApi5Envelope;
	'verificationFiles.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'verificationFiles.downloadResult': FileOutput;
	'verificationFiles.getResult': ElasticEmailV4VerificationFileResultDetails;
	'verificationFiles.listResults': Array<ElasticEmailV4VerificationFileResult>;
	'verificationFiles.start': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'verificationFiles.upload': ElasticEmailV4VerificationFileResult;
	'verifications.delete': {
		/** Elastic Email accepted the call; it answered with no body. */
		success: true;
	};
	'verifications.get': ElasticEmailV4EmailValidationResult;
	'verifications.list': Array<ElasticEmailV4EmailValidationResult>;
	'verifications.verify': ElasticEmailV4EmailValidationResult;
	'webhooks.create': ElasticEmailV5WebhookDetailsApi5Envelope;
	'webhooks.delete': ElasticEmailV5Api5Envelope;
	'webhooks.get': ElasticEmailV5WebhookDetailsApi5Envelope;
	'webhooks.list': ElasticEmailV5WebhookDetailsListApi5Envelope;
	'webhooks.rotateSecret': ElasticEmailV5WebhookDetailsApi5Envelope;
	'webhooks.update': ElasticEmailV5WebhookDetailsApi5Envelope;
};
