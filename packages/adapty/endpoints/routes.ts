import type { Route } from '../transport';

// https://adapty.io/docs/api-adapty
export const routes = {
	'profiles.get': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/profile/',
		riskLevel: 'read',
		description:
			'Get one user of the app: details, attributes, access levels, subscriptions, other purchases and total revenue in USD. The reply holds personal data.',
	},
	'profiles.create': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/profile/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create the profile of a user in Adapty. For a user who uses the app with the Adapty SDK, the SDK makes the profile.',
	},
	'profiles.update': {
		method: 'PATCH',
		path: 'https://api.adapty.io/api/v2/server-side-api/profile/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change details of a user. Only the fields you give are sent. Adapty does not say whether custom_attributes replace the ones the profile has, so read the profile first and give all that must stay.',
	},
	'profiles.setAnalyticsDisabled': {
		method: 'PATCH',
		path: 'https://api.adapty.io/api/v2/server-side-api/profile/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Opt a user out of external analytics, or back in. false sends the data of the user to other tools again, so do that only when the user asked for it.',
	},
	'profiles.delete': {
		method: 'DELETE',
		path: 'https://api.adapty.io/api/v2/server-side-api/profile/',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Erase a user: personal data, attributes, integration identifiers, subscriptions, purchases, access levels and integration events. Transactions stay without a profile. It cannot be taken back. The store keeps billing the subscription, and apps that already received the data keep it.',
	},
	'accessLevels.grant': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/profile/grant/access-level/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give a user paid access without a purchase, at once or from a date. expires_at null gives it for life. Adapty sends it to your webhook, not to analytics.',
	},
	'accessLevels.revoke': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/profile/revoke/access-level/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take a paid access level from a user, at once unless you give revoke_at. The store keeps billing the user, and the next renewal gives the access back.',
	},
	'purchases.recordOneTime': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/set/transaction/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record a one-time purchase of a user and give the access that comes with the product. It counts in analytics and goes to every connected app. No money moves. Adapty does not say what happens to a field you leave out when the ID exists, so give the whole transaction again, with null for what no longer holds.',
	},
	'purchases.recordSubscription': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/set/transaction/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record a subscription payment or change of a user and give the access that comes with it. It counts in analytics and goes to every connected app. No money moves. A new store_transaction_id is a renewal; to change dates only, use the ID that exists. Adapty does not say what happens to a field you leave out when the ID exists, so give the whole transaction again, with null for what no longer holds.',
	},
	'purchases.importStripe': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v1/sdk/purchase/stripe/token/validate/',
		body: 'json',
		empty: true,
		contentType: 'application/vnd.api+json',
		accept: 'application/vnd.api+json',
		riskLevel: 'destructive',
		description:
			'Check a Stripe purchase with the Stripe account set up in Adapty. If it is valid, Adapty imports the whole transaction history, gives the access and makes the profile if there is none. Imported transactions count towards the tracked revenue Adapty bills by.',
	},
	'purchases.importPaddle': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/paddle/token/validate/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Check a Paddle purchase with the Paddle account set up in Adapty. If it is valid, Adapty imports the whole transaction history, gives the access and makes the profile if there is none.',
	},
	'refundSaver.get': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/profile/refund-saver/settings/',
		riskLevel: 'read',
		description:
			'Read what Adapty asks the store to do with refund requests of this user, and whether the user agreed to share data with Apple.',
	},
	'refundSaver.update': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/purchase/profile/refund-saver/settings/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose what Adapty asks the App Store and Google Play to do with refund requests of this user, or record their consent. This can decide whether the user gets money back.',
	},
	'integrationIds.get': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/integration/profile/set/integration-identifiers/',
		riskLevel: 'read',
		description:
			'Read the IDs this user has in other tools, such as Amplitude, AppsFlyer, Mixpanel and Firebase.',
	},
	'integrationIds.set': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/integration/profile/set/integration-identifiers/',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Save the IDs this user has in other tools. Adapty uses them when it sends events there.',
	},
	'paywalls.list': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/paywalls/',
		riskLevel: 'read',
		description:
			'List the paywalls of the app with state and products. meta.pagination.pages says how many pages there are.',
	},
	'paywalls.get': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/paywalls/{paywall_id}/',
		riskLevel: 'read',
		description:
			'Get one paywall with its products and the remote config of every language.',
	},
	'paywalls.updateRemoteConfigs': {
		method: 'PUT',
		path: 'https://api.adapty.io/api/v2/server-side-api/paywalls/{paywall_id}/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all remote configs of a paywall. Languages you leave out are deleted, and users of a live paywall see the change. Adapty does not notice when someone else changed it in between. So let nobody else edit it meanwhile, read it right before, also before a second try, and give every language back.',
	},
	'currency.listBalances': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/vc/balances/',
		riskLevel: 'read',
		description:
			'Read the balance of every virtual currency for a user, with what expires when.',
	},
	'currency.listTransactions': {
		method: 'GET',
		path: 'https://api.adapty.io/api/v2/server-side-api/vc/transactions/',
		query: ['currency_code', 'cursor', 'limit'],
		riskLevel: 'read',
		description:
			'List the virtual currency history of a user, newest first. Go on with pagination.next_cursor until it is null.',
	},
	'currency.createTransaction': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/server-side-api/vc/transactions/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add virtual currency to a user with a positive amount, or take it with a negative one. All items are applied, or none. Added currency never expires. After an unclear outcome, repeat the call with the same idempotency_key within an hour: it does not count twice.',
	},
	'analytics.getChart': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/analytics/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get one chart: revenue, MRR, subscriptions, trials, refunds, installs and more. Revenue counts on the day of the transaction. For revenue by install day use analytics.getCohorts. Adapty allows two reports a second.',
	},
	'analytics.getCohorts': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/cohort/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Follow groups of users by install date: revenue, proceeds, subscribers and averages per period. Revenue counts on the day of the install, as in ad managers. Adapty allows two reports a second.',
	},
	'analytics.getConversion': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/conversion/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the conversion rate between two subscription states. Adapty allows two reports a second.',
	},
	'analytics.getFunnel': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/funnel/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the funnel from install and paywall to trial, payment and renewals, with drop-off and churn reasons. Adapty allows two reports a second.',
	},
	'analytics.getLtv': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/ltv/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the lifetime value of customers as revenue, proceeds and net revenue. Adapty allows two reports a second.',
	},
	'analytics.getRetention': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/metrics/retention/',
		body: 'json',
		riskLevel: 'read',
		description:
			'See how many subscribers stay over time. Adapty allows two reports a second.',
	},
	'analytics.listPlacements': {
		method: 'POST',
		path: 'https://api-admin.adapty.io/api/v1/client-api/exports/placements/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the placements of one type with their audiences, segments, A/B tests and what each audience gets. Adapty allows two reports a second.',
	},
	'mail.saveProfile': {
		method: 'POST',
		path: 'https://api-mail.adapty.io/api/v1/profile/save/',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Add or update a person in Adapty Mail. This can start email sequences: a person without an answer in email_consent gets marketing email, and every later save counts as Profile updated, which can start a sequence again. The email address is fixed once saved. For a person erased with mail.deleteProfile the reply is the same, but nobody is saved.',
	},
	'mail.deleteProfile': {
		method: 'POST',
		path: 'https://api-mail.adapty.io/api/v1/profile/delete/',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Erase the personal data of one person in Adapty Mail and cancel their scheduled emails. It cannot be taken back. Adapty Mail looks by external_profile_id first, then customer_user_id, then email. Afterwards nobody can be saved with the same external_profile_id or customer_user_id, but the address is not blocked: with new IDs it makes a new person.',
	},
	'mail.sendTransactionEvent': {
		method: 'POST',
		path: 'https://api-mail.adapty.io/api/v1/profile/transaction-event/save/',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Tell Adapty Mail about a purchase or a change of a subscription. This can start emails to the person, such as for a failed payment.',
	},
	'mail.sendCustomEvent': {
		method: 'POST',
		path: 'https://api-mail.adapty.io/api/v1/profile/custom-event/save/',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Tell Adapty Mail that something happened in your app. This starts or stops the email sequences that wait for this event. The reply does not say whether one started.',
	},
	'web.getPaywall': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/web-api/paywall/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the paywall a user would see at a placement on the web, with its products. Needs the public SDK key.',
	},
	'web.recordPaywallView': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/web-api/paywall/visit/',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Record that a user saw a paywall on the web. It counts in conversion analytics. Needs the public SDK key.',
	},
	'web.addAttribution': {
		method: 'POST',
		path: 'https://api.adapty.io/api/v2/web-api/attribution/',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Save which marketing brought a user. Needs the public SDK key.',
	},
} as const satisfies Record<string, Route>;
