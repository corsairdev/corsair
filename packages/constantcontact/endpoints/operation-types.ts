// Generated from ConstantContact's OpenAPI spec (https://developer.constantcontact.com/api_reference/index.html,
// fetched 2026-12-08); constantcontact-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ConstantContactJsonValue =
	| null
	| boolean
	| number
	| string
	| ConstantContactJsonValue[]
	| { [key: string]: ConstantContactJsonValue | undefined };

export const CONSTANTCONTACT_OPERATION_IDS = [
	'account.addEmail',
	'account.addPhysicalAddress',
	'account.getCompanyLogo',
	'account.getPhysicalAddress',
	'account.getSummary',
	'account.getUserPrivileges',
	'account.listEmails',
	'account.updateCompanyLogo',
	'account.updatePhysicalAddress',
	'account.updateSummary',
	'activities.addListMemberships',
	'activities.addTags',
	'activities.deleteContacts',
	'activities.deleteCustomFields',
	'activities.deleteLists',
	'activities.deleteTags',
	'activities.downloadContactExport',
	'activities.exportContacts',
	'activities.get',
	'activities.importContactsCsv',
	'activities.importContactsJson',
	'activities.list',
	'activities.removeListMemberships',
	'activities.removeTags',
	'automations.create',
	'automations.get',
	'automations.list',
	'automations.update',
	'campaignSchedules.getPreview',
	'campaignSchedules.list',
	'campaignSchedules.listSendHistory',
	'campaignSchedules.schedule',
	'campaignSchedules.sendTest',
	'campaignSchedules.unschedule',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.deleteNonOpenerResend',
	'campaigns.get',
	'campaigns.getActivity',
	'campaigns.getLegacyIdMappings',
	'campaigns.list',
	'campaigns.listNonOpenerResends',
	'campaigns.rename',
	'campaigns.scheduleNonOpenerResend',
	'campaigns.updateActivity',
	'contactReports.getActivitySummary',
	'contactReports.getCampaignPerformance',
	'contactReports.getOpenAndClickRates',
	'contactReports.listTrackedActivities',
	'contacts.count',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.getLegacyIdMappings',
	'contacts.getSmsEngagementHistory',
	'contacts.list',
	'contacts.resubscribe',
	'contacts.update',
	'contacts.upsertFromSignupForm',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'emailReports.getActivitySummary',
	'emailReports.getCampaignSummary',
	'emailReports.listActivityLinks',
	'emailReports.listBounces',
	'emailReports.listCampaignSummaries',
	'emailReports.listClicks',
	'emailReports.listForwards',
	'emailReports.listNonOpeners',
	'emailReports.listOpens',
	'emailReports.listOptOuts',
	'emailReports.listSends',
	'emailReports.listUniqueOpens',
	'events.checkInTickets',
	'events.copy',
	'events.createDefault',
	'events.get',
	'events.getRegistration',
	'events.list',
	'events.listRegistrations',
	'events.undoCheckInTickets',
	'events.update',
	'events.updateRegistrationPaymentStatus',
	'events.updateRegistrationStatus',
	'landingPageReports.listContactAdds',
	'landingPageReports.listContactOpens',
	'landingPageReports.listUniqueContactClicks',
	'landingPageReports.listUniqueContactOpens',
	'landingPageReports.listUniqueContactUpdates',
	'landingPageReports.listUniqueSmsOptIns',
	'lists.create',
	'lists.delete',
	'lists.get',
	'lists.getLegacyIdMappings',
	'lists.list',
	'lists.update',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.list',
	'segments.rename',
	'segments.update',
	'smsReports.listCampaignSummaries',
	'social.createPost',
	'social.listConnections',
	'social.listHashtagGroups',
	'social.listProfiles',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
] as const;

export type ConstantContactOperationId =
	(typeof CONSTANTCONTACT_OPERATION_IDS)[number];

export type ConstantContactAddressDtoInput = {
	/** The address type. Only `EVENT` is currently supported. */
	address_type: string;
	/** The first line of the address where the event takes place. */
	line1?: string;
	/** The second line of the address where the event takes place. */
	line2?: string;
	/** The city where the event takes place. */
	city?: string;
	/** Name of the country where the event takes place. */
	country?: string;
	/** The country code associated with the country where the event takes place. */
	country_code?: string;
	/** The create time of the event. */
	create_time?: string;
	/** The last modification time of the event. */
	last_update_time?: string;
	/** The latitude number indicating where the event takes place. */
	latitude?: number;
	/** The longitude number indicating where the event takes place. */
	longitude?: number;
	/** The venue name where the event takes place. */
	location_name?: string;
	/** The address postal code. */
	postal_code?: string;
	/** The State/Province where the event takes place. */
	state?: string;
	/** The state code where the event takes place. */
	state_code?: string;
};

export type ConstantContactAutomationCampaignInput = {
	/** The unique identifier for the automation campaign workflow. */
	id?: string;
	/** The name of the automation campaign. */
	name?: string;
	/** The description of the automation campaign. */
	description?: string;
	structured_tags?: Array<ConstantContactAutomationStructuredTagInput>;
	/** Computed display status of the workflow */
	status?: string;
	active_definition?: ConstantContactAutomationWorkflowDefinitionInput;
	draft_definition?: ConstantContactAutomationWorkflowDefinitionInput;
	/** Indicates whether the automation campaign name was explicitly set. */
	name_explicitly_set?: boolean;
};

/** The workflow flow definition. */
export type ConstantContactAutomationFlowInput = {
	workflow_def?: ConstantContactAutomationWorkflowDefInput;
};

/** A structured tag with key, value, and display value */
export type ConstantContactAutomationStructuredTagInput = {
	/** Human-readable display value */
	display_value?: string;
	/** Tag key */
	key?: string;
	/** Tag value */
	value?: string;
};

/** The workflow definition containing tasks, status, and metadata. */
export type ConstantContactAutomationWorkflowDefInput = {
	parameters?: ConstantContactWorkflowParametersDtoInput;
	correlation_metadata?: ConstantContactCorrelationMetadataDtoInput;
	tasks?: Array<ConstantContactTaskDtoInput>;
	/** Workflow definition status. */
	status?: string;
	/** Workflow metadata. */
	metadata?: Record<string, ConstantContactJsonValue>;
	timeout?: ConstantContactTimeoutDtoInput;
	/** Indicates if the workflow can be upgraded after it is activated. */
	upgradable?: boolean;
};

/** A workflow definition containing state, trigger, and workflow structure. */
export type ConstantContactAutomationWorkflowDefinitionInput = {
	/** The current state of the workflow definition (e.g. DRAFT, ACTIVE). */
	state?: string;
	trigger?: ConstantContactTriggerDtoInput;
	workflow?: ConstantContactAutomationFlowInput;
};

/** Custom fields allow Constant Contact users to add custom content to a contact that can be used to personalize emails in addition to the standard set of variables available for email personalization. */
export type ConstantContactContactCustomFieldInput = {
	/** The custom field's unique ID */
	custom_field_id: string;
	/** The custom field value. */
	value?: string;
	/** For <code>>multi_select</code> and <code>single_select</code> data types, the ID that uniquely identifies the choice associated with a the custom field. */
	choice_ids?: Array<string>;
};

export type ConstantContactContactDtoInput = {
	/** The create time of the event. */
	create_time?: string;
	/** The email address to use to when replying to email, as well as the email that receives SO notifications. */
	email_address?: string;
	/** The email address to use for sending confirmation emails. */
	from_email_address?: string;
	/** The time the event was last modified. ISO format */
	last_update_time?: string;
	/** The contact name to associate with the event. */
	name: string;
	/** The organization name to associate with the event. */
	organization_name: string;
	/** The phone number to associate with the event. */
	phone_number?: string;
};

export type ConstantContactContactSmsChannelInput = {
	/** The SMS-capable phone number for the Contact, including the dial code */
	full_sms_address: string;
	/** The consents for the SMS Channel. */
	sms_channel_consents: Array<ConstantContactContactSmsChannelConsentsInput>;
};

export type ConstantContactContactSmsChannelConsentsInput = {
	/** The current status of the SMS channel. */
	sms_consent_permission: string;
	/** The type of consent provided. */
	consent_type: string;
	/** Additional information about the consent such as the type of device used. */
	consent_medium_details?: string;
};

export type ConstantContactCorrelationMetadataDtoInput = {
	/** Automation flow identifier */
	automation_flow_id?: string;
	/** Automation template identifier */
	automation_template_id?: string;
	/** Automation campaign identifier */
	campaign_id?: string;
};

export type ConstantContactCreateOrUpdateContactCustomFieldInput = {
	/** The unique ID for the <code>custom_field</code>. */
	custom_field_id?: string;
	/** The value of the <code>custom_field</code>. */
	value?: string;
};

/** The <code>single_select</code> and <code>multi_select</code> custom field options. */
export type ConstantContactCustomFieldChoicePutRequestInput = {
	/** The ID that uniquely identifies the choice. */
	choice_id?: number;
	/** Label to display for the choice on the user interface. */
	choice_label?: string;
	/** Stores the order for displaying a list of choices. */
	display_order?: number;
};

/** The <code>single_select</code> and <code>multi_select</code> custom field options. */
export type ConstantContactCustomFieldChoiceRequestInput = {
	/** Label to display for the choice on the user interface. */
	choice_label?: string;
	/** Stores the order for displaying a list of choices. */
	display_order?: number;
};

/** Additional details about a custom field in JSON format. */
export type ConstantContactCustomFieldMetadataInput = {
	/** Determines how Constant Contact renders a <code>single_select</code> or <code> multi_select</code> field. */
	display_type?: string;
	/** For type <code>number</code>, determines if a value can be negative. By default, this value is false for the type <code>number</code>. */
	allow_negative?: boolean;
	/** For types <code>number</code> and <code>currency</code>, determines the number of decimal places possible in the value. */
	decimal_places?: number;
	/** For type <code>currency</code>, specifies the three-letter currency code to assign. */
	currency_code?: string;
	/** For types <code>number</code> and <code>currency</code>, determines whether the custom field should store only whole numbers (integers) without decimal values. If the <code>integer</code> is set to <code>false</code>, the <code>decimal_places</code> must be between 1 and 4. */
	integer?: boolean;
	/** Specifies the display format for date fields in the user interface. If not specified for a date type field, defaults to <code>YYYY-MM-DD</code> format. Valid only for version 2 type dates (values are stored as actual dates to support date comparisons and validations). */
	display_format?: string;
};

/** The contact's email address and related properties. */
export type ConstantContactEmailAddressPostInput = {
	/** The contact's email address. */
	address: string;
	/** Identifies the type of permission that the Constant Contact account has been granted to send email to the contact. Types of permission: explicit, implicit, not_set, pending_confirmation, temp_hold, unsubscribed. */
	permission_to_send?: string;
};

/** The contact's email address and related properties. */
export type ConstantContactEmailAddressPutInput = {
	/** The email address of the contact. The email address must be unique for each contact. */
	address: string;
	/** Identifies the type of permission that the Constant Contact account has to send email to the contact. Types of permission: explicit, implicit, not_set, pending_confirmation, temp_hold, unsubscribed. */
	permission_to_send?: string;
	/** The reason, as provided by the contact, that they unsubscribed/opted-out of receiving email campaigns. */
	opt_out_reason?: string;
};

export type ConstantContactEmailCampaignActivityInputInput = {
	/** The email format you are using to create the email campaign activity. The V3 API supports creating emails using <code>format_type</code> 4 (email editor) and 5 (custom code emails). */
	format_type: number;
	/** The email sender's name to display for the email campaign activity. */
	from_name: string;
	/** The sender's email address to use for the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
	from_email: string;
	/** The sender's email address to use if the contact replies to the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
	reply_to_email: string;
	/** The text to display in the subject line that describes the email campaign activity. */
	subject: string;
	/** The email preheader for the email campaign activity. Contacts will view your preheader as a short summary that follows the subject line in their email client. Only <code>format_type</code> 3, 4, and 5 email campaign activities use the preheader property. */
	preheader?: string;
	/** The HTML content for the email campaign activity. Only <code>format_type</code> 5 (custom code emails) can contain <code>html_content</code>. When creating a <code>format_type</code> 5 custom code email, make sure that you include <code>[[trackingImage]]</code> in the <code>&lt;body&gt;</code>… */
	html_content: string;
	/** Identifies the source of the campaign if it was created by a platform external to Constant Contact. */
	external_source_type?: string;
	/** URL of the source asset in the external platform. */
	external_source_url?: string;
	/** The physical address for the organization that is sending the email campaign. Constant Contact displays this information to contacts in the email message footer. If you do not include a physical address in the email campaign activity, Constant Contact will use the physical address information… */
	physical_address_in_footer?: ConstantContactEmailPhysicalAddressInput;
};

export type ConstantContactEmailPhysicalAddressInput = {
	/** Line 1 of the organization's street address. */
	address_line1: string;
	/** Line 2 of the organization's street address. */
	address_line2?: string;
	/** Line 3 of the organization's street address. */
	address_line3?: string;
	/** An optional address field for the organization. Only <code>format_type</code> 3, 4, and 5 can use this property. */
	address_optional?: string;
	/** The city where the organization sending the email campaign is located. */
	city?: string;
	/** The uppercase two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
	country_code: string;
	/** The name of the organization that is sending the email campaign. */
	organization_name: string;
	/** The postal code address (ZIP code) of the organization. */
	postal_code?: string;
	/** The uppercase two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's state. This property is required if the <code>country_code</code> is US (United States). */
	state_code?: string;
	/** The full state name for a <code>state_code</code> that is outside the United States. This property is not read only. */
	state_non_us_name?: string;
};

export type ConstantContactEventMediaAssetDtoInput = {
	/** Create time of the event media. ISO format. */
	create_time?: string;
	/** The external ID to associate with the event media. */
	external_id?: string;
	/** The event media URL. */
	external_url?: string;
	/** The internal ID for the event media. */
	internal_id?: string;
	/** Last time the media was modified. ISO format. */
	last_update_time?: string;
	/** Identifies the media type. */
	media_type?: string;
};

/** Additional information related to event */
export type ConstantContactEventMetaDataDtoInput = {
	/** Specifies if the items are enabled for the event. */
	items_enabled?: boolean;
	/** Specifies if the event requires payment. */
	paid_event?: boolean;
	/** Specifies if promotion codes are enabled for the event. */
	promo_codes_enabled?: boolean;
};

export type ConstantContactEventSettingsDtoInput = {
	/** Specifies if the event is configured to require payment. */
	event_requires_payments?: boolean;
	/** Specifies if items exist for the event. */
	item_configured?: boolean;
	/** Specifies if online payment is configured for the event. */
	online_payment_configured?: boolean;
	/** Specifies if payment is configured for the event. */
	payment_configured?: boolean;
	/** Specifies if promo code is configured for the event. */
	promo_code_configured?: boolean;
	/** Specifies if ticketing is configured for the event */
	ticket_configured?: boolean;
};

/** An image to include in a social post. */
export type ConstantContactImageDtoInput = {
	/** The URL of the image. Each component of the URL must be appropriately encoded to avoid illegal characters. */
	url: string;
};

/** Summary information for an item. */
export type ConstantContactItemSummaryDtoInput = {
	/** Specifies if the item is associated with the promo code. */
	associated?: boolean;
	/** Specifies if the item on promo code redemption displays. */
	display_item_on_promo_redemption?: boolean;
	/** Specifies if the item is hidden. */
	hidden_flag?: boolean;
	/** The unique identifier for the item. */
	item_id?: string;
	/** The name of the item. */
	name: string;
};

/** The contact's SMS details. */
export type ConstantContactJmmlSmsChannelInput = {
	/** The contact's SMS-capable phone number, excluding the country code. */
	sms_address: string;
	/** The dial code the country uses. For example, use <code>1</code> for the United States dial code. */
	dial_code: string;
	/** The two-digit code that identifies the country. */
	country_code: string;
	/** The consents provided for the SMS Channel. */
	sms_channel_consents: Array<ConstantContactJmmlSmsChannelConsentsInput>;
};

export type ConstantContactJmmlSmsChannelConsentsInput = {
	/** The current consent status of the SMS Channel. */
	sms_consent_permission: string;
	/** The type of consent provided. */
	consent_type: string;
	/** A code representing where the consent was retrieved. */
	consent_medium_type: string;
	/** The URL for which the consent was gathered, such as a landing page. */
	consent_medium_url: string;
	/** Additional information for the consent */
	consent_medium_details: string;
	/** The numeric component used to indicate how often to send advertising. For example, <code>1</code> indicates once. Use with <code>advertised_internal</code> property to indicate when on the calender to send it. For example, to send once (<code>1</code>) daily, weekly, or monthly. */
	advertised_frequency?: number;
	/** The calender interval used to indicate when advertising is sent. For example <code>weekly</code>. */
	advertised_interval?: string;
};

export type ConstantContactJsonImportContactInput = {
	/** The email address of the contact. This method identifies each unique contact using their email address. Required if `sms_number` is not specified. */
	email?: string;
	/** The first name of the contact. */
	first_name?: string;
	/** The last name of the contact. */
	last_name?: string;
	/** The job title of the contact. */
	job_title?: string;
	/** The name of the company where the contact works. */
	company_name?: string;
	/** The month value for the contact's birthday. Valid values are from 1 through 12. The <code>birthday_month</code> property is required if you use <code>birthday_day</code>. */
	birthday_month?: number;
	/** The day value for the contact's birthday. Valid values are from 1 through 31. The <code>birthday_day</code> property is required if you use <code>birthday_month</code>. */
	birthday_day?: number;
	/** The anniversary date for the contact. For example, this value could be the date when the contact first became a customer of an organization in Constant Contact. Valid date formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D,M-D-YYYY, or M-DD-YYYY. */
	anniversary?: string;
	/** The primary phone number for the contact. Use this field to add the default kind of phone number to the imported contact's phone number. Default <code>kind</code> is <code>other</code>. */
	phone?: string;
	/** The home phone number for the contact. */
	home_phone?: string;
	/** The work phone number for the contact. */
	work_phone?: string;
	/** The mobile phone number for the contact. */
	mobile_phone?: string;
	/** A phone number for the contact. */
	other_phone?: string;
	/** Line one of the primary street address for the contact. Use this field to add the default kind of street to the imported contact's street address. The default <code>kind</code> is <code>home</code>. which maps to the <code>street_addresses</code> array` in the response. */
	street?: string;
	/** Line two of the primary street address for the contact. This value is automatically appended to the <code>street</code> value. Use this field to add the default kind for line two of the street address to the imported contact's address. The default <code>kind</code> is <code>other</code>. */
	street2?: string;
	/** The name of the primary city for the contact. Use this field to add the default kind of city to the imported contact's home address. The default <code>kind</code> is <code>home</code>. */
	city?: string;
	/** The name of the primary state or province for the contact. Use this field to add the default kind of state to the imported contact's home address. The default <code>kind</code> is <code>home</code>. */
	state?: string;
	/** The zip or postal code associated with the contact's primary address. Use this field to add the default kind of zip to the imported contact's street address. The default <code>kind</code> is <code>home</code>. */
	zip?: string;
	/** The name of the primary country where the contact is located. Use this field to add the default kind of country to the imported contact's street address. The default <code>kind</code> is <code>home</code>. */
	country?: string;
	/** Line one of the home street address for the contact. */
	home_street?: string;
	/** Line two of the home street address for the contact. This value is automatically appended to the <code>home_street</code> value. */
	home_street2?: string;
	/** The name of the city where the contact lives. */
	home_city?: string;
	/** The name of the home state or province where the contact lives. */
	home_state?: string;
	/** The zip or postal code associated with the contact's home address. */
	home_zip?: string;
	/** The name of the country where the contact lives. */
	'home country'?: string;
	/** Line one of the work street address for the contact. */
	work_street?: string;
	/** Line two of the work street address for the contact. This value is automatically appended to the <code>work_street</code> value. */
	work_street2?: string;
	/** The name of the city where the contact works. */
	work_city?: string;
	/** The name of the state or province where the contact works. */
	work_state?: string;
	/** The zip or postal code associated with the contact's work address. */
	work_zip?: string;
	/** The name of the country where the contact works. */
	work_country?: string;
	/** Line one of the other street address for the contact. */
	other_street?: string;
	/** Line two of the other street address for the contact. This value is automatically appended to the <code>other_street</code> value. */
	other_street2?: string;
	/** The name of another city where the contact is located. */
	other_city?: string;
	/** The name of another state or province where the contact is located. */
	other_state?: string;
	/** The zip or postal code associated with the contact's other address. */
	other_zip?: string;
	/** The name of another country where the contact is located. */
	other_country?: string;
	/** The name of this property is dynamic based on the custom fields you want to import. Use a key-value pair where the key is an existing custom field name prefixed with <code>cf:</code>, and the value is a custom field string value. For example, if you have a custom field named… */
	'cf:custom_field_name'?: string;
	/** The US phone number to associate with the contact's SMS-enabled phone. The country code must be valid. Valid formats are <code>1231231234</code> or <code>123-123-1234</code>. Required if `email` is not specified. */
	sms_number?: string;
	/** Required if the SMS permission is set to `explicit`. The date that the contact consented to receiving SMS messages. Valid date formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D,M-D-YYYY, or M-DD-YYYY. */
	sms_consent_date?: string;
};

export type ConstantContactMapOfstringAndstringInput = Record<string, string>;

/** A note about the contact. */
export type ConstantContactNoteInput = {
	/** The ID that uniquely identifies the note (UUID format). */
	note_id?: string;
	/** The date that the note was created. */
	created_at?: string;
	/** The content for the note. */
	content?: string;
};

export type ConstantContactOnlineMeetingDtoInput = {
	/** Create time of the event. ISO format. */
	create_time?: string;
	enabled_flag?: boolean;
	instructions?: string;
	label?: string;
	/** Last modification time of the event. ISO format. */
	last_update_time?: string;
	/** The type of online meeting provider for the event */
	provider_type?: string;
	/** The URL to use for the online meeting. */
	url?: string;
};

/** A single trigger parameter used to filter or configure the trigger (e.g., list IDs). Use parameter_value to provide a parameter value. */
export type ConstantContactParameterDtoInput = {
	/** Comparison operator for the parameter (e.g. EQUALS, CONTAINS, NOT_EQUALS). */
	operator?: string;
	/** Name of the parameter (e.g., list_ids, create_source, url). */
	parameter_name?: string;
	/** [DEPRECATED] List of string values for the parameter when type is LIST. Supported for backwards compatibility; prefer parameter_value. */
	parameter_list_value?: Array<string>;
	/** [DEPRECATED] String value for the parameter when type is STRING. Supported for backwards compatibility; prefer parameter_value. */
	parameter_string_value?: string;
	/** The parameter value: a string or array of strings depending on type (e.g., STRING → single value, LIST → array of list IDs). Use this rather than the deprecated of parameter_string_value / parameter_list_value parameters. */
	parameter_value?:
		| string
		| Array<string>
		| Record<string, ConstantContactJsonValue>;
	/** Rule structure for RULE-type parameters (e.g., engagement level triggers). */
	rule?: Record<string, ConstantContactJsonValue>;
	/** Parameter type. Common trigger types: STRING (single value), LIST (array), WEB_TRACKING (page visit). */
	type?: string;
};

export type ConstantContactPhoneNumberPutInput = {
	/** The contact's phone number. */
	phone_number?: string;
	/** Identifies the type of phone number; valid values are home, work, mobile, or other. */
	kind?: string;
};

/** The content to post to one or more social profiles as part of a social post campaign. */
export type ConstantContactProfilePostDtoInput = {
	/** Images to include in the post. Each image must be accessible via a public URL. */
	images?: Array<ConstantContactImageDtoInput>;
	/** The list of profiles to post to. Can be an empty list only when the post is in <code>DRAFT</code> status. */
	profiles: Array<ConstantContactProfilePostProfileDtoInput>;
	/** Network-specific post settings. If no settings are provided, this field will be omitted in the JSON response. All values are persisted as strings. Currently, only TikTok has available settings: <pre>{ "settings": { "tiktok": { "disable_comment": "true", "disable_duet": "false", "disable_stitch":… */
	settings?: Record<string, ConstantContactMapOfstringAndstringInput>;
	/** The text/caption content for the post. Whether text is required depends on the target social network. In <code>DRAFT</code> status, this is always optional. */
	text?: string;
};

/** Describes a post to a single social profile, including the target profile and its current status on that network. */
export type ConstantContactProfilePostProfileDtoInput = {
	/** The unique identifier for the profile to post to. Use the <code>profile_id</code> from <code>GET /social/profiles</code>. */
	profile_id: string;
};

/** Specifies promotion code details. */
export type ConstantContactPromoCodeDtoInput = {
	/** The name of the promotional code. */
	name: string;
	/** The date to end the promotional code. ISO format */
	end_time?: string;
	/** Delete time of the promo code. ISO format. */
	deleted_time?: string;
	/** Promotional code description. */
	description?: string;
	/** The discount dollar amount date to apply to the promotional code. */
	discount_amount?: number;
	/** The scope that applies to the discount code. */
	discount_code_scope?: string;
	/** The type of discount code to use for the event. */
	discount_code_type?: string;
	/** The promotional discount percentage to apply for the promotional code. */
	discount_percent?: number;
	/** The ID to use for the promotion code. */
	id?: string;
	/** List of items associated with this promo code. */
	items?: Array<ConstantContactItemSummaryDtoInput>;
	/** Pauses the promotional code. */
	paused_flag?: boolean;
	/** Total number of promotional codes available for use. */
	quantity_available?: number;
	/** Total number of promotional codes to accept. */
	quantity_total?: number;
	/** Total number of promotional codes used. */
	quantity_used?: number;
	/** The date the promotional code starts. ISO format */
	start_time?: string;
	/** The status of the promo code. */
	status?: string;
	tickets?: Array<ConstantContactTicketSummaryDtoInput>;
	/** Indicates a time limit applies to the promotional code. */
	time_limit_flag?: boolean;
};

export type ConstantContactPropertyComparisonDtoInput = {
	argument?: string;
	array_argument?: Array<string>;
	operator?: string;
	property_name?: string;
	string_map_argument?: {
		custom_field_Id?: string;
		value?: string;
	};
	type?: string;
};

export type ConstantContactStreetAddressPutInput = {
	/** Describes the type of address; valid values are home, work, or other. */
	kind: string;
	/** Number and street of the address. */
	street?: string;
	/** The name of the city where the contact lives. */
	city?: string;
	/** The name of the state or province where the contact lives. */
	state?: string;
	/** The zip or postal code of the contact. */
	postal_code?: string;
	/** The name of the country where the contact lives. */
	country?: string;
};

export type ConstantContactTaskCorrelationMetadataDtoInput = {
	/** Campaign activity identifier */
	campaign_activity_id?: string;
};

export type ConstantContactTaskDtoInput = {
	child_tasks?: Array<ConstantContactTaskDtoInput>;
	correlation_metadata?: ConstantContactTaskCorrelationMetadataDtoInput;
	else?: Array<ConstantContactTaskDtoInput>;
	event_condition?: string;
	id?: string;
	/** Task input object */
	input?: Record<string, string>;
	json_condition?: Record<string, ConstantContactJsonValue>;
	/** Task type. */
	kind?: string;
	/** Task metadata object. */
	metadata?: {
		action?: string;
		create_from_scratch?: boolean;
		kind?: string;
		list?: string;
	};
	/** Task name. */
	name?: string;
	output?: Record<string, ConstantContactJsonValue>;
	queue_name?: string;
	retry_options?: {
		backoff_coefficient?: number;
		initial_interval?: number;
		maximum_attempts?: number;
	};
	script?: string;
	task_provider_reference_key?: string;
	task_skip_condition?: string;
	then?: Array<ConstantContactTaskDtoInput>;
	timeout?: ConstantContactTimeoutDtoInput;
};

export type ConstantContactTicketSummaryDtoInput = {
	/** The name to associate with the ticket. */
	name: string;
	/** The unique identifier for the ticket. */
	ticket_id?: string;
	/** The type of ticket. */
	ticket_type: string;
	/** Specifies if the ticket is associated with the promo code. */
	associated?: boolean;
	/** Specifies if the ticket on the promo code redemption displays. */
	display_ticket_on_promo_redemption?: boolean;
	/** Specifies if the ticket is hidden. */
	hidden_flag?: boolean;
};

export type ConstantContactTimeoutDtoInput = {
	/** Amount of time for startup timeout. */
	amount?: number;
	/** Unit of time for startup timeout. */
	time_unit?: string;
};

export type ConstantContactTrackDtoInput = {
	/** items header */
	items_header?: string;
	/** The list of media assets configured for the event. */
	media_assets?: Array<ConstantContactEventMediaAssetDtoInput>;
	/** The total overall ticket capacity. */
	overall_ticket_capacity?: number;
	/** Specifies if the platform fee is passed to registrant or absorbed by the event host. */
	platform_fee_scope_type?: string;
	/** The list of <code>promo_codes</code> configured for the event. */
	promo_codes?: Array<ConstantContactPromoCodeDtoInput>;
	/** Closes registration to prevent further registrations. */
	reg_manually_closed_flag?: boolean;
	/** The date and time when registration should end. ISO format. */
	registration_end_time?: string;
	/** The registration type for the event. */
	registration_type?: string;
	/** Restricts selection to a single ticket. */
	restrict_to_single_ticket_flag?: boolean;
	/** The header to use for tickets. */
	tickets_header?: string;
};

/** Defines when the workflow starts (e.g., list join, date-based). */
export type ConstantContactTriggerDefDtoInput = {
	/** List of parameters that filter or configure the trigger (e.g., list IDs for list_join). */
	parameters?: Array<ConstantContactParameterDtoInput>;
	/** Action name. Required for type Action or Date. Identifies the specific trigger (e.g., list_join, calendar_date, visits_page). */
	action_name?: string;
	/** Time window for Date-type triggers. Sets when the trigger runs relative to the contact's date. Uses ISO 8601 period format (e.g., P0D, P7D, P-7D). | Example Scenario | after | before | |----------|--------|--------| | On the day | `P0D` | `P1D` | | 7 days before | `P-7D` | `P-6D` | | 7 days… */
	bounds?: {
		/** Start of the window relative to the contact date in ISO 8601 period format (e.g., P0D = on the day, P-7D = 7 days before). */
		after?: string;
		/** End of the window relative to the contact date in ISO 8601 period format (e.g., P1D = 1 day after, P0D = on the day). */
		before?: string;
	};
	/** Engagement level for engagement_level triggers (e.g., SOMEWHAT, LEAST). */
	engagement_level?: string;
	/** Segment ID for segment_join triggers. */
	segment_id?: string;
	/** Date configuration for Date-type triggers (e.g., birthday, anniversary). Specifies which contact fields supply the date. */
	trigger_date?: {
		/** Contact field that contains the full date. Must include 'record.' prefix (e.g., record.anniversary). */
		date_field?: string;
		/** Contact field that contains the day-of-month value. Must include 'record.' prefix (e.g., record.birthday_day). */
		day_field?: string;
		/** Contact field that contains the month value. Must include 'record.' prefix (e.g., record.birthday_month). */
		month_field?: string;
		/** Where the date is represented (e.g., Profile). */
		type?: string;
	};
	/** Trigger type. Determines how the trigger is evaluated (e.g., Action, Date, segment_join). */
	type?: string;
	/** Deduplication key: run the workflow at most once per contact per this value (e.g., list_ids, contact_id). */
	unique_by?: string;
};

export type ConstantContactTriggerDtoInput = {
	trigger_def?: ConstantContactTriggerDefDtoInput;
	trigger_filter?: ConstantContactTriggerFilterDtoInput;
	trigger_version?: string;
	workflow_filter?: string;
};

export type ConstantContactTriggerFilterDtoInput = {
	rule?: ConstantContactTriggerFilterRuleDtoInput;
	/** Version number for the trigger filter. */
	version?: string;
};

export type ConstantContactTriggerFilterRuleDtoInput = {
	compound_rule_type?: string;
	left?: ConstantContactTriggerFilterRuleDtoInput;
	property_comparison?: ConstantContactPropertyComparisonDtoInput;
	right?: ConstantContactTriggerFilterRuleDtoInput;
	rule?: ConstantContactTriggerFilterRuleDtoInput;
	target?: string;
	target_type?: string;
	type?: string;
};

export type ConstantContactWorkflowParametersDtoInput = {
	/** Automation flow identifier */
	automation_flow_id?: string;
	/** Automation flow name */
	automation_flow_name?: string;
	/** Automation campaign identifier */
	campaign_id?: string;
	/** Discount code used in discount block */
	discount_code?: string;
};

export type ConstantContactAccountEmailCreateResponse = {
	/** An email address associated with a Constant Contact account owner. */
	email_address?: string | null;
	/** The unique ID for an email address in a Constant Contact account. */
	email_id?: number | null;
	/** The confirmation status of the account email address. When you add a new email address to an account, Constant Contact automatically sends an email to that address with a link to confirm it. You can use any account email address with a <code>CONFIRMED</code> status to create an email campaign. */
	confirm_status?: string | null;
};

export type ConstantContactAccountEmails = Array<{
	/** An email address associated with a Constant Contact account owner. */
	email_address?: string | null;
	/** The unique ID for an email address in a Constant Contact account. */
	email_id?: number | null;
	/** The confirmation status of the account email address. When you add a new email address to an account, Constant Contact automatically sends an email to that address with a link to confirm it. You can use any account email address with a <code>CONFIRMED</code> status to create an email campaign. */
	confirm_status?: string | null;
	/** The date that the email address changed to <code>CONFIRMED</code> status in ISO-8601 format. */
	confirm_time?: string | null;
	/** Describes who confirmed the email address. Valid values are: <ul> <li>SITE_OWNER — The Constant Contact account owner confirmed the email address.</li> <li>SUPPORT — Constant Contact support staff confirmed the email address.</li> <li>FORCEVERIFY — Constant Contact confirmed the email address… */
	confirm_source_type?: string | null;
	/** Specifies the current role of a confirmed email address in an account. Each email address can have multiple roles or no role. Possible role values are: <ul> <li>CONTACT — The contact email for the Constant Contact account owner. Each account can only have one <code>CONTACT</code> role… */
	roles?: Array<string> | null;
	/** The planned role for an unconfirmed email address. Possible role values are: <ul> <li>CONTACT — The contact email for the Constant Contact account owner. Each account can only have one <code>CONTACT</code> role email.</li> <li>BILLING — The billing address for the Constant Contact account. Each… */
	pending_roles?: Array<string> | null;
}>;

/** Account information for a connected social network user. */
export type ConstantContactAccountInfoDto = {
	/** The account URL of the connected user's profile. Note: Facebook & Instagram do not support this. */
	account_url?: string | null;
	/** Display name of the connected user. */
	display_name?: string | null;
	/** URL of the connected user's avatar or image. */
	image_url?: string | null;
	/** The social network this account belongs to. */
	network?: string | null;
	/** The user identifier on the given network. Note: this is the network <em>account</em> id, not the <em>profile</em> id. */
	network_account_id?: string | null;
	/** Username of the connected user on the social network. */
	username?: string | null;
};

export type ConstantContactAccountPhysicalAddress = {
	/** Line 1 of the organization's street address. */
	address_line1?: string | null;
	/** Line 2 of the organization's street address. */
	address_line2?: string | null;
	/** Line 3 of the organization's street address. */
	address_line3?: string | null;
	/** The city where the organization is located. */
	city?: string | null;
	/** The two letter ISO 3166-1 code for the organization's state and only used if the <code>country_code</code> is <code>US</code> or <code>CA</code>. If not, exclude this property from the request body. */
	state_code?: string | null;
	/** Use if the state where the organization is physically located is not in the United States or Canada. If <code>country_code</code> is <code>US</code> or <code>CA</code>, exclude this property from the request body. */
	state_name?: string | null;
	/** The postal code address (ZIP code) of the organization. This property is required if the <code>state_code</code> is <code>US</code> or <code>CA</code>, otherwise exclude this property from the request body. */
	postal_code?: string | null;
	/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
	country_code?: string | null;
};

export type ConstantContactActivities = {
	/** A list of bulk activity jobs and status submitted by the account over the past 10 days. */
	activities?: Array<{
		/** Unique ID for the activity. */
		activity_id?: string | null;
		/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
		state?: string | null;
		/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
		started_at?: string | null;
		/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
		completed_at?: string | null;
		/** Timestamp showing when we created the activity, in ISO-8601 format. */
		created_at?: string | null;
		/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
		updated_at?: string | null;
		/** Name of the file used for an add_contacts activity. */
		source_file_name?: string | null;
		/** Shows the percent done for an activity that we are still processing. */
		percent_done?: number | null;
		/** Array of messages describing the errors that occurred. */
		activity_errors?: Array<string> | null;
		status?: ConstantContactActivityStatus | null;
		_links?: ConstantContactActivityStatusExportLink | null;
	}> | null;
	_links?: ConstantContactPagingLinks | null;
};

/** Generic bulk activity status response object */
export type ConstantContactActivity = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Name of the file used for an add_contacts activity. */
	source_file_name?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: ConstantContactActivityStatus | null;
	_links?: ConstantContactActivityStatusExportLink | null;
};

/** Activity status for contact_delete activity */
export type ConstantContactActivityDeleteCustomFields = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	_links?: {
		/** Link to the activity status (this object) to retrieve the activity status. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

export type ConstantContactActivityDeleteListResponse = {
	/** Unique ID for the delete list batch job. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Date and time that the request was received, in ISO-8601 format. */
	created_at?: string | null;
	/** Date and time that the request status was updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** Job completion percentage */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	_links?: {
		/** Link to the activity status to use in tracking the request status. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

export type ConstantContactActivityDeleteListsResponse = {
	/** The system assigned UUID that uniquely identifies an activity. */
	activity_id?: string | null;
	/** The activity processing state. */
	state?: string | null;
	/** Timestamp showing when processing started for the activity, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when processing completed for the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when the activity was first requested, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when the activity was last updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** The processing percent complete for the activity. */
	percent_done?: number | null;
	/** An array of error message strings describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: {
		/** The number of lists deleted. */
		list_count?: number | null;
	} | null;
	_links?: {
		/** Link to the activity status to use in tracking the request status. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Activity status for contact_delete activity */
export type ConstantContactActivityDeleteStatus = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: {
		/** The number of lists if request specifies contacts to delete by list_ids. */
		list_count?: number | null;
		/** The total number of contacts to delete. */
		items_total_count?: number | null;
		/** The number of contacts deleted. */
		items_completed_count?: number | null;
	} | null;
	_links?: {
		/** Link to the activity status (this object) to retrieve the activity status. */
		self?: {
			href?: string | null;
		} | null;
	} | null;
};

export type ConstantContactActivityErrors = {
	/** Message describing the error condition. */
	message?: string | null;
};

/** Activity status for contact_exports activity */
export type ConstantContactActivityExportStatus = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** <p> The state of the request: <ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: {
		/** The total number of contacts to export. */
		items_total_count?: number | null;
		/** The number of contacts processed for export. */
		items_completed_count?: number | null;
	} | null;
	_links?: ConstantContactActivityStatusExportLink | null;
};

export type ConstantContactActivityGeneric = {
	/** The ID that uniquely identifies the activity. */
	activity_id?: string | null;
	/** The processing state for the activity. */
	state?: string | null;
	/** The system generated date and time that the resource was created, in ISO-8601 format. */
	created_at?: string | null;
	/** The system generated date and time that the resource was last updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** The percentage complete for the specified activity. */
	percent_done?: number | null;
	/** An array of error messages if errors occurred for a specified activity. The system returns an empty array if no errors occur. */
	activity_errors?: Array<ConstantContactActivityErrors> | null;
	status?: ConstantContactActivityGenericStatus | null;
	_links?: ConstantContactTagsActivityLinks | null;
};

export type ConstantContactActivityGenericStatus = {
	/** The total number of tags that this activity will delete. */
	items_total_count?: number | null;
	/** The number of tags that this activity has currently deleted. */
	items_completed_count?: number | null;
};

/** Activity status for contacts_json_import and contacts_file_import activities */
export type ConstantContactActivityImport = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Name of the file used for an file_import activity. */
	source_file_name?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: {
		/** The total number of rows, including the header row, in the import file. */
		items_total_count?: number | null;
		/** The total number of contacts in the import file. */
		person_count?: number | null;
		/** The number of non-correctable errors encountered during the file import. */
		error_count?: number | null;
		/** The number of correctable errors. Correctable errors are: invalid email address format, birthday or anniversary format error, or does not have minimal contact information (no name or email address). Correctable errors are available in the product UI to correct. */
		correctable_count?: number | null;
		/** The number of previously unsubscribed contacts in the import - they cannot be added to a list. */
		cannot_add_to_list_count?: number | null;
	} | null;
	_links?: ConstantContactActivityStatusLink | null;
};

export type ConstantContactActivityLinks = {
	self?: {
		href?: string | null;
	} | null;
	results?: {
		/** Use this link to view activity results. */
		href?: string | null;
	} | null;
};

export type ConstantContactActivityListsMembership = {
	/** Unique ID for the activity. */
	activity_id?: string | null;
	/** The state of the request: <p><ul> <li>initialized - request has been received</li> <li>processing - request is being processed</li> <li>completed - job completed</li> <li>cancelled - request was cancelled</li> <li>failed - job failed to complete</li> <li>timed_out - the request timed out before… */
	state?: string | null;
	/** Timestamp showing when we began processing the activity request, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when we completed processing the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when we created the activity, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when we last updated the activity, in ISO-8601 format. */
	updated_at?: string | null;
	/** Shows the percent done for an activity that we are still processing. */
	percent_done?: number | null;
	/** Array of messages describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: {
		/** Total number of contacts to add to or remove from lists. */
		items_total_count?: number | null;
		/** The number of contacts processed. */
		items_completed_count?: number | null;
		/** The number of lists specified in the request. */
		list_count?: number | null;
	} | null;
	_links?: ConstantContactActivityStatusLink | null;
};

export type ConstantContactActivityReference = {
	/** The ID (UUID) that uniquely identifies a campaign activity. */
	campaign_activity_id?: string | null;
	/** The purpose of the individual campaign activity in the larger email campaign effort. Valid values are: <ul> <li>primary_email — The main email marketing campaign that you send to contacts. The <code>primary_email</code> contains the complete email content.</li> <li>permalink — A permanent link… */
	role?: string | null;
	/** Identifies the email document used in an email editor (format_type 4) email campaign. */
	document_id?: string | null;
};

export type ConstantContactActivityStatus = {
	/** The total number of items to be processed. */
	items_total_count?: number | null;
	/** The number of items processed in the activity request. */
	items_completed_count?: number | null;
	/** The total number of contacts in an import contacts request. */
	person_count?: number | null;
	/** The number of non-correctable errors encountered during an import contacts request. */
	error_count?: number | null;
	/** The number of correctable errors. Correctable errors include invalid email address format, birthday or anniversary format error, or does not have minimal contact information (no name or email address). Correctable errors are available in the product UI to correct. */
	correctable_count?: number | null;
	/** The number of contacts that cannot be added to a list because they were previously unsubscribed, valid for contacts_file_ or json_import requests. */
	cannot_add_to_list_count?: number | null;
	/** The number of lists processed in an add or remove list membership activity request. */
	list_count?: number | null;
};

export type ConstantContactActivityStatusExportLink = {
	/** HATEOS-style link to the activity status (this object). */
	self?: {
		href?: string | null;
	} | null;
	/** Link to an activity result resource; as an example, for file_export, the link to the exported contacts file. */
	results?: {
		href?: string | null;
	} | null;
};

export type ConstantContactActivityStatusLink = {
	/** HATEOS-style link to the activity status (this object). */
	self?: {
		href?: string | null;
	} | null;
};

export type ConstantContactActivityTagging = {
	/** The system assigned UUID that uniquely identifies an activity. */
	activity_id?: string | null;
	/** The activity processing state. */
	state?: string | null;
	/** Timestamp showing when processing started for the activity, in ISO-8601 format. */
	started_at?: string | null;
	/** Timestamp showing when processing completed for the activity, in ISO-8601 format. */
	completed_at?: string | null;
	/** Timestamp showing when the activity was first requested, in ISO-8601 format. */
	created_at?: string | null;
	/** Timestamp showing when the activity was last updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** The processing percent complete for the activity. */
	percent_done?: number | null;
	/** An array of error message strings describing the errors that occurred. */
	activity_errors?: Array<string> | null;
	status?: ConstantContactActivityTaggingStatus | null;
	_links?: ConstantContactActivityLinks | null;
};

/** Provides the status for the requested activity. */
export type ConstantContactActivityTaggingStatus = {
	/** The total number of items processed for the requested activity. */
	items_total_count?: number | null;
	/** The total number of items for which processing completed for the requested activity. */
	items_completed_count?: number | null;
};

export type ConstantContactAddressDto = {
	/** The address type. Only `EVENT` is currently supported. */
	address_type?: string | null;
	/** The first line of the address where the event takes place. */
	line1?: string | null;
	/** The second line of the address where the event takes place. */
	line2?: string | null;
	/** The city where the event takes place. */
	city?: string | null;
	/** Name of the country where the event takes place. */
	country?: string | null;
	/** The country code associated with the country where the event takes place. */
	country_code?: string | null;
	/** The create time of the event. */
	create_time?: string | null;
	/** The last modification time of the event. */
	last_update_time?: string | null;
	/** The latitude number indicating where the event takes place. */
	latitude?: number | null;
	/** The longitude number indicating where the event takes place. */
	longitude?: number | null;
	/** The venue name where the event takes place. */
	location_name?: string | null;
	/** The address postal code. */
	postal_code?: string | null;
	/** The State/Province where the event takes place. */
	state?: string | null;
	/** The state code where the event takes place. */
	state_code?: string | null;
};

export type ConstantContactAttributeDto = {
	/** Create time of the event. */
	create_time?: string | null;
	/** Last modification time of the event. */
	last_update_time?: string | null;
	/** The unique identifier for the attribute. */
	attribute_id?: string | null;
	/** The order in which the attribute should display. */
	display_order?: number | null;
	/** The name of the attribute */
	name?: string | null;
	/** The total quantity available for this attribute. */
	quantity_total?: number | null;
	/** The total quantity that remains available for this attribute. */
	quantity_remaining?: number | null;
	/** The total quantity sold for this attribute. */
	quantity_sold?: number | null;
	/** Specifies if the attribute is currently paused from sales. */
	paused_flag?: boolean | null;
	/** The time when the attribute was deleted. */
	deleted_time?: string | null;
	status_labels?: Array<ConstantContactStatusDisplayLabelDto> | null;
};

export type ConstantContactAutomationCampaign = {
	/** The unique identifier for the automation campaign workflow. */
	id?: string | null;
	/** The name of the automation campaign. */
	name?: string | null;
	/** The description of the automation campaign. */
	description?: string | null;
	structured_tags?: Array<ConstantContactAutomationStructuredTag> | null;
	/** Computed display status of the workflow */
	status?: string | null;
	active_definition?: ConstantContactAutomationWorkflowDefinition | null;
	draft_definition?: ConstantContactAutomationWorkflowDefinition | null;
	/** Indicates whether the automation campaign name was explicitly set. */
	name_explicitly_set?: boolean | null;
};

/** The workflow flow definition. */
export type ConstantContactAutomationFlow = {
	workflow_def?: ConstantContactAutomationWorkflowDef | null;
};

/** Summary of an automation flow */
export type ConstantContactAutomationFlowSummaryDto = {
	/** State of the active definition */
	active_state?: string | null;
	/** User ID who created the flow */
	created_by_id?: string | null;
	/** Date the flow was created */
	created_date?: string | null;
	/** Description of the automation flow */
	description?: string | null;
	/** State of the draft definition */
	draft_state?: string | null;
	/** Automation flow ID */
	id?: string | null;
	/** Display name of the automation flow */
	name?: string | null;
	/** User ID who promoted the flow */
	promoted_by_id?: string | null;
	/** Date the flow was promoted */
	promoted_date?: string | null;
	/** Computed display status of the workflow */
	status?: string | null;
	/** Structured tags associated with the automation flow */
	structured_tags?: Array<ConstantContactStructuredTagDto> | null;
	/** Template ID the flow was created from */
	template_id?: string | null;
	/** Date the flow was last updated */
	update_date?: string | null;
};

/** A structured tag with key, value, and display value */
export type ConstantContactAutomationStructuredTag = {
	/** Human-readable display value */
	display_value?: string | null;
	/** Tag key */
	key?: string | null;
	/** Tag value */
	value?: string | null;
};

/** The workflow definition containing tasks, status, and metadata. */
export type ConstantContactAutomationWorkflowDef = {
	parameters?: ConstantContactWorkflowParametersDto | null;
	correlation_metadata?: ConstantContactCorrelationMetadataDto | null;
	tasks?: Array<ConstantContactTaskDto> | null;
	/** Workflow definition status. */
	status?: string | null;
	/** Workflow metadata. */
	metadata?: Record<string, ConstantContactJsonValue> | null;
	timeout?: ConstantContactTimeoutDto | null;
	/** Indicates if the workflow can be upgraded after it is activated. */
	upgradable?: boolean | null;
};

/** A workflow definition containing state, trigger, and workflow structure. */
export type ConstantContactAutomationWorkflowDefinition = {
	/** The current state of the workflow definition (e.g. DRAFT, ACTIVE). */
	state?: string | null;
	trigger?: ConstantContactTriggerDto | null;
	workflow?: ConstantContactAutomationFlow | null;
};

export type ConstantContactBouncesTrackingActivitiesPage = {
	/** The list of email bounce tracking activities associated with a given `campaign_activity_id'. */
	tracking_activities?: Array<ConstantContactBouncesTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactBouncesTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies the email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of email tracking activity, <code>em_bounces</code>, that this report includes. */
	tracking_activity_type?: string | null;
	/** The contact's email address that was used when the email campaign activity bounced. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The one-character string used to specify the reason for the email bounce. Valid codes include: <ul><li><code>B</code> - Non-existent address; the contact's Internet Service Provider (ISP) indicates that the email address doesn't exist.</li> <li><code>D</code> - Undeliverable; after repeated… */
	bounce_code?: string | null;
	/** The contact's most current email address. If <code>email_address</code> was updated after the email bounce activity occurred, <code>current_ email_address</code> displays the updated address. If updates were not made to <code>email_address</code>, the <code>email_address</code> and… */
	current_email_address?: string | null;
	/** The date and time that the email bounce tracking activity occurred. */
	created_time?: string | null;
	/** If applicable, the date when the contact was deleted. */
	deleted_at?: string | null;
};

export type ConstantContactBulkCampaignSummary = {
	/** The ID that uniquely identifies the campaign. */
	campaign_id?: string | null;
	/** The name to associate with this campaign. */
	campaign_name?: string | null;
	/** The date that the campaign was last sent. */
	last_sent_date?: string | null;
	/** The total number of times each unique contact interacted with a tracked SMS campaign activity. */
	unique_counts?: ConstantContactUniqueSmsCounts | null;
	/** The campaign type. */
	campaign_type?: string | null;
};

export type ConstantContactBulkEmailCampaignSummariesPage = {
	/** Lists and provides details about each bulk email campaign activity including total unique counts for tracked activities. */
	bulk_email_campaign_summaries?: Array<ConstantContactBulkEmailCampaignSummary> | null;
	/** Lists aggregate percents for `click`, `open`, `did_not_open`, `bounce`, and `unsubscribe` activities for all campaigns included on a page of results. */
	aggregate_percents?: ConstantContactBulkEmailCampaignSummariesPercents | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactBulkEmailCampaignSummariesPercents = {
	/** Aggregated click rate for campaigns on the current page. */
	click?: number | null;
	/** Aggregated open rate for campaigns on the current page. */
	open?: number | null;
	/** Aggregated did-not-open rate for campaigns on the current page. */
	did_not_open?: number | null;
	/** Aggregated bounce rate for campaigns on the current page. */
	bounce?: number | null;
	/** Aggregated unsubscribe (optout) rate for campaigns on the current page. */
	unsubscribe?: number | null;
};

export type ConstantContactBulkEmailCampaignSummary = {
	/** The ID that uniquely identifies an email campaign. */
	campaign_id?: string | null;
	/** Identifies the email campaign type. */
	campaign_type?: string | null;
	/** The date and time that the email campaign was last sent. */
	last_sent_date?: string | null;
	/** The total number of times each unique contact interacted with a tracked email campaign activity. */
	unique_counts?: ConstantContactUniqueEmailCounts | null;
};

export type ConstantContactBulkSmsCampaignSummariesPercents = {
	/** The aggregated SMS delivery rate for all campaigns on the current results page. */
	deliver?: number | null;
	/** The aggregated click rate for all campaigns on the current results page. */
	click?: number | null;
	/** The aggregated bounce rate for all campaigns on the current results page. */
	bounce?: number | null;
	/** The aggregated unsubscribe (opt-out) rate for all campaigns on the current results page. */
	unsubscribe?: number | null;
};

export type ConstantContactCampaignActivityStatsQueryResultEmail = {
	/** Array of errors indicating any partial failures in the query */
	errors?: Array<ConstantContactStatsError> | null;
	/** An array of results containing statistics for each requested campaign activity */
	results?: Array<ConstantContactCampaignActivityStatsResultGenericStatsEmailActivity> | null;
};

export type ConstantContactCampaignActivityStatsResultGenericStatsEmailActivity =
	{
		/** The unique ID used to identify the campaign (UUID). */
		campaign_id?: string | null;
		/** The unique ID used to identify the campaign activity (UUID). */
		campaign_activity_id?: string | null;
		/** Key-value pairs of campaign activity statistics. */
		stats?: ConstantContactStatsEmailActivity | null;
		/** The time at which the campaign activity stats were last refreshed in ISO 8601 format (e.g. '2015-08-25T22:00:09.908Z'). */
		last_refresh_time?: string | null;
	};

export type ConstantContactCampaignActivitySummary = {
	/** The unique id of the activity for an e-mail campaign. */
	campaign_activity_id?: string | null;
	/** The last date at which the email was sent to this contact. */
	start_on?: string | null;
	/** The number of times the email has bounced for this contact. */
	em_bounces?: number | null;
	/** The number of times this contact has clicked a link in this email. */
	em_clicks?: number | null;
	/** The number of times this contact has forwarded this email. */
	em_forwards?: number | null;
	/** The number of times this contact has opened this email. */
	em_opens?: number | null;
	/** The number of times the email was sent to this contact. */
	em_sends?: number | null;
	/** The number of times this contact has opted out. */
	em_unsubscribes?: number | null;
};

export type ConstantContactCampaignPerformanceStats = {
	/** The campaign UUID */
	campaign_id?: string | null;
	/** The campaign name */
	campaign_name?: string | null;
	/** The last sent date-time of the campaign in ISO 8601 format (e.g. '2019-11-26T10:30:00.000Z') */
	last_send_date?: string | null;
	/** Total email opens divided by (total sends - total bounces) */
	open_rate?: number | null;
	/** Total email opens divided by (total sends - total bounces) with one decimal precision */
	open_rate_precision_one?: number | null;
	/** Total unique email opens count */
	opens?: number | null;
	/** Total email clicks divided by (total sends - total bounces) */
	click_rate?: number | null;
	/** Total clicks opens divided by (total sends - total bounces) with one decimal precision */
	click_rate_precision_one?: number | null;
	/** Total unique email clicks count */
	clicks?: number | null;
};

export type ConstantContactCampaignPerformanceStatsQueryResult = {
	/** Array of errors indicating any partial failures in the query */
	errors?: Array<ConstantContactStatsError> | null;
	/** List of top performed campaigns */
	top?: ConstantContactCampaignPerformanceStatsResult | null;
	/** List of low performed campaigns */
	bottom?: ConstantContactCampaignPerformanceStatsResult | null;
};

export type ConstantContactCampaignPerformanceStatsResult = {
	/** Array of results containing open rates sorted by highest to lowest or by lowest to highest for requested account id */
	open_rate?: Array<ConstantContactCampaignPerformanceStats> | null;
	/** Array of results containing sorted unique opens count for each requested account id */
	opens?: Array<ConstantContactCampaignPerformanceStats> | null;
	/** Array of results containing click rates sorted by highest to lowest or by lowest to highest for requested account id */
	click_rate?: Array<ConstantContactCampaignPerformanceStats> | null;
	/** Array of results containing sorted unique opens count for each requested account id */
	clicks?: Array<ConstantContactCampaignPerformanceStats> | null;
};

export type ConstantContactCampaignStatsQueryResultEmail = {
	/** An array of errors indicating any partial failures in the query. */
	errors?: Array<ConstantContactStatsError> | null;
	/** An array of results listing statistics for each requested <code>campaign_id</code>. */
	results?: Array<ConstantContactCampaignStatsResultGenericStatsEmailPercentsEmail> | null;
};

export type ConstantContactCampaignStatsResultGenericStatsEmailPercentsEmail = {
	/** The ID that uniquely identifies the campaign (UUID). */
	campaign_id?: string | null;
	/** Key-value pairs of campaign related statistics. */
	stats?: ConstantContactStatsEmail | null;
	/** Key-value pairs of campaign related percentages. */
	percents?: ConstantContactPercentsEmail | null;
	/** The date and time that the campaign stats were last refreshed. */
	last_refresh_time?: string | null;
};

export type ConstantContactClicksTrackingActivitiesPage = {
	/** The list of click tracking activities */
	tracking_activities?: Array<ConstantContactClicksTrackingActivity> | null;
	/** HAL property that contains next link if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactClicksTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies the email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of report tracking activity that is associated with the specified <code>campaign_activity_id</code>. */
	tracking_activity_type?: string | null;
	/** The email address used to send the email campaign activity to a contact. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The type of device that the contact was using when they clicked the URL link for the email campaign activity. */
	device_type?: string | null;
	/** The ID used to uniquely identify the URL link. */
	url_id?: string | null;
	/** The text used for the URL link. */
	link_url?: string | null;
	/** The date and time that the contact clicked the specified URL link for the email campaign activity. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

export type ConstantContactCompanyLogo = {
	/** The internal URL used to get the company logo image file hosted locally in your account's MyLibrary. */
	url?: string | null;
	/** The external URL used to get the company logo image file that is hosted on an external website. */
	external_url?: string | null;
	/** The internal ID used to identify the image hosted in your account's MyLibrary. */
	internal_id?: string | null;
};

/** A combination of account information and connection status for an established social network connection. */
export type ConstantContactConnectionDto = {
	/** Account information for this connection. */
	account_info?: ConstantContactAccountInfoDto | null;
	/** Status details for this connection. */
	connection_status?: ConstantContactConnectionStatusDto | null;
};

/** A wrapper containing the list of established social network connections for a given Constant Contact account. */
export type ConstantContactConnectionResponseDto = {
	/** List of established social network connections for the account. */
	connections?: Array<ConstantContactConnectionDto> | null;
};

/** Data indicating the status of a social network connection's integration. */
export type ConstantContactConnectionStatusDto = {
	/** A message indicating that there was an unexpected error accessing the social network account. */
	error?: string | null;
	/** <code>true</code> if the integration has an authorization token for this social network account. */
	has_token?: boolean | null;
	/** A user is considered active if the user has any connected profiles for the social network account. */
	is_active_user?: boolean | null;
	/** Whether this social network account or the Constant Contact application is currently rate-limited by the social network provider. */
	rate_limited?: boolean | null;
	/** The status returned from the given network's API when retrieving the account. This is typically only set when <code>error</code> is set. */
	status?: number | null;
	/** Whether the token associated with this user's social account integration has the scopes necessary to use Constant Contact social functionality. */
	token_has_scopes?: boolean | null;
	/** <code>true</code> if the token for this social network is currently valid and can be successfully used to fetch data from the network. */
	token_is_valid?: boolean | null;
};

export type ConstantContactContactCampaignActivitiesSummary = {
	/** Unique id of the contact that will have their activity summarized. */
	contact_id?: string | null;
	/** A summary of all the actions for a contact. */
	campaign_activities?: Array<ConstantContactCampaignActivitySummary> | null;
	/** The next link if more summaries of activities are available. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactContactCreateOrUpdateResponse = {
	/** The unique identifier for the contact that the V3 API created or updated. */
	contact_id?: string | null;
	/** Identifies if the V3 API created a new contact or updated an existing contact. */
	action?: string | null;
};

/** Custom fields allow Constant Contact users to add custom content to a contact that can be used to personalize emails in addition to the standard set of variables available for email personalization. */
export type ConstantContactContactCustomField = {
	/** The custom field's unique ID */
	custom_field_id?: string | null;
	/** The custom field value. */
	value?: string | null;
	/** For <code>>multi_select</code> and <code>single_select</code> data types, the ID that uniquely identifies the choice associated with a the custom field. */
	choice_ids?: Array<string> | null;
};

export type ConstantContactContactDto = {
	/** The create time of the event. */
	create_time?: string | null;
	/** The email address to use to when replying to email, as well as the email that receives SO notifications. */
	email_address?: string | null;
	/** The email address to use for sending confirmation emails. */
	from_email_address?: string | null;
	/** The time the event was last modified. ISO format */
	last_update_time?: string | null;
	/** The contact name to associate with the event. */
	name?: string | null;
	/** The organization name to associate with the event. */
	organization_name?: string | null;
	/** The phone number to associate with the event. */
	phone_number?: string | null;
};

export type ConstantContactContactList = {
	/** Unique ID for the contact list */
	list_id?: string | null;
	/** The name given to the contact list */
	name?: string | null;
	/** Text describing the list. */
	description?: string | null;
	/** Identifies whether or not the account has favorited the contact list. */
	favorite?: boolean | null;
	/** System generated date and time that the resource was created, in ISO-8601 format. */
	created_at?: string | null;
	/** Date and time that the list was last updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
	/** If the list was deleted, this property shows the date and time it was deleted, in ISO-8601 format. System generated. */
	deleted_at?: string | null;
	/** The total number of contacts that are members in a list. Does not apply to segment type lists. */
	membership_count?: number | null;
};

export type ConstantContactContactListArray = {
	lists?: Array<ConstantContactContactList> | null;
	/** The total number of contact lists. */
	lists_count?: number | null;
	_links?: ConstantContactPagingLinks | null;
};

export type ConstantContactContactListPutPost = {
	/** Unique ID for the contact list */
	list_id?: string | null;
	/** The name given to the contact list */
	name?: string | null;
	/** Text describing the list. */
	description?: string | null;
	/** Identifies whether or not the account has favorited the contact list. */
	favorite?: boolean | null;
	/** System generated date and time that the resource was created, in ISO-8601 format. */
	created_at?: string | null;
	/** Date and time that the list was last updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
	/** If the list was deleted, this property shows the date and time it was deleted, in ISO-8601 format. System generated. */
	deleted_at?: string | null;
};

/** The average click and open rates for a provided contact. The basic information provided is contact id, open rate, click rate, and emails included in the calculation. */
export type ConstantContactContactOpenAndClickRates = {
	/** The unique ID of the contact for which the report is being generated. */
	contact_id?: string | null;
	/** The number of activities included in the calculation. */
	included_activities_count?: number | null;
	/** The average rate the contact opened emails sent to them. */
	average_open_rate?: number | null;
	/** The average rate the contact clicked on links in emails sent to them. */
	average_click_rate?: number | null;
};

/** Use this endpoint to retrieve (GET), update (PUT), or DELETE an existing contact resource specified using the <code>contact_id</code> path parameter. */
export type ConstantContactContactResource = {
	/** Unique ID for each contact resource */
	contact_id?: string | null;
	email_address?: ConstantContactEmailAddress | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The job title of the contact. */
	job_title?: string | null;
	/** The name of the company where the contact works. */
	company_name?: string | null;
	/** The month value for the contact's birthday. Valid values are from 1 through 12. You must use this property with <code>birthday_month</code>. */
	birthday_month?: number | null;
	/** The day value for the contact's birthday. Valid values are from 1 through 12. You must use this property with <code>birthday_day</code>. */
	birthday_day?: number | null;
	/** The anniversary date for the contact. For example, this value could be the date when the contact first became a customer of an organization in Constant Contact. Valid date formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D,M-D-YYYY, or M-DD-YYYY. */
	anniversary?: string | null;
	/** Identifies who last updated the contact; valid values are <code>Contact</code> or <code>Account</code>. */
	update_source?: string | null;
	/** Describes who added the contact; valid values are <code>Contact</code> or <code>Account</code>. Your integration must accurately identify <code>create_source</code> for compliance reasons; value is set when contact is created. */
	create_source?: string | null;
	/** System generated date and time that the resource was created, in ISO-8601 format. */
	created_at?: string | null;
	/** System generated date and time that the contact was last updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** For deleted contacts (<code>email_address</code> contains <code>opt_out_source</code> and <code>opt_out_date</code>), shows the date of deletion. */
	deleted_at?: string | null;
	/** Array of up to 25 <code>custom_field</code> subresources. */
	custom_fields?: Array<ConstantContactContactCustomField> | null;
	/** Array of up to 3 <code>phone_numbers</code> subresources. */
	phone_numbers?: Array<ConstantContactPhoneNumber> | null;
	/** Array of up to 3 <code>street_addresses</code> subresources. */
	street_addresses?: Array<ConstantContactStreetAddress> | null;
	/** Array of up to 50 <code>list_ids</code> to which the contact is subscribed. */
	list_memberships?: Array<string> | null;
	/** Array of tags (<code>tag_id</code>) assigned to the contact, up to a maximum of 50. */
	taggings?: Array<string> | null;
	/** An array of notes about the contact listed by most recent note first. */
	notes?: Array<ConstantContactNote> | null;
	/** Includes SMS channel and consent details. */
	sms_channel?: {
		/** The unique ID that identifies an SMS channel. */
		sms_channel_id?: string | null;
		/** The phone number of the SMS-capable phone, which does not include the country code. */
		sms_address?: string | null;
		/** The dial code used for the SMS-capable phone. For example, the dial code for the United States is <code>1</code>. */
		dial_code?: string | null;
		/** The two character ISO country code used for the SMS-capable phone. For example, the country code for the United States is <code>US</code>. */
		country_code?: string | null;
		/** Identifies who last updated SMS details for the contact. Valid values are Contact or Account */
		update_source?: string | null;
		/** Identifies who added SMS details for the contact. The value is set when you create SMS details for the contact. Valid values are <code>Contact</code> or <code>Account</code>. */
		create_source?: string | null;
		/** Identifies SMS channel consent details such as the current permission status for the SMS channel and opt-in date. */
		sms_channel_consents?: Array<ConstantContactSmsChannelConsentDetails> | null;
	} | null;
};

/** A page of tracking activities for a contact that can include sends, opens, clicks, bounces, opt-outs and forwards to a friend. If it exists, a link to the next page of tracking activities is provided. */
export type ConstantContactContactTrackingActivitiesPage = {
	/** The list of contact tracking activities in descending date order. */
	tracking_activities?: Array<ConstantContactContactTrackingActivity> | null;
	/** The next link if more contact tracking activities are available. */
	_links?: ConstantContactReportingLinks | null;
};

/** The base contact tracking activity representing sends, opt-outs and forwards to a friend. The basic information provided includes the campaign activity ID, tracking activity type, and time the tracking activity occurred. */
export type ConstantContactContactTrackingActivity = {
	/** The contact ID. */
	contact_id?: string | null;
	/** The unique ID of the activity for an e-mail campaign. */
	campaign_activity_id?: string | null;
	/** The time the tracking activity occurred */
	created_time?: string | null;
	/** The types of the tracking activities included in the request. For example, sends, opens, clicks, bounces, opt-outs, or forwards. */
	tracking_activity_type?: string | null;
	/** The campaign activity name. */
	campaign_activity_name?: string | null;
};

/** The cross-referenced pair of V3 API <code>list_id</code> and V2 API <code>sequence_id</code> for a list. Response is sorted ascending by <code>sequence_id</code>. */
export type ConstantContactContactXref = {
	/** The V2 API contact unique identifier */
	sequence_id?: string | null;
	/** The V3 API contact unique identifier */
	contact_id?: string | null;
};

export type ConstantContactContactXrefs = {
	/** An array of cross-referenced V3 API <code>contact_id</code> and V2 API <code>sequence_id</code> values. Response is sorted ascending by <code>sequence_id</code>. */
	xrefs?: Array<ConstantContactContactXref> | null;
};

/** Use this endpoint to retrieve (GET) a collection of existing contacts, or to create (POST) a new contact. */
export type ConstantContactContacts = {
	contacts?: Array<ConstantContactContactResource> | null;
	/** Total number of contacts in the response. */
	contacts_count?: number | null;
	_links?: ConstantContactPagingLinks | null;
	/** If you use the <code>segment_id</code> query parameter to filter results based on a segment, this property indicates that the V3 API accepted your request and is still processing it. */
	status?: string | null;
};

export type ConstantContactContactsCounts = {
	/** Total number of contacts for the account. */
	total?: number | null;
	/** Total number of contacts explicitly confirmed. Consent is obtained when you explicitly ask your potential contacts for permission to send the email (for example, using a sign-up form) and they agree. After you obtain express consent, it is good forever or until the contact opts out. */
	explicit?: number | null;
	/** Total number of contacts implicitly confirmed. Consent is inferred based on actions, such as having an existing business relationship (making a purchase or donation, for example). In order to maintain implied consent to comply with CASL a contact must take a business action with you at least… */
	implicit?: number | null;
	/** Total number of contacts pending confirmation. Consent is requested and pending confirmation from the contact. */
	pending?: number | null;
	/** Total number of unsubscribed contacts. Consent is revoked when a contact has unsubscribed. */
	unsubscribed?: number | null;
	/** Total number of newly subscribed contacts. */
	new_subscriber?: number | null;
};

export type ConstantContactCorrelationMetadataDto = {
	/** Automation flow identifier */
	automation_flow_id?: string | null;
	/** Automation template identifier */
	automation_template_id?: string | null;
	/** Automation campaign identifier */
	campaign_id?: string | null;
};

export type ConstantContactCrossReference = {
	/** Identifies an email campaign in the V2 API. */
	v2_email_campaign_id?: string | null;
	/** <p>Identifies a campaign in the V3 API. In the V3 API, each campaign contains one or more activities. For more information, see <a href="/api_guide/v3_v2_email_campaign_deltas.html" target_"blank">V3 Email Campaign Resource Changes<a/>.<p> */
	campaign_id?: string | null;
	/** <p>Identifies a campaign activity in the V3 API. In the V3 API, each campaign contains one or more activities. Email type activities represent the detailed information in an email and contain properties like <code>from_email</code> and <code>from_name</code>. For more information, see <a… */
	campaign_activity_id?: string | null;
};

export type ConstantContactCrossReferenceResponse = {
	/** An array of objects that contain a <code>v2_email_campaign_id</code> cross-referenced with a V3 <code>campaign_id</code> and a V3 <code>campaign_activity_id</code> value. */
	xrefs?: Array<ConstantContactCrossReference> | null;
};

/** Custom fields details. */
export type ConstantContactCustomField = {
	/** The system generated ID that uniquely identifies a <code>custom_field</code>. */
	custom_field_id?: string | null;
	/** The custom field name to display in the UI (free-form text). */
	label?: string | null;
	/** The unique custom field name constructed from the label by replacing blanks with underscores. */
	name?: string | null;
	/** The data value type the custom field accepts. */
	type?: string | null;
	metadata?: ConstantContactCustomFieldMetadata | null;
	/** For <code>datetime</code> data types, this is the version number associated with the custom field. */
	version?: number | null;
	/** Choices available for <code>single_select</code> and <code>multi_select</code> type custom fields. The maximum number of elements for <code>radio</code> or <code>checkbox</code> display types is 20. Maximum number of elements for a <code>dropdown</code> is 100. */
	choices?: Array<ConstantContactCustomFieldChoice> | null;
	/** System generated date and time that the resource was updated, in ISO-8601 format. */
	updated_at?: string | null;
	/** Date and time that the resource was created, in ISO-8601 format. System generated. */
	created_at?: string | null;
};

/** Custom fields <code>single_select</code> and <code>multi_select</code> settings. */
export type ConstantContactCustomFieldChoice = {
	/** The ID that uniquely identifies a custom field. */
	custom_field_id?: string | null;
	/** The ID that uniquely identifies the choice identifier. */
	choice_id?: number | null;
	/** Label to display for the choice on the user interface. */
	choice_label?: string | null;
	/** Stores the order for displaying a list of choices. */
	display_order?: number | null;
	/** Date and time that the record was created, in ISO-8601 format. System generated. */
	created_at?: string | null;
	/** Date and time that the record was updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
	/** Date the choice was deleted, in ISO-8601 format. System generated. */
	deleted_at?: string | null;
};

/** Additional details about a custom field in JSON format. */
export type ConstantContactCustomFieldMetadata = {
	/** Determines how Constant Contact renders a <code>single_select</code> or <code> multi_select</code> field. */
	display_type?: string | null;
	/** For type <code>number</code>, determines if a value can be negative. By default, this value is false for the type <code>number</code>. */
	allow_negative?: boolean | null;
	/** For types <code>number</code> and <code>currency</code>, determines the number of decimal places possible in the value. */
	decimal_places?: number | null;
	/** For type <code>currency</code>, specifies the three-letter currency code to assign. */
	currency_code?: string | null;
	/** For types <code>number</code> and <code>currency</code>, determines whether the custom field should store only whole numbers (integers) without decimal values. If the <code>integer</code> is set to <code>false</code>, the <code>decimal_places</code> must be between 1 and 4. */
	integer?: boolean | null;
	/** Specifies the display format for date fields in the user interface. If not specified for a date type field, defaults to <code>YYYY-MM-DD</code> format. Valid only for version 2 type dates (values are stored as actual dates to support date comparisons and validations). */
	display_format?: string | null;
};

export type ConstantContactCustomFields = {
	custom_fields?: Array<ConstantContactCustomField> | null;
	_links?: ConstantContactPagingLinks | null;
};

export type ConstantContactCustomer = {
	/** Email addresses that are associated with the Constant Contact account owner. */
	contact_email?: string | null;
	/** The account owner's contact phone number (up to 25 characters in length). */
	contact_phone?: string | null;
	/** The uppercase two-letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> representing the organization's country. */
	country_code?: string | null;
	/** The readOnly encoded account ID that uniquely identifies the account. */
	encoded_account_id?: string | null;
	/** The encoded partner id that identifies which Constant Contact partner provisioned the account. */
	encoded_partner_id?: string | null;
	/** The account owner's first name. */
	first_name?: string | null;
	/** The account owner's last name. */
	last_name?: string | null;
	/** The name of the organization that is associated with this account. */
	organization_name?: string | null;
	/** The phone number of the organization that is associated with this account. */
	organization_phone?: string | null;
	/** The uppercase two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's state. This property is required if the <code>country_code</code> is US (United States). */
	state_code?: string | null;
	/** The time zone that is automatically set based on the <code>state_code</code> setting; as defined in the IANA time-zone database (see http://www.iana.org/time-zones). */
	time_zone_id?: string | null;
	/** The organization's website URL. */
	website?: string | null;
	physical_address?: {
		/** Line 1 of the organization's street address. */
		address_line1?: string | null;
		/** Line 2 of the organization's street address. */
		address_line2?: string | null;
		/** Line 3 of the organization's street address. */
		address_line3?: string | null;
		/** The city where the organization is located. */
		city?: string | null;
		/** The two letter ISO 3166-1 code for the organization's state and only used if the <code>country_code</code> is <code>US</code> or <code>CA</code>. If not, exclude this property from the request body. */
		state_code?: string | null;
		/** Use if the state where the organization is physically located is not in the United States or Canada. If <code>country_code</code> is <code>US</code> or <code>CA</code>, exclude this property from the request body. */
		state_name?: string | null;
		/** The postal code address (ZIP code) of the organization. This property is required if the <code>state_code</code> is <code>US</code> or <code>CA</code>, otherwise exclude this property from the request body. */
		postal_code?: string | null;
		/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
		country_code?: string | null;
	} | null;
	/** Used to include an existing company logo in the response body. If a company logo does not exist, nothing is returned in the response body. This property is optional. */
	company_logo?: ConstantContactCompanyLogo | null;
};

export type ConstantContactCustomerPut = {
	/** The confirmed email address that is associated with the account owner. */
	contact_email?: string | null;
	/** The account owner's contact phone number (up to 25 characters in length). */
	contact_phone?: string | null;
	/** The two-letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> representing the organization's country. */
	country_code?: string | null;
	/** The read only encoded account ID that uniquely identifies the account. */
	encoded_account_id?: string | null;
	/** The account owner's first name. */
	first_name?: string | null;
	/** The account owner's last name. */
	last_name?: string | null;
	/** The name of the organization that is associated with this account. */
	organization_name?: string | null;
	/** The phone number of the organization that is associated with this account. */
	organization_phone?: string | null;
	/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> used to specify the state to associate with the account. This property is required if the <code>country_code</code> is US (United States). */
	state_code?: string | null;
	/** The time zone to use for the account; as defined in the IANA time-zone database (see http://www.iana.org/time-zones). */
	time_zone_id?: string | null;
	/** The organization's website URL. */
	website?: string | null;
};

export type ConstantContactDetailedRegistrationDto = {
	/** The unique ID used to identify an event registration. */
	registration_id?: string | null;
	/** The unique ID used to identify a contact. */
	contact_id?: string | null;
	/** The total number of tickets assigned to a given <code>registration_id</code>. */
	checkedIn_tickets?: number | null;
	/** Provides the status of eligible checkin tickets. */
	checkin_status?: string | null;
	/** The total number of tickets eligible for checkin. */
	eligible_checkin_tickets?: number | null;
	/** The event registration date, in ISO format. */
	registration_date?: string | null;
	/** Provides the current registration status; <code>REGISTERED</code>, <code>PENDING</code>, <code>CANCELED</code>, <code>EXPIRED</code>, <code>IN_PROGRESS</code>, <code>FAILED</code>. */
	registration_status?: string | null;
	/** Determines if the physical tickets should display or not display. */
	display_physical_tickets?: boolean | null;
	contact?: Array<ConstantContactSimpleFieldDto> | null;
	tickets?: Array<ConstantContactRegistrationTicketDto> | null;
	order_summary?: ConstantContactOrderDetailsDto | null;
};

export type ConstantContactDidNotOpensTrackingActivitiesPage = {
	/** Lists contacts that did not open the specified <code>campaign_activity_id</code>. */
	tracking_activities?: Array<ConstantContactDidNotOpensTrackingActivity> | null;
	/** HAL property that contains the next link, if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactDidNotOpensTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies an email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of tracking activity that is associated with this <code>campaign_activity_id</code> and used for reporting purposes. */
	tracking_activity_type?: string | null;
	/** The email address used to send the email campaign activity to a contact. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The date and time that the contact was sent the email campaign activity. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

/** A contact subresource describing the contact's email address. */
export type ConstantContactEmailAddress = {
	/** The email address of the contact. The email address must be unique for each contact. */
	address?: string | null;
	/** Identifies the type of permission that the Constant Contact account has to send email to the contact. Types of permission: explicit, implicit, not_set, pending_confirmation, temp_hold, unsubscribed. */
	permission_to_send?: string | null;
	/** Date and time that the email_address was created, in ISO-8601 format. System generated. */
	created_at?: string | null;
	/** Date and time that the email_address was last updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
	/** Describes who opted-in the email_address; valid values are Contact or Account. Your integration must accurately identify <code>opt_in_source</code> for compliance reasons; value is set on POST, and is read-only going forward. */
	opt_in_source?: string | null;
	/** Date and time that the email_address was opted-in to receive email from the account, in ISO-8601 format. System generated. */
	opt_in_date?: string | null;
	/** Describes the source of the unsubscribed/opt-out action: either Account or Contact. If the Contact opted-out, then the account cannot send any campaigns to this contact until the contact opts back in. If the Account, then the account can add the contact back to any lists and send to them.… */
	opt_out_source?: string | null;
	/** Date and time that the contact unsubscribed/opted-out of receiving email from the account, in ISO-8601 format. Displayed only if contact has been unsubscribed/opt-out. System generated. */
	opt_out_date?: string | null;
	/** The reason, as provided by the contact, that they unsubscribed/opted-out of receiving email campaigns. */
	opt_out_reason?: string | null;
	/** Indicates if the contact confirmed their email address after they subscribed to receive emails. Possible values: pending, confirmed, off. */
	confirm_status?: string | null;
};

export type ConstantContactEmailCampaign = {
	/** Lists the role and unique activity ID of each campaign activity that is associated with an Email Campaign. */
	campaign_activities?: Array<ConstantContactActivityReference> | null;
	/** The unique ID used to identify the email campaign (UUID format). */
	campaign_id?: string | null;
	/** The system generated date and time that this email campaign was created. This string is readonly and is in ISO-8601 format. */
	created_at?: string | null;
	/** The current status of the email campaign. Valid values are: <ul> <li>Draft — An email campaign that you have created but have not sent to contacts.</li> <li>Scheduled — An email campaign that you have scheduled for Constant Contact to send to contacts.</li> <li>Executing — An email campaign that… */
	current_status?: string | null;
	/** The descriptive name the user provides to identify this campaign. Campaign names must be unique for each account ID. */
	name?: string | null;
	/** Identifies the type of campaign that you select when creating the campaign. Newsletter and Custom Code email campaigns are the primary types. */
	type?: string | null;
	/** The code used to identify the email campaign `type`. <ul> <li> 1 (Default) </li> <li> 2 (Bulk Email) </li> <li> 10 (Newsletter) </li> <li> 11 (Announcement) </li> <li> 12 (Product/Service News) </li> <li> 14 (Business Letter) </li> <li> 15 (Card) </li> <li> 16 (Press release)</li> <li> 17… */
	type_code?: number | null;
	/** The system generated date and time showing when the campaign was last updated. This string is read only and is in ISO-8601 format. */
	updated_at?: string | null;
};

export type ConstantContactEmailCampaignActivity = {
	/** Identifies a campaign activity in the V3 API. */
	campaign_activity_id?: string | null;
	/** Identifies a campaign in the V3 API. */
	campaign_id?: string | null;
	/** The purpose of the individual campaign activity in the larger email campaign effort. Valid values are: <ul> <li>primary_email — The main email marketing campaign that you send to contacts. The <code>primary_email</code> contains the complete email content.</li> <li>permalink — A permanent link… */
	role?: string | null;
	/** The contacts that Constant Contact sends the email campaign activity to as an array of contact <code>list_id</code> values. You cannot use contact lists and segments at the same time in an email campaign activity. */
	contact_list_ids?: Array<string> | null;
	/** The contacts that Constant Contact sends the email campaign activity to as an array containing a single <code>segment_id</code> value. Only <code>format_type</code> 3, 4, and 5 email campaign activities support segments. You cannot use contact lists and segments at the same time in an email… */
	segment_ids?: Array<number> | null;
	/** The current status of the email campaign activity. Valid values are: <ul> <li>DRAFT — An email campaign activity that you have created but have not sent to contacts.</li> <li>SCHEDULED — An email campaign activity that you have scheduled for Constant Contact to send to contacts.</li>… */
	current_status?: string | null;
	/** Identifies the type of email format. Valid values are: <ul> <li>1 - A legacy custom code email created using the V2 API, the V3 API, or the legacy UI HTML editor.</li> <li>2 - An email created using the second generation email editor UI.</li> <li>3 - An email created using the third generation… */
	format_type?: number | null;
	/** The email "From Email" field for the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
	from_email?: string | null;
	/** The email "From Name" field for the email campaign activity. */
	from_name?: string | null;
	/** The email "Reply To Email" field for the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
	reply_to_email?: string | null;
	/** The email "Subject" field for the email campaign activity. */
	subject?: string | null;
	/** The HTML or XHTML content for the email campaign activity. Only <code>format_type</code> 1 and 5 (legacy custom code emails or modern custom code emails) can contain <code>html_content</code>. */
	html_content?: string | null;
	/** The permanent link to a web accessible version of the email campaign content without any personalized email information. The permalink URL becomes accessible after you send an email campaign to contacts. */
	permalink_url?: string | null;
	/** The email preheader for the email campaign activity. Only <code>format_type</code> 3, 4, and 5 email campaign activities use the preheader property. */
	preheader?: string | null;
	/** The physical address of the organization that is sending the email campaign. Constant Contact displays this information to contacts in the email message footer. */
	physical_address_in_footer?: ConstantContactEmailPhysicalAddress | null;
	/** Identifies the email document used in an email editor (format_type 4) email campaign. */
	document_id?: string | null;
	/** Identifies the source of the campaign if it was created by a platform external to Constant Contact. */
	external_source_type?: string | null;
	/** URL of the source asset in the external platform. */
	external_source_url?: string | null;
	/** An object that contains optional properties for legacy format type emails (<code>format_type</code> 1 and 2). If you attempt to add a property that does apply to the email <code>format_type</code>, the API will ignore the property. */
	document_properties?: {
		/** Contains style sheet elements for XHTML letter format emails. This property applies only to <code>format_type</code> 1. */
		style_content?: string | null;
		/** Email message format. Valid values are <code>HTML</code> and <code>XHTML</code>. By default, the value is <code>HTML</code>. For more information, see the <a href="http://www.constantcontact.com/display_media.jsp?id=87" target="_blank">Advanced Editor User's Guide</a>. This property applies only… */
		letter_format?: string | null;
		/** The greeting used in the email message. This property applies only to <code>format_type</code> 1. */
		greeting_salutation?: string | null;
		/** The type of name the campaign uses to greet the contact. Valid values are <code>F</code> (First Name), <code>L</code> (Last Name), <code>B</code> (First and Last Name), or <code>N</code> (No greeting). By default, the value is <code>N</code>. This property applies only to <code>format_type</code> 1. */
		greeting_name_type?: string | null;
		/** A fallback text string the campaign uses to greet the contact when the <code>greeting_name_type</code> is not available or set to <code>N</code>. This property applies only to <code>format_type</code> 1. */
		greeting_secondary?: string | null;
		/** If <code>true</code>, the email footer includes a link for subscribing to the list. If <code>false</code>, the message footer does not include a link for subscribing to the list. By default, the value is <code>false</code>. This property applies only to <code>format_type</code> 1. */
		subscribe_link_enabled?: string | null;
		/** The text displayed as the name for the subscribe link in the email footer. This property applies only to <code>format_type</code> 1. */
		subscribe_link_name?: string | null;
		/** Contains the text content that Constant Contact displays to contacts when their email client cannot display HTML email. If you do not specify text content, Constant Contact displays "Greetings!" as the text content. This property applies only to <code>format_type</code> 1. */
		text_content?: string | null;
		/** If <code>true</code>, Constant Contact displays your <code>permission_reminder</code> message to contacts at top of the email. If <code>false</code>, Constant Contact does not display the message. By default, the value is <code>false</code>. This property applies to <code>format_type</code> 1 and 2. */
		permission_reminder_enabled?: string | null;
		/** The message text Constant Contact displays at the top of the email message to remind users that they are subscribed to an email list. This property applies to <code>format_type</code> 1 and 2. */
		permission_reminder?: string | null;
		/** If <code>true</code>, Constant Contact displays the view as web page email message. If <code>false</code> Constant Contact does not display the message. By default, the value is <code>false</code>. This property applies to <code>format_type</code> 1 and 2. */
		view_as_webpage_enabled?: string | null;
		/** The text Constant Contact displays before the view as web page link at the top of the email. This property applies to <code>format_type</code> 1 and 2. */
		view_as_webpage_text?: string | null;
		/** The name of the link that users can click to view the email as a web page. This property applies to <code>format_type</code> 1 and 2. */
		view_as_webpage_link_name?: string | null;
		/** If <code>true</code>, when the user forwards an email message the footer includes a link for subscribing to the list. If <code>false</code>, when a user forwards an email message the footer does not include a link for subscribing to the list. By default, the value is <code>false</code>. This… */
		forward_email_link_enabled?: string | null;
		/** The text displayed as the name for the forward email link in the footer when a user forwards an email. This property applies to <code>format_type</code> 1 and 2. */
		forward_email_link_name?: string | null;
	} | null;
};

export type ConstantContactEmailCampaignActivityPreview = {
	/** The unique ID for an email campaign activity. */
	campaign_activity_id?: string | null;
	/** The "from email" email header for the email campaign activity. */
	from_email?: string | null;
	/** The "from name" email header for the email campaign activity. */
	from_name?: string | null;
	/** The email preheader for the email campaign activity. Only <code>format_type</code> 3, 4, and 5 email campaign activities use the preheader property. */
	preheader?: string | null;
	/** An HTML preview of the email campaign activity. */
	preview_html_content?: string | null;
	/** A plain text preview of the email campaign activity. */
	preview_text_content?: string | null;
	/** The email "Reply To Email" field for the email campaign activity. */
	reply_to_email?: string | null;
	/** The email "Subject" field for the email campaign activity. */
	subject?: string | null;
};

export type ConstantContactEmailCampaigns = {
	/** The unique ID used to identify the email campaign (UUID format). */
	campaign_id?: string | null;
	/** The system generated date and time that this email campaign was created. This string is readonly and is in ISO-8601 format. */
	created_at?: string | null;
	/** The current status of the email campaign. Valid values are: <ul> <li>Draft — An email campaign that you have created but have not sent to contacts.</li> <li>Scheduled — An email campaign that you have scheduled for Constant Contact to send to contacts.</li> <li>Executing — An email campaign that… */
	current_status?: string | null;
	/** The descriptive name the user provides to identify this campaign. Campaign names must be unique for each account ID. */
	name?: string | null;
	/** Identifies the type of campaign that you select when creating the campaign. Newsletter and Custom Code email campaigns are the primary types. */
	type?: string | null;
	/** The code used to identify the email campaign `type`. <ul> <li> 1 (Default) </li> <li> 2 (Bulk Email) </li> <li> 10 (Newsletter) </li> <li> 11 (Announcement) </li> <li> 12 (Product/Service News) </li> <li> 14 (Business Letter) </li> <li> 15 (Card) </li> <li> 16 (Press release)</li> <li> 17… */
	type_code?: number | null;
	/** The system generated date and time showing when the campaign was last updated. This string is read only and is in ISO-8601 format. */
	updated_at?: string | null;
};

export type ConstantContactEmailLinkClickCount = {
	/** The URL of a link in an email campaign activity. This URL is not normalized and appears the same as the URL in the email campaign activity. */
	link_url?: string | null;
	/** The ID for a unique link URL in an email campaign activity. */
	url_id?: string | null;
	/** The number of unique contacts that clicked the link. */
	unique_clicks?: number | null;
	/** If the link uses the click segmentation feature, this property contains the action that contacts trigger when they click the link. Currently the only available action is <code>add</code>, which adds contacts that click the link to a contact list. */
	list_action?: string | null;
	/** If the link uses the click segmentation feature, this property contains the contact list linked with the <code>list_action</code> property. */
	list_id?: string | null;
	/** Link tags are not currently available in email campaigns. By default, this method combines results for duplicate link URLs. Link tags will allow users to get a separate link click report for each unique <code>link_tag</code> value they use, even if URLs are not unique. */
	link_tag?: string | null;
};

export type ConstantContactEmailLinks = {
	/** The unique ID for an email campaign activity. */
	campaign_activity_id?: string | null;
	/** An array of objects that contain the contact click count and link metadata for each unique link URL in an email campaign activity. By default, this method combines results for duplicate link URLs. */
	link_click_counts?: Array<ConstantContactEmailLinkClickCount> | null;
};

export type ConstantContactEmailPhysicalAddress = {
	/** Line 1 of the organization's street address. */
	address_line1?: string | null;
	/** Line 2 of the organization's street address. */
	address_line2?: string | null;
	/** Line 3 of the organization's street address. */
	address_line3?: string | null;
	/** An optional address field for the organization. Only <code>format_type</code> 3, 4, and 5 can use this property. */
	address_optional?: string | null;
	/** The city where the organization sending the email campaign is located. */
	city?: string | null;
	/** The uppercase two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
	country_code?: string | null;
	/** The full name of the country where the organization sending the email is located. Automatically generated using the <code>country_code</code>. */
	country_name?: string | null;
	/** The name of the organization that is sending the email campaign. */
	organization_name?: string | null;
	/** The postal code address (ZIP code) of the organization. */
	postal_code?: string | null;
	/** The uppercase two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's state. This property is required if the <code>country_code</code> is US (United States). */
	state_code?: string | null;
	/** The full state name for a <code>state_code</code> that is inside the United States. Automatically generated using the <code>state_code</code>. */
	state_name?: string | null;
	/** The full state name for a <code>state_code</code> that is outside the United States. This property is not read only. */
	state_non_us_name?: string | null;
};

export type ConstantContactEmailScheduleResponse = Array<{
	/** The date when Constant Contact will send the email campaign activity to contacts in ISO-8601 format. For example, <code>2022-05-17</code> and <code>2022-05-17T16:37:59.091Z</code> are valid dates. */
	scheduled_date?: string | null;
}>;

export type ConstantContactEmailSendHistory = Array<{
	/** Uniquely identifies each send history object using the number of times that you sent the email campaign activity as a sequence starting at <code>1</code>. For example, when you send a specific email campaign activity twice this method returns an object with a <code>send_id</code> of 1 for the… */
	send_id?: number | null;
	/** The contacts lists that Constant Contact sent email campaign activity to as an array of contact <code>list_id</code> strings. */
	contact_list_ids?: Array<string> | null;
	/** The contact segments that Constant Contact sent the email campaign activity to as an array of <code>segment_id</code> integers. */
	segment_ids?: Array<number> | null;
	/** The number of contacts that Constant Contact sent this email campaign activity to. This property is specific to each send history object. When you resend an email campaign activity, Constant Contact only sends it to new contacts in the contact lists or segments you are using. */
	count?: number | null;
	/** The system generated date and time that Constant Contact sent the email campaign activity to contacts in ISO-8601 format. */
	run_date?: string | null;
	/** The send status for the email campaign activity. Valid values are: <ul> <li><code>COMPLETED</code>: Constant Contact successfully sent the email campaign activity.</li> <li><code>ERRORED</code>: Constant Contact encountered an error when sending the email campaign activity.<li> </ul> */
	send_status?: string | null;
	/** The reason why the send attempt completed or encountered an error. This method returns <code>0</code> if Constant Contact successfully sent the email campaign activity to contacts. Possible <code>reason_code</code> values are: <ul> <li>0 — Constant Contact successfully sent the email to… */
	reason_code?: number | null;
}>;

export type ConstantContactEventDto = {
	/** Provides the event description. */
	description?: string | null;
	/** The title for the event. The title does not have to be unique for an account. */
	title?: string | null;
	/** The name of the event, has to be unique for the account. */
	name?: string | null;
	/** The ID that uniquely identifies the event. */
	event_id?: string | null;
	/** The system assigned ID that uniquely identifies the event and is identical to the `event_id`. */
	campaign_id?: string | null;
	/** The date the event starts. */
	event_start?: string | null;
	/** The date the event ends. */
	event_end?: string | null;
	/** Identifies the event type. */
	event_type?: string | null;
	/** The encrypted SOId. */
	eso?: string | null;
	/** The contact information associated with the event. */
	contact?: ConstantContactContactDto | null;
	/** The time the event was created, in ISO format. Read-only. */
	create_time?: string | null;
	/** The time the event was published, in ISO format. */
	active_time?: string | null;
	/** The time the event was cancelled, in ISO format. Read-only. */
	cancelled_time?: string | null;
	/** The time the event was deleted, in ISO format. Read-only. */
	deleted_time?: string | null;
	/** The date and time the event was last modified. */
	last_update_time?: string | null;
	address?: ConstantContactAddressDto | null;
	/** The accepted currency for payments. Required for events collecting payments ['AUD','BRL','CAD','CHF','CZK','DKK','EUR','GBP','HKD','HUF','ILS','JPY','MXN','MYR','NOK','NZD','PHP','PLN','RUB','SEK','SGD','THB','TRY','TWD','USD'] */
	currency_type?: string | null;
	default_track?: ConstantContactTrackDto | null;
	/** Display or hide event contact information on the registration form and registration confirmation message. */
	display_contact_flag?: boolean | null;
	/** Display or hide the event end time on the registration form and registration confirmation message. */
	display_end_time_flag?: boolean | null;
	/** Display the event on the Event Calendar. */
	display_on_calendar_flag?: boolean | null;
	/** Display the time zone on the registration form and registration confirmation message. */
	display_time_zone_flag?: boolean | null;
	/** The event calendar URL. */
	event_calendar_url?: string | null;
	/** Includes additional event information. */
	event_metadata?: ConstantContactEventMetaDataDto | null;
	/** The short code to use for the event. */
	event_code?: string | null;
	/** List of event promotions. */
	event_promotions?: Array<ConstantContactEventPromotionDto> | null;
	event_settings?: ConstantContactEventSettingsDto | null;
	/** The event widget URL. */
	event_widget_url?: string | null;
	/** List of failed campaign activities. */
	failed_campaign_activities?: Array<string> | null;
	/** Specifies if the event is physical and/or virtual, or to be determined. */
	location_type?: string | null;
	/** If `true`, sends an email to the event owner when a registration is made. */
	notify_owner_on_reg?: boolean | null;
	/** The online meeting information for a virtual event. */
	online_meeting?: ConstantContactOnlineMeetingDto | null;
	/** The event registration URL. */
	registration_url?: string | null;
	/** Specifies the event's current status. */
	status?: string | null;
	/** The time zone where the event takes place. */
	time_zone?: string | null;
	/** The abbreviation to use to indicate the time zone where the event takes place. */
	time_zone_abbreviation?: string | null;
};

/** Provides information about the event listing. */
export type ConstantContactEventListingDto = {
	/** The unique identifier for the event. */
	event_id?: string | null;
	/** The title of the event. */
	title?: string | null;
	/** The description of the event. */
	description?: string | null;
	/** The start time of the event in UTC format. */
	start_time?: string | null;
	/** The end time of the event in UTC format. */
	end_time?: string | null;
	/** The current status of the event. */
	status?: string | null;
	/** The URL for event registration */
	registration_url?: string | null;
	/** The name of the event. */
	name?: string | null;
	/** Use to specify the type of event. */
	event_type?: string | null;
	/** Specifies if this is a physical or virtual event (of both), or if the location is to be specified in the future. */
	location_type?: string | null;
	/** The type of time zone. */
	time_zone_type?: string | null;
	address?: ConstantContactAddressDto | null;
	event_registration_summary_metrics?: ConstantContactEventRegistrationSummaryMetricDto | null;
	/** The create time of the event in UTC format. */
	create_time?: string | null;
};

export type ConstantContactEventMediaAssetDto = {
	/** Create time of the event media. ISO format. */
	create_time?: string | null;
	/** The external ID to associate with the event media. */
	external_id?: string | null;
	/** The event media URL. */
	external_url?: string | null;
	/** The internal ID for the event media. */
	internal_id?: string | null;
	/** Last time the media was modified. ISO format. */
	last_update_time?: string | null;
	/** Identifies the media type. */
	media_type?: string | null;
};

/** Additional information related to event */
export type ConstantContactEventMetaDataDto = {
	/** Specifies if the items are enabled for the event. */
	items_enabled?: boolean | null;
	/** Specifies if the event requires payment. */
	paid_event?: boolean | null;
	/** Specifies if promotion codes are enabled for the event. */
	promo_codes_enabled?: boolean | null;
};

/** Represents a promotion associated with an event. */
export type ConstantContactEventPromotionDto = {
	/** The type of associated activity */
	assoc_activity_sub_type?: string | null;
	/** The unique identifier for the campaign activity. */
	campaign_activity_id?: string | null;
	/** The unique identifier for the document. */
	document_id?: string | null;
	/** The external identifier. */
	ext_id?: string | null;
	/** Whether this is the default promotion. */
	default?: boolean | null;
};

export type ConstantContactEventRegistrationSummaryMetricDto = {
	/** The total number of registrants for the event. */
	registration_count?: number | null;
	/** The total number of tickets sold for the event. */
	ticket_sold?: number | null;
	/** The total number of items sold for the event. */
	item_sold?: number | null;
};

export type ConstantContactEventSettingsDto = {
	/** Specifies if the event is configured to require payment. */
	event_requires_payments?: boolean | null;
	/** Specifies if items exist for the event. */
	item_configured?: boolean | null;
	/** Specifies if online payment is configured for the event. */
	online_payment_configured?: boolean | null;
	/** Specifies if payment is configured for the event. */
	payment_configured?: boolean | null;
	/** Specifies if promo code is configured for the event. */
	promo_code_configured?: boolean | null;
	/** Specifies if ticketing is configured for the event */
	ticket_configured?: boolean | null;
};

export type ConstantContactForwardsTrackingActivitiesPage = {
	/** The list of contacts that forwarded the specified email campaign activity. */
	tracking_activities?: Array<ConstantContactForwardsTrackingActivity> | null;
	/** HAL property that contains the next link, if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactForwardsTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies the email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of report tracking activity that is associated with the specified <code>campaign_activity_id</code>. */
	tracking_activity_type?: string | null;
	/** The contact's email address. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The time that the contact forwarded the email campaign activity. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

/** Represents a named collection of hashtags that can be reused when creating social posts. */
export type ConstantContactHashtagGroupDto = {
	/** Unique identifier for this hashtag group. Automatically generated on creation and returned in all responses. */
	hashtag_group_id?: string | null;
	/** The human-readable name for this group. <p>This name will be sanitized before saving, which may include trimming whitespace, truncation, and/or removing invalid characters. If the sanitized name results in a blank string, it will not be able to be saved, and any create or update operation will… */
	hashtag_group_name?: string | null;
	/** The list of hashtag names for this group. <p>Hashtag <em>names</em> do not include any leading '#' character. They can only consist of alphanumeric characters and '_' (underscore). The hashtag name cannot begin or end with an underscore. Hashtag names may begin with a letter or a number, and may… */
	hashtag_names?: Array<string> | null;
};

/** Additional details about the SMS consent actions (opt-in, opt-out) in JSON format. The <code>consent_action_type</code> and the method used to add or update a contacts SMS details determines which properties are returned in the results. */
export type ConstantContactHistoryDetails = {
	/** The code representing the consent state, including <code>E</code> for optin and <code>O</code> for Optin. */
	state?: string | null;
	/** The code representing the consent source type, including <code>A</code> for Account, <code>C</code> for Contact, and <code>S</code>' for System. */
	source?: string | null;
	/** The type of SMS consent used. */
	consent_type?: string | null;
	/** The date and time that SMS engagement data was last updated, in ISO-8601 format. System generated. */
	consent_action_time?: string | null;
	/** The type of consent action provided. */
	consent_action_type?: string | null;
	/** The code representing the medium used to provide consent. Medium types include mobile device (<code>MD</code>). lead generation form(<code>LF</code>), deactivation by carrier(<code>CD</code>), import_file:(<code>FI</code>), and system (<code>SY</code>). */
	consent_medium_type?: string | null;
	/** The time that SMS consent was last updated. */
	source_consent_timestamp?: string | null;
	/** If applicable, the SMS consent number associated with the source. */
	source_sms_number?: string | null;
	/** If applicable, the advertising numeric component used to advertise to the contact.. For example, if <code>advertised_frequency</code> is set to <code> 2</code> , and <code>advertised_interval</code> is set to <code>M</code>, the contact receives advertisements twice a month. */
	advertised_frequency?: number | null;
	/** If applicable, the interval component used to advertise to the contact. For example, if <code>advertised_frequency</code> is set to <code> 2</code> , and <code>advertised_interval</code> is set to <code>M</code>, the contact receives advertisements twice a month. */
	advertised_interval?: string | null;
};

export type ConstantContactHref = {
	href?: string | null;
};

/** An image to include in a social post. */
export type ConstantContactImageDto = {
	/** Unique identifier for this image. Generated by the server on creation. */
	image_id?: string | null;
	/** The URL of the image. Each component of the URL must be appropriately encoded to avoid illegal characters. */
	url?: string | null;
};

export type ConstantContactItemDto = {
	/** The create time of the event is ISO format. */
	create_time?: string | null;
	/** Last modification time of the event. */
	last_update_time?: string | null;
	/** The unique identifier for the item. */
	item_id?: string | null;
	/** The order in which to display an item. */
	display_order?: number | null;
	/** The name of the item. */
	name?: string | null;
	/** The description of the item. */
	description?: string | null;
	/** The price per item. */
	price?: number | null;
	/** The total number of items available. */
	quantity_total?: number | null;
	/** The total number of items still available. */
	quantity_remaining?: number | null;
	/** The total number of items sold. */
	quantity_sold?: number | null;
	/** Limits the number of items per order. */
	limit_per_order?: number | null;
	/** Set to display or not to display the number of remaining items to customers. */
	show_remaining_flag?: boolean | null;
	/** Specifies if the item is currently paused from sales. */
	paused_flag?: boolean | null;
	/** Specifies if the item can be deleted. */
	deletable_flag?: boolean | null;
	/** The internal identifier for the item's image. */
	media_internal_id?: string | null;
	/** The URL to associate with the media. */
	media_url?: string | null;
	/** Specifies if the item has time-based availability. */
	time_limit_flag?: boolean | null;
	/** The start time when the item becomes available. */
	start_time?: string | null;
	/** The time that the item become unavailable. */
	end_time?: string | null;
	/** Specifies if the item is hidden from customers. */
	hidden_flag?: boolean | null;
	/** The time when the item was deleted. */
	deleted_time?: string | null;
	status_labels?: Array<ConstantContactStatusDisplayLabelDto> | null;
	attributes?: Array<ConstantContactAttributeDto> | null;
};

/** Summary information for an item. */
export type ConstantContactItemSummaryDto = {
	/** Specifies if the item is associated with the promo code. */
	associated?: boolean | null;
	/** Specifies if the item on promo code redemption displays. */
	display_item_on_promo_redemption?: boolean | null;
	/** Specifies if the item is hidden. */
	hidden_flag?: boolean | null;
	/** The unique identifier for the item. */
	item_id?: string | null;
	/** The name of the item. */
	name?: string | null;
};

export type ConstantContactLineItemDetailsDto = {
	/** The formatted amount of the line item. */
	amount?: string | null;
	/** The unformatted amount of the line item. */
	amount_unformatted?: number | null;
	/** Type of line item. */
	line_item_type?: string | null;
	/** The name of the line item. */
	name?: string | null;
};

export type ConstantContactLink = {
	href?: string | null;
};

/** HATEOAS links for navigation. Is null if no additional navigation links are available. */
export type ConstantContactLinks = {
	self?: ConstantContactHref | null;
	next?: ConstantContactHref | null;
	prev?: ConstantContactHref | null;
};

/** Paginated list of automation flow summaries */
export type ConstantContactListAutomationFlowsResponseDto = {
	/** List of automation flow summaries for the current page */
	flow_summaries?: Array<ConstantContactAutomationFlowSummaryDto> | null;
};

/** The cross-referenced pair of V3 API <code>list_id</code> and V2 API <code>sequence_id</code> for a list. Response is sorted ascending by <code>sequence_id</code>. */
export type ConstantContactListXref = {
	/** The V2 API list unique identifier */
	sequence_id?: string | null;
	/** The V3 API list unique identifier */
	list_id?: string | null;
};

export type ConstantContactListXrefs = {
	/** An array of cross-referenced V3 API <code>list_id</code> and V2 API <code>sequence_id</code> properties. Response is sorted ascending by <code>sequence_id</code>. */
	xrefs?: Array<ConstantContactListXref> | null;
};

export type ConstantContactMapOfstringAndstring = Record<string, string>;

export type ConstantContactNext = {
	/** The next link in the page, or null if there are no additional pages. */
	href?: string | null;
};

/** A note about the contact. */
export type ConstantContactNote = {
	/** The ID that uniquely identifies the note (UUID format). */
	note_id?: string | null;
	/** The date that the note was created. */
	created_at?: string | null;
	/** The content for the note. */
	content?: string | null;
};

export type ConstantContactOnlineMeetingDto = {
	/** Create time of the event. ISO format. */
	create_time?: string | null;
	enabled_flag?: boolean | null;
	instructions?: string | null;
	label?: string | null;
	/** Last modification time of the event. ISO format. */
	last_update_time?: string | null;
	/** The type of online meeting provider for the event */
	provider_type?: string | null;
	/** The URL to use for the online meeting. */
	url?: string | null;
};

export type ConstantContactOpensTrackingActivitiesPage = {
	/** Lists contacts that opened the specified <code>campaign_activity_id</code>. */
	tracking_activities?: Array<ConstantContactOpensTrackingActivity> | null;
	/** HAL property that contains the next link, if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactOpensTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies an email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of tracking activity that is associated with this <code>campaign_activity_id</code> and used for reporting purposes. */
	tracking_activity_type?: string | null;
	/** The email address used to send the email campaign activity to a contact. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The type of device that the contact used to open the email campaign activity. */
	device_type?: string | null;
	/** The date and time that the contact opened the email campaign activity. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

export type ConstantContactOptoutsTrackingActivitiesPage = {
	/** The list of opt-out tracking activities */
	tracking_activities?: Array<ConstantContactOptoutsTrackingActivity> | null;
	/** HAL property that contains the next link, if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactOptoutsTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies the email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of report tracking activity that is associated with the specified <code>campaign_activity_id</code>. */
	tracking_activity_type?: string | null;
	/** The contact's email address. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The opt-out reason, if the contact entered a reason. */
	opt_out_reason?: string | null;
	/** The time that the contact chose to opt-out from receiving future email campaign activities. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

export type ConstantContactOrderDetailsDto = {
	details?: Array<ConstantContactLineItemDetailsDto> | null;
	/** The system assigned string value used to identify the event order. */
	number?: string | null;
	/** The payment method used when the order was placed. Acceptable payment methods include; `STRIPE` and `PAYPAL`. */
	payment_method?: string | null;
	/** The event registration payment status. Acceptable values include; <code>PENDING</code>, <code>PAID</code>, <code>REFUNDED</code>, <code>CANCELLED</code>, <code>FAILED</code>, <code>CHARGED_BACK</code>, <code>PENDING</code>, <code>UNKNOWN</code. */
	payment_status?: string | null;
	/** Displays the date and time the payment was made, in ISO format. */
	payment_time?: string | null;
	/** The unique ID used to identify a payment transaction. */
	payment_transaction_id?: string | null;
	/** The URL used to access purchased tickets. */
	tickets_link?: string | null;
	/** Text that describes the event and ticket information. */
	tickets_text?: string | null;
	/** The title for the order. */
	title?: string | null;
};

export type ConstantContactPContactAddTrackingActivitiesPage = {
	/** The list of landing page contact adds tracking activities. */
	tracking_activities?: Array<ConstantContactPContactAddTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactLpreportingLinks | null;
};

export type ConstantContactPContactAddTrackingActivity = {
	/** The unique ID that identifies the contact. */
	contact_id?: string | null;
	/** The unique ID that identifies of the campaign activity to use. */
	campaign_activity_id?: string | null;
	/** The tracked activity event type. */
	tracking_activity_type?: string | null;
	/** The email address for the contact and tracking activity. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The time the tracking activity occurred. */
	created_time?: string | null;
	/** The time the Contact was deleted */
	deleted_at?: string | null;
	/** Sms channel info for this contact */
	sms_channel?: ConstantContactTrackingActivitySmsChannelDTO | null;
};

export type ConstantContactPContactClickTrackingActivitiesPage = {
	/** The list of landing page contact click tracking activities. */
	tracking_activities?: Array<ConstantContactPContactClickTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactLpreportingLinks | null;
};

export type ConstantContactPContactClickTrackingActivity = {
	/** The unique ID that identifies the contact. */
	contact_id?: string | null;
	/** The unique ID that identifies of the campaign activity to use. */
	campaign_activity_id?: string | null;
	/** The tracked activity event type. */
	tracking_activity_type?: string | null;
	/** The email address for the contact and tracking activity. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The type of device that was used to click the link. */
	device_type?: string | null;
	/** The ID used to uniquely identify the link. */
	url_id?: string | null;
	/** The URL link text. */
	link_url?: string | null;
	/** The time the tracking activity occurred. */
	created_time?: string | null;
	/** The time the Contact was deleted */
	deleted_at?: string | null;
	/** Sms channel info for this contact */
	sms_channel?: ConstantContactTrackingActivitySmsChannelDTO | null;
};

export type ConstantContactPContactOpenTrackingActivity = {
	/** The unique ID that identifies the contact. */
	contact_id?: string | null;
	/** The unique ID that identifies of the campaign activity to use. */
	campaign_activity_id?: string | null;
	/** The tracked activity event type. */
	tracking_activity_type?: string | null;
	/** The email address for the contact and tracking activity. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The type of device that was used to open the link. */
	device_type?: string | null;
	/** The time the tracking activity occurred. */
	created_time?: string | null;
	/** The time the Contact was deleted */
	deleted_at?: string | null;
	/** Sms channel info for this contact */
	sms_channel?: ConstantContactTrackingActivitySmsChannelDTO | null;
};

export type ConstantContactPContactOpensTrackingActivitiesPage = {
	/** The list of landing page contact opens tracking activities. */
	tracking_activities?: Array<ConstantContactPContactOpenTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactLpreportingLinks | null;
};

export type ConstantContactPContactSMSOptInTrackingActivitiesPage = {
	/** The list of landing page contact opt in tracking activities. */
	tracking_activities?: Array<ConstantContactPContactSMSOptInTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactLpreportingLinks | null;
};

export type ConstantContactPContactSMSOptInTrackingActivity = {
	/** The unique ID that identifies the contact. */
	contact_id?: string | null;
	/** The unique ID that identifies of the campaign activity to use. */
	campaign_activity_id?: string | null;
	/** The tracked activity event type. */
	tracking_activity_type?: string | null;
	/** The email address for the contact and tracking activity. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The time the tracking activity occurred. */
	created_time?: string | null;
	/** The time the Contact was deleted */
	deleted_at?: string | null;
	/** Sms channel info for this contact */
	sms_channel?: ConstantContactTrackingActivitySmsChannelDTO | null;
};

export type ConstantContactPContactUpdateTrackingActivitiesPage = {
	/** The list of landing page contact update tracking activities. */
	tracking_activities?: Array<ConstantContactPContactUpdateTrackingActivity> | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactLpreportingLinks | null;
};

export type ConstantContactPContactUpdateTrackingActivity = {
	/** The unique ID that identifies the contact. */
	contact_id?: string | null;
	/** The unique ID that identifies of the campaign activity to use. */
	campaign_activity_id?: string | null;
	/** The tracked activity event type. */
	tracking_activity_type?: string | null;
	/** The email address for the contact and tracking activity. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The time the tracking activity occurred. */
	created_time?: string | null;
	/** The time the Contact was deleted */
	deleted_at?: string | null;
	/** Sms channel info for this contact */
	sms_channel?: ConstantContactTrackingActivitySmsChannelDTO | null;
};

/** Pagination metadata describing the current page of results. */
export type ConstantContactPageMetadataDto = {
	/** The current 0-based page number. */
	page?: number | null;
	/** The page size (the number of results returned in this response). */
	size?: number | null;
	/** The total number of results available across all pages. */
	total_elements?: number | null;
	/** The total number of pages available based on the current page size. */
	total_pages?: number | null;
};

export type ConstantContactPagedEmailCampaignResponse = {
	_links?: ConstantContactEmailsPagingLinks | null;
	campaigns?: Array<ConstantContactEmailCampaigns> | null;
};

/** A paginated response containing a page of hashtag groups. */
export type ConstantContactPagedHashtagGroupsDto = {
	/** Pagination links for navigating through pages of results. */
	_links?: ConstantContactPagedResponseLinksDto | null;
	/** The current page of hashtag group results. */
	hashtag_groups?: Array<ConstantContactHashtagGroupDto> | null;
	/** Pagination metadata for the current response. */
	page?: ConstantContactPageMetadataDto | null;
};

/** Represents a link to a page of results. */
export type ConstantContactPagedResponseLinkRelDto = {
	/** The URI of a page of results. */
	href?: string | null;
};

/** Pagination links for navigating through pages of results. */
export type ConstantContactPagedResponseLinksDto = {
	/** Link to retrieve the next page of results. This will be absent for the last page. */
	next?: ConstantContactPagedResponseLinkRelDto | null;
};

export type ConstantContactPaginatedRegistrations = {
	_links?: ConstantContactRegistrationsLinks | null;
	/** Use to get the next page of results. */
	next_cursor?: string | null;
	/** Use to get the previous page of results. */
	prev_cursor?: string | null;
	records?: Array<ConstantContactRegistrantInformationLiteDto> | null;
	/** The total number of resulting records. */
	total_records?: number | null;
};

export type ConstantContactPaginationDtoEventListingDto = {
	/** List of events for the current page. */
	records?: Array<ConstantContactEventListingDto> | null;
	/** The total number of events across all pages. */
	total_records?: number | null;
	/** Use to get the next page of results. */
	next_cursor?: string | null;
	/** Use to get the previous page of results. */
	prev_cursor?: string | null;
	_links?: ConstantContactLinks | null;
};

export type ConstantContactPagingLinks = {
	next?: ConstantContactLink | null;
};

/** A single trigger parameter used to filter or configure the trigger (e.g., list IDs). Use parameter_value to provide a parameter value. */
export type ConstantContactParameterDto = {
	/** Comparison operator for the parameter (e.g. EQUALS, CONTAINS, NOT_EQUALS). */
	operator?: string | null;
	/** Name of the parameter (e.g., list_ids, create_source, url). */
	parameter_name?: string | null;
	/** [DEPRECATED] List of string values for the parameter when type is LIST. Supported for backwards compatibility; prefer parameter_value. */
	parameter_list_value?: Array<string> | null;
	/** [DEPRECATED] String value for the parameter when type is STRING. Supported for backwards compatibility; prefer parameter_value. */
	parameter_string_value?: string | null;
	/** The parameter value: a string or array of strings depending on type (e.g., STRING → single value, LIST → array of list IDs). Use this rather than the deprecated of parameter_string_value / parameter_list_value parameters. */
	parameter_value?:
		| string
		| Array<string>
		| Record<string, ConstantContactJsonValue>
		| null;
	/** Rule structure for RULE-type parameters (e.g., engagement level triggers). */
	rule?: Record<string, ConstantContactJsonValue> | null;
	/** Parameter type. Common trigger types: STRING (single value), LIST (array), WEB_TRACKING (page visit). */
	type?: string | null;
};

export type ConstantContactPercentsEmail = {
	/** Percentage of emails sent to unique recipients that bounced. */
	bounce?: number | null;
	/** Percentage of recipients who opened the email who also clicked one or more links in it. */
	click?: number | null;
	/** Percentage of clicks that came from a standard desktop or laptop computer. */
	desktop_click?: number | null;
	/** Percentage of opens that came from a standard desktop or laptop computer. */
	desktop_open?: number | null;
	/** Percentage of recipients that received the email (did not bounce) but did not open it. */
	did_not_open?: number | null;
	/** Percentage of clicks that came from a mobile phone, tablet computer, or similar small mobile device (e.g. iPhone or iPad). */
	mobile_click?: number | null;
	/** Percentage of opens that came from a mobile phone, tablet computer, or similar small mobile device (e.g. iPhone or iPad). */
	mobile_open?: number | null;
	/** Percentage of recipients that received the email (did not bounce) and opened it. */
	open?: number | null;
	/** Percentage of recipients that received the email (did not bounce) and chose to unsubscribe. */
	unsubscribe?: number | null;
};

export type ConstantContactPhoneNumber = {
	/** Unique ID for the phone number */
	phone_number_id?: string | null;
	/** The contact's phone number. */
	phone_number?: string | null;
	/** Identifies the type of phone number; valid values are home, work, mobile, or other. */
	kind?: string | null;
	/** Date and time that the street address was created, in ISO-8601 format. System generated. */
	created_at?: string | null;
	/** Date and time that the phone number was last updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
	/** Identifies who last updated the phone number; valid values are Contact or Account */
	update_source?: string | null;
	/** Identifies who added the phone number; valid values are Contact or Account. */
	create_source?: string | null;
};

/** Represents a social media post campaign that can include multiple posts to multiple social profiles, with either identical or network-specific content. */
export type ConstantContactPostDto = {
	/** Unique identifier for the post campaign. Generated by the server on creation. Use this value to reference the post in subsequent requests. */
	campaign_id?: string | null;
	/** Campaign name for this post. The value provided on creation is sanitized before saving, so the returned value may not exactly match what was sent. */
	name?: string | null;
	/** The list of per-profile posts that make up this campaign. */
	profile_posts?: Array<ConstantContactProfilePostDto> | null;
	/** The date and time to publish the post, in ISO-8601 format. Only set when <code>status</code> is <code>SCHEDULED</code>. */
	scheduled_time?: string | null;
	/** The current status of the post. Possible values include: <ul> <li><code>DRAFT</code> — saved without being scheduled for publication</li> <li><code>SCHEDULED</code> — scheduled for future publication at <code>scheduled_time</code></li> <li><code>EXECUTING</code> — currently being published</li>… */
	status?: string | null;
};

/** Describes a social network profile (Business Page, Company Page/Organization, etc.). <br><strong>Note:</strong> Due to performance and/or rate-limit issues, some properties <em>may</em> be cached. Where possible, caching will be limited to 15 minutes. */
export type ConstantContactProfileDto = {
	/** Whether the profile is currently accessible for posting. Publishing a post will fail if its profile is not currently accessible. Only populated when the GET request includes the query parameter <code>include=accessible</code>. */
	accessible?: boolean | null;
	account_info?: ConstantContactAccountInfoDto | null;
	/** Whether this profile is currently connected. You can only create and publish posts with connected profiles. */
	connected?: boolean | null;
	/** The profile's handle on the social network (for example, an Instagram or TikTok username). May be <code>null</code> if the network does not expose a separate handle (for example, Facebook). */
	handle?: string | null;
	/** URL of the profile's image or avatar. */
	image_url?: string | null;
	/** Display name of the profile. */
	name?: string | null;
	/** The social network this profile belongs to. */
	network?: string | null;
	/** The social network-specific identifier for this profile. */
	network_profile_id?: string | null;
	/** The social network-specific identifier for the user who owns this profile. */
	network_user_id?: string | null;
	/** Unique identifier for this profile. Use this value in the <code>profile_id</code> field of a <code>ProfilePost</code> when creating a post. */
	profile_id?: string | null;
	/** Network-specific settings for the profile. Only populated when the request includes <code>include=accessible</code> and settings are available for the network. Currently, only TikTok provides settings: <pre>"content": { "comment_disabled": Boolean, "duet_disabled": Boolean, "stitch_disabled":… */
	settings?: Record<string, Record<string, ConstantContactJsonValue>> | null;
	/** URL to the profile on the social network. */
	url?: string | null;
};

/** The content to post to one or more social profiles as part of a social post campaign. */
export type ConstantContactProfilePostDto = {
	/** Images to include in the post. Each image must be accessible via a public URL. */
	images?: Array<ConstantContactImageDto> | null;
	/** Identifier for this post content. Generated by the server on creation. When updating a post, existing profile posts must include their original <code>post_content_id</code> unchanged. */
	post_content_id?: string | null;
	/** The list of profiles to post to. Can be an empty list only when the post is in <code>DRAFT</code> status. */
	profiles?: Array<ConstantContactProfilePostProfileDto> | null;
	/** Network-specific post settings. If no settings are provided, this field will be omitted in the JSON response. All values are persisted as strings. Currently, only TikTok has available settings: <pre>{ "settings": { "tiktok": { "disable_comment": "true", "disable_duet": "false", "disable_stitch":… */
	settings?: Record<string, ConstantContactMapOfstringAndstring> | null;
	/** The text/caption content for the post. Whether text is required depends on the target social network. In <code>DRAFT</code> status, this is always optional. */
	text?: string | null;
};

/** Describes a post to a single social profile, including the target profile and its current status on that network. */
export type ConstantContactProfilePostProfileDto = {
	/** The human-readable username of the account that owns this profile. */
	account_username?: string | null;
	/** The campaign activity ID for this post on the specified profile. Generated by the server on creation. When updating a post, existing profile entries should include their original <code>campaign_activity_id</code>. */
	campaign_activity_id?: string | null;
	/** The status of the post activity for this profile. */
	campaign_activity_status?: string | null;
	/** The activity's timestamp. For <code>SCHEDULED</code> activities, this is typically the same as the scheduled publish time; otherwise, it is the last-modified timestamp. */
	campaign_activity_status_date?: string | null;
	/** A human-readable message describing the current status of the post activity. Can be a generic Constant Contact message or a specific message reported by the social network. */
	campaign_activity_status_message?: string | null;
	/** The URL of the profile's image. This image may become stale and is only refreshed when retrieving profiles with <code>include=accessible</code>. */
	image_url?: string | null;
	/** The social network this profile belongs to. */
	network?: string | null;
	/** The social network's reference for this post. Only set when the status is <code>DONE</code>. */
	network_post_id?: string | null;
	/** The permalink URL to the published post on the social network. Only set when the status is <code>DONE</code>. */
	post_url?: string | null;
	/** The unique identifier for the profile to post to. Use the <code>profile_id</code> from <code>GET /social/profiles</code>. */
	profile_id?: string | null;
	/** The display name of the profile. */
	profile_name?: string | null;
};

export type ConstantContactProfiles = Array<ConstantContactProfileDto>;

/** Specifies promotion code details. */
export type ConstantContactPromoCodeDto = {
	/** The name of the promotional code. */
	name?: string | null;
	/** The date to end the promotional code. ISO format */
	end_time?: string | null;
	/** Delete time of the promo code. ISO format. */
	deleted_time?: string | null;
	/** Promotional code description. */
	description?: string | null;
	/** The discount dollar amount date to apply to the promotional code. */
	discount_amount?: number | null;
	/** The scope that applies to the discount code. */
	discount_code_scope?: string | null;
	/** The type of discount code to use for the event. */
	discount_code_type?: string | null;
	/** The promotional discount percentage to apply for the promotional code. */
	discount_percent?: number | null;
	/** The ID to use for the promotion code. */
	id?: string | null;
	/** List of items associated with this promo code. */
	items?: Array<ConstantContactItemSummaryDto> | null;
	/** Pauses the promotional code. */
	paused_flag?: boolean | null;
	/** Total number of promotional codes available for use. */
	quantity_available?: number | null;
	/** Total number of promotional codes to accept. */
	quantity_total?: number | null;
	/** Total number of promotional codes used. */
	quantity_used?: number | null;
	/** The date the promotional code starts. ISO format */
	start_time?: string | null;
	/** The status of the promo code. */
	status?: string | null;
	/** Status display labels with display text and translation key. */
	status_labels?: Array<ConstantContactStatusDisplayLabelDto> | null;
	tickets?: Array<ConstantContactTicketSummaryDto> | null;
	/** Indicates a time limit applies to the promotional code. */
	time_limit_flag?: boolean | null;
};

export type ConstantContactPropertyComparisonDto = {
	argument?: string | null;
	array_argument?: Array<string> | null;
	operator?: string | null;
	property_name?: string | null;
	string_map_argument?: {
		custom_field_Id?: string | null;
		value?: string | null;
	} | null;
	type?: string | null;
};

export type ConstantContactRegistrantInformationLiteDto = {
	/** The total number of tickets processed to check in for the event. */
	checkedIn_tickets?: number | null;
	/** The status of the check-in. */
	checkin_status?: string | null;
	/** The current checkin status. */
	eligible_checkin_tickets?: number | null;
	/** The email address associated with the registered event user. */
	email_address?: string | null;
	/** The first name of the person that registered for the event. */
	first_name?: string | null;
	/** The last name of the person that registered for the event. */
	last_name?: string | null;
	/** Set to <code>true</code> to indicate that the contact is new, otherwise set to <code>false</code>. */
	new_contact?: boolean | null;
	/** The current payment status for a registration. */
	payment_status?: string | null;
	/** The ID that uniquely identifies a registration. */
	registration_id?: string | null;
	/** The status of a registration. Acceptable values include: <code>PENDING</code>, <code>REGISTERED</code>, <code>CANCELED</code>, <code>EXPIRED</code>, <code>IN_PROGRESS</code>, <code>FAILED</code>. */
	registration_status?: string | null;
	/** The time of event registration, in ISO format. */
	registration_time?: string | null;
	/** Total number of tickets associated with a registration. */
	tickets?: number | null;
	/** The total amount paid for a registration. */
	total?: number | null;
	/** System generated string used to track a registration. */
	track_key?: string | null;
};

/** Response payload for bulk status update operations. Contains list of registration IDs that failed to update. */
export type ConstantContactRegistrationStatusUpdateResponseDto = {
	/** List of registration IDs that failed to update. Empty or omitted means all updates succeeded. */
	failed_registration_ids?: Array<string> | null;
};

export type ConstantContactRegistrationTicketDto = {
	/** The event check in time date, in ISO format. */
	checked_in_time?: string | null;
	/** Set to <code>true</code> to allow or <code>false</code> to not allow registrations to be modified. */
	editable?: boolean | null;
	/** The system generated number used to identify a ticket order. */
	order_ticket_key?: string | null;
	/** The price for a ticket. */
	price?: number | null;
	/** The name used to identify the ticket. */
	ticket_name?: string | null;
	fields?: Array<ConstantContactSimpleFieldDto> | null;
};

export type ConstantContactResendToNonOpeners = Array<{
	/** The subject line used when resending the email campaign activity. */
	resend_subject?: string | null;
	/** The number of days to wait before Constant Contact resends the email. Valid values include <code>1</code> to <code>10</code> days. This value is only returned in the response results if the resend activity was created with <code>delay_days</code> or the <code>delay_minutes</code> equal to an… */
	delay_days?: number | null;
	/** The number of minutes to wait before Constant Contact resends the email. There are 1,440 minutes in a day. Valid values includes a minimum of <code>720</code> (12 hours) and a maximum of <code>14,400</code> minutes (10 days). This property is mutually exclusive with <code>delay_days</code>. */
	delay_minutes?: number | null;
	/** The system generated date and time (in ISO-8601 format) that the email campaign activity was resent to non-openers (only included in the response results for sent resend activities). */
	resend_date?: string | null;
	/** For scheduled or sent resend to non-opener emails, the system generates an ID that identifies the resend to non-openers activity. For draft email campaign resend activities, the system returns <code>DRAFT</code>. */
	resend_request_id?: string | null;
	/** The status of the resend to non-openers campaign activity. The <code>resend_status</code> is only returned in the response results if the campaign activity is either scheduled to be sent or was already sent. */
	resend_status?: string | null;
}>;

export type ConstantContactResendToNonOpenersObject = {
	/** The subject line for the resend email. */
	resend_subject?: string | null;
	/** The number of days to wait before Constant Contact resends the email. Valid values include <code>1</code> to <code>10</code> days. This property is mutually exclusive with <code>delay_minutes</code>. This value is only returned in the response results if the resend activity was created with… */
	delay_days?: number | null;
	/** The number of minutes to wait before Constant Contact resends the email. There are 1,440 minutes in a day. Valid values includes a minimum of <code>720</code> (12 hours) and a maximum of <code>14,400</code> minutes (10 days). This property is mutually exclusive with <code>delay_days</code>. */
	delay_minutes?: number | null;
	/** The system generated ISO-8601 format date and time that Constant Contact resent the email to non-openers. */
	resend_date?: string | null;
	/** For scheduled or sent resend to non-opener emails, this property is a unique identifier for the resend. For draft email campaign resend activities, the value of this property is <code>DRAFT</code>. */
	resend_request_id?: string | null;
};

export type ConstantContactSegmentDetail = {
	/** The segment's unique descriptive name. */
	name?: string | null;
	/** The segment's contact selection criteria formatted as single-string escaped JSON. */
	segment_criteria?: string | null;
	/** The evaluated segment criteria. */
	criteria?: Record<string, ConstantContactJsonValue> | null;
	/** The system generated number that uniquely identifies the segment. */
	segment_id?: number | null;
	/** The system generated date and time (ISO-8601) that the segment was created. */
	created_at?: string | null;
	/** The system generated date and time (ISO-8601) that the segment's <code>name</code> or <code> segment_criteria</code> was last updated. */
	edited_at?: string | null;
};

export type ConstantContactSegmentMaster = {
	/** The segment's unique descriptive name. */
	name?: string | null;
	/** The system generated number that uniquely identifies the segment. */
	segment_id?: number | null;
	/** The system generated date and time that the segment was created (ISO-8601 format). */
	created_at?: string | null;
	/** The system generated date and time that the segment's <code>name</code> or <code>segment_criteria</code> was last updated (ISO-8601 format). */
	edited_at?: string | null;
};

export type ConstantContactSegmentsDTO = {
	/** Lists all segments for the account. */
	segments?: Array<ConstantContactSegmentMaster> | null;
	/** HAL property that contains next link if applicable. */
	_links?: ConstantContactSegmentsLinks | null;
};

export type ConstantContactSendsTrackingActivitiesPage = {
	/** Lists the contacts to which the email campaign activity (<code>campaign_activity_id</code>) was sent. */
	tracking_activities?: Array<ConstantContactSendsTrackingActivity> | null;
	/** HAL property that contains the next link, if applicable. */
	_links?: ConstantContactReportingLinks | null;
};

export type ConstantContactSendsTrackingActivity = {
	/** The ID that uniquely identifies a contact. */
	contact_id?: string | null;
	/** The ID that uniquely identifies an email campaign activity. */
	campaign_activity_id?: string | null;
	/** The type of tracking activity that is associated with this <code>campaign_activity_id</code> and used for reporting purposes. */
	tracking_activity_type?: string | null;
	/** The email address used to send the email campaign activity to a contact. */
	email_address?: string | null;
	/** The first name of the contact. */
	first_name?: string | null;
	/** The last name of the contact. */
	last_name?: string | null;
	/** The date and time that you sent the email campaign to the contact. */
	created_time?: string | null;
	/** If applicable, displays the date that the contact was deleted. */
	deleted_at?: string | null;
};

/** An array of contact details. */
export type ConstantContactSimpleFieldDto = {
	/** If specified, determines the order in which to return a subset of contact's details. For example, if you want a contact's email address to display first, set the <code>display_order</code> to <code>1</code> within the <code>field_label</code>: <code>CONTACT_EMAIL_ADDRESS</code> details section. */
	display_order?: number | null;
	/** The label used to identify a field within each contact details section. */
	field_label?: string | null;
	/** The formatted name used to identify a field within each contact details section. */
	field_name?: string | null;
	/** Identifies the type of field. Acceptable values include; TEXT_AREA, DATE, SINGLE_SELECT,MULTI_SELECT, INFORMATIONAL, TERMS_CONDITIONS, ADDRESS, HEADER, DIVIDER, STATIC_TEXT. */
	field_type?: string | null;
	/** The label used to identify a contact's registration details. */
	label_key?: string | null;
	/** The value of the field for this contact. For example, if the field is an email address, the field_value would contain the actual email address. */
	field_value?: string | null;
	/** For SINGLE_SELECT and MULTI_SELECT field types, this array contains the available options the registrant can choose from. */
	choices?: Array<string> | null;
};

export type ConstantContactSmsCampaignSummariesPage = {
	/** Provides details about each SMS campaign, including the total unique counts for each tracked campaign activity. */
	bulk_sms_campaign_summaries?: Array<ConstantContactBulkCampaignSummary> | null;
	/** Campaign activity aggregate percents, including <code>click</code>, <code> deliver</code>, <code> bounce</code>, and <code>unsubscribe</code>, for all SMS campaigns returned on a page of results. */
	aggregate_percents?: ConstantContactBulkSmsCampaignSummariesPercents | null;
	/** HAL property that contains next link if applicable */
	_links?: ConstantContactReportingsmsLinks | null;
};

/** Provides SMS consent details. */
export type ConstantContactSmsChannelConsentDetails = {
	/** Identifies the current permission status for the SMS channel. */
	sms_consent_permission?: string | null;
	/** Identifies the type of consent provided. Currently, only <code>promotional_sms</code> is supported. */
	consent_type?: string | null;
	/** Date and time, in ISO-8601 format, that the contact subscribed/opted-in to receiving SMS from the account. Displays only if the contact subscribes/opts-in. System generated. */
	opt_in_date?: string | null;
	/** Date and time, in ISO-8601 format, that the contact unsubscribed/opted-out of receiving SMS from the account. Displays only if the contact unsubscribed/opted-out. System generated. */
	opt_out_date?: string | null;
	/** The numeric used to set how often to send SMS advertisements during a specified time interval (<code>advertised_interval</code>). For example, if the <code>advertised_frequency</code> is set to <code>2</code> and the <code>advertised_interval</code> is set to <code>monthly</code>, the contact… */
	advertised_frequency?: string | null;
	/** Identifies the unit of time used by Constant Contact to send SMS advertisements as a string enum. For example, if the <code>advertised_frequency</code> is set to <code>2</code> and the <code>advertised_interval</code> is set to <code>monthly</code>, the contact can receive up to two… */
	advertised_interval?: string | null;
	/** Date and time that the SMS stats were created, in ISO-8601 format. System generated. */
	created_at?: string | null;
	/** Date and time that the SMS stats were updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
};

export type ConstantContactSmsEngagementHistory = Array<{
	/** The unique contact UUID. */
	contact_id?: string | null;
	/** The unique SMS channel UUID. */
	sms_channel_id?: string | null;
	/** The unique SMS channel history UUID. */
	sms_channel_history_id?: string | null;
	/** The date and time that the history record was created, in ISO-8601 format. System generated. */
	insert_time?: string | null;
	history_details?: ConstantContactHistoryDetails | null;
}>;

export type ConstantContactStatsEmail = {
	/** Number of unique email bounces. */
	em_bounces?: number | null;
	/** Number of unique recipients who clicked any link in the email. */
	em_clicks?: number | null;
	/** Total number of non-unique email clicks. */
	em_clicks_all?: number | null;
	/** Number of non-unique email clicks on a standard desktop or laptop computer. */
	em_clicks_all_computer?: number | null;
	/** Number of non-unique email clicks on a mobile phone or similar small mobile device (e.g. iPhone). */
	em_clicks_all_mobile?: number | null;
	/** Number of non-unique email clicks on a small tablet type computer (e.g. iPad). */
	em_clicks_all_tablet?: number | null;
	/** Number of non-unique email clicks on an unknown device (e.g. Game Console or Wearable). */
	em_clicks_all_other?: number | null;
	/** Number of non-unique email clicks for which the device type was not captured. This will account for any clicks prior to when device type was collected and stored. */
	em_clicks_all_none?: number | null;
	/** Number of unique recipients who forwarded the email using the forward to a friend feature (not available for all types of emails). */
	em_forwards?: number | null;
	/** Number of unique recipients who did not open the email. This is calculated as follows: <code>em_not_opened</code> is equal to <code>em_sends - em_opens - em_bounces</code>. This value is reported as zero if the calculation results in a negative value. */
	em_not_opened?: number | null;
	/** Number of unique recipients who opened the email. */
	em_opens?: number | null;
	/** Total number of non-unique email opens. */
	em_opens_all?: number | null;
	/** Number of non-unique email opens on a standard desktop or laptop computer. */
	em_opens_all_computer?: number | null;
	/** Number of non-unique email opens on a mobile phone or similar small mobile device (e.g. iPhone). */
	em_opens_all_mobile?: number | null;
	/** Number of non-unique email opens on a small tablet type computer (e.g. iPad). */
	em_opens_all_tablet?: number | null;
	/** Number of non-unique email opens on an unknown device (e.g. Game Console or Wearable). */
	em_opens_all_other?: number | null;
	/** Number of non-unique email opens for which the device type was not captured. This will account for any opens prior to when device type was collected and stored. */
	em_opens_all_none?: number | null;
	/** Number of unique recipients who unsubscribed due to this email. */
	em_optouts?: number | null;
	/** Number of unique email sends. */
	em_sends?: number | null;
};

export type ConstantContactStatsEmailActivity = {
	/** Number of unique email bounces. */
	em_bounces?: number | null;
	/** Number of unique recipients who clicked any link in the email. */
	em_clicks?: number | null;
	/** Total number of non-unique email clicks. */
	em_clicks_all?: number | null;
	/** Number of non-unique email clicks on a standard desktop or laptop computer. */
	em_clicks_all_computer?: number | null;
	/** Number of non-unique email clicks on a mobile phone or similar small mobile device (e.g. iPhone). */
	em_clicks_all_mobile?: number | null;
	/** Number of non-unique email clicks on a small tablet type computer (e.g. iPad). */
	em_clicks_all_tablet?: number | null;
	/** Number of non-unique email clicks on an unknown device (e.g. Game Console or Wearable). */
	em_clicks_all_other?: number | null;
	/** Number of non-unique email clicks for which the device type was not captured. This will account for any clicks prior to when device type was collected and stored. */
	em_clicks_all_none?: number | null;
	/** Number of unique recipients who forwarded the email using the forward to a friend feature (not available for all types of emails). */
	em_forwards?: number | null;
	/** Number of unique recipients who did not open the email. This is calculated as follows: <code>em_not_opened</code> is equal to <code>em_sends - em_opens - em_bounces</code>. This value is reported as zero if the calculation results in a negative value. */
	em_not_opened?: number | null;
	/** Number of unique recipients who opened the email. */
	em_opens?: number | null;
	/** Total number of non-unique email opens. */
	em_opens_all?: number | null;
	/** Number of non-unique email opens on a standard desktop or laptop computer. */
	em_opens_all_computer?: number | null;
	/** Number of non-unique email opens on a mobile phone or similar small mobile device (e.g. iPhone). */
	em_opens_all_mobile?: number | null;
	/** Number of non-unique email opens on a small tablet type computer (e.g. iPad). */
	em_opens_all_tablet?: number | null;
	/** Number of non-unique email opens on an unknown device (e.g. Game Console or Wearable). */
	em_opens_all_other?: number | null;
	/** Number of non-unique email opens for which the device type was not captured. This will account for any opens prior to when device type was collected and stored. */
	em_opens_all_none?: number | null;
	/** Number of unique recipients who unsubscribed due to this email. */
	em_optouts?: number | null;
	/** Number of unique email sends. */
	em_sends?: number | null;
	/** Number of abuse (spam) complaints received. */
	em_abuse?: number | null;
	/** Unique number bounced because as blocked by the receiving system. */
	em_bounces_blocked?: number | null;
	/** Unique number that bounced back with a mailbox full message. */
	em_bounces_mailbox_full?: number | null;
	/** Unique number that bounced as a non-existent address. */
	em_bounces_nonexistent_address?: number | null;
	/** Unique number that bounced without an identifiable cause. */
	em_bounces_other?: number | null;
	/** Unique number that bounced as suspended. Email address bounces as suspended when multiple non-existent bounces have been received for the same address. */
	em_bounces_suspended?: number | null;
	/** Unique number that bounced as undeliverable. */
	em_bounces_undeliverable?: number | null;
	/** Unique number that bounced back with a vacation or out of office autoreply. */
	em_bounces_vacation?: number | null;
};

export type ConstantContactStatsError = {
	/** The unique error key. */
	error_key?: string | null;
	/** A error description. */
	error_message?: string | null;
};

/** Represents a display label for a status with the translation label key. */
export type ConstantContactStatusDisplayLabelDto = {
	/** The display text for the status. For example: Available, Sold out. */
	label?: string | null;
	/** The translation key for the status. For example: status_label.available, status_label.sold_out. */
	label_key?: string | null;
};

export type ConstantContactStreetAddress = {
	/** Unique ID for the street address */
	street_address_id?: string | null;
	/** Describes the type of address; valid values are home, work, or other. */
	kind?: string | null;
	/** Number and street of the address. */
	street?: string | null;
	/** The name of the city where the contact lives. */
	city?: string | null;
	/** The name of the state or province where the contact lives. */
	state?: string | null;
	/** The zip or postal code of the contact. */
	postal_code?: string | null;
	/** The name of the country where the contact lives. */
	country?: string | null;
	/** Date and time that the street address was created, in ISO-8601 format. System generated. */
	created_at?: string | null;
	/** Date and time that the street address was last updated, in ISO-8601 format. System generated. */
	updated_at?: string | null;
};

/** A structured tag with key, value, and display value */
export type ConstantContactStructuredTagDto = {
	/** Human-readable display value */
	display_value?: string | null;
	/** Tag key */
	key?: string | null;
	/** Tag value */
	value?: string | null;
};

export type ConstantContactTag = {
	/** The ID that uniquely identifies a tag (UUID format) */
	tag_id?: string | null;
	/** The unique tag name. */
	name?: string | null;
	/** The total number of contacts who are assigned this tag. */
	contacts_count?: number | null;
	/** The system generated date and time when the tag was created (ISO-8601 format). */
	created_at?: string | null;
	/** The system generated date and time when the tag was last updated (ISO-8601 format). */
	updated_at?: string | null;
	/** The source used to tag contacts. */
	tag_source?: string | null;
};

export type ConstantContactTags = {
	/** Lists all tags and provides tag details. */
	tags?: Array<ConstantContactTag> | null;
	/** HAL property that contains next link if applicable. */
	_links?: ConstantContactTagsPagingLinks | null;
};

export type ConstantContactTaskCorrelationMetadataDto = {
	/** Campaign activity identifier */
	campaign_activity_id?: string | null;
};

export type ConstantContactTaskDto = {
	child_tasks?: Array<ConstantContactTaskDto> | null;
	correlation_metadata?: ConstantContactTaskCorrelationMetadataDto | null;
	else?: Array<ConstantContactTaskDto> | null;
	event_condition?: string | null;
	id?: string | null;
	/** Task input object */
	input?: Record<string, string> | null;
	json_condition?: Record<string, ConstantContactJsonValue> | null;
	/** Task type. */
	kind?: string | null;
	/** Task metadata object. */
	metadata?: {
		action?: string | null;
		create_from_scratch?: boolean | null;
		kind?: string | null;
		list?: string | null;
	} | null;
	/** Task name. */
	name?: string | null;
	output?: Record<string, ConstantContactJsonValue> | null;
	queue_name?: string | null;
	retry_options?: {
		backoff_coefficient?: number | null;
		initial_interval?: number | null;
		maximum_attempts?: number | null;
	} | null;
	script?: string | null;
	task_provider_reference_key?: string | null;
	task_skip_condition?: string | null;
	then?: Array<ConstantContactTaskDto> | null;
	timeout?: ConstantContactTimeoutDto | null;
};

export type ConstantContactTicketSummaryDto = {
	/** The name to associate with the ticket. */
	name?: string | null;
	/** The unique identifier for the ticket. */
	ticket_id?: string | null;
	/** The type of ticket. */
	ticket_type?: string | null;
	/** Specifies if the ticket is associated with the promo code. */
	associated?: boolean | null;
	/** Specifies if the ticket on the promo code redemption displays. */
	display_ticket_on_promo_redemption?: boolean | null;
	/** Specifies if the ticket is hidden. */
	hidden_flag?: boolean | null;
};

export type ConstantContactTimeoutDto = {
	/** Amount of time for startup timeout. */
	amount?: number | null;
	/** Unit of time for startup timeout. */
	time_unit?: string | null;
};

export type ConstantContactTrackDto = {
	/** The campaign activity ID associated with the registration form. */
	campaign_activity_id?: string | null;
	/** The confirmation email campaign activity ID. */
	conf_email_campaign_activity_id?: string | null;
	/** The event's create time. */
	create_time?: string | null;
	/** items header */
	items_header?: string | null;
	/** The event's last modification time. */
	last_update_time?: string | null;
	/** The list of media assets configured for the event. */
	media_assets?: Array<ConstantContactEventMediaAssetDto> | null;
	/** The total overall ticket capacity. */
	overall_ticket_capacity?: number | null;
	/** Specifies if the platform fee is passed to registrant or absorbed by the event host. */
	platform_fee_scope_type?: string | null;
	/** The list of <code>promo_codes</code> configured for the event. */
	promo_codes?: Array<ConstantContactPromoCodeDto> | null;
	/** Closes registration to prevent further registrations. */
	reg_manually_closed_flag?: boolean | null;
	/** The date and time when registration should end. ISO format. */
	registration_end_time?: string | null;
	/** The registration type for the event. */
	registration_type?: string | null;
	/** Restricts selection to a single ticket. */
	restrict_to_single_ticket_flag?: boolean | null;
	/** The header to use for tickets. */
	tickets_header?: string | null;
	/** The ticket <code>track id</code>. */
	track_id?: string | null;
	items?: Array<ConstantContactItemDto> | null;
};

export type ConstantContactTrackingActivitySmsChannelDTO = {
	/** The ISO country code that is associated with SMS address. */
	country_code?: string | null;
	/** The SMS channel status: <ul><li><code>N</code>: not_set<li> <li><code>T</code>: temp_hold<li> <li><code>P</code>: pending_confirmation<li> <li><code>I</code>: implicit<li> <li><code>E</code>: explicit<li> <li><code>O</code>: unsubscribed<li> <li><code>D</code>:deprecated<li></ul> */
	state?: string | null;
	/** The formatted SMS number returned if the SMS <code>country_code</code> does not match the contacts <code>country_code</code>. */
	formatted_international?: string | null;
	/** The formatted SMS number returned if the SMS <code>country_code</code> matches the contacts <code>country_code</code>. */
	formatted_national?: string | null;
};

/** Defines when the workflow starts (e.g., list join, date-based). */
export type ConstantContactTriggerDefDto = {
	/** List of parameters that filter or configure the trigger (e.g., list IDs for list_join). */
	parameters?: Array<ConstantContactParameterDto> | null;
	/** Action name. Required for type Action or Date. Identifies the specific trigger (e.g., list_join, calendar_date, visits_page). */
	action_name?: string | null;
	/** Time window for Date-type triggers. Sets when the trigger runs relative to the contact's date. Uses ISO 8601 period format (e.g., P0D, P7D, P-7D). | Example Scenario | after | before | |----------|--------|--------| | On the day | `P0D` | `P1D` | | 7 days before | `P-7D` | `P-6D` | | 7 days… */
	bounds?: {
		/** Start of the window relative to the contact date in ISO 8601 period format (e.g., P0D = on the day, P-7D = 7 days before). */
		after?: string | null;
		/** End of the window relative to the contact date in ISO 8601 period format (e.g., P1D = 1 day after, P0D = on the day). */
		before?: string | null;
	} | null;
	/** Engagement level for engagement_level triggers (e.g., SOMEWHAT, LEAST). */
	engagement_level?: string | null;
	/** Segment ID for segment_join triggers. */
	segment_id?: string | null;
	/** Date configuration for Date-type triggers (e.g., birthday, anniversary). Specifies which contact fields supply the date. */
	trigger_date?: {
		/** Contact field that contains the full date. Must include 'record.' prefix (e.g., record.anniversary). */
		date_field?: string | null;
		/** Contact field that contains the day-of-month value. Must include 'record.' prefix (e.g., record.birthday_day). */
		day_field?: string | null;
		/** Contact field that contains the month value. Must include 'record.' prefix (e.g., record.birthday_month). */
		month_field?: string | null;
		/** Where the date is represented (e.g., Profile). */
		type?: string | null;
	} | null;
	/** Trigger type. Determines how the trigger is evaluated (e.g., Action, Date, segment_join). */
	type?: string | null;
	/** Deduplication key: run the workflow at most once per contact per this value (e.g., list_ids, contact_id). */
	unique_by?: string | null;
};

export type ConstantContactTriggerDto = {
	trigger_def?: ConstantContactTriggerDefDto | null;
	trigger_filter?: ConstantContactTriggerFilterDto | null;
	trigger_version?: string | null;
	workflow_filter?: string | null;
};

export type ConstantContactTriggerFilterDto = {
	rule?: ConstantContactTriggerFilterRuleDto | null;
	/** Version number for the trigger filter. */
	version?: string | null;
};

export type ConstantContactTriggerFilterRuleDto = {
	compound_rule_type?: string | null;
	left?: ConstantContactTriggerFilterRuleDto | null;
	property_comparison?: ConstantContactPropertyComparisonDto | null;
	right?: ConstantContactTriggerFilterRuleDto | null;
	rule?: ConstantContactTriggerFilterRuleDto | null;
	target?: string | null;
	target_type?: string | null;
	type?: string | null;
};

export type ConstantContactUniqueEmailCounts = {
	/** The total number of unique sends. */
	sends?: number | null;
	/** The total number of unique opens. */
	opens?: number | null;
	/** The total number of unique clicks. */
	clicks?: number | null;
	/** The total number of unique forwards. */
	forwards?: number | null;
	/** The total number of unique optouts (unsubscribes). */
	optouts?: number | null;
	/** The total number of unique abuse count (spam). */
	abuse?: number | null;
	/** The total number of unique bounce count. */
	bounces?: number | null;
	/** The total number of unique non-opens */
	not_opened?: number | null;
};

export type ConstantContactUniqueSmsCounts = {
	/** The total number of unique sends. */
	sends?: number | null;
	/** The total number of SMS delivered. */
	delivers?: number | null;
	/** The total number of unique opens. */
	opens?: number | null;
	/** The total number of unique clicks. */
	clicks?: number | null;
	/** The total number of unique opt-outs (unsubscribes). */
	optouts?: number | null;
};

export type ConstantContactUserPrivilegesResource = Array<{
	/** Identifies a user privilege in Constant Contact. */
	privilege_id?: number | null;
	/** The name of the Constant Contact user privilege. */
	privilege_name?: string | null;
}>;

export type ConstantContactWorkflowParametersDto = {
	/** Automation flow identifier */
	automation_flow_id?: string | null;
	/** Automation flow name */
	automation_flow_name?: string | null;
	/** Automation campaign identifier */
	campaign_id?: string | null;
	/** Discount code used in discount block */
	discount_code?: string | null;
};

export type ConstantContactEmailsLink = {
	href?: string | null;
};

export type ConstantContactEmailsPagingLinks = {
	next?: ConstantContactEmailsLink | null;
};

export type ConstantContactLpreportingLinks = {
	/** Contains the next link if it is available. */
	next?: ConstantContactLpreportingNext | null;
};

export type ConstantContactLpreportingNext = {
	/** The next link in the page or null if there are no additional pages */
	href?: string | null;
};

export type ConstantContactRegistrationsLinks = {
	next?: ConstantContactHref | null;
	prev?: ConstantContactHref | null;
	self?: ConstantContactHref | null;
};

export type ConstantContactReportingLinks = {
	/** Contains the next page link if it is available. */
	next?: ConstantContactReportingNext | null;
};

export type ConstantContactReportingNext = {
	/** The next link in the page or null if there are no additional pages. */
	href?: string | null;
};

export type ConstantContactReportingsmsLinks = {
	/** Contains the next link if it is available. */
	next?: ConstantContactReportingsmsNext | null;
};

export type ConstantContactReportingsmsNext = {
	/** The next link in the page or null if there are no additional pages. */
	href?: string | null;
};

export type ConstantContactSegmentsLinks = {
	/** HAL property that contains next link if applicable. */
	next?: ConstantContactNext | null;
};

export type ConstantContactTagsActivityLinks = {
	/** The link returned in the response that you use to retrieve the status for the specified activity. */
	self?: {
		href?: string | null;
	} | null;
};

export type ConstantContactTagsLinks = {
	href?: string | null;
	/** Contains the next page link, if applicable. */
	next?: ConstantContactReportingNext | null;
};

export type ConstantContactTagsPagingLinks = {
	/** The link to the next page of results. */
	next?: ConstantContactTagsLinks | null;
};

export type ConstantContactOperationInputs = {
	'account.addEmail': {
		/** The new email address you want to add to a Constant Contact account. */
		email_address?: string;
	};
	'account.addPhysicalAddress': {
		/** Line 1 of the organization's street address. */
		address_line1: string;
		/** Line 2 of the organization's street address. */
		address_line2?: string;
		/** Line 3 of the organization's street address. */
		address_line3?: string;
		/** The city where the organization is located. */
		city: string;
		/** The two letter ISO 3166-1 code for the organization's state and only used if the <code>country_code</code> is <code>US</code> or <code>CA</code>. If not, exclude this property from the request body. */
		state_code?: string;
		/** Use if the state where the organization is physically located is not in the United States or Canada. If <code>country_code</code> is <code>US</code> or <code>CA</code>, exclude this property from the request body. */
		state_name?: string;
		/** The postal code address (ZIP code) of the organization. This property is required if the <code>state_code</code> is <code>US</code> or <code>CA</code>, otherwise exclude this property from the request body. */
		postal_code?: string;
		/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
		country_code: string;
	};
	'account.getCompanyLogo': Record<string, never>;
	'account.getPhysicalAddress': Record<string, never>;
	'account.getSummary': {
		/** Use the `extra_fields` query parameter to include the `physical_address` and/or `company_logo` details in the response body. Use a comma separated list to include both (physical_address, company logo). */
		extra_fields?: Array<'physical_address' | 'company_logo'>;
	};
	'account.getUserPrivileges': Record<string, never>;
	'account.listEmails': {
		/** Use the `confirm_status` query parameter to search for account emails using the email status. Possible values are `CONFIRMED` or `UNCONFIRMED`. You can also abbreviate the values of this query parameter and use `C` or `U`. */
		confirm_status?: 'CONFIRMED' | 'C' | 'UNCONFIRMED' | 'U';
		/** Use the `role_code` query parameter to search for account emails that have a specific role. Each each email address in an account can have multiple roles or no role. Possible values are `CONTACT`, `BILLING`, `REPLY_TO`, `JOURNALING`, or `OTHER`. You can also abbreviate the value of this query… */
		role_code?:
			| 'CONTACT'
			| 'C'
			| 'BILLING'
			| 'B'
			| 'JOURNALING'
			| 'J'
			| 'REPLY_TO'
			| 'R'
			| 'OTHER'
			| 'O';
		/** Use the `email_address` query parameter to search for a specific account email address. */
		email_address?: string;
	};
	'account.updateCompanyLogo': {
		/** The internal URL used to get the company logo image file hosted locally in your account's MyLibrary. */
		url?: string;
		/** The external URL used to get the company logo image file that is hosted on an external website. */
		external_url?: string;
		/** The internal ID used to identify the image hosted in your account's MyLibrary. */
		internal_id?: string;
	};
	'account.updatePhysicalAddress': {
		/** Line 1 of the organization's street address. */
		address_line1: string;
		/** Line 2 of the organization's street address. */
		address_line2?: string;
		/** Line 3 of the organization's street address. */
		address_line3?: string;
		/** The city where the organization is located. */
		city: string;
		/** The two letter ISO 3166-1 code for the organization's state and only used if the <code>country_code</code> is <code>US</code> or <code>CA</code>. If not, exclude this property from the request body. */
		state_code?: string;
		/** Use if the state where the organization is physically located is not in the United States or Canada. If <code>country_code</code> is <code>US</code> or <code>CA</code>, exclude this property from the request body. */
		state_name?: string;
		/** The postal code address (ZIP code) of the organization. This property is required if the <code>state_code</code> is <code>US</code> or <code>CA</code>, otherwise exclude this property from the request body. */
		postal_code?: string;
		/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> for the organization's country. */
		country_code: string;
	};
	'account.updateSummary': {
		/** The confirmed email address that is associated with the account owner. */
		contact_email?: string;
		/** The account owner's contact phone number (up to 25 characters in length). */
		contact_phone?: string;
		/** The two-letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> representing the organization's country. */
		country_code?: string;
		/** The account owner's first name. */
		first_name?: string;
		/** The account owner's last name. */
		last_name?: string;
		/** The name of the organization that is associated with this account. */
		organization_name?: string;
		/** The phone number of the organization that is associated with this account. */
		organization_phone?: string;
		/** The two letter <a href='https://en.wikipedia.org/wiki/ISO_3166-1' target='_blank'>ISO 3166-1 code</a> used to specify the state to associate with the account. This property is required if the <code>country_code</code> is US (United States). */
		state_code?: string;
		/** The time zone to use for the account; as defined in the IANA time-zone database (see http://www.iana.org/time-zones). */
		time_zone_id?: string;
		/** The organization's website URL. */
		website?: string;
	};
	'activities.addListMemberships': {
		/** The <code>source</code> object specifies which contacts you are adding to your targeted lists using one of four mutually exclusive properties. */
		source: {
			/** Specifies which contacts you are adding to lists as an array of up to 50 contact <code>list_id</code> values. This property is mutually exclusive with <code>contact_ids</code>, <code>all_active_contacts</code> (billable), and <code>segment_id</code>. */
			list_ids?: Array<string>;
			/** Adds all active (billable) contacts to your targeted lists. This property is mutually exclusive with <code>contact_ids</code>, <code>list_ids</code>, and <code>segment_id</code>. */
			all_active_contacts?: boolean;
			/** Specifies which contacts (up to 500) you are adding to lists as an array of <code>contact_id</code> values. This property is mutually exclusive with <code>list_ids</code>, <code>all_active_contacts</code> (billable), and <code>segment_id</code>. */
			contact_ids?: Array<string>;
			/** Adds all contacts assigned with the specified <code>tag_id</code>s to your target lists. This property is mutually exclusive with all other <code>source</code> properties. */
			tag_ids?: Array<string>;
			/** Adds all contacts that meet the selected <code>engagement_level </code> to your target lists. This property is mutually exclusive with all other <code>source</code> properties. */
			engagement_level?: string;
			/** Specifies which contacts you are adding to lists as a single <code>segment_id</code> value. This property is mutually exclusive with <code>list_ids</code>, <code>all_active_contacts</code> (billable), and <code>contact_ids</code>. */
			segment_id?: number;
		};
		exclude?: {
			/** Excludes specified contacts (<code>contact_id</code>) from being added to the target list. Applicable if using either the <code>all_active_contacts</code> (billable) or <code>list_ids</code> as the source. */
			contact_ids?: Array<string>;
		};
		/** Specifies which lists (up to 50) you are adding your source contacts to. */
		list_ids: Array<string>;
	};
	'activities.addTags': {
		/** Select the source used to identify contacts to which a tag is added or removed. Source types are mutually exclusive. */
		source: {
			/** An array of contacts IDs. */
			contact_ids?: Array<string>;
			/** An array of list IDs ( <code>list_id</code> ). */
			list_ids?: Array<string>;
			/** An array of tags ( <code>tag_id</code> ). */
			tag_ids?: Array<string>;
			/** Use to identify contacts with an active (billable) status. */
			all_active_contacts?: boolean;
			/** Use to identify newly subscribed contacts. */
			new_subscriber?: boolean;
		};
		/** Use to exclude specified contacts from being added or removed from a tag. Only applicable if the specified source is either <code>all_active_contacts</code> (billable) or <code>list_ids</code>. */
		exclude?: {
			/** Identifies the contacts, by <code>contact_id</code>, to exclude from the add or remove tags activity. */
			contact_ids?: Array<string>;
		};
		/** An array of tags (<code>tag_id</code>) to add to all contacts meeting the specified source criteria. */
		tag_ids: Array<string>;
	};
	'activities.deleteContacts': {
		/** Specify up to 500 contacts by <code>contact_id</code> to delete; mutually exclusive with <code>list_ids</code>. */
		contact_ids?: Array<string>;
		/** The contacts on the lists (up to 50) specified will be deleted; mutually exclusive with <code>contact_ids</code>. */
		list_ids?: Array<string>;
	};
	'activities.deleteCustomFields': {
		/** The array of custom field IDs to delete. */
		custom_field_ids: Array<string>;
	};
	'activities.deleteLists': {
		/** The array of contact lists <code>list_id</code> to delete. */
		list_ids: Array<string>;
	};
	'activities.deleteTags': {
		/** The tag IDs (<code>tag_ids</code>) to delete. */
		tag_ids: Array<string>;
	};
	'activities.downloadContactExport': {
		/** The unique ID of the exported file provided in the results: section of the export contacts activity response. */
		file_export_id: string;
	};
	'activities.exportContacts': {
		/** Exports up to 500 specific contacts. This property is mutually exclusive with all other filtering criteria except with<code>status</code>. */
		contact_ids?: Array<string>;
		/** Exports all of the contacts inside of up to 50 contact lists. This property is mutually exclusive with all other filtering criteria except with either <code>status</code> or <code>exclude</code>. */
		list_ids?: Array<string>;
		/** Exports contacts assigned one or more of the tags (<code>tag_id</code>) specified. This property is mutually exclusive with all other filtering criteria. */
		tag_ids?: Array<string>;
		/** Set to <code>true</code> to only export contacts that subscribed within the last 30 days. Default setting is <code>false</code>. This property is mutually exclusive with all other filtering criteria except with either <code>list_ids</code> or <code>exclude</code>. */
		new_subscriber?: boolean;
		/** Specify the <code>segment_id</code> from which you want to export all contacts that meet the specified <code>segment_criteria</code>. You can only specify one <code>segment_id</code>. This property is mutually exclusive with all other filtering criteria. */
		segment_id?: number;
		/** By default , all fields are returned. Use this array to only export specific contact fields. You must export <code>email_address</code> to successfully export <code>email_optin_source</code>, <code>email_optin_date</code>, <code>email_optout_source</code>, <code>email_optout_date</code>, or… */
		fields?: Array<string>;
		/** Allows you to export only contacts that have a specific status value. This property is mutually exclusive with all other filtering criteria except with either <code>contact_ids</code> or <code>list_ids</code>. */
		status?: string;
		exclude?: {
			/** Excludes up to 50 specified contacts (<code>contact_id</code>) from being exported. This property is mutually exclusive with all other filtering criteria except with either <code>list_ids</code> or <code>new_subscriber</code> . */
			contact_ids?: Array<string>;
		};
	};
	'activities.get': {
		/** The unique ID of the activity to GET */
		activity_id: string;
	};
	'activities.importContactsCsv': {
		/** The CSV file you are importing must include either `email` or `sms_number` as a column heading. Other properties you can include using column headings are: `first_name`. `last_name`, `phone`, `job_title`, `anniversary`, `birthday_day`, `birthday_month`, `company_name`, `street`, `street2`,… */
		file: FileInput;
		/** Specify which contact lists you are adding all imported contacts to as an array of up to 50 contact `list_id` values. */
		list_ids: string;
		/** If importing contact `sms_number`s, use this parameter to specify how SMS consent was provided. If all contacts in the file provided their consent, set to `explicit` and include each contact's `sms_consent_date`. If all contacts in the file have not yet provided consent, set to `not_set`… */
		sms_permission_to_send?: 'not_set' | 'explicit';
	};
	'activities.importContactsJson': {
		/** An array containing the contacts to import. */
		import_data: Array<ConstantContactJsonImportContactInput>;
		/** Specify which contact lists you are adding all imported contacts to as an array of up to 50 contact <code>list_id</code> string values. */
		list_ids: Array<string>;
		/** Specifies if the contact gave <code>explicit</code> SMS permission or if the SMS permission was not set (<code>not_set</code>). If `explicit, the <code>sms_consent_date</code> must be provided. */
		sms_permission_to_send?: string;
	};
	'activities.list': {
		/** Specifies the number of results displayed per page of output, from 1 - 500, default = 50. */
		limit?: number;
		/** Use this parameter to filter the response to include only activities in one of the following states: cancelled, completed, failed, processing, or timed_out. */
		state?: 'processing' | 'completed' | 'cancelled' | 'failed' | 'timed_out';
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'activities.removeListMemberships': {
		/** Specifies the contacts to remove from your target list(s) using one of several mutually exclusive properties. */
		source: {
			/** Include up to 100 <code>list_id</code> values to remove all contact list members from your target list(s). This property is mutually exclusive with all other <code>source</code> properties. */
			list_ids?: Array<string>;
			/** Include up to 500 <code>contact_id</code> values to remove the contacts from your target lists. This property is mutually exclusive with all other <code>source</code> properties. */
			contact_ids?: Array<string>;
			/** Removes all active (billable) contacts from your targeted lists. This property is mutually exclusive with all other <code>source</code> properties. */
			all_active_contacts?: boolean;
			/** Removes all contacts that meet the selected <code>engagement_level </code> to your target lists. This property is mutually exclusive with all other <code>source</code> properties. */
			engagement_level?: string;
			/** Removes all contacts assigned with the specified <code>tag_id</code>s from your target lists. This property is mutually exclusive with all other <code>source</code> properties. */
			tag_ids?: Array<string>;
		};
		exclude?: {
			/** Excludes specified contacts (<code>contact_id</code>) from being deleted from the target list and only applicable if using either the <code>all_active_contacts</code> (billable) or <code>list_ids</code> as the source. */
			contact_ids?: Array<string>;
		};
		/** Specify up to 50 target <code>list_id</code>s from which to remove contacts. */
		list_ids: Array<string>;
	};
	'activities.removeTags': {
		/** Select the source used to identify contacts to which a tag is added or removed. Source types are mutually exclusive. */
		source: {
			/** An array of contacts IDs. */
			contact_ids?: Array<string>;
			/** An array of list IDs ( <code>list_id</code> ). */
			list_ids?: Array<string>;
			/** An array of tags ( <code>tag_id</code> ). */
			tag_ids?: Array<string>;
			/** Use to identify contacts with an active (billable) status. */
			all_active_contacts?: boolean;
			/** Use to identify newly subscribed contacts. */
			new_subscriber?: boolean;
		};
		/** Use to exclude specified contacts from being added or removed from a tag. Only applicable if the specified source is either <code>all_active_contacts</code> (billable) or <code>list_ids</code>. */
		exclude?: {
			/** Identifies the contacts, by <code>contact_id</code>, to exclude from the add or remove tags activity. */
			contact_ids?: Array<string>;
		};
		/** An array of tags (<code>tag_id</code>) to add to all contacts meeting the specified source criteria. */
		tag_ids: Array<string>;
	};
	'automations.create': {
		/** Use this query parameter to provide a workflow name and override the default name. */
		workflowName?: string;
		/** List of parameters that filter or configure the trigger (e.g., list IDs for list_join). */
		parameters?: Array<ConstantContactParameterDtoInput>;
		/** Action name. Required for type Action or Date. Identifies the specific trigger (e.g., list_join, calendar_date, visits_page). */
		action_name?: string;
		/** Time window for Date-type triggers. Sets when the trigger runs relative to the contact's date. Uses ISO 8601 period format (e.g., P0D, P7D, P-7D). | Example Scenario | after | before | |----------|--------|--------| | On the day | `P0D` | `P1D` | | 7 days before | `P-7D` | `P-6D` | | 7 days… */
		bounds?: {
			/** Start of the window relative to the contact date in ISO 8601 period format (e.g., P0D = on the day, P-7D = 7 days before). */
			after?: string;
			/** End of the window relative to the contact date in ISO 8601 period format (e.g., P1D = 1 day after, P0D = on the day). */
			before?: string;
		};
		/** Engagement level for engagement_level triggers (e.g., SOMEWHAT, LEAST). */
		engagement_level?: string;
		/** Segment ID for segment_join triggers. */
		segment_id?: string;
		/** Date configuration for Date-type triggers (e.g., birthday, anniversary). Specifies which contact fields supply the date. */
		trigger_date?: {
			/** Contact field that contains the full date. Must include 'record.' prefix (e.g., record.anniversary). */
			date_field?: string;
			/** Contact field that contains the day-of-month value. Must include 'record.' prefix (e.g., record.birthday_day). */
			day_field?: string;
			/** Contact field that contains the month value. Must include 'record.' prefix (e.g., record.birthday_month). */
			month_field?: string;
			/** Where the date is represented (e.g., Profile). */
			type?: string;
		};
		/** Trigger type. Determines how the trigger is evaluated (e.g., Action, Date, segment_join). */
		type?: string;
		/** Deduplication key: run the workflow at most once per contact per this value (e.g., list_ids, contact_id). */
		unique_by?: string;
	};
	'automations.get': {
		/** Automation workflow identifier. */
		automation_flow_id: string;
	};
	'automations.list': {
		/** Filter by channel */
		channel?: string;
		/** Sort direction, ASC or DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Filter by how the workflow was created */
		created_from?: 'SCRATCH' | 'TEMPLATE';
		/** Filter by goal tags (e.g. post_purchase_followup, up_sell_and_cross_sell) */
		goals?: string;
		/** Find by workflow name (exact match) */
		name?: string;
	};
	'automations.update': {
		/** Automation workflow identifier. */
		automation_flow_id: string;
		automation_flow?: ConstantContactAutomationCampaignInput;
	};
	'campaignSchedules.getPreview': {
		/** The unique ID for an email campaign activity. */
		campaign_activity_id: string;
	};
	'campaignSchedules.list': {
		/** The unique ID for an email campaign activity. */
		campaign_activity_id: string;
	};
	'campaignSchedules.listSendHistory': {
		/** The unique ID for an email campaign activity. You can return the send history for `primary_email` and `resend` role email campaign activities. */
		campaign_activity_id: string;
	};
	'campaignSchedules.schedule': {
		/** The unique ID for an email campaign activity. You can only schedule email campaign activities that have the `primary_email` role. */
		campaign_activity_id: string;
		/** The date when Constant Contact will send the email campaign activity to contacts in ISO-8601 format. For example, <code>2022-05-17</code> and <code>2022-05-17T16:37:59.091Z</code> are valid dates. Use <code>"0"</code> as the date to have Constant Contact immediately send the email campaign… */
		scheduled_date: string;
	};
	'campaignSchedules.sendTest': {
		/** The unique ID for an email campaign activity. You can only test send email campaign activities that have the `primary_email` role. */
		campaign_activity_id: string;
		/** The recipients of the test email as an array of email address strings. You can send a test email to up to 5 different email addresses at a time. */
		email_addresses: Array<string>;
		/** A personal message for the recipients of the test email. Constant Contact displays this message before the email campaign activity content. */
		personal_message?: string;
	};
	'campaignSchedules.unschedule': {
		/** The unique ID for an email campaign activity. */
		campaign_activity_id: string;
	};
	'campaigns.create': {
		/** The unique and descriptive name that you specify for the email campaign. */
		name: string;
		/** The content of the email campaign as an array that contains a single email campaign activity object. */
		email_campaign_activities: Array<ConstantContactEmailCampaignActivityInputInput>;
	};
	'campaigns.delete': {
		/** The unique ID for the email campaign you are deleting. */
		campaign_id: string;
	};
	'campaigns.deleteNonOpenerResend': {
		/** The unique ID for the primary email campaign activity. */
		campaign_activity_id: string;
		/** The unique ID associated with the resend for the email campaign activity (for example: `389093`). If the email campaign activity is currently in draft status, specify `DRAFT` as the ID. */
		resend_request_id: string;
	};
	'campaigns.get': {
		/** The ID (UUID format) that uniquely identifies this email campaign. */
		campaign_id: string;
	};
	'campaigns.getActivity': {
		/** The unique ID for an email campaign activity. */
		campaign_activity_id: string;
		/** Use the `include` query parameter to enter a comma separated list of additional email campaign activity properties for the V3 API to return. Valid values are `physical_address_in_footer`, `permalink_url`, `html_content`, and `document_properties`. */
		include?: Array<
			| 'physical_address_in_footer'
			| 'permalink_url'
			| 'html_content'
			| 'document_properties'
		>;
	};
	'campaigns.getLegacyIdMappings': {
		/** Comma separated list of V2 API `campaignId` values. You can enter up to 50 V2 `campaignId` values in each request. */
		v2_email_campaign_ids: Array<string>;
	};
	'campaigns.list': {
		/** Specifies the number of campaigns to display on each page of output that is returned (from return 1 - 500). The default returns 50 campaigns per page. */
		limit?: number;
		/** Use to return email campaigns with `updated_at` timestamps that are before a specific date and time (in ISO-8601 format). Use with the `after_date` query parameter to get email campaigns sent within a specific date range. */
		before_date?: string;
		/** Use to return email campaigns with last `updated_at` timestamps that are after a specific date and time (in ISO-8601 format). Use with the `before_date` query parameter to get email campaigns sent within a specific date range. */
		after_date?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'campaigns.listNonOpenerResends': {
		/** The unique ID for the primary email campaign activity. */
		campaign_activity_id: string;
	};
	'campaigns.rename': {
		/** The unique identifier for an email campaign. */
		campaign_id: string;
		/** The updated email campaign name. The email campaign name must be unique. */
		name: string;
	};
	'campaigns.scheduleNonOpenerResend': {
		/** The unique ID for the primary email campaign activity. */
		campaign_activity_id: string;
		/** The subject line used when resending the email campaign activity. */
		resend_subject: string;
		/** The number of days to wait before Constant Contact resends the email. Valid values include <code>1</code> to <code>10</code> days. This property is mutually exclusive with <code>delay_minutes</code>. This value is only returned in the response results if the resend activity was created with… */
		delay_days?: number;
		/** The number of minutes to wait before Constant Contact resends the email campaign activity. There are 1,440 minutes in a day. Valid values includes a minimum of <code>720</code> (12 hours) and a maximum of <code>14,400</code> minutes (10 days). This property is mutually exclusive with… */
		delay_minutes?: number;
	};
	'campaigns.updateActivity': {
		/** The unique ID for the email campaign activity you are updating. */
		campaign_activity_id: string;
		/** The contacts that Constant Contact sends the email campaign activity to as an array of contact <code>list_id</code> values. You cannot use contact lists and segments at the same time in an email campaign activity. */
		contact_list_ids?: Array<string>;
		/** The contacts that Constant Contact sends the email campaign activity to as an array containing a single <code>segment_id</code> value. Only <code>format_type</code> 3, 4, and 5 email campaign activities support segments. You cannot use contact lists and segments at the same time in an email… */
		segment_ids?: Array<number>;
		/** The email "From Email" field for the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
		from_email: string;
		/** The email "From Name" field for the email campaign activity. */
		from_name: string;
		/** The email "Reply To Email" field for the email campaign activity. You must use a confirmed Constant Contact account email address. Make a GET call to <code>/account/emails</code> to return a collection of account emails and their confirmation status. */
		reply_to_email: string;
		/** The email "Subject" field for the email campaign activity. */
		subject: string;
		/** The HTML or XHTML content for the email campaign activity. Only <code>format_type</code> 1 and 5 (legacy custom code emails or modern custom code emails) can contain <code>html_content</code>. */
		html_content?: string;
		/** The email preheader for the email campaign activity. Only <code>format_type</code> 3, 4, and 5 email campaign activities use the preheader property. */
		preheader?: string;
		/** The physical address of the organization that is sending the email campaign. Constant Contact displays this information to contacts in the email message footer. */
		physical_address_in_footer?: ConstantContactEmailPhysicalAddressInput;
		/** Identifies the email document used in an email editor (format_type 4) email campaign. */
		document_id?: string;
		/** Identifies the source of the campaign if it was created by a platform external to Constant Contact. */
		external_source_type?: string;
		/** URL of the source asset in the external platform. */
		external_source_url?: string;
		/** An object that contains optional properties for legacy format type emails (<code>format_type</code> 1 and 2). If you attempt to add a property that does apply to the email <code>format_type</code>, the API will ignore the property. */
		document_properties?: {
			/** Contains style sheet elements for XHTML letter format emails. This property applies only to <code>format_type</code> 1. */
			style_content?: string;
			/** The greeting used in the email message. This property applies only to <code>format_type</code> 1. */
			greeting_salutation?: string;
			/** The type of name the campaign uses to greet the contact. Valid values are <code>F</code> (First Name), <code>L</code> (Last Name), <code>B</code> (First and Last Name), or <code>N</code> (No greeting). By default, the value is <code>N</code>. This property applies only to <code>format_type</code> 1. */
			greeting_name_type?: string;
			/** A fallback text string the campaign uses to greet the contact when the <code>greeting_name_type</code> is not available or set to <code>N</code>. This property applies only to <code>format_type</code> 1. */
			greeting_secondary?: string;
			/** If <code>true</code>, the email footer includes a link for subscribing to the list. If <code>false</code>, the message footer does not include a link for subscribing to the list. By default, the value is <code>false</code>. This property applies only to <code>format_type</code> 1. */
			subscribe_link_enabled?: string;
			/** The text displayed as the name for the subscribe link in the email footer. This property applies only to <code>format_type</code> 1. */
			subscribe_link_name?: string;
			/** Contains the text content that Constant Contact displays to contacts when their email client cannot display HTML email. If you do not specify text content, Constant Contact displays "Greetings!" as the text content. This property applies only to <code>format_type</code> 1. */
			text_content?: string;
			/** If <code>true</code>, Constant Contact displays your <code>permission_reminder</code> message to contacts at top of the email. If <code>false</code>, Constant Contact does not display the message. By default, the value is <code>false</code>. This property applies to <code>format_type</code> 1 and 2. */
			permission_reminder_enabled?: string;
			/** The message text Constant Contact displays at the top of the email message to remind users that they are subscribed to an email list. This property applies to <code>format_type</code> 1 and 2. */
			permission_reminder?: string;
			/** If <code>true</code>, Constant Contact displays the view as web page email message. If <code>false</code> Constant Contact does not display the message. By default, the value is <code>false</code>. This property applies to <code>format_type</code> 1 and 2. */
			view_as_webpage_enabled?: string;
			/** The text Constant Contact displays before the view as web page link at the top of the email. This property applies to <code>format_type</code> 1 and 2. */
			view_as_webpage_text?: string;
			/** The name of the link that users can click to view the email as a web page. This property applies to <code>format_type</code> 1 and 2. */
			view_as_webpage_link_name?: string;
			/** If <code>true</code>, when the user forwards an email message the footer includes a link for subscribing to the list. If <code>false</code>, when a user forwards an email message the footer does not include a link for subscribing to the list. By default, the value is <code>false</code>. This… */
			forward_email_link_enabled?: string;
			/** The text displayed as the name for the forward email link in the footer when a user forwards an email. This property applies to <code>format_type</code> 1 and 2. */
			forward_email_link_name?: string;
		};
	};
	'contactReports.getActivitySummary': {
		/** The contact id which is requesting tracking activity data (e.g. aa9ff7b0-478d-11e6-8059-00163e3c8e19) */
		contact_id: string;
		/** The starting date, in ISO 8601 format, to use to get campaigns. For example: 2019-01-01T00:00:00-0500. */
		start: string;
		/** The ending date, in ISO 8601 format, to use to get campaigns. For example: 2019-12-01T00:00:00-0500. */
		end: string;
	};
	'contactReports.getCampaignPerformance': {
		/** The date range start in ISO 8601 format (e.g. '2016-01-27T21:56:37.011Z') */
		start_at?: string;
		/** The date range end in ISO 8601 format (e.g. '2016-01-27T21:56:37.011Z') */
		end_at?: string;
		/** Number of campaign stats to return in a single request. */
		count?: string;
		/** Filter campaigns by adjusted_timestamp (default) or start_at. */
		filter?: string;
	};
	'contactReports.getOpenAndClickRates': {
		/** The contact id which is requesting tracking activity data (e.g. aa9ff7b0-478d-11e6-8059-00163e3c8e19) */
		contact_id: string;
		/** The starting date, in ISO 8601 format, to use to get campaigns. For example: 2019-01-01T00:00:00-0500. */
		start: string;
		/** The ending date, in ISO 8601 format, to use to get campaigns. For example: 2019-12-01T00:00:00-0500. */
		end: string;
	};
	'contactReports.listTrackedActivities': {
		/** The contact's ID for which tracking activity data is requested. */
		contact_id: string;
		/** Specify one or more tracking activity types to include as a comma-delimited string. The `tracking_activities_list` and `tracking_activities_type` query parameters are mutually exclusive. */
		tracking_activities_list?: Array<string>;
		/** Specify one or more tracking activity types to include as an array. The `tracking_activities_list` and `tracking_activities_type` query parameters are mutually exclusive. */
		tracking_activity_type?: Array<string>;
		/** Default (`true`) returns campaign activity names in the results. Not including campaign activity names in the results (`false`), is more efficient. */
		include_campaign_activity_names?: boolean;
		/** The number of tracking activities to return in a single page. Valid values are 1 to 100. Default is 100. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'contacts.count': {
		/** Use to return the total number of contacts that subscribed within the last 30 days in the results. */
		include?: 'new_subscriber';
	};
	'contacts.create': {
		email_address?: ConstantContactEmailAddressPostInput;
		/** The first name of the contact. */
		first_name?: string;
		/** The last name of the contact. */
		last_name?: string;
		/** The job title of the contact. */
		job_title?: string;
		/** The name of the company where the contact works. */
		company_name?: string;
		/** Describes who added the contact; valid values are <code>Contact</code> or <code>Account</code>. Your integration must accurately identify <code>create_source</code> for compliance reasons; value is set on POST, and is read-only going forward. */
		create_source?: string;
		/** The month value for the contact's birthday. Valid values are from 1 through 12. The <code>birthday_month</code> property is required if you use <code>birthday_day</code>. */
		birthday_month?: number;
		/** The day value for the contact's birthday. Valid values are from 1 through 31. The <code>birthday_day</code> property is required if you use <code>birthday_month</code>. */
		birthday_day?: number;
		/** The anniversary date for the contact. For example, this value could be the date when the contact first became a customer of an organization in Constant Contact. Valid date formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D,M-D-YYYY, or M-DD-YYYY. */
		anniversary?: string;
		/** Array of up to 25 <code>custom_field</code> key value pairs. */
		custom_fields?: Array<ConstantContactContactCustomFieldInput>;
		/** Array of up to 3 phone numbers subresources. */
		phone_numbers?: Array<ConstantContactPhoneNumberPutInput>;
		/** Array of up to 3 street address subresources. */
		street_addresses?: Array<ConstantContactStreetAddressPutInput>;
		/** Array of <code>list_id</code>s to which the contact is being subscribed, up to a maximum of 50. */
		list_memberships?: Array<string>;
		/** Array of tags (<code>tag_id</code>) assigned to the contact, up to a maximum of 50. */
		taggings?: Array<string>;
		/** An array of notes about the contact. */
		notes?: Array<ConstantContactNoteInput>;
		sms_channel?: ConstantContactContactSmsChannelInput;
	};
	'contacts.delete': {
		/** Unique ID of contact to DELETE */
		contact_id: string;
	};
	'contacts.get': {
		/** Unique ID of contact to GET */
		contact_id: string;
		/** Use `include` to specify which contact sub-resources to include in the response. Use a comma to separate multiple sub-resources. Valid values: `custom_fields`, `list_memberships`, `phone_numbers`, `street_addresses`, `notes`, and `taggings`. */
		include?: Array<
			| 'custom_fields'
			| 'list_memberships'
			| 'phone_numbers'
			| 'street_addresses'
			| 'taggings'
			| 'notes'
		>;
	};
	'contacts.getLegacyIdMappings': {
		/** Comma delimited list of V2 API contact `ids` to cross-reference with the V3 API `contact_id` value. Endpoint accepts a maximum of 500 ids at a time. */
		sequence_ids: Array<string>;
	};
	'contacts.getSmsEngagementHistory': {
		/** The contact's unique ID. */
		contact_id: string;
	};
	'contacts.list': {
		/** Use the `status` query parameter to search for contacts by status. This parameter accepts one or more comma separated values: `all`, `active`, `deleted`, `not_set`, `pending_confirmation`, `temp_hold`, and `unsubscribed`. */
		status?: Array<
			| 'all'
			| 'active'
			| 'deleted'
			| 'not_set'
			| 'pending_confirmation'
			| 'temp_hold'
			| 'unsubscribed'
		>;
		/** Use the `email` query parameter to search for a contact using a specific email address. */
		email?: string;
		/** Use the `lists` query parameter to search for contacts that are members of one or more specified lists. Use a comma to separate multiple `list_id` values, up to a maximum of 25. */
		lists?: string;
		/** Use to get contacts that meet the segment criteria for a single specified `segment_id`. This query parameter can only be combined with the limit query parameter. When using the `segment_id` query parameter, the V3 API may return a 202 response code instead of a 200 response. The 202 response… */
		segment_id?: string;
		/** Use to get contact details for up to 50 specified tags. Use a comma to separate each `tag_id`. */
		tags?: string;
		/** Use `updated_after` to search for contacts that have been updated after the date you specify. To search for updated contacts within a date range, specify both `updated_after` and `updated_before` dates. Accepts ISO-8601 formatted dates. */
		updated_after?: string;
		/** Use `updated_before` to search for contacts that have been updated before a specified date. To search for updated contacts within a date range, specify both `updated_after` and `updated_before` dates. Accepts ISO-8601 formatted dates. */
		updated_before?: string;
		/** Use `created_after` to search for contacts created after a specified date. To search for contacts created within a date range, specify both `created_after` and `created_before` dates. Accepts ISO-8601 formatted dates. */
		created_after?: string;
		/** Use `created_before` to search for contacts created before a specified date. To search for contacts created within a date range, specify both `created_after` and `created_before` dates. Accepts ISO-8601 formatted dates. */
		created_before?: string;
		/** Use `optout_after` to search for contacts that unsubscribed after a specified date. */
		optout_after?: string;
		/** Use `optout_before` to search for contacts that unsubscribed before a specified date. */
		optout_before?: string;
		/** Use `include` to specify which contact sub-resources to include in the response. Use a comma to separate multiple sub-resources. Valid values: `custom_fields`, `list_memberships`, `taggings`, `notes`,`phone_numbers`, `street_addresses`. */
		include?: Array<
			| 'custom_fields'
			| 'list_memberships'
			| 'phone_numbers'
			| 'street_addresses'
			| 'taggings'
			| 'notes'
		>;
		/** Use to get contacts by their SMS status. This parameter accepts one or more comma separated values: `all`, `explicit`, `unsubscribed`, `pending_confirmation`, `not_set`. */
		sms_status?: Array<
			'all' | 'explicit' | 'unsubscribed' | 'pending_confirmation' | 'not_set'
		>;
		/** Set `include_count=true` to include the total number of contacts (`contacts_count`) that meet all search criteria in the response body. */
		include_count?: boolean;
		/** Specifies the number of results displayed per page of output in the response, from 1 - 500, default = 50. */
		limit?: number;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'contacts.resubscribe': {
		/** The ID that uniquely identifies the contact to resubscribe. */
		contact_id: string;
		/** Array of list id values. Constant Contact adds the resubscribed contact to the contact lists you provide in the array. */
		list_ids: Array<string>;
	};
	'contacts.update': {
		/** Unique ID of contact to update */
		contact_id: string;
		email_address?: ConstantContactEmailAddressPutInput;
		/** The contact's first name */
		first_name?: string;
		/** The contact's last name */
		last_name?: string;
		/** The contact's job title */
		job_title?: string;
		/** Name of the company the contact works for. */
		company_name?: string;
		/** Accepts values from 1-12; must be used with <code>birthday_day</code> */
		birthday_month?: number;
		/** Accepts values from 1-31; must be used with <code>birthday_month</code> */
		birthday_day?: number;
		/** The anniversary date; Accepted formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D, MM-DD-YYYY, M-D-YYYY */
		anniversary?: string;
		/** Identifies who last updated the contact; valid values are <code>Contact</code> or <code>Account</code>. */
		update_source: string;
		/** Array of up to 25 <code>custom_field</code> subresources. */
		custom_fields?: Array<ConstantContactContactCustomFieldInput>;
		/** Array of up to 3 <code>phone_numbers</code> subresources. */
		phone_numbers?: Array<ConstantContactPhoneNumberPutInput>;
		/** Array of up to 3 <code>street_addresses</code> subresources. */
		street_addresses?: Array<ConstantContactStreetAddressPutInput>;
		/** Array of up to 50 <code>list_ids</code> to which the contact is subscribed. */
		list_memberships?: Array<string>;
		/** Array of tags (<code>tag_id</code>) assigned to the contact, up to a maximum of 50. */
		taggings?: Array<string>;
		/** An array of notes about the contact listed by most recent note first. */
		notes?: Array<ConstantContactNoteInput>;
		sms_channel?: ConstantContactContactSmsChannelInput;
	};
	'contacts.upsertFromSignupForm': {
		/** The email address for the contact. This method identifies each unique contact using their email address. If the email address exists in the account, this method updates the contact. If the email address is new, this method creates a new contact. */
		email_address?: string;
		/** The first name of the contact. */
		first_name?: string;
		/** The last name of the contact. */
		last_name?: string;
		/** The job title of the contact. */
		job_title?: string;
		/** The name of the company where the contact works. */
		company_name?: string;
		/** The phone number for the contact. */
		phone_number?: string;
		/** The contact lists you want to add the contact to as an array of up to 50 contact <code>list_id</code> values. You must include at least one <code>list_id</code>. */
		list_memberships: Array<string>;
		/** The custom fields you want to add to the contact as an array of up to 50 custom field objects. */
		custom_fields?: Array<ConstantContactCreateOrUpdateContactCustomFieldInput>;
		/** The anniversary date for the contact. For example, this value could be the date when the contact first became a customer of an organization in Constant Contact. Valid date formats are MM/DD/YYYY, M/D/YYYY, YYYY/MM/DD, YYYY/M/D, YYYY-MM-DD, YYYY-M-D,M-D-YYYY, or M-DD-YYYY. */
		anniversary?: string;
		/** The month value for the contact's birthday. Valid values are from 1 through 12. The <code>birthday_month</code> property is required if you use <code>birthday_day</code>. */
		birthday_month?: number;
		/** The day value for the contact's birthday. Valid values are from 1 through 31. The <code>birthday_day</code> property is required if you use <code>birthday_month</code>. */
		birthday_day?: number;
		street_address?: {
			/** The type of street address for the contact. Valid values are <code>home</code>, <code>work</code>, or <code>other</code>. */
			kind: string;
			/** The number and street of the contact's address. */
			street?: string;
			/** The name of the city for the contact's address. */
			city?: string;
			/** The name of the state or province for the contact's address. */
			state?: string;
			/** The zip or postal code for the contact's address. */
			postal_code?: string;
			/** The name of the country for the contact's address. */
			country?: string;
		};
		sms_channel?: ConstantContactJmmlSmsChannelInput;
	};
	'customFields.create': {
		/** The custom field name to display in the UI (free-form text). */
		label?: string;
		/** The type of data to store in the custom field. */
		type?: string;
		metadata?: ConstantContactCustomFieldMetadataInput;
		/** Array of choices for custom fields of type: <code>single_select</code> or <code>multi_select</code>. Maximum number of elements for <code>checkbox</code> and <code>radio</code> display types is 20. Maximum number of elements for a <code>dropdown</code> is 100. */
		choices?: Array<ConstantContactCustomFieldChoiceRequestInput>;
		/** Available if data type is <code>date</code>. Displays <code>1</code> if using legacy date fields where values are stored as strings. Displays <code>2</code> if using new date fields where values are stored as actual dates to support date comparisons and validations. */
		version?: number;
	};
	'customFields.delete': {
		/** The ID that uniquely identifies the custom field to delete. */
		custom_field_id: string;
	};
	'customFields.get': {
		/** The ID that uniquely identifies the custom field. */
		custom_field_id: string;
	};
	'customFields.list': {
		/** Specifies the number of results displayed per page of output, from 1 - 100, default = 50. */
		limit?: number;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'customFields.update': {
		/** The ID that uniquely identifies the custom field to update. */
		custom_field_id: string;
		/** The custom field name to display in the UI (free-form text). */
		label?: string;
		/** Array of choices for custom fields of type: <code>single_select</code> or <code>multi_select</code>. Maximum number of elements for <code>checkbox</code> and <code>radio</code> display types is 20. Maximum number of elements for a <code>dropdown</code> is 100. */
		choices?: Array<ConstantContactCustomFieldChoicePutRequestInput>;
	};
	'emailReports.getActivitySummary': {
		/** A comma-separated list of `campaign_activity_id`s (UUID's). */
		campaign_activity_ids: string;
	};
	'emailReports.getCampaignSummary': {
		/** A comma-separated list of `campaign_id`s (UUID's). */
		campaign_ids: string;
	};
	'emailReports.listActivityLinks': {
		/** The unique ID for an email campaign activity. */
		campaign_activity_id: string;
		/** Set this query parameter to `true` to return details for links that were not clicked in the response results. */
		no_clicks?: boolean;
	};
	'emailReports.listBounces': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** To return results for a specific bounce code, select the `bounce_code` from the drop-down list. To return results for multiple codes, repeat the bounce code parameter for each. For example, to return results for bounce codes `B` and `D` use `bounce_code=B&bounce_code=D`. */
		bounce_code?: Array<'B' | 'D' | 'F' | 'S' | 'V' | 'X' | 'Z'>;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listCampaignSummaries': {
		/** Use the `limit` query parameter to limit the number of email campaign summaries to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listClicks': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The ID that uniquely identifies a single link URL for which you want to get a clicks report. */
		url_id?: number;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listForwards': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listNonOpeners': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listOpens': {
		/** The unique ID for an email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listOptOuts': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listSends': {
		/** The unique ID for an email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'emailReports.listUniqueOpens': {
		/** The ID that uniquely identifies the email campaign activity to use for this report. */
		campaign_activity_id: string;
		/** The number of tracking activities to return on a page. */
		limit?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'events.checkInTickets': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** Array of order ticket keys to process. */
		order_ticket_keys: Array<string>;
	};
	'events.copy': {
		/** The ID of the event to copy. */
		event_id: string;
		/** Name for the copied event. Must be unique for the account. */
		target_event_name: string;
		/** Optional array of campaign activity UUIDs to copy. If not provided, all activities are copied. */
		source_campaign_activities?: Array<string>;
	};
	'events.createDefault': {
		/** Name for the new event. If not provided, a default name will be generated. */
		name?: string;
		/** Event start time in ISO 8601 format. If not provided, defaults to a future date. */
		start_time?: string;
		/** Event end time in ISO 8601 format. If not provided, defaults to one hour after start time. */
		end_time?: string;
		/** Placeholder campaign ID for the event. */
		placeholder_campaign_id?: string;
	};
	'events.get': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** Use to include (`true`) or exclude (`false`) event setting properties in the results. */
		include?: boolean;
	};
	'events.getRegistration': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** The track key that uniquely identifies the event track. */
		track_id: string;
		/** The ID that uniquely identifies the registration. */
		registration_id: string;
	};
	'events.list': {
		/** Use to return only events that meet the specified status. Acceptable values include `ACTIVE`,`DRAFT`, `COMPLETE`, `DELETED`,`CANCELLED`, and `ERROR`. */
		event_status?: string;
		/** Use to return only events that include the specified text. */
		search_text?: string;
		/** Use to sort resulting events by one of the following properties: `name`, `start_time`, `end_time`, `created_time`, or `updated_time`. */
		sort_by?: string;
		/** Sort order for the `sort_by parameter`. Accepted values include `ASC` (ascending) or `DESC` (descending). Defaults to `ASC` if `sort_by` is provided. */
		sort_order?: string;
		/** Limit the number of results to return per page. Default and maximum is `100`. */
		limit?: string;
		/** Cursor for retrieving the previous page of results. This value is obtained from the `prev_cursor` field in a previous response. */
		prev?: string;
		/** Cursor for retrieving the next page of results. This value is obtained from the `next_cursor` field in a previous response. */
		next?: string;
	};
	'events.listRegistrations': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** The track ID that uniquely identifies the event track. */
		track_id: string;
		/** Filter registration results by status. */
		registration_status?:
			| 'PENDING'
			| 'REGISTERED'
			| 'CANCELED'
			| 'EXPIRED'
			| 'IN_PROGRESS, FAILED';
		/** Filter registration results by payment status. */
		payment_status?:
			| 'PENDING'
			| 'PAID'
			| 'REFUNDED'
			| 'CANCELLED'
			| 'FAILED'
			| 'CHARGED_BACK';
		/** Filter registration results by first name, last name, or email address. */
		search_text?: string;
		/** Specify the field to use to sort the results. */
		sort_by?:
			| 'first_name'
			| 'last_name'
			| 'email_address'
			| 'registration_status'
			| 'payment_status'
			| 'tickets'
			| 'total';
		/** Use to specify how you want the results sorted. */
		sort_order?: 'ASC' | 'DESC';
		/** Alternative to the <code>limit</code> parameter to limit the number of results returned per page. If specifying both the <code>limit</code> and <code>page_size</code> query parameters, they must be the same value. */
		page_size?: string;
		/** Limit the number of results returned per page. If specifying both the <code>limit</code> and <code>page_size</code> query parameters, they must be the same value. */
		limit?: string;
		/** Cursor for pagination used to get the previous page of results (mutually exclusive with <code>next</code>). */
		prev?: string;
		/** Cursor for pagination used to get the next page of results (mutually exclusive with <code>prev</code>). */
		next?: string;
	};
	'events.undoCheckInTickets': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** Array of order ticket keys to process. */
		order_ticket_keys: Array<string>;
	};
	'events.update': {
		/** The ID that uniquely identifies the event to update. */
		event_id: string;
		/** Provides the event description. */
		description?: string;
		/** The title for the event. The title does not have to be unique for an account. */
		title?: string;
		/** The name of the event, has to be unique for the account. */
		name?: string;
		/** The system assigned ID that uniquely identifies the event and is identical to the `event_id`. */
		campaign_id?: string;
		/** The date the event starts. */
		event_start: string;
		/** The date the event ends. */
		event_end: string;
		/** Identifies the event type. */
		event_type?: string;
		/** The contact information associated with the event. */
		contact?: ConstantContactContactDtoInput;
		/** The time the event was created, in ISO format. Read-only. */
		create_time?: string;
		/** The date and time the event was last modified. */
		last_update_time?: string;
		address?: ConstantContactAddressDtoInput;
		/** The accepted currency for payments. Required for events collecting payments ['AUD','BRL','CAD','CHF','CZK','DKK','EUR','GBP','HKD','HUF','ILS','JPY','MXN','MYR','NOK','NZD','PHP','PLN','RUB','SEK','SGD','THB','TRY','TWD','USD'] */
		currency_type?: string;
		default_track?: ConstantContactTrackDtoInput;
		/** Display or hide event contact information on the registration form and registration confirmation message. */
		display_contact_flag?: boolean;
		/** Display or hide the event end time on the registration form and registration confirmation message. */
		display_end_time_flag?: boolean;
		/** Display the event on the Event Calendar. */
		display_on_calendar_flag?: boolean;
		/** Display the time zone on the registration form and registration confirmation message. */
		display_time_zone_flag?: boolean;
		/** Includes additional event information. */
		event_metadata?: ConstantContactEventMetaDataDtoInput;
		/** The short code to use for the event. */
		event_code?: string;
		event_settings?: ConstantContactEventSettingsDtoInput;
		/** Specifies if the event is physical and/or virtual, or to be determined. */
		location_type?: string;
		/** If `true`, sends an email to the event owner when a registration is made. */
		notify_owner_on_reg?: boolean;
		/** The online meeting information for a virtual event. */
		online_meeting?: ConstantContactOnlineMeetingDtoInput;
		/** Specifies the event's current status. */
		status?: string;
		/** The time zone where the event takes place. */
		time_zone?: string;
	};
	'events.updateRegistrationPaymentStatus': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** The track key that uniquely identifies the event track. */
		track_id: string;
		/** List of registration IDs to update. */
		registration_ids: Array<string>;
		/** New payment status to set. */
		payment_status: string;
	};
	'events.updateRegistrationStatus': {
		/** The ID that uniquely identifies the event. */
		event_id: string;
		/** The track key that uniquely identifies the event track. */
		track_id: string;
		/** Override count flag. */
		increase_count?: boolean;
		/** Override item count flag. */
		increase_item_count?: boolean;
		/** Return items to inventory flag. Defaults to `true`. */
		return_items_to_inventory?: boolean;
		/** List of registration IDs to update. */
		registration_ids: Array<string>;
		/** New registration status to set. */
		registration_status: string;
	};
	'landingPageReports.listContactAdds': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to only include contacts that contain a certain value. This parameter does full and partial matches and applies to the contact first name, last name, and email fields. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'landingPageReports.listContactOpens': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact open results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to only include contacts that contain a certain value. This parameter does full and partial matches and applies to the contact first name, last name, and email fields. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'landingPageReports.listUniqueContactClicks': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact click results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to return only contacts that match a contacts full or partial first or last name, or email. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'landingPageReports.listUniqueContactOpens': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact open results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to only include contacts that contain a certain value. This parameter does full and partial matches and applies to the contact first name, last name, and email fields. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'landingPageReports.listUniqueContactUpdates': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact open results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to only include contacts that contain a certain value. This parameter does full and partial matches and applies to the contact first name, last name, and email fields. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'landingPageReports.listUniqueSmsOptIns': {
		/** The landing page `campaign_activity_id` (UUID's) to use to get unique contact click results. */
		campaign_activity_id: string;
		/** Use to limit the number of contact tracking activities to return on a single page. The default is `50` and the maximum is `500` per page. */
		limit?: string;
		/** Use to filter the results to return only contacts that match a contacts full or partial first or last name, or email. For example: Josie or Jo. */
		contacts_filter?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'lists.create': {
		/** The name given to the contact list */
		name: string;
		/** Identifies whether or not the account has favorited the contact list. */
		favorite: boolean;
		/** Text describing the list. */
		description?: string;
	};
	'lists.delete': {
		/** Unique ID of the list to delete */
		list_id: string;
	};
	'lists.get': {
		/** The system generated ID that uniquely identifies a contact list. */
		list_id: string;
		/** Returns the total number of contacts per list that meet your selection criteria. Set the `include_membership_count` to `active`, to count only active contacts, or `all` to include all contacts in the count. */
		include_membership_count?: 'all' | 'active';
	};
	'lists.getLegacyIdMappings': {
		/** Comma delimited list of V2 API list `ids` to cross-reference with the V3 API `list_id` value. Endpoint accepts a maximum of 500 ids at a time. */
		sequence_ids: Array<string>;
	};
	'lists.list': {
		/** Use to specify the number of results displayed per page of output, from 1 - 500, default = 50. */
		limit?: number;
		/** Set `include_count` to `true` to return the total number of contact lists that meet your selection criteria. */
		include_count?: boolean;
		/** Use to include the total number of contacts per list. Set to `active`, to count only active (mailable) contacts, or `all` to count all contacts. */
		include_membership_count?: 'all' | 'active';
		/** Use to get details for a single list by entering the full name of the list. */
		name?: string;
		/** Use to get lists by status. Accepts comma-separated status values. */
		status?: 'all' | 'active' | 'deleted';
		/** Use to return lists by channel type. The default value is `email`. */
		channel_type?: 'email' | 'sms';
		/** Set to `true` to return the total number of SMS members in each list. Only applicable when `channel_type` is `sms`. Default is `false`. */
		include_sms_membership_count?: boolean;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'lists.update': {
		/** Unique ID of the contact list to update */
		list_id: string;
		/** The name given to the contact list */
		name: string;
		/** Identifies whether or not the account has favorited the contact list. */
		favorite: boolean;
		/** Text describing the list. */
		description?: string;
	};
	'segments.create': {
		/** The segment's unique descriptive name. */
		name: string;
		/** The <code>segment_criteria</code> specifies the contact data that Constant Contact uses to evaluate and identify contacts that meet your criteria. The <code>segment_criteria</code> must be formatted as single-string escaped JSON. The top-level <code>group</code> <code>type</code> must be… */
		segment_criteria: string;
	};
	'segments.delete': {
		/** The system generated ID that uniquely identifies the segment. */
		segment_id: number;
	};
	'segments.get': {
		/** The system-generated unique ID that identifies a segment. */
		segment_id: number;
	};
	'segments.list': {
		/** The number of segments to return on a page. */
		limit?: string;
		/** Specify the segment sort order to use. Sort by name (`sort_by=name`) in ascending order, or sort by date (`sort_by=date`) in descending order with the most recently updated segments listed first. */
		sort_by?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'segments.rename': {
		/** The system generated ID that uniquely identifies the segment that you want to modify. */
		segment_id: number;
		/** The segment's unique descriptive name. */
		name: string;
	};
	'segments.update': {
		/** The system generated ID that uniquely identifies the segment that you want to modify. */
		segment_id: number;
		/** The segment's unique descriptive name. */
		name: string;
		/** The <code>segment_criteria</code> specifies the contact data that Constant Contact uses to evaluate and identify contacts that meet your criteria. The <code>segment_criteria</code> must be formatted as single-string escaped JSON. The top-level <code>group</code> <code>type</code> must be… */
		segment_criteria: string;
	};
	'smsReports.listCampaignSummaries': {
		/** Use to limit the number of results to return on a single page (from 1 to 50). The default setting is 50. */
		limit?: string;
		/** Use to limit the results to include SMS campaign summary details for SMS campaigns sent on or after the required `start_at` date you specify. ISO 8601 format. */
		start_at: string;
		/** Use to limit the results to include SMS campaign summary details for SMS campaigns sent on or before the `end_at` date you specify. ISO 8601 format. */
		end_at?: string;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'social.createPost': {
		/** Campaign name for this post. Optional on creation. If not provided, a default name will be generated. The value provided will be sanitized before saving, so the value returned may not exactly match what was sent. */
		name?: string;
		/** The list of per-profile posts that make up this campaign. Each entry specifies the content to post and the profiles to post it to. */
		profile_posts: Array<ConstantContactProfilePostDtoInput>;
		/** The date and time to publish the post, in ISO-8601 format. Only applies when <code>status</code> is <code>SCHEDULED</code>. If not specified for a scheduled post, the publish job is scheduled to execute immediately. */
		scheduled_time?: string;
		/** The status of the post on creation. Valid values are <code>DRAFT</code> (save without publishing) or <code>SCHEDULED</code> (schedule for publication). */
		status: string;
	};
	'social.listConnections': Record<string, never>;
	'social.listHashtagGroups': {
		/** Maximum number of hashtag groups to retrieve per page. Default and maximum is `5`. */
		limit?: number;
		/** Page number to retrieve (0-based). */
		page?: number;
	};
	'social.listProfiles': {
		/** Optional sub-resources to include. Use `accessible` to check if profiles are accessible on the network. */
		include?: 'accessible';
	};
	'tags.create': {
		/** Specify a unique name to use to identify the tag. Tag names must be at least one character in length and not more than 255 characters. */
		name: string;
		/** The source used to identify the contacts to tag. */
		tag_source?: string;
	};
	'tags.delete': {
		/** The ID that uniquely identifies a tag in UUID format. */
		tag_id: string;
	};
	'tags.get': {
		/** The ID that uniquely identifies a tag (UUID format). */
		tag_id: string;
		/** Use to include (`true`) or exclude (`false`) the total number of tagged contacts (`contacts_count`) from the results. */
		include_count?: boolean;
	};
	'tags.list': {
		/** Use to specify the number of tag results (up to `500`) to display per page of output. The default is `50`. */
		limit?: number;
		/** Returns the total number of contacts (`contacts_count`) to which a tag applies. */
		include_count?: boolean;
		/** Opaque cursor from the response's next link. */
		cursor?: string;
	};
	'tags.update': {
		/** The system generated ID used to uniquely identify the tag that you want to rename (UUID format). */
		tag_id: string;
		/** The new tag name to use. The tag name must be unique. */
		name: string;
	};
};

export type ConstantContactOperationOutputs = {
	'account.addEmail': ConstantContactAccountEmailCreateResponse;
	'account.addPhysicalAddress': ConstantContactAccountPhysicalAddress;
	'account.getCompanyLogo':
		| ConstantContactCompanyLogo
		| {
				/** ConstantContact accepted the call; it answered with no body. */ success: true;
		  };
	'account.getPhysicalAddress': ConstantContactAccountPhysicalAddress;
	'account.getSummary': ConstantContactCustomer;
	'account.getUserPrivileges': ConstantContactUserPrivilegesResource;
	'account.listEmails': ConstantContactAccountEmails;
	'account.updateCompanyLogo': ConstantContactCompanyLogo;
	'account.updatePhysicalAddress': ConstantContactAccountPhysicalAddress;
	'account.updateSummary': ConstantContactCustomerPut;
	'activities.addListMemberships': ConstantContactActivityListsMembership;
	'activities.addTags': ConstantContactActivityTagging;
	'activities.deleteContacts': ConstantContactActivityDeleteStatus;
	'activities.deleteCustomFields': ConstantContactActivityDeleteCustomFields;
	'activities.deleteLists': ConstantContactActivityDeleteListsResponse;
	'activities.deleteTags': ConstantContactActivityTagging;
	'activities.downloadContactExport': FileOutput;
	'activities.exportContacts': ConstantContactActivityExportStatus;
	'activities.get': ConstantContactActivity;
	'activities.importContactsCsv': ConstantContactActivityImport;
	'activities.importContactsJson': ConstantContactActivityImport;
	'activities.list': ConstantContactActivities;
	'activities.removeListMemberships': ConstantContactActivityListsMembership;
	'activities.removeTags': ConstantContactActivityTagging;
	'automations.create': ConstantContactAutomationCampaign;
	'automations.get': ConstantContactAutomationCampaign;
	'automations.list': ConstantContactListAutomationFlowsResponseDto;
	'automations.update': ConstantContactAutomationCampaign;
	'campaignSchedules.getPreview': ConstantContactEmailCampaignActivityPreview;
	'campaignSchedules.list': ConstantContactEmailScheduleResponse;
	'campaignSchedules.listSendHistory': ConstantContactEmailSendHistory;
	'campaignSchedules.schedule': ConstantContactEmailScheduleResponse;
	'campaignSchedules.sendTest': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'campaignSchedules.unschedule': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.create': ConstantContactEmailCampaign;
	'campaigns.delete': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.deleteNonOpenerResend': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.get': ConstantContactEmailCampaign;
	'campaigns.getActivity': ConstantContactEmailCampaignActivity;
	'campaigns.getLegacyIdMappings': ConstantContactCrossReferenceResponse;
	'campaigns.list': ConstantContactPagedEmailCampaignResponse;
	'campaigns.listNonOpenerResends': ConstantContactResendToNonOpeners;
	'campaigns.rename': ConstantContactEmailCampaign;
	'campaigns.scheduleNonOpenerResend': ConstantContactResendToNonOpenersObject;
	'campaigns.updateActivity': ConstantContactEmailCampaignActivity;
	'contactReports.getActivitySummary': ConstantContactContactCampaignActivitiesSummary;
	'contactReports.getCampaignPerformance': ConstantContactCampaignPerformanceStatsQueryResult;
	'contactReports.getOpenAndClickRates': ConstantContactContactOpenAndClickRates;
	'contactReports.listTrackedActivities': ConstantContactContactTrackingActivitiesPage;
	'contacts.count': ConstantContactContactsCounts;
	'contacts.create': ConstantContactContactResource;
	'contacts.delete': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': ConstantContactContactResource;
	'contacts.getLegacyIdMappings': ConstantContactContactXrefs;
	'contacts.getSmsEngagementHistory': ConstantContactSmsEngagementHistory;
	'contacts.list': ConstantContactContacts;
	'contacts.resubscribe': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': ConstantContactContactResource;
	'contacts.upsertFromSignupForm': ConstantContactContactCreateOrUpdateResponse;
	'customFields.create': ConstantContactCustomField;
	'customFields.delete': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': ConstantContactCustomField;
	'customFields.list': ConstantContactCustomFields;
	'customFields.update': ConstantContactCustomField;
	'emailReports.getActivitySummary': ConstantContactCampaignActivityStatsQueryResultEmail;
	'emailReports.getCampaignSummary': ConstantContactCampaignStatsQueryResultEmail;
	'emailReports.listActivityLinks': ConstantContactEmailLinks;
	'emailReports.listBounces': ConstantContactBouncesTrackingActivitiesPage;
	'emailReports.listCampaignSummaries': ConstantContactBulkEmailCampaignSummariesPage;
	'emailReports.listClicks': ConstantContactClicksTrackingActivitiesPage;
	'emailReports.listForwards': ConstantContactForwardsTrackingActivitiesPage;
	'emailReports.listNonOpeners': ConstantContactDidNotOpensTrackingActivitiesPage;
	'emailReports.listOpens': ConstantContactOpensTrackingActivitiesPage;
	'emailReports.listOptOuts': ConstantContactOptoutsTrackingActivitiesPage;
	'emailReports.listSends': ConstantContactSendsTrackingActivitiesPage;
	'emailReports.listUniqueOpens': ConstantContactOpensTrackingActivitiesPage;
	'events.checkInTickets': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'events.copy': ConstantContactEventDto;
	'events.createDefault': ConstantContactEventDto;
	'events.get': ConstantContactEventDto;
	'events.getRegistration': ConstantContactDetailedRegistrationDto;
	'events.list': ConstantContactPaginationDtoEventListingDto;
	'events.listRegistrations': ConstantContactPaginatedRegistrations;
	'events.undoCheckInTickets': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'events.update': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'events.updateRegistrationPaymentStatus':
		| ConstantContactRegistrationStatusUpdateResponseDto
		| {
				/** ConstantContact accepted the call; it answered with no body. */ success: true;
		  };
	'events.updateRegistrationStatus':
		| ConstantContactRegistrationStatusUpdateResponseDto
		| {
				/** ConstantContact accepted the call; it answered with no body. */ success: true;
		  };
	'landingPageReports.listContactAdds': ConstantContactPContactAddTrackingActivitiesPage;
	'landingPageReports.listContactOpens': ConstantContactPContactOpensTrackingActivitiesPage;
	'landingPageReports.listUniqueContactClicks': ConstantContactPContactClickTrackingActivitiesPage;
	'landingPageReports.listUniqueContactOpens': ConstantContactPContactOpensTrackingActivitiesPage;
	'landingPageReports.listUniqueContactUpdates': ConstantContactPContactUpdateTrackingActivitiesPage;
	'landingPageReports.listUniqueSmsOptIns': ConstantContactPContactSMSOptInTrackingActivitiesPage;
	'lists.create': ConstantContactContactListPutPost;
	'lists.delete': ConstantContactActivityDeleteListResponse;
	'lists.get': ConstantContactContactList;
	'lists.getLegacyIdMappings': ConstantContactListXrefs;
	'lists.list': ConstantContactContactListArray;
	'lists.update': ConstantContactContactListPutPost;
	'segments.create': ConstantContactSegmentDetail;
	'segments.delete': {
		/** ConstantContact accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': ConstantContactSegmentDetail;
	'segments.list': ConstantContactSegmentsDTO;
	'segments.rename': ConstantContactSegmentDetail;
	'segments.update': ConstantContactSegmentDetail;
	'smsReports.listCampaignSummaries': ConstantContactSmsCampaignSummariesPage;
	'social.createPost': ConstantContactPostDto;
	'social.listConnections': ConstantContactConnectionResponseDto;
	'social.listHashtagGroups': ConstantContactPagedHashtagGroupsDto;
	'social.listProfiles': ConstantContactProfiles;
	'tags.create': ConstantContactTag;
	'tags.delete': ConstantContactActivityGeneric;
	'tags.get': ConstantContactTag;
	'tags.list': ConstantContactTags;
	'tags.update': ConstantContactTag;
};
