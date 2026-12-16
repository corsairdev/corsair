// One entry per operation in attentive-manifest.json (Attentive's OpenAPI spec). Risk levels
// follow .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { attentiveSchemaEntry } from './openapi-schema';
import { createAttentiveOperation as op } from './operations';

export const attentiveEndpointsNested = {
	attributes: {
		get: op('attributes.get'),
		set: op('attributes.set'),
	},
	bulkJobs: {
		get: op('bulkJobs.get'),
	},
	coupons: {
		addCodes: op('coupons.addCodes'),
	},
	events: {
		addToCart: op('events.addToCart'),
		custom: op('events.custom'),
		productView: op('events.productView'),
		purchase: op('events.purchase'),
	},
	identity: {
		addIdentifiers: op('identity.addIdentifiers'),
	},
	me: {
		get: op('me.get'),
		getV2: op('me.getV2'),
	},
	privacy: {
		createDeleteRequest: op('privacy.createDeleteRequest'),
		getDeleteRequest: op('privacy.getDeleteRequest'),
	},
	productCatalog: {
		getUpload: op('productCatalog.getUpload'),
		listUploads: op('productCatalog.listUploads'),
	},
	segments: {
		addMembers: op('segments.addMembers'),
		archive: op('segments.archive'),
		clear: op('segments.clear'),
		create: op('segments.create'),
		get: op('segments.get'),
		getClearStatus: op('segments.getClearStatus'),
		list: op('segments.list'),
		removeMembers: op('segments.removeMembers'),
		update: op('segments.update'),
	},
	subscriptions: {
		get: op('subscriptions.get'),
		subscribe: op('subscriptions.subscribe'),
		unsubscribe: op('subscriptions.unsubscribe'),
	},
	users: {
		bulkUpsert: op('users.bulkUpsert'),
		upsert: op('users.upsert'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const attentiveEndpointSchemas = {
	'attributes.get': attentiveSchemaEntry('attributes.get'),
	'attributes.set': attentiveSchemaEntry('attributes.set'),
	'bulkJobs.get': attentiveSchemaEntry('bulkJobs.get'),
	'coupons.addCodes': attentiveSchemaEntry('coupons.addCodes'),
	'events.addToCart': attentiveSchemaEntry('events.addToCart'),
	'events.custom': attentiveSchemaEntry('events.custom'),
	'events.productView': attentiveSchemaEntry('events.productView'),
	'events.purchase': attentiveSchemaEntry('events.purchase'),
	'identity.addIdentifiers': attentiveSchemaEntry('identity.addIdentifiers'),
	'me.get': attentiveSchemaEntry('me.get'),
	'me.getV2': attentiveSchemaEntry('me.getV2'),
	'privacy.createDeleteRequest': attentiveSchemaEntry(
		'privacy.createDeleteRequest',
	),
	'privacy.getDeleteRequest': attentiveSchemaEntry('privacy.getDeleteRequest'),
	'productCatalog.getUpload': attentiveSchemaEntry('productCatalog.getUpload'),
	'productCatalog.listUploads': attentiveSchemaEntry(
		'productCatalog.listUploads',
	),
	'segments.addMembers': attentiveSchemaEntry('segments.addMembers'),
	'segments.archive': attentiveSchemaEntry('segments.archive'),
	'segments.clear': attentiveSchemaEntry('segments.clear'),
	'segments.create': attentiveSchemaEntry('segments.create'),
	'segments.get': attentiveSchemaEntry('segments.get'),
	'segments.getClearStatus': attentiveSchemaEntry('segments.getClearStatus'),
	'segments.list': attentiveSchemaEntry('segments.list'),
	'segments.removeMembers': attentiveSchemaEntry('segments.removeMembers'),
	'segments.update': attentiveSchemaEntry('segments.update'),
	'subscriptions.get': attentiveSchemaEntry('subscriptions.get'),
	'subscriptions.subscribe': attentiveSchemaEntry('subscriptions.subscribe'),
	'subscriptions.unsubscribe': attentiveSchemaEntry(
		'subscriptions.unsubscribe',
	),
	'users.bulkUpsert': attentiveSchemaEntry('users.bulkUpsert'),
	'users.upsert': attentiveSchemaEntry('users.upsert'),
	'webhooks.create': attentiveSchemaEntry('webhooks.create'),
	'webhooks.delete': attentiveSchemaEntry('webhooks.delete'),
	'webhooks.list': attentiveSchemaEntry('webhooks.list'),
	'webhooks.update': attentiveSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof attentiveEndpointsNested>;

export const attentiveEndpointMeta = {
	'attributes.get': {
		riskLevel: 'read',
		description:
			'Make a call to this endpoint to retrieve all custom attribute data associated with a user. You can query this endpoint by either phone or email. Note: You must include a single query parameter, phone or email. Including both will result in a 400 error.',
	},
	'attributes.set': {
		riskLevel: 'write',
		description:
			'Make a call to this endpoint for any attribute-based data. There are no limits to the amount of custom attributes that can be created. Note that you can create net-new properties with this API, however, it cannot be used to create new values for an existing UI-created property name. If a property name is created through the Attentive platform, all possible property values must also be defined in the platform. For example, if a property has possible values of "Adult, Teen, Children\'s", those are the only values that will be accepted through the API. This does not apply for properties with the type "Custom input", for example: Full Name. Also, please note that the API does not support arrays. For example, attempting to pass an array such as \'["chicago", "new york"]\' for an attribute like \'favorite_city\' will result in a 400 error. Note : The maximum length for an attribute name is 200 characters.',
	},
	'bulkJobs.get': {
		riskLevel: 'read',
		description:
			"Checks the status of a bulk ingestion job identified by bulkJobId. This endpoint returns the current state of the job (`IN_PROGRESS`, `NEEDS_REVIEW`, `COMPLETED`, or `CANCELLED`) along with the total record count and, once the job has completed successfully, a link to download the results. If the job has completed successfully, the response includes a downloadable link to a `.jsonl` (JSON Lines) file containing a record of each request and its corresponding response. User's can audit results or process downstream outcomes of the bulk operation. You can fetch requests up to 2 weeks old. Scopes Required: No Additional scopes required. Default Rate Limit: 100 requests per second.",
	},
	'coupons.addCodes': {
		riskLevel: 'write',
		description:
			'Note: Once the offer(s) has been created, please reach out to an Attentive team member to enable this API feature for you Make a call to this asynchronous endpoint to create new discount codes in an existing offer. Validation rules Maximum of 200,000 discount codes per request. distributionStart must be before distributionStop, in UTC ISO format (e.g., 2023-02-14T21:29:25Z). Date ranges must not overlap with ranges from previous uploads to the same offer. Uploading to an existing range is allowed. All uploads in an offer must use the same distribution type. If previous uploads include expiration dates, new uploads must also include them, and vice versa. The offer (coupon pool) must exist and belong to your account. Sync behavior Check the status on the offer to monitor progress. If it still says SYNCING, the uploads may not be ready yet.',
	},
	'events.addToCart': {
		riskLevel: 'destructive',
		description:
			'Make a call to this endpoint when a user adds a product to their shopping cart. Records an add to cart; cart-abandonment journeys can text the person.',
	},
	'events.custom': {
		riskLevel: 'destructive',
		description:
			'Make a call to this endpoint for any event-based data representing user actions. Records a custom event for a person; journeys triggered by it send them messages.',
	},
	'events.productView': {
		riskLevel: 'destructive',
		description:
			'Make a call to this endpoint when a user views a product. Records a product view; browse-abandonment journeys can text the person.',
	},
	'events.purchase': {
		riskLevel: 'destructive',
		description:
			'Make a call to this endpoint when a user generates an order or purchase. Records a purchase; post-purchase journeys can text the person.',
	},
	'identity.addIdentifiers': {
		riskLevel: 'write',
		description:
			'Make a call to this endpoint to associate a client user identifier or custom identifier(s) with other identifiers. A client user or custom identifier needs to be accompanied by at least one other identifier of the following types: phone, email, shopify id, klaviyo id, client user identifier, or custom identifier.',
	},
	'me.get': {
		riskLevel: 'read',
		description:
			'Make a call to this endpoint to test your unique token that you generate in the Attentive product.',
	},
	'me.getV2': {
		riskLevel: 'read',
		description:
			'Make a call to this endpoint to test your unique token that you generate in the Attentive product.',
	},
	'privacy.createDeleteRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Make a call to this endpoint to create a new privacy deletion request. This will delete a subscriber within thirty days, provided the call was successful. Use the GET endpoint with the id returned to confirm deletion. Deletes a subscriber and their data within 30 days; it can't be undone.",
	},
	'privacy.getDeleteRequest': {
		riskLevel: 'read',
		description:
			'Gets a privacy (CCPA) deletion request and whether it has been processed.',
	},
	'productCatalog.getUpload': {
		riskLevel: 'read',
		description:
			'Gets one product catalog upload: its workflow state (initialized, validating, validated, completed) and any validation errors.',
	},
	'productCatalog.listUploads': {
		riskLevel: 'read',
		description:
			'Make a call to this endpoint to list recent catalog uploads with their statuses to gain visibility into the ingestion workflow in order of creation. See the POST of this endpoint for details. `Expires` indicates how long you can wait before uploading the product catalog file. If the catalog upload expires, then we will no longer process the file that you upload and you will need to initiate a new catalog upload.',
	},
	'segments.addMembers': {
		riskLevel: 'write',
		description:
			'Add members to a segment in bulk. This endpoint accepts 1 to 10,000 members per request. Members are identified by email, phone number, and/or client user ID. The request is validated, queued for asynchronous processing, and a unique batch job ID is returned for tracking the status. Request Limits: Minimum: 1 member per request. Maximum: 10,000 members per request. Each individual record must not exceed 1 MiB (1,048,576 bytes); oversized records are rejected with a `413` in the job results and are not processed. At least one identifier (email, phone, or clientUserId) required per member. Processing: Jobs are processed asynchronously. Use the batch job ID to check status via `GET /v2/bulk/job/{bulkJobId}`. Results available as downloadable `.jsonl` file when completed. Scopes Required: [segments:all] Default Rate Limit: 100 requests per second.',
	},
	'segments.archive': {
		riskLevel: 'destructive',
		description:
			'Archives (soft deletes) a segment by external ID. The segment will no longer be visible in list operations but can be restored if needed. Scopes Required: [segments:Write] Default Rate Limit: 100 requests per second.',
	},
	'segments.clear': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes all members from a segment identified by its external ID. This operation is asynchronous — the response indicates that the clear request has been accepted for processing. Only segments created via the Public API can be cleared using this endpoint. Scopes Required: [segments:Write] Default Rate Limit: 100 requests per second. Removes every member from the segment; it can't be undone.",
	},
	'segments.create': {
		riskLevel: 'write',
		description:
			'Creates a new empty segment with the specified name and optional description. Scopes Required: [segments:Write] Default Rate Limit: 100 requests per second.',
	},
	'segments.get': {
		riskLevel: 'read',
		description:
			'Retrieves segment details by external ID. Scopes Required: [segments:Read OR segments:Write] Default Rate Limit: 100 requests per second.',
	},
	'segments.getClearStatus': {
		riskLevel: 'read',
		description:
			'Returns the status of the most recent clear-segment operation for the segment identified by its external ID. The response includes the processing status, timestamps, and a failure reason if applicable. Only segments created via the Public API can be queried using this endpoint. Scopes Required: [segments:Read] Default Rate Limit: 100 requests per second.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Lists segments with optional filtering by name, external ID, or update timestamp. Scopes Required: [segments:Read OR segments:Write] Default Rate Limit: 100 requests per second.',
	},
	'segments.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Remove members from a segment in bulk. This endpoint accepts 1 to 10,000 members per request. Members are identified by email, phone number, and/or client user ID. The request is validated, queued for asynchronous processing, and a unique batch job ID is returned for tracking the status. Request Limits: Minimum: 1 member per request. Maximum: 10,000 members per request. At least one identifier (email, phone, or clientUserId) required per member. Processing: Jobs are processed asynchronously. Use the batch job ID to check status via `GET /v2/bulk/job/{bulkJobId}`. Results available as downloadable `.jsonl` file when completed. Scopes Required: [segments:all] Default Rate Limit: 100 requests per second.',
	},
	'segments.update': {
		riskLevel: 'write',
		description:
			'Partially updates an existing segment. Only provided fields will be updated. Scopes Required: [segments:Write] Default Rate Limit: 100 requests per second.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Make a call to this endpoint to list all subscription types and channels a user is subscribed to. You can query for a subscriber using either their phone number or email. One of the query parameters is required in order to look up a subscriber. As an example, you can use this endpoint to check if a subscriber is eligible to receive SMS or email campaigns, and then send them a message based on that eligibility.',
	},
	'subscriptions.subscribe': {
		riskLevel: 'destructive',
		description:
			'Make a call to this endpoint to opt-in a user to a subscription. Notes: A legal disclosure is required when a user is opted-in programmatically. For marketing messages, required [legal language](https://docs.attentivemobile.com/pages/legal-docs/legal-disclosure-language/) must be included. For transactional messages, you must include a [transactional opt-in unit](https://docs.attentivemobile.com/pages/legal-docs/legal-transactional/). By default, if a subscription already exists, it will try and record the attempt to create the subscription again. For TEXT subscriptions, this will result in a message being sent to the person indicating that they are already subscribed. Requests to opt-in subscribers must either contain a) a sign-up source id or b) both a locale and a subscription type. The unique identifier of a sign-up source can be found in the Sign-up Units tab of the Attentive platform in the ID column. If this value is provided in the request, then this sign-up unit will be used for opting in the user in the request. Callers of this endpoint have the option to omit `signUpSourceId` and, instead, provide both a `locale` and a `subscriptionType` (see below for field details). Given the locale and subscription type, Attentive will resolve any matching API opt-in units. To opt-in a user to a subscription without a `signUpSourceId` and exclusively based on locale and subscription type, there must be exactly one API sign-up unit that matches the provided locale and subscription type. Conversely, requests that contain a locale and a subscription type that do not have a corresponding sign-up unit or that have multiple matching sign-up units will receive a `400` response and will not opt a user into a subscription. For users in either France or Italy, in accordance with compliance updates documented [here](https://help.attentive.com/hc/en-us/articles/51464632390804-France-Email-Privacy-Compliance-Update), we set an email pixel tracking; consent attribute as part of opting in an email subscriber. This is set by default when the locale of a subscriber is in France or Italy. We expose the capability in this endpoint to set this consent on behalf of the user via the `pixelTrackingConsent` parameter. This is a boolean parameter which when provided indicates whether or not a subscriber has consented to email pixel tracking. When this endpoint is called with `pixelTrackingConsent = true` and an email on the `UserDto`, the email subscription will be created with that tracking consent, visible in subscriber attributes. If it is not passed in at all the consent defaults to false. NOTE: This parameter will only be honored if it is passed in with a `signUpSourceId`, otherwise we will not save the attribute. Phone numbers must be submitted in [e164 format](https://en.wikipedia.org/wiki/E.164). valid examples: `+19148440001`, `+442071838750`, `+551155256325`; invalid examples: `19148440001`, `+1---914---844---0001`, `1 () 914 844 0001`. Opts a person in to SMS or email; Attentive texts them the legal opt-in or welcome message, so the call needs approval. A legal disclosure is required where they signed up.',
	},
	'subscriptions.unsubscribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Make a call to this endpoint to unsubscribe a user from a subscription type or channel. If no subscriptions are present in the request, the user is unsubscribed from all subscriptions. If subscriptions are present in the request, the user is unsubscribed from the requested type or channel combination. By default, if a subscription exists, but the user is already unsubscribed, it records the attempt to unsubscribe the subscription again. For TEXT subscriptions, a message is sent to the person indicating that they are unsubscribed. For the user object, the email data point determines which email subscriptions a user has and the phone data point determines which text (or sms) subscriptions a user has. Passing in an email does not locate, nor unsubscribe, a user from any sms subscriptions. Similarly, passing in a phone does not locate, nor unsubscribe, a user from any email subscriptions. Opts a person out of the subscription types or channels named (all of them when none are); Attentive can't opt them back in without new consent.",
	},
	'users.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows clients to submit multiple user attribute updates in bulk, accepting up to 256 payloads per request. Each request is validated, and a unique batch ID is returned for tracking the status of the batch. Each individual record must not exceed 1 MiB (1,048,576 bytes). Records that exceed this limit are rejected with a `413` in the job results and are not processed. Scopes Required: [attributes:all, subscriptions:all] Default Rate Limit: 100 requests per second. Creates or updates up to 256 people with attributes and subscriptions; subscribing them sends opt-in messages.',
	},
	'users.upsert': {
		riskLevel: 'destructive',
		description:
			'Creates or updates a single user record, including associated attributes, subscriptions, and identifiers. If a user with the provided identifiers already exists, their information will be updated; otherwise, a new user will be created. There is a limit of 100 of custom attributes that can be created. If intending to update an existing attribute, the name of the key must match the name of the existing attribute. If an existing attribute does not exist, a new attribute will be created with the given key as the name. Attributes with enumerated values must have a value that matches an existing enum value; new enum values will not be created. Attempting to pass custom attributes as an array or a map such as `["New York City]` or `{"favorite city": "Boston"}` will result in a 400 error. Default Rate Limit: 150 requests per second. Creates or updates a person with attributes, subscriptions and identifiers; subscribing them sends the opt-in message.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Make an API call to this endpoint to subscribe to a webhook. Events are a collection of strings of the following types: `sms.subscribed`; `sms.sent`; `sms.message_link_click`; `email.subscribed`; `email.unsubscribed`; `email.message_link_click`; `email.opened`; `custom_attribute.set`. Event types are case sensitive. All events included will be sent to the URL.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Make an API call to this endpoint to remove a webhook.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Make an API call to this endpoint to list existing webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Make an API call to this endpoint to update a webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof attentiveEndpointsNested
>;
