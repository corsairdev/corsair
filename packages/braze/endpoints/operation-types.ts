// Generated from Braze's API reference and linked OpenAPI schemas (https://www.braze.com/docs/api/using_openapi_specs,
// fetched 2026-12-08); braze-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type BrazeJsonValue =
	| null
	| boolean
	| number
	| string
	| BrazeJsonValue[]
	| { [key: string]: BrazeJsonValue | undefined };

export const BRAZE_OPERATION_IDS = [
	'appGroup.createSdkAuthKey',
	'appGroup.deleteSdkAuthKey',
	'appGroup.listSdkAuthKeys',
	'appGroup.setPrimarySdkAuthKey',
	'apps.updatePushCredential',
	'campaigns.deleteTriggerSchedule',
	'campaigns.duplicate',
	'campaigns.get',
	'campaigns.getTranslationsSource',
	'campaigns.list',
	'campaigns.listDataSeries',
	'campaigns.listTranslations',
	'campaigns.replaceTranslations',
	'campaigns.schedule',
	'campaigns.sendTrigger',
	'campaigns.updateTriggerSchedule',
	'canvases.deleteTriggerSchedule',
	'canvases.duplicate',
	'canvases.get',
	'canvases.getDataSummary',
	'canvases.getTranslationsSource',
	'canvases.list',
	'canvases.listDataSeries',
	'canvases.listTranslations',
	'canvases.replaceTranslations',
	'canvases.schedule',
	'canvases.sendTrigger',
	'canvases.updateTriggerSchedule',
	'catalogItems.create',
	'catalogItems.createMany',
	'catalogItems.delete',
	'catalogItems.deleteMany',
	'catalogItems.get',
	'catalogItems.list',
	'catalogItems.replace',
	'catalogItems.replaceMany',
	'catalogItems.update',
	'catalogItems.updateMany',
	'catalogs.create',
	'catalogs.createFields',
	'catalogs.createSelections',
	'catalogs.delete',
	'catalogs.deleteField',
	'catalogs.deleteSelection',
	'catalogs.list',
	'cdi.listJobSyncStatuses',
	'cdi.listIntegrations',
	'cdi.sync',
	'contentBlocks.create',
	'contentBlocks.get',
	'contentBlocks.getTranslationsSource',
	'contentBlocks.list',
	'contentBlocks.listTranslations',
	'contentBlocks.replaceTranslations',
	'contentBlocks.update',
	'customAttributes.list',
	'dataObjects.create',
	'dataObjects.createObjectRelationships',
	'dataObjects.delete',
	'dataObjects.deleteMany',
	'dataObjects.deleteObjectRelationships',
	'dataObjects.deleteObjectRelationshipsByType',
	'dataObjects.deleteUserRelationshipsByType',
	'dataObjects.get',
	'dataObjects.getType',
	'dataObjects.linkUsers',
	'dataObjects.list',
	'dataObjects.listObjectRelationshipTypes',
	'dataObjects.listObjectRelationships',
	'dataObjects.listTypes',
	'dataObjects.listUserRelationshipTypes',
	'dataObjects.listUserRelationships',
	'dataObjects.replace',
	'dataObjects.replaceMany',
	'dataObjects.replaceObjectRelationships',
	'dataObjects.replaceObjectRelationshipsByType',
	'dataObjects.replaceUserRelationshipsByType',
	'dataObjects.replaceUsers',
	'dataObjects.unlinkUsers',
	'dataObjects.update',
	'dataObjects.updateObjectRelationships',
	'dataObjects.updateUsers',
	'email.block',
	'email.listHardBounces',
	'email.listUnsubscribes',
	'email.removeBounce',
	'email.removeSpamReport',
	'email.updateStatus',
	'events.listDetails',
	'events.list',
	'events.listDataSeries',
	'kpi.listDauDataSeries',
	'kpi.listMauDataSeries',
	'kpi.listNewUsersDataSeries',
	'kpi.listUninstallsDataSeries',
	'messages.deleteSchedule',
	'messages.listScheduledBroadcasts',
	'messages.schedule',
	'messages.send',
	'messages.updateSchedule',
	'preferenceCenter.create',
	'preferenceCenter.get',
	'preferenceCenter.getUserUrl',
	'preferenceCenter.list',
	'preferenceCenter.replace',
	'purchases.listProducts',
	'purchases.listQuantitySeries',
	'purchases.listRevenueSeries',
	'segments.get',
	'segments.list',
	'segments.listDataSeries',
	'sends.createId',
	'sends.listDataSeries',
	'sessions.listDataSeries',
	'sms.listInvalidPhoneNumbers',
	'sms.removeInvalidPhoneNumbers',
	'subscription.getStatus',
	'subscription.getUserStatus',
	'subscription.updateStatus',
	'subscription.updateStatusByIdentifier',
	'templates.createEmail',
	'templates.getEmail',
	'templates.getEmailTranslation',
	'templates.getEmailTranslationsSource',
	'templates.getWebhookTranslationSource',
	'templates.listEmail',
	'templates.listEmailTranslations',
	'templates.listWebhookTranslations',
	'templates.replaceEmailTranslations',
	'templates.replaceWebhookTranslations',
	'templates.updateEmail',
	'transactional.send',
	'users.cancelSegmentExport',
	'users.createAliases',
	'users.deleteMany',
	'users.exportGlobalControlGroup',
	'users.exportIds',
	'users.exportSegment',
	'users.identify',
	'users.merge',
	'users.removeExternalIds',
	'users.renameExternalIds',
	'users.track',
	'users.trackMany',
	'users.trackSync',
	'users.updateAliases',
] as const;

export type BrazeOperationId = (typeof BRAZE_OPERATION_IDS)[number];

export type BrazeBraze0AppleCredentialsInput = {
	/** The Base64-encoded `.p8` authentication key. Only `.p8` authentication keys are supported; `.p12` and `.pem` certificates aren't supported by this endpoint. */
	certificate: string;
	/** The key ID for the `.p8` authentication key. */
	jwt_key_id: string;
	/** Your Apple Developer team ID. */
	jwt_team_id: string;
	/** Your app's bundle ID. */
	jwt_bundle_id: string;
	/** The APNs environment. Available values are `prod` and `dev`. */
	apns_gateway: 'prod' | 'dev';
};

export type BrazeBraze0FirebaseCredentialsInput = {
	/** The Base64-encoded Firebase service account JSON. */
	credential: string;
};

export type BrazeBraze0HuaweiCredentialsInput = {
	/** Your Huawei app ID. */
	app_id: string;
	/** Your Huawei app secret. */
	app_secret: string;
};

export type BrazeBraze0KindleCredentialsInput = {
	/** Your Amazon Device Messaging client ID. */
	client_id: string;
	/** Your Amazon Device Messaging client secret. */
	client_secret: string;
};

/** The item objects should contain fields that exist in the catalog except for the `id` field. **Note:** - The `Location` field uses the `geo` data type, which expects an array formatted as `[longitude, latitude]`. - The `$add` and `$remove` operators are only applicable to array type fields, and… */
export type BrazeBraze10CatalogItemInput = Record<string, BrazeJsonValue>;

export type BrazeBraze115SubscriptionGroupUpdateInput = {
	/** The `id` of your subscription group. See [`subscription_group_id`]({{site.baseurl}}/api/identifier_types/?tab=subscription%20group%20ids). */
	subscription_group_id: string;
	/** Available values are `unsubscribed` (not in subscription group) or `subscribed` (in subscription group). */
	subscription_state: 'subscribed' | 'unsubscribed';
	/** The `external_id` of the user or users, may include up to 50 `id`s. */
	external_ids?: Array<string>;
	/** The email address of the user, can be passed as an array of strings. Must include at least one email address (with a maximum of 50). If multiple users (`external_id`) in the same workspace share the same email address, all users that share the email address are updated with the subscription… */
	emails?: Array<string>;
	/** You can pass user phone numbers as an array of strings. Must include at least one phone number (up to 50). Phone numbers must be in E.164 format (for example, `+12223334444`). If multiple users (`external_id`) in the same workspace share the same phone number, then all users that share the phone… */
	phones?: Array<string>;
	/** Defaults to `false` if omitted. For SMS subscription groups, set to `true` to enter the user into the [SMS double opt-in]({{site.baseurl}}/user_guide/channels/sms_mms_and_rcs/message_features_and_optimization/keyword_processing/double_opt_in/) workflow when their subscription status is set to… */
	use_double_opt_in_logic?: boolean;
};

/** The item objects should contain all of the fields in the catalog except for the `id` field. The `Location` field uses the `geo` data type, which expects an array formatted as `[longitude, latitude]`. */
export type BrazeBraze11CatalogItemInput = Record<string, BrazeJsonValue>;

/** The item objects should contain fields that exist in the catalog except for the `id` field. The `Location` field uses the `geo` data type, which expects an array formatted as `[longitude, latitude]`. */
export type BrazeBraze12CatalogItemInput = Record<string, BrazeJsonValue>;

export type BrazeBraze136NewUserAliasInput = {
	/** Include to add the alias to the existing user with this `external_id`. Omit to create an alias-only user. */
	external_id?: string;
	alias_name: string;
	alias_label: string;
};

/** Update existing aliases by replacing `old_alias_name` with `new_alias_name` under the same `alias_label`. */
export type BrazeBraze137AliasUpdateInput = {
	alias_label: string;
	old_alias_name: string;
	new_alias_name: string;
};

export type BrazeBraze138EmailIdentifierInput = {
	email: string;
	prioritization: BrazeBraze138PrioritizationInput;
};

export type BrazeBraze138PhoneIdentifierInput = {
	/** Phone number in E.164 format. */
	phone: string;
	prioritization: BrazeBraze138PrioritizationInput;
};

/** If an email address or phone number is specified as an identifier, an additional `prioritization` value is required in the identifier. `prioritization` must be an ordered array and should specify which user to delete if there are multiple users. This means deleting users does not occur if more… */
export type BrazeBraze138PrioritizationInput = Array<
	'identified' | 'unidentified' | 'most_recently_updated'
>;

export type BrazeBraze138UserAliasIdentifierInput = {
	/** The alias name. */
	alias_name: string;
	/** The alias label. */
	alias_label: string;
};

/** Valid values for `fields_to_export`: - `apps`: App usage metadata (`name`, `platform`, `version`, `sessions`, `first_used`, `last_used`) - `attributed_campaign`: Campaign identifier from attribution integrations - `attributed_source`: Source/platform identifier from attribution integrations -… */
export type BrazeBraze139ExportFieldNameInput =
	| 'apps'
	| 'attributed_campaign'
	| 'attributed_source'
	| 'attributed_adgroup'
	| 'attributed_ad'
	| 'braze_id'
	| 'campaigns_received'
	| 'canvases_received'
	| 'cards_clicked'
	| 'country'
	| 'created_at'
	| 'custom_attributes'
	| 'custom_events'
	| 'devices'
	| 'dob'
	| 'email'
	| 'email_subscribe'
	| 'external_id'
	| 'first_name'
	| 'gender'
	| 'home_city'
	| 'language'
	| 'last_coordinates'
	| 'last_name'
	| 'phone'
	| 'purchases'
	| 'push_subscribe'
	| 'push_tokens'
	| 'random_bucket'
	| 'time_zone'
	| 'total_revenue'
	| 'uninstalled_at'
	| 'user_aliases';

export type BrazeBraze139UserAliasInput = {
	/** The alias value. */
	alias_name: string;
	/** The alias label. */
	alias_label: string;
};

/** The `current_external_id` and `new_external_id` cannot be the same. */
export type BrazeBraze141ExternalIdRenameInput = {
	/** The `current_external_id` must be the user's primary ID, and cannot be a deprecated ID. If the value passed as `current_external_id` is itself a deprecated ID on the profile, the call will fail. Before retrying a failed rename, use the [`/users/export/ids`… */
	current_external_id: string;
	/** The `new_external_id` is case-sensitive and can be up to 987 bytes. It must not already be in use as either a primary ID or a deprecated ID. Attempting to rename to an ID that is already stored as a deprecated ID returns a "new_external_id is already in use" error. */
	new_external_id: string;
};

export type BrazeBraze142IdentifyAliasInput = {
	external_id: string;
	user_alias: BrazeBraze142UserAliasInput;
};

export type BrazeBraze142IdentifyEmailInput = {
	external_id: string;
	email: string;
	prioritization: BrazeBraze142PrioritizationInput;
};

export type BrazeBraze142IdentifyPhoneInput = {
	external_id: string;
	phone: string;
	prioritization: BrazeBraze142PrioritizationInput;
};

/** If an email address or phone number is specified as an identifier, you must also include `prioritization` in the identifier. The `prioritization` must be an array specifying which user to merge if there are multiple users found. `prioritization` is an ordered array, meaning if more than one user… */
export type BrazeBraze142PrioritizationInput = Array<
	| 'identified'
	| 'unidentified'
	| 'most_recently_updated'
	| 'least_recently_updated'
>;

export type BrazeBraze142UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze143EmailIdentifierInput = {
	email: string;
	prioritization: BrazeBraze143PrioritizationInput;
};

export type BrazeBraze143ExternalIdIdentifierInput = {
	/** External user ID. */
	external_id: string;
};

/** A single identifier referencing a user by exactly one of `external_id`, `user_alias`, `email`, or `phone`. When `email` or `phone` is used, `prioritization` is also required. */
export type BrazeBraze143MergeIdentifierInput =
	| BrazeBraze143ExternalIdIdentifierInput
	| BrazeBraze143UserAliasIdentifierInput
	| BrazeBraze143EmailIdentifierInput
	| BrazeBraze143PhoneIdentifierInput;

/** Each entry in `merge_updates` must contain exactly two keys — `identifier_to_merge` and `identifier_to_keep` — each referencing a user by `external_id`, `user_alias`, `email`, or `phone`. When `email` or `phone` is used, a `prioritization` array is required to disambiguate matching users. */
export type BrazeBraze143MergeUpdateInput = {
	/** The source user — its data is merged into `identifier_to_keep` and the source profile is removed. */
	identifier_to_merge: BrazeBraze143MergeIdentifierInput;
	/** The destination user — retained after the merge. */
	identifier_to_keep: BrazeBraze143MergeIdentifierInput;
};

export type BrazeBraze143MergeUserAliasInput = {
	/** The alias name. */
	alias_name: string;
	/** The alias label. */
	alias_label: string;
};

export type BrazeBraze143PhoneIdentifierInput = {
	/** Phone number in E.164 format. **Important:** If both profiles have invalid phone numbers, Braze does not merge them. Invalid numbers are not stored in E.164 format, and the merge job does not combine those profiles. The endpoint still returns `202 Accepted` with a success message, so the HTTP… */
	phone: string;
	prioritization: BrazeBraze143PrioritizationInput;
};

/** Ordered priority for resolving multiple matching users when an `email` or `phone` identifier is supplied. Constraints enforced by the API: - `identified` and `unidentified` are mutually exclusive. - `most_recently_updated` and `least_recently_updated` are mutually exclusive. - Values must be… */
export type BrazeBraze143PrioritizationInput = Array<
	| 'identified'
	| 'unidentified'
	| 'most_recently_updated'
	| 'least_recently_updated'
>;

export type BrazeBraze143UserAliasIdentifierInput = {
	user_alias: BrazeBraze143MergeUserAliasInput;
};

export type BrazeBraze144CurrentLocationInput = {
	longitude: number;
	latitude: number;
};

/** For the full specification, see [events object]({{site.baseurl}}/api/objects_filters/event_object). */
export type BrazeBraze144EventInput = {
	external_id?: string;
	user_alias?: BrazeBraze144TrackUserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	app_id?: string;
	/** Custom event name. */
	name: string;
	/** Event timestamp in ISO 8601 format or one of Braze's accepted datetime formats. */
	time: string;
	/** Custom event properties. Property names must be non-empty strings up to 255 characters and cannot start with `$`. The reserved names `time` and `event_name` cannot be used. */
	properties?: Record<string, BrazeJsonValue>;
	_update_existing_only?: boolean;
};

export type BrazeBraze144FacebookProfileInput = {
	id?: string;
	likes?: Array<string>;
	num_friends?: number;
};

/** For the full specification, see [purchases object]({{site.baseurl}}/api/objects_filters/purchase_object). */
export type BrazeBraze144PurchaseInput = {
	external_id?: string;
	user_alias?: BrazeBraze144TrackUserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	app_id?: string;
	/** Identifier for the purchase (up to 255 characters). */
	product_id: string;
	/** ISO 4217 alphabetic currency code. */
	currency: string;
	/** Value in the base currency unit. */
	price: number;
	/** Number of items purchased. Defaults to 1. Braze treats a quantity of N as N separate purchases of quantity 1. */
	quantity?: number;
	/** ISO 8601 timestamp of the purchase. */
	time: string;
	/** Purchase event properties. */
	properties?: Record<string, BrazeJsonValue>;
	_update_existing_only?: boolean;
};

/** Braze assumes imported push tokens are valid foreground push tokens for your app and environment. When you import iOS tokens, Braze doesn't store an Apple Push Notification service (APNs) gateway (`development` or `production`) for them. Braze sends to these tokens through your app's configured… */
export type BrazeBraze144PushTokenInput = {
	/** The Braze app identifier the token belongs to. */
	app_id: string;
	/** The push token value. */
	token: string;
	/** Device identifier the token is associated with. If omitted, Braze generates one. */
	device_id?: string;
};

export type BrazeBraze144SubscriptionGroupInput = {
	/** The subscription group UUID. */
	subscription_group_id: string;
	subscription_state: 'subscribed' | 'unsubscribed';
	/** For SMS subscription groups, set to `true` (only when `subscription_state` is `subscribed`) to enter the user into the SMS double opt-in workflow. Ignored for other states. */
	use_double_opt_in_logic?: boolean;
};

export type BrazeBraze144TrackUserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze144TwitterProfileInput = {
	id?: number;
	screen_name?: string;
	followers_count?: number;
	friends_count?: number;
	statuses_count?: number;
};

/** A user-attribute object. One identifier (`external_id`, `user_alias`, `braze_id`, `email`, or `phone`) is required unless this is an anonymous push token import. `additionalProperties` is `true` because customers may set arbitrary custom attributes alongside the reserved Braze profile fields… */
export type BrazeBraze144UserAttributesInput = {
	/** External user ID. The `external_id` is case-sensitive and can be up to 987 bytes. */
	external_id?: string;
	user_alias?: BrazeBraze144TrackUserAliasInput;
	braze_id?: string;
	email?: string;
	/** Phone number, recommended in E.164 format. */
	phone?: string;
	/** When `true`, only existing profiles are updated. Defaults to `true` for `user_alias`. Set to `false` to allow creation of alias-only profiles. */
	_update_existing_only?: boolean;
	/** When `true`, import push tokens for an anonymous user. The object must contain `push_tokens` and must not include `external_id` or `braze_id`. */
	push_token_import?: boolean;
	first_name?: string;
	last_name?: string;
	/** Date of birth in `YYYY-MM-DD` format. */
	dob?: string;
	/** M (male), F (female), O (other), N (not applicable), P (prefer not to say). */
	gender?: 'M' | 'F' | 'O' | 'N' | 'P' | null;
	/** Country code (ISO-3166-1 alpha-2). */
	country?: string;
	home_city?: string;
	/** Language code (ISO-639-1). */
	language?: string;
	/** IANA time zone name. */
	time_zone?: string;
	current_location?: BrazeBraze144CurrentLocationInput;
	date_of_first_session?: string;
	date_of_last_session?: string;
	marked_email_as_spam_at?: string;
	push_subscribe?: 'opted_in' | 'subscribed' | 'unsubscribed';
	email_subscribe?: 'opted_in' | 'subscribed' | 'unsubscribed';
	/** SparkPost and SendGrid only. Set to `true` to disable open tracking. */
	email_open_tracking_disabled?: boolean;
	/** SparkPost and SendGrid only. Set to `true` to disable click tracking. */
	email_click_tracking_disabled?: boolean;
	push_tokens?: Array<BrazeBraze144PushTokenInput>;
	subscription_groups?: Array<BrazeBraze144SubscriptionGroupInput>;
	facebook?: BrazeBraze144FacebookProfileInput;
	twitter?: BrazeBraze144TwitterProfileInput;
	[key: string]: BrazeJsonValue | undefined;
};

/** See [user attributes object]({{site.baseurl}}/api/objects_filters/user_attributes_object). */
export type BrazeBraze145TrackAttributesObjectInput = {
	external_id?: string;
	user_alias?: BrazeBraze145UserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	[key: string]: BrazeJsonValue | undefined;
};

/** See [events object]({{site.baseurl}}/api/objects_filters/event_object). */
export type BrazeBraze145TrackEventObjectInput = {
	external_id?: string;
	user_alias?: BrazeBraze145UserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	app_id?: string;
	name: string;
	time: string;
	properties?: Record<string, BrazeJsonValue>;
	[key: string]: BrazeJsonValue | undefined;
};

/** See [purchases object]({{site.baseurl}}/api/objects_filters/purchase_object). */
export type BrazeBraze145TrackPurchaseObjectInput = {
	external_id?: string;
	user_alias?: BrazeBraze145UserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	app_id?: string;
	product_id: string;
	currency: string;
	price: number;
	quantity?: number;
	time: string;
	properties?: Record<string, BrazeJsonValue>;
	[key: string]: BrazeJsonValue | undefined;
};

export type BrazeBraze145UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze146TrackSyncObjectInput = {
	external_id?: string;
	user_alias?: BrazeBraze146UserAliasInput;
	braze_id?: string;
	email?: string;
	phone?: string;
	[key: string]: BrazeJsonValue | undefined;
};

export type BrazeBraze146UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** See [available messaging objects]({{site.baseurl}}/api/objects_filters/#messaging-objects). Include any of the following: - `android_push`: (optional, [Android push object]({{site.baseurl}}/api/objects_filters/messaging/android_object/)) - `apple_push`: (optional, [Apple push… */
export type BrazeBraze147MessagesInput = {
	/** See [Android push object]({{site.baseurl}}/api/objects_filters/messaging/android_object/). */
	android_push?: Record<string, BrazeJsonValue>;
	/** See [Apple push object]({{site.baseurl}}/api/objects_filters/messaging/apple_object/). */
	apple_push?: Record<string, BrazeJsonValue>;
	/** See [Content Card object]({{site.baseurl}}/api/objects_filters/messaging/content_cards_object/). */
	content_card?: Record<string, BrazeJsonValue>;
	/** See [email object]({{site.baseurl}}/api/objects_filters/messaging/email_object/). */
	email?: Record<string, BrazeJsonValue>;
	/** See [Kindle/FireOS push object]({{site.baseurl}}/api/objects_filters/messaging/kindle_and_fireos_object/). */
	kindle_push?: Record<string, BrazeJsonValue>;
	/** See [web push object]({{site.baseurl}}/api/objects_filters/messaging/web_objects/). */
	web_push?: Record<string, BrazeJsonValue>;
	/** See [webhook object]({{site.baseurl}}/api/objects_filters/messaging/webhook_object/). */
	webhook?: Record<string, BrazeJsonValue>;
	/** See [WhatsApp object]({{site.baseurl}}/api/objects_filters/messaging/whats_app_object/). */
	whats_app?: Record<string, BrazeJsonValue>;
	/** See [SMS object]({{site.baseurl}}/api/objects_filters/messaging/sms_object/). */
	sms?: Record<string, BrazeJsonValue>;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object/). */
export type BrazeBraze147UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze15CatalogFieldInput = {
	/** The name of the field. */
	name: string;
	/** The data type of the field. The `geo` data type stores a geographic coordinate as an array formatted as `[longitude, latitude]`. For example, `[-73.988103, 40.779109]`. */
	type: string;
};

export type BrazeBraze15NewCatalogInput = {
	/** The name of the catalog that you want to create. */
	name: string;
	/** The description of the catalog that you want to create. */
	description: string;
	/** An array of objects where the object contains keys `name` and `type`. The first field must be `{"name": "id", "type": "string"}`. */
	fields: Array<BrazeBraze15CatalogFieldInput>;
};

/** An object that contains selection criteria. See [catalog selection object]({{site.baseurl}}/api/objects_filters/catalog_selection_object/) for a full breakdown of the object and its fields. **Note:** The `sort_field` and `sort_order` parameters must be used together. If you omit both parameters,… */
export type BrazeBraze17SelectionInput = {
	/** The name of the catalog selection. */
	name: string;
	/** A description of the catalog selection. */
	description?: string;
	/** A unique identifier for the selection. */
	external_id?: string;
	/** The source of the catalog data. For Shopify catalogs, set this to `"Shopify"`. Accepted values are `"Shopify"` and `"Braze"`. */
	source?: 'Shopify' | 'Braze';
	/** An array of filter objects to apply to the catalog items. You can specify up to ten filters per request. If an empty array of filters is provided, all items from the catalog are included. */
	filters: Array<BrazeBraze17SelectionFilterInput>;
	/** The maximum number of results to return. Must be a number between 1 and 50. */
	results_limit: number;
	/** The field to sort results by. This must be paired with `sort_order`. If both `sort_field` and `sort_order` are not present, the results are randomized. */
	sort_field?: string;
	/** The order to sort results. Accepted values are `"asc"` (ascending) or `"desc"` (descending). This must be paired with `sort_field`. If both `sort_field` and `sort_order` are not present, the results are randomized. */
	sort_order?: 'asc' | 'desc';
};

export type BrazeBraze17SelectionFilterInput = {
	/** The catalog field to filter on. */
	field: string;
	/** The comparison to apply. See the filter operators table for the operators each field type supports. */
	operator: string;
	/** The value to compare the field against. The accepted type depends on the field and operator. */
	value: BrazeJsonValue;
};

export type BrazeBraze21ObjectRelationshipDeleteRecordInput = {
	/** Type of the source object. */
	type_name: string;
	/** Identifier of the source object. */
	object_id: string;
	/** Name of the relationship type. To list valid values, use [List object relationship types]({{site.baseurl}}/api/endpoints/data_objects/types/get_list_object_relationship_types). */
	rel_kind: string;
	/** Type of the target object. */
	related_type_name: string;
	/** Identifier of the target object. */
	related_object_id: string;
};

export type BrazeBraze26ObjectRelationshipUpsertRecordInput = {
	/** Type of the source object. */
	type_name: string;
	/** Identifier of the source object. */
	object_id: string;
	/** Name of the relationship type. To list valid values, use [List object relationship types]({{site.baseurl}}/api/endpoints/data_objects/types/get_list_object_relationship_types). */
	rel_kind: string;
	/** Type of the target object. */
	related_type_name: string;
	/** Identifier of the target object. */
	related_object_id: string;
	/** The relationship's attributes, keyed by field name. Send `{}` if the relationship type has no fields. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze checks attributes when it processes the batch, so a request with a… */
	attributes: Record<string, BrazeJsonValue>;
};

export type BrazeBraze28DataObjectDeleteRecordInput = {
	/** Name of the object's type. The type must already exist: the bulk endpoints never create types. */
	type_name: string;
	/** Your identifier for the object. This is the same value as `object_id` in the single-record endpoint paths. */
	object_id: string;
};

export type BrazeBraze2CatalogFieldInput = {
	/** The name of the new field. */
	name: string;
	/** The type of the new field. **Note:** You must provide geolocation field values as a `[longitude, latitude]` array—for example, `[-73.988103, 40.779109]`. Latitude must be between -90 and 90; longitude must be between -180 and 180. */
	type: 'string' | 'number' | 'boolean' | 'time' | 'geo' | 'object' | 'array';
};

export type BrazeBraze34DataObjectUpsertRecordInput = {
	/** Name of the object's type. The type must already exist: the bulk endpoints never create types. */
	type_name: string;
	/** Your identifier for the object. This is the same value as `object_id` in the single-record endpoint paths. */
	object_id: string;
	/** The object's attributes, keyed by field name. Each field must already be defined on the type. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze checks attributes when it processes the batch, so a request with a date-only value… */
	attributes: Record<string, BrazeJsonValue>;
};

/** An item object. The item objects should contain an `id` referencing the items Braze should delete. */
export type BrazeBraze3CatalogItemToDeleteInput = {
	/** The ID of the item to delete. Item IDs must be of type string. Item IDs can't be more than 250 characters. Item IDs can only include letters, numbers, hyphens, and underscores. */
	id: string;
};

/** The user's alias. Both fields are required. */
export type BrazeBraze40UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to link. Include exactly one identifier: `external_id`, `braze_id`, `email`, `phone`, or `alias`. A `user` with no identifier returns `missing-user-identifier`, and a `user` with more than one returns `schema-mismatch`. */
export type BrazeBraze40UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The user's Braze ID. */
			braze_id: string;
	  }
	| {
			/** The user's email address. When several users share it, the standard Braze profile-selection rules decide which one is used. */
			email: string;
	  }
	| {
			/** The user's phone number. When several users share it, the standard Braze profile-selection rules decide which one is used. */
			phone: string;
	  }
	| {
			alias: BrazeBraze40UserAliasInput;
	  };

export type BrazeBraze40UserRelationshipDeleteRecordInput = {
	/** Type of the object the user is linked to. */
	type_name: string;
	/** Identifier of the object the user is linked to. */
	object_id: string;
	/** Name of the relationship type. To list valid values, use [List user relationship types]({{site.baseurl}}/api/endpoints/data_objects/types/get_list_user_relationship_types). */
	rel_kind: string;
	user: BrazeBraze40UserIdentifierInput;
};

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze41UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to relate to the object. Must contain exactly one of `external_id`, `braze_id`, `alias`, `email`, or `phone`. - Pass exactly one identifier in `user`. Zero or more than one non-null identifier returns `400`. Null identifier fields alongside one valid identifier are accepted. - If an… */
export type BrazeBraze41UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The Braze user ID. */
			braze_id: string;
	  }
	| {
			alias: BrazeBraze41UserAliasInput;
	  }
	| {
			/** The user's email address. */
			email: string;
	  }
	| {
			/** The user's phone number. Must be convertible to E.164. */
			phone: string;
	  };

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze43UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to relate to the object. Must contain exactly one of `external_id`, `braze_id`, `alias`, `email`, or `phone`. - Pass exactly one identifier in `user`. Zero or more than one non-null identifier returns `400`. Null identifier fields alongside one valid identifier are accepted. - If an… */
export type BrazeBraze43UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The Braze user ID. */
			braze_id: string;
	  }
	| {
			alias: BrazeBraze43UserAliasInput;
	  }
	| {
			/** The user's email address. */
			email: string;
	  }
	| {
			/** The user's phone number. Must be convertible to E.164. */
			phone: string;
	  };

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze44UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to relate to the object. Must contain exactly one of `external_id`, `braze_id`, `alias`, `email`, or `phone`. - Pass exactly one identifier in `user`. Zero or more than one non-null identifier returns `400`. Null identifier fields alongside one valid identifier are accepted. - If an… */
export type BrazeBraze44UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The Braze user ID. */
			braze_id: string;
	  }
	| {
			alias: BrazeBraze44UserAliasInput;
	  }
	| {
			/** The user's email address. */
			email: string;
	  }
	| {
			/** The user's phone number. Must be convertible to E.164. */
			phone: string;
	  };

/** The user's alias. Both fields are required. */
export type BrazeBraze45UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to link. Include exactly one identifier: `external_id`, `braze_id`, `email`, `phone`, or `alias`. A `user` with no identifier returns `missing-user-identifier`, and a `user` with more than one returns `schema-mismatch`. */
export type BrazeBraze45UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The user's Braze ID. */
			braze_id: string;
	  }
	| {
			/** The user's email address. When several users share it, the standard Braze profile-selection rules decide which one is used. */
			email: string;
	  }
	| {
			/** The user's phone number. When several users share it, the standard Braze profile-selection rules decide which one is used. */
			phone: string;
	  }
	| {
			alias: BrazeBraze45UserAliasInput;
	  };

export type BrazeBraze45UserRelationshipUpsertRecordInput = {
	/** Type of the object the user is linked to. */
	type_name: string;
	/** Identifier of the object the user is linked to. */
	object_id: string;
	/** Name of the relationship type. To list valid values, use [List user relationship types]({{site.baseurl}}/api/endpoints/data_objects/types/get_list_user_relationship_types). */
	rel_kind: string;
	user: BrazeBraze45UserIdentifierInput;
	/** The relationship's attributes, keyed by field name. Send `{}` if the relationship type has no fields. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze checks attributes when it processes the batch, so a request with a… */
	attributes: Record<string, BrazeJsonValue>;
};

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze46UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** The user to relate to the object. Must contain exactly one of `external_id`, `braze_id`, `alias`, `email`, or `phone`. - Pass exactly one identifier in `user`. Zero or more than one non-null identifier returns `400`. Null identifier fields alongside one valid identifier are accepted. - If an… */
export type BrazeBraze46UserIdentifierInput =
	| {
			/** The user's external ID. */
			external_id: string;
	  }
	| {
			/** The Braze user ID. */
			braze_id: string;
	  }
	| {
			alias: BrazeBraze46UserAliasInput;
	  }
	| {
			/** The user's email address. */
			email: string;
	  }
	| {
			/** The user's phone number. Must be convertible to E.164. */
			phone: string;
	  };

/** An item object. The item objects should contain fields that exist in the catalog. The `$add` and `$remove` operators are only applicable to array type fields, and are only supported by PATCH endpoints. */
export type BrazeBraze4CatalogItemInput = {
	/** The item ID. Item IDs must be of type string. Item IDs can't be more than 250 characters. Item IDs can only include letters, numbers, hyphens, and underscores. */
	id: string;
	[key: string]: BrazeJsonValue | undefined;
};

/** An item object. The item objects should contain all of the fields in the catalog. */
export type BrazeBraze5CatalogItemInput = {
	/** The item ID. Item IDs must be of type string. Item IDs can't be more than 250 characters. Item IDs can only include letters, numbers, hyphens, and underscores. */
	id: string;
	[key: string]: BrazeJsonValue | undefined;
};

/** An item object. Each object must have an ID. The item objects should contain fields that exist in the catalog. */
export type BrazeBraze6CatalogItemInput = {
	/** The item ID. Confirm that each item ID is a string. Character limit for each item ID is 250 characters. Supported characters for item ID names are letters, numbers, hyphens, and underscores. */
	id: string;
	[key: string]: BrazeJsonValue | undefined;
};

/** See [available messaging objects]({{site.baseurl}}/api/objects_filters/#messaging-objects). Include any of the following: - `apple_push` (optional, [apple push object]({{site.baseurl}}/api/objects_filters/messaging/apple_object/)) - `android_push` (optional, [android push… */
export type BrazeBraze85MessagesInput = {
	apple_push?: Record<string, BrazeJsonValue>;
	android_push?: Record<string, BrazeJsonValue>;
	kindle_push?: Record<string, BrazeJsonValue>;
	web_push?: Record<string, BrazeJsonValue>;
	email?: Record<string, BrazeJsonValue>;
	webhook?: Record<string, BrazeJsonValue>;
	content_card?: Record<string, BrazeJsonValue>;
	sms?: Record<string, BrazeJsonValue>;
};

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object/) */
export type BrazeBraze85ScheduleInput = {
	/** Time to send the message in UTC, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

export type BrazeBraze85UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze86CampaignRecipientInput = {
	/** User alias of user to receive message. */
	user_alias?: BrazeBraze86UserAliasInput;
	/** External identifier of user to receive message. */
	external_user_id?: string;
	/** Trigger properties for this user. */
	trigger_properties?: Record<string, BrazeJsonValue>;
};

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object). */
export type BrazeBraze86ScheduleInput = {
	/** Time to send the message, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). */
export type BrazeBraze86UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze87CanvasRecipientInput = {
	/** User alias of user to receive message. */
	user_alias?: BrazeBraze87UserAliasInput;
	/** External identifier of user to receive message. */
	external_user_id?: string;
	/** Canvas context properties for this user. */
	context?: Record<string, BrazeJsonValue>;
};

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object/). */
export type BrazeBraze87ScheduleInput = {
	/** Time to send the message, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). */
export type BrazeBraze87UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** See [available messaging objects]({{site.baseurl}}/api/objects_filters#messaging-objects). */
export type BrazeBraze88MessagesInput = Record<string, BrazeJsonValue>;

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object). For the fields, see the [create schedule documentation]({{site.baseurl}}/api/endpoints/messaging/schedule_messages/post_schedule_messages). */
export type BrazeBraze88ScheduleInput = {
	/** Time to send the message, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object). For the fields, see the [create schedule documentation]({{site.baseurl}}/api/endpoints/messaging/schedule_messages/post_schedule_triggered_campaigns). */
export type BrazeBraze89ScheduleInput = {
	/** Time to send the message, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

/** See [schedule object]({{site.baseurl}}/api/objects_filters/schedule_object/). For the fields, see the [create schedule documentation]({{site.baseurl}}/api/endpoints/messaging/schedule_messages/post_schedule_triggered_canvases/). */
export type BrazeBraze90ScheduleInput = {
	/** Time to send the message, as an ISO 8601 datetime string. */
	time: string;
	in_local_time?: boolean;
	at_optimal_time?: boolean;
};

/** Either `external_user_id` or `user_alias` is required. Requests must specify only one. */
export type BrazeBraze92TransactionalRecipientInput = {
	/** User alias of the user to receive message. */
	user_alias?: BrazeBraze92UserAliasInput;
	/** External identifier of user to receive message. */
	external_user_id?: string;
	/** Fields in the attributes object create or update an attribute of that name with the given value on the specified user profile before the message is sent and existing values are overwritten. */
	attributes?: Record<string, BrazeJsonValue>;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object/). */
export type BrazeBraze92UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze93AttachmentInput = {
	/** The name of the file you want to attach to your email, excluding the extension (for example, ".pdf"). Attach files up to 2 MB. This is required if you use `attachments`. */
	file_name: string;
	/** The corresponding URL of the file you want to attach to your email. The file name's extension is detected automatically from the URL defined, which should return the appropriate `Content-Type` as a response header. This is required if you use `attachments`. */
	url: string;
	/** The name of the stored basic authentication credential to use when the attachment URL requires a login. */
	basic_auth_credential?: string;
};

/** Either `external_user_id` or `user_alias` or `email` is required. Requests must specify only one. */
export type BrazeBraze93CampaignRecipientInput = {
	/** User alias of user to receive message. */
	user_alias?: BrazeBraze93UserAliasInput;
	/** External identifier of user to receive message. */
	external_user_id?: string;
	/** Braze user identifier of user to receive message. Must be a valid Braze user ID. */
	braze_id?: string;
	/** Email address of user to receive message. */
	email?: string;
	/** Prioritization array; required when using email. See [`prioritization`]({{site.baseurl}}/api/endpoints/user_data/post_user_identify#how-it-works). */
	prioritization?: Array<string>;
	/** Personalization key-value pairs that apply to this user (these key-value pairs override any keys that conflict with the parent `trigger_properties`). */
	trigger_properties?: Record<string, BrazeJsonValue>;
	/** Defaults to true, can't be used with user aliases; if set to `false`, an attributes object must also be included. */
	send_to_existing_only?: boolean;
	/** Fields in the attributes object create or update an attribute of that name with the given value on the specified user profile before the message is sent and existing values are overwritten. */
	attributes?: Record<string, BrazeJsonValue>;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object/). */
export type BrazeBraze93UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

/** Either `external_user_id` or `user_alias` or `email` is required. Requests must specify only one. */
export type BrazeBraze94CanvasRecipientInput = {
	/** User alias of user to receive message. */
	user_alias?: BrazeBraze94UserAliasInput;
	/** External identifier of user to receive message. */
	external_user_id?: string;
	/** Email address of user to receive message. */
	email?: string;
	/** Prioritization array; required when using email. See [`prioritization`]({{site.baseurl}}/api/endpoints/user_data/post_user_identify#identifying-users-by-email-addresses-and-phone-numbers). */
	prioritization?: Array<string>;
	/** Canvas context properties for this user; key-value pairs override any keys that conflict with the parent `context`. */
	context?: Record<string, BrazeJsonValue>;
	/** Defaults to true, can't be used with user aliases; if set to `false`, an `attributes` object must also be included. */
	send_to_existing_only?: boolean;
	/** Fields in the attributes object create or update an attribute of that name with the given value on the specified user profile before the message is sent and existing values are overwritten. */
	attributes?: Record<string, BrazeJsonValue>;
};

/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). */
export type BrazeBraze94UserAliasInput = {
	alias_name: string;
	alias_label: string;
};

export type BrazeBraze98LinkTagInput = {
	/** One of the following "icon", "shortcut icon", or "apple-touch-icon". */
	rel: 'icon' | 'shortcut icon' | 'apple-touch-icon';
	/** Valid values include "image/png", "image/svg", "image/gif", "image/x-icon", "image/svg+xml", "mask-icon". */
	type?:
		| 'image/png'
		| 'image/svg'
		| 'image/gif'
		| 'image/x-icon'
		| 'image/svg+xml'
		| 'mask-icon';
	sizes?: string;
	/** Use when type="mask-icon". */
	color?: string;
	href: string;
};

/** Attributes: `meta-viewport-content`: When present, a `viewport` meta tag will be added to the page with `content= <value of attribute>`. `links-tags`: Set a favicon for the page. When set, a `<link>` tag with a rel attribute is added to the page. */
export type BrazeBraze98PreferenceCenterOptionsInput = {
	/** Only the `content` value of the meta tag. */
	'meta-viewport-content'?: string;
	'links-tags'?: Array<BrazeBraze98LinkTagInput>;
};

export type BrazeBraze99LinkTagInput = {
	/** One of: "icon", "shortcut icon", or "apple-touch-icon". */
	rel: 'icon' | 'shortcut icon' | 'apple-touch-icon';
	/** Valid values: "image/png", "image/svg", "image/gif", "image/x-icon", "image/svg+xml", "mask-icon". */
	type?:
		| 'image/png'
		| 'image/svg'
		| 'image/gif'
		| 'image/x-icon'
		| 'image/svg+xml'
		| 'mask-icon';
	sizes?: string;
	/** Use when type="mask-icon". */
	color?: string;
	href: string;
};

/** Attributes: `meta-viewport-content`: When present, a `viewport` meta tag will be added to the page with `content= <value of attribute>`. `links-tags`: Set a favicon for the page. When set, a `<link>` tag with a rel attribute is added to the page. Each attribute you send replaces that attribute… */
export type BrazeBraze99PreferenceCenterOptionsInput = {
	/** Only the `content` value of the meta tag. */
	'meta-viewport-content'?: string;
	'links-tags'?: Array<BrazeBraze99LinkTagInput>;
};

export type BrazeBraze0UpdatePushCredentialResponse = {
	message?: string | null;
};

export type BrazeBraze100ProductListResponse = {
	/** List of product IDs on this page. */
	products?: Array<string> | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze106SdkAuthenticationKey = {
	/** The ID of the SDK Authentication key, a 24-character hexadecimal string. */
	id?: string | null;
	/** The RSA public key string. */
	rsa_public_key?: string | null;
	/** Description of the SDK Authentication key. Keys created in the dashboard can have no description, in which case this is `null`. */
	description?: string | null;
	/** Whether this key is the primary SDK Authentication key. */
	is_primary?: boolean | null;
};

export type BrazeBraze106SdkAuthenticationKeyResponse = {
	/** Array of remaining SDK Authentication key objects. */
	keys?: Array<BrazeBraze106SdkAuthenticationKey> | null;
	message?: string | null;
};

export type BrazeBraze107SdkAuthenticationKey = {
	/** The ID of the SDK Authentication key, a 24-character hexadecimal string. */
	id?: string | null;
	/** The RSA public key string. */
	rsa_public_key?: string | null;
	/** Description of the SDK Authentication key. Keys created in the dashboard can have no description, in which case this is `null`. */
	description?: string | null;
	/** Whether this key is the primary SDK Authentication key. */
	is_primary?: boolean | null;
};

export type BrazeBraze107SdkAuthenticationKeysResponse = {
	/** Array of SDK Authentication key objects. */
	keys?: Array<BrazeBraze107SdkAuthenticationKey> | null;
	message?: string | null;
};

export type BrazeBraze108CreateSdkAuthenticationKeyResponse = {
	/** The ID of the newly created SDK Authentication key, a 24-character hexadecimal string. */
	id?: string | null;
	message?: string | null;
};

export type BrazeBraze109PrimarySdkAuthenticationKeyResponse = {
	/** Array of all SDK Authentication key objects. */
	keys?: Array<BrazeBraze109SdkAuthenticationKey> | null;
	message?: string | null;
};

export type BrazeBraze109SdkAuthenticationKey = {
	/** The ID of the SDK Authentication key, a 24-character hexadecimal string. */
	id?: string | null;
	/** The RSA public key string. */
	rsa_public_key?: string | null;
	/** Description of the SDK Authentication key. Keys created in the dashboard can have no description, in which case this is `null`. */
	description?: string | null;
	/** Whether this key is the primary SDK Authentication key. */
	is_primary?: boolean | null;
};

export type BrazeBraze10CatalogItemResponse = {
	message?: string | null;
};

export type BrazeBraze110InvalidPhoneNumber = {
	/** Phone number in e.164 format. */
	phone?: string | null;
	/** The time the invalid number was detected in ISO 8601. */
	invalid_detected_at?: string | null;
	/** Why the phone number was marked invalid. */
	reason?: string | null;
};

export type BrazeBraze110QueryInvalidNumbersResponse = {
	sms?: Array<BrazeBraze110InvalidPhoneNumber> | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze111RemoveInvalidNumbersResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze112ListUserSubscriptionGroupStatusResponse = {
	/** Each user's status in the subscription group, keyed by the `external_id`, email address, or phone number used in the request. */
	status?: Record<string, string> | null;
	message?: string | null;
};

export type BrazeBraze113ListUserSubscriptionGroupsResponse = {
	users?: Array<BrazeBraze113UserSubscriptionGroups> | null;
	total_count?: number | null;
	message?: string | null;
};

export type BrazeBraze113SubscriptionGroupStatus = {
	id?: string | null;
	name?: string | null;
	channel?: string | null;
	status?: string | null;
};

export type BrazeBraze113UserSubscriptionGroups = {
	email?: string | null;
	phone?: string | null;
	external_id?: string | null;
	subscription_groups?: Array<BrazeBraze113SubscriptionGroupStatus> | null;
};

export type BrazeBraze114UpdateUserSubscriptionGroupStatusResponse = {
	message?: string | null;
};

export type BrazeBraze115UpdateUserSubscriptionGroupStatusV2Response = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze116EmailTemplateSummary = {
	/** Your email template's API Identifier. */
	email_template_id?: string | null;
	/** The name of your email template. */
	template_name?: string | null;
	/** The time the email was created at in ISO 8601. */
	created_at?: string | null;
	/** The time the email was updated in ISO 8601. */
	updated_at?: string | null;
	/** Tags appended to the template. */
	tags?: Array<string> | null;
};

export type BrazeBraze116ListEmailTemplatesResponse = {
	/** The number of templates returned. */
	count?: number | null;
	/** The email templates in the workspace. Each template has the following properties. */
	templates?: Array<BrazeBraze116EmailTemplateSummary> | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze117SeeEmailTemplateInformationResponse = {
	/** Your email template's API Identifier. */
	email_template_id?: string | null;
	/** The name of your email template. */
	template_name?: string | null;
	/** The email template description. */
	description?: string | null;
	/** The email template subject line. */
	subject?: string | null;
	/** The email preheader used to generate previews in some clients. */
	preheader?: string | null;
	/** The email template body that may include HTML. */
	body?: string | null;
	/** A plaintext version of the email template body. */
	plaintext_body?: string | null;
	/** Whether there is inline CSS in the body of the template - defaults to the css inlining value for the workspace. */
	should_inline_css?: boolean | null;
	/** Tag names. */
	tags?: Array<string> | null;
	/** The time the email was created at in ISO 8601. */
	created_at?: string | null;
	/** The time the email was updated in ISO 8601. */
	updated_at?: string | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze118CreateEmailTemplateResponse = {
	/** Your email template's API identifier. Use it to update the template in subsequent API calls. */
	email_template_id?: string | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze119UpdateEmailTemplateResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze11CreateCatalogItemResponse = {
	message?: string | null;
};

export type BrazeBraze120SourceCampaignResponse = {
	translations?: {
		translation_map?: {
			id_0?: string | null;
			id_1?: string | null;
		} | null;
	} | null;
	message?: string | null;
};

export type BrazeBraze121Locale = {
	uuid?: string | null;
	name?: string | null;
	country?: string | null;
	language?: string | null;
	locale_key?: string | null;
};

export type BrazeBraze121Translation = {
	translation_map?: {
		id_0?: string | null;
		id_1?: string | null;
		id_2?: string | null;
	} | null;
	locale?: BrazeBraze121Locale | null;
};

export type BrazeBraze121TranslationCampaignResponse = {
	translations?: Array<BrazeBraze121Translation> | null;
};

export type BrazeBraze122UpdateTranslationCampaignResponse = {
	message?: string | null;
};

export type BrazeBraze123SourceCanvasResponse = {
	translations?: {
		translation_map?: {
			id_0?: string | null;
			id_1?: string | null;
		} | null;
	} | null;
	message?: string | null;
};

export type BrazeBraze124Locale = {
	uuid?: string | null;
	name?: string | null;
	country?: string | null;
	language?: string | null;
	locale_key?: string | null;
};

export type BrazeBraze124Translation = {
	translation_map?: {
		id_0?: string | null;
		id_1?: string | null;
		id_2?: string | null;
	} | null;
	locale?: BrazeBraze124Locale | null;
};

export type BrazeBraze124TranslationCanvasResponse = {
	translations?: Array<BrazeBraze124Translation> | null;
};

export type BrazeBraze125UpdateTranslationCanvasResponse = {
	message?: string | null;
};

export type BrazeBraze126SourceContentBlockResponse = {
	translations?: {
		translation_map?: BrazeBraze126TranslationMap | null;
	} | null;
	message?: string | null;
};

export type BrazeBraze126TranslationMap = {
	id_0?: string | null;
	id_1?: string | null;
};

export type BrazeBraze127Locale = {
	uuid?: string | null;
	name?: string | null;
	country?: string | null;
	language?: string | null;
	locale_key?: string | null;
};

export type BrazeBraze127LocaleTranslation = {
	translation_map?: BrazeBraze127TranslationMap | null;
	locale?: BrazeBraze127Locale | null;
};

export type BrazeBraze127TranslationContentBlockResponse = {
	translations?: Array<BrazeBraze127LocaleTranslation> | null;
};

export type BrazeBraze127TranslationMap = {
	id_0?: string | null;
	id_1?: string | null;
	id_2?: string | null;
};

export type BrazeBraze128UpdateTranslationContentBlockResponse = {
	message?: string | null;
};

export type BrazeBraze129ViewSourceTemplateResponse = {
	translations?: {
		translation_map?: {
			id_0?: string | null;
			id_1?: string | null;
		} | null;
	} | null;
	message?: string | null;
};

export type BrazeBraze12UpdateCatalogItemResponse = {
	message?: string | null;
};

export type BrazeBraze130Locale = {
	uuid?: string | null;
	name?: string | null;
	country?: string | null;
	language?: string | null;
	locale_key?: string | null;
};

export type BrazeBraze130LocaleTranslation = {
	locale?: BrazeBraze130Locale | null;
	translation_map?: BrazeBraze130TranslationMap | null;
};

export type BrazeBraze130TranslationMap = {
	id_0?: string | null;
	id_1?: string | null;
	id_2?: string | null;
};

export type BrazeBraze130ViewTranslationTemplateResponse = {
	translations?: Array<BrazeBraze130LocaleTranslation> | null;
};

export type BrazeBraze131Locale = {
	uuid?: string | null;
	name?: string | null;
	country?: string | null;
	language?: string | null;
	locale_key?: string | null;
};

export type BrazeBraze131LocaleTranslation = {
	locale?: BrazeBraze131Locale | null;
	translation_map?: BrazeBraze131TranslationMap | null;
};

export type BrazeBraze131TranslationMap = {
	id_0?: string | null;
	id_1?: string | null;
	id_2?: string | null;
};

export type BrazeBraze131ViewTranslationTemplateResponse = {
	translations?: Array<BrazeBraze131LocaleTranslation> | null;
};

export type BrazeBraze132UpdateTemplateResponse = {
	message?: string | null;
};

export type BrazeBraze133SourceTranslations = {
	translation_map?: BrazeBraze133TranslationMap | null;
};

export type BrazeBraze133SourceTranslationsResponse = {
	translations?: BrazeBraze133SourceTranslations | null;
	/** The status of the request. Returns `success` when the request succeeds. */
	message?: string | null;
};

/** An object that maps each translation ID in the webhook template to its text. */
export type BrazeBraze133TranslationMap = Record<string, string>;

export type BrazeBraze134Locale = {
	/** The locale UUID. */
	uuid?: string | null;
	/** The locale name. */
	name?: string | null;
	/** The locale's country code. */
	country?: string | null;
	/** The locale's language code. */
	language?: string | null;
	/** The locale key. */
	locale_key?: string | null;
	/** For locales that match users by custom attribute, the name of the custom attribute a user must have. `null` for other locales. */
	ca_primary_name?: string | null;
	/** For locales that match users by custom attribute, the value `ca_primary_name` must have. `null` for other locales. */
	ca_primary_value?: string | null;
	/** The name of an optional second custom attribute a user must also match. `null` if the locale doesn't use one. */
	ca_secondary_name?: string | null;
	/** The value `ca_secondary_name` must have. `null` if the locale doesn't use a second custom attribute. */
	ca_secondary_value?: string | null;
};

export type BrazeBraze134LocaleTranslation = {
	translation_map?: BrazeBraze134TranslationMap | null;
	locale?: BrazeBraze134Locale | null;
};

/** An object that maps each translation ID in the webhook template to its translated text for the locale. */
export type BrazeBraze134TranslationMap = Record<string, string> | null;

export type BrazeBraze134TranslationsResponse = {
	/** One entry for each returned locale. */
	translations?: Array<BrazeBraze134LocaleTranslation> | null;
	/** The status of the request. Returns `success` when the request succeeds. */
	message?: string | null;
};

export type BrazeBraze135UpdateTranslationsResponse = {
	/** The status of the request. Returns `success` when the request succeeds. */
	message?: string | null;
};

export type BrazeBraze136AliasResponse = {
	aliases_processed?: number | null;
	message?: string | null;
};

export type BrazeBraze137AliasResponse = {
	message?: string | null;
};

export type BrazeBraze138DeleteUsersResponse = {
	/** Number of user IDs queued for deletion. */
	deleted?: number | null;
	message?: string | null;
};

export type BrazeBraze139CampaignEngagement = {
	opened_email?: boolean | null;
	opened_push?: boolean | null;
	clicked_email?: boolean | null;
	clicked_triggered_in_app_message?: boolean | null;
};

/** Campaign delivery and engagement summary. */
export type BrazeBraze139CampaignReceived = {
	name?: string | null;
	last_received?: string | null;
	engaged?: BrazeBraze139CampaignEngagement | null;
	converted?: boolean | null;
	/** Conversion status by conversion event name. */
	multiple_converted?: Record<string, boolean> | null;
	api_campaign_id?: string | null;
	/** Exists only if it is a multivariate campaign. */
	variation_name?: string | null;
	/** Exists only if it is a multivariate campaign. */
	variation_api_id?: string | null;
	/** Exists only if it is a multivariate campaign. */
	in_control?: boolean | null;
};

/** Canvas delivery and participation summary. */
export type BrazeBraze139CanvasReceived = {
	name?: string | null;
	api_canvas_id?: string | null;
	last_received_message?: string | null;
	last_entered?: string | null;
	variation_name?: string | null;
	in_control?: boolean | null;
	last_entered_control_at?: string | null;
	steps_received?: Array<BrazeBraze139CanvasStepReceived> | null;
};

export type BrazeBraze139CanvasStepReceived = {
	name?: string | null;
	api_canvas_step_id?: string | null;
	last_received?: string | null;
};

export type BrazeBraze139CardClicked = {
	/** Name of the clicked card. */
	name?: string | null;
};

/** Returns the full user profile (or selected fields, if `fields_to_export` is provided) for the specified identifiers. */
export type BrazeBraze139ExportUsersByIdResponse = {
	/** Export status. Returns `success` when completed. */
	message?: string | null;
	/** Exported user profile objects. May be empty if no users are found. */
	users?: Array<BrazeBraze139ExportedUser> | null;
	/** Identifiers from the request that did not match known users. */
	invalid_user_ids?: Array<string> | null;
};

/** User export object (we will include the least data possible - if a field is missing from the object it should be assumed to be null or empty). Fields are omitted when the underlying value is null or empty. When `fields_to_export` is provided, only the requested fields are returned. */
export type BrazeBraze139ExportedUser = {
	/** Date and time the user profile was created. */
	created_at?: string | null;
	/** Unique identifier for identified users. */
	external_id?: string | null;
	/** User aliases for this profile. */
	user_aliases?: Array<BrazeBraze139UserAlias> | null;
	/** Braze identifier for this user profile. */
	braze_id?: string | null;
	/** User's first name. */
	first_name?: string | null;
	/** User's last name. */
	last_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Date of birth in `YYYY-MM-DD` format. */
	dob?: string | null;
	/** User's home city. */
	home_city?: string | null;
	/** Country code in ISO 3166-1 alpha-2 format. */
	country?: string | null;
	/** Phone number in E.164 format. */
	phone?: string | null;
	/** Language code in ISO 639-1 format. */
	language?: string | null;
	/** IANA time zone identifier. */
	time_zone?: string | null;
	/** Most recent device location as `[longitude, latitude]`. */
	last_coordinates?: Array<number> | null;
	/** User's gender. For possible values, see [Fields to export](#fields-to-export). */
	gender?: string | null;
	/** Total revenue attributed to this user. */
	total_revenue?: number | null;
	/** Campaign identifier from attribution integrations. */
	attributed_campaign?: string | null;
	/** Source identifier from attribution integrations. */
	attributed_source?: string | null;
	/** Ad group identifier from attribution integrations. */
	attributed_adgroup?: string | null;
	/** Ad identifier from attribution integrations. */
	attributed_ad?: string | null;
	/** Push subscription state. */
	push_subscribe?: string | null;
	/** Timestamp when push was opted in. */
	push_opted_in_at?: string | null;
	/** Email subscription state. */
	email_subscribe?: string | null;
	/** Custom attribute key-value pairs for this user. */
	custom_attributes?: Record<string, BrazeJsonValue> | null;
	/** Custom events attributed to this user in the last 90 days. */
	custom_events?: Array<BrazeBraze139ExportedUserCustomEvent> | null;
	/** Purchases attributed to this user in the last 90 days. */
	purchases?: Array<BrazeBraze139ExportedUserPurchase> | null;
	/** Device metadata for this user. */
	devices?: Array<BrazeBraze139ExportedUserDevice> | null;
	/** Push token metadata for this user. */
	push_tokens?: Array<BrazeBraze139ExportedUserPushToken> | null;
	/** Apps this user has session activity for. */
	apps?: Array<BrazeBraze139ExportedUserApp> | null;
	/** Campaign delivery and engagement history. */
	campaigns_received?: Array<BrazeBraze139CampaignReceived> | null;
	/** Canvas delivery and step history. */
	canvases_received?: Array<BrazeBraze139CanvasReceived> | null;
	/** Content Cards clicked by this user. */
	cards_clicked?: Array<BrazeBraze139CardClicked> | null;
	/** Random bucket number used for uniform segmentation. */
	random_bucket?: number | null;
	/** Time when the app was uninstalled, if available. */
	uninstalled_at?: string | null;
};

/** App usage metadata for a profile. */
export type BrazeBraze139ExportedUserApp = {
	name?: string | null;
	/** App platform, such as iOS, Android, or Web. */
	platform?: string | null;
	version?: string | null;
	/** Total sessions for this app. */
	sessions?: number | null;
	first_used?: string | null;
	last_used?: string | null;
};

/** Summary of a custom event in the last 90 days. */
export type BrazeBraze139ExportedUserCustomEvent = {
	name?: string | null;
	/** First time this event was observed. */
	first?: string | null;
	/** Most recent time this event was observed. */
	last?: string | null;
	/** Number of times this event was observed. */
	count?: number | null;
};

/** Device metadata for the user profile. */
export type BrazeBraze139ExportedUserDevice = {
	/** Device model. */
	model?: string | null;
	/** Device operating system. */
	os?: string | null;
	/** Device carrier, when available. */
	carrier?: string | null;
	/** iOS Identifier for Vendor, if collection is enabled. Only included for iOS devices when IDFV collection is enabled. */
	idfv?: string | null;
	/** iOS Identifier for Advertising, if collection is enabled. Only included for iOS devices when IDFA collection is enabled. */
	idfa?: string | null;
	/** Braze device identifier. */
	device_id?: string | null;
	/** Android Google Play Advertising Identifier, if available. Only included for Android devices when Google Play Advertising Identifier collection is enabled. */
	google_ad_id?: string | null;
	/** Roku Advertising Identifier, if available. Only included for Roku devices. */
	roku_ad_id?: string | null;
	/** Whether ad tracking is enabled on the device. */
	ad_tracking_enabled?: boolean | null;
};

/** Summary of a purchase in the last 90 days. */
export type BrazeBraze139ExportedUserPurchase = {
	name?: string | null;
	/** First time this purchase was observed. */
	first?: string | null;
	/** Most recent time this purchase was observed. */
	last?: string | null;
	/** Number of times this purchase was observed. */
	count?: number | null;
};

/** Push token metadata for a device. */
export type BrazeBraze139ExportedUserPushToken = {
	/** App name. */
	app?: string | null;
	/** Platform for this token. */
	platform?: string | null;
	/** Push token value. */
	token?: string | null;
	/** Device identifier associated with the token. */
	device_id?: string | null;
	/** Whether foreground push notifications are enabled for this token. This is a device-level setting and does not represent global user subscription status. `true` means foreground push is enabled for the token, and `false` means foreground push is disabled (for example, background-only). */
	notifications_enabled?: boolean | null;
	/** Included for iOS and Android tokens only. Indicates whether the token is in a provisional push authorization state. `true` means the token is provisionally opted in (notifications are delivered quietly), `false` means the token isn't provisional (the user has explicitly authorized or denied… */
	provisionally_opted_in?: boolean | null;
};

export type BrazeBraze139UserAlias = {
	/** The alias value. */
	alias_name?: string | null;
	/** The alias label. */
	alias_label?: string | null;
};

export type BrazeBraze13CatalogResponse = {
	message?: string | null;
};

/** The index of the external ID in the request's `external_ids` array, followed by the minor error message for that ID. */
export type BrazeBraze140RemovalError = Array<number | string>;

export type BrazeBraze140RemoveExternalIdsResponse = {
	/** Status message. */
	message?: string | null;
	/** Successful remove operations. */
	removed_ids?: Array<string> | null;
	/** Unsuccessful remove operations, as an array of arrays. Each inner array holds the index of the external ID in the original request array and a minor error message. */
	removal_errors?: Array<BrazeBraze140RemovalError> | null;
};

/** The `current_external_id` and `new_external_id` cannot be the same. */
export type BrazeBraze141ExternalIdRename = {
	/** The `current_external_id` must be the user's primary ID, and cannot be a deprecated ID. If the value passed as `current_external_id` is itself a deprecated ID on the profile, the call will fail. Before retrying a failed rename, use the [`/users/export/ids`… */
	current_external_id?: string | null;
	/** The `new_external_id` is case-sensitive and can be up to 987 bytes. It must not already be in use as either a primary ID or a deprecated ID. Attempting to rename to an ID that is already stored as a deprecated ID returns a "new_external_id is already in use" error. */
	new_external_id?: string | null;
};

/** The index of the rename object in the request's `external_id_renames` array, followed by the minor error message for that object. */
export type BrazeBraze141RenameError = Array<number | string>;

export type BrazeBraze141RenameExternalIdsResponse = {
	/** Status message. */
	message?: string | null;
	/** Successful rename operations. Each entry is the rename object from the request. */
	external_ids?: Array<BrazeBraze141ExternalIdRename> | null;
	/** Unsuccessful rename operations, as an array of arrays. Each inner array holds the index of the object in the original request array and a minor error message. */
	rename_errors?: Array<BrazeBraze141RenameError> | null;
};

export type BrazeBraze142IdentifyUsersResponse = {
	/** Number of valid `aliases_to_identify` entries accepted for processing. */
	aliases_processed?: number | null;
	/** Number of valid `emails_to_identify` entries accepted for processing. */
	emails_processed?: number | null;
	/** Number of valid `phone_numbers_to_identify` entries accepted for processing. */
	phone_numbers_processed?: number | null;
	message?: string | null;
};

export type BrazeBraze143MergeUsersResponse = {
	message?: string | null;
};

/** A single validation issue. `input_array` and `index` point to the offending entry in the request body; they are omitted for errors not tied to a specific input entry (e.g. an invalid credit key). */
export type BrazeBraze144TrackError = {
	/** Human-readable description of the validation issue. */
	type?: string | null;
	/** Which top-level array the offending object came from. */
	input_array?: string | null;
	/** Zero-based index of the offending object within `input_array`. */
	index?: number | null;
};

/** `*_processed` fields are only present when the corresponding request array contained at least one valid object. The `errors` array is present only when there were non-fatal validation issues. */
export type BrazeBraze144TrackResponse = {
	message?: string | null;
	/** Unique identifier for the request. Braze returns this field in every successful response. */
	request_id?: string | null;
	/** Number of attribute objects queued for processing. If attributes are included in the request, this returns an integer of the number of external_ids with attributes that Braze queued for processing. */
	attributes_processed?: number | null;
	/** Number of custom event objects queued for processing. If events are included in the request, this returns an integer of the number of events that Braze queued for processing. */
	events_processed?: number | null;
	/** Number of purchase objects queued for processing. If purchases are included in the request, this returns an integer of the number of purchases that Braze queued for processing. */
	purchases_processed?: number | null;
	/** Number of recommended event objects queued for processing. */
	recommended_events_processed?: number | null;
	/** Non-fatal validation issues encountered while processing the request. */
	errors?: Array<BrazeBraze144TrackError> | null;
};

export type BrazeBraze145NonFatalError = {
	/** Description of the validation issue. */
	type?: string | null;
	/** Which top-level array the offending object came from. */
	input_array?: string | null;
	/** Zero-based index of the offending object within `input_array`. */
	index?: number | null;
};

export type BrazeBraze145TrackBulkResponse = {
	message?: string | null;
	/** If attributes are included in the request, this returns an integer of the number of external IDs with attributes that Braze queued for processing. */
	attributes_processed?: number | null;
	/** If events are included in the request, this returns an integer of the number of events that Braze queued for processing. */
	events_processed?: number | null;
	/** If purchases are included in the request, this returns an integer of the number of purchases that Braze queued for processing. */
	purchases_processed?: number | null;
	/** Non-fatal errors encountered while processing the request. */
	errors?: Array<BrazeBraze145NonFatalError> | null;
};

export type BrazeBraze146NonFatalError = {
	/** Description of the validation issue. */
	type?: string | null;
	/** Which top-level array the offending object came from. */
	input_array?: string | null;
	/** Zero-based index of the offending object within `input_array`. */
	index?: number | null;
};

export type BrazeBraze146SyncUserResult = {
	/** The custom attributes as a result of the request. Braze lists only custom attributes from the request. */
	custom_attributes?: Record<string, BrazeJsonValue> | null;
	/** The custom events as a result of the request. Braze lists only custom events from the request. */
	custom_events?: Array<Record<string, BrazeJsonValue>> | null;
	/** The purchase events as a result of the request. Braze lists only purchase events from the request. */
	purchase_events?: Array<Record<string, BrazeJsonValue>> | null;
};

export type BrazeBraze146TrackSyncResponse = {
	/** The user profile updated by the request, identified by the identifier you sent. If Braze can't find a user profile for the identifier in the request, such as when `_update_existing_only` is `true` and no matching profile exists, the endpoint returns `404 Not Found` instead of an empty `users` array. */
	users?: Array<BrazeBraze146SyncUserResult> | null;
	message?: string | null;
	/** Non-fatal errors encountered while processing the request. */
	errors?: Array<BrazeBraze146NonFatalError> | null;
};

export type BrazeBraze147SendMessagesResponse = {
	/** The dispatch identifier for this send, used to correlate the request with message engagement events. */
	dispatch_id?: string | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
	/** Non-fatal errors encountered while processing the request. Data unaffected by these errors is still processed. */
	errors?: Array<{
		/** The error type. */
		type?: string | null;
	}> | null;
};

export type BrazeBraze14ListCatalogsResponse = {
	catalogs?: Array<{
		description?: string | null;
		fields?: Array<{
			name?: string | null;
			type?: string | null;
		}> | null;
		name?: string | null;
		num_items?: number | null;
		updated_at?: string | null;
	}> | null;
	message?: string | null;
};

export type BrazeBraze15CreateCatalogResponse = {
	catalogs?: Array<{
		description?: string | null;
		fields?: Array<{
			name?: string | null;
			type?: string | null;
		}> | null;
		name?: string | null;
		num_items?: number | null;
		updated_at?: string | null;
	}> | null;
	message?: string | null;
};

export type BrazeBraze16CatalogSelectionResponse = {
	message?: string | null;
};

export type BrazeBraze17CreateCatalogSelectionsResponse = {
	message?: string | null;
};

export type BrazeBraze18Integration = {
	/** Integration ID. */
	integration_id?: string | null;
	/** App group ID. */
	app_group_id?: string | null;
	/** Integration name. */
	integration_name?: string | null;
	/** Integration type. */
	integration_type?: string | null;
	/** Integration status. */
	integration_status?: string | null;
	/** Contact email(s). */
	contact_emails?: string | null;
	/** Last timestamp that was synced in ISO 8601. For file storage integrations, which don't use an UPDATED_AT column, don't use this value to determine which files Braze has processed. */
	last_updated_at?: string | null;
	/** Data warehouse type. */
	warehouse_type?: string | null;
	/** Timestamp of the last sync run in ISO 8601. */
	last_job_start_time?: string | null;
	/** Status of the last sync run. */
	last_job_status?: string | null;
	/** Timestamp of the next scheduled sync in ISO 8601. */
	next_scheduled_run?: string | null;
};

export type BrazeBraze18IntegrationListResponse = {
	results?: Array<BrazeBraze18Integration> | null;
	message?: string | null;
	/** Cursor from the Link header, or null on the last page. */
	nextCursor: string | null;
};

export type BrazeBraze19JobSyncStatus = {
	/** Status of the sync, see below for explanation of different statuses. | job_status | Explanation | | --- | --- | | `running` | The job is currently running. | | `success` | All rows synced successfully. | | `partial` | Some rows failed to sync due to errors. | | `error` | No rows were synced. | |… */
	job_status?: string | null;
	/** Time the sync started in ISO 8601. */
	sync_start_time?: string | null;
	/** Time the sync finished in ISO 8601. */
	sync_finish_time?: string | null;
	/** Last UPDATED_AT timestamp processed by the sync in ISO 8601. For file storage syncs, which don't use an UPDATED_AT column, don't use this value to determine which files Braze has processed. */
	last_timestamp_synced?: string | null;
	/** Number of rows successfully synced to Braze. */
	rows_synced?: number | null;
	/** Number of rows failed because of errors. */
	rows_failed_with_errors?: number | null;
};

export type BrazeBraze19JobSyncStatusResponse = {
	results?: Array<BrazeBraze19JobSyncStatus> | null;
	message?: string | null;
	/** Cursor from the Link header, or null on the last page. */
	nextCursor: string | null;
};

export type BrazeBraze1CatalogFieldResponse = {
	message?: string | null;
};

export type BrazeBraze20JobSyncResponse = {
	message?: string | null;
};

export type BrazeBraze21AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

export type BrazeBraze22DeleteObjectRelationshipResponse = {
	/** Whether the relationship deletion succeeded */
	deleted?: boolean | null;
};

export type BrazeBraze23ListObjectRelationshipsResponse = {
	/** List of object relationship records */
	items?: Array<BrazeBraze23ObjectRelationship> | null;
	/** Total number of matching records */
	total_count?: number | null;
	/** Whether another page of results is available */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true` */
	next_offset?: number | null;
	/** Current page offset */
	offset?: number | null;
	/** Page size used by the request */
	limit?: number | null;
};

export type BrazeBraze23ObjectRelationship = {
	/** Relationship kind value */
	rel_kind?: string | null;
	/** Related object when `anchor=source` */
	to_data_object?: BrazeBraze23RelatedDataObject | null;
	/** Related object when `anchor=target` */
	from_data_object?: BrazeBraze23RelatedDataObject | null;
	/** Relationship attributes */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze23RelatedDataObject = {
	/** Related object type name */
	type_name?: string | null;
	/** Related object identifier */
	object_id?: string | null;
	/** Related object attributes */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze24ObjectRelationship = {
	/** Relationship kind value */
	rel_kind?: string | null;
	/** Related object */
	to_data_object?: BrazeBraze24RelatedDataObject | null;
	/** Relationship attributes after merge */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze24ObjectRelationshipResponse = {
	/** Updated relationship record */
	object_relationship?: BrazeBraze24ObjectRelationship | null;
};

export type BrazeBraze24RelatedDataObject = {
	/** Related object type name */
	type_name?: string | null;
	/** Related object identifier */
	object_id?: string | null;
	/** Related object attributes. Returned only when the API key also has `data_objects.read`. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze25ObjectRelationship = {
	/** Relationship kind value */
	rel_kind?: string | null;
	/** Related object */
	to_data_object?: BrazeBraze25RelatedDataObject | null;
	/** Relationship attributes */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze25ObjectRelationshipResponse = {
	/** Created relationship record */
	object_relationship?: BrazeBraze25ObjectRelationship | null;
};

export type BrazeBraze25RelatedDataObject = {
	/** Related object type name */
	type_name?: string | null;
	/** Related object identifier */
	object_id?: string | null;
	/** Related object attributes. Returned only when the API key also has `data_objects.read`. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze26AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

export type BrazeBraze27ObjectRelationship = {
	/** Relationship kind value */
	rel_kind?: string | null;
	/** Related object */
	to_data_object?: BrazeBraze27RelatedDataObject | null;
	/** Relationship attributes */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze27ObjectRelationshipResponse = {
	/** Created or replaced relationship record */
	object_relationship?: BrazeBraze27ObjectRelationship | null;
};

export type BrazeBraze27RelatedDataObject = {
	/** Related object type name */
	type_name?: string | null;
	/** Related object identifier */
	object_id?: string | null;
	/** Related object attributes. Returned only when the API key also has `data_objects.read`. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze28AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

export type BrazeBraze29DeleteDataObjectResponse = {
	/** Whether the object deletion succeeded. */
	deleted?: boolean | null;
};

export type BrazeBraze2CreateCatalogFieldsResponse = {
	message?: string | null;
};

/** Returned data object record. */
export type BrazeBraze30DataObject = {
	/** Data object type machine name. */
	type_name?: string | null;
	/** Data object identifier. */
	object_id?: string | null;
	/** Object attributes keyed by field name. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze30DataObjectResponse = {
	data_object?: BrazeBraze30DataObject | null;
};

/** Data object record. */
export type BrazeBraze31DataObject = {
	/** Data object type machine name. */
	type_name?: string | null;
	/** Data object identifier. */
	object_id?: string | null;
	/** Object attributes keyed by field name. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze31ListDataObjectsResponse = {
	/** List of data object records. */
	items?: Array<BrazeBraze31DataObject> | null;
	/** Total number of matching records. */
	total_count?: number | null;
	/** Whether another page of results is available. */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true`. */
	next_offset?: number | null;
	/** Current page offset. */
	offset?: number | null;
	/** Page size used by the request. */
	limit?: number | null;
};

/** Updated data object record. */
export type BrazeBraze32DataObject = {
	/** Data object type machine name. */
	type_name?: string | null;
	/** Data object identifier. */
	object_id?: string | null;
	/** Object attributes after merge. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze32DataObjectResponse = {
	data_object?: BrazeBraze32DataObject | null;
};

/** Created data object record. */
export type BrazeBraze33DataObject = {
	/** Data object type machine name. */
	type_name?: string | null;
	/** Data object identifier. */
	object_id?: string | null;
	/** Stored object attributes keyed by field name. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze33DataObjectResponse = {
	data_object?: BrazeBraze33DataObject | null;
};

export type BrazeBraze34AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

/** Created or replaced data object record. */
export type BrazeBraze35DataObject = {
	/** Data object type machine name. */
	type_name?: string | null;
	/** Data object identifier. */
	object_id?: string | null;
	/** Stored object attributes keyed by field name. */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze35DataObjectResponse = {
	data_object?: BrazeBraze35DataObject | null;
};

/** Returned data object type record */
export type BrazeBraze36DataObjectType = {
	/** Data object type machine name */
	type_name?: string | null;
	metadata?: BrazeBraze36DataObjectTypeMetadata | null;
	/** JSON schema definition for object attributes */
	schema_def?: Record<string, BrazeJsonValue> | null;
};

/** Type metadata object */
export type BrazeBraze36DataObjectTypeMetadata = {
	display_name_source?: string | null;
};

export type BrazeBraze36GetDataObjectTypeResponse = {
	data_object_type?: BrazeBraze36DataObjectType | null;
};

/** Type metadata object */
export type BrazeBraze37DataObjectTypeMetadata = {
	display_name_source?: string | null;
};

export type BrazeBraze37DataObjectTypeSummary = {
	/** Data object type machine name */
	type_name?: string | null;
	metadata?: BrazeBraze37DataObjectTypeMetadata | null;
};

export type BrazeBraze37ListDataObjectTypesResponse = {
	/** List of data object type records */
	items?: Array<BrazeBraze37DataObjectTypeSummary> | null;
	/** Total number of matching records */
	total_count?: number | null;
	/** Whether another page of results is available */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true` */
	next_offset?: number | null;
	/** Current page offset */
	offset?: number | null;
	/** Page size used by the request */
	limit?: number | null;
};

export type BrazeBraze38ListObjectRelationshipTypesResponse = {
	/** List of available object relationship types */
	items?: Array<BrazeBraze38ObjectRelationshipType> | null;
	/** Total number of matching records */
	total_count?: number | null;
	/** Whether another page of results is available */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true` */
	next_offset?: number | null;
	/** Current page offset */
	offset?: number | null;
	/** Page size used by the request */
	limit?: number | null;
};

export type BrazeBraze38ObjectRelationshipType = {
	/** Source data object type name */
	from_type_name?: string | null;
	/** Target data object type name */
	to_type_name?: string | null;
	/** Relationship kind value */
	rel_kind?: string | null;
	/** Display label for the relationship kind */
	display_name?: string | null;
	/** Opposite-side type for the requested `anchor` */
	related_type_name?: string | null;
};

export type BrazeBraze39ListUserRelationshipTypesResponse = {
	/** List of available user relationship types */
	items?: Array<BrazeBraze39UserRelationshipType> | null;
	/** Total number of matching records */
	total_count?: number | null;
	/** Whether another page of results is available */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true` */
	next_offset?: number | null;
	/** Current page offset */
	offset?: number | null;
	/** Page size used by the request */
	limit?: number | null;
};

export type BrazeBraze39UserRelationshipType = {
	/** User relationship kind value */
	rel_kind?: string | null;
	/** Display label for the relationship kind */
	display_name?: string | null;
};

export type BrazeBraze3CatalogItemsBulkResponse = {
	message?: string | null;
};

export type BrazeBraze40AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

export type BrazeBraze41DeleteUserRelationshipResponse = {
	/** Whether the relationship deletion succeeded */
	deleted?: boolean | null;
};

export type BrazeBraze42ListUserRelationshipsResponse = {
	/** List of user relationship records */
	items?: Array<BrazeBraze42ListedUserRelationship> | null;
	/** Total number of matching records */
	total_count?: number | null;
	/** Whether another page of results is available */
	has_more?: boolean | null;
	/** Offset for the next page when `has_more` is `true` */
	next_offset?: number | null;
	/** Current page offset */
	offset?: number | null;
	/** Page size used by the request */
	limit?: number | null;
};

/** Linked user object */
export type BrazeBraze42ListedUser = {
	/** Braze user identifier */
	braze_id?: string | null;
	/** The user's external ID, or `null` if the profile has none */
	external_id?: string | null;
	/** The user's email address, or `null` if the profile has none */
	email?: string | null;
};

export type BrazeBraze42ListedUserRelationship = {
	/** Data object type machine name */
	type_name?: string | null;
	/** Data object identifier */
	object_id?: string | null;
	/** Relationship kind value */
	rel_kind?: string | null;
	user?: BrazeBraze42ListedUser | null;
	/** Relationship attributes */
	attributes?: Record<string, BrazeJsonValue> | null;
};

/** Linked user object containing the identifier as sent plus `braze_id` */
export type BrazeBraze43LinkedUser = {
	/** The user's external ID, when the request identified the user by `external_id`. */
	external_id?: string | null;
	/** Braze user identifier */
	braze_id?: string | null;
	alias?: BrazeBraze43UserAlias | null;
	/** The user's email address, when the request identified the user by `email`. */
	email?: string | null;
	/** The user's phone number, when the request identified the user by `phone`. */
	phone?: string | null;
};

export type BrazeBraze43UpdateUserRelationshipResponse = {
	user_relationship?: BrazeBraze43UserRelationship | null;
};

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze43UserAlias = {
	alias_name?: string | null;
	alias_label?: string | null;
};

/** Updated user relationship record */
export type BrazeBraze43UserRelationship = {
	/** Data object type machine name */
	type_name?: string | null;
	/** Data object identifier */
	object_id?: string | null;
	/** Relationship kind value */
	rel_kind?: string | null;
	user?: BrazeBraze43LinkedUser | null;
	/** Relationship attributes after merge (always present, empty object if none) */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze44CreateUserRelationshipResponse = {
	user_relationship?: BrazeBraze44UserRelationship | null;
};

/** Linked user object containing the identifier as sent plus `braze_id` */
export type BrazeBraze44LinkedUser = {
	/** The user's external ID, when the request identified the user by `external_id`. */
	external_id?: string | null;
	/** Braze user identifier */
	braze_id?: string | null;
	alias?: BrazeBraze44UserAlias | null;
	/** The user's email address, when the request identified the user by `email`. */
	email?: string | null;
	/** The user's phone number, when the request identified the user by `phone`. */
	phone?: string | null;
};

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze44UserAlias = {
	alias_name?: string | null;
	alias_label?: string | null;
};

/** Created user relationship record */
export type BrazeBraze44UserRelationship = {
	/** Data object type machine name */
	type_name?: string | null;
	/** Data object identifier */
	object_id?: string | null;
	/** Relationship kind value */
	rel_kind?: string | null;
	user?: BrazeBraze44LinkedUser | null;
	/** Relationship attributes (always present, empty object if none) */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze45AcceptedResponse = {
	/** The ID Braze generated for this request. Every request is its own import. */
	source_import_id?: string | null;
	/** Always `queued`: the batch was accepted and queued for processing. */
	status?: string | null;
	/** The number of records accepted. */
	record_count?: number | null;
};

/** Linked user object containing the identifier as sent plus `braze_id` */
export type BrazeBraze46LinkedUser = {
	/** The user's external ID, when the request identified the user by `external_id`. */
	external_id?: string | null;
	/** Braze user identifier */
	braze_id?: string | null;
	alias?: BrazeBraze46UserAlias | null;
	/** The user's email address, when the request identified the user by `email`. */
	email?: string | null;
	/** The user's phone number, when the request identified the user by `phone`. */
	phone?: string | null;
};

export type BrazeBraze46ReplaceUserRelationshipResponse = {
	user_relationship?: BrazeBraze46UserRelationship | null;
};

/** User alias object with `alias_name` and `alias_label` (both required when used). */
export type BrazeBraze46UserAlias = {
	alias_name?: string | null;
	alias_label?: string | null;
};

/** Created or replaced user relationship record */
export type BrazeBraze46UserRelationship = {
	/** Data object type machine name */
	type_name?: string | null;
	/** Data object identifier */
	object_id?: string | null;
	/** Relationship kind value */
	rel_kind?: string | null;
	user?: BrazeBraze46LinkedUser | null;
	/** Relationship attributes (always present, empty object if none) */
	attributes?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze47HardBouncedEmail = {
	/** An email that has hard bounced. */
	email?: string | null;
	/** The time the email hard bounced, formatted as `YYYY-MM-DD HH:MM:SS +0000` (for example, `2019-01-15 12:00:00 +0000`). */
	hard_bounced_at?: string | null;
};

export type BrazeBraze47ListHardBouncesResponse = {
	emails?: Array<BrazeBraze47HardBouncedEmail> | null;
	message?: string | null;
};

export type BrazeBraze48QueryUnsubscribedEmailAddressesResponse = {
	emails?: Array<BrazeBraze48UnsubscribedEmail> | null;
	message?: string | null;
};

export type BrazeBraze48UnsubscribedEmail = {
	/** An email that has been unsubscribed. */
	email?: string | null;
	/** The time the email was unsubscribed in ISO 8601. */
	unsubscribed_at?: string | null;
};

export type BrazeBraze4CatalogItemsBulkResponse = {
	message?: string | null;
};

export type BrazeBraze50BlocklistResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze51EmailSubscriptionStatusResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze52RemoveHardBouncesResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze53RemoveSpamResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze54EventsListResponse = {
	/** Status of the export. Returns `success` when completed without errors. */
	message?: string | null;
	/** List of custom event names on this page. */
	events?: Array<string> | null;
};

export type BrazeBraze55CampaignAnalyticsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of conversions attributed to the date the campaign was sent. */
		conversions_by_send_time?: number | null;
		/** The number of conversions for the second conversion event attributed to the date the campaign was sent. */
		conversions1_by_send_time?: number | null;
		/** The number of conversions for the third conversion event attributed to the date the campaign was sent. */
		conversions2_by_send_time?: number | null;
		/** The number of conversions for the fourth conversion event attributed to the date the campaign was sent. */
		conversions3_by_send_time?: number | null;
		/** The number of conversions. */
		conversions?: number | null;
		/** The number of conversions for the second conversion event. */
		conversions1?: number | null;
		/** The number of conversions for the third conversion event. */
		conversions2?: number | null;
		/** The number of conversions for the fourth conversion event. */
		conversions3?: number | null;
		/** The number of unique recipients. */
		unique_recipients?: number | null;
		/** The number of dollars of revenue (USD). */
		revenue?: number | null;
		/** Stats for each message type in the campaign, keyed by message type. All push message types have the same statistics as `android_push`. */
		messages?: {
			ios_push?: Array<BrazeBraze55PushMessageStats> | null;
			android_push?: Array<BrazeBraze55PushMessageStats> | null;
			kindle_push?: Array<BrazeBraze55PushMessageStats> | null;
			web_push?: Array<BrazeBraze55PushMessageStats> | null;
			webhook?: Array<{
				/** The variation API identifier. */
				variation_api_id?: string | null;
				/** The number of sends. */
				sent?: number | null;
				/** The number of errors. */
				errors?: number | null;
			}> | null;
			email?: Array<{
				/** The variation API identifier. */
				variation_api_id?: string | null;
				/** The number of sends. */
				sent?: number | null;
				/** The number of opens. */
				opens?: number | null;
				/** The number of unique opens. */
				unique_opens?: number | null;
				/** The number of clicks. */
				clicks?: number | null;
				/** The number of unique clicks. */
				unique_clicks?: number | null;
				/** The number of unsubscribes. */
				unsubscribes?: number | null;
				/** The number of bounces. */
				bounces?: number | null;
				/** The number of messages delivered. */
				delivered?: number | null;
				/** The number of messages reported as spam. */
				reported_spam?: number | null;
			}> | null;
			sms?: Array<{
				/** The variation API identifier. */
				variation_api_id?: string | null;
				/** The number of sends. */
				sent?: number | null;
				/** The number of messages sent to the carrier. */
				sent_to_carrier?: number | null;
				/** The number of delivered messages. */
				delivered?: number | null;
				/** The number of rejected messages. */
				rejected?: number | null;
				/** The number of failed deliveries. */
				delivery_failed?: number | null;
				/** The number of clicks on shortened links. */
				clicks?: number | null;
				/** The number of opt outs. */
				opt_out?: number | null;
				/** The number of help messages received. */
				help?: number | null;
			}> | null;
			whats_app?: Array<{
				/** The variation API identifier. */
				variation_api_id?: string | null;
				/** The number of sends. */
				sent?: number | null;
				/** The number of delivered messages. */
				delivered?: number | null;
				/** The number of failed deliveries. */
				failed?: number | null;
				/** The number of opened messages. */
				read?: number | null;
			}> | null;
			content_cards?: Array<{
				/** The variation API identifier. */
				variation_api_id?: string | null;
				/** The number of sends. */
				sent?: number | null;
				/** The number of total clicks. */
				total_clicks?: number | null;
				/** The number of total dismissals. */
				total_dismissals?: number | null;
				/** The number of total impressions. */
				total_impressions?: number | null;
				/** The number of unique clicks. */
				unique_clicks?: number | null;
				/** The number of unique dismissals. */
				unique_dismissals?: number | null;
				/** The number of unique impressions. */
				unique_impressions?: number | null;
			}> | null;
			/** Stats for each in-app message variation. */
			trigger_in_app_message?: Array<BrazeBraze55InAppMessageVariationStats> | null;
		} | null;
	}> | null;
};

export type BrazeBraze55InAppMessageVariationStats = {
	/** The variation name. */
	variation_name?: string | null;
	/** The number of impressions. */
	impressions?: number | null;
	/** The number of clicks. */
	clicks?: number | null;
	/** The number of first button clicks. */
	first_button_clicks?: number | null;
	/** The number of second button clicks. */
	second_button_clicks?: number | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of unique recipients. */
	unique_recipients?: number | null;
	/** The number of conversions. */
	conversions?: number | null;
	/** The number of conversions attributed to the date the campaign was sent. */
	conversions_by_send_time?: number | null;
	/** The number of conversions for the second conversion event. */
	conversions1?: number | null;
	/** The number of conversions for the second conversion event attributed to the date the campaign was sent. */
	conversions1_by_send_time?: number | null;
	/** The number of conversions for the third conversion event. */
	conversions2?: number | null;
	/** The number of conversions for the third conversion event attributed to the date the campaign was sent. */
	conversions2_by_send_time?: number | null;
	/** The number of conversions for the fourth conversion event. */
	conversions3?: number | null;
	/** The number of conversions for the fourth conversion event attributed to the date the campaign was sent. */
	conversions3_by_send_time?: number | null;
	/** The number of enrolled users. */
	enrolled?: number | null;
};

export type BrazeBraze55PushMessageStats = {
	/** The variation API identifier. */
	variation_api_id?: string | null;
	/** The number of sends. */
	sent?: number | null;
	/** The number of direct opens. */
	direct_opens?: number | null;
	/** The number of total opens. */
	total_opens?: number | null;
	/** The number of bounces. */
	bounces?: number | null;
	/** The number of body clicks. */
	body_clicks?: number | null;
};

export type BrazeBraze56CampaignDetailsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	/** The campaign's internal object identifier. This is different from the campaign API identifier that you pass as `campaign_id`. */
	id?: string | null;
	/** The date created as ISO 8601 date. */
	created_at?: string | null;
	/** The date last updated as ISO 8601 date. */
	updated_at?: string | null;
	/** Whether this campaign is archived. */
	archived?: boolean | null;
	/** Whether this campaign is a draft. */
	draft?: boolean | null;
	/** Whether this campaign is active or not. */
	enabled?: boolean | null;
	/** Whether this campaign has a post-launch draft. */
	has_post_launch_draft?: boolean | null;
	/** The campaign name. */
	name?: string | null;
	/** The campaign description. */
	description?: string | null;
	/** The type of scheduling action. */
	schedule_type?: string | null;
	/** The list of channels to send via. */
	channels?: Array<string> | null;
	/** The date and hour of first sent as ISO 8601 date. */
	first_sent?: string | null;
	/** The date and hour of last sent as ISO 8601 date. */
	last_sent?: string | null;
	/** The tag names associated with the campaign. */
	tags?: Array<string> | null;
	/** The names of the Teams associated with the campaign. */
	teams?: Array<string> | null;
	/** The messages in the campaign, keyed by message variation ID (`message_variation_id`, the actual ID of the message variation). The `messages` response will contain information about each message. The following includes example message responses for each channel: */
	messages?: Record<string, BrazeBraze56CampaignMessage> | null;
	/** The conversion event behaviors assigned to the campaign, see the following conversions behavior section. The `conversion_behaviors` array contains information about each conversion event behavior set for the campaign. These behaviors are in order as set by the campaign. For example, Conversion… */
	conversion_behaviors?: Array<BrazeBraze56ConversionBehavior> | null;
};

export type BrazeBraze56CampaignMessage =
	| BrazeBraze56ContentCardsMessage
	| BrazeBraze56EmailMessage
	| BrazeBraze56SurveyInAppMessage
	| BrazeBraze56InAppMessage
	| BrazeBraze56PushMessage
	| BrazeBraze56SmsMessage
	| BrazeBraze56WebhookMessage
	| BrazeBraze56WhatsAppTemplateMessage
	| BrazeBraze56WhatsAppResponseMessage
	| BrazeBraze56ControlMessage;

export type BrazeBraze56ContentCardsMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The name of variant. */
	name?: string | null;
	/** Any key-value pairs provided; only present if at least one key-value pair has been set. */
	extras?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze56ControlMessage = {
	/** The description of the channel that the control is for. */
	channel?: string | null;
	type?: string | null;
};

export type BrazeBraze56ConversionBehavior =
	| {
			type?: string | null;
			/** The number of seconds during which the user can convert on this event, such as 86400, which is 24 hours. */
			window?: number | null;
	  }
	| {
			type?: string | null;
			/** The number of seconds during which the user can convert on this event, such as 86400, which is 24 hours. */
			window?: number | null;
			/** The name of the product, such as "Feline Body Armor". */
			product?: string | null;
	  }
	| {
			type?: string | null;
			/** The number of seconds during which the user can convert on this event, such as 86400, which is 24 hours. */
			window?: number | null;
			/** The name of the event, such as "Used Feline Body Armor". */
			custom_event_name?: string | null;
	  }
	| {
			type?: string | null;
			/** The number of seconds during which the user can convert on this event, such as 86400, which is 24 hours. */
			window?: number | null;
			/** Array of app ids, such as ["12345", "67890"], or `null` if "Track sessions for any app" is selected in the UI. */
			app_ids?: Array<string> | null;
	  };

export type BrazeBraze56EmailMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The name of the variant. */
	name?: string | null;
	/** The email extras. */
	extras?: Record<string, BrazeJsonValue> | null;
	/** The subject. */
	subject?: string | null;
	/** The HTML body. */
	body?: string | null;
	/** The from address and display name. */
	from?: string | null;
	/** The reply-to for message, if different than "from" address. */
	reply_to?: string | null;
	/** The name of the email. */
	title?: string | null;
	/** The AMP HTML body. */
	amp_body?: string | null;
	/** The preheader. */
	preheader?: string | null;
	/** The custom plain text. */
	custom_plain_text?: string | null;
	/** Whether there should be inline CSS. */
	should_inline_css?: boolean | null;
	/** Whether there should be a whitespace header. */
	should_whitespace_preheader?: boolean | null;
	/** List of email headers. */
	headers?: Record<string, BrazeJsonValue> | null;
};

/** The response format depends on the type of in-app message. Survey in-app messages return `type` and `data` fields. Other in-app message types (slideup, modal, and fullscreen) return `name`, `message`, and `extras` fields. */
export type BrazeBraze56InAppMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The name of the variant. */
	name?: string | null;
	/** The body text. */
	message?: string | null;
	/** Any key-value pairs provided; only present if at least one key-value pair has been set. */
	extras?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze56PushMessage = {
	/** The description of the channel, such as "ios_push" or "android_push". */
	channel?: string | null;
	/** The name of the variant. */
	name?: string | null;
	/** The alert body text. */
	alert?: string | null;
	/** Any key-value pairs provided. */
	extras?: Record<string, BrazeJsonValue> | null;
	/** The alert title text. */
	title?: string | null;
	/** Action link from click. */
	action?: string | null;
	/** The image URL for an Android notification image, an iOS notification image, or a Web push icon image. */
	image_url?: string | null;
	/** The web notification image URL for Android Chrome and Windows web push actions; null in other cases. */
	large_image_url?: string | null;
};

export type BrazeBraze56SmsMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The payload body. */
	body?: string | null;
	/** The list of numbers associated with the subscription group. */
	from?: Array<string> | null;
	/** The API id of the subscription group targeted in the SMS message. */
	subscription_group_id?: string | null;
};

/** The response format depends on the type of in-app message. Survey in-app messages return `type` and `data` fields. Other in-app message types (slideup, modal, and fullscreen) return `name`, `message`, and `extras` fields. */
export type BrazeBraze56SurveyInAppMessage = {
	/** The description of in-app message type, such as "survey". */
	type?: string | null;
	data?: {
		pages?: Array<{
			header?: {
				/** The display text for the header of the survey. */
				text?: string | null;
			} | null;
			choices?: Array<{
				/** The choice identifier. */
				choice_id?: string | null;
				/** The display text. */
				text?: string | null;
				/** The custom attribute key. */
				custom_attribute_key?: string | null;
				/** The custom attribute value. */
				custom_attribute_value?: string | null;
				/** Deleted from live campaign. */
				deleted?: boolean | null;
			}> | null;
		}> | null;
	} | null;
};

export type BrazeBraze56WebhookMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The URL for webhook. */
	url?: string | null;
	/** The payload body. */
	body?: string | null;
	/** The body content type. */
	type?: string | null;
	/** The specified request headers. */
	headers?: Record<string, BrazeJsonValue> | null;
	/** The HTTP method, either POST or GET. */
	method?: string | null;
};

export type BrazeBraze56WhatsAppResponseMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The API ID of the subscription group selected in the WhatsApp message. */
	subscription_group_id?: string | null;
	/** List of strings of the numbers associated with the subscription group. */
	from?: Array<string> | null;
	/** The name of the WhatsApp template being sent (text or media or quick-reply). */
	layout?: string | null;
	/** The text, if present, of the header of the message being sent. */
	header_text?: string | null;
	/** The text, if present, of the body of the message being sent. */
	body_text?: string | null;
	/** The text, if present, of the footer of the message being sent. */
	footer_text?: string | null;
	/** List of button objects in the message being sent. */
	buttons?: Array<{
		/** The text of the button. */
		text?: string | null;
	}> | null;
};

export type BrazeBraze56WhatsAppTemplateMessage = {
	/** The channel type of the message. */
	channel?: string | null;
	/** The API ID of the subscription group selected in the WhatsApp message. */
	subscription_group_id?: string | null;
	/** The list of strings of the numbers associated with the subscription group. */
	from?: Array<string> | null;
	/** The name of the WhatsApp template being sent. */
	template_name?: string | null;
	/** The language code of the WhatsApp template being sent. */
	template_language_code?: string | null;
	/** The list of strings, if present, of Liquid variables being inserted into header of WhatsApp template being sent. */
	header_variables?: Array<string> | null;
	/** The list of strings, if present, of Liquid variables being inserted into body of WhatsApp template being sent. */
	body_variables?: Array<string> | null;
	/** The list of strings, if present, of Liquid variables being inserted into buttons of WhatsApp template being sent. */
	button_variables?: Array<string> | null;
};

export type BrazeBraze57CampaignListItem = {
	/** The Campaign API identifier. */
	id?: string | null;
	/** The last edited time for the message, as an ISO 8601 string. */
	last_edited?: string | null;
	/** The campaign name. */
	name?: string | null;
	/** Whether the campaign is an API campaign. */
	is_api_campaign?: boolean | null;
	/** The tag names associated with the campaign formatted as strings. */
	tags?: Array<string> | null;
};

export type BrazeBraze57CampaignsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	campaigns?: Array<BrazeBraze57CampaignListItem> | null;
};

export type BrazeBraze58DailySendStats = {
	/** The date as ISO 8601 date. */
	time?: string | null;
	/** Stats for each message type in the send, keyed by message type. */
	messages?: {
		ios_push?: Array<BrazeBraze58SendVariationStats> | null;
	} | null;
	conversions_by_send_time?: number | null;
	conversions1_by_send_time?: number | null;
	conversions2_by_send_time?: number | null;
	conversions3_by_send_time?: number | null;
	conversions?: number | null;
	conversions1?: number | null;
	conversions2?: number | null;
	conversions3?: number | null;
	unique_recipients?: number | null;
	revenue?: number | null;
};

export type BrazeBraze58SendAnalyticsResponse = {
	data?: Array<BrazeBraze58DailySendStats> | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze58SendVariationStats = {
	/** Variation name. */
	variation_name?: string | null;
	/** The number of sends. */
	sent?: number | null;
	/** The number of messages successfully delivered. */
	delivered?: number | null;
	/** The number of undelivered. */
	undelivered?: number | null;
	/** The number of rejected. */
	delivery_failed?: number | null;
	/** The number of direct opens. */
	direct_opens?: number | null;
	/** The number of total opens. */
	total_opens?: number | null;
	/** The number of bounces. */
	bounces?: number | null;
	/** The number of body clicks. */
	body_clicks?: number | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of unique recipients at the campaign-level. */
	unique_recipients?: number | null;
	/** The number of conversions. */
	conversions?: number | null;
	/** The number of conversions attributed to the date the campaign was sent. */
	conversions_by_send_time?: number | null;
	/** The number of conversions for the second conversion event. */
	conversions1?: number | null;
	/** The number of conversions for the second conversion event attributed to the date the campaign was sent. */
	conversions1_by_send_time?: number | null;
	/** The number of conversions for the third conversion event. */
	conversions2?: number | null;
	/** The number of conversions for the third conversion event attributed to the date the campaign was sent. */
	conversions2_by_send_time?: number | null;
	/** The number of conversions for the fourth conversion event. */
	conversions3?: number | null;
	/** The number of conversions for the fourth, conversion event attributed to the date the campaign was sent. */
	conversions3_by_send_time?: number | null;
};

export type BrazeBraze59CanvasAnalyticsResponse = {
	data?: {
		/** The Canvas name. */
		name?: string | null;
		/** Stats for each date in the series. */
		stats?: Array<{
			/** The date as ISO 8601 date. */
			time?: string | null;
			total_stats?: {
				/** The number of dollars of revenue (USD). */
				revenue?: number | null;
				/** The number of conversions. */
				conversions?: number | null;
				/** The number of conversions for the conversion event by entry time. */
				conversions_by_entry_time?: number | null;
				/** The number of entries. */
				entries?: number | null;
			} | null;
			/** Optional. Stats for each variant, keyed by the API identifier for the variant. See `include_variant_breakdown`. */
			variant_stats?: Record<string, BrazeBraze59CanvasVariantStats> | null;
			/** Optional. Stats for each step, keyed by the API identifier for the step. See `include_step_breakdown`. */
			step_stats?: Record<string, BrazeBraze59CanvasStepStats> | null;
		}> | null;
	} | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze59CanvasStepStats = {
	/** The name of step. */
	name?: string | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of conversions. */
	conversions?: number | null;
	/** The number of conversions for the conversion event by entry time. */
	conversions_by_entry_time?: number | null;
	/** Message stats for the step, keyed by channel. The response can include more channels and more stats than shown. */
	messages?: {
		email?: Array<{
			/** The number of sends. */
			sent?: number | null;
			/** The number of opens. */
			opens?: number | null;
			/** The number of unique opens. */
			unique_opens?: number | null;
			/** The number of clicks. */
			clicks?: number | null;
		}> | null;
		sms?: Array<{
			/** The number of sends. */
			sent?: number | null;
			/** The number of messages sent to the carrier. */
			sent_to_carrier?: number | null;
			/** The number of delivered messages. */
			delivered?: number | null;
			/** The number of rejected messages. */
			rejected?: number | null;
			/** The number of failed deliveries. */
			delivery_failed?: number | null;
			/** The number of clicks on shortened links. */
			clicks?: number | null;
			/** The number of opt outs. */
			opt_out?: number | null;
			/** The number of help messages received. */
			help?: number | null;
		}> | null;
	} | null;
};

export type BrazeBraze59CanvasVariantStats = {
	/** The name of variant. */
	name?: string | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of conversions. */
	conversions?: number | null;
	/** The number of conversions for the conversion event by entry time. */
	conversions_by_entry_time?: number | null;
	/** The number of entries. */
	entries?: number | null;
};

export type BrazeBraze5CreateCatalogItemsBulkResponse = {
	message?: string | null;
};

/** Conversion fields for the second, third, and fourth conversion events. Fifth and later events follow the same pattern. */
export type BrazeBraze60AdditionalConversionStats = {
	/** The number of conversions for the second conversion event. */
	conversions1?: number | null;
	/** The number of conversions for the second conversion event by entry time. */
	conversions1_by_entry_time?: number | null;
	/** The number of conversions for the third conversion event. */
	conversions2?: number | null;
	/** The number of conversions for the third conversion event by entry time. */
	conversions2_by_entry_time?: number | null;
	/** The number of conversions for the fourth conversion event. */
	conversions3?: number | null;
	/** The number of conversions for the fourth conversion event by entry time. */
	conversions3_by_entry_time?: number | null;
};

export type BrazeBraze60CanvasAnalyticsSummaryResponse = {
	data?: {
		/** The Canvas name. */
		name?: string | null;
		total_stats?: BrazeBraze60CanvasSummaryTotalStats | null;
		/** Optional. Stats for each variant, keyed by the API identifier for the variant. See `include_variant_breakdown`. */
		variant_stats?: Record<
			string,
			BrazeBraze60CanvasSummaryVariantStats
		> | null;
		/** Optional. Stats for each step, keyed by the API identifier for the step. See `include_step_breakdown`. */
		step_stats?: Record<string, BrazeBraze60CanvasSummaryStepStats> | null;
	} | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze60CanvasSummaryStepStats = {
	/** The name of the step. */
	name?: string | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of conversions for the primary conversion event. */
	conversions?: number | null;
	/** The number of conversions for the conversion event by entry time. With multiple conversion events, this is the number of conversions for the primary conversion event by entry time. */
	conversions_by_entry_time?: number | null;
	/** Message stats for the step, keyed by name of channel. The response can include more channels than shown. */
	messages?: {
		android_push?: Array<{
			/** The number of sends. */
			sent?: number | null;
			/** The number of opens. */
			opens?: number | null;
			/** The total number of opens (includes both direct opens and influenced opens). **Important:** **`influenced_opens` field:** In the API response, the `influenced_opens` field represents the total number of opens (both direct and influenced opens combined). In the Braze dashboard, 'influenced opens'… */
			influenced_opens?: number | null;
			/** The number of bounces. */
			bounces?: number | null;
		}> | null;
	} | null;
} & BrazeBraze60AdditionalConversionStats;

export type BrazeBraze60CanvasSummaryTotalStats = {
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of entries. */
	entries?: number | null;
	/** The number of conversions for the primary conversion event. */
	conversions?: number | null;
	/** The number of conversions for the conversion event by entry time. With multiple conversion events, this is the number of conversions for the primary conversion event by entry time. */
	conversions_by_entry_time?: number | null;
} & BrazeBraze60AdditionalConversionStats;

export type BrazeBraze60CanvasSummaryVariantStats = {
	/** The name of the variant. */
	name?: string | null;
	/** The number of dollars of revenue (USD). */
	revenue?: number | null;
	/** The number of conversions for the primary conversion event. */
	conversions?: number | null;
	/** The number of conversions for the primary conversion event by entry time. */
	conversions_by_entry_time?: number | null;
	/** The number of entries. */
	entries?: number | null;
} & BrazeBraze60AdditionalConversionStats;

export type BrazeBraze61CanvasDetailsResponse = {
	/** The date created as ISO 8601 date. */
	created_at?: string | null;
	/** The date updated as ISO 8601 date. */
	updated_at?: string | null;
	/** The Canvas name. */
	name?: string | null;
	/** The Canvas description. */
	description?: string | null;
	/** Whether this Canvas is archived. */
	archived?: boolean | null;
	/** Whether this Canvas is a draft. */
	draft?: boolean | null;
	/** Whether this Canvas is active or not. */
	enabled?: boolean | null;
	/** Whether this Canvas has a post-launch draft. */
	has_post_launch_draft?: boolean | null;
	/** The type of scheduling action. */
	schedule_type?: string | null;
	/** The date of first entry as ISO 8601 date. */
	first_entry?: string | null;
	/** The date of last entry as ISO 8601 date. */
	last_entry?: string | null;
	/** Step channels used with Canvas. */
	channels?: Array<string> | null;
	variants?: Array<BrazeBraze61CanvasVariant> | null;
	/** The tag names associated with the Canvas. */
	tags?: Array<string> | null;
	/** The names of the Teams associated with the Canvas. */
	teams?: Array<string> | null;
	steps?: Array<BrazeBraze61CanvasStep> | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze61CanvasNextPath = {
	/** The name of the path: - For Decision Splits, this property should evaluate to "Yes" or "No". - For Audience Path and Action Paths, this property should evaluate to the group name. - For Experiment Paths, this property should evaluate to the path name. - For other steps, this property should… */
	name?: string | null;
	/** IDs for next steps that are full steps or Message steps. */
	next_step_id?: string | null;
};

export type BrazeBraze61CanvasStep = {
	/** The name of step. */
	name?: string | null;
	/** The type of Canvas component. */
	type?: string | null;
	/** The API identifier of the step. */
	id?: string | null;
	/** IDs for next steps that are full steps or Message steps. */
	next_step_ids?: Array<string> | null;
	/** The paths out of this step, as an array of `{name, next_step_id}` objects. */
	next_paths?: Array<BrazeBraze61CanvasNextPath> | null;
	/** The channels used in step. */
	channels?: Array<string> | null;
	/** The messages in this step, keyed by message variation ID (`message_variation_id`, the actual ID of the message variation). */
	messages?: Record<string, BrazeBraze61CanvasStepMessage> | null;
};

/** Channel-specific fields for this message. See the Campaign Details endpoint API Response for example message responses. */
export type BrazeBraze61CanvasStepMessage = {
	/** The channel type of the message (for example, "email"). */
	channel?: string | null;
	/** Whether the message has translatable content (only present if `include_has_translatable_content` is true); `true` if locales are configured and the message contains at least one translation tag; `false` if no locales are configured or no translation tags detected; `null` if detection could not… */
	has_translatable_content?: boolean | null;
};

export type BrazeBraze61CanvasVariant = {
	/** The name of variant. */
	name?: string | null;
	/** The API identifier of the variant. */
	id?: string | null;
	/** The API identifiers for first steps in variant. */
	first_step_ids?: Array<string> | null;
	/** The API identifier of first step in variant (deprecated in November 2017, only included if the variant has only one first step). */
	first_step_id?: string | null;
};

export type BrazeBraze62CanvasesResponse = {
	canvases?: Array<{
		/** The Canvas API identifier. */
		id?: string | null;
		/** The last edited time for the message, as an ISO 8601 string. */
		last_edited?: string | null;
		/** The Canvas name. */
		name?: string | null;
		/** The tag names associated with the Canvas formatted as strings. */
		tags?: Array<string> | null;
		/** The status of the Canvas. One of `active`, `stopped`, `draft`, or `archived`. */
		status?: string | null;
	}> | null;
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze63CustomAttribute = {
	/** The maximum array length, or null if not applicable. */
	array_length?: number | null;
	/** The data type. */
	data_type?: string | null;
	/** The attribute description. */
	description?: string | null;
	/** The attribute name. */
	name?: string | null;
	/** The attribute status. */
	status?: string | null;
	/** The tag names associated with the attribute formatted as strings. */
	tag_names?: Array<string> | null;
};

export type BrazeBraze63CustomAttributesResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	attributes?: Array<BrazeBraze63CustomAttribute> | null;
	/** Cursor from the Link header, or null on the last page. */
	nextCursor: string | null;
};

export type BrazeBraze64CustomEventDataPoint = {
	/** The point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day". */
	time?: string | null;
	/** The number of occurrences of provided custom event. */
	count?: number | null;
};

export type BrazeBraze64CustomEventsAnalyticsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<BrazeBraze64CustomEventDataPoint> | null;
};

export type BrazeBraze65CustomEvent = {
	/** The event name. */
	name?: string | null;
	/** The event description. */
	description?: string | null;
	/** The analytics report inclusion. */
	included_in_analytics_report?: boolean | null;
	/** The event status. */
	status?: string | null;
	/** The tag names associated with the event formatted as strings. */
	tag_names?: Array<string> | null;
};

export type BrazeBraze65CustomEventsDataResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	events?: Array<BrazeBraze65CustomEvent> | null;
	/** Cursor from the Link header, or null on the last page. */
	nextCursor: string | null;
};

export type BrazeBraze66KpiDailyNewUsersDateResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of daily new users. */
		new_users?: number | null;
	}> | null;
};

export type BrazeBraze67KpiDauDateResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of daily active users. */
		dau?: number | null;
	}> | null;
};

export type BrazeBraze68KpiMau30DaysResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of monthly active users. */
		mau?: number | null;
	}> | null;
};

export type BrazeBraze69KpiUninstallsDateResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of uninstalls. */
		uninstalls?: number | null;
	}> | null;
};

export type BrazeBraze6UpdateCatalogItemsResponse = {
	message?: string | null;
};

export type BrazeBraze70NumberOfPurchasesResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** The number of items purchased in the time period. */
		purchase_quantity?: number | null;
	}> | null;
};

export type BrazeBraze71RevenueSeriesResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** The date as ISO 8601 date. */
		time?: string | null;
		/** Amount of revenue for the time period. */
		revenue?: number | null;
	}> | null;
};

export type BrazeBraze72Segment = {
	/** The Segment API identifier. */
	id?: string | null;
	/** Segment name. */
	name?: string | null;
	/** Whether the segment has analytics tracking enabled. */
	analytics_tracking_enabled?: boolean | null;
	/** The tag names associated with the segment formatted as strings. */
	tags?: Array<string> | null;
};

export type BrazeBraze72SegmentResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	segments?: Array<BrazeBraze72Segment> | null;
};

export type BrazeBraze73SegmentAnalyticsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<BrazeBraze73SegmentSizeDataPoint> | null;
};

export type BrazeBraze73SegmentSizeDataPoint = {
	/** The date as ISO 8601 date. */
	time?: string | null;
	/** The size of the segment on that date. */
	size?: number | null;
};

export type BrazeBraze74SegmentDetailsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	/** The date created as ISO 8601 date. */
	created_at?: string | null;
	/** The date last updated as ISO 8601 date. */
	updated_at?: string | null;
	/** The segment name. */
	name?: string | null;
	/** A human-readable description of filters. */
	description?: string | null;
	/** The segment description. */
	text_description?: string | null;
	/** The tag names associated with the segment formatted as strings. */
	tags?: Array<string> | null;
	/** The names of the Teams associated with the campaign. */
	teams?: Array<string> | null;
	/** The latest estimated number of users in the segment, or `null` if Braze hasn't computed a size for the segment yet. For large workspaces, this value can be estimated from a sample of users. Braze computes this value asynchronously after a segment is created or its audience changes, and refreshes… */
	estimated_size?: number | null;
	/** The time Braze last computed `estimated_size`, in ISO 8601 format, or `null` if Braze hasn't computed a size for the segment yet. */
	estimated_size_updated_at?: string | null;
	/** The segment's filters, as a tree of `AND` and `OR` conditions that use connected audience filter keys. Returns `{}` when the segment has no filters. This object uses the same format as the [connected audience object]({{site.baseurl}}/api/objects_filters/connected_audience), so you can pass it… */
	filters?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze75CancelExportResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze76SessionsAnalyticsResponse = {
	/** Returns 'success' when the request completes without errors. */
	message?: string | null;
	data?: Array<{
		/** Point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day". */
		time?: string | null;
		/** The number of sessions in the time period. */
		sessions?: number | null;
	}> | null;
};

export type BrazeBraze77UsersGlobalControlGroupResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
	/** The prefix of the exported file names, used to locate the export output, for example, `bb8e2a91-c4aa-478b-b3f2-a4ee91731ad1-1464728599`. Braze uses it as the filename prefix for the JSON files produced by this export. */
	object_prefix?: string | null;
	/** The URL the export can be downloaded from. Null when the workspace hosts its own exports, in which case the files are written to your own storage. */
	url?: string | null;
};

export type BrazeBraze78UsersSegmentResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
	/** The prefix of the exported file names, used to locate the export output, for example, `bb8e2a91-c4aa-478b-b3f2-a4ee91731ad1-1464728599`. Braze uses it as the filename prefix for the JSON files produced by this export. */
	object_prefix?: string | null;
	/** The URL the export can be downloaded from. Null when the workspace hosts its own exports, in which case the files are written to your own storage. */
	url?: string | null;
};

export type BrazeBraze79DuplicateCampaignsResponse = {
	/** The campaign identifier of the duplicate campaign. See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
	campaign_id?: string | null;
};

export type BrazeBraze7CatalogItemResponse = {
	message?: string | null;
};

export type BrazeBraze80DuplicateCanvasesResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze81MessagesScheduledResponse = {
	/** The campaigns and Canvases scheduled to send before the requested end time. */
	scheduled_broadcasts?: Array<BrazeBraze81ScheduledBroadcast> | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze81ScheduledBroadcast = {
	/** The name of the scheduled broadcast, which is the name of the campaign or Canvas. */
	name?: string | null;
	/** The Canvas or campaign identifier. */
	id?: string | null;
	/** The broadcast type either Canvas or Campaign, indicating whether the scheduled broadcast is a campaign or a Canvas. */
	type?: string | null;
	/** The tag names associated with the campaign or Canvas, as an array of tag names formatted as strings. */
	tags?: Array<string> | null;
	/** The next send time formatted in ISO 8601, may also include time zone if not local/intelligent delivery. */
	next_send_time?: string | null;
	/** The schedule type, either `local_time_zones`, `intelligent_delivery` or the name of your company's time zone. */
	schedule_type?: string | null;
};

export type BrazeBraze82DeleteScheduledMessagesResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze83DeleteScheduledTriggeredCanvasesResponse = {
	/** Included when the Canvas is archived or paused. */
	notice?: string | null;
	message?: string | null;
};

export type BrazeBraze84DeleteScheduledTriggeredMessagesResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
	/** The send identifier, returned when `send_id` was included in the request. */
	send_id?: string | null;
	/** A warning returned when the campaign is archived or paused, in which case trigger requests have no effect until it is unarchived or resumed. */
	notice?: string | null;
};

export type BrazeBraze85ScheduleMessagesResponse = {
	/** The dispatch identifier. */
	dispatch_id?: string | null;
	/** The schedule identifier. Save this identifier to update or delete the scheduled message later. */
	schedule_id?: string | null;
	/** The send identifier. Included when the request specifies a `campaign_id` and a `send_id`. */
	send_id?: string | null;
	message?: string | null;
};

export type BrazeBraze86ScheduleTriggeredCampaignsResponse = {
	dispatch_id?: string | null;
	/** Save this identifier to update or delete the scheduled campaign later. */
	schedule_id?: string | null;
	/** The send identifier, returned when `send_id` was included in the request. */
	send_id?: string | null;
	/** Included when the campaign is archived or paused. */
	notice?: string | null;
	message?: string | null;
};

export type BrazeBraze87ScheduleTriggeredCanvasesResponse = {
	dispatch_id?: string | null;
	/** Save this identifier to update or delete the scheduled Canvas later. */
	schedule_id?: string | null;
	message?: string | null;
};

export type BrazeBraze88UpdateScheduledMessagesResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

export type BrazeBraze89UpdateScheduledTriggeredCampaignsResponse = {
	/** A warning returned when the campaign is archived or paused, in which case trigger requests have no effect until it is unarchived or resumed. */
	notice?: string | null;
	/** The send identifier, returned when `send_id` was included in the request. */
	send_id?: string | null;
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
};

/** A catalog item and its content. Besides `id`, an item has a property for each field in the catalog. */
export type BrazeBraze8CatalogItem = {
	/** The ID of the catalog item. */
	id?: string | null;
};

export type BrazeBraze8CatalogItemDetailsResponse = {
	/** The requested catalog item. */
	items?: Array<BrazeBraze8CatalogItem> | null;
	message?: string | null;
};

export type BrazeBraze90UpdateScheduledTriggeredCanvasesResponse = {
	/** Included when the Canvas is archived or paused. */
	notice?: string | null;
	message?: string | null;
};

export type BrazeBraze91CreateSendIdsResponse = {
	message?: string | null;
	/** The send identifier. */
	send_id?: string | null;
};

export type BrazeBraze92SendTransactionalMessageResponse = {
	/** A randomly generated unique identifier for this send, used to look up its status at the message status endpoint. */
	dispatch_id?: string | null;
	/** The current status of the message. */
	status?: string | null;
	/** The metadata associated with this send, such as `received_at`, `enqueued_at`, `campaign_api_id`, and `external_send_id`. Fields appear as the send progresses. */
	metadata?: Record<string, BrazeJsonValue> | null;
};

export type BrazeBraze93SendTriggeredCampaignsResponse = {
	/** Returns `success` when the request completes without errors. */
	message?: string | null;
	/** The dispatch identifier for this send, used to correlate the request with message engagement events. */
	dispatch_id?: string | null;
	/** The send identifier, returned when `send_id` was included in the request. */
	send_id?: string | null;
	/** A warning returned when the campaign is archived or paused, in which case trigger requests have no effect until it is unarchived or resumed. */
	notice?: string | null;
};

export type BrazeBraze94SendTriggeredCanvasesResponse = {
	/** Included when the Canvas is archived or paused. */
	notice?: string | null;
	/** Message-sending endpoint responses include the message's `dispatch_id` for reference back to the dispatch of the message. The `dispatch_id` is the ID of the message dispatch (unique ID for each "transmission" sent from the Braze platform). Check out [Dispatch ID… */
	dispatch_id?: string | null;
	message?: string | null;
};

export type BrazeBraze95CreateUrlPreferenceCenterResponse = {
	/** The preference center URL for this user. */
	preference_center_url?: string | null;
};

export type BrazeBraze96ListPreferenceCenterResponse = {
	preference_centers?: Array<BrazeBraze96PreferenceCenterSummary> | null;
};

export type BrazeBraze96PreferenceCenterSummary = {
	/** The name of the preference center. */
	name?: string | null;
	/** The ID for your preference center. */
	preference_center_api_id?: string | null;
	/** When the preference center was created, in ISO 8601 format. */
	created_at?: string | null;
	/** When the preference center was last updated, in ISO 8601 format. */
	updated_at?: string | null;
	/** Whether the preference center is `active` or `draft`. */
	state?: string | null;
};

export type BrazeBraze97LinkTag = {
	rel?: string | null;
	type?: string | null;
	sizes?: string | null;
	color?: string | null;
	href?: string | null;
};

export type BrazeBraze97PreferenceCenterOptions = {
	/** The `content` value of the page's `viewport` meta tag. */
	'meta-viewport-content'?: string | null;
	/** The `<link>` tags, such as a favicon, added to the page. */
	'links-tags'?: Array<BrazeBraze97LinkTag> | null;
};

export type BrazeBraze97ViewDetailsPreferenceCenterResponse = {
	/** The name of the preference center. */
	name?: string | null;
	/** The ID for your preference center. */
	preference_center_api_id?: string | null;
	/** When the preference center was created, in ISO 8601 format. */
	created_at?: string | null;
	/** When the preference center was last updated, in ISO 8601 format. */
	updated_at?: string | null;
	/** The title for the preference center and confirmation pages. */
	preference_center_title?: string | null;
	/** The HTML for the preference center page. */
	preference_center_page_html?: string | null;
	/** The HTML for the confirmation page. */
	confirmation_page_html?: string | null;
	/** The HTML for the redirect page, or `null` if the preference center has none. */
	redirect_page_html?: string | null;
	preference_center_options?: BrazeBraze97PreferenceCenterOptions | null;
	/** Whether the preference center is `active` or `draft`. */
	state?: string | null;
};

export type BrazeBraze98CreatePreferenceCenterResponse = {
	/** The ID for your preference center. */
	preference_center_api_id?: string | null;
	/** The Liquid tag for this preference center. */
	liquid_tag?: string | null;
	/** When the preference center was created, in ISO 8601 format. */
	created_at?: string | null;
	message?: string | null;
};

export type BrazeBraze99UpdatePreferenceCenterResponse = {
	/** The ID for your preference center. */
	preference_center_api_id?: string | null;
	/** When the preference center was created, in ISO 8601 format. */
	created_at?: string | null;
	/** When the preference center was last updated, in ISO 8601 format. */
	updated_at?: string | null;
	message?: string | null;
};

/** A catalog item and its content. Besides `id`, an item has a property for each field in the catalog. */
export type BrazeBraze9CatalogItem = {
	/** The ID of the catalog item. */
	id?: string | null;
};

export type BrazeBraze9CatalogItemsDetailsBulkResponse = {
	/** The catalog items on this page. Each call returns up to 50 items. */
	items?: Array<BrazeBraze9CatalogItem> | null;
	message?: string | null;
	/** Pass this cursor to read the next page. Null on the last page. */
	nextCursor: string | null;
};

export type BrazeOperationInputs = {
	'appGroup.createSdkAuthKey': {
		/** The app API identifier. */
		app_id: string;
		/** The RSA public key string. Must be a valid RSA public key or it will return an error. */
		rsa_public_key_str: string;
		/** Description for the SDK Authentication key. Must contain at least one non-whitespace character. */
		description: string;
		/** If set to `true`, this key will be made the primary SDK Authentication key when it is created. */
		make_primary?: boolean;
	};
	'appGroup.deleteSdkAuthKey': {
		/** The app API identifier. */
		app_id: string;
		/** The ID of the SDK Authentication key to delete, a 24-character hexadecimal string. */
		key_id: string;
	};
	'appGroup.listSdkAuthKeys': {
		/** The app API identifier. */
		app_id: string;
	};
	'appGroup.setPrimarySdkAuthKey': {
		/** The app API identifier. */
		app_id: string;
		/** The ID of the SDK Authentication key to mark as primary, a 24-character hexadecimal string. */
		key_id: string;
	};
	'apps.updatePushCredential': {
		/** The app identifier API key for the app you want to update. Find it in the dashboard under **Settings** > **App Settings**, next to the **API Key** field. For more information, see [App identifier]({{site.baseurl}}/api/identifier_types#app-identifier). */
		app_id: string;
		/** Required\*. The iOS (APNs) credentials. */
		apple?: BrazeBraze0AppleCredentialsInput;
		/** Required\*. The Android (Firebase Cloud Messaging) credentials. */
		firebase?: BrazeBraze0FirebaseCredentialsInput;
		/** Required\*. The Android (Huawei Mobile Services) credentials. */
		huawei?: BrazeBraze0HuaweiCredentialsInput;
		/** Required\*. The Kindle (Amazon Device Messaging) credentials. */
		kindle?: BrazeBraze0KindleCredentialsInput;
	};
	'campaigns.deleteTriggerSchedule': {
		/** The campaign identifier. See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id: string;
		/** The `schedule_id` to delete (obtained from the response to create schedule). */
		schedule_id: string;
	};
	'campaigns.duplicate': {
		/** The campaign identifier. See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id: string;
		/** The name of the resulting campaign. */
		name: string;
		/** The description field for the resulting campaign. */
		description?: string;
		/** The tags for the resulting campaign. These must be existing tags. If you add new tags in the request, they overwrite any tags that were on the original campaign. */
		tag_names?: Array<string>;
	};
	'campaigns.get': {
		/** See [campaign API identifier]({{site.baseurl}}/api/identifier_types/). The `campaign_id` for API campaigns can be found on the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page and the **Campaign Details** page within your dashboard; or you… */
		campaign_id: string;
		/** For messages that have a post-launch draft, setting this to `true` shows any draft changes available. Defaults to `false`. */
		post_launch_draft_version?: boolean;
		/** When set to `true`, the API response includes a `has_translatable_content` field for each message. Defaults to `false`. */
		include_has_translatable_content?: boolean;
	};
	'campaigns.getTranslationsSource': {
		/** The ID of your campaign. */
		campaign_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** A locale UUID to filter the responses. */
		locale_id?: string;
		/** When `true` returns the latest draft version instead of the latest live published version. Defaults to `false` returning the latest live version. */
		post_launch_draft_version?: boolean;
	};
	'campaigns.list': {
		/** The page of campaigns to return, defaults to 0 (returns the first set of up to 100). */
		page?: number;
		/** Whether or not to include archived campaigns, defaults to false. */
		include_archived?: boolean;
		/** - Sort creation time from newest to oldest: pass in the value `desc`. - Sort creation time from oldest to newest: pass in the value `asc`. If `sort_direction` is not included, the default order is oldest to newest. */
		sort_direction?: 'asc' | 'desc';
		/** Filters the results and only returns campaigns that were edited greater than the time provided till now. Format is `yyyy-MM-DDTHH:mm:ss`. */
		'last_edit.time[gt]'?: string;
	};
	'campaigns.listDataSeries': {
		/** See [campaign API identifier]({{site.baseurl}}/api/identifier_types/). The `campaign_id` for API campaigns can be found on the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page and the **Campaign Details** page within your dashboard, or you… */
		campaign_id: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. */
		ending_at?: string;
	};
	'campaigns.listTranslations': {
		/** The ID of your campaign. */
		campaign_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** A locale UUID to filter the responses. */
		locale_id?: string;
		/** When `true` returns the latest draft version instead of the latest live published version. Defaults to `false` returning the latest live version. */
		post_launch_draft_version?: boolean;
	};
	'campaigns.replaceTranslations': {
		/** The ID of your campaign. */
		campaign_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** The ID (UUID) of the locale. */
		locale_id: string;
		/** Object containing the new translations. */
		translation_map: Record<string, string>;
	};
	'campaigns.schedule': {
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types) */
		campaign_id: string;
		/** See [send identifier]({{site.baseurl}}/api/identifier_types). */
		send_id?: string;
		/** See [recipients object]({{site.baseurl}}/api/objects_filters/recipient_object). Including `recipients` will send only to the provided user IDs if they are in the campaign's segment. */
		recipients?: Array<BrazeBraze86CampaignRecipientInput>;
		/** See [connected audience]({{site.baseurl}}/api/objects_filters/connected_audience). Including `audience` will only send to users in the audience. */
		audience?: Record<string, BrazeJsonValue>;
		/** You must set `broadcast` to true when sending a message to an entire segment that a campaign or Canvas targets. This parameter defaults to false (as of August 31, 2017). If `broadcast` is set to true, a `recipients` list cannot be included. However, use caution when setting `broadcast: true`, as… */
		broadcast?: boolean;
		/** Personalization key-value pairs for all users in this send. See [trigger properties]({{site.baseurl}}/api/objects_filters/trigger_properties_object). For any keys that conflict between these trigger properties and those in a Recipients Object, the value from the Recipients Object will be used. */
		trigger_properties?: Record<string, BrazeJsonValue>;
		schedule: BrazeBraze86ScheduleInput;
	};
	'campaigns.sendTrigger': {
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id: string;
		/** See [send identifier]({{site.baseurl}}/api/identifier_types/). */
		send_id?: string;
		/** See [trigger properties]({{site.baseurl}}/api/objects_filters/trigger_properties_object/). Personalization key-value pairs apply to all users in this request. */
		trigger_properties?: Record<string, BrazeJsonValue>;
		/** You must set `broadcast` to true when sending a message to the entire segment configured as the campaign's target audience in the Braze dashboard. This parameter defaults to false (as of August 31, 2017). If `broadcast` is set to true, a `recipients` list cannot be included. However, use caution… */
		broadcast?: boolean;
		/** See [connected audience]({{site.baseurl}}/api/objects_filters/connected_audience/). When you include `audience`, the message is sent only to users who match the defined filters, such as custom attributes and subscription statuses. Including `audience` sends to only users in the audience. */
		audience?: Record<string, BrazeJsonValue>;
		/** See [segment identifier]({{site.baseurl}}/api/identifier_types/#segment-identifier). When you include `segment_id`, the message is sent only to users in the campaign's target audience who are also in this segment. Available for broadcast sends only. Set `broadcast` to true and don't include… */
		segment_id?: string;
		/** See [recipients object]({{site.baseurl}}/api/objects_filters/recipient_object/). If `send_to_existing_only` is `false`, an `attributes` object must be included. You can update a user's subscription group status by including `subscription_groups` in the nested `attributes` object. For more… */
		recipients?: Array<BrazeBraze93CampaignRecipientInput>;
		/** Array of JSON objects that define the files you need attached, defined by `file_name`, `url`, and optionally `basic_auth_credential`. If `broadcast` is set to true, then the `attachments` list cannot be included. Each attachment is defined by `file_name` and `url`, plus an optional… */
		attachments?: Array<BrazeBraze93AttachmentInput>;
	};
	'campaigns.updateTriggerSchedule': {
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types) */
		campaign_id: string;
		/** The `schedule_id` to update (obtained from the response to create a schedule). */
		schedule_id: string;
		schedule: BrazeBraze89ScheduleInput;
	};
	'canvases.deleteTriggerSchedule': {
		/** See [Canvas identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** The `schedule_id` to delete (obtained from the response to create schedule). */
		schedule_id: string;
	};
	'canvases.duplicate': {
		/** The Canvas identifier. See [Canvas identifier](https://www.braze.com/docs/api/identifier_types/). */
		canvas_id: string;
		/** The name of the resulting Canvas. */
		name: string;
		/** The description field for the resulting Canvas. */
		description?: string;
		/** The tags for the resulting Canvas. These must be existing tags. If you add new tags in the request, they overwrite any tags that were on the original Canvas. */
		tag_names?: Array<string>;
	};
	'canvases.get': {
		/** See [Canvas API Identifier]({{site.baseurl}}/api/identifier_types/) */
		canvas_id: string;
		/** For Canvases that have a post-launch draft, setting this to `true` shows any draft changes available. Defaults to `false`. */
		post_launch_draft_version?: boolean;
		/** When set to `true`, the API response includes a `has_translatable_content` field for each message. Defaults to `false`. */
		include_has_translatable_content?: boolean;
	};
	'canvases.getDataSummary': {
		/** See [Canvas API identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** End date for the data export. Defaults to the time of the request. **Important:** **Time zone alignment:** Canvas analytics are aggregated by day in your company's configured time zone in Braze (the same time zone the dashboard uses). The API normalizes `starting_at` and `ending_at` to midnight… */
		ending_at: string;
		/** Start date for the data export. Either `length` or `starting_at` is required. **Important:** **Time zone alignment:** Canvas analytics are aggregated by day in your company's configured time zone in Braze (the same time zone the dashboard uses). The API normalizes `starting_at` and `ending_at`… */
		starting_at?: string;
		/** Maximum number of days before `ending_at` included in the returned series. Must be between 1 and 14 (inclusive). Either `length` or `starting_at` is required. */
		length?: number;
		/** Whether to include variant statistics (defaults to `false`). */
		include_variant_breakdown?: boolean;
		/** Whether to include step statistics (defaults to `false`). */
		include_step_breakdown?: boolean;
		/** Whether to include step statistics for deleted steps (defaults to `false`). */
		include_deleted_step_data?: boolean;
	};
	'canvases.getTranslationsSource': {
		/** The ID of the Canvas. */
		workflow_id: string;
		/** The ID of your Canvas step. */
		step_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** The ID (UUID) of the locale. */
		locale_id?: string;
		/** When `true` returns the latest draft version instead of the latest live published version. Defaults to `false` returning the latest live version. */
		post_launch_draft_version?: boolean;
	};
	'canvases.list': {
		/** The page of Canvases to return, defaults to `0` (returns the first set of up to 100) */
		page?: number;
		/** Whether or not to include archived Canvases, defaults to `false`. */
		include_archived?: boolean;
		/** - Sort creation time from newest to oldest: pass in the value `desc`. - Sort creation time from oldest to newest: pass in the value `asc`. If `sort_direction` is not included, the default order is oldest to newest. */
		sort_direction?: 'desc' | 'asc';
		/** Filters the results and only returns Canvases that were edited greater than the time provided until now. Format is `yyyy-MM-DDTHH:mm:ss`. */
		'last_edit.time[gt]'?: string;
	};
	'canvases.listDataSeries': {
		/** See [Canvas API identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** Date on which the data export should end. Defaults to time of the request. */
		ending_at: string;
		/** Date on which the data export should begin. Either `length` or `starting_at` is required. */
		starting_at?: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 14 (inclusive). Either `length` or `starting_at` is required. */
		length?: number;
		/** Whether or not to include variant statistics (defaults to `false`). */
		include_variant_breakdown?: boolean;
		/** Whether or not to include step statistics (defaults to `false`). */
		include_step_breakdown?: boolean;
		/** Whether or not to include step statistics for deleted steps (defaults to `false`). */
		include_deleted_step_data?: boolean;
	};
	'canvases.listTranslations': {
		/** The ID of the Canvas. */
		workflow_id: string;
		/** The ID of your Canvas step. */
		step_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** The ID (UUID) of the locale. */
		locale_id?: string;
		/** When `true` returns the latest draft version instead of the latest live published version. Defaults to `false` returning the latest live version. */
		post_launch_draft_version?: boolean;
	};
	'canvases.replaceTranslations': {
		/** The ID of the Canvas. */
		workflow_id: string;
		/** The ID of your Canvas step. */
		step_id: string;
		/** The ID of your message variation. */
		message_variation_id: string;
		/** The ID (UUID) of the locale. */
		locale_id: string;
		/** Object containing the new translations. */
		translation_map: Record<string, string>;
	};
	'canvases.schedule': {
		/** See [Canvas identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** See [recipients object]({{site.baseurl}}/api/objects_filters/recipient_object/). Including `recipients` will send only to the provided user IDs if they are in the campaign's segment. */
		recipients?: Array<BrazeBraze87CanvasRecipientInput>;
		/** See [connected audience]({{site.baseurl}}/api/objects_filters/connected_audience/). Including `audience` will only send to users in the audience. */
		audience?: Record<string, BrazeJsonValue>;
		/** You must set `broadcast` to true when sending a message to an entire segment that a campaign or Canvas targets. This parameter defaults to false (as of August 31, 2017). If `broadcast` is set to true, a `recipients` list cannot be included. However, use caution when setting `broadcast: true`, as… */
		broadcast?: boolean;
		/** Personalization key-value pairs for all users in this send. See [Canvas context object]({{site.baseurl}}/user_guide/messaging/canvas/canvas_components/context/). Every workspace also accepts `canvas_entry_properties` for these key-value pairs, at both the request level and the recipient level.… */
		context?: Record<string, BrazeJsonValue>;
		schedule: BrazeBraze87ScheduleInput;
	};
	'canvases.sendTrigger': {
		/** See [Canvas identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** Canvas context properties for all recipients in this request. Personalization key-value pairs apply to every user unless a per-recipient `context` overrides a key. The `context` object can be up to 50 KB. Every workspace also accepts `canvas_entry_properties` for these key-value pairs, at both… */
		context?: Record<string, BrazeJsonValue>;
		/** You must set `broadcast` to true when sending a message to the entire segment configured as the Canvas's target audience in the Braze dashboard. This parameter defaults to false (as of August 31, 2017). If `broadcast` is set to true, a `recipients` list cannot be included. However, use caution… */
		broadcast?: boolean;
		/** See [Connected audience]({{site.baseurl}}/api/objects_filters/connected_audience/). When you include `audience`, the message is sent only to users who match the defined filters, such as custom attributes and subscription statuses. */
		audience?: Record<string, BrazeJsonValue>;
		/** See [Segment identifier]({{site.baseurl}}/api/identifier_types/#segment-identifier). When you include `segment_id`, the message is sent only to members of that segment who also match the Canvas's target audience in the Braze dashboard. You can combine `segment_id` with `audience`; the message is… */
		segment_id?: string;
		/** See [Recipients object]({{site.baseurl}}/api/objects_filters/recipient_object/). If `send_to_existing_only` is `false`, an `attributes` object must be included on the recipient. You can update a user's subscription group status by including `subscription_groups` in the nested `attributes`… */
		recipients?: Array<BrazeBraze94CanvasRecipientInput>;
	};
	'canvases.updateTriggerSchedule': {
		/** See [Canvas identifier]({{site.baseurl}}/api/identifier_types/). */
		canvas_id: string;
		/** The `schedule_id` to update (obtained from the response to create schedule). */
		schedule_id: string;
		schedule: BrazeBraze90ScheduleInput;
	};
	'catalogItems.create': {
		/** Name of the catalog. */
		catalog_name: string;
		/** The ID of the catalog item. */
		item_id: string;
		/** An array that contains item objects. The item objects should contain all of the fields in the catalog except for the `id` field. Only one item object is allowed per request. */
		items: Array<BrazeBraze11CatalogItemInput>;
	};
	'catalogItems.createMany': {
		/** Name of the catalog. */
		catalog_name: string;
		/** An array that contains item objects. The item objects should contain all of the fields in the catalog. Up to 50 item objects are allowed per request. */
		items: Array<BrazeBraze5CatalogItemInput>;
	};
	'catalogItems.delete': {
		/** Name of the catalog. */
		catalog_name: string;
		/** The ID of the catalog item. */
		item_id: string;
	};
	'catalogItems.deleteMany': {
		/** Name of the catalog. */
		catalog_name: string;
		/** An array that contains item objects. The item objects should contain an `id` referencing the items Braze should delete. Up to 50 item objects are allowed per request. */
		items: Array<BrazeBraze3CatalogItemToDeleteInput>;
	};
	'catalogItems.get': {
		/** Name of the catalog. */
		catalog_name: string;
		/** The ID of the catalog item. */
		item_id: string;
	};
	'catalogItems.list': {
		/** Name of the catalog. */
		catalog_name: string;
		/** Determines the pagination of the catalog items. Omit `cursor` to get the first page. To get another page, use the `cursor` from the `Link` header of a previous response. */
		cursor?: string;
	};
	'catalogItems.replace': {
		/** Name of the catalog. */
		catalog_name: string;
		/** The ID of the catalog item. */
		item_id: string;
		/** An array that contains item objects. The item objects should contain fields that exist in the catalog except for the `id` field. Only one item object is allowed per request. */
		items: Array<BrazeBraze12CatalogItemInput>;
	};
	'catalogItems.replaceMany': {
		/** Name of the catalog. */
		catalog_name: string;
		/** An array that contains item objects. Each object must have an ID. The item objects should contain fields that exist in the catalog. Up to 50 item objects are allowed per request. */
		items: Array<BrazeBraze6CatalogItemInput>;
	};
	'catalogItems.update': {
		/** Name of the catalog. */
		catalog_name: string;
		/** The ID of the catalog item. */
		item_id: string;
		/** An array that contains item objects. The item objects should contain fields that exist in the catalog except for the `id` field. Only one item object is allowed per request. */
		items: Array<BrazeBraze10CatalogItemInput>;
	};
	'catalogItems.updateMany': {
		/** Name of the catalog. */
		catalog_name: string;
		/** An array that contains item objects. The item objects should contain fields that exist in the catalog. Up to 50 item objects are allowed per request. */
		items: Array<BrazeBraze4CatalogItemInput>;
	};
	'catalogs.create': {
		/** An array that contains catalog objects. Only one catalog object is allowed for this request. */
		catalogs: Array<BrazeBraze15NewCatalogInput>;
	};
	'catalogs.createFields': {
		/** Name of the catalog. */
		catalog_name: string;
		/** An array that contains field objects. The fields objects should contain the name and type of the new fields. */
		fields: Array<BrazeBraze2CatalogFieldInput>;
	};
	'catalogs.createSelections': {
		/** Name of the catalog. */
		catalog_name: string;
		selection: BrazeBraze17SelectionInput;
	};
	'catalogs.delete': {
		/** Name of the catalog. */
		catalog_name: string;
	};
	'catalogs.deleteField': {
		/** Name of the catalog. */
		catalog_name: string;
		/** Name of the catalog field. */
		field_name: string;
	};
	'catalogs.deleteSelection': {
		/** Name of the catalog. */
		catalog_name: string;
		/** Name of the catalog selection. */
		selection_name: string;
	};
	'catalogs.list': Record<string, never>;
	'cdi.listJobSyncStatuses': {
		/** Integration ID. */
		integration_id: string;
		/** Determines the pagination of the sync status. */
		cursor?: string;
	};
	'cdi.listIntegrations': {
		/** Determines the pagination of the integration list. */
		cursor?: string;
	};
	'cdi.sync': {
		/** Integration ID. This is found in the URL when viewing an integration in the Braze dashboard. The URL format is `https://[instance].braze.com/integrations/cloud_data_ingestion/[integration_id]`. */
		integration_id: string;
	};
	'contentBlocks.create': {
		name: string;
		description?: string;
		content: string;
		state?: 'active' | 'draft';
		tags?: Array<string>;
	};
	'contentBlocks.get': {
		content_block_id: string;
		include_inclusion_data?: boolean;
	};
	'contentBlocks.getTranslationsSource': {
		/** The ID of your Content Block. */
		content_block_id: string;
		/** A locale UUID to filter the responses. */
		locale_id?: string;
	};
	'contentBlocks.list': {
		modified_after?: string;
		modified_before?: string;
		limit?: number;
		offset?: number;
	};
	'contentBlocks.listTranslations': {
		/** The ID of your Content Block. */
		content_block_id: string;
		/** A locale UUID to filter the responses. */
		locale_id?: string;
	};
	'contentBlocks.replaceTranslations': {
		/** The ID of your Content Block. */
		content_block_id: string;
		/** The ID (UUID) of the locale. */
		locale_id: string;
		/** Object containing the new translations. */
		translation_map: Record<string, string>;
	};
	'contentBlocks.update': {
		content_block_id: string;
		name?: string;
		description?: string;
		content?: string;
		state?: 'active' | 'draft';
		tags?: Array<string>;
	};
	'customAttributes.list': {
		/** Determines the pagination of the custom attributes. */
		cursor?: string;
	};
	'dataObjects.create': {
		/** Data object type machine name. */
		type_name: string;
		/** Object identifier, unique within the type. Can only include letters, numbers, hyphens, and underscores, and must be 250 characters or fewer. */
		object_id: string;
		/** Field-name keyed values validated against the type schema. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes: Record<string, BrazeJsonValue>;
		/** Display label for the object. When the type has a display-name source field, the value of that field takes precedence. Defaults to `object_id`. */
		display_name?: string;
	};
	'dataObjects.createObjectRelationships': {
		/** URL object type */
		type_name: string;
		/** URL object identifier */
		object_id: string;
		/** Relationship kind */
		rel_kind: string;
		/** Related object type */
		related_type_name: string;
		/** Related object identifier */
		related_object_id: string;
		/** Relationship attributes. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'dataObjects.delete': {
		/** Data object type machine name. */
		type_name: string;
		/** Object identifier. */
		object_id: string;
	};
	'dataObjects.deleteMany': {
		/** 1 to 50 data object records, of any mix of types. Any other top-level field is rejected. */
		records: Array<BrazeBraze28DataObjectDeleteRecordInput>;
	};
	'dataObjects.deleteObjectRelationships': {
		/** URL object type */
		type_name: string;
		/** URL object identifier */
		object_id: string;
		/** Relationship kind */
		rel_kind: string;
		/** Related object type */
		related_type_name: string;
		/** Related object identifier */
		related_object_id: string;
	};
	'dataObjects.deleteObjectRelationshipsByType': {
		/** 1 to 50 object relationship records. Any other top-level field is rejected. */
		records: Array<BrazeBraze21ObjectRelationshipDeleteRecordInput>;
	};
	'dataObjects.deleteUserRelationshipsByType': {
		/** 1 to 50 user relationship records. Any other top-level field is rejected. */
		records: Array<BrazeBraze40UserRelationshipDeleteRecordInput>;
	};
	'dataObjects.get': {
		/** Data object type machine name. */
		type_name: string;
		/** Object identifier. */
		object_id: string;
	};
	'dataObjects.getType': {
		/** Data object type machine name */
		type_name: string;
	};
	'dataObjects.linkUsers': {
		/** Object type */
		type_name: string;
		/** Object identifier */
		object_id: string;
		user: BrazeBraze44UserIdentifierInput;
		/** Relationship kind */
		rel_kind: string;
		/** Relationship attributes. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'dataObjects.list': {
		/** Data object type machine name. */
		type_name: string;
		/** Substring filter on object identifier. */
		search_term?: string;
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0`. */
		offset?: number;
	};
	'dataObjects.listObjectRelationshipTypes': {
		/** Data object type machine name */
		type_name: string;
		/** `source` (default) or `target` */
		anchor?: 'source' | 'target';
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0` */
		offset?: number;
	};
	'dataObjects.listObjectRelationships': {
		/** Source object type */
		type_name: string;
		/** Source object identifier */
		object_id: string;
		/** `source` (default) or `target` */
		anchor?: 'source' | 'target';
		/** Filter by one relationship kind */
		rel_kind?: string;
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0` */
		offset?: number;
	};
	'dataObjects.listTypes': {
		/** Case-insensitive prefix filter on type name */
		search_term?: string;
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0` */
		offset?: number;
	};
	'dataObjects.listUserRelationshipTypes': {
		/** Data object type machine name */
		type_name: string;
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0` */
		offset?: number;
	};
	'dataObjects.listUserRelationships': {
		/** Object type */
		type_name: string;
		/** Object identifier */
		object_id: string;
		/** Filter by relationship kind */
		rel_kind?: string;
		/** Page size. Default `100`. Values above `250` are treated as `250`. Values below `1` return a `400` error. */
		limit?: number;
		/** Offset. Default `0`. Negative values are floored to `0` */
		offset?: number;
	};
	'dataObjects.replace': {
		/** Data object type machine name. */
		type_name: string;
		/** Object identifier. */
		object_id: string;
		/** Full object attributes. Omitted fields are cleared. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes: Record<string, BrazeJsonValue>;
		/** Display label for the object. When the type has a display-name source field, the value of that field takes precedence. Defaults to `object_id`. */
		display_name?: string;
	};
	'dataObjects.replaceMany': {
		/** 1 to 50 data object records, of any mix of types. Any other top-level field is rejected. */
		records: Array<BrazeBraze34DataObjectUpsertRecordInput>;
	};
	'dataObjects.replaceObjectRelationships': {
		/** URL object type */
		type_name: string;
		/** URL object identifier */
		object_id: string;
		/** Relationship kind */
		rel_kind: string;
		/** Related object type */
		related_type_name: string;
		/** Related object identifier */
		related_object_id: string;
		/** Relationship attributes. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'dataObjects.replaceObjectRelationshipsByType': {
		/** 1 to 50 object relationship records. Any other top-level field is rejected. */
		records: Array<BrazeBraze26ObjectRelationshipUpsertRecordInput>;
	};
	'dataObjects.replaceUserRelationshipsByType': {
		/** 1 to 50 user relationship records. Any other top-level field is rejected. */
		records: Array<BrazeBraze45UserRelationshipUpsertRecordInput>;
	};
	'dataObjects.replaceUsers': {
		/** Object type */
		type_name: string;
		/** Object identifier */
		object_id: string;
		user: BrazeBraze46UserIdentifierInput;
		/** Relationship kind */
		rel_kind: string;
		/** Relationship attributes. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'dataObjects.unlinkUsers': {
		/** Object type */
		type_name: string;
		/** Object identifier */
		object_id: string;
		user: BrazeBraze41UserIdentifierInput;
		/** Relationship kind */
		rel_kind: string;
	};
	'dataObjects.update': {
		/** Data object type machine name. */
		type_name: string;
		/** Object identifier. */
		object_id: string;
		/** Top-level fields to merge. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes: Record<string, BrazeJsonValue>;
		/** Display label for the object. When the type has a display-name source field, the value of that field takes precedence. When omitted, the existing display name is preserved. */
		display_name?: string;
	};
	'dataObjects.updateObjectRelationships': {
		/** URL object type */
		type_name: string;
		/** URL object identifier */
		object_id: string;
		/** Relationship kind */
		rel_kind: string;
		/** Related object type */
		related_type_name: string;
		/** Related object identifier */
		related_object_id: string;
		/** Relationship attributes to merge. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'dataObjects.updateUsers': {
		/** Object type */
		type_name: string;
		/** Object identifier */
		object_id: string;
		user: BrazeBraze43UserIdentifierInput;
		/** Relationship kind */
		rel_kind: string;
		/** Relationship attributes to merge. Date fields must be RFC 3339 date-time strings that include a time and time zone, such as `2026-11-03T00:00:00Z`. Braze rejects date-only values such as `2026-11-03` with a `400` error. For details, see [Date field… */
		attributes?: Record<string, BrazeJsonValue>;
	};
	'email.block': {
		/** String email address to blocklist, or an array of up to 50 email addresses to blocklist. */
		email: string | Array<string>;
	};
	'email.listHardBounces': {
		/** Required with `end_date` unless you provide `email`. This is the start date of the range to retrieve hard bounces and must be earlier than `end_date`. This is treated as midnight in UTC time by the API. */
		start_date?: string;
		/** Required with `start_date` unless you provide `email`. This is the end date of the range to retrieve hard bounces. This is treated as midnight in UTC time by the API. */
		end_date?: string;
		/** Optional field to limit the number of results returned. Defaults to 100, maximum is 500. */
		limit?: number;
		/** Optional beginning point in the list to retrieve from. */
		offset?: number;
		/** Required unless you provide both `start_date` and `end_date`. If provided, we'll return whether or not the user has hard bounced. Check that the email strings are formatted properly. */
		email?: string;
	};
	'email.listUnsubscribes': {
		/** Required with `end_date` unless you provide `email`. This is the start date of the range to retrieve unsubscribes and must be earlier than `end_date`. This is treated as midnight in UTC time by the API. */
		start_date?: string;
		/** Required with `start_date` unless you provide `email`. This is the end date of the range to retrieve unsubscribes. This is treated as midnight in UTC time by the API. */
		end_date?: string;
		/** Optional field to limit the number of results returned. Defaults to 100, maximum is 500. */
		limit?: number;
		/** Optional beginning point in the list to retrieve from. */
		offset?: number;
		/** Pass in the value `asc` to sort unsubscribes from oldest to newest. Pass in `desc` to sort from newest to oldest. If `sort_direction` is not included, the default order is newest to oldest. */
		sort_direction?: 'asc' | 'desc';
		/** Required unless you provide both `start_date` and `end_date`. If provided, we will return whether or not the user has unsubscribed. */
		email?: string;
	};
	'email.removeBounce': {
		/** String email address to modify, or an array of up to 50 email addresses to modify. */
		email: string | Array<string>;
	};
	'email.removeSpamReport': {
		/** String email address to modify, or an array of up to 50 email addresses to modify. */
		email: string | Array<string>;
	};
	'email.updateStatus': {
		/** String email address to modify, or an array of up to 50 email addresses to modify. */
		email: string | Array<string>;
		/** Either "subscribed", "unsubscribed", or "opted_in". */
		subscription_state: string;
	};
	'events.listDetails': {
		/** Determines the pagination of the custom events. */
		cursor?: string;
	};
	'events.list': {
		/** The page of event names to return, defaults to 0 (returns the first set of up to 250). */
		page?: number;
	};
	'events.listDataSeries': {
		/** The name of the custom event for which to return analytics. */
		event: string;
		/** Maximum number of units (days or hours) before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Unit of time between data points. Can be `day` or `hour`, defaults to `day`. */
		unit?: 'day' | 'hour';
		/** Date on which the data series should end. Defaults to time of the request. Format: [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page to limit analytics to a specific app. */
		app_id?: string;
		/** See [Segment API identifier]({{site.baseurl}}/api/identifier_types/). Segment ID indicating the analytics-enabled segment for which event analytics should be returned. */
		segment_id?: string;
	};
	'kpi.listDauDataSeries': {
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in workspace will be returned. */
		app_id?: string;
	};
	'kpi.listMauDataSeries': {
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in workspace will be returned. */
		app_id?: string;
	};
	'kpi.listNewUsersDataSeries': {
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in workspace will be returned. */
		app_id?: string;
	};
	'kpi.listUninstallsDataSeries': {
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in workspace will be returned. */
		app_id?: string;
	};
	'messages.deleteSchedule': {
		/** The `schedule_id` to delete (obtained from the response to create schedule). */
		schedule_id: string;
	};
	'messages.listScheduledBroadcasts': {
		/** End date of the range to retrieve upcoming scheduled campaigns and Canvases. This is treated as midnight in UTC time by the API. String in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		end_time: string;
	};
	'messages.schedule': {
		/** You must set `broadcast` to true when sending a message to an entire segment that a campaign or Canvas targets. This parameter defaults to `false`. If `broadcast` is set to `true`, a recipients list cannot be included. However, use caution when setting `broadcast: true`, as unintentionally… */
		broadcast?: boolean;
		/** See [external user identifier]({{site.baseurl}}/api/objects_filters/user_attributes_object/#braze-user-profile-fields). */
		external_user_ids?: Array<string>;
		/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object/). */
		user_aliases?: Array<BrazeBraze85UserAliasInput>;
		/** See [connected audience]({{site.baseurl}}/api/objects_filters/connected_audience/). */
		audience?: Record<string, BrazeJsonValue>;
		/** See [segment identifier]({{site.baseurl}}/api/identifier_types/). */
		segment_id?: string;
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id?: string;
		/** See [send identifier]({{site.baseurl}}/api/identifier_types/). */
		send_id?: string;
		/** Ignore frequency capping for campaigns, defaults to false */
		override_messaging_limits?: boolean;
		/** Use this to send messages to only users who have opted in (`opted_in`), only users who have subscribed or are opted in (`subscribed`) or to all users, including unsubscribed users (`all`). Using `all` users is useful for transactional email messaging. Defaults to `subscribed`. */
		recipient_subscription_state?: 'opted_in' | 'subscribed' | 'all';
		schedule: BrazeBraze85ScheduleInput;
		messages?: BrazeBraze85MessagesInput;
	};
	'messages.send': {
		/** You must set `broadcast` to true when sending a message to an entire segment that a campaign or Canvas targets. This parameter defaults to false (as of August 31, 2017). If `broadcast` is set to true, a `recipients` list cannot be included. However, use caution when setting `broadcast: true`, as… */
		broadcast?: boolean;
		/** See [external user ID]({{site.baseurl}}/api/objects_filters/user_attributes_object/#braze-user-profile-fields). */
		external_user_ids?: Array<string>;
		/** See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object/). */
		user_aliases?: Array<BrazeBraze147UserAliasInput>;
		/** See [segment identifier]({{site.baseurl}}/api/identifier_types/#segment-identifier). */
		segment_id?: string;
		/** See [connected audience]({{site.baseurl}}/api/objects_filters/connected_audience/). */
		audience?: Record<string, BrazeJsonValue>;
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types/#campaign-identifier) for more information. *Required to track campaign metrics (such as _Sends_, _Clicks_, or _Bounces_) on the Braze dashboard, or to see events associated with this message in the user profile [Message History… */
		campaign_id?: string;
		/** See [send identifier]({{site.baseurl}}/api/identifier_types/#send-identifier). */
		send_id?: string;
		/** Ignore `frequency_capping` for campaigns, defaults to `false`. */
		override_frequency_capping?: boolean;
		/** Send the message even when the send time falls inside [workspace quiet hours]({{site.baseurl}}/user_guide/messaging/messaging_fundamentals/quiet_hours/workspace_quiet_hours/) for its channel. Defaults to `false`. A value that isn't a boolean returns a `400` error. Scheduled API campaigns don't… */
		ignore_workspace_quiet_hours?: boolean;
		/** Use this to send messages to only users who have opted in (`opted_in`), only users who have subscribed or are opted in (`subscribed`) or to all users, including unsubscribed users (`all`). Using `all` users is useful for transactional email messaging. Defaults to `subscribed`. */
		recipient_subscription_state?: 'opted_in' | 'subscribed' | 'all';
		messages: BrazeBraze147MessagesInput;
	};
	'messages.updateSchedule': {
		/** The `schedule_id` to update (obtained from the response to create schedule). */
		schedule_id: string;
		schedule?: BrazeBraze88ScheduleInput;
		messages?: BrazeBraze88MessagesInput;
	};
	'preferenceCenter.create': {
		/** The name of the preference center that meets the following requirements: - Only contains letters, numbers, hyphens, and underscores - Does not have spaces The preference center name can't be edited after it's created. */
		name: string;
		/** The title for the preference center and confirmation pages. If a title is not specified, the title of the pages will default to "Preference Center". */
		preference_center_title?: string;
		/** The HTML for the preference center page. For the Liquid tags you can include in it, see [Liquid tags](#liquid-tags). */
		preference_center_page_html: string;
		/** The HTML for the confirmation page. */
		confirmation_page_html: string;
		/** Choose `active` or `draft`. Defaults to `active` if not specified. */
		state?: 'active' | 'draft';
		options?: BrazeBraze98PreferenceCenterOptionsInput;
	};
	'preferenceCenter.get': {
		/** The ID for your preference center. */
		preferenceCenterExternalID: string;
	};
	'preferenceCenter.getUserUrl': {
		/** The ID for your preference center. This is the preference center's `preference_center_api_id`. */
		preferenceCenterExternalID: string;
		/** The user ID. This is the external ID for a user (`external_id`). */
		userID: string;
	};
	'preferenceCenter.list': Record<string, never>;
	'preferenceCenter.replace': {
		/** The ID for your preference center. */
		preferenceCenterExternalID: string;
		/** The preference center name can't be edited after it's created, so this endpoint ignores `name`. */
		name?: string;
		/** The HTML for the preference center page. */
		preference_center_page_html?: string;
		/** The title for the preference center and confirmation pages. If a title is not specified, the title of the pages will default to "Preference Center". */
		preference_center_title?: string;
		/** The HTML for the confirmation page. */
		confirmation_page_html?: string;
		/** Choose `active` or `draft`. You can't change an active preference center to `draft`. */
		state?: 'active' | 'draft';
		options?: BrazeBraze99PreferenceCenterOptionsInput;
	};
	'purchases.listProducts': {
		/** The page of your product list that you want to view. */
		page?: number;
	};
	'purchases.listQuantitySeries': {
		/** Date on which the data export should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Unit of time between data points. Can be day or hour, defaults to day. */
		unit?: 'day' | 'hour';
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in a workspace will be returned. */
		app_id?: string;
		/** Name of product to filter response by. If excluded, results for all apps will be returned. */
		product?: string;
	};
	'purchases.listRevenueSeries': {
		/** Date on which the data export should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Unit of time between data points. Can be day or hour, defaults to day. */
		unit?: 'day' | 'hour';
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page. If excluded, results for all apps in a workspace will be returned. */
		app_id?: string;
		/** Name of product to filter response by. If excluded, results for all apps will be returned. */
		product?: string;
	};
	'segments.get': {
		/** See [Segment API identifier]({{site.baseurl}}/api/identifier_types/). The `segment_id` for a given segment can be found on the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page within your Braze account or you can use the [Export segment list… */
		segment_id: string;
	};
	'segments.list': {
		/** The page of segments to return, defaults to 0 (returns the first set of up to 100). */
		page?: number;
		/** - Sort creation time from newest to oldest: pass in the value `desc`. - Sort creation time from oldest to newest: pass in the value `asc`. If `sort_direction` is not included, the default order is oldest to newest. */
		sort_direction?: 'asc' | 'desc';
	};
	'segments.listDataSeries': {
		/** See [Segment API identifier]({{site.baseurl}}/api/identifier_types/). The `segment_id` for a given segment can be found on the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page within your Braze account or you can use the [Export segment list… */
		segment_id: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Pass a datetime as an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) string. */
		ending_at?: string;
	};
	'sends.createId': {
		/** See [campaign identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id: string;
		/** See [send identifier]({{site.baseurl}}/api/identifier_types/). Use up to 64 ASCII characters. A request without a `send_id` returns `Invalid send_id, must be a string`. */
		send_id: string;
	};
	'sends.listDataSeries': {
		/** See [campaign API identifier]({{site.baseurl}}/api/identifier_types/). */
		campaign_id: string;
		/** See [Send API identifier]({{site.baseurl}}/api/identifier_types/). */
		send_id: string;
		/** Maximum number of days before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Date on which the data series should end. Defaults to time of the request. Datetime ([ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) string). */
		ending_at?: string;
	};
	'sessions.listDataSeries': {
		/** Maximum number of units (days or hours) before `ending_at` to include in the returned series. Must be between 1 and 100 (inclusive). */
		length: number;
		/** Unit of time between data points. Can be `day` or `hour`, defaults to `day`. */
		unit?: 'day' | 'hour';
		/** Date on which the data series should end. Defaults to time of the request. Provide an [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) datetime string. */
		ending_at?: string;
		/** App API identifier retrieved from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page to limit analytics to a specific app. */
		app_id?: string;
		/** See [Segment API identifier]({{site.baseurl}}/api/identifier_types/). Segment ID indicating the analytics-enabled segment for which sessions should be returned. */
		segment_id?: string;
	};
	'sms.listInvalidPhoneNumbers': {
		/** Start date of the range to retrieve invalid phone numbers, must be earlier than `end_date`. This is treated as midnight in UTC time by the API. You must provide either a `start_date` and an `end_date` OR `phone_numbers`. If you provide all three, `start_date`, `end_date`, and `phone_numbers`, we… */
		start_date?: string;
		/** End date of the range to retrieve invalid phone numbers. This is treated as midnight in UTC time by the API. Results include invalid numbers detected through the end of this calendar day in UTC (inclusive). You must provide either a `start_date` and an `end_date` OR `phone_numbers`. If you… */
		end_date?: string;
		/** Optional field to limit the number of results returned. Defaults to 100, maximum is 500. */
		limit?: number;
		/** Optional beginning point in the list to retrieve from. If your date range has more than the `limit` number of invalid phone numbers, you will need to make multiple API calls with increasing the `offset` each time until a call returns either fewer than `limit` or zero results. */
		offset?: number;
		/** If provided, Braze returns the phone number if it has been found to be invalid. You must provide either a `start_date` and an `end_date` OR `phone_numbers`. If you provide all three, `start_date`, `end_date`, and `phone_numbers`, we prioritize the given phone numbers and disregard the date range. */
		'phone_numbers[]'?: Array<string>;
		/** Available values are `provider_error` (the provider indicates the phone cannot receive SMS), `deactivated` (the phone number has been deactivated), or `invalid_format` (the number failed formatting validation, such as a non-E.164 value). If omitted, all reasons are returned. */
		reason?: 'provider_error' | 'deactivated' | 'invalid_format';
	};
	'sms.removeInvalidPhoneNumbers': {
		/** An array of up to 50 phone numbers to modify. */
		phone_numbers: Array<string>;
	};
	'subscription.getStatus': {
		/** The `id` of your subscription group. See [`subscription_group_id`]({{site.baseurl}}/api/identifier_types/?tab=subscription%20group%20ids). */
		subscription_group_id: string;
		/** The `external_id` of the user (must include at least one and at most 50 `external_ids`). When both an `external_id` and `email`/`phone` are submitted, only the `external_id`(s) provided will be applied to the result query. To query multiple users, repeat the parameter with brackets, as in this… */
		external_id?: string;
		/** The email address of the user. It can be passed as an array of strings with a maximum of 50. Submitting both an email address and phone number will result in an error. */
		email?: string;
		/** The phone number of the user. If email is not included, you must include at least one phone number (with a maximum of 50). Use [E.164](https://en.wikipedia.org/wiki/E.164) format. Submitting both an email address and phone number will result in an error. */
		phone?: string;
	};
	'subscription.getUserStatus': {
		/** The `external_id` of the user (must include at least one and at most 50 `external_ids`). To query multiple users, repeat the parameter with brackets, as in this example request: `https://rest.iad-03.braze.com/subscription/user/status?external_id[]=1&external_id[]=2` */
		external_id?: string;
		/** The email address of the user, can be passed as an array of strings. Must include at least one email address (with a maximum of 50). */
		email?: string;
		/** The phone number of the user. Must include at least one phone number (with a maximum of 50). Use [E.164](https://en.wikipedia.org/wiki/E.164) format. */
		phone?: string;
		/** The limit on the maximum number of results returned. Default (and maximum) `limit` is 100. */
		limit?: number;
		/** Number of users to skip before returning the rest of the users that fit the search criteria. */
		offset?: number;
	};
	'subscription.updateStatus': {
		/** The `id` of your subscription group. See [`subscription_group_id`]({{site.baseurl}}/api/identifier_types/?tab=subscription%20group%20ids). */
		subscription_group_id: string;
		/** Available values are `unsubscribed` (not in subscription group) or `subscribed` (in subscription group). */
		subscription_state: 'subscribed' | 'unsubscribed';
		/** The `external_id` of the user or users, may include up to 50 IDs. */
		external_id?: string | number | Array<string>;
		/** The email address of the user, can be passed as an array of strings. Must include at least one email address (with a maximum of 50). If multiple users (`external_id`) in the same workspace share the same email address, then Braze updates all users that share the email address with the… */
		email?: string | Array<string>;
		/** The phone number of the user, can be passed as an array of strings. Must include at least one phone number (up to 50). If multiple users (`external_id`) in the same workspace share the same phone number, then Braze updates all users that share the phone number with the same subscription group… */
		phone?: string | Array<string>;
		/** Applies only to SMS subscription groups; ignored for email and other subscription group types. Defaults to `false` if omitted. For SMS subscription groups, set to `true` to enter the user into the [SMS double… */
		use_double_opt_in_logic?: boolean;
	};
	'subscription.updateStatusByIdentifier': {
		/** The subscription group updates to apply. You can pass 1 to 25 subscription group objects per request, each containing the fields below. */
		subscription_groups: Array<BrazeBraze115SubscriptionGroupUpdateInput>;
	};
	'templates.createEmail': {
		/** The name of your email template. */
		template_name: string;
		/** The email template subject line. */
		subject: string;
		/** The email template body that may include HTML. Up to 400 KB. */
		body: string;
		/** A plaintext version of the email template body. */
		plaintext_body?: string;
		/** The email preheader used to generate previews in some clients. */
		preheader?: string;
		/** [Tags]({{site.baseurl}}/user_guide/messaging/governance/tags/) must already exist. */
		tags?: Array<string>;
		/** Enables or disables the `inline_css` feature per template. If not provided, Braze will use the default setting for the app group. One of `true` or `false` is expected. If `true`, the `inline_css` feature is used on this template. */
		should_inline_css?: boolean;
	};
	'templates.getEmail': {
		/** See [email template API identifier]({{site.baseurl}}/api/identifier_types/). */
		email_template_id: string;
	};
	'templates.getEmailTranslation': {
		/** The ID for your email template. */
		template_id: string;
		/** The ID (UUID) of the locale. */
		locale_id?: string;
	};
	'templates.getEmailTranslationsSource': {
		/** The ID for your email template. */
		template_id: string;
	};
	'templates.getWebhookTranslationSource': {
		/** The ID of your webhook template. Replace *`TEMPLATE_ID`* with the ID of your webhook template. */
		template_id: string;
	};
	'templates.listEmail': {
		/** Retrieve only templates updated at or after the given time. Use a string in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		modified_after?: string;
		/** Retrieve only templates updated at or before the given time. Use a string in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. */
		modified_before?: string;
		/** Maximum number of templates to retrieve. Default to 100 if not provided, with a maximum acceptable value of 1000. Must be a positive number. */
		limit?: number;
		/** Number of templates to skip before returning rest of the templates that fit the search criteria. Must be a positive number. */
		offset?: number;
	};
	'templates.listEmailTranslations': {
		/** The ID for your email template. */
		template_id: string;
	};
	'templates.listWebhookTranslations': {
		/** The ID of your webhook template. */
		template_id: string;
		/** The locale UUID to return. If omitted, the response includes all locales configured for the webhook template. If the UUID is valid but the locale isn't configured for the webhook template, the request returns `200` with an empty `translations` array. Replace *`TEMPLATE_ID`* with the ID of your… */
		locale_id?: string;
	};
	'templates.replaceEmailTranslations': {
		/** The ID of your email template. */
		template_id: string;
		/** The ID of the locale. */
		locale_id: string;
		/** The map of the translations for your email template. */
		translation_map: Record<string, string>;
	};
	'templates.replaceWebhookTranslations': {
		/** The ID of your webhook template. */
		template_id: string;
		/** The UUID of the locale to update. The locale must be configured for the webhook template. */
		locale_id: string;
		/** An object containing the updated translations. */
		translation_map: Record<string, BrazeJsonValue>;
	};
	'templates.updateEmail': {
		/** Your [email template's API identifier]({{site.baseurl}}/api/identifier_types/). */
		email_template_id: string;
		/** The name of your email template. */
		template_name?: string;
		/** The email template subject line. */
		subject?: string;
		/** The email template body that may include HTML. */
		body?: string;
		/** A plaintext version of the email template body. */
		plaintext_body?: string;
		/** The email preheader used to generate previews in some clients. */
		preheader?: string;
		/** [Tags]({{site.baseurl}}/user_guide/messaging/governance/tags/) must already exist. */
		tags?: Array<string>;
		/** Enables or disables the `inline_css` feature per template. If not provided, the template keeps its current setting. One of `true` or `false` is expected. If `true`, the `inline_css` feature will be applied to the template. */
		should_inline_css?: boolean;
	};
	'transactional.send': {
		/** ID of the campaign */
		campaign_id: string;
		/** A Base64 compatible string. Validated against the following regex: `/^[a-zA-Z0-9-_+\/=]+$/` This optional field lets you pass a custom identifier for this send, which is included in events sent from the Transactional HTTP event postback. When passed, this identifier is also used as a… */
		external_send_id?: string;
		/** See [trigger properties]({{site.baseurl}}/api/objects_filters/trigger_properties_object/). Personalization key-value pairs that apply to the user in this request. */
		trigger_properties?: Record<string, BrazeJsonValue>;
		/** The user you are targeting this message to. Can contain `attributes` and a single `external_user_id` or `user_alias`. Note that if you provide an external user ID that doesn't already exist in Braze, passing any fields to the `attributes` object creates this user profile in Braze and sends this… */
		recipient: BrazeBraze92TransactionalRecipientInput;
	};
	'users.cancelSegmentExport': {
		/** The `segment_id` to cancel its ongoing exports. */
		segment_id: string;
	};
	'users.createAliases': {
		/** Up to 50 alias objects are allowed per request. See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). For more information on `alias_name` and `alias_label`, check out our [User… */
		user_aliases: Array<BrazeBraze136NewUserAliasInput>;
	};
	'users.deleteMany': {
		/** External identifiers to be deleted. */
		external_ids?: Array<string>;
		/** [User aliases]({{site.baseurl}}/api/objects_filters/user_alias_object) to be deleted. */
		user_aliases?: Array<BrazeBraze138UserAliasIdentifierInput>;
		/** Braze user identifiers to be deleted. */
		braze_ids?: Array<string>;
		/** User emails to be deleted. Each entry requires a `prioritization` array. */
		email_addresses?: Array<BrazeBraze138EmailIdentifierInput>;
		/** User phone numbers to be deleted. Each entry requires a `prioritization` array. */
		phone_numbers?: Array<BrazeBraze138PhoneIdentifierInput>;
	};
	'users.exportGlobalControlGroup': {
		/** Endpoint to post a download URL to when the export is available. */
		callback_endpoint?: string;
		/** Name of user data fields to export, you may also export custom attributes. *Beginning April 2021, new accounts must specify specific fields to export. See [Fields to export](#fields-to-export) for the fields you can export. **Warning:** Individual custom attributes cannot be exported. However,… */
		fields_to_export: Array<string>;
		/** When using your own S3 bucket, allows to specify file format as `zip` or `gzip`. Defaults to ZIP file format. */
		output_format?: 'zip' | 'gzip';
	};
	'users.exportIds': {
		/** External identifiers for users you wish to export. */
		external_ids?: Array<string>;
		/** [User aliases]({{site.baseurl}}/api/objects_filters/user_alias_object) for users to export. */
		user_aliases?: Array<BrazeBraze139UserAliasInput>;
		/** Device identifier, as returned by various SDK methods such as `getDeviceId`. */
		device_id?: string;
		/** Braze identifier for a particular user. */
		braze_id?: string;
		/** Email address of user. */
		email_address?: string;
		/** Phone number of user, in [E.164](https://en.wikipedia.org/wiki/E.164) format. */
		phone?: string;
		/** Name of user data fields to export. This field is required to use the faster rate limit of 40 requests per second. If omitted, the default rate limit of 250 requests per min will be used instead. **Note:** For customers who have onboarded with Braze on or after August 22, 2024, the request… */
		fields_to_export?: Array<BrazeBraze139ExportFieldNameInput>;
	};
	'users.exportSegment': {
		/** Identifier for the segment to be exported. See [segment identifier]({{site.baseurl}}/api/identifier_types/). The `segment_id` for a given segment can be found from the [API Keys]({{site.baseurl}}/user_guide/administer/global/workspace_settings/apis_and_identifiers/) page within your Braze… */
		segment_id: string;
		/** Endpoint to post a download URL to when the export is available. */
		callback_endpoint?: string;
		/** Name of user data fields to export. You can also export all custom attributes by including `custom_attributes` in this parameter. Reference [Fields to export](#fields-to-export) for a complete list of fields you can export. New accounts must specify specific fields to export. */
		fields_to_export: Array<string>;
		/** Names of specific custom attributes to export (up to 500). Omit `custom_attributes` from `fields_to_export` when you use this parameter, or Braze exports every custom attribute regardless of this list. To create and manage custom attributes in the dashboard, go to **Data Settings** > **Custom… */
		custom_attributes_to_export?: Array<string>;
		/** The output format of your file. Defaults to `zip` file format. If you are using your own S3 bucket, you can specify `zip` or `gzip`. */
		output_format?: 'zip' | 'gzip';
		/** Export only users whose profiles were last updated at or after this time. Must be a parseable datetime (for example, `2024-01-01T00:00:00Z`). Invalid values return a `400` error. */
		user_last_updated_at?: string;
	};
	'users.identify': {
		/** See [alias to identify object]({{site.baseurl}}/api/objects_filters/aliases_to_identify) and [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). */
		aliases_to_identify?: Array<BrazeBraze142IdentifyAliasInput>;
		/** Required if `email` is specified as the identifier. Email addresses to identify users. See [Identifying users by email](#identifying-users-by-email-addresses-and-phone-numbers). */
		emails_to_identify?: Array<BrazeBraze142IdentifyEmailInput>;
		/** Phone numbers to identify users. */
		phone_numbers_to_identify?: Array<BrazeBraze142IdentifyPhoneInput>;
	};
	'users.merge': {
		/** An object array. Each object should contain an `identifier_to_merge` object and an `identifier_to_keep` object, which should each reference a user either by `external_id`, `user_alias`, `phone`, or `email`. One entry per merge operation. A maximum of 50 entries may be included per request. The… */
		merge_updates: Array<BrazeBraze143MergeUpdateInput>;
	};
	'users.removeExternalIds': {
		/** External identifiers for the users to remove. Up to 50 IDs are allowed per request. **Important:** Only deprecated IDs can be removed; attempting to remove a primary external ID will result in an error. */
		external_ids: Array<string>;
	};
	'users.renameExternalIds': {
		/** Up to 50 rename objects are allowed per request. View request example and the following limitations for the structure of the external identifier rename object. */
		external_id_renames: Array<BrazeBraze141ExternalIdRenameInput>;
	};
	'users.track': {
		/** See [user attributes object]({{site.baseurl}}/api/objects_filters/user_attributes_object). */
		attributes?: Array<BrazeBraze144UserAttributesInput>;
		/** See [events object]({{site.baseurl}}/api/objects_filters/event_object). */
		events?: Array<BrazeBraze144EventInput>;
		/** See [purchases object]({{site.baseurl}}/api/objects_filters/purchase_object). */
		purchases?: Array<BrazeBraze144PurchaseInput>;
		/** Partner identifier for attribution. Sent by Braze technology partners making `/users/track` calls on behalf of customers. */
		partner?: string;
		/** (Beta) An ID you choose to group this request with related requests so you can check their processing status with the `/users/track/status` endpoint. Group IDs are scoped to a workspace. For more information, see [Track request processing status](#track-request-processing-status). */
		group_id?: string;
		/** When `true`, skips optional downstream processing (e.g. some secondary event handling). Defaults to `false`. */
		skip_optional_event_processing?: boolean;
	};
	'users.trackMany': {
		/** See [user attributes object]({{site.baseurl}}/api/objects_filters/user_attributes_object) */
		attributes?: Array<BrazeBraze145TrackAttributesObjectInput>;
		/** See [events object]({{site.baseurl}}/api/objects_filters/event_object) */
		events?: Array<BrazeBraze145TrackEventObjectInput>;
		/** See [purchases object]({{site.baseurl}}/api/objects_filters/purchase_object) */
		purchases?: Array<BrazeBraze145TrackPurchaseObjectInput>;
	};
	'users.trackSync': {
		/** An array with one attributes object. See [user attributes object]({{site.baseurl}}/api/objects_filters/user_attributes_object) */
		attributes?: Array<BrazeBraze146TrackSyncObjectInput>;
		/** An array with one event object. See [events object]({{site.baseurl}}/api/objects_filters/event_object) */
		events?: Array<BrazeBraze146TrackSyncObjectInput>;
		/** An array with one purchase object. See [purchases object]({{site.baseurl}}/api/objects_filters/purchase_object) */
		purchases?: Array<BrazeBraze146TrackSyncObjectInput>;
	};
	'users.updateAliases': {
		/** Up to 50 alias updates are allowed per request. See [user alias object]({{site.baseurl}}/api/objects_filters/user_alias_object). For more information on `old_alias_name`, `new_alias_name`, and `alias_label`, refer to [User… */
		alias_updates: Array<BrazeBraze137AliasUpdateInput>;
	};
};

export type BrazeOperationOutputs = {
	'appGroup.createSdkAuthKey': BrazeBraze108CreateSdkAuthenticationKeyResponse;
	'appGroup.deleteSdkAuthKey': BrazeBraze106SdkAuthenticationKeyResponse;
	'appGroup.listSdkAuthKeys': BrazeBraze107SdkAuthenticationKeysResponse;
	'appGroup.setPrimarySdkAuthKey': BrazeBraze109PrimarySdkAuthenticationKeyResponse;
	'apps.updatePushCredential': BrazeBraze0UpdatePushCredentialResponse;
	'campaigns.deleteTriggerSchedule': BrazeBraze84DeleteScheduledTriggeredMessagesResponse;
	'campaigns.duplicate': BrazeBraze79DuplicateCampaignsResponse;
	'campaigns.get': BrazeBraze56CampaignDetailsResponse;
	'campaigns.getTranslationsSource': BrazeBraze120SourceCampaignResponse;
	'campaigns.list': BrazeBraze57CampaignsResponse;
	'campaigns.listDataSeries': BrazeBraze55CampaignAnalyticsResponse;
	'campaigns.listTranslations': BrazeBraze121TranslationCampaignResponse;
	'campaigns.replaceTranslations': BrazeBraze122UpdateTranslationCampaignResponse;
	'campaigns.schedule': BrazeBraze86ScheduleTriggeredCampaignsResponse;
	'campaigns.sendTrigger': BrazeBraze93SendTriggeredCampaignsResponse;
	'campaigns.updateTriggerSchedule': BrazeBraze89UpdateScheduledTriggeredCampaignsResponse;
	'canvases.deleteTriggerSchedule': BrazeBraze83DeleteScheduledTriggeredCanvasesResponse;
	'canvases.duplicate': BrazeBraze80DuplicateCanvasesResponse;
	'canvases.get': BrazeBraze61CanvasDetailsResponse;
	'canvases.getDataSummary': BrazeBraze60CanvasAnalyticsSummaryResponse;
	'canvases.getTranslationsSource': BrazeBraze123SourceCanvasResponse;
	'canvases.list': BrazeBraze62CanvasesResponse;
	'canvases.listDataSeries': BrazeBraze59CanvasAnalyticsResponse;
	'canvases.listTranslations': BrazeBraze124TranslationCanvasResponse;
	'canvases.replaceTranslations': BrazeBraze125UpdateTranslationCanvasResponse;
	'canvases.schedule': BrazeBraze87ScheduleTriggeredCanvasesResponse;
	'canvases.sendTrigger': BrazeBraze94SendTriggeredCanvasesResponse;
	'canvases.updateTriggerSchedule': BrazeBraze90UpdateScheduledTriggeredCanvasesResponse;
	'catalogItems.create': BrazeBraze11CreateCatalogItemResponse;
	'catalogItems.createMany': BrazeBraze5CreateCatalogItemsBulkResponse;
	'catalogItems.delete': BrazeBraze7CatalogItemResponse;
	'catalogItems.deleteMany': BrazeBraze3CatalogItemsBulkResponse;
	'catalogItems.get': BrazeBraze8CatalogItemDetailsResponse;
	'catalogItems.list': BrazeBraze9CatalogItemsDetailsBulkResponse;
	'catalogItems.replace': BrazeBraze12UpdateCatalogItemResponse;
	'catalogItems.replaceMany': BrazeBraze6UpdateCatalogItemsResponse;
	'catalogItems.update': BrazeBraze10CatalogItemResponse;
	'catalogItems.updateMany': BrazeBraze4CatalogItemsBulkResponse;
	'catalogs.create': BrazeBraze15CreateCatalogResponse;
	'catalogs.createFields': BrazeBraze2CreateCatalogFieldsResponse;
	'catalogs.createSelections': BrazeBraze17CreateCatalogSelectionsResponse;
	'catalogs.delete': BrazeBraze13CatalogResponse;
	'catalogs.deleteField': BrazeBraze1CatalogFieldResponse;
	'catalogs.deleteSelection': BrazeBraze16CatalogSelectionResponse;
	'catalogs.list': BrazeBraze14ListCatalogsResponse;
	'cdi.listJobSyncStatuses': BrazeBraze19JobSyncStatusResponse;
	'cdi.listIntegrations': BrazeBraze18IntegrationListResponse;
	'cdi.sync': BrazeBraze20JobSyncResponse;
	'contentBlocks.create': {
		content_block_id?: string | null;
		liquid_tag?: string | null;
		created_at?: string | null;
		message?: string | null;
	};
	'contentBlocks.get': {
		content_block_id?: string | null;
		name?: string | null;
		content_type?: string | null;
		liquid_tag?: string | null;
		inclusion_count?: number | null;
		created_at?: string | null;
		last_edited?: string | null;
		tags?: Array<string> | null;
		content?: string | null;
		description?: string | null;
		message?: string | null;
		inclusion_data?: Array<BrazeJsonValue> | null;
	};
	'contentBlocks.getTranslationsSource': BrazeBraze126SourceContentBlockResponse;
	'contentBlocks.list': {
		count?: number | null;
		content_blocks?: Array<{
			content_block_id?: string | null;
			name?: string | null;
			content_type?: string | null;
			liquid_tag?: string | null;
			inclusion_count?: number | null;
			created_at?: string | null;
			last_edited?: string | null;
			tags?: Array<string> | null;
		}> | null;
	};
	'contentBlocks.listTranslations': BrazeBraze127TranslationContentBlockResponse;
	'contentBlocks.replaceTranslations': BrazeBraze128UpdateTranslationContentBlockResponse;
	'contentBlocks.update': {
		content_block_id?: string | null;
		liquid_tag?: string | null;
		created_at?: string | null;
		message?: string | null;
	};
	'customAttributes.list': BrazeBraze63CustomAttributesResponse;
	'dataObjects.create': BrazeBraze33DataObjectResponse;
	'dataObjects.createObjectRelationships': BrazeBraze25ObjectRelationshipResponse;
	'dataObjects.delete': BrazeBraze29DeleteDataObjectResponse;
	'dataObjects.deleteMany': BrazeBraze28AcceptedResponse;
	'dataObjects.deleteObjectRelationships': BrazeBraze22DeleteObjectRelationshipResponse;
	'dataObjects.deleteObjectRelationshipsByType': BrazeBraze21AcceptedResponse;
	'dataObjects.deleteUserRelationshipsByType': BrazeBraze40AcceptedResponse;
	'dataObjects.get': BrazeBraze30DataObjectResponse;
	'dataObjects.getType': BrazeBraze36GetDataObjectTypeResponse;
	'dataObjects.linkUsers': BrazeBraze44CreateUserRelationshipResponse;
	'dataObjects.list': BrazeBraze31ListDataObjectsResponse;
	'dataObjects.listObjectRelationshipTypes': BrazeBraze38ListObjectRelationshipTypesResponse;
	'dataObjects.listObjectRelationships': BrazeBraze23ListObjectRelationshipsResponse;
	'dataObjects.listTypes': BrazeBraze37ListDataObjectTypesResponse;
	'dataObjects.listUserRelationshipTypes': BrazeBraze39ListUserRelationshipTypesResponse;
	'dataObjects.listUserRelationships': BrazeBraze42ListUserRelationshipsResponse;
	'dataObjects.replace': BrazeBraze35DataObjectResponse;
	'dataObjects.replaceMany': BrazeBraze34AcceptedResponse;
	'dataObjects.replaceObjectRelationships': BrazeBraze27ObjectRelationshipResponse;
	'dataObjects.replaceObjectRelationshipsByType': BrazeBraze26AcceptedResponse;
	'dataObjects.replaceUserRelationshipsByType': BrazeBraze45AcceptedResponse;
	'dataObjects.replaceUsers': BrazeBraze46ReplaceUserRelationshipResponse;
	'dataObjects.unlinkUsers': BrazeBraze41DeleteUserRelationshipResponse;
	'dataObjects.update': BrazeBraze32DataObjectResponse;
	'dataObjects.updateObjectRelationships': BrazeBraze24ObjectRelationshipResponse;
	'dataObjects.updateUsers': BrazeBraze43UpdateUserRelationshipResponse;
	'email.block': BrazeBraze50BlocklistResponse;
	'email.listHardBounces': BrazeBraze47ListHardBouncesResponse;
	'email.listUnsubscribes': BrazeBraze48QueryUnsubscribedEmailAddressesResponse;
	'email.removeBounce': BrazeBraze52RemoveHardBouncesResponse;
	'email.removeSpamReport': BrazeBraze53RemoveSpamResponse;
	'email.updateStatus': BrazeBraze51EmailSubscriptionStatusResponse;
	'events.listDetails': BrazeBraze65CustomEventsDataResponse;
	'events.list': BrazeBraze54EventsListResponse;
	'events.listDataSeries': BrazeBraze64CustomEventsAnalyticsResponse;
	'kpi.listDauDataSeries': BrazeBraze67KpiDauDateResponse;
	'kpi.listMauDataSeries': BrazeBraze68KpiMau30DaysResponse;
	'kpi.listNewUsersDataSeries': BrazeBraze66KpiDailyNewUsersDateResponse;
	'kpi.listUninstallsDataSeries': BrazeBraze69KpiUninstallsDateResponse;
	'messages.deleteSchedule': BrazeBraze82DeleteScheduledMessagesResponse;
	'messages.listScheduledBroadcasts': BrazeBraze81MessagesScheduledResponse;
	'messages.schedule': BrazeBraze85ScheduleMessagesResponse;
	'messages.send': BrazeBraze147SendMessagesResponse;
	'messages.updateSchedule': BrazeBraze88UpdateScheduledMessagesResponse;
	'preferenceCenter.create': BrazeBraze98CreatePreferenceCenterResponse;
	'preferenceCenter.get': BrazeBraze97ViewDetailsPreferenceCenterResponse;
	'preferenceCenter.getUserUrl': BrazeBraze95CreateUrlPreferenceCenterResponse;
	'preferenceCenter.list': BrazeBraze96ListPreferenceCenterResponse;
	'preferenceCenter.replace': BrazeBraze99UpdatePreferenceCenterResponse;
	'purchases.listProducts': BrazeBraze100ProductListResponse;
	'purchases.listQuantitySeries': BrazeBraze70NumberOfPurchasesResponse;
	'purchases.listRevenueSeries': BrazeBraze71RevenueSeriesResponse;
	'segments.get': BrazeBraze74SegmentDetailsResponse;
	'segments.list': BrazeBraze72SegmentResponse;
	'segments.listDataSeries': BrazeBraze73SegmentAnalyticsResponse;
	'sends.createId': BrazeBraze91CreateSendIdsResponse;
	'sends.listDataSeries': BrazeBraze58SendAnalyticsResponse;
	'sessions.listDataSeries': BrazeBraze76SessionsAnalyticsResponse;
	'sms.listInvalidPhoneNumbers': BrazeBraze110QueryInvalidNumbersResponse;
	'sms.removeInvalidPhoneNumbers': BrazeBraze111RemoveInvalidNumbersResponse;
	'subscription.getStatus': BrazeBraze112ListUserSubscriptionGroupStatusResponse;
	'subscription.getUserStatus': BrazeBraze113ListUserSubscriptionGroupsResponse;
	'subscription.updateStatus': BrazeBraze114UpdateUserSubscriptionGroupStatusResponse;
	'subscription.updateStatusByIdentifier': BrazeBraze115UpdateUserSubscriptionGroupStatusV2Response;
	'templates.createEmail': BrazeBraze118CreateEmailTemplateResponse;
	'templates.getEmail': BrazeBraze117SeeEmailTemplateInformationResponse;
	'templates.getEmailTranslation': BrazeBraze130ViewTranslationTemplateResponse;
	'templates.getEmailTranslationsSource': BrazeBraze129ViewSourceTemplateResponse;
	'templates.getWebhookTranslationSource': BrazeBraze133SourceTranslationsResponse;
	'templates.listEmail': BrazeBraze116ListEmailTemplatesResponse;
	'templates.listEmailTranslations': BrazeBraze131ViewTranslationTemplateResponse;
	'templates.listWebhookTranslations': BrazeBraze134TranslationsResponse;
	'templates.replaceEmailTranslations': BrazeBraze132UpdateTemplateResponse;
	'templates.replaceWebhookTranslations': BrazeBraze135UpdateTranslationsResponse;
	'templates.updateEmail': BrazeBraze119UpdateEmailTemplateResponse;
	'transactional.send': BrazeBraze92SendTransactionalMessageResponse;
	'users.cancelSegmentExport': BrazeBraze75CancelExportResponse;
	'users.createAliases': BrazeBraze136AliasResponse;
	'users.deleteMany': BrazeBraze138DeleteUsersResponse;
	'users.exportGlobalControlGroup': BrazeBraze77UsersGlobalControlGroupResponse;
	'users.exportIds': BrazeBraze139ExportUsersByIdResponse;
	'users.exportSegment': BrazeBraze78UsersSegmentResponse;
	'users.identify': BrazeBraze142IdentifyUsersResponse;
	'users.merge': BrazeBraze143MergeUsersResponse;
	'users.removeExternalIds': BrazeBraze140RemoveExternalIdsResponse;
	'users.renameExternalIds': BrazeBraze141RenameExternalIdsResponse;
	'users.track': BrazeBraze144TrackResponse;
	'users.trackMany': BrazeBraze145TrackBulkResponse;
	'users.trackSync': BrazeBraze146TrackSyncResponse;
	'users.updateAliases': BrazeBraze137AliasResponse;
};
