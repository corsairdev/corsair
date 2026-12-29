// Generated from GetResponse's OpenAPI spec (https://apireference.getresponse.com/open-api.json (GetResponse APIv3, version 3.2026-10-19T11:35:24+00:00),
// fetched 2026-12-09); getresponse-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type GetResponseJsonValue =
	| null
	| boolean
	| number
	| string
	| GetResponseJsonValue[]
	| { [key: string]: GetResponseJsonValue | undefined };

export const GETRESPONSE_OPERATION_IDS = [
	'abTests.cancel',
	'abTests.chooseWinner',
	'abTests.create',
	'abTests.delete',
	'abTests.get',
	'abTests.list',
	'accounts.get',
	'accounts.getBadge',
	'accounts.getBilling',
	'accounts.getBlocklist',
	'accounts.getSendingLimits',
	'accounts.listIndustries',
	'accounts.listLoginHistory',
	'accounts.listTimezones',
	'accounts.update',
	'accounts.updateBadge',
	'accounts.updateBlocklist',
	'addresses.create',
	'addresses.delete',
	'addresses.get',
	'addresses.list',
	'addresses.update',
	'autoresponders.create',
	'autoresponders.delete',
	'autoresponders.get',
	'autoresponders.getStatistics',
	'autoresponders.getThumbnail',
	'autoresponders.list',
	'autoresponders.listStatistics',
	'autoresponders.update',
	'callbacks.disable',
	'callbacks.get',
	'callbacks.update',
	'campaigns.create',
	'campaigns.get',
	'campaigns.getBalanceStatistics',
	'campaigns.getBlocklist',
	'campaigns.getListSizeStatistics',
	'campaigns.getLocationStatistics',
	'campaigns.getOriginStatistics',
	'campaigns.getRemovalStatistics',
	'campaigns.getSubscriptionStatistics',
	'campaigns.getSummaryStatistics',
	'campaigns.list',
	'campaigns.listContacts',
	'campaigns.update',
	'campaigns.updateBlocklist',
	'carts.create',
	'carts.delete',
	'carts.get',
	'carts.list',
	'carts.update',
	'categories.create',
	'categories.delete',
	'categories.get',
	'categories.list',
	'categories.update',
	'clickTracks.get',
	'clickTracks.list',
	'contacts.create',
	'contacts.createMany',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.listActivities',
	'contacts.listConsents',
	'contacts.update',
	'contacts.upsertCustomFields',
	'contacts.upsertTags',
	'customEvents.create',
	'customEvents.delete',
	'customEvents.get',
	'customEvents.list',
	'customEvents.trigger',
	'customEvents.update',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.update',
	'customReports.create',
	'customReports.downloadFile',
	'customReports.get',
	'customReports.list',
	'ecommerce.getPerformanceStatistics',
	'ecommerce.getRevenueStatistics',
	'files.create',
	'files.delete',
	'files.get',
	'files.getQuota',
	'files.list',
	'folders.create',
	'folders.delete',
	'folders.list',
	'forms.get',
	'forms.list',
	'forms.listVariants',
	'fromFields.create',
	'fromFields.delete',
	'fromFields.get',
	'fromFields.list',
	'fromFields.setDefault',
	'gdprFields.get',
	'gdprFields.list',
	'images.list',
	'images.upload',
	'imports.create',
	'imports.get',
	'imports.list',
	'landingPages.get',
	'landingPages.getPerformance',
	'landingPages.list',
	'legacyForms.get',
	'legacyForms.list',
	'legacyLandingPages.get',
	'legacyLandingPages.list',
	'metaFields.create',
	'metaFields.delete',
	'metaFields.get',
	'metaFields.list',
	'metaFields.update',
	'newsletters.cancel',
	'newsletters.create',
	'newsletters.delete',
	'newsletters.get',
	'newsletters.getStatistics',
	'newsletters.getThumbnail',
	'newsletters.list',
	'newsletters.listStatistics',
	'newsletters.sendDraft',
	'orders.create',
	'orders.delete',
	'orders.get',
	'orders.list',
	'orders.update',
	'popups.get',
	'popups.getPerformance',
	'popups.list',
	'predefinedFields.create',
	'predefinedFields.delete',
	'predefinedFields.get',
	'predefinedFields.list',
	'predefinedFields.update',
	'productVariants.create',
	'productVariants.delete',
	'productVariants.get',
	'productVariants.list',
	'productVariants.update',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'products.upsertCategories',
	'products.upsertMetaFields',
	'rssNewsletters.create',
	'rssNewsletters.delete',
	'rssNewsletters.get',
	'rssNewsletters.getStatistics',
	'rssNewsletters.list',
	'rssNewsletters.listStatistics',
	'rssNewsletters.update',
	'searchContacts.create',
	'searchContacts.delete',
	'searchContacts.get',
	'searchContacts.list',
	'searchContacts.listContacts',
	'searchContacts.search',
	'searchContacts.update',
	'searchContacts.upsertCustomFields',
	'shops.create',
	'shops.delete',
	'shops.get',
	'shops.list',
	'shops.update',
	'sms.get',
	'sms.getStatistics',
	'sms.list',
	'sms.listSenderNames',
	'sms.send',
	'smsAutomations.get',
	'smsAutomations.list',
	'splitTests.get',
	'splitTests.list',
	'subscriptionConfirmations.listBodies',
	'subscriptionConfirmations.listSubjects',
	'suppressions.create',
	'suppressions.delete',
	'suppressions.get',
	'suppressions.list',
	'suppressions.update',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'taxes.create',
	'taxes.delete',
	'taxes.get',
	'taxes.list',
	'taxes.update',
	'tracking.get',
	'tracking.listFacebookPixels',
	'transactionalEmailTemplates.create',
	'transactionalEmailTemplates.delete',
	'transactionalEmailTemplates.get',
	'transactionalEmailTemplates.list',
	'transactionalEmailTemplates.update',
	'transactionalEmails.get',
	'transactionalEmails.getStatistics',
	'transactionalEmails.list',
	'transactionalEmails.send',
	'webinars.get',
	'webinars.list',
	'websites.get',
	'websites.getPerformance',
	'websites.list',
	'workflows.get',
	'workflows.list',
	'workflows.update',
] as const;

export type GetResponseOperationId = (typeof GETRESPONSE_OPERATION_IDS)[number];

export type GetResponseAddressInput = {
	/** The country code (ISO 3166-1 alpha-3) */
	countryCode?: string;
	name?: string;
	firstName?: string;
	lastName?: string;
	/** Address line 1 */
	address1?: string;
	/** Address line 2 */
	address2?: string;
	city?: string;
	/** The ZIP/postal code, free text */
	zip?: string;
	province?: string;
	/** The province code, free text */
	provinceCode?: string;
	/** The phone number, free text */
	phone?: string;
	/** The company name, free text */
	company?: string;
} & GetResponseCreateAndUpdateInput;

/** How many hours to delay the message after a trigger occured, in the 0-23 format */
export type GetResponseAutoresponderSendSettingsDelayInHoursInput = number;

/** The days of the week to exclude from message sending (the message will be sent on the next non-excluded day after the trigger) */
export type GetResponseAutoresponderSendSettingsExcludedDaysOfWeekInput = Array<
	| 'Monday'
	| 'Tuesday'
	| 'Wednesday'
	| 'Thursday'
	| 'Friday'
	| 'Saturday'
	| 'Sunday'
>;

/** How the message will be delivered to the subscriber */
export type GetResponseAutoresponderSendSettingsInputInput = {
	type: GetResponseAutoresponderSendSettingsTypeInput;
	timeTravel?: GetResponseAutoresponderSendSettingsTimeTravelInput;
	excludedDaysOfWeek?: GetResponseAutoresponderSendSettingsExcludedDaysOfWeekInput;
	externalLexpad?: GetResponseExternalLexpadInput;
	/** With type `delay`. */
	delayInHours?: GetResponseAutoresponderSendSettingsDelayInHoursInput;
	/** With type `custom`. */
	sendAtHour?: GetResponseAutoresponderSendSettingsSendAtHourInput;
};

/** The specific hour on which the message will be sent, in the 0-23 format */
export type GetResponseAutoresponderSendSettingsSendAtHourInput = number;

/** Should the message be sent in the user's or the subscriber's time zone */
export type GetResponseAutoresponderSendSettingsTimeTravelInput =
	GetResponseStringBooleanEnumInput;

/** When to send the message */
export type GetResponseAutoresponderSendSettingsTypeInput =
	| 'signup'
	| 'immediately'
	| 'delay'
	| 'custom';

/** The conditions that will trigger the autoresponder */
export type GetResponseAutoresponderTriggerSettingsInput = {
	/** The trigger type */
	type?: 'onday';
	/** For onday type the day of the autoresponder cycle in the 0-9999 format */
	dayOfCycle?: number;
	selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaignsInput;
};

export type GetResponseBaseCategoryInput = {
	/** The name of the category */
	name?: string;
	/** The parent category ID */
	parentId?: string;
	/** This is a default category */
	isDefault?: boolean;
	/** The external URL to the category */
	url?: string;
	/** The external ID is the identifying string or number of the category given by another software */
	externalId?: string;
};

export type GetResponseBaseMetaFieldInput = {
	/** The meta field name */
	name?: string;
	/** The meta field value */
	value?: string;
	/** The value type enumerable */
	valueType?: 'string' | 'integer';
	/** The meta field description */
	description?: string;
};

export type GetResponseBaseProductVariantInput = {
	/** The product name */
	name?: string;
	/** The external URL to the product variant */
	url?: string;
	/** The stock-keeping unit of a variant. Must be unique within the product */
	sku?: string;
	/** The price */
	price?: number;
	/** The price including tax */
	priceTax?: number;
	/** The price before the change */
	previousPrice?: number | null;
	/** The price before the change including tax */
	previousPriceTax?: number | null;
	/** The quantity of variant items */
	quantity?: number;
	/** The position of a variant */
	position?: number;
	/** The barcode of a variant */
	barcode?: string;
	/** The external ID is the identifying string or number of the variant given by another software */
	externalId?: string;
	/** The description of a variant */
	description?: string;
	images?: Array<GetResponseNewProductVariantImageInput>;
	metaFields?: Array<GetResponseNewMetaFieldInput>;
	taxes?: Array<GetResponseNewTaxInput>;
};

export type GetResponseBaseTaxInput = {
	/** The tax name */
	name?: string;
	/** The rate value */
	rate?: number;
};

export type GetResponseCallbackActionsInput = {
	/** Is `open` callback enabled */
	open?: boolean;
	/** Is `click` callback enabled */
	click?: boolean;
	/** Is `subscribe` callback enabled */
	subscribe?: boolean;
	/** Is `unsubscribe` callback enabled */
	unsubscribe?: boolean;
	/** Is `survey` callback enabled */
	survey?: boolean;
};

export type GetResponseCampaignConfirmationInput = {
	fromField?: GetResponseFromFieldReferenceInput;
	/** What will happen after email confirmation. The values allowed include: hosted (the subscriber will stay on the default GetResponse website), customUrl (the subscriber will be redirected to a custom URL provided by the user). */
	redirectType?: 'hosted' | 'customUrl';
	/** The MIME type for the confirmation message */
	mimeType?: 'text/html' | 'text/plain' | 'combo';
	/** Required if the redirectType is customUrl. The URL a subscriber will be redirected to if the redirectType is set to customUrl. */
	redirectUrl?: string;
	replyTo?: GetResponseFromFieldReferenceInput;
	/** The subscription confirmation body ID */
	subscriptionConfirmationBodyId?: string;
	/** Subscription confirmation subject ID */
	subscriptionConfirmationSubjectId?: string;
};

export type GetResponseCampaignOptinTypesInput = {
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	email?: 'single' | 'double';
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	api?: 'single' | 'double';
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	import?: 'single';
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	webform?: 'single' | 'double';
};

export type GetResponseCampaignPostalInput = {
	/** Should the postal address be included in all message footers for this campaign (mandatory for Canada and the US) */
	addPostalToMessages?: GetResponseStringBooleanEnumInput;
	/** The city, free-text */
	city?: string;
	/** The company name, free-text */
	companyName?: string;
	/** The country name, free-text */
	country?: string;
	/** How the postal address will display in messages. The available fields include: [[name]], [[address]], [[city]], [[state]] [[zip]], [[country]] */
	design?: string;
	/** The state, free-text */
	state?: string;
	/** The street, free-text */
	street?: string;
	/** The ZIP code */
	zipCode?: string;
};

export type GetResponseCampaignProfileInput = {
	/** The campaign description */
	description?: string;
	/** The industry tag ID */
	industryTagId?: string;
	/** The logo URL */
	logo?: string;
	/** The logo link URL */
	logoLinkUrl?: string;
	/** The profile title */
	title?: string;
};

export type GetResponseCampaignReferenceInput = {
	/** Campaign ID */
	campaignId: string;
};

export type GetResponseCampaignStatisticsIdQueryInput = string;

export type GetResponseCampaignSubscriptionNotificationsInput = {
	/** Are notifications enabled. Possible values include: enabled, disabled. */
	status?: GetResponseStatusEnumInput;
	recipients?: Array<GetResponseFromFieldReferenceInput>;
};

export type GetResponseConditionTypeInput = {
	conditionType:
		| 'name'
		| 'email'
		| 'custom'
		| 'subscription_date'
		| 'subscription_method'
		| 'opened'
		| 'not_opened'
		| 'phase'
		| 'last_send_date'
		| 'last_click_date'
		| 'last_open_date'
		| 'webinar'
		| 'clicked'
		| 'not_clicked'
		| 'sent'
		| 'not_sent'
		| 'geo'
		| 'gdpr'
		| 'score'
		| 'engagement_score'
		| 'tag'
		| 'goal'
		| 'crm'
		| 'ecommerce_number_of_purchases'
		| 'ecommerce_total_spent'
		| 'ecommerce_product_purchased'
		| 'ecommerce_brand_purchased'
		| 'ecommerce_abandoned_cart'
		| 'sms_sent'
		| 'sms_link_clicked'
		| 'sms_link_not_clicked'
		| 'custom_event';
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `clicked`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `tag`, `goal`, `ecommerce_number_of_purchases`, `ecommerce_total_spent`,… */
	operatorType?:
		| 'string_operator'
		| 'string_operator_list'
		| 'string_operator'
		| 'numeric_operator'
		| 'date_operator'
		| 'date_operator'
		| 'message_operator'
		| 'complex_message_operator'
		| 'numeric_operator'
		| 'numeric_operator'
		| 'not_exists'
		| 'exists'
		| 'equal_operator';
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `clicked`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `engagement_score`, `tag`, `goal`, `ecommerce_number_of_purchases`,… */
	operator?:
		| 'is'
		| 'is_not'
		| 'contains'
		| 'not_contains'
		| 'starts'
		| 'ends'
		| 'not_starts'
		| 'not_ends'
		| (
				| GetResponseCustomFieldStringOperatorEnumInput
				| GetResponseCustomFieldNumericOperatorEnumInput
				| GetResponseCustomFieldDateOperatorEnumInput
		  )
		| 'date_to'
		| 'date_from'
		| 'specific_date'
		| 'custom'
		| GetResponseMessageTypeOperatorInput
		| ('all' | GetResponseMessageTypeOperatorInput)
		| (
				| GetResponseRelationalNumericOperatorEnumInput
				| 'assigned'
				| 'not_assigned'
		  )
		| 'numeric_lt'
		| 'numeric_gt'
		| 'numeric_eq'
		| 'numeric_not_eq'
		| 'numeric_lt_eq'
		| 'numeric_gt_eq'
		| 'exists'
		| 'not_exists'
		| 'numeric_lt'
		| 'numeric_gt'
		| 'numeric_eq'
		| 'numeric_not_eq'
		| 'numeric_lt_eq'
		| 'numeric_gt_eq'
		| 'assigned'
		| 'not_assigned'
		| 'is'
		| 'is_not'
		| 'is'
		| 'not_is';
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `subscription_method`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `engagement_score`, `tag`, `goal`, `ecommerce_number_of_purchases`,… */
	value?:
		| string
		| (
				| GetResponseCustomFieldValueForStringOperatorTypesInput
				| GetResponseCustomFieldValueForNumericOperatorTypeInput
				| GetResponseCustomFieldValueForOperatorTypeDateAndOperatorSpecificDateInput
				| GetResponseCustomFieldValueDateForOperatorTypeDateAndOperatorDateToOrDateFromInput
				| GetResponseCustomFieldValueDateTimeForOperatorTypeDateAndOperatorDateToOrDateFromInput
				| GetResponseCustomFieldValueForOperatorTypeDateAndOperatorCustomInput
		  )
		| (
				| GetResponseSpecificDateTypeInput
				| GetResponseSpecificDateTimeTypeInput
				| GetResponseSpecificDateExtendedEnumInput
				| GetResponseIntervalDateTypeInput
		  )
		| GetResponseJsonValue
		| (GetResponseSpecificDateTypeInput | number)
		| number
		| (
				| GetResponseSpecificDateTypeInput
				| GetResponseIntervalDateTypeInput
				| GetResponseSpecificDateExtendedEnumInput
		  )
		| (GetResponseSpecificDateTypeInput | GetResponseIntervalDateTypeInput);
	/** With conditionType `custom`, `not_opened`, `webinar`, `clicked`, `not_clicked`, `geo`, `goal`, `ecommerce_number_of_purchases`, `ecommerce_total_spent`, `ecommerce_brand_purchased`. */
	scope?:
		| string
		| 'country'
		| 'country_code'
		| 'region'
		| 'city'
		| 'longitude'
		| 'latitude'
		| 'postal_code'
		| 'dma_code'
		| ('all' | GetResponseJsonValue);
	/** With conditionType `custom`, `ecommerce_product_purchased`. */
	numberOfDays?: number;
	/** With conditionType `custom`, `not_opened`, `not_clicked`, `ecommerce_product_purchased`, `ecommerce_abandoned_cart`. */
	includeCurrentPeriod?: boolean;
	/** With conditionType `subscription_method`. */
	method?:
		| 'webform'
		| 'import'
		| 'landing_page'
		| 'api'
		| 'email'
		| 'panel'
		| 'mobile'
		| 'survey'
		| 'sales'
		| 'copy'
		| 'leads'
		| 'webinar'
		| 'chat'
		| 'website_builder_elegant'
		| 'course'
		| 'premium_newsletter';
	/** With conditionType `subscription_method`. The property required for the webform subscription method. If it equals webforms, webformsv2 or popups, additonal property value is needed. */
	webformType?: 'all' | 'webforms' | 'webformsv2' | 'popups';
	/** With conditionType `not_opened`, `not_clicked`, `ecommerce_product_purchased`, `ecommerce_abandoned_cart`, `custom_event`. */
	dateOperator?:
		| 'date_from'
		| 'never'
		| 'today'
		| 'yesterday'
		| 'last_7_days'
		| 'last_30_days'
		| 'last_n_days'
		| 'this_week'
		| 'this_month'
		| (
				| GetResponseSpecificDateExtendedEnumInput
				| 'all_time'
				| 'date_to'
				| 'date_from'
				| 'custom'
		  )
		| 'date_from'
		| 'anytime'
		| 'never'
		| 'today'
		| 'yesterday'
		| 'last_n_days'
		| 'this_week'
		| 'last_week'
		| 'this_month'
		| 'last_month'
		| 'custom'
		| (
				| GetResponseSpecificDateExtendedEnumInput
				| 'anytime'
				| 'date_to'
				| 'date_from'
				| 'custom'
		  );
	/** With conditionType `webinar`. */
	webinarCondition?: 'participated' | 'not_participated';
	/** With conditionType `webinar`. */
	contactType?: 'host' | 'listener' | 'presenter' | 'registrant' | 'all';
	/** With conditionType `clicked`, `not_clicked`, `sms_link_clicked`, `sms_link_not_clicked`. */
	clickTrackId?: ('all' | string) | ('all' | GetResponseJsonValue) | string;
	/** With conditionType `gdpr`. The ID of the consent field. You can retrieve it using [this API call](https://apireference.getresponse.com/#operation/getGDPRFieldList). */
	gdprFieldId?: string;
	/** With conditionType `gdpr`. Specify whether you want to search for contacts who have given or not given consent. */
	consentStatus?: 'given' | 'not_given';
	/** With conditionType `gdpr`. Specify when consent was given or not given. Not providing this field is equivalent to using the `anytime` operator. */
	consentDate?: {
		/** This field allows you to specify how you want to narrow down the search results by date. */
		operator: 'anytime' | 'date_to' | 'date_from';
		/** Date in the `Y-m-d` format. Required with `date_to`, `date_from` operators. Prohibited with `anytime`. */
		date?: string;
	};
	/** With conditionType `crm`. The pipeline identifier */
	pipelineScope?: string;
	/** With conditionType `crm`. */
	stageScope?: 'all' | GetResponseJsonValue;
	/** With conditionType `ecommerce_number_of_purchases`, `ecommerce_total_spent`, `custom_event`. */
	date?:
		| {
				/** Set a date range operator */
				operator:
					| 'anytime'
					| 'today'
					| 'yesterday'
					| 'last_n_days'
					| 'this_week'
					| 'last_week'
					| 'this_month'
					| 'last_month'
					| 'last_2_months'
					| 'custom';
				/** Number of days, required for the `last_n_days` date operator */
				numberOfDays?: number;
				/** Flag determines if current day will be included into chosen range. This flag is required for `last_n_days` date operator */
				includeCurrentPeriod?: boolean;
				/** Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `custom` date operator */
				range?: GetResponseIntervalDateTypeInput;
		  }
		| (
				| GetResponseSpecificDateTypeInput
				| GetResponseSpecificDateTimeTypeInput
				| GetResponseIntervalDateTypeInput
		  );
	/** With conditionType `ecommerce_total_spent`. The currency code according to ISO 4217, i.e. USD, GBP, PLN */
	currency?: string;
	/** With conditionType `ecommerce_product_purchased`, `ecommerce_abandoned_cart`. Limit the searched shops */
	shopScope?: 'all' | GetResponseJsonValue;
	/** With conditionType `ecommerce_product_purchased`. The product category */
	categoryScope?: 'all' | GetResponseJsonValue;
	/** With conditionType `ecommerce_product_purchased`. */
	productScope?: 'all' | GetResponseJsonValue;
	/** With conditionType `sms_sent`, `sms_link_clicked`, `sms_link_not_clicked`. The SMS message ID */
	smsId?: string;
	/** With conditionType `sms_sent`. Specify the delivery status. Omit this field if the delivery status is not relevant. */
	deliveryStatus?: 'delivered' | 'undelivered' | 'any';
	/** With conditionType `ecommerce_abandoned_cart`. Limit search by cart value */
	cartValue?: {
		/** The currency code according to ISO 4217, i.e. USD, GBP, PLN */
		currency: string;
		value: number;
		operator:
			| 'numeric_lt'
			| 'numeric_gt'
			| 'numeric_eq'
			| 'numeric_not_eq'
			| 'numeric_lt_eq'
			| 'numeric_gt_eq';
	};
	/** With conditionType `ecommerce_abandoned_cart`. Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `custom` date operator */
	range?: GetResponseIntervalDateTypeInput;
	/** With conditionType `custom_event`. The custom event identifier */
	customEventId?: string;
	/** With conditionType `custom_event`. Whether the custom event occurred or not */
	occurrence?: 'occurred' | 'not_occurred';
};

export type GetResponseCreateAndUpdateInput = Record<
	string,
	GetResponseJsonValue
>;

export type GetResponseCustomDateRangeInput = {
	/** The UTC date format */
	from: string;
	/** The UTC date format */
	to: string;
};

export type GetResponseCustomEventAttributeInput = {
	/** Unique name of attribute */
	name: string;
	/** Type of attribute */
	type: 'string' | 'number' | 'datetime' | 'boolean';
};

export type GetResponseCustomEventAttributeDetailsInput = Record<
	string,
	GetResponseJsonValue
> &
	GetResponseCustomEventAttributeInput;

/** Allowed operators for `"operatorType":"date_operator"` */
export type GetResponseCustomFieldDateOperatorEnumInput =
	| 'date_to'
	| 'date_from'
	| 'custom'
	| 'specific_date'
	| 'assigned'
	| 'not_assigned';

export type GetResponseCustomFieldFormatEnumInput =
	| 'text'
	| 'textarea'
	| 'radio'
	| 'checkbox'
	| 'single_select'
	| 'multi_select';

/** Allowed operators for `"operatorType":"numeric_operator"` */
export type GetResponseCustomFieldNumericOperatorEnumInput =
	| 'numeric_lt'
	| 'numeric_gt'
	| 'numeric_eq'
	| 'numeric_not_eq'
	| 'numeric_lt_eq'
	| 'numeric_gt_eq'
	| "assigned'"
	| 'not_assigned';

/** Allowed operators for `"operatorType":"string_operator"` and `"operatorType":"string_operator_list"` */
export type GetResponseCustomFieldStringOperatorEnumInput =
	| 'is'
	| 'is_not'
	| 'contains'
	| 'not_contains'
	| 'starts'
	| 'ends'
	| 'not_starts'
	| 'not_ends'
	| 'assigned'
	| 'not_assigned';

export type GetResponseCustomFieldTypeEnumInput =
	| 'string'
	| 'number'
	| 'date'
	| 'datetime'
	| 'country'
	| 'currency'
	| 'phone'
	| 'gender'
	| 'ip'
	| 'url';

/** Date string formatted as yyyy-mm-dd, allowed only for `"operatorType":"date_operator"` with `"operator":"date_to"` or `"operator":"date_from"` */
export type GetResponseCustomFieldValueDateForOperatorTypeDateAndOperatorDateToOrDateFromInput =
	GetResponseSpecificDateTypeInput;

/** Date time string compliant with ISO 8601, allowed only for `"operatorType":"date_operator"` with `"operator":"date_to"` or `"operator":"date_from"` */
export type GetResponseCustomFieldValueDateTimeForOperatorTypeDateAndOperatorDateToOrDateFromInput =
	GetResponseSpecificDateTimeTypeInput;

/** Any number, allowed only for `"operatorType":"numeric_operator"` */
export type GetResponseCustomFieldValueForNumericOperatorTypeInput = string;

/** Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `"operatorType":"date_operator"` with `"operator":"custom"` */
export type GetResponseCustomFieldValueForOperatorTypeDateAndOperatorCustomInput =
	GetResponseIntervalDateTypeInput;

/** Allowed values for `"operatorType":"date_operator"` with `"operator":"specific_date"` */
export type GetResponseCustomFieldValueForOperatorTypeDateAndOperatorSpecificDateInput =
	| 'today'
	| 'yesterday'
	| 'last_7_days'
	| 'last_30_days'
	| 'last_n_days'
	| 'this_week'
	| 'last_week'
	| 'this_month'
	| 'last_month'
	| 'last_2_months';

/** Any string, allowed only for `"operatorType":"string_operator"` and `"operatorType":"string_operator_list"` */
export type GetResponseCustomFieldValueForStringOperatorTypesInput = string;

export type GetResponseCustomReportFilterActivityTypeInput = {
	/** Types of activities included in the report */
	activityType: Array<GetResponseMessageActivityReportActivityTypesEnumInput>;
};

export type GetResponseCustomReportFilterMessageIdInput = {
	/** Message IDs included in the report */
	messageId: Array<string>;
};

export type GetResponseDateOrDateTimeInput = string;

/** External Lexpad settings for the message, read more: [External Lexpad](https://apidocs.getresponse.com/v3/dynamic-content/external-lexpad) */
export type GetResponseExternalLexpadInput = {
	/** URL to the endpoint that will provide data for External Lexpad */
	dataSourceUrl: string;
	/** Token that will be sent in `X-Auth-Token` header to authenticate the requests made to the endpoint */
	dataSourceToken?: string | null;
};

/** The file group */
export type GetResponseFileGroupInput =
	| 'audio'
	| 'video'
	| 'photo'
	| 'document';

export type GetResponseFolderShortInput = {
	/** The folder ID */
	folderId: string;
};

export type GetResponseFromFieldReferenceInput = {
	/** The 'From' address ID */
	fromFieldId: string;
};

/** The date interval string compliant with ISO 8601, supported format: <start_date>/<end_date> */
export type GetResponseIntervalDateTypeInput = string;

export type GetResponseMessageActivityReportActivityTypesEnumInput =
	| 'click'
	| 'open'
	| 'send';

/** The message content. */
export type GetResponseMessageContentInput = {
	/** The message content in HTML */
	html?: string;
	/** The plain text equivalent of the message content */
	plain?: string;
};

/** Indicates how the message was created: `custom` means a custom-made message, `text` means plain text content, `getresponse` means that the message was created using the GetResponse editor. */
export type GetResponseMessageEditorEnumInput =
	| 'custom'
	| 'text'
	| 'getresponse'
	| 'legacy'
	| 'html2';

/** The message flags. */
export type GetResponseMessageFlagsArrayInput = Array<
	'clicktrack' | 'google_analytics'
>;

/** The list of campaign IDs to exclude subscribers. */
export type GetResponseMessageSendSettingExcludedCampaignsInput = Array<string>;

/** The list of segment IDs to exclude subscribers. */
export type GetResponseMessageSendSettingExcludedSegmentsInput = Array<string>;

/** A one-element array containing the Campaign ID to filter subscribers. Any additional elements in the array will be ignored. */
export type GetResponseMessageSendSettingSelectedCampaignsInput = Array<string>;

/** The list of selected contacts. */
export type GetResponseMessageSendSettingSelectedContactsInput = Array<string>;

/** The list of segment IDs to choose subscribers from. */
export type GetResponseMessageSendSettingSelectedSegmentsInput = Array<string>;

/** The list of suppression IDs to exclude subscribers. */
export type GetResponseMessageSendSettingSelectedSuppressionsInput =
	Array<string>;

/** The type of message. */
export type GetResponseMessageTypeOperatorInput =
	| 'autoresponder'
	| 'newsletter'
	| 'splittest'
	| 'automation';

export type GetResponseNewAddressInput = GetResponseAddressInput;

export type GetResponseNewCartSelectedProductVariantInput = {
	/** The ID of a selected variant. You must first create a variant using: `POST` [Create product](https://apireference.getresponse.com/#operation/createProduct) `POST` [Create product variant](https://apireference.getresponse.com/#operation/createProductVariant) or get ID from variants created… */
	variantId: string;
	/** The quantity */
	quantity: number;
	/** The price, tax excluded */
	price: number;
	/** The price, tax included */
	priceTax: number;
};

export type GetResponseNewContactCustomFieldValueInput = {
	/** Custom field ID */
	customFieldId: string;
	value: Array<string>;
};

export type GetResponseNewContactTagInput = {
	tagId: string;
};

export type GetResponseNewImportContactInput = Array<string>;

export type GetResponseNewMetaFieldInput = GetResponseBaseMetaFieldInput;

export type GetResponseNewProductCategoryInput = GetResponseBaseCategoryInput;

export type GetResponseNewProductVariantInput =
	GetResponseBaseProductVariantInput;

export type GetResponseNewProductVariantImageInput = {
	/** The source URL of an image */
	src: string;
	/** The position of an image */
	position: number;
};

export type GetResponseNewSelectedProductVariantInput = {
	/** The ID of a selected variant. You must first create a variant using: `POST` [Create product](https://apireference.getresponse.com/#operation/createProduct) `POST` [Create product variant](https://apireference.getresponse.com/#operation/createProductVariant) or get ID from variants created… */
	variantId: string;
	/** The product variant price */
	price: number;
	/** The product variant price tax */
	priceTax?: number;
	/** The product variant quantity */
	quantity: number;
	taxes?: Array<GetResponseNewTaxInput>;
};

export type GetResponseNewTaxInput = GetResponseBaseTaxInput;

export type GetResponseNewTransactionalEmailTagInput = {
	tagId: string;
};

export type GetResponseNewsletterAttachmentInput = {
	/** The file name */
	fileName?: string;
	/** The base64 encoded file content */
	content?: string;
	/** The file mime type */
	mimeType?: string;
};

export type GetResponseNewsletterSendSettingsDetailsInput = {
	/** The list of selected campaigns */
	selectedCampaigns?: Array<string>;
	/** The list of selected segments */
	selectedSegments?: Array<string>;
	/** The list of selected suppressions (suppressions exclude contacts) */
	selectedSuppressions?: Array<string>;
	/** The list of excluded campaigns */
	excludedCampaigns?: Array<string>;
	/** The list of excluded segments */
	excludedSegments?: Array<string>;
	/** The list of selected contacts */
	selectedContacts?: Array<string>;
	/** Use the time travel functionality. This means that the system will match the scheduled sending hour for the message to the time zone of each recipient. As a result, sending may take up to 24 hours. */
	timeTravel?: GetResponseStringBooleanEnumInput;
	/** Use the perfect timing functionality */
	perfectTiming?: GetResponseStringBooleanEnumInput;
	/** External Lexpad settings for the message, read more: [External Lexpad](https://apidocs.getresponse.com/v3/dynamic-content/external-lexpad) */
	externalLexpad?: GetResponseExternalLexpadInput | null;
	/** The scheduled send date and time for the newsletter. **Please note:** To send your message immediately, omit the `sendOn` section */
	sendOn?: {
		/** The scheduled send date and time for the newsletter in the ISO 8601 format */
		date: string;
		/** The time zone in which the newsletter is to be sent */
		timeZone: GetResponseTimeZoneInput;
	};
};

/** The relational operators. */
export type GetResponseRelationalNumericOperatorEnumInput =
	| 'numeric_lt'
	| 'numeric_gt'
	| 'numeric_eq'
	| 'numeric_not_eq'
	| 'numeric_lt_eq'
	| 'numeric_gt_eq';

export type GetResponseRssNewsletterSendSettingsDetailsInput = {
	/** When to send the message */
	frequency: string;
	/** The filter settings for an RSS post */
	filter: 'recent' | 'engaged' | 'shared' | 'commented';
	/** How many articles to display in a list */
	maxArticles?: number;
	selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaignsInput;
	selectedSegments?: GetResponseMessageSendSettingSelectedSegmentsInput;
	selectedSuppressions?: GetResponseMessageSendSettingSelectedSuppressionsInput;
	excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaignsInput;
	excludedSegments?: GetResponseMessageSendSettingExcludedSegmentsInput;
	selectedContacts?: GetResponseMessageSendSettingSelectedContactsInput;
	/** With frequency `daily`, `weekly`, `monthly`. The hour when the message should be sent */
	sendAtHour?: number;
	/** With frequency `weekly`. The day of the week when the message should be sent */
	sendAtWeekDay?:
		| 'Monday'
		| 'Tuesday'
		| 'Wednesday'
		| 'Thursday'
		| 'Friday'
		| 'Saturday'
		| 'Sunday';
	/** With frequency `monthly`. The day of the month when the message should be sent or 31 representing last day of month */
	sendAtMonthDay?: GetResponseJsonValue | 31;
};

export type GetResponseSearchContactSectionInput = {
	/** An array of campaign identifiers */
	campaignIdsList: Array<string>;
	logicOperator: 'and' | 'or';
	/** Defining whether or not a subscriber is in an autoresponder cycle */
	subscriberCycle: Array<
		'receiving_autoresponder' | 'not_receiving_autoresponder'
	>;
	/** One of the search contact conditions */
	conditions?: Array<GetResponseConditionTypeInput>;
	/** Matches the matching period */
	subscriptionDate:
		| 'all_time'
		| 'today'
		| 'yesterday'
		| 'last_7_days'
		| 'last_30_days'
		| 'this_week'
		| 'last_week'
		| 'this_month'
		| 'last_month'
		| 'last_2_months'
		| 'custom';
	/** With subscriptionDate `custom`. */
	customDate?: GetResponseCustomDateRangeInput;
};

export type GetResponseSortOrderEnumInput = 'ASC' | 'DESC';

/** The specific date. */
export type GetResponseSpecificDateEnumInput =
	| 'today'
	| 'yesterday'
	| 'last_7_days'
	| 'last_30_days'
	| 'last_n_days'
	| 'this_week'
	| 'last_week'
	| 'this_month'
	| 'last_month';

/** The specific date. */
export type GetResponseSpecificDateExtendedEnumInput =
	| GetResponseSpecificDateEnumInput
	| 'last_2_months';

/** The date time string compliant with ISO 8601 */
export type GetResponseSpecificDateTimeTypeInput = string;

/** The date formatted as yyyy-mm-dd */
export type GetResponseSpecificDateTypeInput = string;

export type GetResponseStatusEnumInput = 'enabled' | 'disabled';

export type GetResponseStringBooleanEnumInput = 'true' | 'false';

export type GetResponseTimeZoneInput = {
	/** Time zone ID: [Link to resource](https://apireference.getresponse.com/#operation/getTimezones) */
	timeZoneId: number;
};

export type GetResponseTransactionalEmailAttachmentInput = {
	/** The attachment file name */
	fileName: string;
	/** The MIME attachment type */
	mimeType: string;
	/** The base64-encoded attachment */
	content: string;
};

export type GetResponseTransactionalEmailRecipientInput = {
	email: string;
	name?: string;
};

export type GetResponseTransactionalEmailRecipientToInput = {
	/** The first time this address appeared in your system */
	validSince?: string;
} & GetResponseTransactionalEmailRecipientInput;

/** A field containing the message recipients. You can enter up to 8 recipients. */
export type GetResponseTransactionalEmailRecipientsInput = {
	to: GetResponseTransactionalEmailRecipientToInput;
	cc?: Array<GetResponseTransactionalEmailRecipientInput>;
	bcc?: Array<GetResponseTransactionalEmailRecipientInput>;
};

/** The template content. At least one field is required */
export type GetResponseTransactionalEmailTemplateContentInput = {
	/** The plain text equivalent of template content */
	plain?: string;
	/** The template content in HTML */
	html?: string;
};

export type GetResponseTriggerCustomEventAttributeInput = {
	/** The name of the attribute. It must be already defined for the custom event */
	name: string;
	value: GetResponseTriggerCustomEventAttributeValueInput;
};

/** The value of the attribute. Value type depends on the attribute definition */
export type GetResponseTriggerCustomEventAttributeValueInput =
	| string
	| GetResponseStringBooleanEnumInput
	| boolean
	| number;

export type GetResponseUpsertSingleMetaFieldInput = {
	/** MetaField ID */
	metaFieldId: string;
};

export type GetResponseUpsertSingleProductCategoryInput = {
	/** The category ID */
	categoryId: string;
	/** This is a default category */
	isDefault?: boolean;
};

export type GetResponseAbtestsSubject = {
	/** A/B test ID */
	abTestId?: string | null;
	/** A/B test name */
	name?: string | null;
	/** List linked to A/B test */
	campaign?: {
		/** Campaign ID */
		campaignId?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
	} | null;
	/** Newsletter's From" address" */
	fromField?: {
		/** The 'From' address ID */
		fromFieldId?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
	} | null;
	/** Newsletter's reply-to address */
	replyTo?: {
		/** The 'From' address ID */
		fromFieldId?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
	} | null;
};

export type GetResponseAbtestsSubjectDetails = {
	/** Date the winning message was sent on */
	winnerSendingStart?: string | null;
	/** The statistics of A/B test */
	statistics?: {
		/** Aggregated statistics for all messages (winner and variants) sent both during and after the evaluation period */
		total?: GetResponseAbtestsSubjectStatistics | null;
		/** Statistics for the winner, collected both during and after the evaluation period */
		winner?: GetResponseAbtestsSubjectStatistics | null;
	} | null;
	variants?: Array<{
		/** The message variant ID. A variant identifier from https://apireference.getresponse.com/#operation/getAbtestsSubjectById. */
		variantId?: string | null;
		/** Variant's index field (A, B, C...) */
		index?: string | null;
		/** Variant's subject */
		subject?: string | null;
		/** Winning variant */
		isWinner?: boolean | null;
		/** Statistics of a variant collected during evaluation period */
		statistics?: GetResponseAbtestsSubjectStatistics | null;
	}> | null;
	/** The send settings for the A/B test */
	sendSettings?: {
		selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
		selectedSegments?: GetResponseMessageSendSettingSelectedSegments | null;
		selectedSupressions?: GetResponseMessageSendSettingSelectedSuppressions | null;
		excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaigns | null;
		excludedSegments?: GetResponseMessageSendSettingExcludedSegments | null;
	} | null;
	/** The message editor used for the A/B test */
	editor?: string | null;
	content?: GetResponseMessageContent | null;
} & GetResponseAbtestsSubjectListItem;

export type GetResponseAbtestsSubjectListItem = {
	/** Newsletter status */
	status?: string | null;
	/** A/B test stage */
	stage?: string | null;
	/** The A/B test delivery settings */
	deliverySettings?: {
		/** Date the newsletter was sent on */
		sendOn?: {
			/** Date the newsletter was sent on */
			date?: string | null;
			/** Time zone in which the newsletter was sent */
			timeZone?: {
				/** ID of the time zone the newsletter was sent in */
				timeZoneId?: number | null;
				/** Name of the time zone the newsletter was sent in */
				timeZoneName?: number | null;
				/** Time zone, or UTC, offset for when the newsletter was sent */
				timeZoneOffset?: number | null;
			} | null;
		} | null;
		/** A/B test winner selection mode */
		winnerMode?: string | null;
		/** A/B test winning criteria */
		winningCriteria?: string | null;
		/** Size of the test (sampling) group, expressed as a percentage. Setting 100% with the `automatic` winnerMode will result in splitting the entire package between the variants, with no additional messages sent to the winner. */
		samplingPercentage?: number | null;
		/** A/B testing phase duration. The time after which the remaining recipients will be sent the winning message */
		samplingTime?: string | null;
	} | null;
	flags?: Array<string> | null;
	/** Enables open tracking for the message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
	trackOpens?: boolean | null;
	/** Date the A/B test was created on */
	createdOn?: string | null;
	/** Date A/B test was updated on */
	updatedOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
} & GetResponseAbtestsSubject;

export type GetResponseAbtestsSubjectStatistics = {
	/** The total number of delivered messages */
	delivered?: number | null;
	/** Percentage of messages that were opened */
	openRate?: number | null;
	/** Percentage of messages links that were clicked */
	clickRate?: number | null;
};

export type GetResponseAccount = {
	/** Account ID */
	accountId?: string | null;
	/** Email */
	email?: string | null;
	countryCode?: GetResponseAccountDetailsCountryCode | null;
	industryTag?: GetResponseIndustryTagId | null;
	timeZone?: (GetResponseTimezoneName & GetResponseTimezoneOffset) | null;
	/** Direct URL to resource */
	href?: string | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Company name */
	companyName?: string | null;
	/** Phone number */
	phone?: string | null;
	/** State */
	state?: string | null;
	/** City */
	city?: string | null;
	/** Street */
	street?: string | null;
	/** ZIP Code */
	zipCode?: string | null;
	/** Numbers of employees */
	numberOfEmployees?: string | null;
	/** Account time notation */
	timeFormat?: string | null;
};

export type GetResponseAccountBadgeDetails = {
	/** Current badge status */
	status?: GetResponseStatusEnum | null;
};

export type GetResponseAccountBilling = {
	/** Billing plan maximum list size */
	listSize?: string | null;
	/** Payment plan */
	paymentPlan?: string | null;
	/** Subscription price */
	subscriptionPrice?: number | null;
	/** Subscription reneval date */
	renewalDate?: string | null;
	/** Currency code compliant with ISO-4217 */
	currencyCode?: string | null;
	/** Account balance */
	accountBalance?: string | null;
	/** Price */
	price?: number | null;
	/** Payment method */
	paymentMethod?: string | null;
	creditCard?:
		| ({
				/** Masked credit card number */
				number?: string | null;
		  } & {
				/** Expiration date */
				expirationDate?: string | null;
		  })
		| null;
	/** Addons */
	addons?: Array<{
		/** Addon name */
		name?: string | null;
		/** Addon price */
		price?: number | null;
		/** Addon active status */
		active?: GetResponseStringBooleanEnum | null;
	}> | null;
};

export type GetResponseAccountDetailsCountryCode = {
	/** Country code ID */
	countryCodeId?: string | null;
	/** Country code */
	countryCode?: string | null;
};

export type GetResponseAccountsLoginHistoryListElement = {
	/** Login time */
	loginTime?: string | null;
	/** Logout time */
	logoutTime?: string | null;
	/** Login was successful */
	isSuccessful?: GetResponseStringBooleanEnum | null;
	/** IP address */
	ip?: string | null;
};

export type GetResponseAddress = {
	addressId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The country code (ISO 3166-1 alpha-3) */
	countryCode?: string | null;
	/** The country name, based on `countryCode` */
	countryName?: string | null;
	name?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	city?: string | null;
	/** The ZIP/postal code, free text */
	zip?: string | null;
	province?: string | null;
	/** The province code, free text */
	provinceCode?: string | null;
	/** The phone number, free text */
	phone?: string | null;
	/** The company name, free text */
	company?: string | null;
} & GetResponseCreateAndUpdate;

export type GetResponseAutoresponder = {
	/** The autoresponder ID */
	autoresponderId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The autoresponder name */
	name?: string | null;
	/** The autoresponder message subject */
	subject?: string | null;
	/** The campaign ID. The system will assign the autoresponder to a default campaign if you don't provide a specific campaign ID. */
	campaignId?: string | null;
	/** The autoresponder status */
	status?: GetResponseStatusEnum | null;
	/** The from email address used for the message */
	fromField?: GetResponseFromFieldReference | null;
	/** The email that will be used as a reply-to address */
	replyTo?: GetResponseFromFieldReference | null;
	content?: GetResponseMessageContent | null;
	flags?: GetResponseMessageFlagsArray | null;
	/** Enables open tracking for the autoresponder message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
	trackOpens?: GetResponseStringBooleanEnum | null;
	/** The conditions that will trigger the autoresponder */
	triggerSettings?: GetResponseAutoresponderTriggerSettings | null;
	/** The autoresponder statistics summary */
	statistics?: {
		delivered?: number | null;
		openRate?: number | null;
		clickRate?: number | null;
	} | null;
	/** The creation date */
	createdOn?: string | null;
};

export type GetResponseAutoresponderDetails = {
	/** The list of tracked links */
	clickTracks?: Array<GetResponseClickTrack> | null;
	/** The autoresponder campaign (list) */
	campaign?: {
		/** Campaign ID */
		id?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
		/** The campaign name */
		name?: string | null;
	} | null;
	editor?: GetResponseNewMessageEditorEnumOutput | null;
	sendSettings?:
		| ({
				externalLexpad?: GetResponseExternalLexpad | null;
		  } & GetResponseAutoresponderSendSettingsOutput)
		| null;
} & GetResponseAutoresponder;

export type GetResponseAutoresponderList = Array<
	{
		/** The autoresponder campaign (list) */
		campaign?: GetResponseCampaignReference | null;
		sendSettings?: GetResponseAutoresponderSendSettingsOutput | null;
	} & GetResponseAutoresponder
>;

/** How many hours to delay the message after a trigger occured, in the 0-23 format */
export type GetResponseAutoresponderSendSettingsDelayInHours = number;

/** The days of the week to exclude from message sending (the message will be sent on the next non-excluded day after the trigger) */
export type GetResponseAutoresponderSendSettingsExcludedDaysOfWeek =
	Array<string>;

/** How the message will be delivered to the subscriber */
export type GetResponseAutoresponderSendSettingsOutput = {
	type?: GetResponseAutoresponderSendSettingsType | null;
	timeTravel?: GetResponseAutoresponderSendSettingsTimeTravel | null;
	excludedDaysOfWeek?: GetResponseAutoresponderSendSettingsExcludedDaysOfWeek | null;
	delayInHours?: GetResponseAutoresponderSendSettingsDelayInHours | null;
	sendAtHour?: GetResponseAutoresponderSendSettingsSendAtHour | null;
	recurrence?: GetResponseJsonValue | null;
};

/** The specific hour on which the message will be sent, in the 0-23 format */
export type GetResponseAutoresponderSendSettingsSendAtHour = number;

/** Should the message be sent in the user's or the subscriber's time zone */
export type GetResponseAutoresponderSendSettingsTimeTravel =
	GetResponseStringBooleanEnum;

/** When to send the message */
export type GetResponseAutoresponderSendSettingsType = string;

/** The conditions that will trigger the autoresponder */
export type GetResponseAutoresponderTriggerSettings = {
	/** The trigger type */
	type?: string | null;
	/** For onday type the day of the autoresponder cycle in the 0-9999 format */
	dayOfCycle?: number | null;
	autoresponder?: string | null;
	newsletter?: string | null;
	clickTrackId?: string | null;
	goal?: string | null;
	custom?: string | null;
	newCustomValue?: string | null;
	action?: string | null;
	selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
	selectedSegments?: GetResponseJsonValue | null;
};

export type GetResponseBalanceByDatesStatisticsList =
	Array<GetResponseCampaignBalanceStatisticsList>;

export type GetResponseBaseCampaign = {
	/** Unique identifier of the campaign (contact list) */
	campaignId?: string | null;
	/** The campaign (list) name. * You can use each list name just once in your account. * The name must be between 3-64 characters. * All alphabets supported by GetResponse, including right-to-left ones, are allowed. * You can use upper and lower case letters, numbers, spaces and special characters… */
	name?: string | null;
	/** Tech name is a unique internal ID of a list used for [FTP imports](https://www.getresponse.com/help/how-to-import-files-via-ftp.html) (available in GetResponse MAX accounts only) */
	techName?: string | null;
	/** The campaign language code according to ISO 639-1, plus: zt - Chinese (Traditional), fs - Afghan Persian (Dari), md - Moldavian */
	languageCode?: string | null;
	/** Is the campaign default */
	isDefault?: GetResponseStringBooleanEnum | null;
	/** The date of creation */
	createdOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseBaseCategory = {
	/** The category ID */
	categoryId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The name of the category */
	name?: string | null;
	/** The parent category ID */
	parentId?: string | null;
	/** This is a default category */
	isDefault?: boolean | null;
	/** The external URL to the category */
	url?: string | null;
	/** The external ID is the identifying string or number of the category given by another software */
	externalId?: string | null;
};

export type GetResponseBaseFile = {
	/** The file name */
	name?: string | null;
	/** The file extension */
	extension?: string | null;
	/** The folder where the file is stored */
	folder?: GetResponseFolderShort | null;
};

export type GetResponseBaseLandingPage = {
	/** The landing page ID */
	landingPageId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The landing page meta title property */
	metaTitle?: string | null;
	/** The domain where the landing page is hosted */
	domain?: string | null;
	/** The subdomain where the landing page is assigned */
	subdomain?: string | null;
	/** The private domain provided by the user */
	userDomain?: string | null;
	/** The private domain path provided by the user */
	userDomainPath?: string | null;
	/** The campaign to which the landing page is linked */
	campaign?: GetResponseCampaignReference | null;
	/** The landing page status */
	status?: GetResponseStatusEnum | null;
	/** The DNS status for the user's private domain. Can be `null` if a private domain isn't assigned. */
	userDomainStatus?: string | null;
	/** Does the landing page have AB testing (variants) enabled */
	testAB?: GetResponseStringBooleanEnum | null;
	/** The creation date */
	createdOn?: string | null;
	/** The date of the last page update */
	updatedOn?: string | null;
};

export type GetResponseBaseMetaField = {
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The meta field ID */
	metaFieldId?: string | null;
	/** The meta field name */
	name?: string | null;
	/** The meta field value */
	value?: string | null;
	/** The value type enumerable */
	valueType?: string | null;
	/** The meta field description */
	description?: string | null;
};

export type GetResponseBaseProductVariant = {
	/** The product ID */
	variantId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The product name */
	name?: string | null;
	/** The external URL to the product variant */
	url?: string | null;
	/** The stock-keeping unit of a variant. Must be unique within the product */
	sku?: string | null;
	/** The price */
	price?: number | null;
	/** The price including tax */
	priceTax?: number | null;
	/** The price before the change */
	previousPrice?: number | null;
	/** The price before the change including tax */
	previousPriceTax?: number | null;
	/** The quantity of variant items */
	quantity?: number | null;
	/** The position of a variant */
	position?: number | null;
	/** The barcode of a variant */
	barcode?: string | null;
	/** The external ID is the identifying string or number of the variant given by another software */
	externalId?: string | null;
	/** The description of a variant */
	description?: string | null;
	images?: Array<GetResponseNewProductVariantImage> | null;
	metaFields?: Array<GetResponseNewMetaField> | null;
	taxes?: Array<GetResponseNewTax> | null;
};

/** The short description of a saved search. */
export type GetResponseBaseSearchContacts = {
	/** The unique search-contact identifier */
	searchContactId?: string | null;
	/** The unique name of search-contact */
	name?: string | null;
	/** The UTC date time format ISO 8601, e.g. 2018-04-10T10:02:57+0000 */
	createdOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseBaseSearchContactsDetails =
	GetResponseBaseSearchContacts;

export type GetResponseBaseSuppression = {
	/** The name of the suppression list */
	name?: string | null;
	masks?: Array<string> | null;
};

export type GetResponseBaseTag = {
	/** The tag name */
	name?: string | null;
	/** The tag color (deprecated) */
	color?: string | null;
};

export type GetResponseBaseTax = {
	/** The tax ID */
	taxId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The tax name */
	name?: string | null;
	/** The rate value */
	rate?: number | null;
};

export type GetResponseBlocklist = {
	masks?: Array<string> | null;
};

export type GetResponseCallback = {
	/** URL to use to post notifications */
	url?: GetResponseJsonValue | null;
	actions?: GetResponseCallbackActions | null;
};

export type GetResponseCallbackActions = {
	/** Is `open` callback enabled */
	open?: boolean | null;
	/** Is `click` callback enabled */
	click?: boolean | null;
	/** Is `subscribe` callback enabled */
	subscribe?: boolean | null;
	/** Is `unsubscribe` callback enabled */
	unsubscribe?: boolean | null;
	/** Is `survey` callback enabled */
	survey?: boolean | null;
};

export type GetResponseCampaign = GetResponseBaseCampaign &
	GetResponseCampaignAdditionalProperties;

export type GetResponseCampaignAdditionalProperties = {
	postal?: GetResponseCampaignPostal | null;
	confirmation?: GetResponseCampaignConfirmation | null;
	optinTypes?: GetResponseCampaignOptinTypes | null;
	subscriptionNotifications?: GetResponseCampaignSubscriptionNotifications | null;
	profile?: GetResponseCampaignProfile | null;
};

export type GetResponseCampaignBalanceStatisticsList = Record<
	string,
	| {
			removals?: GetResponseCampaignRemovalsStatisticsItem | null;
	  }
	| {
			subscriptions?: GetResponseCampaignSubscriptionStatisticsItem | null;
	  }
>;

export type GetResponseCampaignConfirmation = {
	fromField?: GetResponseFromFieldReference | null;
	/** What will happen after email confirmation. The values allowed include: hosted (the subscriber will stay on the default GetResponse website), customUrl (the subscriber will be redirected to a custom URL provided by the user). */
	redirectType?: string | null;
	/** The MIME type for the confirmation message */
	mimeType?: string | null;
	/** Required if the redirectType is customUrl. The URL a subscriber will be redirected to if the redirectType is set to customUrl. */
	redirectUrl?: string | null;
	replyTo?: GetResponseFromFieldReference | null;
	/** The subscription confirmation body ID */
	subscriptionConfirmationBodyId?: string | null;
	/** Subscription confirmation subject ID */
	subscriptionConfirmationSubjectId?: string | null;
};

export type GetResponseCampaignListElement = {
	/** It's the same as the campaign name, kept for compatibility reasons */
	description?: string | null;
} & GetResponseBaseCampaign;

export type GetResponseCampaignListSizesStatisticsElement = {
	/** The total number of subscribers for a given datetime and grouping. Contact moves between lists are not reflected in this calculation. As a result, this value may differ from the actual number of contacts in the list and may become negative if contacts moved into the list are subsequently removed. */
	totalSubscribers?: number | null;
	/** The amount of subscribers added since the previous statistics frame */
	addedSubscribers?: number | null;
	/** The amount of subscribers removed since the previous statistics frame */
	removedSubscribers?: number | null;
	/** The statistics frame timestamp. The value depends on the groupBy parameter. For the hour, use datetime in the format YYYY-mm-dd HH:mm:ss; for the day, use date in the format YYYY-mm-dd; for the month, use a string in the format YYYY-mm; and for the total, use the string total. */
	createdOn?: string | null;
};

export type GetResponseCampaignListSizesStatisticsList =
	Array<GetResponseCampaignListSizesStatisticsElement>;

export type GetResponseCampaignLocationItem = Record<
	string,
	{
		/** The amount of subscribers from a given location */
		amount?: string | null;
		/** The region code */
		continentalCode?: string | null;
		/** The country code */
		countryCode?: string | null;
	}
>;

export type GetResponseCampaignLocationsList =
	Array<GetResponseCampaignLocationItem>;

export type GetResponseCampaignOptinTypes = {
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	email?: string | null;
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	api?: string | null;
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	import?: string | null;
	/** Single opt-in: confirmed opt-in disabled. Double opt-in: confirmed opt-in enabled. You can find more information [here](https://www.getresponse.com/resources/glossary/confirmed-opt-in.html) */
	webform?: string | null;
};

export type GetResponseCampaignOriginsList =
	Array<GetResponseCampaignSubscriptionStatisticsItemByCampaign>;

export type GetResponseCampaignPostal = {
	/** Should the postal address be included in all message footers for this campaign (mandatory for Canada and the US) */
	addPostalToMessages?: GetResponseStringBooleanEnum | null;
	/** The city, free-text */
	city?: string | null;
	/** The company name, free-text */
	companyName?: string | null;
	/** The country name, free-text */
	country?: string | null;
	/** How the postal address will display in messages. The available fields include: [[name]], [[address]], [[city]], [[state]] [[zip]], [[country]] */
	design?: string | null;
	/** The state, free-text */
	state?: string | null;
	/** The street, free-text */
	street?: string | null;
	/** The ZIP code */
	zipCode?: string | null;
};

export type GetResponseCampaignProfile = {
	/** The campaign description */
	description?: string | null;
	/** The industry tag ID */
	industryTagId?: string | null;
	/** The logo URL */
	logo?: string | null;
	/** The logo link URL */
	logoLinkUrl?: string | null;
	/** The profile title */
	title?: string | null;
};

export type GetResponseCampaignReference = {
	/** Campaign ID */
	campaignId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The campaign name */
	name?: string | null;
};

export type GetResponseCampaignRemovalsStatisticsItem =
	| {
			api?: number | null;
	  }
	| {
			automation?: number | null;
	  }
	| {
			blacklisted?: number | null;
	  }
	| {
			bounce?: number | null;
	  }
	| {
			cleaner?: number | null;
	  }
	| {
			compliant?: number | null;
	  }
	| {
			support?: number | null;
	  }
	| {
			unsubscribe?: number | null;
	  }
	| {
			user?: number | null;
	  };

export type GetResponseCampaignRemovalsStatisticsList = Record<
	string,
	GetResponseCampaignRemovalsStatisticsItem
>;

export type GetResponseCampaignSubscriptionNotifications = {
	/** Are notifications enabled. Possible values include: enabled, disabled. */
	status?: GetResponseStatusEnum | null;
	recipients?: Array<GetResponseFromFieldReference> | null;
};

export type GetResponseCampaignSubscriptionStatisticsItem = {
	import?: number | null;
	email?: number | null;
	www?: number | null;
	panel?: number | null;
	leads?: number | null;
	sale?: number | null;
	api?: number | null;
	forward?: number | null;
	survey?: number | null;
	mobile?: number | null;
	copy?: number | null;
	landing_page?: number | null;
	webinar?: number | null;
	premium_newsletter?: number | null;
	course?: number | null;
	website_buider_elegant?: number | null;
	chat?: number | null;
	summary?: number | null;
};

/** The properties of the result are indexed with the campaign ID. */
export type GetResponseCampaignSubscriptionStatisticsItemByCampaign = Record<
	string,
	GetResponseCampaignSubscriptionStatisticsItem
>;

/** Dates in the YYYY-MM-DD format are used as keys. */
export type GetResponseCampaignSubscriptionStatisticsList = Record<
	string,
	GetResponseCampaignSubscriptionStatisticsItemByCampaign
>;

/** The properties of the result are indexed with the location name (PL, EN, etc.). */
export type GetResponseCampaignSummaryItem = Record<
	string,
	{
		/** The total number of subscribers */
		totalSubscribers?: string | null;
		/** The total number of newsletters */
		totalNewsletters?: string | null;
		/** The total number of triggers */
		totalTriggers?: string | null;
		/** The total number of landing pages */
		totalLandingPages?: string | null;
		/** The total number of webforms */
		totalWebforms?: string | null;
	}
>;

export type GetResponseCampaignSummaryList =
	Array<GetResponseCampaignSummaryItem>;

export type GetResponseCart = {
	/** The contact ID */
	cartId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The ID of the contact that the cart belongs to. You must first create the contact using POST /v3/contacts, or if it already exists, using GET /v3/contacts */
	contactId?: string | null;
	/** The total cart price, tax excluded */
	totalPrice?: number | null;
	/** The total cart price, tax included */
	totalTaxPrice?: number | null;
	/** The currency code (ISO 4217) */
	currency?: string | null;
	selectedVariants?: Array<GetResponseNewCartSelectedProductVariant> | null;
	/** The external ID is the identifying string or number of the cart, given by another software */
	externalId?: string | null;
	/** The external cart URL */
	cartUrl?: string | null;
} & GetResponseCreateAndUpdate;

export type GetResponseCategory = GetResponseBaseCategory &
	GetResponseCreateAndUpdate;

export type GetResponseClickTrack = {
	clickTrackId?: string | null;
	/** The tracked link */
	url?: string | null;
	/** The tracked link name */
	name?: string | null;
	/** The number of clicks on a link in a message */
	amount?: string | null;
};

/** The source message reference for a click track */
export type GetResponseClickTrackMessage = {
	/** The ID identifying message resource */
	resourceId?: string | null;
	/** The message type */
	type?: string | null;
	/** The message creation date */
	createdOn?: string | null;
	/** Type of the resource that represents the message in the API */
	resourceType?: string | null;
	/** Direct URL to the resource that represents the message */
	href?: string | null;
};

export type GetResponseClickTrackResource = {
	clickTrackId?: string | null;
	/** The name (label) of a click track */
	name?: string | null;
	/** The link URL of a click track */
	url?: string | null;
	/** The number of clicks counted for a click track */
	clicks?: number | null;
	message?: GetResponseClickTrackMessage | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseConditionType = {
	conditionType?: string | null;
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `clicked`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `tag`, `goal`, `ecommerce_number_of_purchases`, `ecommerce_total_spent`,… */
	operatorType?: string | null;
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `clicked`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `engagement_score`, `tag`, `goal`, `ecommerce_number_of_purchases`,… */
	operator?:
		| (
				| string
				| (
						| GetResponseCustomFieldStringOperatorEnum
						| GetResponseCustomFieldNumericOperatorEnum
						| GetResponseCustomFieldDateOperatorEnum
				  )
				| GetResponseMessageTypeOperator
				| (string | GetResponseMessageTypeOperator)
				| (GetResponseRelationalNumericOperatorEnum | string)
		  )
		| null;
	/** With conditionType `name`, `email`, `custom`, `subscription_date`, `subscription_method`, `opened`, `not_opened`, `phase`, `last_send_date`, `last_click_date`, `last_open_date`, `not_clicked`, `sent`, `not_sent`, `geo`, `score`, `engagement_score`, `tag`, `goal`, `ecommerce_number_of_purchases`,… */
	value?:
		| (
				| string
				| (
						| GetResponseCustomFieldValueForStringOperatorTypes
						| GetResponseCustomFieldValueForNumericOperatorType
						| GetResponseCustomFieldValueForOperatorTypeDateAndOperatorSpecificDate
						| GetResponseCustomFieldValueDateForOperatorTypeDateAndOperatorDateToOrDateFrom
						| GetResponseCustomFieldValueDateTimeForOperatorTypeDateAndOperatorDateToOrDateFrom
						| GetResponseCustomFieldValueForOperatorTypeDateAndOperatorCustom
				  )
				| (
						| GetResponseSpecificDateType
						| GetResponseSpecificDateTimeType
						| GetResponseSpecificDateExtendedEnum
						| GetResponseIntervalDateType
				  )
				| GetResponseJsonValue
				| (GetResponseSpecificDateType | number)
				| number
				| (
						| GetResponseSpecificDateType
						| GetResponseIntervalDateType
						| GetResponseSpecificDateExtendedEnum
				  )
				| (GetResponseSpecificDateType | GetResponseIntervalDateType)
		  )
		| null;
	/** With conditionType `custom`, `not_opened`, `webinar`, `clicked`, `not_clicked`, `geo`, `goal`, `ecommerce_number_of_purchases`, `ecommerce_total_spent`, `ecommerce_brand_purchased`. */
	scope?: (string | (string | GetResponseJsonValue)) | null;
	/** With conditionType `custom`, `ecommerce_product_purchased`. */
	numberOfDays?: number | null;
	/** With conditionType `custom`, `not_opened`, `not_clicked`, `ecommerce_product_purchased`, `ecommerce_abandoned_cart`. */
	includeCurrentPeriod?: boolean | null;
	/** With conditionType `subscription_method`. */
	method?: string | null;
	/** With conditionType `subscription_method`. The property required for the webform subscription method. If it equals webforms, webformsv2 or popups, additonal property value is needed. */
	webformType?: string | null;
	/** With conditionType `not_opened`, `not_clicked`, `ecommerce_product_purchased`, `ecommerce_abandoned_cart`, `custom_event`. */
	dateOperator?:
		| (string | (GetResponseSpecificDateExtendedEnum | string))
		| null;
	/** With conditionType `webinar`. */
	webinarCondition?: string | null;
	/** With conditionType `webinar`. */
	contactType?: string | null;
	/** With conditionType `clicked`, `not_clicked`, `sms_link_clicked`, `sms_link_not_clicked`. */
	clickTrackId?: (string | (string | GetResponseJsonValue) | string) | null;
	/** With conditionType `gdpr`. The ID of the consent field. You can retrieve it using [this API call](https://apireference.getresponse.com/#operation/getGDPRFieldList). */
	gdprFieldId?: string | null;
	/** With conditionType `gdpr`. Specify whether you want to search for contacts who have given or not given consent. */
	consentStatus?: string | null;
	/** With conditionType `gdpr`. Specify when consent was given or not given. Not providing this field is equivalent to using the `anytime` operator. */
	consentDate?: {
		/** This field allows you to specify how you want to narrow down the search results by date. */
		operator?: string | null;
		/** Date in the `Y-m-d` format. Required with `date_to`, `date_from` operators. Prohibited with `anytime`. */
		date?: string | null;
	} | null;
	/** With conditionType `crm`. The pipeline identifier */
	pipelineScope?: string | null;
	/** With conditionType `crm`. */
	stageScope?: (string | GetResponseJsonValue) | null;
	/** With conditionType `ecommerce_number_of_purchases`, `ecommerce_total_spent`, `custom_event`. */
	date?:
		| (
				| {
						/** Set a date range operator */
						operator?: string | null;
						/** Number of days, required for the `last_n_days` date operator */
						numberOfDays?: number | null;
						/** Flag determines if current day will be included into chosen range. This flag is required for `last_n_days` date operator */
						includeCurrentPeriod?: boolean | null;
						/** Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `custom` date operator */
						range?: GetResponseIntervalDateType | null;
				  }
				| (
						| GetResponseSpecificDateType
						| GetResponseSpecificDateTimeType
						| GetResponseIntervalDateType
				  )
		  )
		| null;
	/** With conditionType `ecommerce_total_spent`. The currency code according to ISO 4217, i.e. USD, GBP, PLN */
	currency?: string | null;
	/** With conditionType `ecommerce_product_purchased`, `ecommerce_abandoned_cart`. Limit the searched shops */
	shopScope?: (string | GetResponseJsonValue) | null;
	/** With conditionType `ecommerce_product_purchased`. The product category */
	categoryScope?: (string | GetResponseJsonValue) | null;
	/** With conditionType `ecommerce_product_purchased`. */
	productScope?: (string | GetResponseJsonValue) | null;
	/** With conditionType `sms_sent`, `sms_link_clicked`, `sms_link_not_clicked`. The SMS message ID */
	smsId?: string | null;
	/** With conditionType `sms_sent`. Specify the delivery status. Omit this field if the delivery status is not relevant. */
	deliveryStatus?: string | null;
	/** With conditionType `ecommerce_abandoned_cart`. Limit search by cart value */
	cartValue?: {
		/** The currency code according to ISO 4217, i.e. USD, GBP, PLN */
		currency?: string | null;
		value?: number | null;
		operator?: string | null;
	} | null;
	/** With conditionType `ecommerce_abandoned_cart`. Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `custom` date operator */
	range?: GetResponseIntervalDateType | null;
	/** With conditionType `custom_event`. The custom event identifier */
	customEventId?: string | null;
	/** With conditionType `custom_event`. Whether the custom event occurred or not */
	occurrence?: string | null;
};

export type GetResponseContact = {
	contactId?: string | null;
	name?: string | null;
	origin?: string | null;
	/** The time zone of a contact, uses the time zone database format (https://www.iana.org/time-zones) */
	timeZone?: string | null;
	activities?: string | null;
	changedOn?: string | null;
	createdOn?: string | null;
	campaign?: GetResponseCampaignReference | null;
	email?: string | null;
	/** The day on which the contact is in the Autoresponder cycle. `null` indicates the contacts is not in the cycle. */
	dayOfCycle?: string | null;
	/** Contact scoring, pass null to remove the score from a contact */
	scoring?: number | null;
	/** Engagement Score is a feature that presents a visual estimate of a contact's engagement with mailings. The score is based on the contact's interactions with your e-mails. Via API, it's returned in the form of numbers ranging from 1 (Not Engaged) to 5 (Highly Engaged). */
	engagementScore?: number | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseContactActivity = {
	/** The type of activity */
	activity?: string | null;
	subject?: string | null;
	/** The activity date */
	createdOn?: string | null;
	/** This is only available for the `send` activity. It includes a link to the message preview */
	previewUrl?: string | null;
	resource?: GetResponseContactActivityResource | null;
	/** This is only available for the `click` activity. It includes the clicked link data */
	clickTrack?: GetResponseContactActivityClickTrack | null;
};

export type GetResponseContactActivityClickTrack = {
	/** The click tracking ID */
	id?: string | null;
	/** The name of the clicked link */
	name?: string | null;
	/** The URL of the clicked link */
	url?: string | null;
};

export type GetResponseContactActivityResource = {
	resourceId?: string | null;
	resourceType?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseContactConsent = {
	/** The unique identifier of the consent field. */
	consentId?: string | null;
	/** The name of the consent field. */
	name?: string | null;
	/** The actual text content of the consent field. */
	content?: string | null;
	/** Information whether the consent field is currently granted (true) or not (false). */
	isGranted?: boolean | null;
	/** The history of changes to the consent field text. */
	history?: Array<GetResponseContactConsentHistoryItem> | null;
};

export type GetResponseContactConsentHistoryItem = {
	/** The text content of the consent field. */
	content?: string | null;
	/** Information whether the consent field was granted. */
	wasGranted?: boolean | null;
	/** The date and time when the consent field status was declared by the contact (ISO 8601). */
	declaredAt?: string | null;
	/** The date and time when this consent field version was created (ISO 8601). */
	createdAt?: string | null;
};

export type GetResponseContactCustomField = {
	customFieldId?: string | null;
	values?: Array<string> | null;
};

export type GetResponseContactCustomFieldList =
	Array<GetResponseContactCustomField>;

export type GetResponseContactCustomFieldValue = {
	/** Custom field ID */
	customFieldId?: string | null;
	name?: string | null;
	value?: Array<string> | null;
	values?: Array<string> | null;
	type?: string | null;
	fieldType?: string | null;
	valueType?: string | null;
};

export type GetResponseContactDetails = {
	geolocation?: GetResponseContactGeolocation | null;
	/** The list of contact tags, limited to 500 tags. */
	tags?: Array<GetResponseContactTag> | null;
	customFieldValues?: Array<GetResponseContactCustomFieldValue> | null;
} & GetResponseContactListElement;

export type GetResponseContactGeolocation = {
	latitude?: string | null;
	longitude?: string | null;
	continentCode?: string | null;
	/** The country code, compliant with ISO 3166-1 alpha-2 */
	countryCode?: string | null;
	region?: string | null;
	postalCode?: string | null;
	dmaCode?: string | null;
	city?: string | null;
};

export type GetResponseContactListElement = {
	note?: string | null;
	/** The contact's IP address. IPv4 and IPv6 formats are accepted. */
	ipAddress?: string | null;
} & GetResponseContact;

export type GetResponseContactTag = {
	tagId?: string | null;
	name?: string | null;
	href?: string | null;
	color?: string | null;
};

export type GetResponseCreateAndUpdate = {
	/** The creation date */
	createdOn?: string | null;
	/** The date of the last update */
	updatedOn?: string | null;
};

export type GetResponseCustomDateRange = {
	/** The UTC date format */
	from?: string | null;
	/** The UTC date format */
	to?: string | null;
};

export type GetResponseCustomEvent = {
	/** Unique name of custom event */
	name?: string | null;
	/** Optional collection of attributes */
	attributes?: Array<GetResponseCustomEventAttributeDetails> | null;
};

export type GetResponseCustomEventAttribute = {
	/** Unique name of attribute */
	name?: string | null;
	/** Type of attribute */
	type?: string | null;
};

export type GetResponseCustomEventAttributeDetails = {
	customEventAttributeId?: string | null;
} & GetResponseCustomEventAttribute;

export type GetResponseCustomEventDetails = {
	/** The custom event ID */
	customEventId?: string | null;
	/** Date of creation custom event definition */
	createdOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
} & GetResponseCustomEvent;

export type GetResponseCustomField = {
	/** Custom field ID */
	customFieldId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The name of the custom field. It must meet the following requirements: * be unique * use only lowercase letters, underscores and digits * not be equal to one of the merge words used in messages, i.e. `name, email, twitter, facebook, buzz, myspace, linkedin, digg, googleplus, pinterest,… */
	name?: string | null;
	/** The custom field `type` accepts the following values: * `string` - input for a string value * `number` - input for a numeric value * `date` - input for a date * `datetime` - input for date and time * `country` - input for a country * `currency` - input for a currency, allows all ISO 4217… */
	type?: GetResponseCustomFieldTypeEnum | null;
	/** Type of returning value, it returns `type` options extended by a `string` option if the `format` was not defined */
	valueType?: string | null;
	/** The custom field `format` accepts following values: * `text` - text input (doesn't require values in the `values` field, you can pass empty array) * `textarea` - textarea input (doesn't require values in the `values` field, you can pass empty array) * `radio` - radio input (requires at least 2… */
	format?: GetResponseCustomFieldFormatEnum | null;
	/** Returns the same as `format` */
	fieldType?: string | null;
	/** Whether the custom field is visible to contacts */
	hidden?: GetResponseStringBooleanEnum | null;
	/** The list of assigned default values, starting from zero depending on the custom field format. (Please see description). */
	values?: Array<string> | null;
};

/** Allowed operators for `"operatorType":"date_operator"` */
export type GetResponseCustomFieldDateOperatorEnum = string;

export type GetResponseCustomFieldFormatEnum = string;

/** Allowed operators for `"operatorType":"numeric_operator"` */
export type GetResponseCustomFieldNumericOperatorEnum = string;

export type GetResponseCustomFieldReference = {
	customFieldId?: string | null;
	/** The name of the custom field. It must meet the following requirements: * be unique * use only lowercase letters, underscores and digits: [a-z0-9_]{1,128} * not be equal to one of the merge words used in messages, i.e. `name`, `email`, `twitter`, `facebook`, `buzz`, `myspace`, `linkedin`, `digg`,… */
	name?: string | null;
	/** The list of assigned default values, starting from zero depending on the custom field format. (Please see description). */
	values?: Array<string> | null;
};

export type GetResponseCustomFieldResponse = {
	/** Custom field ID */
	customFieldId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The name of the custom field */
	name?: string | null;
	type?: GetResponseCustomFieldTypeEnum | null;
	/** Type of returning value, it returns `type` options extended by a `string` option if the `format` was not defined */
	valueType?: string | null;
	format?: GetResponseCustomFieldFormatEnum | null;
	/** Returns the same as `format` */
	fieldType?: string | null;
	/** Whether the custom field is visible to contacts */
	hidden?: GetResponseStringBooleanEnum | null;
	/** The list of assigned default values, starting from zero depending on the custom field format. (Please see description). */
	values?: Array<string> | null;
};

/** Allowed operators for `"operatorType":"string_operator"` and `"operatorType":"string_operator_list"` */
export type GetResponseCustomFieldStringOperatorEnum = string;

export type GetResponseCustomFieldTypeEnum = string;

/** Date string formatted as yyyy-mm-dd, allowed only for `"operatorType":"date_operator"` with `"operator":"date_to"` or `"operator":"date_from"` */
export type GetResponseCustomFieldValueDateForOperatorTypeDateAndOperatorDateToOrDateFrom =
	GetResponseSpecificDateType;

/** Date time string compliant with ISO 8601, allowed only for `"operatorType":"date_operator"` with `"operator":"date_to"` or `"operator":"date_from"` */
export type GetResponseCustomFieldValueDateTimeForOperatorTypeDateAndOperatorDateToOrDateFrom =
	GetResponseSpecificDateTimeType;

/** Any number, allowed only for `"operatorType":"numeric_operator"` */
export type GetResponseCustomFieldValueForNumericOperatorType = string;

/** Date interval string compliant with ISO 8601, supported format: <start_date>/<end_date>, allowed only for `"operatorType":"date_operator"` with `"operator":"custom"` */
export type GetResponseCustomFieldValueForOperatorTypeDateAndOperatorCustom =
	GetResponseIntervalDateType;

/** Allowed values for `"operatorType":"date_operator"` with `"operator":"specific_date"` */
export type GetResponseCustomFieldValueForOperatorTypeDateAndOperatorSpecificDate =
	string;

/** Any string, allowed only for `"operatorType":"string_operator"` and `"operatorType":"string_operator_list"` */
export type GetResponseCustomFieldValueForStringOperatorTypes = string;

export type GetResponseCustomReport = {
	/** The custom report ID */
	customReportId?: string | null;
	/** The custom report name */
	name?: string | null;
	/** The direct hyperlink to a resource */
	href?: string | null;
	/** The custom report frequency */
	frequency?: GetResponseCustomReportFrequenciesEnum | null;
	createdAt?: string | null;
	generatedAt?: string | null;
};

export type GetResponseCustomReportDaysOfWeekEnum = string;

export type GetResponseCustomReportDetails = {
	/** The custom report ID */
	customReportId?: string | null;
	/** The custom report name */
	name?: string | null;
	/** The direct hyperlink to a resource */
	href?: string | null;
	/** The custom report type */
	type?: GetResponseCustomReportTypesEnum | null;
	/** Parameters responsible for defining the reporting period */
	scheduling?: GetResponseCustomReportScheduling | null;
	/** Files that have been generated for the given report */
	files?: Array<{
		/** The custom report file ID */
		customReportFileId?: string | null;
		/** Link to download the file. The link is regenerated each time the report details are queried and is valid for 5 minutes */
		downloadUrl?: string | null;
		/** Status of file generation */
		status?: GetResponseCustomReportFileStatusesEnum | null;
		/** Date until the file can be downloaded; after this time, the file will be deleted */
		expiresAt?: string | null;
	}> | null;
	/** Custom report creation date */
	createdAt?: string | null;
	/** Custom report generation date */
	generatedAt?: string | null;
	/** With type `subscription_rejections`, `message_stats`, `unsubscribe_contacts_lists_report`, `standard_subscriber_activity_report`, `bounces`, `account_summary_report`, `user_activity`, `list_summary_report`, `isp_message_stats_report`, `webinar_participants_report`, `import_error_report`,… */
	filters?:
		| (
				| Record<string, GetResponseJsonValue>
				| (GetResponseCustomReportFilterActivityType &
						GetResponseCustomReportFilterMessageId)
		  )
		| null;
};

export type GetResponseCustomReportFileStatusesEnum = string;

export type GetResponseCustomReportFilterActivityType = {
	/** Types of activities included in the report */
	activityType?: Array<GetResponseMessageActivityReportActivityTypesEnum> | null;
};

export type GetResponseCustomReportFilterMessageId = {
	/** Message IDs included in the report */
	messageId?: Array<string> | null;
};

export type GetResponseCustomReportFrequenciesEnum = string;

export type GetResponseCustomReportScheduling = {
	/** The custom report frequency */
	frequency?: GetResponseCustomReportFrequenciesEnum | null;
	/** With frequency `one_time`, `daily`, `weekly`, `monthly`. */
	oneTime?:
		| (
				| {
						/** Start date of the range for which the report was generated */
						startDate?: string | null;
						/** End date of the range for which the report was generated */
						endDate?: string | null;
				  }
				| Record<string, GetResponseJsonValue>
				| null
		  )
		| null;
	/** With frequency `one_time`, `daily`, `weekly`, `monthly`. */
	recurring?:
		| (
				| Record<string, GetResponseJsonValue>
				| null
				| {
						/** The day of the month on which the report is generated */
						dayOfMonth?: number | null;
						/** The day of the week on which the report is generated */
						dayOfWeek?: GetResponseCustomReportDaysOfWeekEnum | null;
						/** The hour at which the report is generated, in the 0-23 format */
						hour?: number | null;
				  }
		  )
		| null;
};

export type GetResponseCustomReportTypesEnum = string;

/** External Lexpad settings for the message, read more: [External Lexpad](https://apidocs.getresponse.com/v3/dynamic-content/external-lexpad) */
export type GetResponseExternalLexpad = {
	/** URL to the endpoint that will provide data for External Lexpad */
	dataSourceUrl?: string | null;
	/** Token that will be sent in `X-Auth-Token` header to authenticate the requests made to the endpoint */
	dataSourceToken?: string | null;
};

export type GetResponseFacebookPixel = {
	name?: string | null;
	pixelId?: string | null;
};

export type GetResponseFile = {
	/** The file ID */
	fileId?: string | null;
	/** The file size */
	fileSize?: number | null;
	group?: GetResponseFileGroup | null;
	/** The direct URL to the file thumbnail */
	thumbnail?: string | null;
	/** The direct URL to resource */
	url?: string | null;
	/** The file properties (available only for the `photos` group) */
	properties?: Array<GetResponseFileProperty> | null;
	/** The creation date */
	createdOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
} & GetResponseBaseFile;

/** The file group */
export type GetResponseFileGroup = string;

export type GetResponseFileProperty = {
	name?: string | null;
	value?: (number | string) | null;
};

export type GetResponseFolder = {
	/** The folder ID */
	folderId?: string | null;
	/** The folder name */
	name?: string | null;
	/** The size of all files in the directory */
	size?: number | null;
	/** The creation date */
	createdOn?: string | null;
};

export type GetResponseFolderShort = {
	/** The folder ID */
	folderId?: string | null;
};

export type GetResponseForm = {
	formId?: string | null;
	/** Same as `formId` */
	webformId?: string | null;
	name?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** Indicates if the form has variants (A/B tests) */
	hasVariants?: boolean | null;
	/** The URL to a JavaScript file of the form. This is used to embed the form within a web page. */
	scriptUrl?: string | null;
	status?: string | null;
	createdOn?: string | null;
	statistics?: GetResponseFormStatistics | null;
	campaign?: GetResponseCampaignReference | null;
};

export type GetResponseFormDetails = {
	settings?: GetResponseFormSettings | null;
	variants?: Array<GetResponseFormVariant> | null;
} & GetResponseForm;

export type GetResponseFormSettings = {
	/** `single` - Single opt-in means that the contact will be added without confirming their subscription first. `double` - Double opt-in means that the contact will receive a subscription confirmation email. */
	optin?: string | null;
	/** The contact who subscribed via this form will be added to the selected day in the autoresponder cycle. If null, the contact won't be added to the cycle. */
	phase?: number | null;
	/** What should happen when a new contact subscribes via the form. */
	thankYouType?: string | null;
	/** The URL used to redirect the newly subscribed contacts when they complete this form. Used if `thankYouType` is `custom_url`. */
	thankYouUrl?: string | null;
	/** What to do when the address already exists in the campaign */
	alreadySubscribedType?: string | null;
	/** The URL used to redirect the already subscribed contacts when they complete this form. Used if `alreadySubscribedType` is `custom_url`. */
	alreadySubscribedUrl?: string | null;
	/** Is captcha enabled for the form */
	secondStageCaptcha?: GetResponseStringBooleanEnum | null;
	/** How to forward form data to a thank-you page. [Learn more](https://www.getresponse.com/help/building-contact-lists/forms-and-pop-ups/can-i-forward-subscriber-data-to-a-custom-thank-you-page.html). `null` means that the data forwarding is turned off. */
	forwardDataRequestType?: string | null;
	/** Subscribers added via this form will have this custom field set with a value passed in `trackingCustomFieldValue` */
	trackingCustomField?: GetResponseCustomFieldReference | null;
	/** See the `trackingCustomField` description */
	trackingCustomFieldValue?: string | null;
};

export type GetResponseFormStatistics = {
	/** The total number of form visitors */
	visitors?: number | null;
	/** The number of unique form visitors */
	uniqueVisitors?: number | null;
	/** The number of visitors that subscribed using this form */
	subscribed?: number | null;
	/** The ratio of `subscribed` to `visitors` */
	subscriptionRate?: number | null;
};

export type GetResponseFormVariant = {
	/** The index of variants */
	variant?: string | null;
	variantName?: string | null;
	/** Is this variant the winner in the A/B test */
	winner?: GetResponseStringBooleanEnum | null;
	status?: string | null;
	createdOn?: string | null;
	statistics?: GetResponseFormStatistics | null;
};

export type GetResponseFormVariantDetails = {
	formId?: string | null;
	/** Same as `formId` */
	webformId?: string | null;
	/** The index of variants */
	variant?: string | null;
	variantName?: string | null;
	/** Is this variant the winner in the A/B test */
	winner?: string | null;
	status?: string | null;
	createdOn?: string | null;
	/** The total number of form visitors */
	numberOfVisitors?: number | null;
	/** The number of unique form visitors */
	numberOfUniqueVisitors?: number | null;
	/** The number of visitors who subscribed through this form */
	numberOfSubscribers?: number | null;
	/** The ratio of `numberOfSubscribers` to `numberOfVisitors` */
	subscriptionRate?: number | null;
};

export type GetResponseFromField = {
	/** The 'From' address ID */
	fromFieldId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The email address */
	email?: string | null;
	/** Email address used to send message. */
	rewrittenEmail?: string | null;
	/** The name connected to the email address */
	name?: string | null;
	/** Flag if the 'From' address is active */
	isActive?: GetResponseStringBooleanEnum | null;
	/** Flag if the 'From' address is default for the account */
	isDefault?: GetResponseStringBooleanEnum | null;
	/** The creation date */
	createdOn?: string | null;
	domain?: {
		/** Status of domain */
		status?: string | null;
		/** DKIM warning status */
		DKIMWarning?: string | null;
		/** DMARC warning status */
		hasDMARCWarning?: GetResponseStringBooleanEnum | null;
	} | null;
};

export type GetResponseFromFieldReference = {
	/** The 'From' address ID */
	fromFieldId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseGDPRField = {
	gdprFieldId?: string | null;
	/** The name of the GDPR field */
	name?: string | null;
	createdOn?: string | null;
	/** The direct hyperlink to the resource */
	href?: string | null;
};

export type GetResponseGDPRFieldDetails = {
	latestVersion?: GetResponseGDPRFieldLatestVersion | null;
} & GetResponseGDPRField;

export type GetResponseGDPRFieldLatestVersion = {
	gdprFieldVersionId?: string | null;
	/** The content of the GDPR field */
	content?: string | null;
	createdOn?: string | null;
};

export type GetResponseGeneralPerformanceStats = {
	/** Statistics currency */
	currency?: string | null;
	/** Order statistics */
	order?: {
		/** Number of orders */
		orders?: number | null;
		/** Order trend */
		ordersTrend?: number | null;
		/** Average order value */
		avgOrderRevenue?: number | null;
		/** Average order value trend */
		avgOrderRevenueTrend?: number | null;
	} | null;
	/** Revenue statistics */
	revenue?: {
		/** Revenue from orders */
		revenue?: number | null;
		/** Revenue trend */
		revenueTrend?: number | null;
	} | null;
};

export type GetResponseImageDetails = {
	/** Image ID */
	imageId?: string | null;
	/** URL from which image was downloaded */
	originalImageUrl?: string | null;
	/** Size in bytes */
	size?: string | null;
	/** Original name */
	name?: string | null;
	/** Thumbnail URL */
	thumbnailUrl?: string | null;
	/** Asset URL */
	url?: string | null;
	/** File extension */
	extension?: string | null;
};

export type GetResponseImport = {
	/** The import ID */
	importId?: string | null;
	campaign?: GetResponseCampaignReference | null;
	status?: string | null;
	/** The import statistics */
	statistics?: GetResponseImportStatistics | null;
	/** The detailed import error statistics */
	errorStatistics?: GetResponseImportErrorStatistics | null;
	createdOn?: string | null;
	finishedOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseImportErrorStatistics = {
	/** The number of contacts with a syntax error */
	syntaxErrors?: number | null;
	/** The number of contacts already in queue */
	alreadyInQueue?: number | null;
	/** The number of contacts with invalid domains */
	invalidDomains?: number | null;
	/** The number of blocked contacts */
	blacklist?: number | null;
	/** The number of contacts rejected for policy reasons */
	policyFailures?: number | null;
	/** The number of contacts rejected because of mismatched criteria, [learn more](https://www.getresponse.com/help/managing-contacts/working-with-contact-lists/where-can-i-find-import-statistics.html#what-do-the-numbers-for-uploaded-approved-and-import-errors-mean) */
	mismatchedCriteria?: number | null;
};

export type GetResponseImportStatistics = {
	/** The number of uploaded contacts */
	uploaded?: number | null;
	/** The number of invalid contacts */
	invalid?: number | null;
	/** The number of updated contacts */
	updated?: number | null;
	/** The number of added contacts */
	addedToList?: number | null;
};

export type GetResponseIndustryTag = GetResponseIndustryTagId &
	GetResponseIndustryTagProperties;

export type GetResponseIndustryTagId = {
	/** Industry tag ID */
	industryTagId?: string | null;
};

export type GetResponseIndustryTagProperties = {
	name?: string | null;
	description?: string | null;
};

/** The date interval string compliant with ISO 8601, supported format: <start_date>/<end_date> */
export type GetResponseIntervalDateType = string;

export type GetResponseLandingPage = {
	/** The landing page meta description property */
	metaDescription?: string | null;
	/** To entirely prevent your page content from being listed in the Google web index, even if other sites link to it use a noindex meta tag */
	metaNoindex?: string | null;
	/** Contacts subscribed via the landing page will be added to the autoresponder cycle. `Null` if contacts shouldn't be added to the cycle. */
	dayOfCycle?: number | null;
	/** The opt-in type (double or single) */
	optin?: string | null;
	/** The favicon URL. Can be `null` if a favicon isn't present */
	favicoUrl?: string | null;
	/** What should happen after a contact subscribes */
	thankYouPageType?: string | null;
	/** The `thank-you` page URL. Can be empty if a custom thank-you page isn't being used */
	thankYouPageUrl?: string | null;
	/** The landing page URL */
	url?: string | null;
	variants?: Array<GetResponseLandingPageVariant> | null;
} & GetResponseBaseLandingPage;

export type GetResponseLandingPageVariant = {
	/** The landing page variant ID. */
	variantId?: string | null;
	/** The variant index. */
	variant?: string | null;
	winner?: boolean | null;
	visitors?: string | null;
	uniqueVisitors?: string | null;
	subscribed?: string | null;
};

export type GetResponseLegacyForm = {
	/** The webform (Legacy Form) ID */
	webformId?: string | null;
	name?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The URL of the script that displays the Legacy Form */
	scriptUrl?: string | null;
	status?: GetResponseStatusEnum | null;
	/** The modification date */
	modifiedOn?: string | null;
	statistics?: GetResponseLegacyFormStatistics | null;
	campaign?: GetResponseCampaignReference | null;
};

export type GetResponseLegacyFormStatistics = {
	/** The number of Legacy Form views */
	opened?: number | null;
	/** The number of contacts that subscribed using this Legacy Form */
	subscribed?: number | null;
};

export type GetResponseLps = {
	/** The landing page statistics */
	statistics?: GetResponseLpsListItemStatistics | null;
} & GetResponseLpsListItem;

export type GetResponseLpsDetails = {
	pages?: Array<GetResponseLpsPage> | null;
} & GetResponseLpsListItem &
	GetResponseLpsDetailsStatistics;

export type GetResponseLpsDetailsStatistics = {
	/** The total number of times your landing page was viewed or refreshed */
	pageViews?: number | null;
	/** The number of browsing sessions initiated on your landing page */
	visits?: number | null;
	/** The number of people who visited your landing page */
	uniqueVisitors?: number | null;
};

export type GetResponseLpsListItem = {
	/** The landing page ID */
	lpsId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The landing page name */
	name?: string | null;
	/** The landing page status */
	status?: string | null;
	/** The landing page domain */
	domainUrl?: string | null;
	/** The URL of a landing page thumbnail */
	thumbnailUrl?: string | null;
	/** Chats is enabled on the landing page */
	isChatsEnabled?: GetResponseStringBooleanEnum | null;
	/** The date (in GMT) the landing page was created */
	createdAt?: string | null;
	/** The date (in GMT) the landing page was updated */
	updatedAt?: string | null;
};

export type GetResponseLpsListItemStatistics = {
	/** The number of browsing sessions initiated on your landing page */
	visits?: number | null;
	/** Number of leads */
	leads?: number | null;
	/** The number of leads divided by the number of visitors, shown as a percentage */
	subscriptionRate?: number | null;
};

export type GetResponseLpsPage = {
	/** The ID of a page associated with the landing page (i.e., 404 page and thank you page) */
	uuid?: string | null;
	/** The name of a page associated with the landing page (i.e., 404 page and thank you page) */
	name?: string | null;
	/** The status of a page associated with the landing page (i.e., 404 page or thank you page) */
	status?: string | null;
	/** Direct hyperlink to a resource */
	url?: string | null;
	/** Direct hyperlink to a resource */
	redirectUrl?: string | null;
	/** The date (in GMT) a page associated with the landing page (i.e., 404 page or thank you page) was created */
	createdAt?: string | null;
};

export type GetResponseLpsStats = {
	/** The landing page ID */
	lpsId?: string | null;
	name?: string | null;
	/** The total number of times your landing page was viewed or refreshed */
	pageViews?: number | null;
	/** The number of browsing sessions initiated on your landing page */
	visits?: number | null;
	/** The number of people who visited your landing page */
	uniqueVisitors?: number | null;
	/** Direct hyperlink to a resource */
	thumbnailUrl?: string | null;
};

export type GetResponseMessageActivityReportActivityTypesEnum = string;

/** The message content. */
export type GetResponseMessageContent = {
	/** The message content in HTML */
	html?: string | null;
	/** The plain text equivalent of the message content */
	plain?: string | null;
};

/** Indicates how the message was created: `custom` means a custom-made message, `text` means plain text content, `getresponse` means that the message was created using the GetResponse editor. */
export type GetResponseMessageEditorEnum = string;

/** The message flags. */
export type GetResponseMessageFlagsArray = Array<string>;

/** Comma-separated list of message flags. The possible values are: `openrate`, `clicktrack`, and `google_analytics`. */
export type GetResponseMessageFlagsString = string;

/** The list of campaign IDs to exclude subscribers. */
export type GetResponseMessageSendSettingExcludedCampaigns = Array<string>;

/** The list of segment IDs to exclude subscribers. */
export type GetResponseMessageSendSettingExcludedSegments = Array<string>;

/** A one-element array containing the Campaign ID to filter subscribers. Any additional elements in the array will be ignored. */
export type GetResponseMessageSendSettingSelectedCampaigns = Array<string>;

/** The list of selected contacts. */
export type GetResponseMessageSendSettingSelectedContacts = Array<string>;

/** The list of segment IDs to choose subscribers from. */
export type GetResponseMessageSendSettingSelectedSegments = Array<string>;

/** The list of suppression IDs to exclude subscribers. */
export type GetResponseMessageSendSettingSelectedSuppressions = Array<string>;

export type GetResponseMessageStatisticsListElement = {
	/** The statistics time frame in the ISO 8601 datetime format with duration interval */
	timeInterval?: string | null;
	sent?: number | null;
	totalOpened?: number | null;
	totalHumanOpened?: number | null;
	uniqueOpened?: number | null;
	uniqueHumanOpened?: number | null;
	totalClicked?: number | null;
	totalHumanClicked?: number | null;
	uniqueClicked?: number | null;
	uniqueHumanClicked?: number | null;
	goals?: number | null;
	uniqueGoals?: number | null;
	forwarded?: number | null;
	unsubscribed?: number | null;
	bounced?: number | null;
	complaints?: number | null;
};

/** The type of message. */
export type GetResponseMessageTypeOperator = string;

export type GetResponseMetaField = GetResponseBaseMetaField &
	GetResponseCreateAndUpdate;

export type GetResponseNewAddress = GetResponseAddress;

export type GetResponseNewCartSelectedProductVariant = {
	/** The ID of a selected variant. You must first create a variant using: `POST` [Create product](https://apireference.getresponse.com/#operation/createProduct) `POST` [Create product variant](https://apireference.getresponse.com/#operation/createProductVariant) or get ID from variants created… */
	variantId?: string | null;
	/** The quantity */
	quantity?: number | null;
	/** The price, tax excluded */
	price?: number | null;
	/** The price, tax included */
	priceTax?: number | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

/** How the message was created: `editor_v3` - created by GetResponse editor, `text` means plain text content, `html` means custom HTML content, `getresponse` is a deprecated, legacy GetResponse editor. */
export type GetResponseNewMessageEditorEnumOutput = string;

export type GetResponseNewMetaField = GetResponseBaseMetaField;

export type GetResponseNewProductCategory = GetResponseBaseCategory;

export type GetResponseNewProductVariant = GetResponseBaseProductVariant;

export type GetResponseNewProductVariantImage = {
	/** The image ID */
	imageId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The source URL of an image */
	src?: string | null;
	/** The position of an image */
	position?: number | null;
};

export type GetResponseNewSelectedProductVariant = {
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The ID of a selected variant. You must first create a variant using: `POST` [Create product](https://apireference.getresponse.com/#operation/createProduct) `POST` [Create product variant](https://apireference.getresponse.com/#operation/createProductVariant) or get ID from variants created… */
	variantId?: string | null;
	/** The product variant price */
	price?: number | null;
	/** The product variant price tax */
	priceTax?: number | null;
	/** The product variant quantity */
	quantity?: number | null;
	taxes?: Array<GetResponseNewTax> | null;
};

export type GetResponseNewTax = GetResponseBaseTax;

export type GetResponseNewsletter = {
	/** The newsletter ID */
	newsletterId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The newsletter name */
	name?: string | null;
	/** The newsletter type */
	type?: string | null;
	/** The newsletter status */
	status?: GetResponseStatusEnum | null;
	/** This describes how the content of the message was created */
	editor?: GetResponseMessageEditorEnum | null;
	/** The message subject */
	subject?: string | null;
	/** The 'From' email address used for the message */
	fromField?: GetResponseFromFieldReference | null;
	/** The email that will be used as the reply-to address */
	replyTo?: GetResponseFromFieldReference | null;
	/** The newsletter must be assigned to a campaign */
	campaign?: GetResponseCampaignReference | null;
	/** The scheduled send date and time for the newsletter in the ISO 8601 format. */
	sendOn?: string | null;
	/** The newsletter attachments. The size of all attachments combined can't exceed 400KB */
	attachments?: Array<GetResponseNewsletterAttachment> | null;
	/** How the message will be delivered to the subscriber. You can specify multiple parameters. Then the system uses AND logic. */
	sendSettings?: GetResponseNewsletterSendSettingsDetails | null;
	/** The sending metrics */
	sendMetrics?: {
		status?: string | null;
		/** Messages already sent */
		sent?: string | null;
		/** The total amount of messages to send */
		total?: string | null;
		/** The amount of delivered messages */
		delivered?: string | null;
		/** The ratio of unique opens to delivered messages */
		openRate?: string | null;
		/** The ratio of unique link clicks to delivered messages */
		clickRate?: string | null;
		/** The ratio of unique human opens to delivered messages */
		humanOpenRate?: string | null;
		/** The ratio of unique human link clicks to delivered messages */
		humanClickRate?: string | null;
	} | null;
	/** The creation date */
	createdOn?: string | null;
};

export type GetResponseNewsletterAttachment = {
	/** The file name */
	fileName?: string | null;
	/** The base64 encoded file content */
	content?: string | null;
	/** The file mime type */
	mimeType?: string | null;
};

export type GetResponseNewsletterDetails = {
	content?: GetResponseMessageContent | null;
	/** The list of tracked links */
	clickTracks?: Array<GetResponseClickTrack> | null;
	flags?: GetResponseMessageFlagsArray | null;
} & GetResponseNewsletter;

export type GetResponseNewsletterListElement = {
	/** The newsletter ID */
	newsletterId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The newsletter name */
	name?: string | null;
	/** The newsletter type */
	type?: string | null;
	/** The newsletter status */
	status?: GetResponseStatusEnum | null;
	/** This describes how the content of the message was created */
	editor?: GetResponseMessageEditorEnum | null;
	/** The message subject */
	subject?: string | null;
	/** The newsletter must be assigned to a campaign */
	campaign?: GetResponseCampaignReference | null;
	/** The scheduled send date and time for the newsletter in the ISO 8601 format. */
	sendOn?: string | null;
	/** How the message will be delivered to the subscriber. You can specify multiple parameters. Then the system uses AND logic. */
	sendSettings?: GetResponseNewsletterSendSettingsListing | null;
	/** The sending metrics */
	sendMetrics?: {
		status?: string | null;
		/** Messages already sent */
		sent?: string | null;
		/** The total amount of messages to send */
		total?: string | null;
		/** The amount of delivered messages */
		delivered?: string | null;
		/** The ratio of unique opens to delivered messages */
		openRate?: string | null;
		/** The ratio of unique link clicks to delivered messages */
		clickRate?: string | null;
		/** The ratio of unique human opens to delivered messages */
		humanOpenRate?: string | null;
		/** The ratio of unique human link clicks to delivered messages */
		humanClickRate?: string | null;
	} | null;
	/** The creation date */
	createdOn?: string | null;
	flags?: GetResponseMessageFlagsString | null;
};

export type GetResponseNewsletterSendSettingsDetails = {
	/** The list of selected campaigns */
	selectedCampaigns?: Array<string> | null;
	/** The list of selected segments */
	selectedSegments?: Array<string> | null;
	/** The list of selected suppressions (suppressions exclude contacts) */
	selectedSuppressions?: Array<string> | null;
	/** The list of excluded campaigns */
	excludedCampaigns?: Array<string> | null;
	/** The list of excluded segments */
	excludedSegments?: Array<string> | null;
	/** The list of selected contacts */
	selectedContacts?: Array<string> | null;
	/** Use the time travel functionality. This means that the system will match the scheduled sending hour for the message to the time zone of each recipient. As a result, sending may take up to 24 hours. */
	timeTravel?: GetResponseStringBooleanEnum | null;
	/** Use the perfect timing functionality */
	perfectTiming?: GetResponseStringBooleanEnum | null;
	/** External Lexpad settings for the message, read more: [External Lexpad](https://apidocs.getresponse.com/v3/dynamic-content/external-lexpad) */
	externalLexpad?: GetResponseExternalLexpad | null;
	/** The scheduled send date and time for the newsletter. **Please note:** To send your message immediately, omit the `sendOn` section */
	sendOn?: {
		/** The scheduled send date and time for the newsletter in the ISO 8601 format */
		date?: string | null;
		/** The time zone in which the newsletter is to be sent */
		timeZone?: GetResponseTimeZone | null;
	} | null;
};

export type GetResponseNewsletterSendSettingsListing = {
	/** Use the time travel functionality. This means that the system will match the scheduled sending hour for the message to the time zone of each recipient. As a result, sending may take up to 24 hours. */
	timeTravel?: GetResponseStringBooleanEnum | null;
	/** Use the perfect timing functionality */
	perfectTiming?: GetResponseStringBooleanEnum | null;
};

export type GetResponseOrder = {
	/** The order ID */
	orderId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** Create a contact by using `POST /v3/contacts`. Or, if the contact already exists, using `GET /v3/contacts` */
	contactId?: string | null;
	/** The external URL for an order */
	orderUrl?: string | null;
	/** The external ID is the identifying string or number of the order given by another software */
	externalId?: string | null;
	/** The total price of an order */
	totalPrice?: number | null;
	/** The total price tax of an order */
	totalPriceTax?: number | null;
	/** The order currency code (ISO 4217) */
	currency?: string | null;
	/** The status value */
	status?: string | null;
	/** Create a cart by using `POST /v3/shops/{shopId}/carts` */
	cartId?: string | null;
	/** The order description */
	description?: string | null;
	/** The shipping price for an order */
	shippingPrice?: number | null;
	/** The shipping address for an order */
	shippingAddress?: GetResponseNewAddress | null;
	/** The billing status of an order */
	billingStatus?: string | null;
	/** The billing address for an order */
	billingAddress?: GetResponseNewAddress | null;
	/** The exact time an order was made */
	processedAt?: string | null;
	metaFields?: Array<GetResponseNewMetaField> | null;
};

export type GetResponseOrderResponse = {
	selectedVariants?: Array<GetResponseOrderSelectedProductVariant> | null;
} & GetResponseOrder;

export type GetResponseOrderSelectedProductVariant = {
	categories?: Array<GetResponseBaseCategory> | null;
} & GetResponseNewSelectedProductVariant;

export type GetResponsePopupDetails = {
	/** The form or popup ID */
	popupId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The form or popup name */
	name?: string | null;
	/** The form or popup status */
	status?: string | null;
	/** The form or popup type */
	type?: string | null;
	/** Direct hyperlink to a resource */
	thumbnailUrl?: string | null;
	/** The date (in GMT) the form or popup was created. Shown in format `ISO 8601` without timezone offset e.g. `2024-01-01T10:35:00`. */
	createdAt?: string | null;
	/** The date (in GMT) the form or popup was updated. Shown in format `ISO 8601` without timezone offset e.g. `2024-01-10T10:00:00`. */
	updatedAt?: string | null;
};

export type GetResponsePopupGeneralPerformanceStats = {
	/** The form or popup ID */
	popupId?: string | null;
	/** The total number of times your popup was viewed by website visitors */
	views?: number | null;
	/** The number of clicks */
	clicks?: number | null;
	/** The number of clicks divided by the number of views, shown as a percentage */
	ctr?: number | null;
	/** The number of leads */
	leads?: number | null;
};

export type GetResponsePopupListItem = {
	/** The form or popup ID */
	popupId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The form or popup name */
	name?: string | null;
	/** The form or popup status */
	status?: string | null;
	/** The form or popup type */
	type?: string | null;
	/** The date (in GMT) the form or popup was created. Shown in format `ISO 8601` without timezone offset e.g. `2024-01-01T10:35:00`. */
	createdAt?: string | null;
	/** The date (in GMT) the form or popup was updated. Shown in format `ISO 8601` without timezone offset e.g. `2024-01-10T10:00:00`. */
	updatedAt?: string | null;
	/** The landing page statistics */
	statistics?: GetResponsePopupListItemStatistics | null;
};

export type GetResponsePopupListItemStatistics = {
	/** The total number of times your popup was viewed by website visitors */
	views?: number | null;
	/** The total number of visitors */
	uniqueVisitors?: number | null;
	/** The number of leads */
	leads?: number | null;
	/** The number of clicks divided by the number of views, shown as a percentage */
	ctr?: number | null;
};

export type GetResponsePredefinedField = {
	predefinedFieldId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	name?: string | null;
	value?: string | null;
	campaign?: GetResponseCampaignReference | null;
};

export type GetResponseProduct = {
	/** The product ID */
	productId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The product name */
	name?: string | null;
	/** The product type */
	type?: string | null;
	/** The external URL for the product */
	url?: string | null;
	/** The product vendor */
	vendor?: string | null;
	/** The external ID is the identifying string or number of the product given by another software */
	externalId?: string | null;
	categories?: Array<GetResponseNewProductCategory> | null;
	variants?: Array<GetResponseNewProductVariant> | null;
	metaFields?: Array<GetResponseNewMetaField> | null;
} & GetResponseCreateAndUpdate;

export type GetResponseProductVariant = GetResponseBaseProductVariant &
	GetResponseCreateAndUpdate;

export type GetResponseQuota = {
	/** The total size of available storage space */
	limit?: number | null;
	/** The currently used storage space */
	usage?: number | null;
};

/** The relational operators. */
export type GetResponseRelationalNumericOperatorEnum = string;

export type GetResponseRemovalsByDatesStatisticsList =
	Array<GetResponseCampaignRemovalsStatisticsList>;

export type GetResponseRevenueStatistics = {
	/** Statistics currency */
	currency?: string | null;
	timeSeries?: Array<{
		/** Orders and revenue are grouped by time intervals. Interval length is set automatically and depends on the `orderDate` parameter. */
		timeInterval?: string | null;
		/** Revenue */
		revenue?: number | null;
		/** Number of orders */
		orders?: number | null;
	}> | null;
};

export type GetResponseRssNewsletter = {
	/** The RSS newsletter ID */
	rssNewsletterId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The URL for the RSS Feed */
	rssFeedUrl?: string | null;
	/** The RSS message subject */
	subject?: string | null;
	/** How your newsletters will be seen inside the application */
	name?: string | null;
	/** The status of the RSS newsletter */
	status?: GetResponseStatusEnum | null;
	editor?: GetResponseMessageEditorEnum | null;
	/** The 'From' email address used for the message */
	fromField?: GetResponseFromFieldReference | null;
	/** The email that will be used as a reply-to address */
	replyTo?: GetResponseFromFieldReference | null;
	content?: GetResponseMessageContent | null;
	/** How the message will be delivered to the subscriber */
	sendSettings?: GetResponseRssNewsletterSendSettingsDetails | null;
	/** The creation date */
	createdOn?: string | null;
};

export type GetResponseRssNewsletterDetails = {
	/** The list of tracked links */
	clickTracks?: Array<GetResponseClickTrack> | null;
	flags?: GetResponseMessageFlagsArray | null;
} & GetResponseRssNewsletter;

export type GetResponseRssNewsletterListItem = {
	flags?: GetResponseMessageFlagsString | null;
} & GetResponseRssNewsletterListing;

export type GetResponseRssNewsletterListing = {
	/** The RSS newsletter ID */
	rssNewsletterId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The URL for the RSS Feed */
	rssFeedUrl?: string | null;
	/** The RSS message subject */
	subject?: string | null;
	/** How your newsletters will be seen inside the application */
	name?: string | null;
	/** The status of the RSS newsletter */
	status?: GetResponseStatusEnum | null;
	editor?: GetResponseMessageEditorEnum | null;
	/** The 'From' email address used for the message */
	fromField?: GetResponseFromFieldReference | null;
	/** The email that will be used as a reply-to address */
	replyTo?: GetResponseFromFieldReference | null;
	content?: GetResponseMessageContent | null;
	/** How the message will be delivered to the subscriber */
	sendSettings?: GetResponseRssNewsletterSendSettingsListing | null;
	/** The creation date */
	createdOn?: string | null;
};

export type GetResponseRssNewsletterSendSettingsDetails = {
	/** When to send the message */
	frequency?: string | null;
	/** The filter settings for an RSS post */
	filter?: string | null;
	/** How many articles to display in a list */
	maxArticles?: number | null;
	selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
	selectedSegments?: GetResponseMessageSendSettingSelectedSegments | null;
	selectedSuppressions?: GetResponseMessageSendSettingSelectedSuppressions | null;
	excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaigns | null;
	excludedSegments?: GetResponseMessageSendSettingExcludedSegments | null;
	selectedContacts?: GetResponseMessageSendSettingSelectedContacts | null;
	/** With frequency `daily`, `weekly`, `monthly`. The hour when the message should be sent */
	sendAtHour?: number | null;
	/** With frequency `weekly`. The day of the week when the message should be sent */
	sendAtWeekDay?: string | null;
	/** With frequency `monthly`. The day of the month when the message should be sent or 31 representing last day of month */
	sendAtMonthDay?: (GetResponseJsonValue | number) | null;
};

export type GetResponseRssNewsletterSendSettingsListing = {
	/** When to send the message */
	frequency?: string | null;
	/** The filter settings for an RSS post */
	filter?: string | null;
	/** How many articles to display in a list */
	maxArticles?: number | null;
	selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
	selectedSegments?: GetResponseMessageSendSettingSelectedSegments | null;
	selectedSuppressions?: GetResponseMessageSendSettingSelectedSuppressions | null;
	excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaigns | null;
	excludedSegments?: GetResponseMessageSendSettingExcludedSegments | null;
	/** With frequency `daily`, `weekly`, `monthly`. */
	sendAtHour?: number | null;
	/** With frequency `weekly`. The day of the week when the message should be sent */
	sendAtWeekDay?: string | null;
	/** With frequency `monthly`. The day of the month when the message should be sent or 31 representing last day of month */
	sendAtMonthDay?: number | null;
};

export type GetResponseSearchContactSection = {
	/** An array of campaign identifiers */
	campaignIdsList?: Array<string> | null;
	logicOperator?: string | null;
	/** Defining whether or not a subscriber is in an autoresponder cycle */
	subscriberCycle?: Array<string> | null;
	/** One of the search contact conditions */
	conditions?: Array<GetResponseConditionType> | null;
	/** Matches the matching period */
	subscriptionDate?: string | null;
	/** With subscriptionDate `custom`. */
	customDate?: GetResponseCustomDateRange | null;
};

export type GetResponseSearchContactsConditionsDetails = {
	/** Match 'any' (`or` value) or 'all' (`and` value) of the following conditions */
	sectionLogicOperator?: string | null;
	section?: Array<GetResponseSearchContactSection> | null;
};

/** Search contact details. */
export type GetResponseSearchContactsDetails =
	GetResponseSubscribersTypeEnumForSegments &
		GetResponseSearchContactsConditionsDetails &
		GetResponseBaseSearchContacts;

export type GetResponseSearchedContactDetails = {
	/** The contact identifier */
	contactId?: string | null;
	/** The contact description */
	name?: string | null;
	email?: string | null;
	origin?: string | null;
	dayOfCycle?: string | null;
	createdOn?: string | null;
	campaign?: GetResponseCampaignReference | null;
	score?: string | null;
	reason?: string | null;
	deletedOn?: string | null;
};

export type GetResponseSendingLimitsListItem = {
	/** Time frame, measured in seconds */
	timeFrame?: number | null;
	/** The number of email sends available within a given time frame */
	limit?: number | null;
	/** The number of email sends used within the given time frame */
	used?: number | null;
};

export type GetResponseShopDetails = {
	/** The shop ID */
	shopId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The shop name */
	name?: string | null;
	/** The language locale (ISO 639-1) */
	locale?: string | null;
	/** The currency code (ISO 4217) */
	currency?: string | null;
	/** Amount of products in the shop */
	productCount?: number | null;
	/** Total revenue from purchased products */
	productRevenue?: number | null;
	/** The revenue currency code (ISO 4217) */
	revenueCurrency?: string | null;
} & GetResponseCreateAndUpdate;

export type GetResponseSmsAutomationDetails = {
	/** Details of the workflows in which the given automated SMS is used */
	workflows?: Array<{
		/** The workflow ID */
		workflowId?: string | null;
		/** The workflow name */
		name?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
	}> | null;
	/** Details of links attached to automated SMS message */
	clickTracks?: Array<{
		/** The click track ID */
		clickTrackId?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
		/** The link URL */
		url?: string | null;
		/** The link label */
		label?: string | null;
		/** Number of clicks on a link */
		amount?: number | null;
		/** Number of unique clicks on link */
		uniqueAmount?: number | null;
	}> | null;
	/** The automated SMS message content */
	content?: string | null;
} & GetResponseSmsAutomationListItem;

export type GetResponseSmsAutomationListItem = {
	/** The automated SMS message ID */
	smsId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The automated SMS message name */
	name?: string | null;
	/** The campaign the SMS message is in */
	campaign?: GetResponseCampaignReference | null;
	/** The date the automated SMS message was last modified on, shown in `ISO 8601` date and time format. e.g. `2022-04-10T10:02:57+0000` */
	modifiedOn?: string | null;
	/** The status of of the automated SMS message */
	status?: string | null;
	/** Automate SMS message statistics */
	statistics?: {
		/** The number od sent automated SMS messages */
		sent?: number | null;
		/** The number of delivered automated SMS messages */
		delivered?: number | null;
		/** The number of automated SMS link clicks */
		clicks?: number | null;
	} | null;
	/** The name of the sender of the automated SMS message */
	senderName?: string | null;
	/** Information is the automated SMS message contains links */
	hasLinks?: boolean | null;
};

export type GetResponseSmsDetails = {
	/** How the message will be delivered to the subscriber */
	sendSettings?: {
		/** The details of recipients who are in your contact list (recipientsType = \"contacts\"). If the recipient is not in your GetResponse contacts, the property is null. */
		contacts?: {
			selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
			selectedSegments?: GetResponseMessageSendSettingSelectedSegments | null;
			excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaigns | null;
			excludedSegments?: GetResponseMessageSendSettingExcludedSegments | null;
			/** The list of contact IDs. */
			selectedContacts?: Array<string> | null;
			/** Custom Field ID which was used to select contact's phone number. See customFields.get. */
			phoneNumberCustomFieldId?: string | null;
		} | null;
		/** The details of recipients whose numbers are imported (recipientsType = \"importedNumbers\"). If the recipient is in your GetResponse contacts, the property is null. */
		importedNumbers?: {
			/** Number of phone numbers entered manually */
			count?: number | null;
		} | null;
	} | null;
	/** Details of links attached to SMS message. Maximum 20 links will be returned. */
	clickTracks?: Array<{
		/** The click track ID */
		clickTrackId?: string | null;
		/** Direct hyperlink to a resource */
		href?: string | null;
		/** The link URL */
		url?: string | null;
		/** The link label */
		label?: string | null;
		/** Number of clicks on a link */
		amount?: number | null;
		/** Number of unique clicks on link */
		uniqueAmount?: number | null;
	}> | null;
} & GetResponseSmsListItem;

export type GetResponseSmsListItem = {
	/** The SMS message ID */
	smsId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The SMS message name */
	name?: string | null;
	/** The SMS message campaign */
	campaign?: GetResponseCampaignReference | null;
	/** The date the SMS message was last modified on, shown in `ISO 8601` date and time format. e.g. `2022-04-10T10:02:57+0000` */
	modifiedOn?: string | null;
	/** The SMS message type */
	type?: string | null;
	/** SMS message send date details */
	sendOn?: {
		/** Send date. Shown in format `ISO 8601` without timezone offset e.g. `2022-04-10T10:02:57`. */
		date?: string | null;
		/** Time zone details */
		timeZone?: {
			/** Time zone ID */
			timeZoneId?: number | null;
			/** Time zone name */
			timeZoneName?: string | null;
			/** Time zone offset */
			timeZoneOffset?: string | null;
		} | null;
	} | null;
	/** Type of SMS message recipients */
	recipientsType?: string | null;
	/** The SMS message sender name */
	senderName?: string | null;
	/** The SMS message content */
	content?: string | null;
	/** Information about sending process */
	sendMetrics?: {
		/** Sending progress */
		progress?: string | null;
		/** Sending status */
		status?: string | null;
	} | null;
	/** Message statistics */
	statistics?: {
		/** Number of sent messages */
		sent?: number | null;
		/** Number of delivered messages */
		delivered?: number | null;
		/** Number of clicked messages */
		clicks?: number | null;
	} | null;
};

export type GetResponseSmsSenderName = {
	/** The sender name id */
	senderNameId?: string | null;
	/** The sender name */
	name?: string | null;
	/** Status of the sender name */
	status?: GetResponseSmsSenderNameStatusesEnum | null;
	/** Is the sender name default */
	isDefault?: boolean | null;
};

export type GetResponseSmsSenderNameStatusesEnum = string;

export type GetResponseSmsStats = {
	/** The SMS message ID */
	smsId?: string | null;
	/** The number of SMS messages sent */
	totalSms?: number | null;
	/** The number of recipients */
	totalRecipients?: number | null;
	/** The number of link clicks from an SMS message */
	totalClicks?: number | null;
	/** The number of total unique link clicks from an SMS message */
	totalUniqueClicks?: number | null;
	/** The number of opt-outs from an SMS message */
	totalUnsubscribes?: number | null;
	/** The number of delivered SMS messages */
	totalDelivered?: number | null;
	/** Cost details of a specific SMS */
	totalPrice?: {
		/** Total SMS message cost */
		amount?: string | null;
		/** Pricing currency */
		currency?: string | null;
	} | null;
	/** Link details */
	link?: {
		/** Link URL */
		url?: string | null;
		/** The number of link clicks from an SMS message */
		clicks?: number | null;
		/** The number of unique link clicks from an SMS message */
		uniqueClicks?: number | null;
	} | null;
	/** SMS message statistics per country */
	countryStatistics?: {
		/** Country code */
		countryCode?: string | null;
		/** The number of recipients */
		recipients?: number | null;
		/** The number of messages sent */
		smsCount?: number | null;
		/** Pricing details */
		price?: {
			/** Total cost */
			price?: string | null;
			/** Pricing currency */
			currency?: string | null;
		} | null;
	} | null;
};

/** The specific date. */
export type GetResponseSpecificDateEnum = string;

/** The specific date. */
export type GetResponseSpecificDateExtendedEnum =
	| GetResponseSpecificDateEnum
	| string;

/** The date time string compliant with ISO 8601 */
export type GetResponseSpecificDateTimeType = string;

/** The date formatted as yyyy-mm-dd */
export type GetResponseSpecificDateType = string;

export type GetResponseSplittest = {
	/** A/B test ID */
	splittestId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** A/B test name */
	name?: string | null;
	/** A/B test campaign */
	campaign?: GetResponseCampaignReference | null;
	/** A/B test status */
	status?: string | null;
	/** A/B test winning criteria */
	winningCriteria?: string | null;
	/** A/B test wining target */
	winningTarget?: string | null;
	/** A/B test stage */
	stage?: string | null;
	/** A/B test type */
	type?: string | null;
	/** A/B test sample percentage */
	samplingPercentage?: string | null;
	/** A/B test sampling time in seconds */
	samplingTime?: string | null;
	/** The method of choosing the winning A/B test */
	chooseWinning?: string | null;
	/** The open rate of the winning A/B test */
	winningScoreOpens?: string | null;
	/** The click rate of the winning A/B test */
	winningScoreClicks?: string | null;
	/** The delivery rate of the winning A/B test */
	winningDelivered?: string | null;
	/** The date for wchich the winning A/B test was scheduled */
	winningScheduleOn?: string | null;
	/** The date of the next step in the A/B test */
	nextStepOn?: string | null;
	/** The date when the A/B test was skipped */
	evaluationSkippedOn?: string | null;
	/** The date when the A/B test was canceled */
	canceledOn?: string | null;
	/** The date when the A/B test was created */
	createdOn?: string | null;
	/** The newsletters that are associated with the A/B test */
	newsletters?: Array<GetResponseSplittestNewsletter> | null;
	/** The send settings for the A/B test */
	sendSettings?: {
		selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaigns | null;
		selectedSegments?: GetResponseMessageSendSettingSelectedSegments | null;
		selectedSupressions?: GetResponseMessageSendSettingSelectedSuppressions | null;
		excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaigns | null;
		excludedSegments?: GetResponseMessageSendSettingExcludedSegments | null;
	} | null;
};

export type GetResponseSplittestNewsletter = {
	/** The newsletter ID */
	newsletterId?: string | null;
	/** The direct newsletter URL */
	href?: string | null;
	/** The newsletter name */
	name?: string | null;
	/** The newsletter subject */
	subject?: string | null;
	/** The \"From\" address for the newsletter */
	fromField?: GetResponseFromFieldReference | null;
	/** The status of the newsletter */
	status?: string | null;
	/** The date when the newsletter was sent */
	sendOn?: string | null;
	/** The newsletter sample targets */
	samplingTargets?: string | null;
	/** The newsletter sample delivery */
	samplingDelivered?: string | null;
	/** The newsletter open rate */
	scoreOpens?: string | null;
	/** The newsletter click rate */
	scoreClicks?: string | null;
};

export type GetResponseStatusEnum = string;

export type GetResponseStringBooleanEnum = string;

export type GetResponseSubscribersTypeEnumForSegments = {
	/** Only one subscription status */
	subscribersType?: Array<string> | null;
};

export type GetResponseSubscriptionConfirmationBody = {
	/** Subscription confirmation subject ID */
	subscriptionConfirmationBodyId?: string | null;
	/** Name */
	name?: string | null;
	/** Plain text content equivalent of confirmation message */
	contentPlain?: string | null;
	/** HTML content of confirmation message */
	contentHtml?: string | null;
};

export type GetResponseSubscriptionConfirmationSubject = {
	/** Subscription confirmation subject ID */
	subscriptionConfirmationSubjectId?: string | null;
	/** Subject */
	subject?: string | null;
	/** Is private */
	isPrivate?: GetResponseStringBooleanEnum | null;
};

export type GetResponseSubscriptionsByDatesStatisticsList =
	Array<GetResponseCampaignSubscriptionStatisticsList>;

export type GetResponseSuppression = {
	/** The suppression ID */
	suppressionId?: string | null;
	/** The suppression name */
	name?: string | null;
	/** Created on DateTime in the ISO8601 format */
	createdOn?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseSuppressionDetails = GetResponseSuppression &
	GetResponseBaseSuppression;

export type GetResponseTag = {
	/** The tag ID */
	tagId?: string | null;
	/** The direct hyperlink to a resource */
	href?: string | null;
	createdAt?: string | null;
} & GetResponseBaseTag;

export type GetResponseTagDetails = {
	/** The tag ID. */
	tagId?: string | null;
	createdAt?: string | null;
} & GetResponseBaseTag;

export type GetResponseTax = GetResponseBaseTax & GetResponseCreateAndUpdate;

export type GetResponseTimeZone = {
	/** Time zone ID: [Link to resource](https://apireference.getresponse.com/#operation/getTimezones) */
	timeZoneId?: number | null;
};

export type GetResponseTimezone = GetResponseTimezoneId &
	GetResponseTimezoneName &
	GetResponseTimezoneOffset &
	GetResponseTimezoneCountry;

export type GetResponseTimezoneCountry = {
	country?: string | null;
};

export type GetResponseTimezoneId = {
	timezoneId?: number | null;
};

export type GetResponseTimezoneName = {
	/** Time zone name as defined by https://en.wikipedia.org/wiki/List_of_tz_database_time_zones */
	name?: string | null;
};

export type GetResponseTimezoneOffset = {
	offset?: string | null;
};

export type GetResponseTracking = {
	grid?: string | null;
	snippet?: string | null;
	snippetV2?: string | null;
};

export type GetResponseTransactionalEmail = {
	transactionalEmailId?: string | null;
};

export type GetResponseTransactionalEmailDetails = {
	/** The 'From' address ID to be used as the message sender */
	fromField?: GetResponseFromFieldReference | null;
	/** The 'From' address ID to be used as the Reply-to */
	replyTo?: GetResponseFromFieldReference | null;
	subject?: string | null;
	/** The tag ID used for statistical data collection */
	tag?: GetResponseTransactionalEmailTag | null;
	recipients?: GetResponseTransactionalEmailRecipientsDetails | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
} & GetResponseTransactionalEmail;

export type GetResponseTransactionalEmailListElement = {
	transactionalEmailId?: string | null;
	fromField?: GetResponseFromFieldReference | null;
	recipients?: {
		to?:
			| ({
					statuses?: GetResponseTransactionalEmailRecipientSentOnStatus | null;
			  } & GetResponseTransactionalEmailRecipient)
			| null;
	} | null;
	subject?: string | null;
	tag?: GetResponseTransactionalEmailTag | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseTransactionalEmailRecipient = {
	email?: string | null;
	name?: string | null;
	status?: string | null;
};

export type GetResponseTransactionalEmailRecipientClickedLink = {
	url?: string | null;
	clickedOn?: string | null;
};

export type GetResponseTransactionalEmailRecipientDetails = {
	statuses?: GetResponseTransactionalEmailRecipientStatuses | null;
	clickedLinks?: Array<GetResponseTransactionalEmailRecipientClickedLink> | null;
} & GetResponseTransactionalEmailRecipient;

export type GetResponseTransactionalEmailRecipientSentOnStatus = {
	sentOn?: string | null;
};

export type GetResponseTransactionalEmailRecipientStatuses = {
	rejectedOn?: string | null;
	openedOn?: string | null;
	bouncedOn?: string | null;
	complainedOn?: string | null;
} & GetResponseTransactionalEmailRecipientSentOnStatus;

export type GetResponseTransactionalEmailRecipientsDetails = {
	to?: GetResponseTransactionalEmailRecipientDetails | null;
	cc?: Array<GetResponseTransactionalEmailRecipientDetails> | null;
	bcc?: Array<GetResponseTransactionalEmailRecipientDetails> | null;
};

export type GetResponseTransactionalEmailStatistics = {
	/** The statistics time frame in the ISO 8601 date format with duration interval */
	timeFrame?: string | null;
	sent?: number | null;
	opened?: number | null;
	bounced?: number | null;
	complaint?: number | null;
	clicks?: number | null;
};

export type GetResponseTransactionalEmailTag = {
	tagId?: string | null;
};

/** The template content. At least one field is required */
export type GetResponseTransactionalEmailTemplateContent = {
	/** The plain text equivalent of template content */
	plain?: string | null;
	/** The template content in HTML */
	html?: string | null;
};

export type GetResponseTransactionalEmailsTemplateDetails = {
	content?: GetResponseTransactionalEmailTemplateContent | null;
} & GetResponseTransactionalEmailsTemplateListElement;

export type GetResponseTransactionalEmailsTemplateListElement = {
	/** Transactional email template ID */
	templateId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The template subject */
	subject?: string | null;
	/** The creation date */
	createdOn?: string | null;
	/** The date of the last template update */
	updatedOn?: string | null;
	/** The Editor type */
	editor?: string | null;
};

export type GetResponseWebinar = {
	webinarId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	createdOn?: string | null;
	startsOn?: string | null;
	/** The URL to the webinar room */
	webinarUrl?: string | null;
	status?: string | null;
	/** The webinar type */
	type?: string | null;
	campaigns?: Array<GetResponseCampaignReference> | null;
	/** The list of invitation messages */
	newsletters?: Array<GetResponseWebinarNewsletter> | null;
	statistics?: GetResponseWebinarStatistics | null;
};

export type GetResponseWebinarNewsletter = {
	/** The ID of the webinar invitation message */
	newsletterId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
};

export type GetResponseWebinarStatistics = {
	registrants?: number | null;
	visitors?: number | null;
	attendees?: number | null;
};

export type GetResponseWebsite = {
	/** The website ID */
	websiteId?: string | null;
	/** Direct hyperlink to a resource */
	href?: string | null;
	/** The website name */
	name?: string | null;
	/** The website status */
	status?: string | null;
	/** The website domain */
	domainUrl?: string | null;
	/** The URL of a website thumbnail */
	thumbnailUrl?: string | null;
	/** Chats is enabled on the website */
	isChatsEnabled?: GetResponseStringBooleanEnum | null;
	/** The date (in GMT) the website was created */
	createdAt?: string | null;
	/** The date (in GMT) the website was updated */
	updatedAt?: string | null;
	/** The website statistics */
	statistics?: GetResponseWebsiteStatistics | null;
};

export type GetResponseWebsiteDetails = {
	pages?: Array<GetResponseWebsitePage> | null;
} & GetResponseWebsite;

export type GetResponseWebsitePage = {
	/** The website page ID */
	uuid?: string | null;
	/** The website page name */
	name?: string | null;
	/** The website page status */
	status?: string | null;
	/** Direct hyperlink to a resource */
	url?: string | null;
	/** Direct hyperlink to a resource */
	redirectUrl?: string | null;
	/** The date (in GMT) the website page was created */
	createdAt?: string | null;
};

export type GetResponseWebsiteStatistics = {
	/** Number of page views */
	pageViews?: number | null;
	/** Number of site visits */
	visits?: number | null;
	/** Number of unique visitors */
	uniqueVisitors?: number | null;
};

export type GetResponseWebsiteStats = {
	/** The website ID */
	websiteId?: string | null;
	name?: string | null;
	/** The number of page views */
	pageViews?: number | null;
	/** The number of visits */
	visits?: number | null;
	/** The number of unique visitors */
	uniqueVisitors?: number | null;
	/** Direct hyperlink to a resource */
	thumbnailUrl?: string | null;
};

export type GetResponseWorkflow = {
	/** The workflow ID */
	workflowId?: string | null;
	name?: string | null;
	status?: string | null;
	dateStart?: string | null;
	dateStop?: string | null;
	subscriberStatistics?: GetResponseWorkflowSubscriberStatistics | null;
};

export type GetResponseWorkflowSubscriberStatistics = {
	/** The number of subscribers that completed the workflow */
	completedCount?: number | null;
	/** The number of subscribers that are in progress in the workflow */
	inProgressCount?: number | null;
};

export type GetResponseOperationInputs = {
	'abTests.cancel': {
		/** A/B test ID */
		abTestId: string;
	};
	'abTests.chooseWinner': {
		/** A/B test ID */
		abTestId: string;
		/** The message variant ID. A variant identifier from https://apireference.getresponse.com/#operation/getAbtestsSubjectById. */
		variantId: string;
	};
	'abTests.create': {
		/** A/B test name */
		name: string;
		campaign: GetResponseCampaignReferenceInput;
		fromField: GetResponseFromFieldReferenceInput;
		replyTo?: GetResponseFromFieldReferenceInput;
		/** The A/B test delivery settings */
		deliverySettings: {
			/** Date the newsletter was sent on */
			sendOn: {
				/** Newsletter send type. Please note that date and timezone are not allowed with the 'now' option */
				sendingType: 'now' | 'scheduled';
				/** Date the newsletter was sent on */
				date?: string | null;
				/** Time zone in which the newsletter was sent */
				timeZone?: {
					/** ID of the time zone the newsletter was sent in */
					timeZoneId: number;
				};
			};
			/** A/B test winner selection mode */
			winnerMode: 'automatic' | 'manual';
			/** A/B test winning criteria */
			winningCriteria: 'open' | 'click';
			/** Size of the test (sampling) group, expressed as a percentage. Setting 100% with the `automatic` winnerMode will result in splitting the entire package between the variants, with no additional messages sent to the winner. */
			samplingPercentage?: number;
			/** A/B testing phase duration. The time after which the remaining recipients will be sent the winning message */
			samplingTime: string | null;
		};
		flags?: Array<'clicktrack' | 'google_analytics' | 'ecommerce_tracking'>;
		/** Enables open tracking for the message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
		trackOpens?: GetResponseStringBooleanEnumInput;
		/** Message variants. Please note, the number of subject variants should be between 2 and 5 */
		variants: Array<string>;
		/** The send settings for the A/B test */
		sendSettings: {
			selectedCampaigns?: GetResponseMessageSendSettingSelectedCampaignsInput;
			selectedSegments?: GetResponseMessageSendSettingSelectedSegmentsInput;
			selectedSupressions?: GetResponseMessageSendSettingSelectedSuppressionsInput;
			excludedCampaigns?: GetResponseMessageSendSettingExcludedCampaignsInput;
			excludedSegments?: GetResponseMessageSendSettingExcludedSegmentsInput;
		};
		content: GetResponseMessageContentInput;
	};
	'abTests.delete': {
		/** A/B test ID */
		abTestId: string;
	};
	'abTests.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** A/B test ID */
		abTestId: string;
	};
	'abTests.list': {
		/** Search A/B tests by name */
		'query[name]'?: string;
		/** Search A/B tests by stage */
		'query[stage]'?:
			| 'preparing'
			| 'testing'
			| 'finished'
			| 'sending-winner'
			| 'cancelled'
			| 'draft'
			| 'completed';
		/** Search A/B tests by ID. You can search for multiple A/B tests using comma-separated values, for example, `pgIH, CNXF` */
		'query[abTestId]'?: string;
		/** Search A/B tests by list ID. You can search for multiple A/B tests using comma-separated list IDs, for example, `pgIH, CNXF` */
		'query[campaignId]'?: string;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by stage */
		'sort[stage]'?: GetResponseSortOrderEnumInput;
		/** Sort by send date */
		'sort[sendOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by total delivered */
		'sort[totalDelivered]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'accounts.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'accounts.getBadge': Record<string, never>;
	'accounts.getBilling': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'accounts.getBlocklist': {
		/** Blocklist mask to search for */
		'query[mask]'?: string;
	};
	'accounts.getSendingLimits': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'accounts.listIndustries': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'accounts.listLoginHistory': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'accounts.listTimezones': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'accounts.update': {
		/** First name */
		firstName?: string;
		/** Last name */
		lastName?: string;
		/** Company name */
		companyName?: string;
		/** Phone number */
		phone?: string;
		/** State */
		state?: string;
		/** City */
		city?: string;
		/** Street */
		street?: string;
		/** ZIP Code */
		zipCode?: string;
		/** Numbers of employees */
		numberOfEmployees?: '50' | '250' | '500' | 'more';
		/** Account time notation */
		timeFormat?: '12h' | '24h';
	};
	'accounts.updateBadge': {
		status: GetResponseStatusEnumInput;
		/** Account badge type */
		type?: 'landing_page' | 'website_builder_elegant' | 'referral';
	};
	'accounts.updateBlocklist': {
		/** The flag value `add` adds the masks provided in the request body to your blocklist. The flag value `delete` deletes the masks. The masks are replaced if there are no flag values in the request body. For better performance, use the flag value `noResponse`. It removes the response body and can be… */
		additionalFlags?:
			| 'add'
			| 'delete'
			| 'noResponse'
			| 'add,noResponse'
			| 'delete,noResponse';
		masks: Array<string>;
	};
	'addresses.create': {
		/** The country code (ISO 3166-1 alpha-3) */
		countryCode: string;
		name: string;
		firstName?: string;
		lastName?: string;
		/** Address line 1 */
		address1?: string;
		/** Address line 2 */
		address2?: string;
		city?: string;
		/** The ZIP/postal code, free text */
		zip?: string;
		province?: string;
		/** The province code, free text */
		provinceCode?: string;
		/** The phone number, free text */
		phone?: string;
		/** The company name, free text */
		company?: string;
	};
	'addresses.delete': {
		/** The address ID */
		addressId: string;
	};
	'addresses.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The address ID */
		addressId: string;
	};
	'addresses.list': {
		/** Search addresses by name */
		'query[name]'?: string;
		/** Search addresses by first name */
		'query[firstName]'?: string;
		/** Search addresses by last name */
		'query[lastName]'?: string;
		/** Search addresses by address1 field */
		'query[address1]'?: string;
		/** Search addresses by address2 field */
		'query[address2]'?: string;
		/** Search addresses by city */
		'query[city]'?: string;
		/** Search addresses by ZIP */
		'query[zip]'?: string;
		/** Search addresses by province */
		'query[province]'?: string;
		/** Search addresses by province code */
		'query[provinceCode]'?: string;
		/** Search addresses by phone */
		'query[phone]'?: string;
		/** Search addresses by company */
		'query[company]'?: string;
		/** Search addresses created from this date */
		'query[createdOn][from]'?: string;
		/** Search addresses created to this date */
		'query[createdOn][to]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'addresses.update': {
		/** The address ID */
		addressId: string;
		/** The country code (ISO 3166-1 alpha-3) */
		countryCode?: string;
		name?: string;
		firstName?: string;
		lastName?: string;
		/** Address line 1 */
		address1?: string;
		/** Address line 2 */
		address2?: string;
		city?: string;
		/** The ZIP/postal code, free text */
		zip?: string;
		province?: string;
		/** The province code, free text */
		provinceCode?: string;
		/** The phone number, free text */
		phone?: string;
		/** The company name, free text */
		company?: string;
	};
	'autoresponders.create': {
		sendSettings: GetResponseAutoresponderSendSettingsInputInput;
		/** The autoresponder name */
		name?: string;
		/** The autoresponder message subject */
		subject: string;
		/** The campaign ID. The system will assign the autoresponder to a default campaign if you don't provide a specific campaign ID. */
		campaignId?: string;
		/** The autoresponder status */
		status: GetResponseStatusEnumInput;
		/** The from email address used for the message */
		fromField?: GetResponseFromFieldReferenceInput;
		/** The email that will be used as a reply-to address */
		replyTo?: GetResponseFromFieldReferenceInput;
		content: GetResponseMessageContentInput;
		flags?: GetResponseMessageFlagsArrayInput;
		/** Enables open tracking for the autoresponder message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
		trackOpens?: GetResponseStringBooleanEnumInput;
		/** The conditions that will trigger the autoresponder */
		triggerSettings: GetResponseAutoresponderTriggerSettingsInput;
	};
	'autoresponders.delete': {
		/** The autoresponder ID. */
		autoresponderId: string;
	};
	'autoresponders.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The autoresponder ID. */
		autoresponderId: string;
	};
	'autoresponders.getStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The autoresponder ID. */
		autoresponderId: string;
	};
	'autoresponders.getThumbnail': {
		/** The size of the autoresponder thumbnail */
		size?: 'default' | 'small';
		/** The autoresponder ID. */
		autoresponderId: string;
	};
	'autoresponders.list': {
		/** Search autoresponder by subject */
		'query[subject]'?: string;
		/** Search autoresponder by name */
		'query[name]'?: string;
		/** Search autoresponder by status */
		'query[status]'?: 'enabled' | 'disabled';
		/** Search autoresponder created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search autoresponder created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search autoresponder by campaign ID */
		'query[campaignId]'?: string;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by subject */
		'sort[subject]'?: GetResponseSortOrderEnumInput;
		/** Sort by cycle day */
		'sort[dayOfCycle]'?: GetResponseSortOrderEnumInput;
		/** Sort by delivered */
		'sort[delivered]'?: GetResponseSortOrderEnumInput;
		/** Sort by open rate */
		'sort[openRate]'?: GetResponseSortOrderEnumInput;
		/** Sort by click rate */
		'sort[clickRate]'?: GetResponseSortOrderEnumInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'autoresponders.listStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** The list of autoresponder resource IDs (string separated with '') */
		'query[autoreponderId]'?: string;
		/** The list of campaign resource IDs (string separated with '') */
		'query[campaignId]'?: string;
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'autoresponders.update': {
		/** The autoresponder ID. */
		autoresponderId: string;
		sendSettings?: GetResponseAutoresponderSendSettingsInputInput;
		/** The autoresponder name */
		name?: string;
		/** The autoresponder message subject */
		subject?: string;
		/** The campaign ID. The system will assign the autoresponder to a default campaign if you don't provide a specific campaign ID. */
		campaignId?: string;
		/** The autoresponder status */
		status?: GetResponseStatusEnumInput;
		/** The from email address used for the message */
		fromField?: GetResponseFromFieldReferenceInput;
		/** The email that will be used as a reply-to address */
		replyTo?: GetResponseFromFieldReferenceInput;
		content?: GetResponseMessageContentInput;
		flags?: GetResponseMessageFlagsArrayInput;
		/** Enables open tracking for the autoresponder message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
		trackOpens?: GetResponseStringBooleanEnumInput;
		/** The conditions that will trigger the autoresponder */
		triggerSettings?: GetResponseAutoresponderTriggerSettingsInput;
	};
	'callbacks.disable': Record<string, never>;
	'callbacks.get': Record<string, never>;
	'callbacks.update': {
		/** URL to use to post notifications, required if callbacks are not yet enabled */
		url?: string;
		actions?: GetResponseCallbackActionsInput;
	};
	'campaigns.create': {
		/** The campaign (list) name. * You can use each list name just once in your account. * The name must be between 3-64 characters. * All alphabets supported by GetResponse, including right-to-left ones, are allowed. * You can use upper and lower case letters, numbers, spaces and special characters… */
		name: string;
		/** The campaign language code according to ISO 639-1, plus: zt - Chinese (Traditional), fs - Afghan Persian (Dari), md - Moldavian */
		languageCode?: string;
		/** Is the campaign default */
		isDefault?: GetResponseStringBooleanEnumInput;
		postal?: GetResponseCampaignPostalInput;
		confirmation?: GetResponseCampaignConfirmationInput;
		optinTypes?: GetResponseCampaignOptinTypesInput;
		subscriptionNotifications?: GetResponseCampaignSubscriptionNotificationsInput;
		profile?: GetResponseCampaignProfileInput;
	};
	'campaigns.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Unique identifier of the campaign (contact list). You can retrieve this ID from the [list of campaigns](https://apireference.getresponse.com/#operation/getCampaignList) field: `campaignId`. */
		campaignId: string;
	};
	'campaigns.getBalanceStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getBlocklist': {
		/** Blocklist mask to search for */
		'query[mask]'?: string;
		/** Unique identifier of the campaign (contact list). You can retrieve this ID from the [list of campaigns](https://apireference.getresponse.com/#operation/getCampaignList) field: `campaignId`. */
		campaignId: string;
	};
	'campaigns.getListSizeStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getLocationStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getOriginStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getRemovalStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getSubscriptionStatistics': {
		'query[campaignId]': GetResponseCampaignStatisticsIdQueryInput;
		'query[groupBy]'?: 'hour' | 'day' | 'month' | 'total';
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
	};
	'campaigns.getSummaryStatistics': {
		'query[campaignId]'?: GetResponseCampaignStatisticsIdQueryInput;
	};
	'campaigns.list': {
		/** Retrieve campaigns (contact lists) filtered by name */
		'query[name]'?: string;
		/** Retrieve campaigns (contact lists) depending on whether they are marked as default (`isDefault` = `true`) */
		'query[isDefault]'?: boolean;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort campaigns (contact lists) by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'campaigns.listContacts': {
		/** Search contacts by email */
		'query[email]'?: string;
		/** Search contacts by name */
		'query[name]'?: string;
		/** Return only contacts created on or after the given date. Use ISO 8601 format */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Return only contacts created on or before the given date. Use ISO 8601 format */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort contacts by email */
		'sort[email]'?: GetResponseSortOrderEnumInput;
		/** Sort contacts by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort contacts by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** Unique identifier of the campaign (contact list). You can retrieve this ID from the [list of campaigns](https://apireference.getresponse.com/#operation/getCampaignList) field: `campaignId`. */
		campaignId: string;
	};
	'campaigns.update': {
		/** Unique identifier of the campaign (contact list). You can retrieve this ID from the [list of campaigns](https://apireference.getresponse.com/#operation/getCampaignList) field: `campaignId`. */
		campaignId: string;
		/** The campaign (list) name. * You can use each list name just once in your account. * The name must be between 3-64 characters. * All alphabets supported by GetResponse, including right-to-left ones, are allowed. * You can use upper and lower case letters, numbers, spaces and special characters… */
		name: string;
		/** The campaign language code according to ISO 639-1, plus: zt - Chinese (Traditional), fs - Afghan Persian (Dari), md - Moldavian */
		languageCode?: string;
		/** Is the campaign default */
		isDefault?: GetResponseStringBooleanEnumInput;
		postal?: GetResponseCampaignPostalInput;
		confirmation?: GetResponseCampaignConfirmationInput;
		optinTypes?: GetResponseCampaignOptinTypesInput;
		subscriptionNotifications?: GetResponseCampaignSubscriptionNotificationsInput;
		profile?: GetResponseCampaignProfileInput;
	};
	'campaigns.updateBlocklist': {
		/** The flag value `add` adds the masks provided in the request body to your blocklist. The flag value `delete` deletes the masks. The masks are replaced if there are no flag values in the request body. For better performance, use the flag value `noResponse`. It removes the response body and can be… */
		additionalFlags?:
			| 'add'
			| 'delete'
			| 'noResponse'
			| 'add,noResponse'
			| 'delete,noResponse';
		/** Unique identifier of the campaign (contact list). You can retrieve this ID from the [list of campaigns](https://apireference.getresponse.com/#operation/getCampaignList) field: `campaignId`. */
		campaignId: string;
		masks: Array<string>;
	};
	'carts.create': {
		/** The shop ID */
		shopId: string;
		/** The ID of the contact that the cart belongs to. You must first create the contact using POST /v3/contacts, or if it already exists, using GET /v3/contacts */
		contactId: string;
		/** The total cart price, tax excluded */
		totalPrice: number;
		/** The total cart price, tax included */
		totalTaxPrice?: number;
		/** The currency code (ISO 4217) */
		currency: string;
		selectedVariants: Array<GetResponseNewCartSelectedProductVariantInput>;
		/** The external ID is the identifying string or number of the cart, given by another software */
		externalId?: string;
		/** The external cart URL */
		cartUrl?: string;
	};
	'carts.delete': {
		/** The shop ID */
		shopId: string;
		/** The cart ID */
		cartId: string;
	};
	'carts.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The cart ID */
		cartId: string;
	};
	'carts.list': {
		/** Search carts created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search carts created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search cart by external ID */
		'query[externalId]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'carts.update': {
		/** The shop ID */
		shopId: string;
		/** The cart ID */
		cartId: string;
		/** The ID of the contact that the cart belongs to. You must first create the contact using POST /v3/contacts, or if it already exists, using GET /v3/contacts */
		contactId?: string;
		/** The total cart price, tax excluded */
		totalPrice?: number;
		/** The total cart price, tax included */
		totalTaxPrice?: number;
		/** The currency code (ISO 4217) */
		currency?: string;
		selectedVariants?: Array<GetResponseNewCartSelectedProductVariantInput>;
		/** The external ID is the identifying string or number of the cart, given by another software */
		externalId?: string;
		/** The external cart URL */
		cartUrl?: string;
	};
	'categories.create': {
		/** The shop ID */
		shopId: string;
		/** The name of the category */
		name: string;
		/** The parent category ID */
		parentId?: string;
		/** This is a default category */
		isDefault?: boolean;
		/** The external URL to the category */
		url?: string;
		/** The external ID is the identifying string or number of the category given by another software */
		externalId?: string;
	};
	'categories.delete': {
		/** The shop ID */
		shopId: string;
		/** The category ID */
		categoryId: string;
	};
	'categories.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The category ID */
		categoryId: string;
	};
	'categories.list': {
		/** Search category by name */
		'query[name]'?: string;
		/** Search categories by their parent */
		'query[parentId]'?: string;
		/** Search categories by external ID */
		'query[externalId]'?: string;
		/** Show categories starting from this date */
		'search[createdAt][from]'?: string;
		/** Show categories starting to this date */
		'search[createdAt][to]'?: string;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by date */
		'sort[createdAt]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'categories.update': {
		/** The shop ID */
		shopId: string;
		/** The category ID */
		categoryId: string;
		/** The name of the category */
		name?: string;
		/** The parent category ID */
		parentId?: string;
		/** This is a default category */
		isDefault?: boolean;
		/** The external URL to the category */
		url?: string;
		/** The external ID is the identifying string or number of the category given by another software */
		externalId?: string;
	};
	'clickTracks.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		clickTrackId: string;
	};
	'clickTracks.list': {
		/** Search click tracks from messages created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search click tracks from messages created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by message date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'contacts.create': {
		/** The contact's IP address. IPv4 and IPv6 formats are accepted. */
		ipAddress?: string;
		/** Determines whether email opens for this contact may be tracked. Set to `true` when the contact has given consent, or `false` otherwise. */
		openTrackingConsent?: boolean;
		name?: string;
		campaign: GetResponseCampaignReferenceInput;
		email: string;
		/** The day on which the contact is in the Autoresponder cycle. `null` indicates the contacts is not in the cycle. */
		dayOfCycle?: string | null;
		/** Contact scoring, pass null to remove the score from a contact */
		scoring?: number | null;
		tags?: Array<GetResponseNewContactTagInput>;
		customFieldValues?: Array<GetResponseNewContactCustomFieldValueInput>;
	};
	'contacts.createMany': {
		/** ID of the destination campaign (list). */
		campaignId: string;
		/** Contacts that will be created. */
		contacts: Array<{
			email: string;
			name?: string;
			/** Determines whether email opens for this contact may be tracked. Set to `true` when the contact has given consent, or `false` otherwise. */
			openTrackingConsent?: boolean;
			/** The day a contact is on in an autoresponder cycle. */
			dayOfCycle?: string;
			/** Contact's score */
			scoring?: number;
			/** Contact's IP address. IPv4 and IPv6 formats are accepted. */
			ipAddress?: string;
			tags?: {
				/** List of tag IDs. */
				ids: Array<string>;
			};
			customFieldValues?: Array<{
				/** Custom field ID. */
				customFieldId: string;
				value: Array<string>;
			}>;
		}>;
	};
	'contacts.delete': {
		/** > The ID of a message (such as a newsletter, an autoresponder, or an RSS-newsletter). When passed, this method will simulate the unsubscribe process, as if the contact clicked the unsubscribe link in a given message. */
		messageId?: string;
		/** This makes it possible to pass the IP from which the contact unsubscribed. Used only if the `messageId` was send. */
		ipAddress?: string;
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
	};
	'contacts.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
	};
	'contacts.list': {
		/** Search contacts by email */
		'query[email]'?: string;
		/** Search contacts by name */
		'query[name]'?: string;
		/** Search contacts by campaign ID */
		'query[campaignId]'?: string;
		/** Search contacts by origin */
		'query[origin]'?:
			| 'import'
			| 'email'
			| 'www'
			| 'panel'
			| 'leads'
			| 'sale'
			| 'api'
			| 'survey'
			| 'iphone'
			| 'copy'
			| 'landing_page'
			| 'webinar'
			| 'website_builder_elegant'
			| 'chat'
			| 'course'
			| 'premium_newsletter';
		/** Return only contacts created on or after the given date. Use ISO 8601 format */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Return only contacts created on or before the given date. Use ISO 8601 format */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Return only contacts whose data was changed on or after the given date. Use ISO 8601 format */
		'query[changedOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Return only contacts whose data was changed on or before the given date. Use ISO 8601 format */
		'query[changedOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by email */
		'sort[email]'?: GetResponseSortOrderEnumInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort contacts by subscription date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by change date */
		'sort[changedOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by campaign ID */
		'sort[campaignId]'?: GetResponseSortOrderEnumInput;
		/** The additional flags parameter with the value 'exactMatch' will search for contacts with the exact value of the email and name provided in the query string. Without this flag, matching is done via a standard 'like' comparison, which may sometimes be slow. */
		additionalFlags?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'contacts.listActivities': {
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
	};
	'contacts.listConsents': {
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'contacts.update': {
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
		name?: string;
		campaign?: {
			/** Campaign ID */
			campaignId?: string;
		};
		email?: string;
		/** The day on which the contact is in the Autoresponder cycle. `null` indicates the contacts is not in the cycle. */
		dayOfCycle?: string | null;
		/** Contact scoring, pass null to remove the score from a contact */
		scoring?: number | null;
		/** Determines whether email opens for this contact may be tracked. Set to `true` when the contact has given consent, or `false` otherwise. */
		openTrackingConsent?: boolean;
		note?: string | null;
		tags?: Array<GetResponseNewContactTagInput>;
		customFieldValues?: Array<GetResponseNewContactCustomFieldValueInput>;
	};
	'contacts.upsertCustomFields': {
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
		customFieldValues: Array<GetResponseNewContactCustomFieldValueInput>;
	};
	'contacts.upsertTags': {
		/** Unique identifier of the contact. You can retrieve this ID from the [list of contacts](https://apireference.getresponse.com/#operation/getContactList) field: contactId */
		contactId: string;
		tags: Array<GetResponseNewContactTagInput>;
	};
	'customEvents.create': {
		/** Unique name of custom event */
		name: string;
		/** Optional collection of attributes */
		attributes?: Array<GetResponseCustomEventAttributeDetailsInput>;
	};
	'customEvents.delete': {
		/** The custom event ID */
		customEventId: string;
	};
	'customEvents.get': {
		/** The custom event ID */
		customEventId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'customEvents.list': {
		/** Search custom events by name */
		'query[name]'?: string;
		/** Search custom events with or without attributes */
		'query[hasAttributes]'?: GetResponseStringBooleanEnumInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'customEvents.trigger': {
		/** The name of custom event. Custom event with this name must already exist */
		name: string;
		/** The contact ID */
		contactId: string;
		/** The attributes for the trigger */
		attributes?: Array<GetResponseTriggerCustomEventAttributeInput>;
	};
	'customEvents.update': {
		/** The custom event ID */
		customEventId: string;
		/** Unique name of custom event */
		name: string;
		/** Optional collection of attributes */
		attributes?: Array<GetResponseCustomEventAttributeDetailsInput>;
	};
	'customFields.create': {
		/** The name of the custom field. It must meet the following requirements: * be unique * use only lowercase letters, underscores and digits * not be equal to one of the merge words used in messages, i.e. `name, email, twitter, facebook, buzz, myspace, linkedin, digg, googleplus, pinterest,… */
		name: string;
		/** The custom field `type` accepts the following values: * `string` - input for a string value * `number` - input for a numeric value * `date` - input for a date * `datetime` - input for date and time * `country` - input for a country * `currency` - input for a currency, allows all ISO 4217… */
		type: GetResponseCustomFieldTypeEnumInput;
		/** The custom field `format` accepts following values: * `text` - text input (doesn't require values in the `values` field, you can pass empty array) * `textarea` - textarea input (doesn't require values in the `values` field, you can pass empty array) * `radio` - radio input (requires at least 2… */
		format: GetResponseCustomFieldFormatEnumInput;
		/** Whether the custom field is visible to contacts */
		hidden: GetResponseStringBooleanEnumInput;
		/** The list of assigned default values, starting from zero depending on the custom field format. (Please see description). */
		values: Array<string>;
	};
	'customFields.delete': {
		/** Unique identifier of the custom field. You can retrieve this ID from the [list of custom fields](https://apireference.getresponse.com/#operation/getCustomFieldList) field: `customFieldId`. */
		customFieldId: string;
	};
	'customFields.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Unique identifier of the custom field. You can retrieve this ID from the [list of custom fields](https://apireference.getresponse.com/#operation/getCustomFieldList) field: `customFieldId`. */
		customFieldId: string;
	};
	'customFields.list': {
		/** Search custom fields by name */
		'query[name]'?: string;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'customFields.update': {
		/** Unique identifier of the custom field. You can retrieve this ID from the [list of custom fields](https://apireference.getresponse.com/#operation/getCustomFieldList) field: `customFieldId`. */
		customFieldId: string;
		/** Whether the custom field is visible to contacts */
		hidden: GetResponseStringBooleanEnumInput;
		/** The list of assigned values (zero or more - depending on the custom field type. Please see description) */
		values: Array<string>;
	};
	'customReports.create': {
		/** The custom report name */
		name: string;
		/** The custom report type */
		type:
			| 'subscription_rejections'
			| 'message_stats'
			| 'unsubscribe_contacts_lists_report'
			| 'standard_subscriber_activity_report'
			| 'bounces'
			| 'account_summary_report'
			| 'user_activity'
			| 'list_summary_report'
			| 'isp_message_stats_report'
			| 'webinar_participants_report'
			| 'import_error_report'
			| 'message_clicks_report'
			| 'unconfirmed_contacts_stats_report'
			| 'transactional_email_bounce_report'
			| 'message_activity_report';
		/** Parameters responsible for defining the reporting period */
		scheduling: {
			/** The custom report frequency */
			frequency: 'one_time';
			/** The start of the period for which the report will be generated */
			startDate: string;
			/** The end of the period for which the report will be generated */
			endDate: string;
		};
		/** With type `message_activity_report`. Filters used to narrow down the report data */
		filters?: GetResponseCustomReportFilterActivityTypeInput &
			GetResponseCustomReportFilterMessageIdInput;
	};
	'customReports.downloadFile': {
		/** The custom report ID. */
		customReportId: string;
		/** The report file ID (`files[].customReportFileId` in customReports.get). Leave it out for the newest ready file. */
		customReportFileId?: string;
	};
	'customReports.get': {
		/** The custom report ID */
		customReportId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'customReports.list': {
		/** Search custom reports by name */
		'query[name]'?: string;
		/** Sort custom reports by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort custom reports by frequency */
		'sort[frequency]'?: GetResponseSortOrderEnumInput;
		/** Sort custom reports by generation date */
		'sort[generatedAt]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'ecommerce.getPerformanceStatistics': {
		/** Show statistics for orders from this date */
		'query[orderDate][from]'?: string;
		/** Show statistics for orders to this date */
		'query[orderDate][to]'?: string;
		/** Search statistics by shop ID. You can get the shop ID by calling the `/v3/shops` endpoint. You can search for multiple shops using comma-separated values, for example, `pgIH, CNXF` */
		'query[shopId]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'ecommerce.getRevenueStatistics': {
		/** Show statistics for orders from this date */
		'query[orderDate][from]'?: string;
		/** Show statistics for orders to this date */
		'query[orderDate][to]'?: string;
		/** Search statistics by shop ID. You can get the shop ID by calling the `/v3/shops` endpoint. You can search for multiple shops using comma-separated values, for example, `pgIH, CNXF` */
		'query[shopId]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'files.create': {
		/** The base64 encoded file content */
		content: string;
		/** The file name */
		name: string;
		/** The file extension */
		extension: string;
		/** The folder where the file is stored */
		folder: GetResponseFolderShortInput | null;
	};
	'files.delete': {
		/** The file ID */
		fileId: string;
	};
	'files.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The file ID */
		fileId: string;
	};
	'files.getQuota': Record<string, never>;
	'files.list': {
		/** Return files from all folders, including the root folder. **This parameter can't be used together with ** `query[folderId]` */
		'query[allFolders]'?: GetResponseStringBooleanEnumInput;
		/** Search for files in a specific folder. **This parameter can't be used together with ** `query[allFolders]` */
		'query[folderId]'?: string;
		/** Search for files by name */
		'query[name]'?: string;
		/** Search for files by group */
		'query[group]'?: GetResponseFileGroupInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort files by group */
		'sort[group]'?: GetResponseSortOrderEnumInput;
		/** Sort files by size */
		'sort[size]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'folders.create': {
		/** The folder name */
		name: string;
	};
	'folders.delete': {
		/** The folder ID */
		folderId: string;
	};
	'folders.list': {
		/** Search folders by name */
		'query[name]'?: string;
		/** Sort folders by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort folders by size */
		'sort[size]'?: GetResponseSortOrderEnumInput;
		/** Sort folders by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'forms.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The form ID */
		formId: string;
	};
	'forms.list': {
		/** Search forms by name */
		'query[name]'?: string;
		/** Search forms created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search forms created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search forms assigned to this list (campaign). You can pass multiple comma-separated values, eg. `Xd1P,sC7r` */
		'query[campaignId]'?: string;
		/** Search by status. **Note:** `disabled` includes both `unpublished` and `draft` and `enabled` equals `published` */
		'query[status]'?:
			| 'enabled'
			| 'disabled'
			| 'published'
			| 'unpublished'
			| 'draft';
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		'sort[name]'?: GetResponseSortOrderEnumInput;
		'sort[visitors]'?: GetResponseSortOrderEnumInput;
		'sort[uniqueVisitors]'?: GetResponseSortOrderEnumInput;
		'sort[subscribed]'?: GetResponseSortOrderEnumInput;
		'sort[subscriptionRate]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'forms.listVariants': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The form ID */
		formId: string;
	};
	'fromFields.create': {
		/** The email address */
		email: string;
		/** The name connected to the email address */
		name: string;
	};
	'fromFields.delete': {
		/** The 'From' address ID that should replace the deleted 'From' address */
		fromFieldIdToReplaceWith?: string;
		/** The 'From' address ID */
		fromFieldId: string;
	};
	'fromFields.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The 'From' address ID */
		fromFieldId: string;
	};
	'fromFields.list': {
		/** Search 'From' address by email */
		'query[email]'?: string;
		/** Search 'From' address by name */
		'query[name]'?: string;
		/** Search only default 'From' address */
		'query[isDefault]'?: boolean;
		/** Search only active 'From' addresses */
		'query[isActive]'?: boolean;
		/** Sort 'From' address by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'fromFields.setDefault': {
		/** The 'From' address ID */
		fromFieldId: string;
	};
	'gdprFields.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The GDPR field ID */
		gdprFieldId: string;
	};
	'gdprFields.list': {
		/** Sort fields by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort fields by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'images.list': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'images.upload': {
		file: FileInput;
	};
	'imports.create': {
		/** The ID of the destination campaign (list) */
		campaignId: string;
		/** Mapping definition for such contact properties as email address, name, or custom fields. It's the equivalent of column headers in a CSV file used to import contacts in a GetResponse account. The `email` value is required. For custom fields, provide only custom fields name in the mapping. Include… */
		fieldMapping: Array<string>;
		/** Container for a contact definition. Include the values defined in the `fieldMapping` array */
		contacts: Array<GetResponseNewImportContactInput>;
	};
	'imports.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The import ID */
		importId: string;
	};
	'imports.list': {
		/** Search imports by campaignId */
		'query[campaignId]'?: string;
		/** Search imports created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search imports created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort imports by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by finish date */
		'sort[finishedOn]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by campaign name */
		'sort[campaignName]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by uploaded contact count */
		'sort[uploadedContacts]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by updated contact count */
		'sort[updatedContacts]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by inserted contact count */
		'sort[addedContacts]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by invalid contact count */
		'sort[invalidContacts]'?: GetResponseSortOrderEnumInput;
		/** Sort imports by status (uploaded, to_review, approved, finished, rejected, canceled) */
		'sort[status]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'landingPages.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The landing page ID */
		lpsId: string;
	};
	'landingPages.getPerformance': {
		/** Show a single landing page statistics from this date */
		'query[date][from]'?: GetResponseDateOrDateTimeInput;
		/** Show a single landing page statistics to this date */
		'query[date][to]'?: GetResponseDateOrDateTimeInput;
		/** Landing page statistics by location */
		'query[location]'?: string;
		/** Landing page statistics by device */
		'query[device]'?: 'desktop' | 'mobile';
		/** Landing page statistics by page UUID */
		'query[page]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The landing page ID */
		lpsId: string;
	};
	'landingPages.list': {
		/** Search landing pages by name */
		'query[name]'?: string;
		/** Search landing pages by status */
		'query[status]'?: 'published' | 'unpublished';
		/** Show statistics for landing pages from this date */
		'stats[from]'?: string;
		/** Show statistics for landing pages to this date */
		'stats[to]'?: string;
		/** Sort landing pages by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort landing pages by creation date */
		'sort[createdAt]'?: GetResponseSortOrderEnumInput;
		/** Sort landing pages by modification date */
		'sort[updatedAt]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of page visits */
		'sort[visits]'?: GetResponseSortOrderEnumInput;
		/** Sort landing pages by number of leads */
		'sort[leads]'?: GetResponseSortOrderEnumInput;
		/** Sort by subscription rate */
		'sort[subscriptionRate]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'legacyForms.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The webform (Legacy Form) ID */
		webformId: string;
	};
	'legacyForms.list': {
		/** Search Legacy Forms by name */
		'query[name]'?: string;
		/** Search Legacy Forms modified from this date */
		'query[modifiedOn][from]'?: string;
		/** Search Legacy Forms modified to this date */
		'query[modifiedOn][to]'?: string;
		/** Search Legacy Forms by campaignId. Accepts multiple IDs separated with a comma */
		'query[campaignId]'?: string;
		/** Sort Legacy Forms by modification date */
		'sort[modifiedOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'legacyLandingPages.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The landing page ID. */
		landingPageId: string;
	};
	'legacyLandingPages.list': {
		/** Search landing pages by domain */
		'query[domain]'?: string;
		/** Search landing pages by status */
		'query[status]'?: GetResponseStatusEnumInput;
		/** Search landing pages by subdomain */
		'query[subdomain]'?: string;
		/** Search landing pages by metaTitle field */
		'query[metaTitle]'?: string;
		/** Search landing pages by user provided domain */
		'query[userDomain]'?: string;
		/** Search landing pages by ID of the assigned campaign. Campaign ID must be encoded! You can get the campaign list with encoded IDs by calling the `/v3/campaigns` endpoint. You can search by multiple comma separated values eg. `o5lx,34er`. */
		'query[campaignId]'?: string;
		/** Show landing pages created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Show landing pages created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by domain */
		'sort[domain]'?: GetResponseSortOrderEnumInput;
		/** Sort by campaign */
		'sort[campaignId]'?: GetResponseSortOrderEnumInput;
		/** Sort by metaTitle */
		'sort[metaTitle]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'metaFields.create': {
		/** The shop ID */
		shopId: string;
		/** The meta field name */
		name: string;
		/** The meta field value */
		value: string;
		/** The value type enumerable */
		valueType: 'string' | 'integer';
		/** The meta field description */
		description?: string;
	};
	'metaFields.delete': {
		/** The shop ID */
		shopId: string;
		/** The metafield ID */
		metaFieldId: string;
	};
	'metaFields.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The metafield ID */
		metaFieldId: string;
	};
	'metaFields.list': {
		/** Search meta fields by name */
		'query[name]'?: string;
		/** Search meta fields by description */
		'query[description]'?: string;
		/** Search meta fields by value */
		'query[value]'?: string;
		/** Search meta fields created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search meta fields created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'metaFields.update': {
		/** The shop ID */
		shopId: string;
		/** The metafield ID */
		metaFieldId: string;
		/** The meta field name */
		name?: string;
		/** The meta field value */
		value?: string;
		/** The value type enumerable */
		valueType?: 'string' | 'integer';
		/** The meta field description */
		description?: string;
	};
	'newsletters.cancel': {
		/** The newsletter ID */
		newsletterId: string;
	};
	'newsletters.create': {
		content: GetResponseMessageContentInput;
		flags?: GetResponseMessageFlagsArrayInput;
		/** Enables open tracking for the message. When true, message opens are tracked; when false, they are not. Defaults to true when omitted. */
		trackOpens?: GetResponseStringBooleanEnumInput;
		/** The newsletter name */
		name?: string;
		/** The newsletter type */
		type?: 'broadcast' | 'draft';
		/** The message subject */
		subject: string;
		/** The 'From' email address used for the message */
		fromField: GetResponseFromFieldReferenceInput;
		/** The email that will be used as the reply-to address */
		replyTo?: GetResponseFromFieldReferenceInput;
		/** The newsletter must be assigned to a campaign */
		campaign: GetResponseCampaignReferenceInput;
		/** The newsletter attachments. The size of all attachments combined can't exceed 400KB */
		attachments?: Array<GetResponseNewsletterAttachmentInput>;
		/** How the message will be delivered to the subscriber. You can specify multiple parameters. Then the system uses AND logic. */
		sendSettings: GetResponseNewsletterSendSettingsDetailsInput;
	};
	'newsletters.delete': {
		/** The newsletter ID */
		newsletterId: string;
	};
	'newsletters.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The newsletter ID */
		newsletterId: string;
	};
	'newsletters.getStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The newsletter ID */
		newsletterId: string;
	};
	'newsletters.getThumbnail': {
		/** The size of the thumbnail */
		size?: 'default' | 'small';
		/** The newsletter ID */
		newsletterId: string;
	};
	'newsletters.list': {
		/** Search newsletters by subject */
		'query[subject]'?: string;
		/** Search newsletters by name */
		'query[name]'?: string;
		/** Search newsletters by status */
		'query[status]'?: 'enabled' | 'disabled';
		/** Search newsletters created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search newsletters created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search for newsletters sent from this date */
		'query[sendOn][from]'?: string;
		/** Search for newsletters sent to this date */
		'query[sendOn][to]'?: string;
		/** Search newsletters by type */
		'query[type]'?: 'draft' | 'broadcast' | 'splittest' | 'automation';
		/** Search newsletters by campaign ID */
		'query[campaignId]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by send on date */
		'sort[sendOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'newsletters.listStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** The list of newsletter resource IDs (string separated with '') */
		'query[newsletterId]'?: string;
		/** The list of campaign resource IDs (string separated with '') */
		'query[campaignId]'?: string;
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'newsletters.sendDraft': {
		/** The message identifier (equals to newsletterId) */
		messageId: string;
		/** How the message will be delivered to the subscriber */
		sendSettings: GetResponseNewsletterSendSettingsDetailsInput;
	};
	'orders.create': {
		/** The additional flags parameter with the value `skipAutomation` will skip the triggering `Make a purchase` element in an automated workflow */
		additionalFlags?: string;
		/** The shop ID */
		shopId: string;
		selectedVariants: Array<GetResponseNewSelectedProductVariantInput>;
		/** Create a contact by using `POST /v3/contacts`. Or, if the contact already exists, using `GET /v3/contacts` */
		contactId: string;
		/** The external URL for an order */
		orderUrl?: string;
		/** The external ID is the identifying string or number of the order given by another software */
		externalId?: string;
		/** The total price of an order */
		totalPrice: number;
		/** The total price tax of an order */
		totalPriceTax?: number;
		/** The order currency code (ISO 4217) */
		currency: string;
		/** The status value */
		status?: string;
		/** Create a cart by using `POST /v3/shops/{shopId}/carts` */
		cartId?: string;
		/** The order description */
		description?: string;
		/** The shipping price for an order */
		shippingPrice?: number;
		/** The shipping address for an order */
		shippingAddress?: GetResponseNewAddressInput;
		/** The billing status of an order */
		billingStatus?: string;
		/** The billing address for an order */
		billingAddress?: GetResponseNewAddressInput;
		/** The exact time an order was made */
		processedAt?: string;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
	};
	'orders.delete': {
		/** The shop ID */
		shopId: string;
		/** The order ID */
		orderId: string;
	};
	'orders.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The order ID */
		orderId: string;
	};
	'orders.list': {
		/** Search order by description */
		'query[description]'?: string;
		/** Search order by status */
		'query[status]'?: string;
		/** Search order by external ID */
		'query[externalId]'?: string;
		/** Show orders processed from this date */
		'query[processedAt][from]'?: string;
		/** Show orders processed to this date */
		'query[processedAt][to]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'orders.update': {
		/** The additional flags parameter with the value `skipAutomation` will skip the triggering `Make a purchase` element in an automated workflow */
		additionalFlags?: string;
		/** The shop ID */
		shopId: string;
		/** The order ID */
		orderId: string;
		/** Create a contact by using `POST /v3/contacts`. Or, if the contact already exists, using `GET /v3/contacts` */
		contactId?: string;
		/** The external URL for an order */
		orderUrl?: string;
		/** The external ID is the identifying string or number of the order given by another software */
		externalId?: string;
		/** The total price of an order */
		totalPrice?: number;
		/** The total price tax of an order */
		totalPriceTax?: number;
		/** The order currency code (ISO 4217) */
		currency?: string;
		/** The status value */
		status?: string;
		/** Create a cart by using `POST /v3/shops/{shopId}/carts` */
		cartId?: string;
		/** The order description */
		description?: string;
		/** The shipping price for an order */
		shippingPrice?: number;
		/** The shipping address for an order */
		shippingAddress?: GetResponseNewAddressInput;
		/** The billing status of an order */
		billingStatus?: string;
		/** The billing address for an order */
		billingAddress?: GetResponseNewAddressInput;
		/** The exact time an order was made */
		processedAt?: string;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
	};
	'popups.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The form or popup ID */
		popupId: string;
	};
	'popups.getPerformance': {
		/** Get statistics for a single form or popup from this date */
		'query[date][from]'?: string;
		/** Get statistics for a single form or popup to this date */
		'query[date][to]'?: string;
		/** Form or popup statistics by location */
		'query[location]'?: string;
		/** Form or popup statistics by device */
		'query[device]'?: 'desktop' | 'mobile';
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The form or popup ID */
		popupId: string;
	};
	'popups.list': {
		/** Search forms and popups by name */
		'query[name]'?: string;
		/** Search forms and popups by status */
		'query[status]'?: 'published' | 'unpublished';
		/** Show statistics from this date */
		'stats[from]'?: string;
		/** Show statistics to this date */
		'stats[to]'?: string;
		/** Sort forms and popups by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort forms and popups by status */
		'sort[status]'?: GetResponseSortOrderEnumInput;
		/** Sort forms and popups by creation date */
		'sort[createdAt]'?: GetResponseSortOrderEnumInput;
		/** Sort forms and popups by modification date */
		'sort[updatedAt]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of views */
		'sort[views]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of unique visitors */
		'sort[uniqueVisitors]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of leads */
		'sort[leads]'?: GetResponseSortOrderEnumInput;
		/** Sort by CTR (click-through rate) */
		'sort[ctr]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'predefinedFields.create': {
		name: string;
		value: string;
		campaign: GetResponseCampaignReferenceInput;
	};
	'predefinedFields.delete': {
		/** The predefined field identifier */
		predefinedFieldId: string;
	};
	'predefinedFields.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The predefined field identifier */
		predefinedFieldId: string;
	};
	'predefinedFields.list': {
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Search by name */
		'query[name]'?: string;
		/** Search by campaign ID */
		'query[campaignId]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'predefinedFields.update': {
		/** The predefined field identifier */
		predefinedFieldId: string;
		value: string;
	};
	'productVariants.create': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		/** The product name */
		name: string;
		/** The external URL to the product variant */
		url?: string;
		/** The stock-keeping unit of a variant. Must be unique within the product */
		sku: string;
		/** The price */
		price: number;
		/** The price including tax */
		priceTax: number;
		/** The price before the change */
		previousPrice?: number | null;
		/** The price before the change including tax */
		previousPriceTax?: number | null;
		/** The quantity of variant items */
		quantity?: number;
		/** The position of a variant */
		position?: number;
		/** The barcode of a variant */
		barcode?: string;
		/** The external ID is the identifying string or number of the variant given by another software */
		externalId?: string;
		/** The description of a variant */
		description?: string;
		images?: Array<GetResponseNewProductVariantImageInput>;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
		taxes?: Array<GetResponseNewTaxInput>;
	};
	'productVariants.delete': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		/** The variant ID */
		variantId: string;
	};
	'productVariants.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		/** The variant ID */
		variantId: string;
	};
	'productVariants.list': {
		/** Search variant by name */
		'query[name]'?: string;
		/** Search variant by SKU */
		'query[sku]'?: string;
		/** Search variant by description */
		'query[description]'?: string;
		/** Search variant by external ID */
		'query[externalId]'?: string;
		/** Show variants starting from this date */
		'query[createdAt][from]'?: string;
		/** Show variants starting to this date */
		'query[createdAt][to]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
	};
	'productVariants.update': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		/** The variant ID */
		variantId: string;
		/** The product name */
		name?: string;
		/** The external URL to the product variant */
		url?: string;
		/** The stock-keeping unit of a variant. Must be unique within the product */
		sku?: string;
		/** The price */
		price?: number;
		/** The price including tax */
		priceTax?: number;
		/** The price before the change */
		previousPrice?: number | null;
		/** The price before the change including tax */
		previousPriceTax?: number | null;
		/** The quantity of variant items */
		quantity?: number;
		/** The position of a variant */
		position?: number;
		/** The barcode of a variant */
		barcode?: string;
		/** The external ID is the identifying string or number of the variant given by another software */
		externalId?: string;
		/** The description of a variant */
		description?: string;
		images?: Array<GetResponseNewProductVariantImageInput>;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
		taxes?: Array<GetResponseNewTaxInput>;
	};
	'products.create': {
		/** The shop ID */
		shopId: string;
		/** The product name */
		name: string;
		/** The product type */
		type?: string;
		/** The external URL for the product */
		url?: string;
		/** The product vendor */
		vendor?: string;
		/** The external ID is the identifying string or number of the product given by another software */
		externalId?: string;
		categories?: Array<GetResponseNewProductCategoryInput>;
		variants: Array<GetResponseNewProductVariantInput>;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
	};
	'products.delete': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
	};
	'products.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
	};
	'products.list': {
		/** Search products by name */
		'query[name]'?: string;
		/** Search products by vendor */
		'query[vendor]'?: string;
		/** Search products by category name */
		'query[category]'?: string;
		/** Search products by category ID */
		'query[categoryId]'?: string;
		/** Search products by external ID */
		'query[externalId]'?: string;
		/** Search products by product variant name */
		'query[variantName]'?: string;
		/** Search products by meta field name (the list of names must be separated by a comma [,]) */
		'query[metaFieldNames]'?: string;
		/** Search products by meta field value (the list of values must be separated by a comma [,]) */
		'query[metaFieldValues]'?: string;
		/** Search products created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search products created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'products.update': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		/** The product name */
		name?: string;
		/** The product type */
		type?: string;
		/** The external URL for the product */
		url?: string;
		/** The product vendor */
		vendor?: string;
		/** The external ID is the identifying string or number of the product given by another software */
		externalId?: string;
		categories?: Array<GetResponseNewProductCategoryInput>;
		variants?: Array<GetResponseNewProductVariantInput>;
		metaFields?: Array<GetResponseNewMetaFieldInput>;
	};
	'products.upsertCategories': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		categories: Array<GetResponseUpsertSingleProductCategoryInput>;
	};
	'products.upsertMetaFields': {
		/** The shop ID */
		shopId: string;
		/** The product ID */
		productId: string;
		metaFields: Array<GetResponseUpsertSingleMetaFieldInput>;
	};
	'rssNewsletters.create': {
		flags?: GetResponseMessageFlagsArrayInput;
		/** The URL for the RSS Feed */
		rssFeedUrl: string;
		/** The RSS message subject */
		subject: string;
		/** How your newsletters will be seen inside the application */
		name?: string;
		/** The status of the RSS newsletter */
		status: GetResponseStatusEnumInput;
		editor?: GetResponseMessageEditorEnumInput;
		/** The 'From' email address used for the message */
		fromField: GetResponseFromFieldReferenceInput;
		/** The email that will be used as a reply-to address */
		replyTo?: GetResponseFromFieldReferenceInput;
		content: GetResponseMessageContentInput;
		/** How the message will be delivered to the subscriber */
		sendSettings: GetResponseRssNewsletterSendSettingsDetailsInput;
	};
	'rssNewsletters.delete': {
		/** The RSS newsletter ID */
		rssNewsletterId: string;
	};
	'rssNewsletters.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The RSS newsletter ID */
		rssNewsletterId: string;
	};
	'rssNewsletters.getStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The RSS newsletter ID */
		rssNewsletterId: string;
	};
	'rssNewsletters.list': {
		/** Search RSS newsletters by subject */
		'query[subject]'?: string;
		/** Search RSS newsletters by status */
		'query[status]'?: 'enabled' | 'disabled';
		/** Search RSS newsletters created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search RSS newsletters created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search RSS newsletters by campaign ID */
		'query[campaignId]'?: string;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'rssNewsletters.listStatistics': {
		/** Group results by time interval */
		'query[groupBy]'?: 'total' | 'hour' | 'day' | 'month';
		/** The list of RSS newsletter resource IDs (string separated with ',') */
		'query[rssNewsletterId]'?: string;
		/** The list of campaign resource IDs (string separated with ',') */
		'query[campaignId]'?: string;
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'rssNewsletters.update': {
		/** The RSS newsletter ID */
		rssNewsletterId: string;
		flags?: GetResponseMessageFlagsArrayInput;
		/** The URL for the RSS Feed */
		rssFeedUrl?: string;
		/** The RSS message subject */
		subject?: string;
		/** How your newsletters will be seen inside the application */
		name?: string;
		/** The status of the RSS newsletter */
		status?: GetResponseStatusEnumInput;
		editor?: GetResponseMessageEditorEnumInput;
		/** The 'From' email address used for the message */
		fromField?: GetResponseFromFieldReferenceInput;
		/** The email that will be used as a reply-to address */
		replyTo?: GetResponseFromFieldReferenceInput;
		content?: GetResponseMessageContentInput;
		/** How the message will be delivered to the subscriber */
		sendSettings?: GetResponseRssNewsletterSendSettingsDetailsInput;
	};
	'searchContacts.create': {
		/** Only one subscription status */
		subscribersType?: Array<'subscribed'>;
		/** Match 'any' (`or` value) or 'all' (`and` value) of the following conditions */
		sectionLogicOperator: 'or' | 'and';
		section: Array<GetResponseSearchContactSectionInput>;
		/** The unique name of search-contact */
		name: string;
	};
	'searchContacts.delete': {
		/** The saved search contact identifier */
		searchContactId: string;
	};
	'searchContacts.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The saved search contact identifier */
		searchContactId: string;
	};
	'searchContacts.list': {
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Search by name */
		'query[name]'?: string;
		/** Count data from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'searchContacts.listContacts': {
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by email */
		'sort[email]'?: GetResponseSortOrderEnumInput;
		/** Sort by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The saved search contact identifier */
		searchContactId: string;
	};
	'searchContacts.search': {
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by email */
		'sort[email]'?: GetResponseSortOrderEnumInput;
		/** Sort by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** Only one subscription status */
		subscribersType: Array<
			'subscribed' | 'undelivered' | 'removed' | 'unconfirmed'
		>;
		/** Match 'any' (`or` value) or 'all' (`and` value) of the following conditions */
		sectionLogicOperator: 'or' | 'and';
		section: Array<GetResponseSearchContactSectionInput>;
	};
	'searchContacts.update': {
		/** The saved search contact identifier */
		searchContactId: string;
		/** Only one subscription status */
		subscribersType?: Array<'subscribed'>;
		/** Match 'any' (`or` value) or 'all' (`and` value) of the following conditions */
		sectionLogicOperator: 'or' | 'and';
		section: Array<GetResponseSearchContactSectionInput>;
		/** The unique name of search-contact */
		name: string;
	};
	'searchContacts.upsertCustomFields': {
		/** The saved search contact identifier */
		searchContactId: string;
		customFieldValues: Array<GetResponseNewContactCustomFieldValueInput>;
	};
	'shops.create': {
		/** The shop name */
		name: string;
		/** The language locale (ISO 639-1) */
		locale: string;
		/** The currency code (ISO 4217) */
		currency: string;
	};
	'shops.delete': {
		/** The shop ID */
		shopId: string;
	};
	'shops.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
	};
	'shops.list': {
		/** Search shop by name */
		'query[name]'?: string;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'shops.update': {
		/** The shop ID */
		shopId: string;
		/** The shop name */
		name?: string;
		/** The language locale (ISO 639-1) */
		locale?: string;
		/** The currency code (ISO 4217) */
		currency?: string;
	};
	'sms.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The SMS message ID */
		smsId: string;
	};
	'sms.getStatistics': {
		/** Get statistics for a single SMS from this date */
		'query[createdOn][from]'?: string;
		/** Get statistics for a single SMS to this date */
		'query[createdOn][to]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The SMS message ID */
		smsId: string;
	};
	'sms.list': {
		/** Search SMS messages by type */
		'query[type]'?: 'sms' | 'draft';
		/** Search SMS messages by name */
		'query[name]'?: string;
		/** Search SMS messages by status */
		'query[sendingStatus]'?: 'scheduled' | 'sending' | 'sent';
		/** Search SMS messages by campaign (list) ID */
		'query[campaignId]'?: string;
		/** Search for SMS messages with links */
		'query[hasLinks]'?: boolean;
		/** Sort by sending status */
		'sort[sendingStatus]'?: GetResponseSortOrderEnumInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by sending date */
		'sort[sendOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by modification date */
		'sort[modifiedOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of delivered messages */
		'sort[delivered]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of sent messages */
		'sort[sent]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of link clicks */
		'sort[clicks]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'sms.listSenderNames': {
		/** Search sender names by status */
		'query[status]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'sms.send': {
		/** The SMS message name */
		name: string;
		/** The SMS message content */
		content: string;
		/** The recipient type. To send a text message to contacts in your list, select `contacts`. To message contacts who are not in any of your lists, select `importedNumbers` */
		recipientsType: 'contacts' | 'importedNumbers';
		/** With recipientsType `contacts`, `importedNumbers`. */
		sendSettings:
			| {
					/** ID of the sender name used to send SMS message. Sender name IDs come from sms.listSenderNames. If the field is not provided, the default sender name ID will be used. */
					senderNameId?: string;
					/** The filter that determines message recipients. To target entire contact lists, use `selectedCampaigns`. To choose specific individuals from your lists, use `selectedContacts`. You can choose one or the other, but not both at a time. */
					contacts: {
						/** ID of the custom field used to select recipients' phone numbers */
						phoneNumberCustomFieldId?: string;
						/** IDs of campaigns (contact lists) a text message is sent to. <b>Note:</b> `selectedCampaigns` and `selectedContacts` filters can't be combined. */
						selectedCampaigns?: Array<string>;
						/** IDs of campaigns (contact lists) excluded from receiving your text message */
						excludedCampaigns?: Array<string>;
						/** IDs of the contacts the text message will be sent to. <b>Note:</b> `selectedContacts` and `selectedCampaigns` filters can't be combined. */
						selectedContacts?: Array<string>;
					};
			  }
			| {
					/** ID of the sender name used to send SMS message. Sender name IDs come from sms.listSenderNames. If the field is not provided, the default sender name ID will be used. */
					senderNameId?: string;
					/** Phone numbers to send the message to */
					importedNumbers?: Array<{
						/** Recipient's phone number */
						phone: string;
						/** Recipient's country in ISO 3166-1 alpha-2 */
						countryCode: string;
					}>;
			  };
	};
	'smsAutomations.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The automated SMS message ID */
		smsId: string;
	};
	'smsAutomations.list': {
		/** Search automated SMS messages by name */
		'query[name]'?: string;
		/** Search automated SMS messages by campaign (list) ID */
		'query[campaignId]'?: string;
		/** Search for automated SMS messages containing links */
		'query[hasLinks]'?: boolean;
		/** Sort by the status of the SMS message */
		'sort[status]'?: GetResponseSortOrderEnumInput;
		/** Sort by the name of the automated SMS message */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by the date the SMS message was modified on */
		'sort[modifiedOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by the number of delivered SMS messages */
		'sort[delivered]'?: GetResponseSortOrderEnumInput;
		/** Sort by the number of sent SMS messages */
		'sort[sent]'?: GetResponseSortOrderEnumInput;
		/** Sort by the number of link clicks */
		'sort[clicks]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'splitTests.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The A/B test ID. */
		splittestId: string;
	};
	'splitTests.list': {
		/** Search A/B tests by name */
		'query[name]'?: string;
		/** Search A/B tests by type */
		'query[type]'?: string;
		/** Search A/B tests by status */
		'query[status]'?: 'active' | 'inactive';
		/** Search A/B tests created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search A/B tests created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'subscriptionConfirmations.listBodies': {
		/** ISO 639-1 Language Code Standard */
		languageCode: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'subscriptionConfirmations.listSubjects': {
		/** ISO 639-1 Language Code Standard */
		languageCode: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'suppressions.create': {
		/** The name of the suppression list */
		name: string;
		masks?: Array<string>;
	};
	'suppressions.delete': {
		/** The suppression ID */
		suppressionId: string;
	};
	'suppressions.get': {
		/** The suppression ID */
		suppressionId: string;
	};
	'suppressions.list': {
		/** Search suppressions by name */
		'query[name]'?: string;
		/** Search suppressions created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search suppressions created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort by the createdOn date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'suppressions.update': {
		/** The suppression ID */
		suppressionId: string;
		/** The name of the suppression list */
		name: string;
		masks: Array<string>;
	};
	'tags.create': {
		/** The tag name */
		name: string;
	};
	'tags.delete': {
		/** The tag ID */
		tagId: string;
	};
	'tags.get': {
		/** Unique identifier of the tag. You can retrieve this ID from the [list of tags](https://apireference.getresponse.com/#operation/getTagsList) field: `tagId` */
		tagId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'tags.list': {
		/** Search tags by name */
		'query[name]'?: string;
		/** Search tags created from this date */
		'query[createdAt][from]'?: GetResponseDateOrDateTimeInput;
		/** Search tags created to this date */
		'query[createdAt][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort tags by creation date */
		'sort[createdAt]'?: GetResponseSortOrderEnumInput;
		/** Sort by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'taxes.create': {
		/** The shop ID */
		shopId: string;
		/** The tax name */
		name: string;
		/** The rate value */
		rate: number;
	};
	'taxes.delete': {
		/** The shop ID */
		shopId: string;
		/** The tax ID */
		taxId: string;
	};
	'taxes.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The shop ID */
		shopId: string;
		/** The tax ID */
		taxId: string;
	};
	'taxes.list': {
		/** Search tax by name */
		'query[name]'?: string;
		/** Search tax created from this date */
		'query[createdOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search tax created to this date */
		'query[createdOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Sort by date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
		/** The shop ID */
		shopId: string;
	};
	'taxes.update': {
		/** The shop ID */
		shopId: string;
		/** The tax ID */
		taxId: string;
		/** The tax name */
		name?: string;
		/** The rate value */
		rate?: number;
	};
	'tracking.get': Record<string, never>;
	'tracking.listFacebookPixels': Record<string, never>;
	'transactionalEmailTemplates.create': {
		/** The template subject */
		subject: string;
		content?: GetResponseTransactionalEmailTemplateContentInput;
	};
	'transactionalEmailTemplates.delete': {
		/** Transactional emails template identifier */
		transactionalEmailTemplateId: string;
	};
	'transactionalEmailTemplates.get': {
		/** Transactional emails template identifier */
		transactionalEmailTemplateId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'transactionalEmailTemplates.list': {
		/** Search templates by subject */
		'query[subject]'?: string;
		/** Sort by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort by template subject */
		'sort[subject]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'transactionalEmailTemplates.update': {
		/** Transactional emails template identifier */
		transactionalEmailTemplateId: string;
		/** The template subject */
		subject?: string;
		content?: GetResponseTransactionalEmailTemplateContentInput;
	};
	'transactionalEmails.get': {
		/** The transactional email ID */
		transactionalEmailId: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'transactionalEmails.getStatistics': {
		/** Group results by time interval */
		'query[groupBy]': 'total' | 'day';
		/** Count data from this date */
		'query[timeFrame][from]'?: GetResponseDateOrDateTimeInput;
		/** Count data to this date */
		'query[timeFrame][to]'?: GetResponseDateOrDateTimeInput;
		/** Search tagged/untagged transactional emails */
		'query[tagged]'?: GetResponseStringBooleanEnumInput;
		/** Search transactional emails with a specific tag ID */
		'query[tagId]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
	};
	'transactionalEmails.list': {
		/** Search transactional emails sent from this date */
		'query[sentOn][from]'?: GetResponseDateOrDateTimeInput;
		/** Search transactional emails sent to this date */
		'query[sentOn][to]'?: GetResponseDateOrDateTimeInput;
		/** Search tagged/untagged transactional emails */
		'query[tagged]'?: GetResponseStringBooleanEnumInput;
		/** Search transactional emails with a specific tag ID */
		'query[tagId]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'transactionalEmails.send': {
		/** The 'From' address ID to be used as the message sender */
		fromField: GetResponseFromFieldReferenceInput;
		/** The 'From' address ID to be used as the Reply-to */
		replyTo?: GetResponseFromFieldReferenceInput;
		/** The tag ID used for statistical data collection */
		tag?: GetResponseNewTransactionalEmailTagInput;
		recipients: GetResponseTransactionalEmailRecipientsInput;
		/** The message content type */
		contentType: 'direct' | 'template';
		/** With contentType `direct`. */
		subject?: string;
		/** With contentType `direct`, `template`. */
		attachments?: Array<GetResponseTransactionalEmailAttachmentInput>;
		/** With contentType `direct`. The message content. At least one field is required. The maximum combined size of plain text and HTML is 16MB */
		content?: {
			plain?: string;
			html?: string;
		};
		/** With contentType `template`. The message template. At least templateId is required */
		template?: {
			/** Transactional emails template identifier */
			templateId: string;
			/** Transactional email lexpad */
			lexpad?: Record<string, GetResponseJsonValue>;
		};
	};
	'webinars.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The webinar ID */
		webinarId: string;
	};
	'webinars.list': {
		/** Search webinars by name */
		'query[name]'?: string;
		/** The list of campaign resource IDs (string separated with ',') */
		'query[campaignId]'?: string;
		/** Search webinars by status */
		'query[status]'?: 'upcoming' | 'finished' | 'published' | 'unpublished';
		/** Sort webinars by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort webinars by creation date */
		'sort[createdOn]'?: GetResponseSortOrderEnumInput;
		/** Sort webinars by update date */
		'sort[startsOn]'?: GetResponseSortOrderEnumInput;
		/** Search webinars by type */
		'query[type]'?: 'all' | 'live' | 'on_demand';
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'websites.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The website ID */
		websiteId: string;
	};
	'websites.getPerformance': {
		/** Show a single website statistics from this date */
		'query[date][from]'?: GetResponseDateOrDateTimeInput;
		/** Show a single website statistics to this date */
		'query[date][to]'?: GetResponseDateOrDateTimeInput;
		/** Website statistics by location */
		'query[location]'?: string;
		/** Website statistics by device */
		'query[device]'?: 'desktop' | 'mobile';
		/** Website statistics by a page UUID */
		'query[page]'?: string;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The website ID */
		websiteId: string;
	};
	'websites.list': {
		/** Search websites by name */
		'query[name]'?: string;
		/** Search websites by status */
		'query[status]'?: 'published' | 'unpublished';
		/** Show statistics for websites from this date */
		'stats[from]'?: string;
		/** Show statistics for websites to this date */
		'stats[to]'?: string;
		/** Sort websites by name */
		'sort[name]'?: GetResponseSortOrderEnumInput;
		/** Sort websites by creation date */
		'sort[createdAt]'?: GetResponseSortOrderEnumInput;
		/** Sort websites by modification date */
		'sort[updatedAt]'?: GetResponseSortOrderEnumInput;
		/** Sort websites by page views */
		'sort[pageViews]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of site visits */
		'sort[visits]'?: GetResponseSortOrderEnumInput;
		/** Sort by number of unique visitors */
		'sort[uniqueVisitors]'?: GetResponseSortOrderEnumInput;
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'workflows.get': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** The workflow ID */
		workflowId: string;
	};
	'workflows.list': {
		/** List of fields that should be returned. Id is always returned. Fields should be separated by comma */
		fields?: string;
		/** Requested number of results per page */
		perPage?: number;
		/** Page number */
		page?: number;
	};
	'workflows.update': {
		/** The workflow ID */
		workflowId: string;
		/** An 'incomplete' status means that the workflow is a 'draft' in the web panel */
		status: 'active' | 'inactive' | 'incomplete';
	};
};

export type GetResponseOperationOutputs = {
	'abTests.cancel': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'abTests.chooseWinner': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'abTests.create': GetResponseAbtestsSubjectDetails;
	'abTests.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'abTests.get': GetResponseAbtestsSubjectDetails;
	'abTests.list': Array<GetResponseAbtestsSubjectListItem>;
	'accounts.get': GetResponseAccount;
	'accounts.getBadge': GetResponseAccountBadgeDetails;
	'accounts.getBilling': GetResponseAccountBilling;
	'accounts.getBlocklist': GetResponseBlocklist;
	'accounts.getSendingLimits': Array<GetResponseSendingLimitsListItem>;
	'accounts.listIndustries': Array<GetResponseIndustryTag>;
	'accounts.listLoginHistory': Array<GetResponseAccountsLoginHistoryListElement>;
	'accounts.listTimezones': Array<GetResponseTimezone>;
	'accounts.update': GetResponseAccount;
	'accounts.updateBadge': GetResponseAccountBadgeDetails;
	'accounts.updateBlocklist': GetResponseBlocklist;
	'addresses.create': GetResponseAddress;
	'addresses.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'addresses.get': GetResponseAddress;
	'addresses.list': Array<GetResponseAddress>;
	'addresses.update': GetResponseAddress;
	'autoresponders.create': GetResponseAutoresponderDetails;
	'autoresponders.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'autoresponders.get': GetResponseAutoresponderDetails;
	'autoresponders.getStatistics': Array<GetResponseMessageStatisticsListElement>;
	'autoresponders.getThumbnail': FileOutput;
	'autoresponders.list': GetResponseAutoresponderList;
	'autoresponders.listStatistics': Array<GetResponseMessageStatisticsListElement>;
	'autoresponders.update': GetResponseAutoresponderDetails;
	'callbacks.disable': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'callbacks.get': GetResponseCallback;
	'callbacks.update': GetResponseCallback;
	'campaigns.create': GetResponseCampaign;
	'campaigns.get': GetResponseCampaign;
	'campaigns.getBalanceStatistics': GetResponseBalanceByDatesStatisticsList;
	'campaigns.getBlocklist': GetResponseBlocklist;
	'campaigns.getListSizeStatistics': GetResponseCampaignListSizesStatisticsList;
	'campaigns.getLocationStatistics': GetResponseCampaignLocationsList;
	'campaigns.getOriginStatistics': GetResponseCampaignOriginsList;
	'campaigns.getRemovalStatistics': GetResponseRemovalsByDatesStatisticsList;
	'campaigns.getSubscriptionStatistics': GetResponseSubscriptionsByDatesStatisticsList;
	'campaigns.getSummaryStatistics': GetResponseCampaignSummaryList;
	'campaigns.list': Array<GetResponseCampaignListElement>;
	'campaigns.listContacts': Array<GetResponseContactListElement>;
	'campaigns.update': GetResponseCampaign;
	'campaigns.updateBlocklist': GetResponseBlocklist;
	'carts.create': GetResponseCart;
	'carts.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'carts.get': GetResponseCart;
	'carts.list': Array<GetResponseCart>;
	'carts.update': GetResponseCart;
	'categories.create': GetResponseCategory;
	'categories.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'categories.get': GetResponseCategory;
	'categories.list': Array<GetResponseCategory>;
	'categories.update': GetResponseCategory;
	'clickTracks.get': GetResponseClickTrackResource;
	'clickTracks.list': Array<GetResponseClickTrackResource>;
	'contacts.create': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.createMany': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': GetResponseContactDetails;
	'contacts.list': Array<GetResponseContactListElement>;
	'contacts.listActivities': Array<GetResponseContactActivity>;
	'contacts.listConsents': Array<GetResponseContactConsent>;
	'contacts.update': GetResponseContactDetails;
	'contacts.upsertCustomFields': GetResponseContactCustomFieldList;
	'contacts.upsertTags': Array<{
		tagId?: string | null;
		name?: string | null;
		href?: string | null;
		color?: string | null;
		createdAt?: string | null;
	}>;
	'customEvents.create': GetResponseCustomEventDetails;
	'customEvents.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'customEvents.get': GetResponseCustomEventDetails;
	'customEvents.list': Array<GetResponseCustomEventDetails>;
	'customEvents.trigger': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'customEvents.update': GetResponseCustomEventDetails;
	'customFields.create': GetResponseCustomFieldResponse;
	'customFields.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': GetResponseCustomFieldResponse;
	'customFields.list': Array<GetResponseCustomField>;
	'customFields.update': GetResponseCustomFieldResponse;
	'customReports.create': GetResponseCustomReportDetails;
	'customReports.downloadFile': FileOutput;
	'customReports.get': GetResponseCustomReportDetails;
	'customReports.list': Array<GetResponseCustomReport>;
	'ecommerce.getPerformanceStatistics': GetResponseGeneralPerformanceStats;
	'ecommerce.getRevenueStatistics': GetResponseRevenueStatistics;
	'files.create': GetResponseFile;
	'files.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': GetResponseFile;
	'files.getQuota': GetResponseQuota;
	'files.list': Array<GetResponseFile>;
	'folders.create': Array<GetResponseFolder>;
	'folders.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'folders.list': Array<GetResponseFolder>;
	'forms.get': GetResponseFormDetails;
	'forms.list': Array<GetResponseForm>;
	'forms.listVariants': Array<GetResponseFormVariantDetails>;
	'fromFields.create': GetResponseFromField;
	'fromFields.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'fromFields.get': GetResponseFromField;
	'fromFields.list': Array<GetResponseFromField>;
	'fromFields.setDefault': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'gdprFields.get': GetResponseGDPRFieldDetails;
	'gdprFields.list': Array<GetResponseGDPRField>;
	'images.list': Array<GetResponseImageDetails>;
	'images.upload': GetResponseImageDetails;
	'imports.create': GetResponseImport;
	'imports.get': GetResponseImport;
	'imports.list': Array<GetResponseImport>;
	'landingPages.get': GetResponseLpsDetails;
	'landingPages.getPerformance': GetResponseLpsStats;
	'landingPages.list': Array<GetResponseLps>;
	'legacyForms.get': GetResponseLegacyForm;
	'legacyForms.list': Array<GetResponseLegacyForm>;
	'legacyLandingPages.get': Array<GetResponseLandingPage>;
	'legacyLandingPages.list': Array<GetResponseBaseLandingPage>;
	'metaFields.create': GetResponseMetaField;
	'metaFields.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'metaFields.get': GetResponseMetaField;
	'metaFields.list': Array<GetResponseMetaField>;
	'metaFields.update': GetResponseMetaField;
	'newsletters.cancel': GetResponseNewsletterDetails;
	'newsletters.create': GetResponseNewsletterDetails;
	'newsletters.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'newsletters.get': GetResponseNewsletterDetails;
	'newsletters.getStatistics': Array<GetResponseMessageStatisticsListElement>;
	'newsletters.getThumbnail': FileOutput;
	'newsletters.list': Array<GetResponseNewsletterListElement>;
	'newsletters.listStatistics': Array<GetResponseMessageStatisticsListElement>;
	'newsletters.sendDraft': GetResponseNewsletterDetails;
	'orders.create': GetResponseOrderResponse;
	'orders.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'orders.get': GetResponseOrderResponse;
	'orders.list': Array<GetResponseOrder>;
	'orders.update': GetResponseOrderResponse;
	'popups.get': GetResponsePopupDetails;
	'popups.getPerformance': GetResponsePopupGeneralPerformanceStats;
	'popups.list': Array<GetResponsePopupListItem>;
	'predefinedFields.create': GetResponsePredefinedField;
	'predefinedFields.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'predefinedFields.get': GetResponsePredefinedField;
	'predefinedFields.list': Array<GetResponsePredefinedField>;
	'predefinedFields.update': GetResponsePredefinedField;
	'productVariants.create': GetResponseProductVariant;
	'productVariants.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'productVariants.get': GetResponseProductVariant;
	'productVariants.list': Array<GetResponseProductVariant>;
	'productVariants.update': GetResponseProductVariant;
	'products.create': GetResponseProduct;
	'products.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': GetResponseProduct;
	'products.list': Array<GetResponseProduct>;
	'products.update': GetResponseProduct;
	'products.upsertCategories': Array<GetResponseBaseCategory>;
	'products.upsertMetaFields': Array<GetResponseMetaField>;
	'rssNewsletters.create': GetResponseRssNewsletterDetails;
	'rssNewsletters.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'rssNewsletters.get': GetResponseRssNewsletterDetails;
	'rssNewsletters.getStatistics': Array<GetResponseMessageStatisticsListElement>;
	'rssNewsletters.list': Array<GetResponseRssNewsletterListItem>;
	'rssNewsletters.listStatistics': Array<GetResponseMessageStatisticsListElement>;
	'rssNewsletters.update': GetResponseRssNewsletterDetails;
	'searchContacts.create': GetResponseSearchContactsDetails;
	'searchContacts.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'searchContacts.get': GetResponseSearchContactsDetails;
	'searchContacts.list': Array<GetResponseBaseSearchContactsDetails>;
	'searchContacts.listContacts': Array<GetResponseSearchedContactDetails>;
	'searchContacts.search': Array<GetResponseSearchedContactDetails>;
	'searchContacts.update': GetResponseSearchContactsDetails;
	'searchContacts.upsertCustomFields': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'shops.create': GetResponseShopDetails;
	'shops.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'shops.get': GetResponseShopDetails;
	'shops.list': Array<
		{
			/** The shop ID */
			shopId?: string | null;
			/** Direct hyperlink to a resource */
			href?: string | null;
			/** The shop name */
			name?: string | null;
			/** The language locale (ISO 639-1) */
			locale?: string | null;
			/** The currency code (ISO 4217) */
			currency?: string | null;
		} & GetResponseCreateAndUpdate
	>;
	'shops.update': GetResponseShopDetails;
	'sms.get': GetResponseSmsDetails;
	'sms.getStatistics': GetResponseSmsStats;
	'sms.list': GetResponseSmsListItem;
	'sms.listSenderNames': Array<GetResponseSmsSenderName>;
	'sms.send': GetResponseSmsDetails;
	'smsAutomations.get': GetResponseSmsAutomationDetails;
	'smsAutomations.list': GetResponseSmsAutomationListItem;
	'splitTests.get': GetResponseSplittest;
	'splitTests.list': Array<GetResponseSplittest>;
	'subscriptionConfirmations.listBodies': Array<GetResponseSubscriptionConfirmationBody>;
	'subscriptionConfirmations.listSubjects': Array<GetResponseSubscriptionConfirmationSubject>;
	'suppressions.create': GetResponseSuppressionDetails;
	'suppressions.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'suppressions.get': GetResponseSuppressionDetails;
	'suppressions.list': Array<GetResponseSuppression>;
	'suppressions.update': GetResponseSuppressionDetails;
	'tags.create': GetResponseTagDetails;
	'tags.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': GetResponseTagDetails;
	'tags.list': Array<GetResponseTag>;
	'taxes.create': GetResponseTax;
	'taxes.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'taxes.get': GetResponseTax;
	'taxes.list': Array<GetResponseTax>;
	'taxes.update': GetResponseTax;
	'tracking.get': Array<GetResponseTracking>;
	'tracking.listFacebookPixels': Array<GetResponseFacebookPixel>;
	'transactionalEmailTemplates.create': GetResponseTransactionalEmailsTemplateDetails;
	'transactionalEmailTemplates.delete': {
		/** GetResponse accepted the call; it answered with no body. */
		success: true;
	};
	'transactionalEmailTemplates.get': GetResponseTransactionalEmailsTemplateDetails;
	'transactionalEmailTemplates.list': Array<GetResponseTransactionalEmailsTemplateListElement>;
	'transactionalEmailTemplates.update': GetResponseTransactionalEmailsTemplateDetails;
	'transactionalEmails.get': GetResponseTransactionalEmailDetails;
	'transactionalEmails.getStatistics': Array<GetResponseTransactionalEmailStatistics>;
	'transactionalEmails.list': Array<GetResponseTransactionalEmailListElement>;
	'transactionalEmails.send': GetResponseTransactionalEmail;
	'webinars.get': GetResponseWebinar;
	'webinars.list': Array<GetResponseWebinar>;
	'websites.get': GetResponseWebsiteDetails;
	'websites.getPerformance': GetResponseWebsiteStats;
	'websites.list': Array<GetResponseWebsite>;
	'workflows.get': GetResponseWorkflow;
	'workflows.list': Array<GetResponseWorkflow>;
	'workflows.update': GetResponseWorkflow;
};
