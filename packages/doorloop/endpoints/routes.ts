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
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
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
	/** The reference gives no shape for the reply, or only a sentence. A record, a list, a
	 * blank body or a sentence that says it worked is a finished change. With tells, the
	 * sentence has to be there. */
	open?: true;
	/** Only the status of the answer is documented. Any answer is a finished change, unless
	 * it names an error. */
	anyAnswer?: true;
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, such as data.id. */
	tells?: readonly string[];
	/** A finished change answers with all of these fields. */
	shows?: readonly string[];
	/** Fields of the request, and where the reply repeats them. Another value there means
	 * that something else was saved. */
	repeats?: Readonly<Record<string, string>>;
	/** What a finished change leaves in these fields of the reply. */
	becomes?: Readonly<Record<string, readonly (string | number | boolean)[]>>;
	/** What to do when the reply shows something else than was asked for. */
	advice?: string;
	/** The field that holds the record in some replies. */
	frame?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** DoorLoop replaces the whole record. This operation reads it first, and the record
	 * has to come with these fields. */
	merge?: {
		from: string;
		needs: readonly string[];
		/** Objects that a change replaces as a whole. */
		whole?: readonly string[];
		/** What DoorLoop keeps by itself, so it is not sent back. */
		leaves?: readonly string[];
	};
	/** The reply is a file. It comes back as base64 with its type and size. */
	binary?: true;
};

export const routes = {
	'users.getCurrent': {
		method: 'GET',
		path: '/users/me',
		query: [],
		riskLevel: 'read',
		description: 'Read which user this API key belongs to.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		query: ['page_number', 'page_size', 'sort_by', 'sort_descending'],
		riskLevel: 'read',
		description: 'List the users of the company.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{user_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one user.',
	},
	'accounts.list': {
		method: 'GET',
		path: '/accounts',
		query: [
			'filter_type',
			'filter_DefaultAccountFor',
			'filter_leaseChargeItem',
			'filter_parentAccount',
			'filter_ancestorAccount',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the chart of accounts. Charges, payments, expenses and bills name accounts from here.',
	},
	'accounts.get': {
		method: 'GET',
		path: '/accounts/{account_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one account of the books.',
	},
	'accounts.create': {
		method: 'POST',
		path: '/accounts',
		query: [],
		riskLevel: 'write',
		description: 'Add an account to the chart of accounts.',
		tells: ['id'],
	},
	'accounts.update': {
		method: 'PUT',
		path: '/accounts/{account_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an account of the books. A new type moves what is booked on it to another part of the reports. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'accounts.get', needs: ['id', 'name', 'type'] },
		tells: ['id'],
	},
	'accounts.delete': {
		method: 'DELETE',
		path: '/accounts/{account_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an account of the books. It cannot be undone.',
		open: true,
	},
	'portfolios.list': {
		method: 'GET',
		path: '/property-groups',
		query: [],
		riskLevel: 'read',
		description: 'List the portfolios, which are groups of properties.',
	},
	'portfolios.get': {
		method: 'GET',
		path: '/property-groups/{portfolio_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one portfolio with its properties.',
	},
	'properties.list': {
		method: 'GET',
		path: '/properties',
		query: [
			'filter_text',
			'filter_group',
			'filter_class',
			'filter_owner',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the properties, and search or filter them.',
	},
	'properties.get': {
		method: 'GET',
		path: '/properties/{property_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one property. settings.defaultAccounts.bank_operating is its bank account, which a payment for it needs.',
	},
	'properties.orderPictures': {
		method: 'PUT',
		path: '/properties/{property_id}/pictures',
		query: [],
		riskLevel: 'write',
		description:
			'Put the listing pictures of a property in another order. The first picture is the cover photo, also on listing sites. The others follow in their old order.',
		tells: ['id'],
	},
	'properties.removePicture': {
		method: 'DELETE',
		path: '/properties/{property_id}/pictures/{file_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a listing picture off a property and delete the file. It cannot be undone.',
		tells: ['id'],
	},
	'units.list': {
		method: 'GET',
		path: '/units',
		query: [
			'filter_group',
			'filter_property',
			'filter_owner',
			'filter_text',
			'filter_active',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the units, and search or filter them.',
	},
	'units.get': {
		method: 'GET',
		path: '/units/{unit_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one unit with its rent and listing.',
	},
	'units.update': {
		method: 'PUT',
		path: '/units/{unit_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, size, market rent, description, amenities or address of a unit. The market rent is for reports. The advertised rent is changed with units.setListing. An address is replaced as a whole. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		repeats: { marketRent: 'marketRent' },
		merge: {
			from: 'units.get',
			needs: ['id', 'name', 'property', 'active'],
			whole: ['address'],
			leaves: ['listing', 'rentalApplicationListing'],
		},
		tells: ['id'],
	},
	'units.setListing': {
		method: 'PUT',
		path: '/units/{unit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish the listing of a unit, change it, or take it off the market. listing.activeListing publishes on partner sites, listing.companySiteListingOnly only on the site of the company, both with the contact details of the user in listing.contact. A published unit always takes applications. To take it off, send all three switches as false. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		repeats: {
			'listing.activeListing': 'listing.activeListing',
			'listing.companySiteListingOnly': 'listing.companySiteListingOnly',
		},
		merge: { from: 'units.get', needs: ['id', 'name', 'property', 'active'] },
		tells: ['id'],
	},
	'units.setActive': {
		method: 'PUT',
		path: '/units/{unit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Make a unit active or inactive. Inactive also ends its listing, and DoorLoop forgets the listing. It refuses this for a unit with an active lease. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		repeats: { active: 'active' },
		merge: { from: 'units.get', needs: ['id', 'name', 'property', 'active'] },
		tells: ['id'],
	},
	'units.orderPictures': {
		method: 'PUT',
		path: '/units/{unit_id}/pictures',
		query: [],
		riskLevel: 'write',
		description:
			'Put the listing pictures of a unit in another order. The first picture is the cover photo, also on listing sites. The others follow in their old order.',
		tells: ['id'],
	},
	'units.removePicture': {
		method: 'DELETE',
		path: '/units/{unit_id}/pictures/{file_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a listing picture off a unit and delete the file. It cannot be undone.',
		tells: ['id'],
	},
	'leases.list': {
		method: 'GET',
		path: '/leases',
		query: [
			'filter_group',
			'filter_property',
			'filter_owner',
			'filter_text',
			'filter_start_date_from',
			'filter_start_date_to',
			'filter_end_date_from',
			'filter_end_date_to',
			'filter_propertyClass',
			'filter_unit',
			'filter_tenant',
			'filter_outstandingBalanceGreaterThan',
			'filter_status',
			'filter_term',
			'filter_calculatedStatus',
			'filter_situation',
			'filter_evictionPending',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the leases, and search or filter them. It has no order of its own, so send sort_by when you read more than one page.',
	},
	'leases.get': {
		method: 'GET',
		path: '/leases/{lease_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one lease with its dates and balances.',
	},
	'leases.listTenants': {
		method: 'GET',
		path: '/leases/tenants',
		query: [
			'filter_group',
			'filter_property',
			'filter_lease',
			'filter_status',
			'filter_text',
			'filter_movedInAt_from',
			'filter_movedInAt_to',
			'filter_movedOutAt_from',
			'filter_movedOutAt_to',
		],
		riskLevel: 'read',
		description:
			'List who lives where: each tenant of a lease with the lease, the units and the dates of moving in and out.',
	},
	'leases.create': {
		method: 'POST',
		path: '/leases/full',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a lease and move the tenants in, with rent, deposits and charges. They owe these amounts from then on. New tenants are created too, unless the email is known. If anything is wrong, DoorLoop saves nothing.',
		tells: ['lease'],
	},
	'leases.moveIn': {
		method: 'POST',
		path: '/leases/move-in',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move tenants into a lease, and choose whether they get into the tenant portal and a text message.',
		tells: ['id'],
	},
	'leases.moveOut': {
		method: 'POST',
		path: '/leases/move-out',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move tenants out of a lease. In the DoorLoop app this does not work for the only tenant of an active lease: there you end the lease, and the API has no call for that.',
		open: true,
	},
	'leaseCharges.list': {
		method: 'GET',
		path: '/lease-charges',
		query: [
			'filter_lease',
			'filter_property',
			'filter_owner',
			'filter_date_from',
			'filter_date_to',
			'filter_totalBalanceGreaterThan',
			'filter_lateFeeCharges',
			'filter_excludeAutomaticLateFeeCharges',
			'filter_accounts',
			'filter_unit',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the charges on leases, such as rent and late fees, and filter them by lease, property or date.',
		lists: 'brackets',
	},
	'leaseCharges.get': {
		method: 'GET',
		path: '/lease-charges/{lease_charge_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one charge.',
	},
	'leaseCharges.create': {
		method: 'POST',
		path: '/lease-charges',
		query: [],
		riskLevel: 'destructive',
		description:
			'Charge the tenants of a lease. This changes what the tenants owe. Accounts can be set to email the tenants an invoice when rent is charged, and this can set it off.',
		tells: ['lease'],
	},
	'leaseCharges.update': {
		method: 'PUT',
		path: '/lease-charges/{lease_charge_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a charge on a lease. This changes what the tenants owe. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'leaseCharges.get', needs: ['lines'] },
		tells: ['lease'],
	},
	'leaseCharges.delete': {
		method: 'DELETE',
		path: '/lease-charges/{lease_charge_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a charge. This changes what the tenants owe. It cannot be undone.',
		open: true,
	},
	'leaseCredits.list': {
		method: 'GET',
		path: '/lease-credits',
		query: [
			'filter_lease',
			'filter_property',
			'filter_owner',
			'filter_date_from',
			'filter_date_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the credits on leases, and filter them by lease, property or date.',
	},
	'leaseCredits.get': {
		method: 'GET',
		path: '/lease-credits/{lease_credit_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one credit.',
	},
	'leaseCredits.create': {
		method: 'POST',
		path: '/lease-credits',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give the tenants of a lease a credit. This changes what the tenants owe.',
		tells: ['lease'],
	},
	'leaseCredits.update': {
		method: 'PUT',
		path: '/lease-credits/{lease_credit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a credit on a lease. This changes what the tenants owe. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'leaseCredits.get', needs: ['lines'] },
		tells: ['lease'],
	},
	'leaseCredits.delete': {
		method: 'DELETE',
		path: '/lease-credits/{lease_credit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a credit. This changes what the tenants owe. It cannot be undone.',
		open: true,
	},
	'leasePayments.list': {
		method: 'GET',
		path: '/lease-payments',
		query: [
			'filter_lease',
			'filter_property',
			'filter_paymentMethod',
			'filter_owner',
			'filter_date_from',
			'filter_date_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the payments of tenants, and filter them by lease, property or date.',
	},
	'leasePayments.get': {
		method: 'GET',
		path: '/lease-payments/{lease_payment_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one payment.',
	},
	'leasePayments.create': {
		method: 'POST',
		path: '/lease-payments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a payment that a tenant made outside of DoorLoop. It moves no money. This changes what the tenants owe.',
		repeats: {
			amountReceived: 'amountReceived',
			paymentMethod: 'paymentMethod',
		},
		advice:
			'The payment is recorded by now. Read it with leasePayments.get, and do not send it again.',
		tells: ['id'],
	},
	'leasePayments.update': {
		method: 'PUT',
		path: '/lease-payments/{lease_payment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded payment. This changes what the tenants owe. A payment that is in a deposit has to be taken out of that deposit in DoorLoop first. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		repeats: {
			amountReceived: 'amountReceived',
			paymentMethod: 'paymentMethod',
		},
		merge: {
			from: 'leasePayments.get',
			needs: ['lease', 'amountReceived', 'paymentMethod'],
		},
		tells: ['id'],
	},
	'leasePayments.delete': {
		method: 'DELETE',
		path: '/lease-payments/{lease_payment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a payment. This changes what the tenants owe. It stops for a payment that DoorLoop itself processed. A payment that is in a deposit has to be taken out of that deposit in DoorLoop first. No money goes back to the tenant: the API gives no refunds. It cannot be undone.',
		open: true,
	},
	'returnedPayments.list': {
		method: 'GET',
		path: '/lease-reversed-payments',
		query: [
			'filter_lease',
			'filter_property',
			'filter_paymentMethod',
			'filter_owner',
			'filter_date_from',
			'filter_date_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the payments that came back, such as a bounced check, and filter them by lease, property or date.',
	},
	'returnedPayments.get': {
		method: 'GET',
		path: '/lease-reversed-payments/{lease_reversed_payment_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one returned payment.',
	},
	'returnedPayments.create': {
		method: 'POST',
		path: '/lease-reversed-payments',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark a payment of a tenant as returned, such as a check that bounced. The tenant owes the amount again. Accounts can be set to email the tenant and the assigned users about it, and late fees are then charged for the time since. For a wrong amount use leasePayments.update instead. It stops for a payment that DoorLoop itself processed.',
		tells: ['lease'],
	},
	'returnedPayments.delete': {
		method: 'DELETE',
		path: '/lease-reversed-payments/{lease_reversed_payment_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a returned payment. This changes what the tenants owe. It stops for a payment that DoorLoop itself processed. The tenant is not told that the return was a mistake. It cannot be undone.',
		open: true,
	},
	'expenses.list': {
		method: 'GET',
		path: '/expenses',
		query: [
			'filter_group',
			'filter_property',
			'filter_vendor',
			'filter_tenant',
			'filter_owner',
			'filter_payFromAccount',
			'filter_date_from',
			'filter_date_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the expenses, and filter them.',
	},
	'expenses.get': {
		method: 'GET',
		path: '/expenses/{expense_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one expense.',
	},
	'expenses.create': {
		method: 'POST',
		path: '/expenses',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record an expense that was paid outside of DoorLoop. It moves no money, and changes the books.',
		tells: ['id'],
	},
	'expenses.update': {
		method: 'PUT',
		path: '/expenses/{expense_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded expense. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'expenses.get', needs: ['lines', 'paymentMethod'] },
		tells: ['id'],
	},
	'expenses.delete': {
		method: 'DELETE',
		path: '/expenses/{expense_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an expense. This changes the books. It stops for a payment that DoorLoop itself processed. It cannot be undone.',
		open: true,
	},
	'vendorBills.list': {
		method: 'GET',
		path: '/vendor-bills',
		query: [
			'filter_group',
			'filter_property',
			'filter_vendor',
			'filter_date_from',
			'filter_date_to',
			'filter_due_date_from',
			'filter_due_date_to',
			'filter_openBills',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the bills of vendors, and filter them.',
	},
	'vendorBills.get': {
		method: 'GET',
		path: '/vendor-bills/{vendor_bill_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one bill of a vendor.',
	},
	'vendorBills.create': {
		method: 'POST',
		path: '/vendor-bills',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a bill of a vendor. It pays nothing. The company owes the amount from then on.',
		tells: ['id'],
	},
	'vendorBills.update': {
		method: 'PUT',
		path: '/vendor-bills/{vendor_bill_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a bill of a vendor. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'vendorBills.get', needs: ['lines'] },
		tells: ['id'],
	},
	'vendorBills.delete': {
		method: 'DELETE',
		path: '/vendor-bills/{vendor_bill_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a bill of a vendor. This changes the books. It cannot be undone.',
		open: true,
	},
	'vendorCredits.list': {
		method: 'GET',
		path: '/vendor-credits',
		query: [
			'filter_group',
			'filter_property',
			'filter_vendor',
			'filter_date_from',
			'filter_date_to',
			'filter_due_date_from',
			'filter_due_date_to',
			'filter_openBills',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the credits from vendors, and filter them.',
	},
	'vendorCredits.get': {
		method: 'GET',
		path: '/vendor-credits/{vendor_credit_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one credit of a vendor.',
	},
	'vendorCredits.create': {
		method: 'POST',
		path: '/vendor-credits',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a credit from a vendor. The company owes the vendor less from then on.',
		tells: ['id'],
	},
	'vendorCredits.update': {
		method: 'PUT',
		path: '/vendor-credits/{vendor_credit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a credit of a vendor. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'vendorCredits.get', needs: ['lines'] },
		tells: ['id'],
	},
	'vendorCredits.delete': {
		method: 'DELETE',
		path: '/vendor-credits/{vendor_credit_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a credit of a vendor. This changes the books. It cannot be undone.',
		open: true,
	},
	'tenants.list': {
		method: 'GET',
		path: '/tenants',
		query: [
			'filter_group',
			'filter_property',
			'filter_lease',
			'filter_text',
			'filter_unit',
			'filter_type',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the tenants and prospects, and search or filter them. A PROSPECT_TENANT has no lease yet.',
	},
	'tenants.get': {
		method: 'GET',
		path: '/tenants/{tenant_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one tenant or prospect.',
	},
	'tenants.create': {
		method: 'POST',
		path: '/tenants',
		query: [],
		riskLevel: 'write',
		description:
			'Create a prospect, which is a tenant without a lease. leases.create or leases.moveIn makes it a tenant.',
		tells: ['id'],
	},
	'tenants.update': {
		method: 'PUT',
		path: '/tenants/{tenant_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details of a tenant or prospect. tenants.setPortalAccess changes the access to the tenant portal. An address is replaced as a whole. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: {
			from: 'tenants.get',
			needs: ['id', 'name', 'type'],
			whole: ['primaryAddress'],
		},
		tells: ['id'],
	},
	'tenants.setPortalAccess': {
		method: 'PUT',
		path: '/tenants/{tenant_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Let a tenant into the tenant portal, or shut them out. DoorLoop can write to the tenant about it. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		repeats: { 'portalInfo.allowAccess': 'portalInfo.allowAccess' },
		merge: { from: 'tenants.get', needs: ['id', 'name', 'type'] },
		tells: ['id'],
	},
	'tenants.delete': {
		method: 'DELETE',
		path: '/tenants/{tenant_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a tenant or prospect. It cannot be undone.',
		open: true,
	},
	'owners.list': {
		method: 'GET',
		path: '/owners',
		query: [
			'filter_group',
			'filter_property',
			'filter_active',
			'filter_text',
			'filter_management_ends_before',
			'filter_createdAt_from',
			'filter_createdAt_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the owners of properties, and filter them.',
	},
	'owners.get': {
		method: 'GET',
		path: '/owners/{owner_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one owner. Of the tax number only the last 4 digits show.',
	},
	'owners.create': {
		method: 'POST',
		path: '/owners',
		query: [],
		riskLevel: 'write',
		description: 'Create an owner. owners.setTaxInfo adds the tax number.',
		tells: ['id'],
	},
	'owners.update': {
		method: 'PATCH',
		path: '/owners/{owner_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details of an owner. Fields that you leave out stay. A list or an address is replaced as a whole.',
		tells: ['id'],
	},
	'owners.setActive': {
		method: 'PATCH',
		path: '/owners/{owner_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Make an owner active or inactive.',
		repeats: { active: 'active' },
		tells: ['id'],
	},
	'owners.setTaxInfo': {
		method: 'PATCH',
		path: '/owners/{owner_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the tax number, name and address of an owner for the 1099 form.',
		tells: ['id'],
	},
	'owners.delete': {
		method: 'DELETE',
		path: '/owners/{owner_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an owner. It cannot be undone.',
		open: true,
	},
	'vendors.list': {
		method: 'GET',
		path: '/vendors',
		query: [
			'filter_property',
			'filter_active',
			'filter_insurance_expires_before',
			'filter_openBalance',
			'filter_createdAt_from',
			'filter_createdAt_to',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description: 'List the vendors, and filter them.',
	},
	'vendors.get': {
		method: 'GET',
		path: '/vendors/{vendor_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one vendor. Of the tax number only the last 4 digits show.',
	},
	'vendors.create': {
		method: 'POST',
		path: '/vendors',
		query: [],
		riskLevel: 'write',
		description: 'Create a vendor. vendors.setTaxInfo adds the tax number.',
		tells: ['id'],
	},
	'vendors.update': {
		method: 'PATCH',
		path: '/vendors/{vendor_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the details of a vendor. Fields that you leave out stay. A list or an address is replaced as a whole.',
		tells: ['id'],
	},
	'vendors.setActive': {
		method: 'PATCH',
		path: '/vendors/{vendor_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Make a vendor active or inactive.',
		repeats: { active: 'active' },
		tells: ['id'],
	},
	'vendors.setTaxInfo': {
		method: 'PATCH',
		path: '/vendors/{vendor_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the tax number, name and address of a vendor for the 1099 form.',
		tells: ['id'],
	},
	'vendors.delete': {
		method: 'DELETE',
		path: '/vendors/{vendor_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a vendor. It cannot be undone.',
		open: true,
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks',
		query: [
			'filter_propertyGroup',
			'filter_property',
			'filter_unit',
			'filter_type',
			'filter_status',
			'filter_createdAt_from',
			'filter_createdAt_to',
			'filter_dueDate_from',
			'filter_dueDate_to',
			'filter_completedAt_from',
			'filter_completedAt_to',
			'filter_assignedToUser',
			'filter_text',
			'filter_requestedById',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the tasks, tenant and owner requests and work orders, and search or filter them.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one task.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks',
		query: [],
		riskLevel: 'write',
		description:
			'Create a task or a request and tell nobody. tasks.createAndNotify makes work orders for vendors and can notify people. It sends both notification switches as false. DoorLoop does not say whether it saves them, so later notices about this task could stay off too.',
		fixed: { notifyTenants: false, notifyAssignees: false },
		tells: ['id'],
	},
	'tasks.createAndNotify': {
		method: 'POST',
		path: '/tasks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a task, request or work order and choose who is told. A work order goes to a vendor.',
		tells: ['id'],
	},
	'tasks.update': {
		method: 'PATCH',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a task and tell nobody. It sends both notification switches as false. DoorLoop does not say whether it saves them, so later notices about this task could stay off too. Fields that you leave out stay. A list is replaced as a whole.',
		repeats: { status: 'status' },
		fixed: { notifyTenants: false, notifyAssignees: false },
		tells: ['id'],
	},
	'tasks.updateAndNotify': {
		method: 'PATCH',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a task, also its type, requester or work order, and choose who is told. workOrder is replaced as a whole. Fields that you leave out stay. A list is replaced as a whole.',
		repeats: { status: 'status' },
		tells: ['id'],
	},
	'tasks.postUpdate': {
		method: 'POST',
		path: '/tasks/update',
		query: [],
		riskLevel: 'write',
		description:
			'Write an update on a task, with its new status, and notify nobody. DoorLoop does not say whether tenants can read it in their portal.',
		fixed: { notifyTenants: false, notifyAssignees: false },
		tells: ['id'],
	},
	'tasks.postUpdateAndNotify': {
		method: 'POST',
		path: '/tasks/update',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write an update on a task, with its new status, and choose who is told.',
		tells: ['id'],
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/tasks/{task_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a task. It cannot be undone.',
		open: true,
	},
	'notes.list': {
		method: 'GET',
		path: '/notes',
		query: [
			'filter_createdAt_from',
			'filter_createdAt_to',
			'filter_resourceId',
			'filter_createdBy',
			'filter_tags',
			'filter_text',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the notes, and search them or filter them by what they belong to.',
	},
	'notes.get': {
		method: 'GET',
		path: '/notes/{note_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one note.',
	},
	'notes.create': {
		method: 'POST',
		path: '/notes',
		query: [],
		riskLevel: 'write',
		description:
			'Add a note to a property, unit, lease, tenant, owner, vendor or task.',
		tells: ['id'],
	},
	'notes.update': {
		method: 'PUT',
		path: '/notes/{note_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a note. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: { from: 'notes.get', needs: ['id', 'title', 'linkedResource'] },
		tells: ['id'],
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/notes/{note_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a note. It cannot be undone.',
		open: true,
	},
	'files.list': {
		method: 'GET',
		path: '/files',
		query: [
			'filter_resourceId',
			'filter_createdAt_from',
			'filter_createdAt_to',
			'filter_createdBy',
			'filter_tags',
			'filter_text',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the files, and search them or filter them by what they belong to.',
	},
	'files.get': {
		method: 'GET',
		path: '/files/{file_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the name, size, type and notes of a file. files.download reads the file itself.',
	},
	'files.download': {
		method: 'GET',
		path: '/files/{file_id}/download',
		query: [],
		riskLevel: 'read',
		description: 'Download a file of up to 32 MB.',
		binary: true,
	},
	'files.delete': {
		method: 'DELETE',
		path: '/files/{file_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a file. It cannot be undone.',
		open: true,
	},
	'communications.list': {
		method: 'GET',
		path: '/communications',
		query: [
			'filter_sentAt_from',
			'filter_sentAt_to',
			'filter_participantLinkedToType',
			'filter_participantLinkedToId',
			'filter_threadId',
			'filter_status',
			'filter_type',
			'page_number',
			'page_size',
			'sort_by',
			'sort_descending',
		],
		riskLevel: 'read',
		description:
			'List the log of emails, calls and texts. The text of an email shows only in communications.get.',
	},
	'communications.get': {
		method: 'GET',
		path: '/communications/{communication_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one entry of the communication log with its text.',
	},
	'communications.create': {
		method: 'POST',
		path: '/communications',
		query: [],
		riskLevel: 'write',
		description:
			'Add an email, call or text that took place elsewhere to the communication log. DoorLoop describes it as a log entry and names no sending, so drafts and planned messages are refused here.',
		tells: ['id'],
	},
	'communications.update': {
		method: 'PUT',
		path: '/communications/{communication_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an entry of the communication log. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment.',
		merge: {
			from: 'communications.get',
			needs: ['id', 'subject', 'from', 'type', 'status'],
		},
		tells: ['id'],
	},
	'communications.delete': {
		method: 'DELETE',
		path: '/communications/{communication_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an entry of the communication log. It cannot be undone.',
		open: true,
	},
	'reports.balanceSheet': {
		method: 'GET',
		path: '/reports/balance-sheet-summary',
		query: [
			'filter_group',
			'filter_property',
			'filter_propertyOwner',
			'filter_accountingMethod',
			'filter_date_from',
			'filter_date_to',
		],
		riskLevel: 'read',
		description: 'Read the balance sheet.',
	},
	'reports.cashFlow': {
		method: 'GET',
		path: '/reports/cash-flow-statement',
		query: [
			'filter_group',
			'filter_property',
			'filter_propertyOwner',
			'filter_accountingMethod',
			'filter_date_from',
			'filter_date_to',
		],
		riskLevel: 'read',
		description: 'Read the cash flow statement.',
	},
	'reports.profitAndLoss': {
		method: 'GET',
		path: '/reports/profit-and-loss-summary',
		query: [
			'filter_group',
			'filter_property',
			'filter_propertyOwner',
			'filter_accountingMethod',
			'filter_date_from',
			'filter_date_to',
		],
		riskLevel: 'read',
		description: 'Read the profit and loss statement.',
	},
	'reports.rentRoll': {
		method: 'GET',
		path: '/reports/rent-roll',
		query: [
			'filter_group',
			'filter_property',
			'filter_owner',
			'filter_asOfDate',
		],
		riskLevel: 'read',
		description:
			'Read the rent roll: every unit with its lease, rent and balance.',
	},
} as const satisfies Record<string, Route>;
