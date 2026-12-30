export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Shows whole webhook addresses. Only for the webhooks Corsair makes itself. */
	rawUrls?: true;
	/** Reads the item first, and refuses one that is not in an open cart. */
	cartOnly?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/',
		query: [],
		riskLevel: 'read',
		description:
			'Read which store this connection works with. related.store is the store_id the other operations need.',
	},
	'stores.get': {
		method: 'GET',
		path: '/stores/{store_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the settings of a store. Its passwords and keys are left out.',
	},
	'stores.listUsers': {
		method: 'GET',
		path: '/stores/{store_id}/users',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the Foxy users who can manage a store.',
		spread: 'filter',
	},
	'customers.list': {
		method: 'GET',
		path: '/stores/{store_id}/customers',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the customers of a store.',
		spread: 'filter',
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{customer_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one customer. Password fields are left out.',
	},
	'customers.create': {
		method: 'POST',
		path: '/stores/{store_id}/customers',
		query: [],
		riskLevel: 'write',
		description:
			'Add a customer. Foxy makes up a password, and the customer can ask for a new one at checkout.',
	},
	'customers.update': {
		method: 'PATCH',
		path: '/customers/{customer_id}',
		query: [],
		riskLevel: 'write',
		description: 'Change the name or tax number of a customer.',
	},
	'customers.changeEmail': {
		method: 'PATCH',
		path: '/customers/{customer_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the email address of a customer. They sign in at checkout with it, and receipts go to it.',
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/customers/{customer_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a customer. Foxy does not say what happens to their subscriptions, so look at subscriptions.list first.',
	},
	'customers.getPaymentMethod': {
		method: 'GET',
		path: '/customers/{customer_id}/default_payment_method',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read the saved card of a customer: its type, last digits and expiry.',
	},
	'customerAddresses.list': {
		method: 'GET',
		path: '/customers/{customer_id}/addresses',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the addresses of a customer.',
		spread: 'filter',
	},
	'customerAddresses.get': {
		method: 'GET',
		path: '/customer_addresses/{address_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one address of a customer.',
	},
	'customerAddresses.create': {
		method: 'POST',
		path: '/customers/{customer_id}/addresses',
		query: [],
		riskLevel: 'write',
		description: 'Add an address to a customer.',
	},
	'customerAddresses.update': {
		method: 'PATCH',
		path: '/customer_addresses/{address_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an address of a customer. Later orders can ship to it.',
	},
	'customerAddresses.delete': {
		method: 'DELETE',
		path: '/customer_addresses/{address_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an address of a customer.',
	},
	'storeAttributes.list': {
		method: 'GET',
		path: '/stores/{store_id}/attributes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the attributes of a store. An attribute is a name with a value that you or another tool keeps on the record.',
		spread: 'filter',
	},
	'storeAttributes.create': {
		method: 'POST',
		path: '/stores/{store_id}/attributes',
		query: [],
		riskLevel: 'write',
		description: 'Add an attribute to a store that the public cannot see.',
	},
	'storeAttributes.createPublic': {
		method: 'POST',
		path: '/stores/{store_id}/attributes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an attribute to a store that anyone can see, customers too. It cannot be made private later, only deleted.',
		fixed: { visibility: 'public' },
	},
	'storeAttributes.update': {
		method: 'PATCH',
		path: '/store_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name or value of an attribute of a store. If it is public, anyone can see the new text at once.',
	},
	'storeAttributes.delete': {
		method: 'DELETE',
		path: '/store_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an attribute of a store.',
	},
	'customerAttributes.list': {
		method: 'GET',
		path: '/customers/{customer_id}/attributes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the attributes of a customer. An attribute is a name with a value that you or another tool keeps on the record.',
		spread: 'filter',
	},
	'customerAttributes.create': {
		method: 'POST',
		path: '/customers/{customer_id}/attributes',
		query: [],
		riskLevel: 'write',
		description:
			'Add an attribute to a customer that the public cannot see. Coupons can apply by themselves to customers with a matching attribute.',
	},
	'customerAttributes.createPublic': {
		method: 'POST',
		path: '/customers/{customer_id}/attributes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an attribute to a customer that anyone can see, customers too. It cannot be made private later, only deleted. Coupons can apply by themselves to customers with a matching attribute.',
		fixed: { visibility: 'public' },
	},
	'customerAttributes.update': {
		method: 'PATCH',
		path: '/customer_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name or value of an attribute of a customer. If it is public, anyone can see the new text at once.',
	},
	'customerAttributes.delete': {
		method: 'DELETE',
		path: '/customer_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an attribute of a customer.',
	},
	'transactionAttributes.list': {
		method: 'GET',
		path: '/transactions/{transaction_id}/attributes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the attributes of a transaction. An attribute is a name with a value that you or another tool keeps on the record.',
		spread: 'filter',
	},
	'transactionAttributes.create': {
		method: 'POST',
		path: '/transactions/{transaction_id}/attributes',
		query: [],
		riskLevel: 'write',
		description:
			'Add an attribute to a transaction that the public cannot see.',
	},
	'transactionAttributes.createPublic': {
		method: 'POST',
		path: '/transactions/{transaction_id}/attributes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an attribute to a transaction that anyone can see, customers too. It cannot be made private later, only deleted.',
		fixed: { visibility: 'public' },
	},
	'transactionAttributes.update': {
		method: 'PATCH',
		path: '/transaction_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name or value of an attribute of a transaction. If it is public, anyone can see the new text at once.',
	},
	'transactionAttributes.delete': {
		method: 'DELETE',
		path: '/transaction_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an attribute of a transaction.',
	},
	'subscriptionAttributes.list': {
		method: 'GET',
		path: '/subscriptions/{subscription_id}/attributes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the attributes of a subscription. An attribute is a name with a value that you or another tool keeps on the record.',
		spread: 'filter',
	},
	'subscriptionAttributes.create': {
		method: 'POST',
		path: '/subscriptions/{subscription_id}/attributes',
		query: [],
		riskLevel: 'write',
		description:
			'Add an attribute to a subscription that the public cannot see.',
	},
	'subscriptionAttributes.createPublic': {
		method: 'POST',
		path: '/subscriptions/{subscription_id}/attributes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an attribute to a subscription that anyone can see, customers too. It cannot be made private later, only deleted.',
		fixed: { visibility: 'public' },
	},
	'subscriptionAttributes.update': {
		method: 'PATCH',
		path: '/subscription_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the name or value of an attribute of a subscription. If it is public, anyone can see the new text at once.',
	},
	'subscriptionAttributes.delete': {
		method: 'DELETE',
		path: '/subscription_attributes/{attribute_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an attribute of a subscription.',
	},
	'transactions.list': {
		method: 'GET',
		path: '/stores/{store_id}/transactions',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the transactions of a store. Filter by customer_id or subscription_id, or by date with transaction_date.',
		spread: 'filter',
	},
	'transactions.get': {
		method: 'GET',
		path: '/transactions/{transaction_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read one transaction. The link to its receipt is left out, because anyone can open it. zoom adds related records, such as items,payments,shipments.',
	},
	'transactions.update': {
		method: 'PATCH',
		path: '/transactions/{transaction_id}',
		query: [],
		riskLevel: 'write',
		description: 'Archive a transaction in the Foxy admin, or bring it back.',
	},
	'transactions.capture': {
		method: 'POST',
		path: '/transactions/{transaction_id}/capture',
		query: [],
		riskLevel: 'destructive',
		description:
			'Capture a transaction that was only authorized. The customer is charged. It needs a store and gateway with transaction editing. transactions.get shows the new status.',
	},
	'transactions.void': {
		method: 'POST',
		path: '/transactions/{transaction_id}/void',
		query: [],
		riskLevel: 'destructive',
		description:
			'Undo a captured transaction, usually on the day it was made and before the gateway settles it. It does not work for a transaction that was only authorized, so it does not release a hold. It needs a store and gateway with transaction editing. transactions.get shows the new status.',
	},
	'transactions.refund': {
		method: 'POST',
		path: '/transactions/{transaction_id}/refund',
		query: [],
		riskLevel: 'destructive',
		description:
			'Refund a transaction in full through the payment gateway. The money goes back to the customer. It does not work for a transaction that was only authorized. The API has no partial refund. It needs a store and gateway with transaction editing. transactions.get shows the new status.',
	},
	'transactions.sendEmails': {
		method: 'POST',
		path: '/transactions/{transaction_id}/send_emails',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send the emails of a transaction again, such as the receipt to the customer.',
	},
	'transactions.listItems': {
		method: 'GET',
		path: '/transactions/{transaction_id}/items',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the products bought in a transaction. They belong to a paid order, so the cartItems operations refuse their IDs.',
		spread: 'filter',
	},
	'transactions.listPayments': {
		method: 'GET',
		path: '/transactions/{transaction_id}/payments',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the payments of a transaction with the card type and last digits.',
		spread: 'filter',
	},
	'transactions.listShipments': {
		method: 'GET',
		path: '/transactions/{transaction_id}/shipments',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the shipments of a transaction with their addresses and shipping cost.',
		spread: 'filter',
	},
	'transactions.listTaxes': {
		method: 'GET',
		path: '/transactions/{transaction_id}/applied_taxes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the taxes of a transaction.',
		spread: 'filter',
	},
	'transactions.listDiscounts': {
		method: 'GET',
		path: '/transactions/{transaction_id}/discounts',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the discounts of a transaction.',
		spread: 'filter',
	},
	'transactions.listCustomFields': {
		method: 'GET',
		path: '/transactions/{transaction_id}/transaction_custom_fields',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List what the customer filled in at checkout.',
		spread: 'filter',
	},
	'transactions.listLogs': {
		method: 'GET',
		path: '/transactions/{transaction_id}/transaction_logs',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the history of a transaction, such as refunds and errors.',
		spread: 'filter',
	},
	'transactions.listBillingAddresses': {
		method: 'GET',
		path: '/transactions/{transaction_id}/billing_addresses',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the billing addresses of a transaction.',
		spread: 'filter',
	},
	'transactionFolders.list': {
		method: 'GET',
		path: '/stores/{store_id}/store_transaction_folders',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the folders that transactions are sorted into.',
		spread: 'filter',
	},
	'transactionFolders.create': {
		method: 'POST',
		path: '/stores/{store_id}/store_transaction_folders',
		query: [],
		riskLevel: 'write',
		description: 'Create a folder for transactions.',
	},
	'transactionFolders.moveTransaction': {
		method: 'PATCH',
		path: '/transactions/{transaction_id}',
		query: [],
		riskLevel: 'write',
		description: 'Put a transaction in a folder. null takes it out.',
	},
	'transactionFolders.delete': {
		method: 'DELETE',
		path: '/store_transaction_folders/{folder_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a folder of transactions.',
	},
	'subscriptions.list': {
		method: 'GET',
		path: '/stores/{store_id}/subscriptions',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the subscriptions of a store. Filter by customer_id, is_active or next_transaction_date.',
		spread: 'filter',
	},
	'subscriptions.get': {
		method: 'GET',
		path: '/subscriptions/{subscription_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read one subscription. related.transaction_template is the cart with its products: read it with carts.get. The link that signs the customer in is left out.',
	},
	'subscriptions.update': {
		method: 'PATCH',
		path: '/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change when and how often a subscription charges the customer. A nearer next_transaction_date charges them sooner. past_due_amount can be charged on the next run. Foxy refuses changes to a legacy PayPal subscription, which PayPal bills.',
	},
	'subscriptions.cancel': {
		method: 'PATCH',
		path: '/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'End a subscription on a day in the future. It does not run on that day or after it.',
	},
	'subscriptions.keep': {
		method: 'PATCH',
		path: '/subscriptions/{subscription_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take back a cancellation that has not happened yet, so the subscription keeps charging the customer.',
	},
	'subscriptions.chargePastDue': {
		method: 'POST',
		path: '/subscriptions/{subscription_id}/charge_past_due',
		query: [],
		riskLevel: 'destructive',
		description:
			'Charge the customer the past due amount of a subscription now, on their saved card.',
	},
	'subscriptions.listLogs': {
		method: 'GET',
		path: '/stores/{store_id}/subscription_logs',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List what happened to the subscriptions of a store, such as renewals and failed payments. Filter by subscription_id.',
		spread: 'filter',
	},
	'subscriptions.listUpcoming': {
		method: 'GET',
		path: '/stores/{store_id}/subscription_upcoming_items',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the products that subscriptions will bill next.',
		spread: 'filter',
	},
	'subscriptions.getSettings': {
		method: 'GET',
		path: '/store_subscription_settings/{store_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read how the store handles failed renewals, reminders and past due amounts.',
	},
	'subscriptions.listRevenueSnapshots': {
		method: 'GET',
		path: '/stores/{store_id}/subscription_mrr_snapshots',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the snapshots of monthly recurring revenue.',
		spread: 'filter',
	},
	'carts.list': {
		method: 'GET',
		path: '/stores/{store_id}/carts',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the open and abandoned carts of a store.',
		spread: 'filter',
	},
	'carts.get': {
		method: 'GET',
		path: '/carts/{cart_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one cart. zoom=items adds its products.',
	},
	'carts.create': {
		method: 'POST',
		path: '/stores/{store_id}/carts',
		query: [],
		riskLevel: 'write',
		description:
			'Create an empty cart. Add products with cartItems.add, then share the link from carts.createLink or charge a saved card with carts.charge.',
	},
	'carts.update': {
		method: 'PATCH',
		path: '/carts/{cart_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the customer or the addresses of a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
	},
	'carts.charge': {
		method: 'POST',
		path: '/carts/{cart_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Charge the default saved card of the customer for everything in the cart, right now. An item with a subscription_frequency also starts a subscription, which charges again on its own. It makes a transaction and deletes the cart, so do not use it on the template of a subscription. The cart needs a customer_id.',
	},
	'carts.createLink': {
		method: 'POST',
		path: '/carts/{cart_id}/session',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a link that opens the cart in a browser, so that a customer can check out. Anyone who has the link can open the cart, so give it to that customer only.',
	},
	'carts.delete': {
		method: 'DELETE',
		path: '/carts/{cart_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a cart. Do not delete the template of a subscription.',
	},
	'cartItems.list': {
		method: 'GET',
		path: '/carts/{cart_id}/items',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the products in a cart.',
		spread: 'filter',
	},
	'cartItems.add': {
		method: 'POST',
		path: '/carts/{cart_id}/items',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a product to a cart with the name and price you give. Foxy keeps no product list, so nothing checks the price. With a subscription_frequency, paying for the cart starts a subscription. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
	},
	'cartItems.update': {
		method: 'PATCH',
		path: '/items/{item_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a product in a cart, such as its quantity or price. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
		cartOnly: true,
	},
	'cartItems.delete': {
		method: 'DELETE',
		path: '/items/{item_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a product out of a cart. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
		cartOnly: true,
	},
	'cartItems.listOptions': {
		method: 'GET',
		path: '/items/{item_id}/item_options',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the options of a product in a cart, such as size and color.',
		spread: 'filter',
	},
	'cartItems.addOption': {
		method: 'POST',
		path: '/items/{item_id}/item_options',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add an option to a product in a cart. It can change the price. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
		cartOnly: true,
	},
	'cartCoupons.list': {
		method: 'GET',
		path: '/carts/{cart_id}/applied_coupon_codes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the coupon codes applied to a cart.',
		spread: 'filter',
	},
	'cartCoupons.apply': {
		method: 'POST',
		path: '/carts/{cart_id}/applied_coupon_codes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Apply a coupon code to a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
	},
	'cartCoupons.remove': {
		method: 'DELETE',
		path: '/applied_coupon_codes/{applied_coupon_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a coupon code off a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription.',
	},
	'coupons.list': {
		method: 'GET',
		path: '/stores/{store_id}/coupons',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the coupons of a store.',
		spread: 'filter',
	},
	'coupons.get': {
		method: 'GET',
		path: '/coupons/{coupon_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one coupon with its discount and limits.',
	},
	'coupons.create': {
		method: 'POST',
		path: '/stores/{store_id}/coupons',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a discount. It is live as soon as it has a code, or at once with customer_auto_apply. coupon_discount_details holds the steps, such as 1-10 for 10 off from one product. Without limits or restrictions, anyone with a code can use it on every product any number of times.',
	},
	'coupons.update': {
		method: 'PATCH',
		path: '/coupons/{coupon_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a coupon. Checkouts use the new discount and limits at once. A use limit of 0 is unlimited, and an empty restriction opens the coupon to every product or customer. To stop a coupon, delete its codes with couponCodes.delete or set an end_date.',
	},
	'coupons.delete': {
		method: 'DELETE',
		path: '/coupons/{coupon_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a coupon. Its codes stop giving the discount.',
	},
	'couponCodes.list': {
		method: 'GET',
		path: '/coupons/{coupon_id}/codes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the codes of a coupon and how often each was used.',
		spread: 'filter',
	},
	'couponCodes.create': {
		method: 'POST',
		path: '/coupons/{coupon_id}/codes',
		query: [],
		riskLevel: 'destructive',
		description: 'Add a code to a coupon. Customers can use it at once.',
	},
	'couponCodes.delete': {
		method: 'DELETE',
		path: '/coupon_codes/{coupon_code_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a coupon code. Customers can no longer use it.',
	},
	'couponCodes.listUses': {
		method: 'GET',
		path: '/coupon_codes/{coupon_code_id}/transactions',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the transactions that used a coupon code.',
		spread: 'filter',
	},
	'giftCards.list': {
		method: 'GET',
		path: '/stores/{store_id}/gift_cards',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the gift card programs of a store.',
		spread: 'filter',
	},
	'giftCards.get': {
		method: 'GET',
		path: '/gift_cards/{gift_card_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one gift card program.',
	},
	'giftCards.create': {
		method: 'POST',
		path: '/stores/{store_id}/gift_cards',
		query: [],
		riskLevel: 'write',
		description:
			'Create a gift card program. Customers need a code from giftCardCodes.create to spend anything.',
	},
	'giftCards.delete': {
		method: 'DELETE',
		path: '/gift_cards/{gift_card_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a gift card program. Foxy does not say what happens to codes with a balance, so look at giftCardCodes.list first.',
	},
	'giftCardCodes.list': {
		method: 'GET',
		path: '/stores/{store_id}/gift_card_codes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the gift card codes of a store with their balance. Anyone who has a code can spend it, so only its last 4 characters show. Filter by code to look one up.',
		spread: 'filter',
	},
	'giftCardCodes.get': {
		method: 'GET',
		path: '/gift_card_codes/{gift_card_code_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read one gift card code with its balance. Only the last 4 characters of the code show.',
	},
	'giftCardCodes.create': {
		method: 'POST',
		path: '/gift_cards/{gift_card_id}/codes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a gift card code with a balance. It is worth money in the store at once.',
	},
	'giftCardCodes.update': {
		method: 'PATCH',
		path: '/gift_card_codes/{gift_card_code_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the balance, end date or owner of a gift card code. The new balance replaces the old one.',
	},
	'giftCardCodes.sendEmail': {
		method: 'POST',
		path: '/gift_card_codes/{gift_card_code_id}/send_email',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send the gift card email to its recipient again. It works only for codes a customer bought. Without a gift email template on the item category, Foxy answers with success but sends nothing.',
	},
	'giftCardCodes.delete': {
		method: 'DELETE',
		path: '/gift_card_codes/{gift_card_code_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a gift card code. The customer can no longer spend its balance.',
	},
	'itemCategories.list': {
		method: 'GET',
		path: '/stores/{store_id}/item_categories',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the item categories of a store. They decide shipping, tax, handling fees and which emails are sent.',
		spread: 'filter',
	},
	'itemCategories.get': {
		method: 'GET',
		path: '/item_categories/{item_category_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one item category.',
	},
	'taxes.list': {
		method: 'GET',
		path: '/stores/{store_id}/taxes',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the taxes of a store.',
		spread: 'filter',
	},
	'taxes.get': {
		method: 'GET',
		path: '/taxes/{tax_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description: 'Read one tax.',
	},
	'taxes.update': {
		method: 'PATCH',
		path: '/taxes/{tax_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a tax. Checkouts and renewals use the new rate at once.',
	},
	'downloadables.list': {
		method: 'GET',
		path: '/stores/{store_id}/downloadables',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the files a store sells as downloads.',
		spread: 'filter',
	},
	'errorEntries.list': {
		method: 'GET',
		path: '/stores/{store_id}/error_entries',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the errors customers ran into at checkout, with what they sent.',
		spread: 'filter',
	},
	'errorEntries.update': {
		method: 'PATCH',
		path: '/error_entries/{error_entry_id}',
		query: [],
		riskLevel: 'write',
		description: 'Hide an error in the Foxy admin, or show it again.',
	},
	'reports.list': {
		method: 'GET',
		path: '/stores/{store_id}/reports',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description: 'List the reports of a store and whether they are ready.',
		spread: 'filter',
	},
	'reports.get': {
		method: 'GET',
		path: '/reports/{report_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read one report. When its status is ready, download_url links to the file for about 10 minutes.',
	},
	'reports.create': {
		method: 'POST',
		path: '/stores/{store_id}/reports',
		query: [],
		riskLevel: 'write',
		description:
			'Ask Foxy to make a report over a period. It takes a while: read it again with reports.get.',
	},
	'paymentMethods.listExpiring': {
		method: 'GET',
		path: '/stores/{store_id}/payment_methods_expiring',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the saved cards that expire soon and belong to active subscriptions.',
		spread: 'filter',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/stores/{store_id}/webhooks',
		query: ['limit', 'offset', 'order', 'filter', 'zoom'],
		riskLevel: 'read',
		description:
			'List the webhooks of a store. Their encryption keys are left out, and only the host of each address shows, because the rest can hold a key.',
		spread: 'filter',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{webhook_id}',
		query: ['zoom'],
		riskLevel: 'read',
		description:
			'Read one webhook. Its encryption key is left out, and only the host of its address shows, because the rest can hold a key.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/stores/{store_id}/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send the events of the store to an address of yours. Customer data goes to it from then on.',
	},
	'webhooks.update': {
		method: 'PATCH',
		path: '/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change where a webhook sends its events, or turn it on or off.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
	},
} as const satisfies Record<string, Route>;
