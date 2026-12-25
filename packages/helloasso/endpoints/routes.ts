import type { Route } from '../transport';

// https://dev.helloasso.com/
export const routes = {
	'files.getAnswer': {
		method: 'GET',
		path: '/customFieldsAnswer/{id}',
		reply: 'file',
		accept: '*/*',
		documents: true,
		riskLevel: 'read',
		description:
			'Get the file someone uploaded as an answer on a form. The id is in the custom fields of an item. Works with the key of an association or a partner sign-in.',
	},
	'partner.setOrganizationNotifications': {
		method: 'PUT',
		path: '/partners/me/api-notifications/organizations/{organizationSlug}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send the notifications of one association to an address. It replaces the one that is set for that type, also one that Corsair set: its events stop then. The reply has the signing key. Only with a partner app, through the sign-in of the association.',
	},
	'partner.deleteOrganizationNotifications': {
		method: 'DELETE',
		path: '/partners/me/api-notifications/organizations/{organizationSlug}',
		query: ['notificationType'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stop sending notifications of one association to its address. Only with a partner app, through the sign-in of the association.',
	},
	'partner.setNotifications': {
		method: 'PUT',
		path: '/partners/me/api-notifications',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send the notifications of all linked associations to an address. It replaces the one that is set for that type, also one that Corsair set: its events stop then. The reply has the signing key. Only with the key of a partner.',
	},
	'partner.deleteNotifications': {
		method: 'DELETE',
		path: '/partners/me/api-notifications',
		query: ['notificationType'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stop sending notifications of all linked associations to the partner address. Only with the key of a partner.',
	},
	'items.get': {
		method: 'GET',
		path: '/items/{itemId}',
		query: ['withDetails'],
		riskLevel: 'read',
		description:
			'Get one sold item. Works with the key of an association or a partner sign-in.',
	},
	'orders.get': {
		method: 'GET',
		path: '/orders/{orderId}',
		query: ['withFormData', 'checkPaymentsRefundEligibility'],
		riskLevel: 'read',
		description:
			'Get one order with its items, payer and payments. Works with the key of an association or a partner sign-in.',
	},
	'orders.getLinks': {
		method: 'GET',
		path: '/orders/{orderId}',
		query: ['withFormData', 'checkPaymentsRefundEligibility'],
		riskLevel: 'destructive',
		description:
			'Get an order with the links and QR codes of its tickets, membership cards and receipts. Whoever has one can open it, or enter with it, so give them only to the payer or the person on the ticket. Works with the key of an association or a partner sign-in.',
	},
	'payouts.get': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/cash-out/{cashOutId}/export',
		riskLevel: 'read',
		description:
			'List the payments in one payout to the bank account of an association. payments.get gives the payout id as idCashOut. Works with the key of an association or a partner sign-in.',
	},
	'checkouts.get': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/checkout-intents/{checkoutIntentId}',
		query: ['withFailedRefundOperation'],
		riskLevel: 'read',
		description:
			'Get a payment page, with its order once the payment is authorized. Works with the key of an association or a partner sign-in.',
	},
	'items.listByForm': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/items',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'tierTypes',
			'itemStates',
			'tierName',
			'withDetails',
			'sortOrder',
			'sortField',
		],
		riskLevel: 'read',
		description:
			'List what was sold in a campaign, with the person each item is for. Works with the key of an association or a partner sign-in.',
	},
	'orders.listByForm': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/orders',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'withDetails',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'List the orders of a campaign. Works with the key of an association or a partner sign-in.',
	},
	'payments.listByForm': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/payments',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'states',
			'sortOrder',
			'sortField',
		],
		riskLevel: 'read',
		description:
			'List the payments of a campaign. A payment taken with Tap to Pay has N/A as name and email. Works with the key of an association or a partner sign-in.',
	},
	'forms.get': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/public',
		riskLevel: 'read',
		description:
			'Get the public details of a campaign with its prices. Works with the key of an association or a partner sign-in.',
	},
	'forms.getStats': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/stats',
		riskLevel: 'read',
		description:
			'Get the totals of a campaign. Works with the key of an association or a partner sign-in.',
	},
	'forms.list': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/forms',
		query: [
			'states',
			'formTypes',
			'pageIndex',
			'pageSize',
			'continuationToken',
		],
		riskLevel: 'read',
		description:
			'List the campaigns of an association, newest first. Works with the key of an association or a partner sign-in.',
	},
	'forms.listTypes': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/formTypes',
		query: ['states'],
		riskLevel: 'read',
		description:
			'List which types of campaign an association has. Works with the key of an association or a partner sign-in.',
	},
	'items.listByOrganization': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/items',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'tierTypes',
			'itemStates',
			'tierName',
			'withDetails',
			'sortOrder',
			'sortField',
		],
		riskLevel: 'read',
		description:
			'List what an association sold: tickets, memberships, donations and shop items, with the person each is for. Works with the key of an association or a partner sign-in.',
	},
	'orders.listByOrganization': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/orders',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'formTypes',
			'withDetails',
			'sortOrder',
		],
		riskLevel: 'read',
		description:
			'List the orders of an association. Works with the key of an association or a partner sign-in.',
	},
	'payments.listByOrganization': {
		method: 'GET',
		path: '/organizations/{organizationSlug}/payments',
		query: [
			'from',
			'to',
			'userSearchKey',
			'pageIndex',
			'pageSize',
			'continuationToken',
			'states',
			'sortOrder',
			'sortField',
		],
		riskLevel: 'read',
		description:
			'List the payments to an association. A payment taken with Tap to Pay has N/A as name and email. Works with the key of an association or a partner sign-in.',
	},
	'organizations.get': {
		method: 'GET',
		path: '/organizations/{organizationSlug}',
		riskLevel: 'read',
		description:
			'Get the public details of an association. Works with the key of an association or a partner sign-in.',
	},
	'partner.listOrganizations': {
		method: 'GET',
		path: '/partners/me/organizations',
		query: ['pageSize', 'continuationToken'],
		riskLevel: 'read',
		description:
			'List the associations linked to this partner. The totals are always -1. Only with the key of a partner.',
	},
	'partner.get': {
		method: 'GET',
		path: '/partners/me',
		riskLevel: 'read',
		description:
			'Get the partner account of this key, with its rights. Of its notification addresses only the server is shown. Only with the key of a partner.',
	},
	'payments.get': {
		method: 'GET',
		path: '/payments/{paymentId}',
		query: ['withFailedRefundOperation'],
		riskLevel: 'read',
		description:
			'Get one payment with its refunds, also those that failed: a refund in refundOperations with the status Refused, Error, Aborted or Canceled gave no money back. The amount of a refund leaves out tip and insurance. Works with the key of an association or a partner sign-in.',
	},
	'tags.get': {
		method: 'GET',
		path: '/tags/{tagName}',
		query: ['withCount', 'withAmount'],
		riskLevel: 'read',
		description:
			'Get one internal tag, with how often it is used and what its campaigns collected when asked. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'organizations.listMine': {
		method: 'GET',
		path: '/users/me/organizations',
		riskLevel: 'read',
		description:
			'List the associations this connection may manage, with the organizationSlug other operations take. Works with the key of an association or a partner sign-in.',
	},
	'organizations.listLegalStatuses': {
		method: 'GET',
		path: '/values/company-legal-status',
		riskLevel: 'read',
		description:
			'List the legal forms an association can have. Works with the key of an association or a partner sign-in.',
	},
	'forms.listActivityTypes': {
		method: 'GET',
		path: '/values/form/{formType}/types',
		riskLevel: 'read',
		description:
			'List the activity types a type of campaign can have. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'organizations.listCategories': {
		method: 'GET',
		path: '/values/organization/categories',
		riskLevel: 'read',
		description:
			'List the official categories of associations. Works with the key of an association or a partner sign-in.',
	},
	'tags.list': {
		method: 'GET',
		path: '/values/tags',
		riskLevel: 'read',
		description:
			'List the public tags. Works with the key of an association or a partner sign-in.',
	},
	'directory.searchForms': {
		method: 'POST',
		path: '/directory/forms',
		query: ['pageSize', 'continuationToken'],
		body: 'json',
		riskLevel: 'read',
		description:
			'Search the public campaigns of all associations by name, place, type, date or tag. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'directory.searchOrganizations': {
		method: 'POST',
		path: '/directory/organizations',
		query: ['pageSize', 'continuationToken'],
		body: 'json',
		riskLevel: 'read',
		description:
			'Search all associations in the public directory by name, place, category or tag. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'orders.cancelFuturePayments': {
		method: 'POST',
		path: '/orders/{orderId}/cancel',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel the payments of an order that are still to come. Nothing is refunded. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'checkouts.create': {
		method: 'POST',
		path: '/organizations/{organizationSlug}/checkout-intents',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a payment page for an amount and get its redirectUrl. Nobody is charged until the payer pays there. A payment counts only once checkouts.get shows its order. Works with the key of an association or a partner sign-in.',
	},
	'forms.createEvent': {
		method: 'POST',
		path: '/organizations/{organizationSlug}/forms/{formType}/action/quick-create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create an event with its prices. Only the type Event works. The web address is made from the title and cannot change. HelloAsso does not say whether the event is public at once: look at its state in forms.list. generateTickets, generateMembershipCards and remindAbandonedCart decide who gets emails. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'payments.refund': {
		method: 'POST',
		path: '/payments/{paymentId}/refund',
		query: ['comment', 'cancelOrder', 'sendRefundMail', 'amount'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Refund a payment. Without amount the whole payment is refunded. Read state in the reply: Refused, Error, Aborted or Canceled means that no money went back. A refund can also fail later. Then payments.get shows the payment as Authorized again and the failed refund in refundOperations, while its items can stay Canceled. Payments taken with Tap to Pay cannot be refunded. HelloAsso may ask for a confirmation code of the administrator, and then the refund has to be made in HelloAsso itself. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it. HelloAsso closed refunds for those keys in May 2026, so without one refund in HelloAsso itself.',
	},
	'forms.setState': {
		method: 'PUT',
		path: '/organizations/{organizationSlug}/forms/{formType}/{formSlug}/state',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Publish, hide or close a campaign: Public is found by search engines, Private works only with its link, Draft and Disabled are closed to payers. Only through a partner app that HelloAsso approved for this: the key of an association has no right for it.',
	},
	'partner.setDomain': {
		method: 'PUT',
		path: '/partners/me/api-clients',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Set the domain sign-ins may return to. Sign-ins that return to another domain stop working. Only with the key of a partner.',
	},
} as const satisfies Record<string, Route>;
