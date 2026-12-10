// Generated with endpoints/operation-types.ts from AWeber's OpenAPI spec:
// one entry per operation in aweber-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aweberSchemaEntry } from './openapi-schema';
import { createAWeberOperation as op } from './operations';

export const aweberEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
	},
	broadcasts: {
		cancel: op('broadcasts.cancel'),
		count: op('broadcasts.count'),
		create: op('broadcasts.create'),
		delete: op('broadcasts.delete'),
		get: op('broadcasts.get'),
		getStat: op('broadcasts.getStat'),
		list: op('broadcasts.list'),
		listClicks: op('broadcasts.listClicks'),
		listOpens: op('broadcasts.listOpens'),
		listStats: op('broadcasts.listStats'),
		schedule: op('broadcasts.schedule'),
		update: op('broadcasts.update'),
	},
	campaigns: {
		count: op('campaigns.count'),
		find: op('campaigns.find'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	integrations: {
		get: op('integrations.get'),
		list: op('integrations.list'),
	},
	landingPages: {
		get: op('landingPages.get'),
		list: op('landingPages.list'),
	},
	lists: {
		count: op('lists.count'),
		find: op('lists.find'),
		get: op('lists.get'),
		list: op('lists.list'),
		listTags: op('lists.listTags'),
	},
	purchases: {
		create: op('purchases.create'),
	},
	segments: {
		get: op('segments.get'),
		list: op('segments.list'),
	},
	subscribers: {
		count: op('subscribers.count'),
		countInAccount: op('subscribers.countInAccount'),
		create: op('subscribers.create'),
		delete: op('subscribers.delete'),
		deleteByEmail: op('subscribers.deleteByEmail'),
		find: op('subscribers.find'),
		findInAccount: op('subscribers.findInAccount'),
		get: op('subscribers.get'),
		list: op('subscribers.list'),
		listActivity: op('subscribers.listActivity'),
		move: op('subscribers.move'),
		update: op('subscribers.update'),
		updateByEmail: op('subscribers.updateByEmail'),
	},
	webFormSplitTests: {
		get: op('webFormSplitTests.get'),
		getComponent: op('webFormSplitTests.getComponent'),
		list: op('webFormSplitTests.list'),
		listComponents: op('webFormSplitTests.listComponents'),
		listForAccount: op('webFormSplitTests.listForAccount'),
	},
	webForms: {
		get: op('webForms.get'),
		list: op('webForms.list'),
		listForAccount: op('webForms.listForAccount'),
	},
} as const;

export const aweberEndpointSchemas = {
	'accounts.get': aweberSchemaEntry('accounts.get'),
	'accounts.list': aweberSchemaEntry('accounts.list'),
	'broadcasts.cancel': aweberSchemaEntry('broadcasts.cancel'),
	'broadcasts.count': aweberSchemaEntry('broadcasts.count'),
	'broadcasts.create': aweberSchemaEntry('broadcasts.create'),
	'broadcasts.delete': aweberSchemaEntry('broadcasts.delete'),
	'broadcasts.get': aweberSchemaEntry('broadcasts.get'),
	'broadcasts.getStat': aweberSchemaEntry('broadcasts.getStat'),
	'broadcasts.list': aweberSchemaEntry('broadcasts.list'),
	'broadcasts.listClicks': aweberSchemaEntry('broadcasts.listClicks'),
	'broadcasts.listOpens': aweberSchemaEntry('broadcasts.listOpens'),
	'broadcasts.listStats': aweberSchemaEntry('broadcasts.listStats'),
	'broadcasts.schedule': aweberSchemaEntry('broadcasts.schedule'),
	'broadcasts.update': aweberSchemaEntry('broadcasts.update'),
	'campaigns.count': aweberSchemaEntry('campaigns.count'),
	'campaigns.find': aweberSchemaEntry('campaigns.find'),
	'campaigns.get': aweberSchemaEntry('campaigns.get'),
	'campaigns.list': aweberSchemaEntry('campaigns.list'),
	'customFields.create': aweberSchemaEntry('customFields.create'),
	'customFields.delete': aweberSchemaEntry('customFields.delete'),
	'customFields.get': aweberSchemaEntry('customFields.get'),
	'customFields.list': aweberSchemaEntry('customFields.list'),
	'customFields.update': aweberSchemaEntry('customFields.update'),
	'integrations.get': aweberSchemaEntry('integrations.get'),
	'integrations.list': aweberSchemaEntry('integrations.list'),
	'landingPages.get': aweberSchemaEntry('landingPages.get'),
	'landingPages.list': aweberSchemaEntry('landingPages.list'),
	'lists.count': aweberSchemaEntry('lists.count'),
	'lists.find': aweberSchemaEntry('lists.find'),
	'lists.get': aweberSchemaEntry('lists.get'),
	'lists.list': aweberSchemaEntry('lists.list'),
	'lists.listTags': aweberSchemaEntry('lists.listTags'),
	'purchases.create': aweberSchemaEntry('purchases.create'),
	'segments.get': aweberSchemaEntry('segments.get'),
	'segments.list': aweberSchemaEntry('segments.list'),
	'subscribers.count': aweberSchemaEntry('subscribers.count'),
	'subscribers.countInAccount': aweberSchemaEntry('subscribers.countInAccount'),
	'subscribers.create': aweberSchemaEntry('subscribers.create'),
	'subscribers.delete': aweberSchemaEntry('subscribers.delete'),
	'subscribers.deleteByEmail': aweberSchemaEntry('subscribers.deleteByEmail'),
	'subscribers.find': aweberSchemaEntry('subscribers.find'),
	'subscribers.findInAccount': aweberSchemaEntry('subscribers.findInAccount'),
	'subscribers.get': aweberSchemaEntry('subscribers.get'),
	'subscribers.list': aweberSchemaEntry('subscribers.list'),
	'subscribers.listActivity': aweberSchemaEntry('subscribers.listActivity'),
	'subscribers.move': aweberSchemaEntry('subscribers.move'),
	'subscribers.update': aweberSchemaEntry('subscribers.update'),
	'subscribers.updateByEmail': aweberSchemaEntry('subscribers.updateByEmail'),
	'webFormSplitTests.get': aweberSchemaEntry('webFormSplitTests.get'),
	'webFormSplitTests.getComponent': aweberSchemaEntry(
		'webFormSplitTests.getComponent',
	),
	'webFormSplitTests.list': aweberSchemaEntry('webFormSplitTests.list'),
	'webFormSplitTests.listComponents': aweberSchemaEntry(
		'webFormSplitTests.listComponents',
	),
	'webFormSplitTests.listForAccount': aweberSchemaEntry(
		'webFormSplitTests.listForAccount',
	),
	'webForms.get': aweberSchemaEntry('webForms.get'),
	'webForms.list': aweberSchemaEntry('webForms.list'),
	'webForms.listForAccount': aweberSchemaEntry('webForms.listForAccount'),
} satisfies RequiredPluginEndpointSchemas<typeof aweberEndpointsNested>;

export const aweberEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve information for a specific account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of accounts. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'broadcasts.cancel': {
		riskLevel: 'write',
		description: 'Cancel a currently scheduled broadcast.',
	},
	'broadcasts.count': {
		riskLevel: 'read',
		description: 'Get the total number of broadcasts in a particular state.',
	},
	'broadcasts.create': {
		riskLevel: 'write',
		description:
			'Create a broadcast message draft. This POST request is limited to 1 million bytes.',
	},
	'broadcasts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a broadcast message draft. (Please be aware that only drafts created the API are able to be deleted) Deletes the draft broadcast.',
	},
	'broadcasts.get': {
		riskLevel: 'read',
		description: 'Retrieve a broadcast message.',
	},
	'broadcasts.getStat': {
		riskLevel: 'read',
		description: 'A statistic for a broadcast campaign message.',
	},
	'broadcasts.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of broadcasts under the specified account and list. The sort order is dependent on the requested status. draft messages are sorted by `broadcast_id` and only include API created broadcast drafts; scheduled messages are sorted by `scheduled_for`; sent messages are sorted by `sent_at`. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'broadcasts.listClicks': {
		riskLevel: 'read',
		description:
			"Retrieve a broadcast message's clicks. By default, returns aggregated click data showing the first click per subscriber along with click statistics. When detailed=true, returns individual click events including the specific URLs that were clicked. Results are returned in most recent order by event_time. The subscriber's email address will only be returned if the token has the `subscriber.read` scope.",
	},
	'broadcasts.listOpens': {
		riskLevel: 'read',
		description:
			"Retrieve a broadcast message's unique opens. If a subscriber has opened several times, the first open record will be returned for the subscriber. Results are returned in most recent order by event_time. The subscriber's email address will only be returned if the token has the `subscriber.read` scope.",
	},
	'broadcasts.listStats': {
		riskLevel: 'read',
		description:
			'A paginated collection of statistics for a broadcast campaign message sorted by "statistics ID". Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'broadcasts.schedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Schedule a broadcast. Schedules the broadcast to go to the list (and its linked Facebook or X account) at `scheduled_for`; a time now or in the past sends it right away, and a sent email can't be recalled.",
	},
	'broadcasts.update': {
		riskLevel: 'destructive',
		description:
			'Replace existing details of a broadcast message in a draft state. (Please be aware that only broadcast drafts created by the API are available to update) `include_lists` and `exclude_lists` replace the lists it goes to and the lists it skips, which decides who gets it once it is scheduled.',
	},
	'campaigns.count': {
		riskLevel: 'read',
		description:
			'Returns how many campaigns match the same campaign type as campaigns.find, as a bare integer (AWeber `ws.show=total_size`).',
	},
	'campaigns.find': {
		riskLevel: 'read',
		description:
			'Find a collection of either followup("f") or broadcast("b") Campaigns. The collection is ordered with followups messages followed by broadcast messages. The followup messages are sorted by `id` ascending and the broadcast messages are sorted by `sent_at` descending. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'A followup or broadcast campaign.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'The collection of followup ("f") or broadcast ("b") campaigns for the list. The collection is ordered with followups messages followed by broadcast messages. The followup messages are sorted by `id` ascending and the broadcast messages are sorted by `sent_at` descending. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'customFields.create': {
		riskLevel: 'write',
		description: 'Add a new custom field to the specified account and list.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom field entry. Removes the custom field and its value from every subscriber on the list.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Retrieve the information for the specified custom field.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of custom fields under the specified account and list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'customFields.update': {
		riskLevel: 'write',
		description: 'Update the information for the specified custom field.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description:
			'Retrieve the information for a specific connected integration. A specific integration will be Facebook, Twitter, PayPal or Shopify. The integration is typically used when creating a broadcast and cross-posting the broadcast to Twitter or Facebook, the integration `self_link` is needed in this case.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of integrations. The integrations returned include Facebook, Twitter, PayPal and Shopify, if connected. The integrations are typically used when creating a broadcast and cross-posting the broadcast to Twitter or Facebook, the integration `self_link` is needed in this case. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'landingPages.get': {
		riskLevel: 'read',
		description: 'Retrieve the information for the specified landing page.',
	},
	'landingPages.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of list landing pages. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'lists.count': {
		riskLevel: 'read',
		description:
			'Returns how many lists match the same name or list id as lists.find, as a bare integer (AWeber `ws.show=total_size`).',
	},
	'lists.find': {
		riskLevel: 'read',
		description:
			'Search for lists when you do not have a link nor know the list ID. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Retrieve the information for a specific subscriber list.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of subscriber lists. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'lists.listTags': {
		riskLevel: 'read',
		description:
			'Get the most popular tags for a list. This will return an array containing up to 500 tags sorted by descending popularity.',
	},
	'purchases.create': {
		riskLevel: 'destructive',
		description:
			"This endpoint creates a purchase (a pageview tracked event) for a subscriber. If the subscriber does not exist, it is created. If the subscriber exists, then it will be updated. This endpoint combines 3 api calls into one, which will account toward the rate limit. Adds the buyer as a subscriber (or updates them) and tags them, which starts the list's follow-up series and the campaigns the tags trigger.",
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Retrieve the information for the specified segment.',
	},
	'segments.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of list segments. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'subscribers.count': {
		riskLevel: 'read',
		description:
			'Returns how many subscribers on the list match the same filters as subscribers.find, as a bare integer (AWeber `ws.show=total_size`).',
	},
	'subscribers.countInAccount': {
		riskLevel: 'read',
		description:
			'Returns how many subscribers across the account match the same filters as subscribers.findInAccount, as a bare integer (AWeber `ws.show=total_size`).',
	},
	'subscribers.create': {
		riskLevel: 'destructive',
		description:
			"Add subscribers to the specified account and list. If you have a large list of subscribers, use AWeber's list importer. Attempting to use the endpoint to bulk add subscribers is considered abuse which violates AWeber's Terms of Service. If the email address is already on the list, the request returns `400` with the error type `WebServiceError`. This happens for every current status of the subscriber, including `unsubscribed`. To update an existing subscriber instead, set `update_existing` to `true`. `update_existing` does not change the subscription status. With `update_existing`, tags in the request are appended to the existing tags. Adding a subscriber starts the list's follow-up series (from message `last_followup_message_number_sent` + 1) and the campaigns its tags trigger, and sends the confirmation email on confirmed opt-in lists. With `update_existing`, `custom_fields` replaces the whole set: a field left out is cleared.",
	},
	'subscribers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a subscriber and related information by the subscriber\'s ID. If you just want to unsubscribe the subscriber, then make a PATCH request to set the status to "unsubscribed" instead. When a subscriber is DELETED, the subscriber is unsubscribed from the list and all related analytics activity is removed from the customer account for the subscriber. Any references to clicks or opens are shown as "Deleted Subscriber" afterwards. Removes the subscriber and their activity history from the list.',
	},
	'subscribers.deleteByEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a subscriber and related information by the subscriber\'s email. If you just want to unsubscribe the subscriber, then make a PATCH request to set the status to "unsubscribed" instead. When a subscriber is DELETED, the subscriber is unsubscribed from the list and all related analytics activity is removed from the customer account for the subscriber. Any references to clicks or opens are shown as "Deleted Subscriber" afterwards. Removes the subscriber and their activity history from the list.',
	},
	'subscribers.find': {
		riskLevel: 'read',
		description:
			"Find the collection of subscribers that match a search criteria for the specified account and list. All parameters match on the full value and are case sensitive. (Partial matches are NOT supported); For Date parameters, include the date as 'YYYY-MM-DD' or 'MM-DD-YYYY' and any subscriber matching the query will be returned. Date parameters are entered as single days, but may search multiple days depending on the parameter. For example: `subscribed_at=2017-07-16` or `subscribed_before=2018-12-25`; Values that are empty (or empty string) are treated the same as if they were omitted entirely.",
	},
	'subscribers.findInAccount': {
		riskLevel: 'read',
		description:
			"Find the collection of subscribers that match a search criteria for the specified account across all lists. All parameters match on the full value and are case sensitive. (No partial matches are accepted); For Date parameters, include the date as 'YYYY-MM-DD' or 'MM-DD-YYYY' and any subscriber matching the query will be returned. Date parameters are entered as single days, but may search multiple days depending on the parameter. For example: `subscribed_at=2017-07-16` or `subscribed_before=2018-12-25`; Values that are empty (or empty string) are treated the same as if they were omitted entirely. If no search parameters are included, all subscribers from all lists will be returned.",
	},
	'subscribers.get': {
		riskLevel: 'read',
		description: 'Retrieve the information for the specified subscriber.',
	},
	'subscribers.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of subscribers under the specified account and list. The subscribers are returned in the order that they were added to the list starting with the oldest subscriber. The order can be changed using the `sort_order` query parameter. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'subscribers.listActivity': {
		riskLevel: 'read',
		description:
			'Retrieve the analytics activity for a subscriber. The activity is returned as a chronological list of events and includes: When they subscribed to the list. When they verified their subscription. What messages were sent to them. When sent messages were opened. When links were clicked (if click tracking was enabled). When a subscriber made a sale or other TrackedEvent. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'subscribers.move': {
		riskLevel: 'destructive',
		description:
			"Move a subscriber from one list to another on the specified account. The subscriber will be unsubscribed from the original list and subscribed to the destination list without sending a verification message. By default, the subscriber will be set to the beginning of the followup sequence on the destination list. You can explicitly set the position in the followup list by specifying the `last_followup_message_number_sent` body parameter. With `enforce_custom_field_mapping` true, the move fails when the origin list's custom fields don't match the target list's (case-insensitive). Moves the subscriber to another list, which starts that list's follow-up series and campaigns.",
	},
	'subscribers.update': {
		riskLevel: 'destructive',
		description:
			'Update the information for the specified subscriber by ID. Tags added here start the campaigns they trigger, `last_followup_message_number_sent` moves the subscriber in the follow-up series, `status` `unsubscribed` unsubscribes them and `subscribed` resubscribes someone who unsubscribed (undoing their opt-out), and `custom_fields` replaces the whole set: a field left out is set to null.',
	},
	'subscribers.updateByEmail': {
		riskLevel: 'destructive',
		description:
			'Update the information for the specified subscriber by email. Tags added here start the campaigns they trigger, `last_followup_message_number_sent` moves the subscriber in the follow-up series, `status` `unsubscribed` unsubscribes them and `subscribed` resubscribes someone who unsubscribed (undoing their opt-out), and `custom_fields` replaces the whole set: a field left out is set to null.',
	},
	'webFormSplitTests.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific webform split test.',
	},
	'webFormSplitTests.getComponent': {
		riskLevel: 'read',
		description: 'Retrieve a collection of webform split test components.',
	},
	'webFormSplitTests.list': {
		riskLevel: 'read',
		description:
			'Retrieve webform split tests for a list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'webFormSplitTests.listComponents': {
		riskLevel: 'read',
		description:
			'Retrieve a collection of webform split test components. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'webFormSplitTests.listForAccount': {
		riskLevel: 'read',
		description:
			'Retrieve webform split tests for all lists on an account. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'webForms.get': {
		riskLevel: 'read',
		description: 'Retrieve single webform for a list.',
	},
	'webForms.list': {
		riskLevel: 'read',
		description:
			'Retrieve a collection of webforms for a list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
	'webForms.listForAccount': {
		riskLevel: 'read',
		description:
			'Retrieve webforms for all lists on an account. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof aweberEndpointsNested>;
