export const routes = {
	'merchants.paymentMethods': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/payment-methods',
		query: ['amount', 'currency'],
		description: 'Get available payment methods.',
		riskLevel: 'read',
	},
	'checkouts.create': {
		method: 'POST',
		path: '/v0.1/checkouts',
		query: [],
		description:
			'Create an unpaid checkout. The amount is in major currency units, such as 5.00 for EUR 5.00. Use a unique reference. Setting return_url sends payment updates to that address. OAuth requires payments or checkouts.write.',
		riskLevel: 'destructive',
	},
	'checkouts.prepare': {
		method: 'POST',
		path: '/v0.1/checkouts',
		query: [],
		description:
			'Prepare an unpaid checkout without callback addresses. The amount is in major currency units, such as 5.00 for EUR 5.00. This does not take payment. Requires payments or checkouts.write.',
		riskLevel: 'write',
	},
	'checkouts.list': {
		method: 'GET',
		path: '/v0.1/checkouts',
		query: ['checkout_reference'],
		description:
			'Find checkouts by checkout_reference. Use the reference supplied when you created the checkout. OAuth requires payments or checkouts.read.',
		riskLevel: 'read',
	},
	'checkouts.get': {
		method: 'GET',
		path: '/v0.1/checkouts/{checkout_id}',
		query: [],
		description:
			'Retrieve a checkout. OAuth requires payments or checkouts.read.',
		riskLevel: 'read',
	},
	'checkouts.update': {
		method: 'PATCH',
		path: '/v0.1/checkouts/{checkout_id}',
		query: [],
		description:
			'Edit a pending checkout. Price, currency, customer and expiration changes affect the payment request. OAuth requires payments or checkouts.write.',
		riskLevel: 'destructive',
	},
	'checkouts.process': {
		method: 'PUT',
		path: '/v0.1/checkouts/{checkout_id}',
		query: [],
		description:
			'Charge a checkout using a saved payment instrument and customer ID, wallet or supported local method. A next_step requires customer action. CHECKOUT_PROCESSED means an earlier attempt finished, so read checkouts.get for its result. Verify with checkouts.get before another attempt. OAuth requires payments or checkouts.write.',
		riskLevel: 'destructive',
	},
	'checkouts.deactivate': {
		method: 'DELETE',
		path: '/v0.1/checkouts/{checkout_id}',
		query: [],
		description:
			'Deactivate a pending checkout. It can no longer accept payment. OAuth requires payments or checkouts.write.',
		riskLevel: 'destructive',
	},
	'customers.create': {
		method: 'POST',
		path: '/v0.1/customers',
		query: [],
		description:
			'Create a customer with your own unique customer_id for future payments. OAuth requires payment_instruments or customers.write.',
		riskLevel: 'write',
	},
	'customers.get': {
		method: 'GET',
		path: '/v0.1/customers/{customer_id}',
		query: [],
		description:
			'Retrieve a customer using the customer_id your integration assigned at creation. OAuth requires payment_instruments or customers.read.',
		riskLevel: 'read',
	},
	'customers.update': {
		method: 'PUT',
		path: '/v0.1/customers/{customer_id}',
		query: [],
		description:
			'Replace customer personal details. Include the fields you want to keep. OAuth requires payment_instruments or customers.write.',
		riskLevel: 'destructive',
	},
	'customers.listInstruments': {
		method: 'GET',
		path: '/v0.1/customers/{customer_id}/payment-instruments',
		query: [],
		description:
			'List saved payment instruments for your customer_id. Keep payment tokens private and use them only for this customer. OAuth requires payment_instruments or customers.read.',
		riskLevel: 'read',
	},
	'customers.deactivateInstrument': {
		method: 'DELETE',
		path: '/v0.1/customers/{customer_id}/payment-instruments/{token}',
		query: [],
		description:
			'Deactivate a saved card using the token from customers.listInstruments. Future payments with it will fail. OAuth requires payment_instruments or customers.write.',
		riskLevel: 'destructive',
	},
	'transactions.refund': {
		method: 'POST',
		path: '/v1.0/merchants/{merchant_code}/payments/{transaction_id}/refunds',
		query: [],
		description:
			'Refund part of a payment. amount_minor is a whole number of the smallest unit, such as 500 for EUR 5.00. CLP, COP and HUF have no decimals, so 500 is CLP 500. Money goes back to the payer. Verify the refunded amount with transactions.get before retrying. OAuth requires payments or refunds.write.',
		riskLevel: 'destructive',
	},
	'transactions.refundFull': {
		method: 'POST',
		path: '/v1.0/merchants/{merchant_code}/payments/{transaction_id}/refunds',
		query: [],
		description:
			'Refund the entire eligible payment to its payer. Verify with transactions.get before retrying. Requires payments or refunds.write.',
		riskLevel: 'destructive',
	},
	'transactions.get': {
		method: 'GET',
		path: '/v2.1/merchants/{merchant_code}/transactions',
		query: [
			'id',
			'transaction_code',
			'foreign_transaction_id',
			'client_transaction_id',
		],
		description:
			'Find a transaction by exactly one of id, transaction_code, foreign_transaction_id or client_transaction_id. OAuth requires transactions.history or transactions.read.',
		riskLevel: 'read',
	},
	'transactions.history': {
		method: 'GET',
		path: '/v2.1/merchants/{merchant_code}/transactions/history',
		query: [
			'transaction_code',
			'order',
			'limit',
			'users[]',
			'statuses[]',
			'payment_types[]',
			'entry_modes[]',
			'types[]',
			'changes_since',
			'newest_time',
			'newest_ref',
			'oldest_time',
			'oldest_ref',
		],
		description:
			'List transaction history. Reuse oldest_ref or newest_ref and the matching time from the links to continue. OAuth requires transactions.history or transactions.read.',
		riskLevel: 'read',
	},
	'payouts.list': {
		method: 'GET',
		path: '/v1.0/merchants/{merchant_code}/payouts',
		query: ['start_date', 'end_date', 'format', 'limit', 'order'],
		description:
			'List payouts and deductions for an inclusive date range. Narrow the date range when the limit is reached. Choose csv to download the report. OAuth requires user.profile or user.profile_readonly or payouts.read.',
		riskLevel: 'read',
	},
	'receipts.get': {
		method: 'GET',
		path: '/v1.1/receipts/{transaction_id}',
		query: ['mid', 'tx_event_id'],
		description:
			'Look up a receipt by transaction_id and merchant code mid. OAuth requires receipts.read or transactions.history.',
		riskLevel: 'read',
	},
	'readers.startGoCheckout': {
		method: 'POST',
		path: '/v0/merchants/{merchant_code}/readers/{reader_id}/go-checkout',
		query: [],
		description:
			'Take a payment on a Go terminal in minor units, such as 500 for EUR 5.00. total_amount includes any tip_amount. Keep the same client_transaction_id if retrying so the terminal does not charge twice. OAuth requires payments or readers.write.',
		riskLevel: 'destructive',
	},
	'memberships.list': {
		method: 'GET',
		path: '/v0.1/memberships',
		query: [
			'offset',
			'limit',
			'kind',
			'status',
			'resource.type',
			'resource.attributes.sandbox',
			'resource.name',
			'resource.id',
			'resource.parent.id',
			'resource.parent.type',
			'roles',
		],
		description:
			'List your merchant and organization memberships. Use a merchant resource_id as merchant_code. OAuth requires user.profile or user.profile_readonly or members.read.',
		riskLevel: 'read',
	},
	'members.list': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/members',
		query: ['offset', 'limit', 'scroll', 'email', 'user.id', 'status', 'roles'],
		description:
			'List members. OAuth requires user.subaccounts or members.read.',
		riskLevel: 'read',
	},
	'members.create': {
		method: 'POST',
		path: '/v0.1/merchants/{merchant_code}/members',
		query: [],
		description:
			'Add a member and grant the requested roles. May send an invitation to the supplied email. OAuth requires user.subaccounts or members.write.',
		riskLevel: 'destructive',
	},
	'members.get': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/members/{member_id}',
		query: [],
		description:
			'Retrieve a member. OAuth requires user.subaccounts or members.read.',
		riskLevel: 'read',
	},
	'members.update': {
		method: 'PUT',
		path: '/v0.1/merchants/{merchant_code}/members/{member_id}',
		query: [],
		description:
			'Change member access or managed user details. Supply complete role and metadata sets to preserve existing values. OAuth requires user.subaccounts or members.write.',
		riskLevel: 'destructive',
	},
	'members.remove': {
		method: 'DELETE',
		path: '/v0.1/merchants/{merchant_code}/members/{member_id}',
		query: [],
		description:
			'Remove the member and revoke access to this merchant. OAuth requires user.subaccounts or members.write.',
		riskLevel: 'destructive',
	},
	'roles.list': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/roles',
		query: [],
		description: 'List roles. OAuth requires user.subaccounts or roles.read.',
		riskLevel: 'read',
	},
	'roles.create': {
		method: 'POST',
		path: '/v0.1/merchants/{merchant_code}/roles',
		query: [],
		description:
			'Create a custom role with the supplied access permissions. OAuth requires user.subaccounts or roles.write.',
		riskLevel: 'destructive',
	},
	'roles.get': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/roles/{role_id}',
		query: [],
		description:
			'Retrieve a role. OAuth requires user.subaccounts or roles.read.',
		riskLevel: 'read',
	},
	'roles.remove': {
		method: 'DELETE',
		path: '/v0.1/merchants/{merchant_code}/roles/{role_id}',
		query: [],
		description:
			'Delete a custom role. This can remove assigned permissions. OAuth requires user.subaccounts or roles.write.',
		riskLevel: 'destructive',
	},
	'roles.update': {
		method: 'PATCH',
		path: '/v0.1/merchants/{merchant_code}/roles/{role_id}',
		query: [],
		description:
			'Change a custom role for its members. Supply all permissions to retain. OAuth requires user.subaccounts or roles.write.',
		riskLevel: 'destructive',
	},
	'merchants.get': {
		method: 'GET',
		path: '/v1/merchants/{merchant_code}',
		query: [],
		description:
			'Get Merchant. OAuth requires user.profile or user.profile_readonly or merchants.read.',
		riskLevel: 'read',
	},
	'persons.list': {
		method: 'GET',
		path: '/v1/merchants/{merchant_code}/persons',
		query: [],
		description:
			'List Persons. OAuth requires user.profile or user.profile_readonly or merchants.read.',
		riskLevel: 'read',
	},
	'persons.get': {
		method: 'GET',
		path: '/v1/merchants/{merchant_code}/persons/{person_id}',
		query: [],
		description:
			'Get Person. OAuth requires user.profile or user.profile_readonly or merchants.read.',
		riskLevel: 'read',
	},
	'readers.list': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/readers',
		query: [],
		description: 'List Readers. OAuth requires readers.read or terminals.read.',
		riskLevel: 'read',
	},
	'readers.pair': {
		method: 'POST',
		path: '/v0.1/merchants/{merchant_code}/readers',
		query: [],
		description:
			'Pair a reader to this merchant with the code displayed by the device. Check readers.status for completion. OAuth requires readers.write or terminals.write.',
		riskLevel: 'destructive',
	},
	'readers.get': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}',
		query: [],
		description:
			'Retrieve a Reader. OAuth requires readers.read or terminals.read.',
		riskLevel: 'read',
	},
	'readers.unpair': {
		method: 'DELETE',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}',
		query: [],
		description:
			'Disconnect a reader from the merchant. The device will need pairing again. OAuth requires readers.write or terminals.write.',
		riskLevel: 'destructive',
	},
	'readers.update': {
		method: 'PATCH',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}',
		query: [],
		description:
			'Rename a reader or replace its entire metadata map. Include every metadata entry to keep. OAuth requires readers.write or terminals.write.',
		riskLevel: 'destructive',
	},
	'readers.rename': {
		method: 'PATCH',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}',
		query: [],
		description:
			'Rename a reader without changing its pairing or replacing metadata. Requires readers.write or terminals.write.',
		riskLevel: 'write',
	},
	'sales.list': {
		method: 'GET',
		path: '/v1.0/merchants/{merchant_code}/sales',
		query: ['pagination_token', 'pagination_limit'],
		description:
			'List point-of-sale sales. Continue with the pagination_token returned by this same list. OAuth requires sales.read.',
		riskLevel: 'read',
	},
	'sales.search': {
		method: 'POST',
		path: '/v1.0/merchants/{merchant_code}/sales/search',
		query: [],
		description:
			'Search point-of-sale sales by time, channel and status. Keep filters unchanged when passing pagination_token. OAuth requires sales.read.',
		riskLevel: 'read',
	},
	'sales.get': {
		method: 'GET',
		path: '/v1.0/merchants/{merchant_code}/sales/{sale_id}',
		query: [],
		description: 'Get a sale. OAuth requires sales.read.',
		riskLevel: 'read',
	},
	'readers.startCheckout': {
		method: 'POST',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/checkout',
		query: [],
		description:
			'Start a payment on an online reader in minor units, such as 500 for EUR 5.00 or 1000 for CLP 1000. Acceptance is asynchronous. Check readers.getCheckout with the returned checkout_id. Send affiliate.foreign_transaction_id, so that if the reply is lost you can find the payment with transactions.get before charging again. Without it, look for the payment in SumUp first. An idle reader does not mean the payment failed. A return_url receives checkout notifications. OAuth requires readers.write.',
		riskLevel: 'destructive',
	},
	'readers.status': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/status',
		query: [],
		description: 'Get a Reader Status. OAuth requires readers.read.',
		riskLevel: 'read',
	},
	'readers.getSettings': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/settings',
		query: [],
		description:
			'Read current or last saved reader lock settings without exposing the passcode. OAuth requires readers.read.',
		riskLevel: 'read',
	},
	'readers.updateSettings': {
		method: 'PATCH',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/settings',
		query: [],
		description:
			'Change the menu lock or passcode on a Solo reader. Disabling it removes the lock. OAuth requires readers.write.',
		riskLevel: 'destructive',
	},
	'readers.terminateCheckout': {
		method: 'POST',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/terminate',
		query: [],
		description:
			'Request cancellation of whatever checkout is on the reader when this runs. SumUp takes no checkout ID, so after a delay it can be a later customer\u2019s payment. Check readers.status first. Check readers.getCheckout for the final payment outcome. OAuth requires readers.write.',
		riskLevel: 'destructive',
	},
	'readers.getCheckout': {
		method: 'GET',
		path: '/v0.1/merchants/{merchant_code}/readers/{reader_id}/checkout/{checkout_id}',
		query: [],
		description:
			'Check the outcome of a reader payment using the checkout_id returned by readers.startCheckout. SumUp returns this amount with two decimal places for every currency, so CLP 1000 reads as 100000. OAuth requires readers.read.',
		riskLevel: 'read',
	},
} as const;
