// Generated from Attentive's OpenAPI spec (https://docs.attentive.com/openapi/attentive-api-bundled.yaml + https://docs.attentive.com/openapi/attentive-api-bundled-v2.yaml, version v1 / 2.0.0,
// fetched 2026-12-10); attentive-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request body fields in one object. Outputs
// make every declared field optional and nullable; zod keeps fields the spec does not
// list. Regenerate rather than edit.

export type AttentiveJsonValue =
	| null
	| boolean
	| number
	| string
	| AttentiveJsonValue[]
	| { [key: string]: AttentiveJsonValue | undefined };

export const ATTENTIVE_OPERATION_IDS = [
	'me.get',
	'webhooks.list',
	'webhooks.create',
	'webhooks.update',
	'webhooks.delete',
	'events.productView',
	'events.addToCart',
	'events.purchase',
	'coupons.addCodes',
	'events.custom',
	'attributes.get',
	'attributes.set',
	'subscriptions.get',
	'subscriptions.subscribe',
	'subscriptions.unsubscribe',
	'productCatalog.listUploads',
	'productCatalog.getUpload',
	'privacy.createDeleteRequest',
	'privacy.getDeleteRequest',
	'identity.addIdentifiers',
	'me.getV2',
	'users.upsert',
	'bulkJobs.get',
	'users.bulkUpsert',
	'segments.addMembers',
	'segments.removeMembers',
	'segments.list',
	'segments.create',
	'segments.get',
	'segments.update',
	'segments.archive',
	'segments.clear',
	'segments.getClearStatus',
] as const;

/**
 * An empty 2xx answer (Y105: a day with no data), or the documented 204 with its reason.
 */
export type AttentiveNoData = {
	noData: true;
	status?: number;
	reason?: string;
};

/** A documented answer, or no data; the answer's fields read as undefined on the no-data side. */
export type AttentiveOrNoData<T> = T extends readonly unknown[]
	? T | AttentiveNoData
	:
			| T
			| (AttentiveNoData & {
					[K in Exclude<keyof T, keyof AttentiveNoData>]?: undefined;
			  });

/**
 * A write Attentive accepted (2xx) whose answer isn't the documented shape: no
 * body, a body on a route documented without one, or a body the output schema
 * refused (`schemaMismatch` says how). The write still happened (Y90).
 */
export type AttentiveLandedWrite =
	| { success: true; status: number; body?: AttentiveJsonValue }
	| { status: number; body: AttentiveJsonValue; schemaMismatch: string };

export type AttentiveOperationId = (typeof ATTENTIVE_OPERATION_IDS)[number];

export type AttentiveCreateUserAttributesRequestDtoV21Input = {
	/** Personal details about the user. These attributes will take priority over custom properties. All fields are considered optional. */
	attributes?: {
		/** The user's first name. */
		firstName?: string;
		/** The user's last name. */
		lastName?: string;
		/** An object containing additional personal and professional details. */
		demographic?: {
			/** The user's preferred language. */
			language?: string;
			/** The user's date of birth in YYYY-MM-DD (ISO-8601 format). */
			dateOfBirth?: string;
			/** The user's age. */
			age?: number;
			/** The organization the user is associated with. */
			organization?: string;
			/** The user's title (e.g., Mr, Ms, Dr). */
			title?: string;
			/** The user's website URL. */
			website?: string;
		};
		/** An object containing the user's address and geographical details. */
		location?: {
			/** The first line of the address (e.g., street name and number). */
			address1?: string;
			/** The second line of the address (e.g., apartment or suite). */
			address2?: string;
			/** The city where the user is located. */
			city?: string;
			/** The state where the user is located. */
			state?: string;
			/** The postal or ZIP code. */
			zip?: string;
			/** The geographical latitude. */
			latitude?: string;
			/** The geographical longitude. */
			longitude?: string;
			/** The country of the user provided in ISO-3166-1 format */
			country?: string;
			/** The region of the user in ISO-3166-2 format */
			region?: string;
			/** The user's timezone (e.g., EST). */
			timezone?: string;
		};
		/** An object representing the user's locale information. */
		locale?: {
			/** The preferred language in ISO 639-1 format. */
			language?: string;
			/** The user's country in ISO 3166-1 alpha-2 format. */
			country?: string;
		};
		/** A key-value object for custom attributes. Please use the correct primitive type for the value. DateTime strings must adhere to ISO-8601 format for proper recognition. Custom attributes support the following data types: `number`, `boolean`, `string`, `date`, and `enum`. When a custom attribute… */
		custom?: Record<string, AttentiveJsonValue>;
	};
	/** An array of subscription details, defining how the user prefers to receive communications. Notes: A legal disclosure is required when a user is opted-in programmatically. For marketing messages, required [legal… */
	subscriptions?: Array<{
		/** A string identifying the source of the user's sign-up. */
		signUpSourceId: string;
		/** The communication channel the user is subscribed to (e.g., TEXT). Supported channels include: TEXT. EMAIL. */
		channel: 'TEXT' | 'EMAIL';
		/** Opt in subscriber silently (do not send a Reply Y to subscribe text). NOTE: This property is disabled (set to false) by default. We strongly recommend maintaining the standard double opt-in flow, as it serves important legal and compliance purposes. If you want to enable single opt-in, we… */
		singleOptIn?: boolean;
	}>;
	/** Contains various identifiers used to uniquely identify the user. Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, add to the attributes payload.… */
	identifiers?: {
		/** The user's email address. */
		email?: string;
		/** The user's phone number. */
		phone?: string;
		/** The user's Shopify ID, if applicable. */
		shopifyId?: string;
		/** The user's Klaviyo ID, if applicable. */
		klaviyoId?: string;
		/** Your own unique identifier to be associated with a user to be associated with a user through a phone, email, shopify id, klaviyo id, or custom identifier. Please do NOT put Shopify IDs or Klaviyo IDs here, there are dedicated fields for those identifiers. There is a 100-character limit. */
		clientUserId?: string;
		customIdentifiers?: Array<AttentiveCustomIdentifierInput>;
	};
};

/** An object containing custom identifiers to associate with an incoming user */
export type AttentiveCustomIdentifierInput = {
	/** The name of the custom identifier. */
	key: string;
	/** The value of the custom identifier. */
	value: string;
};

/** Namespaced custom identifier and value */
export type AttentiveCustomIdentifierDtoInput = {
	name?: string;
	value?: string;
};

export type AttentiveCustomIdentifierDto1Input = {
	name: string;
	value: string;
};

/** User associated with the action. Note that this is a visitor to the site and does not need to be actively subscribed to Attentive. Phone, email, or an external identifier (clientUserId or another custom identifier) are required */
export type AttentiveEventUserInput = {
	/** Phone number of the user associated with the action. [E.164 format](https://en.wikipedia.org/wiki/E.164) is required. This field is required if either email or an externalIdentifier is not provided. */
	phone?: string;
	/** Email of the user associated with the action. This field is required if either phone or an externalIdentifier is not provided. */
	email?: string;
	externalIdentifiers?: AttentiveExternalIdentifiersInput;
};

/** clientUserId or another custom identifier. This field is required if either phone or email is not provided. If using an external identifier instead of phone or email, the external identifier must first be associated with a phone or email using the Identity API. */
export type AttentiveExternalIdentifiersInput = {
	/** (optional) Your primary ID for a user */
	clientUserId?: string;
	/** (optional) Namespaced custom identifiers and their values. */
	customIdentifiers?: Array<{
		name?: string;
		value?: string;
	}>;
};

export type AttentiveLocaleDtoInput = {
	/** Two-letter language code of the locale. [ISO 639-1 alpha 2](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) is required. Values are case sensitive and must match exactly. */
	language?: string;
	/** Two-letter country code of the locale. [ISO-3166-1 alpha 2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) is required. Values are case sensitive and must match exactly. */
	country?: string;
};

/** External Identifiers for a user */
export type AttentiveNewExternalIdentifierDtoInput = {
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	clientUserId?: string;
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	shopifyId?: string;
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	klaviyoId?: string;
	customIdentifiers?: Array<AttentiveCustomIdentifierDtoInput>;
};

/** Optional notification properties to override */
export type AttentiveNotificationConfigDtoInput = {
	/** Standard language tags as defined by the ISO. Currently only supports en-US and fr-CA. Case sensitive, must match exactly. */
	language?: string;
	/** A boolean representing if a user should not receive a confirmation message upon unsubscribing. Assumed false by default. */
	disabled?: boolean;
};

export type AttentivePriceInput = {
	/** The price of the product. */
	value: number;
	/** The currency used for the price in [ISO 4217 format](https://www.iso.org/iso-4217-currency-codes.html). */
	currency?: string;
};

export type AttentiveProductRequestInput = {
	/** A unique identifier for the product (i.e. "T-Shirt"). If you are providing a [Google Shopping Feed](https://support.google.com/merchants/answer/7052112?hl=en), this should be [item_group_id](https://support.google.com/merchants/answer/6324507). If you don't have an… */
	productId: string;
	/** A unique identifier for the product variant (i.e. "Medium Blue T-Shirt"). If you are providing a [Google Shopping Feed](https://support.google.com/merchants/answer/7052112?hl=en), this should be [id](https://support.google.com/merchants/answer/6324405). If you are using Shopify, this should be… */
	productVariantId: string;
	/** A link to the image of the product. The image should not be larger than 500kb. This image will be used when sending MMS text messages. */
	productImage?: string;
	/** The URL for the product. */
	productUrl?: string;
	/** The name of the product. This should be in a format that could be used directly in a message. */
	name?: string;
	/** The price and currency of the product. */
	price: Array<AttentivePriceInput>;
	/** The number of products. */
	quantity?: number;
};

export type AttentiveSalesChannelInput = {
	/** The type of sales channel. */
	channelType?:
		| 'WEB'
		| 'IOS_APP'
		| 'ANDROID_APP'
		| 'IN_STORE'
		| 'PHONE'
		| 'OTHER'
		| '';
};

/** A segment member identified by one or more of: email, phone, or clientUserId. At least one identifier must be provided. Multiple identifiers can be provided to increase matching accuracy. */
export type AttentiveSegmentMemberInput = {
	/** The member's email address. Use this to identify users by their email. At least one of email, phone, or clientUserId must be provided. */
	email?: string;
	/** The member's phone number in E.164 format (e.g., +14155551234). At least one of email, phone, or clientUserId must be provided. E.164 Format Requirements: Must start with '+'. Include country code. No spaces, dashes, or parentheses. */
	phone?: string;
	/** Your system's unique identifier for this user. Use this when you want to identify users by your own internal ID system. At least one of email, phone, or clientUserId must be provided. Maximum 100 characters. */
	clientUserId?: string;
};

/** A type and channel combination. */
export type AttentiveSubscriptionDtoInput = {
	type?: 'MARKETING' | 'TRANSACTIONAL' | 'CHECKOUT_ABANDONED' | 'CONTACT';
	channel?: 'TEXT' | 'EMAIL';
};

/** User associated with the action. Note that this is a visitor to the site and does not need to be actively subscribed to Attentive. */
export type AttentiveUserDto1Input = {
	/** Phone number of the user associated with the action. [E.164 format](https://en.wikipedia.org/wiki/E.164) is required. This field is required if email is not provided. */
	phone?: string;
	/** Email of the user associated with the action. This field is required if phone is not provided. */
	email?: string;
};

/** A subscription and a status indicating whether the subscription for this particular user was newly created or was previously created (i.e. already existed) */
export type AttentiveAddSubscriptionResponseDto = {
	subscription?: AttentiveSubscriptionDto | null;
	subscriptionCreationStatus?: AttentiveSubscriptionCreationStatus | null;
};

export type AttentiveAddSubscriptionsResponseDto = {
	user?: AttentiveUserDto1 | null;
	externalIdentifiers?: AttentiveNewExternalIdentifierDto | null;
	subscriptionResponses?: Array<AttentiveAddSubscriptionResponseDto> | null;
};

export type AttentiveBulkJobStatusResponse = {
	/** A unique identifier representing the submitted batch job. Use this ID to query the job's status, retrieve results, or diagnose any errors related to the job. This ID is returned upon successful job submission and required for all follow-up actions related to the batch. */
	bulkJobId?: string | null;
	/** The current state of the batch job. Typical values are: `IN_PROGRESS` – The job has been accepted and its records are being processed. `COMPLETED` – The job finished successfully. The `url` field contains a link to download the results. `NEEDS_REVIEW` and `CANCELLED` are rare but possible values. */
	status?: string | null;
	/** The total number of records included in the batch job. This represents the full count of items submitted for processing, regardless of whether they ultimately succeeded or failed. */
	totalRecords?: number | null;
	/** A direct URL to download the results of the batch job, when available. This field is typically populated once the job has completed successfully. The file will contain per-record results in a JSON Lines (.jsonl) file. */
	url?: string | null;
};

export type AttentiveBulkSuccessResponse = {
	/** A human-readable message confirming that the bulk job was successfully submitted. */
	message?: string | null;
	/** A unique identifier representing the submitted batch job. Use this ID to query the job's status, retrieve results, or diagnose any errors related to the job. This ID is returned upon successful job submission and required for all follow-up actions related to the batch. */
	batchJobId?: string | null;
};

export type AttentiveCatalogUploadErrorResponse = {
	/** The class of validation error */
	errorType?: string | null;
	/** Detailed validation error message */
	errorMessage?: string | null;
	/** The line number for the given validation error in your file/catalog upload */
	lineNum?: number | null;
};

export type AttentiveCatalogUploadResponse = {
	/** The identifier for this product catalog upload */
	uploadId?: string | null;
	/** The workflow state the product catalog upload is in. Workflow is `initialized` -> `validating` -> `validated` -> `completed`. The ideal end state is to reach `completed` without any validation errors. This indicates Attentive ingested everything in your upload. */
	status?: string | null;
	/** The format validation errors that were thrown. We show up to 10 errors for every validation type to reduce noise. */
	errors?: Array<AttentiveCatalogUploadErrorResponse> | null;
	/** The number of products we've so far seen for validation in your upload */
	productsReceived?: number | null;
	/** The number of products we've successfully validated in your upload */
	productsProcessed?: number | null;
	/** When Attentive has last updated the status and stats */
	lastUpdated?: string | null;
	/** When this catalog upload will no longer be available */
	expires?: string | null;
	/** The pre-signed URL to upload your product catalog to */
	uploadUrl?: string | null;
	/** Flag for avoiding saving the data. If set to `true`, the data will not be saved by Attentive. Useful for testing the validation */
	validateOnly?: boolean | null;
};

export type AttentiveClearSegmentMembersResponse = {
	/** The status of the request. `ACCEPTED` indicates the clear members request was received and will be processed asynchronously. */
	status?: string | null;
	/** A human-readable message about the request status */
	message?: string | null;
};

export type AttentiveClearSegmentStatusResponse = {
	/** The status of the most recent clear-segment operation. `RUNNING` indicates the operation is still in progress. `COMPLETED` indicates the operation finished successfully. `FAILED` indicates the operation encountered an error. `NOT_FOUND` indicates no clear operation has been performed for this… */
	status?: string | null;
	/** The timestamp when the clear operation started processing */
	startedAt?: string | null;
	/** The timestamp when the clear operation finished. Only present when status is COMPLETED or FAILED. */
	completedAt?: string | null;
	/** A description of why the clear operation failed. Only present when status is FAILED. */
	failureReason?: string | null;
};

export type AttentiveCreateSegmentResponse = {
	/** The external segment ID (client-facing identifier) */
	externalId?: string | null;
	/** The name of the segment */
	name?: string | null;
	/** The description of the segment */
	description?: string | null;
};

export type AttentiveCreateWebhookResponseDto = {
	/** The id of the installed webhook */
	id?: string | null;
	/** The destination url of the webhook */
	url?: string | null;
	/** The list of events this webhook is subscribed to */
	events?: Array<string> | null;
	/** The type of webhook; can be either `INSTALLED` or `CREATOR` */
	type?: string | null;
	/** (optional) Date (YYYY-MM-DD hh:mm:ss) of when the webhook was deleted if it was deleted */
	disabledAt?: string | null;
};

/** Namespaced custom identifier and value */
export type AttentiveCustomIdentifierDto = {
	name?: string | null;
	value?: string | null;
};

/** A user's eligibility to receive messages for a subscription. */
export type AttentiveEligibilityDto = {
	/** A boolean representing a user's eligibility to receive messages for a subscription. */
	isEligible?: boolean | null;
};

export type AttentiveGetCustomAttributesResponse = Array<{
	/** Name of the custom attribute */
	name?: string | null;
	/** Value of the custom attribute */
	value?: string | null;
}>;

export type AttentiveGetMeResponseDto = {
	/** The application name. */
	applicationName?: string | null;
	/** The Attentive domain name. */
	attentiveDomainName?: string | null;
	/** The company name in the Attentive platform. */
	companyName?: string | null;
	/** The contact email associated with the application. */
	contactEmail?: string | null;
	/** The installer company ID */
	companyId?: string | null;
};

export type AttentiveGetMeResponseDtoV2 = {
	/** The application name. */
	applicationName?: string | null;
	/** The Attentive domain name. */
	attentiveDomainName?: string | null;
	/** The company name in the Attentive platform. */
	companyName?: string | null;
	/** The contact email associated with the application. */
	contactEmail?: string | null;
	/** The installer company ID */
	companyId?: string | null;
};

/** A list of the subscriptions that a subscriber is eligible to receive messages for. */
export type AttentiveGetSubscriptionsResponseDto = {
	subscriptionEligibilities?: Array<AttentiveSubscriptionEligibilityDto> | null;
};

export type AttentiveGetWebhookResponseDto = {
	/** The id of the installed webhook */
	id?: string | null;
	/** The destination url of the webhook */
	url?: string | null;
	/** The type of webhook; can be either `SUBSCRIPTION` or `STATIC` */
	type?: string | null;
	/** The list of events this webhook is subscribed to */
	events?: Array<string> | null;
	/** The installer company ID */
	companyId?: string | null;
	/** (optional) Date (YYYY-MM-DD hh:mm:ss) of when the webhook was deleted if it was deleted */
	disabledAt?: string | null;
};

export type AttentiveGetWebhooksResponseDto = {
	webhooks?: Array<AttentiveGetWebhookResponseDto> | null;
};

export type AttentiveListSegmentsResponse = {
	segments?: Array<AttentiveSegmentResponse> | null;
	/** Cursor for pagination (null if no more results) */
	cursor?: string | null;
	/** Whether there are more results available */
	hasMore?: boolean | null;
};

/** External Identifiers for a user */
export type AttentiveNewExternalIdentifierDto = {
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	clientUserId?: string | null;
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	shopifyId?: string | null;
	/** Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, use our Custom Attributes API. Avoid sending null values or empty strings. If you don't have a… */
	klaviyoId?: string | null;
	customIdentifiers?: Array<AttentiveCustomIdentifierDto> | null;
};

export type AttentivePrivacyRequestDto = {
	/** ID of the privacy request. */
	id?: string | null;
	/** Status of the request. */
	processed?: boolean | null;
	/** Type of the request. */
	type?: string | null;
	/** Email of a subscriber. */
	subjectEmail?: string | null;
	/** Phone of a subscriber. */
	subjectPhone?: string | null;
	/** An optional message for an audit trail. */
	requestMsg?: string | null;
	/** Timestamp of when the request was made. */
	requestDateTime?: string | null;
	/** Timestamp of when processing of the request began. */
	processingStartDateTime?: string | null;
	/** Timestamp of when processing of the request completed. */
	processingEndDateTime?: string | null;
};

export type AttentiveSegmentResponse = {
	/** The external segment ID (client-facing identifier) */
	externalId?: string | null;
	/** The name of the segment */
	name?: string | null;
	/** The description of the segment */
	description?: string | null;
	/** When the segment was created (ISO 8601 format) */
	created?: string | null;
	/** When the segment was last updated (ISO 8601 format) */
	updated?: string | null;
};

export type AttentiveSubscriptionCreationStatus = string;

/** A type and channel combination. */
export type AttentiveSubscriptionDto = {
	type?: string | null;
	channel?: string | null;
};

/** A subscription and a boolean indicating whether the user is eligible to receive messages for that subscription. */
export type AttentiveSubscriptionEligibilityDto = {
	subscription?: AttentiveSubscriptionDto | null;
	eligibility?: AttentiveEligibilityDto | null;
};

export type AttentiveSubscriptionUnsubscribeStatus = string;

/** A successful response. */
export type AttentiveSuccess = {
	/** Indicates whether the request was successful. */
	success?: boolean | null;
	/** A message with the result of the request. */
	message?: string | null;
};

/** A subscription and a status indicating whether the subscription for this particular user was newly unsubscribed or was previously unsubscribed (i.e. already opted-out) */
export type AttentiveUnsubscribeSubscriptionResponseDto = {
	subscription?: AttentiveSubscriptionDto | null;
	subscriptionUnsubscribeStatus?: AttentiveSubscriptionUnsubscribeStatus | null;
};

export type AttentiveUnsubscribeSubscriptionsResponseDto = {
	user?: AttentiveUserDto1 | null;
	subscriptionResponses?: Array<AttentiveUnsubscribeSubscriptionResponseDto> | null;
};

export type AttentiveUpdateWebhookResponseDto = {
	/** The id of the installed webhook */
	id?: string | null;
	/** The destination url of the webhook */
	url?: string | null;
	/** The list of events this webhook is subscribed to */
	events?: Array<string> | null;
	/** The type of webhook; can be either `INSTALLED` or `CREATOR` */
	type?: string | null;
	/** (optional) Date (YYYY-MM-DD hh:mm:ss) of when the webhook was deleted if it was deleted */
	disabledAt?: string | null;
};

/** User associated with the action. Note that this is a visitor to the site and does not need to be actively subscribed to Attentive. */
export type AttentiveUserDto1 = {
	/** Phone number of the user associated with the action. [E.164 format](https://en.wikipedia.org/wiki/E.164) is required. This field is required if email is not provided. */
	phone?: string | null;
	/** Email of the user associated with the action. This field is required if phone is not provided. */
	email?: string | null;
};

export type AttentiveOperationInputs = {
	'me.get': Record<string, never>;
	'webhooks.list': Record<string, never>;
	'webhooks.create': {
		/** The destination url of the webhook */
		url?: string;
		/** The list of events this webhook is subscribed to */
		events?: Array<string>;
	};
	'webhooks.update': {
		/** The id of the webhook to update */
		webhookId: string;
		/** The destination url of the webhook */
		url?: string;
		/** The list of events this webhook is subscribed to */
		events?: Array<string>;
		/** (optional) Disable the webhook endpoint if set to true. */
		disabled?: boolean;
	};
	'webhooks.delete': {
		/** id of the webhook to delete */
		webhookId: string;
	};
	'events.productView': {
		/** List of items viewed. */
		items: Array<AttentiveProductRequestInput>;
		/** Timestamp of when the action occurred in [ISO 8601 format](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#date.and.time.format.examples). If the timestamp is older than 12 hours, it will not trigger any relevant journeys. If no timestamp is provided, it is assumed the event occurred… */
		occurredAt?: string;
		user: AttentiveEventUserInput;
	};
	'events.addToCart': {
		/** List of items added to cart. */
		items: Array<AttentiveProductRequestInput>;
		/** Timestamp of when the action occurred in [ISO 8601 format](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#date.and.time.format.examples). If the timestamp is older than 12 hours, it will not trigger any relevant journeys. If no timestamp is provided, it is assumed the event occurred… */
		occurredAt?: string;
		user: AttentiveEventUserInput;
	};
	'events.purchase': {
		/** List of items purchased. */
		items: Array<AttentiveProductRequestInput>;
		orderId?: string;
		salesChannel?: AttentiveSalesChannelInput;
		/** Timestamp of when the action occurred in [ISO 8601 format](https://xml2rfc.tools.ietf.org/public/rfc/html/rfc3339.html#date.and.time.format.examples). If the timestamp is older than 12 hours, it will not trigger any relevant journeys. If no timestamp is provided, it is assumed the event occurred… */
		occurredAt?: string;
		user: AttentiveEventUserInput;
	};
	'coupons.addCodes': {
		/** The ID created under "Create an Offer" */
		'coupon-pool-id': number;
		/** List of the discount code values. Number of discount codes must be between 0 and 200,000. */
		codes: Array<string>;
		/** Timestamp at which point the discount codes become valid for distribution within Attentive messages. Must be in valid UTC ISO format e.g. 2023-03-04T21:29:25Z. If null, the discount codes never expire. */
		distributionStart?: string;
		/** Timestamp at which point the discount codes become invalid for distribution within Attentive messages. Must be in valid UTC ISO format. */
		distributionStop?: string;
	};
	'events.custom': {
		/** The type of event. This name is case sensitive. "Order shipped" and "Order Shipped" would be considered different event types. The Custom Event type cannot any of the following special characters: double quote "; single quote '; parentheses ( ); curly braces { }; square brackets [ ]; backslash… */
		type: string;
		/** Any metadata associated with the event. Object keys are expected to be strings, and cannot contain any of the following special characters: double quote "; curly braces { }; square brackets [ ]; backslash \; vertical bar |. Object values can be any type. Note that both object keys and object… */
		properties?: {
			/** URL of the image that accompanies MMS. Be sure to add a dynamic product image in the message composer in the Attentive UI when adding a text message step to a journey triggered by the custom event. */
			mediaUrl?: string;
		};
		/** A unique identifier representing this specific event. A UUID is recommended. */
		externalEventId?: string;
		/** Timestamp of when the action occurred in [RFC 3339 format](https://datatracker.ietf.org/doc/html/rfc3339#section-5.8) with required UTC offset. If the timestamp is older than 12 hours, it will not trigger any relevant Journeys. If no timestamp is provided, it is assumed the event occurred when… */
		occurredAt?: string;
		user: AttentiveEventUserInput;
	};
	'attributes.get': {
		/** A user’s phone number in E.164 format. The '+' sign in the phone number must be encoded in the URL query parameter as '%2B' */
		phone?: string;
		/** A user's email */
		email?: string;
	};
	'attributes.set': {
		/** Any metadata associated with the attribute. Object keys are expected to be strings. Object values can be any type. The key will be assigned a type corresponding to the type seen of the first value. For example, if 'Age' is passed with the first value of '24', 'Age' will be typed as a 'Number'.… */
		properties: Record<string, AttentiveJsonValue>;
		user: AttentiveEventUserInput;
	};
	'subscriptions.get': {
		/** A user's phone number we use to fetch subscription eligibility. */
		phone?: string;
		/** A user's email we use to fetch subscription eligibility. */
		email?: string;
	};
	'subscriptions.subscribe': {
		user: AttentiveUserDto1Input;
		/** The unique identifier of the sign-up source. This can be found in the Sign-up Units tab of the Attentive platform in the ID column for any API sign-up method. This field is required if locale is not present. Or, you can contact our White Glove team (whiteglove@attentivemobile.com) or your Client… */
		signUpSourceId?: string;
		externalIdentifiers?: AttentiveNewExternalIdentifierDtoInput;
		locale?: AttentiveLocaleDtoInput;
		subscriptionType?: 'MARKETING' | 'TRANSACTIONAL';
		/** Opt in subscriber silently (do not send a Reply Y to subscribe text). NOTE: This property is disabled (set to false) by default. We strongly recommend maintaining the standard double opt-in flow, as it serves important legal and compliance purposes. If you want to enable single opt-in, we… */
		singleOptIn?: boolean;
		/** Explicitly set subscriber pixel tracking consent. This is implemented in accordance with compliance requirements in France and Italy. French and Italian subscribers have to explicitly opt in to email pixel tracking, so this parameter allows third party developers to create a subscription with… */
		pixelTrackingConsent?: boolean;
	};
	'subscriptions.unsubscribe': {
		user: AttentiveUserDto1Input;
		subscriptions?: Array<AttentiveSubscriptionDtoInput>;
		notification?: AttentiveNotificationConfigDtoInput;
	};
	'productCatalog.listUploads': Record<string, never>;
	'productCatalog.getUpload': {
		/** The upload ID returned from a previous call */
		uploadId: string;
	};
	'privacy.createDeleteRequest': {
		/** Email of a subscriber. Only required if __subjectPhone__ is empty. */
		subjectEmail?: string;
		/** Phone of a subscriber. Only required if __subjectEmail__ is empty. */
		subjectPhone?: string;
		/** An optional message for an audit trail. */
		requestMsg?: string;
		/** ClientUserId of a subscriber. Only required if __subjectEmail__ and __subjectPhone__ is empty. */
		clientUserId?: string;
	};
	'privacy.getDeleteRequest': {
		/** Alphanumeric ID of the request to get */
		id: string;
	};
	'identity.addIdentifiers': {
		/** Phone number used to associate a client user identifier or custom identifier(s) with a user. [E.164 format](https://en.wikipedia.org/wiki/E.164) is required. */
		phone?: string;
		/** Email used to associate a client user identifier or custom identifier(s) with a user. There is a 100 character limit. */
		email?: string;
		/** Shopify Id used to associate a client user identifier or custom identifier(s) with a user. There is a 100 character limit. */
		shopifyId?: string;
		/** Klaviyo Id used to associate a client user identifier or custom identifier(s) with a user. There is a 100 character limit. */
		klaviyoId?: string;
		/** Client user identifier to be associated with a user through a phone, email, shopify id, klaviyo id, or custom identifier. This is a freeform field and can accept any string input. Please do NOT put shopify ids or klaviyo ids here, there are dedicated fields for those identifiers. There is a 100… */
		clientUserId?: string;
		/** Custom identifier(s) to be associated with a user through a phone, email, shopify id, klaviyo id, client user identifier, or another custom identifier. There is a 100 character limit. */
		customIdentifiers?: Array<AttentiveCustomIdentifierDto1Input>;
	};
	'me.getV2': Record<string, never>;
	'users.upsert': {
		/** Personal details about the user. These attributes will take priority over custom properties. All fields are considered optional. */
		attributes?: {
			/** The user's first name. */
			firstName?: string;
			/** The user's last name. */
			lastName?: string;
			/** An object containing additional personal and professional details. */
			demographic?: {
				/** The user's preferred language. */
				language?: string;
				/** The user's date of birth in YYYY-MM-DD (ISO-8601 format). */
				dateOfBirth?: string;
				/** The user's age. */
				age?: number;
				/** The organization the user is associated with. */
				organization?: string;
				/** The user's title (e.g., Mr, Ms, Dr). */
				title?: string;
				/** The user's website URL. */
				website?: string;
			};
			/** An object containing the user's address and geographical details. */
			location?: {
				/** The first line of the address (e.g., street name and number). */
				address1?: string;
				/** The second line of the address (e.g., apartment or suite). */
				address2?: string;
				/** The city where the user is located. */
				city?: string;
				/** The state where the user is located. */
				state?: string;
				/** The postal or ZIP code. */
				zip?: string;
				/** The geographical latitude. */
				latitude?: string;
				/** The geographical longitude. */
				longitude?: string;
				/** The country of the user provided in ISO-3166-1 format */
				country?: string;
				/** The region of the user in ISO-3166-2 format */
				region?: string;
				/** The user's timezone (e.g., EST). */
				timezone?: string;
			};
			/** An object representing the user's locale information. */
			locale?: {
				/** The preferred language in ISO 639-1 format. */
				language?: string;
				/** The user's country in ISO 3166-1 alpha-2 format. */
				country?: string;
			};
			/** A key-value object for custom attributes. Please use the correct primitive type for the value. DateTime strings must adhere to ISO-8601 format for proper recognition. Custom attributes support the following data types: `number`, `boolean`, `string`, `date`, and `enum`. When a custom attribute… */
			custom?: Record<string, AttentiveJsonValue>;
		};
		/** An array of subscription details, defining how the user prefers to receive communications. You can subscribe a user to multiple channels (TEXT and EMAIL) in a single request by including separate subscription objects for each channel. Each subscription object represents one channel subscription.… */
		subscriptions?: Array<{
			/** A string identifying the source of the user's sign-up. */
			signUpSourceId: string;
			/** The communication channel the user is subscribed to (e.g., TEXT). Supported channels include: TEXT. EMAIL. */
			channel: 'TEXT' | 'EMAIL';
			/** Opt in subscriber silently (do not send a Reply Y to subscribe text). NOTE: This property is disabled (set to false) by default. We strongly recommend maintaining the standard double opt-in flow, as it serves important legal and compliance purposes. If you want to enable single opt-in, we… */
			singleOptIn?: boolean;
		}>;
		/** Contains various identifiers used to uniquely identify the user. Notes: Sending duplicate values could lead to unintentionally bridging users together. Don't use customIdentifiers to send attributes (e.g., first name, last name). To send those types of attributes, add to the attributes payload.… */
		identifiers?: {
			/** The user's email address. */
			email?: string;
			/** The user's phone number. */
			phone?: string;
			/** The user's Shopify ID, if applicable. */
			shopifyId?: string;
			/** The user's Klaviyo ID, if applicable. */
			klaviyoId?: string;
			/** Your own unique identifier to be associated with a user to be associated with a user through a phone, email, shopify id, klaviyo id, or custom identifier. Please do NOT put Shopify IDs or Klaviyo IDs here, there are dedicated fields for those identifiers. There is a 100-character limit. */
			clientUserId?: string;
			customIdentifiers?: Array<AttentiveCustomIdentifierInput>;
		};
	};
	'bulkJobs.get': {
		/** id of the bulk job */
		bulkJobId: string;
	};
	'users.bulkUpsert': {
		/** Array of user attribute records to submit (up to 256 users). */
		users?: Array<AttentiveCreateUserAttributesRequestDtoV21Input>;
	};
	'segments.addMembers': {
		/** The external ID of the segment. This is the client-provided unique identifier for the segment, as defined when creating the segment via the Segment API. */
		externalId: string;
		/** Array of segment members to add or remove. Each member must have at least one identifier (email, phone, or clientUserId). Minimum 1 member, maximum 10,000 members per request. */
		members: Array<AttentiveSegmentMemberInput>;
	};
	'segments.removeMembers': {
		/** The external ID of the segment. This is the client-provided unique identifier for the segment, as defined when creating the segment via the Segment API. */
		externalId: string;
		/** Array of segment members to add or remove. Each member must have at least one identifier (email, phone, or clientUserId). Minimum 1 member, maximum 10,000 members per request. */
		members: Array<AttentiveSegmentMemberInput>;
	};
	'segments.list': {
		/** Filter by segment name (partial match). Cannot be empty or whitespace only. */
		name?: string;
		/** Filter by external ID. Cannot be empty or whitespace only. */
		externalId?: string;
		/** Filter by segments updated since this timestamp (ISO 8601 format) */
		updatedSince?: string;
		/** Pagination cursor from previous response. Cannot be empty or whitespace only. */
		cursor?: string;
		/** Maximum number of results to return (default 20, max 1000) */
		limit?: number;
	};
	'segments.create': {
		/** The name of the segment. Cannot be empty or whitespace only. Leading and trailing whitespace will be trimmed. */
		name: string;
		/** Optional description of the segment. If not provided, defaults to "Manual Segment Upload Public API V2". When provided, cannot be empty or whitespace only and must be at least 2 characters. Leading and trailing whitespace will be trimmed. */
		description?: string;
		/** Auto generated if not supplied. Optional externalId set on the segment. Cannot be empty or whitespace only. Leading and trailing whitespace will be trimmed. */
		externalId?: string;
	};
	'segments.get': {
		/** External ID of the segment */
		externalId: string;
	};
	'segments.update': {
		/** External ID of the segment */
		externalId: string;
		/** The name of the segment. If provided, cannot be empty or whitespace only and must be at most 240 characters. Leading and trailing whitespace will be trimmed. At least one field (name or description) must be provided for PATCH. */
		name?: string;
		/** The description of the segment. If provided, cannot be empty or whitespace only, must be at least 2 characters, and at most 500 characters. Leading and trailing whitespace will be trimmed. At least one field (name or description) must be provided for PATCH. */
		description?: string;
	};
	'segments.archive': {
		/** External ID of the segment to archive */
		externalId: string;
	};
	'segments.clear': {
		/** External ID of the segment whose members should be cleared */
		externalId: string;
	};
	'segments.getClearStatus': {
		/** External ID of the segment to check clear status for */
		externalId: string;
	};
};

export type AttentiveOperationOutputs = {
	'me.get': AttentiveOrNoData<AttentiveGetMeResponseDto>;
	'webhooks.list': AttentiveOrNoData<AttentiveGetWebhooksResponseDto>;
	'webhooks.create':
		| AttentiveOrNoData<AttentiveCreateWebhookResponseDto>
		| AttentiveLandedWrite;
	'webhooks.update':
		| AttentiveOrNoData<AttentiveUpdateWebhookResponseDto>
		| AttentiveLandedWrite;
	'webhooks.delete':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'events.productView':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'events.addToCart':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'events.purchase':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'coupons.addCodes':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'events.custom':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'attributes.get': AttentiveOrNoData<AttentiveGetCustomAttributesResponse>;
	'attributes.set':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'subscriptions.get': AttentiveOrNoData<AttentiveGetSubscriptionsResponseDto>;
	'subscriptions.subscribe':
		| AttentiveOrNoData<AttentiveAddSubscriptionsResponseDto>
		| AttentiveLandedWrite;
	'subscriptions.unsubscribe':
		| AttentiveOrNoData<AttentiveUnsubscribeSubscriptionsResponseDto>
		| AttentiveLandedWrite;
	'productCatalog.listUploads': AttentiveOrNoData<
		Array<AttentiveCatalogUploadResponse>
	>;
	'productCatalog.getUpload': AttentiveOrNoData<AttentiveCatalogUploadResponse>;
	'privacy.createDeleteRequest':
		| AttentiveOrNoData<AttentivePrivacyRequestDto>
		| AttentiveLandedWrite;
	'privacy.getDeleteRequest': AttentiveOrNoData<AttentivePrivacyRequestDto>;
	'identity.addIdentifiers':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'me.getV2': AttentiveOrNoData<AttentiveGetMeResponseDtoV2>;
	'users.upsert': AttentiveOrNoData<AttentiveSuccess> | AttentiveLandedWrite;
	'bulkJobs.get': AttentiveOrNoData<AttentiveBulkJobStatusResponse>;
	'users.bulkUpsert':
		| AttentiveOrNoData<AttentiveBulkSuccessResponse>
		| AttentiveLandedWrite;
	'segments.addMembers':
		| AttentiveOrNoData<AttentiveBulkSuccessResponse>
		| AttentiveLandedWrite;
	'segments.removeMembers':
		| AttentiveOrNoData<AttentiveBulkSuccessResponse>
		| AttentiveLandedWrite;
	'segments.list': AttentiveOrNoData<AttentiveListSegmentsResponse>;
	'segments.create':
		| AttentiveOrNoData<AttentiveCreateSegmentResponse>
		| AttentiveLandedWrite;
	'segments.get': AttentiveOrNoData<AttentiveSegmentResponse>;
	'segments.update':
		| AttentiveOrNoData<AttentiveSegmentResponse>
		| AttentiveLandedWrite;
	'segments.archive':
		| {
				/** Attentive accepted the call; it answered with no body. */
				success: true;
		  }
		| AttentiveLandedWrite;
	'segments.clear':
		| AttentiveOrNoData<AttentiveClearSegmentMembersResponse>
		| AttentiveLandedWrite;
	'segments.getClearStatus': AttentiveOrNoData<AttentiveClearSegmentStatusResponse>;
};
