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
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Input fields that travel as JSON text in the query. */
	json?: readonly string[];
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/me',
		query: [],
		riskLevel: 'read',
		description:
			'Read the company: currency, time zone, units, lock date and defaults.',
	},
	'companyAddresses.list': {
		method: 'GET',
		path: '/me/addresses',
		query: [
			'Page',
			'Limit',
			'ID',
			'Type',
			'DefaultForType',
			'Country',
			'StateProvince',
			'CitySuburb',
		],
		riskLevel: 'read',
		description: 'List the addresses of your company.',
	},
	'companyAddresses.create': {
		method: 'POST',
		path: '/me/addresses',
		query: [],
		riskLevel: 'write',
		description: 'Add an address of your company.',
	},
	'companyAddresses.update': {
		method: 'PUT',
		path: '/me/addresses',
		query: [],
		riskLevel: 'write',
		description:
			'Change an address of your company. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'companyAddresses.delete': {
		method: 'DELETE',
		path: '/me/addresses',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete an address of your company.',
	},
	'companyContacts.list': {
		method: 'GET',
		path: '/me/contacts',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'Type',
			'DefaultForType',
			'Phone',
			'Fax',
			'Email',
		],
		riskLevel: 'read',
		description: 'List the contact persons of your company.',
	},
	'companyContacts.create': {
		method: 'POST',
		path: '/me/contacts',
		query: [],
		riskLevel: 'write',
		description: 'Add a contact person of your company.',
	},
	'companyContacts.update': {
		method: 'PUT',
		path: '/me/contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Change a contact person of your company. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'companyContacts.delete': {
		method: 'DELETE',
		path: '/me/contacts',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a contact person of your company.',
	},
	'customers.list': {
		method: 'GET',
		path: '/customer',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'ContactFilter',
			'ModifiedSince',
			'IncludeDeprecated',
			'IncludeProductPrices',
		],
		riskLevel: 'read',
		description:
			'List customers with their addresses, contacts and terms. Filter by ID, name, or the part of a contact.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customer',
		query: [],
		riskLevel: 'write',
		description: 'Add a customer.',
	},
	'customers.updateDetails': {
		method: 'PUT',
		path: '/customer',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, addresses, contacts, comments or tags of a customer. Addresses and contacts you send are added or changed.',
	},
	'customers.update': {
		method: 'PUT',
		path: '/customer',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change any field of a customer, including discount, credit limit, price tier, tax and whether it is active. New sales use them. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'customers.listCredits': {
		method: 'GET',
		path: '/ref/customer/credits',
		query: ['Page', 'Limit', 'CustomerID', 'ShowUsedCredits'],
		riskLevel: 'read',
		description: 'List the credit that customers still have, or have used.',
	},
	'customers.listTemplates': {
		method: 'GET',
		path: '/ref/customer/templates',
		query: ['Page', 'Limit', 'CustomerId'],
		riskLevel: 'read',
		description: 'List the document templates set for customers.',
	},
	'customers.setTemplate': {
		method: 'POST',
		path: '/ref/customer/templates',
		query: [],
		riskLevel: 'write',
		description: 'Set a default document template for a customer.',
	},
	'customers.deleteTemplate': {
		method: 'DELETE',
		path: '/ref/customer/templates',
		query: ['TemplateId', 'CustomerId'],
		riskLevel: 'destructive',
		description: 'Take a default document template off a customer.',
	},
	'suppliers.list': {
		method: 'GET',
		path: '/supplier',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'ModifiedSince',
			'IncludeDeprecated',
		],
		riskLevel: 'read',
		description: 'List suppliers with their addresses, contacts and terms.',
	},
	'suppliers.create': {
		method: 'POST',
		path: '/supplier',
		query: [],
		riskLevel: 'write',
		description: 'Add a supplier.',
	},
	'suppliers.updateDetails': {
		method: 'PUT',
		path: '/supplier',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, addresses, contacts or comments of a supplier.',
	},
	'suppliers.update': {
		method: 'PUT',
		path: '/supplier',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change any field of a supplier, including payment terms, tax, accounts and whether it is active. New purchases use them. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'suppliers.listDeposits': {
		method: 'GET',
		path: '/ref/supplier/deposits',
		query: ['Page', 'Limit', 'SupplierID', 'ShowUsedDeposits'],
		riskLevel: 'read',
		description: 'List the deposits you have with suppliers.',
	},
	'products.list': {
		method: 'GET',
		path: '/product',
		query: [
			'ID',
			'Page',
			'Limit',
			'Name',
			'Sku',
			'ModifiedSince',
			'IncludeDeprecated',
			'IncludeBOM',
			'IncludeSuppliers',
			'IncludeMovements',
			'IncludeAttachments',
			'IncludeReorderLevels',
			'IncludeCustomPrices',
		],
		riskLevel: 'read',
		description:
			'List products, or find one by ID, name or SKU. Suppliers, materials, movements and prices come only when you ask for them.',
	},
	'products.create': {
		method: 'POST',
		path: '/product',
		query: [],
		riskLevel: 'write',
		description: 'Add a product.',
	},
	'products.updateDetails': {
		method: 'PUT',
		path: '/product',
		query: [],
		riskLevel: 'write',
		description:
			'Change the name, texts, category, brand, sizes, tags or attributes of a product.',
	},
	'products.update': {
		method: 'PUT',
		path: '/product',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change any field of a product, including prices, costing, accounts, materials, automatic assembly and whether it is active. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'products.listAvailability': {
		method: 'GET',
		path: '/ref/productavailability',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'Sku',
			'Location',
			'Batch',
			'Category',
			'NonZeroProductsOnly',
		],
		riskLevel: 'read',
		description:
			'Read stock by product, location and batch: on hand, allocated, available and on order.',
	},
	'products.listAttachments': {
		method: 'GET',
		path: '/product/attachments',
		query: ['ProductID'],
		riskLevel: 'read',
		description: 'List the images and files of a product with their links.',
	},
	'products.deleteAttachment': {
		method: 'DELETE',
		path: '/product/attachments',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete an image or file of a product.',
	},
	'products.getMarkupPrices': {
		method: 'GET',
		path: '/product/markupprices',
		query: ['ProductID'],
		riskLevel: 'read',
		description: 'Read how the price tiers of a product are worked out.',
	},
	'products.setMarkupPrices': {
		method: 'PUT',
		path: '/product/markupprices',
		query: [],
		riskLevel: 'destructive',
		description:
			'Set how the price tiers of a product are worked out. A line for a tier replaces the old one, and MarkupType D deletes it.',
	},
	'productSuppliers.list': {
		method: 'GET',
		path: '/product-suppliers',
		query: ['productID'],
		riskLevel: 'read',
		description:
			'List who supplies a product, with price, lead time and reorder rules.',
	},
	'productSuppliers.create': {
		method: 'POST',
		path: '/product-suppliers',
		query: [],
		riskLevel: 'write',
		description: 'Link suppliers to products.',
	},
	'productSuppliers.update': {
		method: 'PUT',
		path: '/product-suppliers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the prices, lead times or reorder rules that a supplier has for products. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'productSuppliers.delete': {
		method: 'DELETE',
		path: '/product-suppliers',
		query: ['productID', 'supplierID'],
		riskLevel: 'destructive',
		description:
			'Take a supplier off a product, with its options and reorder rules.',
	},
	'productFamilies.list': {
		method: 'GET',
		path: '/productFamily',
		query: ['ID', 'Page', 'Limit', 'Name', 'SKU', 'ModifiedSince'],
		riskLevel: 'read',
		description: 'List product families, which hold the variants of a product.',
	},
	'productFamilies.create': {
		method: 'POST',
		path: '/productFamily',
		query: [],
		riskLevel: 'write',
		description: 'Add a product family.',
	},
	'productFamilies.update': {
		method: 'PUT',
		path: '/productFamily',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a product family, including its prices and costing. Products you send are added or changed, and none are taken out.',
	},
	'productFamilies.listAttachments': {
		method: 'GET',
		path: '/productFamily/attachments',
		query: ['FamilyID'],
		riskLevel: 'read',
		description: 'List the images and files of a product family.',
	},
	'productFamilies.deleteAttachment': {
		method: 'DELETE',
		path: '/productFamily/attachments',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete an image or file of a product family.',
	},
	'customPrices.create': {
		method: 'POST',
		path: '/customPrices',
		query: [],
		riskLevel: 'destructive',
		description: 'Give customers their own prices for products.',
	},
	'customPrices.update': {
		method: 'PUT',
		path: '/customPrices',
		query: [],
		riskLevel: 'destructive',
		description: 'Change the prices that customers have for products.',
	},
	'customPrices.delete': {
		method: 'DELETE',
		path: '/customPrices',
		query: ['productID', 'customerID'],
		riskLevel: 'destructive',
		description: 'Delete the price that a customer has for a product.',
	},
	'priceTiers.list': {
		method: 'GET',
		path: '/ref/priceTier',
		query: [],
		riskLevel: 'read',
		description: 'List the names of the price tiers.',
	},
	'deals.list': {
		method: 'GET',
		path: '/reference/deals',
		query: ['id', 'page', 'limit', 'search'],
		riskLevel: 'read',
		description: 'List product deals.',
	},
	'deals.create': {
		method: 'POST',
		path: '/reference/deals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a product deal, such as buy two and get one free. Sales in its period use it.',
	},
	'deals.update': {
		method: 'PUT',
		path: '/reference/deals',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a product deal, such as buy two and get one free. Sales in its period use it. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'discounts.list': {
		method: 'GET',
		path: '/reference/discount',
		query: ['id', 'page', 'limit', 'search'],
		riskLevel: 'read',
		description: 'List product discounts.',
	},
	'discounts.create': {
		method: 'POST',
		path: '/reference/discount',
		query: [],
		riskLevel: 'destructive',
		description: 'Add a product discount. Sales in its period use it.',
	},
	'discounts.update': {
		method: 'PUT',
		path: '/reference/discount',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a product discount. Sales in its period use it. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'categories.list': {
		method: 'GET',
		path: '/ref/category',
		query: ['Page', 'Limit', 'Name'],
		riskLevel: 'read',
		description: 'List product categories.',
	},
	'categories.create': {
		method: 'POST',
		path: '/ref/category',
		query: [],
		riskLevel: 'write',
		description: 'Add a product category.',
	},
	'categories.update': {
		method: 'PUT',
		path: '/ref/category',
		query: [],
		riskLevel: 'write',
		description:
			'Change a product category. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/ref/category',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a product category.',
	},
	'brands.list': {
		method: 'GET',
		path: '/ref/brand',
		query: ['Page', 'Limit', 'Name'],
		riskLevel: 'read',
		description: 'List brands.',
	},
	'brands.create': {
		method: 'POST',
		path: '/ref/brand',
		query: [],
		riskLevel: 'write',
		description: 'Add a brand.',
	},
	'brands.update': {
		method: 'PUT',
		path: '/ref/brand',
		query: [],
		riskLevel: 'write',
		description:
			'Change a brand. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'brands.delete': {
		method: 'DELETE',
		path: '/ref/brand',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a brand.',
	},
	'units.list': {
		method: 'GET',
		path: '/ref/unit',
		query: ['Page', 'Limit', 'Name'],
		riskLevel: 'read',
		description: 'List units of measure.',
	},
	'units.create': {
		method: 'POST',
		path: '/ref/unit',
		query: [],
		riskLevel: 'write',
		description: 'Add a unit of measure.',
	},
	'units.update': {
		method: 'PUT',
		path: '/ref/unit',
		query: [],
		riskLevel: 'write',
		description:
			'Change a unit of measure. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'units.delete': {
		method: 'DELETE',
		path: '/ref/unit',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a unit of measure.',
	},
	'attributeSets.list': {
		method: 'GET',
		path: '/ref/attributeset',
		query: ['Page', 'Limit', 'ID', 'Name'],
		riskLevel: 'read',
		description: 'List the sets of extra product fields.',
	},
	'attributeSets.create': {
		method: 'POST',
		path: '/ref/attributeset',
		query: [],
		riskLevel: 'write',
		description: 'Add a set of extra product fields.',
	},
	'attributeSets.update': {
		method: 'PUT',
		path: '/ref/attributeset',
		query: [],
		riskLevel: 'write',
		description:
			'Change a set of extra product fields. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'attributeSets.delete': {
		method: 'DELETE',
		path: '/ref/attributeset',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a set of extra product fields.',
	},
	'locations.list': {
		method: 'GET',
		path: '/ref/location',
		query: ['ID', 'Page', 'Limit', 'Deprecated', 'Name'],
		riskLevel: 'read',
		description: 'List locations with their bins.',
	},
	'locations.create': {
		method: 'POST',
		path: '/ref/location',
		query: [],
		riskLevel: 'write',
		description:
			'Add a location or a bin. Bins can be added and deleted, but not changed.',
	},
	'locations.update': {
		method: 'PUT',
		path: '/ref/location',
		query: [],
		riskLevel: 'write',
		description:
			'Change a location or a bin. Bins can be added and deleted, but not changed. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'locations.delete': {
		method: 'DELETE',
		path: '/ref/location',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a location or a bin.',
	},
	'carriers.list': {
		method: 'GET',
		path: '/ref/carrier',
		query: ['Page', 'Limit', 'CarrierID', 'Description'],
		riskLevel: 'read',
		description: 'List carriers.',
	},
	'carriers.create': {
		method: 'POST',
		path: '/ref/carrier',
		query: [],
		riskLevel: 'write',
		description: 'Add a carrier.',
	},
	'carriers.update': {
		method: 'PUT',
		path: '/ref/carrier',
		query: [],
		riskLevel: 'write',
		description:
			'Change a carrier. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'carriers.delete': {
		method: 'DELETE',
		path: '/ref/carrier',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a carrier.',
	},
	'paymentTerms.list': {
		method: 'GET',
		path: '/ref/paymentterm',
		query: ['Page', 'Limit', 'ID', 'Name', 'Method', 'IsActive', 'IsDefault'],
		riskLevel: 'read',
		description: 'List payment terms.',
	},
	'paymentTerms.create': {
		method: 'POST',
		path: '/ref/paymentterm',
		query: [],
		riskLevel: 'write',
		description: 'Add a payment term.',
	},
	'paymentTerms.update': {
		method: 'PUT',
		path: '/ref/paymentterm',
		query: [],
		riskLevel: 'write',
		description:
			'Change a payment term. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'paymentTerms.delete': {
		method: 'DELETE',
		path: '/ref/paymentterm',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a payment term.',
	},
	'taxes.list': {
		method: 'GET',
		path: '/ref/tax',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'IsActive',
			'IsTaxForSale',
			'IsTaxForPurchase',
			'Account',
		],
		riskLevel: 'read',
		description: 'List tax rules.',
	},
	'taxes.create': {
		method: 'POST',
		path: '/ref/tax',
		query: [],
		riskLevel: 'write',
		description: 'Add a tax rule.',
	},
	'taxes.update': {
		method: 'PUT',
		path: '/ref/tax',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a tax rule. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'accounts.list': {
		method: 'GET',
		path: '/ref/account',
		query: ['Page', 'Limit', 'Code', 'Name', 'Class', 'Type', 'Status'],
		riskLevel: 'read',
		description: 'List the chart of accounts.',
	},
	'accounts.create': {
		method: 'POST',
		path: '/ref/account',
		query: [],
		riskLevel: 'destructive',
		description: 'Add an account of the chart of accounts.',
	},
	'accounts.update': {
		method: 'PUT',
		path: '/ref/account',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an account of the chart of accounts. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'accounts.delete': {
		method: 'DELETE',
		path: '/ref/account',
		query: ['Code'],
		riskLevel: 'destructive',
		description: 'Delete an account of the chart of accounts.',
	},
	'bankAccounts.list': {
		method: 'GET',
		path: '/ref/accountBank',
		query: ['Page', 'Limit', 'ID', 'Name', 'Bank'],
		riskLevel: 'read',
		description: 'List the bank accounts.',
	},
	'fixedAssetTypes.list': {
		method: 'GET',
		path: '/ref/fixedassettype',
		query: ['Page', 'Limit', 'ID', 'Name'],
		riskLevel: 'read',
		description: 'List the types of fixed assets.',
	},
	'fixedAssetTypes.create': {
		method: 'POST',
		path: '/ref/fixedassettype',
		query: [],
		riskLevel: 'write',
		description: 'Add a type of fixed asset.',
	},
	'fixedAssetTypes.update': {
		method: 'PUT',
		path: '/ref/fixedassettype',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a type of fixed asset. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'templates.list': {
		method: 'GET',
		path: '/ref/templates',
		query: ['Page', 'Limit', 'Type', 'Name'],
		riskLevel: 'read',
		description: 'List the document templates.',
	},
	'transactions.list': {
		method: 'GET',
		path: '/transactions',
		query: ['Page', 'Limit', 'FromDate', 'ToDate', 'Account'],
		riskLevel: 'read',
		description: 'List accounting transactions by date and account.',
	},
	'shipZones.list': {
		method: 'GET',
		path: '/reference/shipZones',
		query: ['id', 'page', 'limit', 'search'],
		riskLevel: 'read',
		description: 'List shipping zones.',
	},
	'shipZones.create': {
		method: 'POST',
		path: '/reference/shipZones',
		query: [],
		riskLevel: 'write',
		description: 'Add a shipping zone.',
	},
	'shipZones.update': {
		method: 'PUT',
		path: '/reference/shipZones',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a shipping zone. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'shipZones.delete': {
		method: 'DELETE',
		path: '/reference/shipZones',
		query: ['shipZoneID'],
		riskLevel: 'destructive',
		description: 'Delete a shipping zone.',
	},
	'shipZones.isEnabled': {
		method: 'GET',
		path: '/reference/shipZonesEnabled',
		query: [],
		riskLevel: 'read',
		description: 'Read whether shipping zones are switched on.',
	},
	'shipZones.setEnabled': {
		method: 'PUT',
		path: '/reference/shipZonesEnabled',
		query: [],
		riskLevel: 'destructive',
		description: 'Switch shipping zones on or off for all sales.',
	},
	'sales.list': {
		method: 'GET',
		path: '/saleList',
		query: [
			'Page',
			'Limit',
			'Search',
			'CreatedSince',
			'UpdatedSince',
			'UpdatedUntil',
			'ShipBy',
			'QuoteStatus',
			'OrderStatus',
			'CombinedPickStatus',
			'CombinedPackStatus',
			'CombinedShippStatus',
			'CombinedShippingStatus',
			'CombinedInvoiceStatus',
			'CreditNoteStatus',
			'ExternalID',
			'Status',
			'ReadyForShipping',
			'CustomerID',
			'OrderLocationID',
		],
		riskLevel: 'read',
		description:
			'List sales with the status of quote, order, picking, shipping, invoice and payment. Search by number or customer.',
	},
	'sales.get': {
		method: 'GET',
		path: '/sale',
		query: [
			'ID',
			'CombineAdditionalCharges',
			'HideInventoryMovements',
			'IncludeTransactions',
			'CountryFormat',
		],
		riskLevel: 'read',
		description:
			'Read a whole sale: quote, order, fulfilments, invoices, credit notes and payments.',
	},
	'sales.create': {
		method: 'POST',
		path: '/sale',
		query: [],
		riskLevel: 'write',
		description:
			'Start a sale for a customer. It has no lines yet: add them with sales.saveQuoteDraft or sales.saveOrderDraft.',
	},
	'sales.update': {
		method: 'PUT',
		path: '/sale',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the customer, terms, prices, address or location of a sale. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'sales.void': {
		method: 'DELETE',
		path: '/sale?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a sale with everything in it. What it did to stock and accounts is taken back.',
	},
	'sales.undo': {
		method: 'DELETE',
		path: '/sale?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a sale with everything in it, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'sales.getQuote': {
		method: 'GET',
		path: '/sale/quote',
		query: ['SaleID', 'CombineAdditionalCharges', 'IncludeProductInfo'],
		riskLevel: 'read',
		description: 'Read the quote of a sale.',
	},
	'sales.saveQuoteDraft': {
		method: 'POST',
		path: '/sale/quote',
		query: [],
		riskLevel: 'write',
		description:
			'Write the quote of a sale as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'sales.saveQuote': {
		method: 'POST',
		path: '/sale/quote',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the quote of a sale and authorise it if you like. An authorised one counts: the order can start. Lines you send replace the lines it has.',
	},
	'sales.getOrder': {
		method: 'GET',
		path: '/sale/order',
		query: ['SaleID', 'CombineAdditionalCharges', 'IncludeProductInfo'],
		riskLevel: 'read',
		description: 'Read the order of a sale.',
	},
	'sales.saveOrderDraft': {
		method: 'POST',
		path: '/sale/order',
		query: [],
		riskLevel: 'write',
		description:
			'Write the order of a sale as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'sales.saveOrder': {
		method: 'POST',
		path: '/sale/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the order of a sale and authorise it if you like. An authorised one counts: it takes stock for the customer and can pick, pack and ship by itself. Lines you send replace the lines it has.',
	},
	'sales.getInvoices': {
		method: 'GET',
		path: '/sale/invoice',
		query: ['SaleID', 'CombineAdditionalCharges', 'IncludeProductInfo'],
		riskLevel: 'read',
		description: 'Read the invoices of a sale.',
	},
	'sales.saveInvoiceDraft': {
		method: 'POST',
		path: '/sale/invoice',
		query: [],
		riskLevel: 'write',
		description:
			'Write an invoice of a sale as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'sales.saveInvoice': {
		method: 'POST',
		path: '/sale/invoice',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write an invoice of a sale and authorise it if you like. An authorised one counts: it is booked and due. Lines you send replace the lines it has.',
	},
	'sales.getCreditNotes': {
		method: 'GET',
		path: '/sale/creditnote',
		query: [
			'SaleID',
			'CombineAdditionalCharges',
			'IncludeProductInfo',
			'IncludePaymentInfo',
		],
		riskLevel: 'read',
		description: 'Read the credit notes of a sale.',
	},
	'sales.saveCreditNoteDraft': {
		method: 'POST',
		path: '/sale/creditnote',
		query: [],
		riskLevel: 'write',
		description:
			'Write a credit note of a sale as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'sales.saveCreditNote': {
		method: 'POST',
		path: '/sale/creditnote',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a credit note of a sale and authorise it if you like. An authorised one counts: it is booked and can put goods back into stock. Lines you send replace the lines it has.',
	},
	'sales.updateInvoice': {
		method: 'PUT',
		path: '/sale/invoice',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a draft invoice of a sale, or authorise it. Lines you send replace the lines it has.',
	},
	'saleInvoices.void': {
		method: 'DELETE',
		path: '/sale/invoice?Void=true',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Void an invoice of an advanced sale. What it did to stock and accounts is taken back.',
	},
	'saleInvoices.undo': {
		method: 'DELETE',
		path: '/sale/invoice?Void=false',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Undo an invoice of an advanced sale, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'saleCreditNotes.void': {
		method: 'DELETE',
		path: '/sale/creditnote?Void=true',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Void a credit note of a sale. What it did to stock and accounts is taken back.',
	},
	'saleCreditNotes.undo': {
		method: 'DELETE',
		path: '/sale/creditnote?Void=false',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Undo a credit note of a sale, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'saleCreditNotes.list': {
		method: 'GET',
		path: '/saleCreditNoteList',
		query: [
			'Page',
			'Limit',
			'Search',
			'CreatedSince',
			'UpdatedSince',
			'UpdatedUntil',
			'CreditNoteStatus',
			'Status',
		],
		riskLevel: 'read',
		description: 'List the credit notes of all sales.',
	},
	'fulfilments.list': {
		method: 'GET',
		path: '/sale/fulfilment',
		query: ['SaleID', 'IncludeProductInfo'],
		riskLevel: 'read',
		description:
			'Read the fulfilments of a sale with picking, packing and shipping.',
	},
	'fulfilments.create': {
		method: 'POST',
		path: '/sale/fulfilment',
		query: [],
		riskLevel: 'destructive',
		description: 'Start a fulfilment for an authorised order.',
	},
	'fulfilments.void': {
		method: 'DELETE',
		path: '/sale/fulfilment?Void=true',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Void a fulfilment of an advanced sale. What it did to stock and accounts is taken back.',
	},
	'fulfilments.undo': {
		method: 'DELETE',
		path: '/sale/fulfilment?Void=false',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Undo a fulfilment of an advanced sale, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'fulfilments.getPick': {
		method: 'GET',
		path: '/sale/fulfilment/pick',
		query: ['TaskID', 'IncludeProductInfo', 'recommendError'],
		riskLevel: 'read',
		description: 'Read the picking of a fulfilment.',
	},
	'fulfilments.savePickDraft': {
		method: 'POST',
		path: '/sale/fulfilment/pick',
		query: [],
		riskLevel: 'write',
		description:
			'Write the pick list of a fulfilment as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'fulfilments.savePick': {
		method: 'POST',
		path: '/sale/fulfilment/pick',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the pick list of a fulfilment and authorise it if you like. Authorised picking takes the goods out of stock. Lines you send replace the lines it has.',
	},
	'fulfilments.updatePick': {
		method: 'PUT',
		path: '/sale/fulfilment/pick',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the pick list of a fulfilment, or authorise it. Authorised picking takes the goods out of stock.',
	},
	'fulfilments.getPack': {
		method: 'GET',
		path: '/sale/fulfilment/pack',
		query: ['TaskID', 'IncludeProductInfo'],
		riskLevel: 'read',
		description: 'Read the packing of a fulfilment.',
	},
	'fulfilments.savePackDraft': {
		method: 'POST',
		path: '/sale/fulfilment/pack',
		query: [],
		riskLevel: 'write',
		description:
			'Write the packing list of a fulfilment as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'fulfilments.savePack': {
		method: 'POST',
		path: '/sale/fulfilment/pack',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the packing list of a fulfilment and authorise it if you like. Authorised packing is ready to ship. Lines you send replace the lines it has.',
	},
	'fulfilments.updatePack': {
		method: 'PUT',
		path: '/sale/fulfilment/pack',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the packing list of a fulfilment, or authorise it. Authorised packing is ready to ship.',
	},
	'fulfilments.getShipment': {
		method: 'GET',
		path: '/sale/fulfilment/ship',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the shipment of a fulfilment.',
	},
	'fulfilments.saveShipmentDraft': {
		method: 'POST',
		path: '/sale/fulfilment/ship',
		query: [],
		riskLevel: 'write',
		description:
			'Write the shipment of a fulfilment as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'fulfilments.saveShipment': {
		method: 'POST',
		path: '/sale/fulfilment/ship',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the shipment of a fulfilment and authorise it if you like. An authorised shipment counts as sent. Lines you send replace the lines it has.',
	},
	'fulfilments.updateShipment': {
		method: 'PUT',
		path: '/sale/fulfilment/ship',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the shipment of a fulfilment, or authorise it. An authorised shipment counts as sent.',
	},
	'salePayments.list': {
		method: 'GET',
		path: '/sale/payment',
		query: ['SaleID', 'OrderNumber', 'InvoiceNumber', 'CreditNoteNumber'],
		riskLevel: 'read',
		description: 'Read the payments, refunds and prepayments of a sale.',
	},
	'salePayments.create': {
		method: 'POST',
		path: '/sale/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a payment, refund or prepayment of a sale. No money moves.',
	},
	'salePayments.update': {
		method: 'PUT',
		path: '/sale/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded payment of a sale. A prepayment cannot be changed.',
	},
	'salePayments.delete': {
		method: 'DELETE',
		path: '/sale/payment',
		query: ['ID', 'DeleteAllocation'],
		riskLevel: 'destructive',
		description:
			'Delete a recorded payment of a sale, with what it was used for unless DeleteAllocation is false.',
	},
	'saleJournals.get': {
		method: 'GET',
		path: '/sale/manualJournal',
		query: ['SaleID'],
		riskLevel: 'read',
		description: 'Read the manual journals of a sale.',
	},
	'saleJournals.saveDraft': {
		method: 'POST',
		path: '/sale/manualJournal',
		query: [],
		riskLevel: 'write',
		description:
			'Write the manual journals of a sale as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'saleJournals.save': {
		method: 'POST',
		path: '/sale/manualJournal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the manual journals of a sale and authorise them if you like. Authorised ones are booked. Lines you send replace the lines it has.',
	},
	'sales.listAttachments': {
		method: 'GET',
		path: '/sale/attachment',
		query: ['SaleID'],
		riskLevel: 'read',
		description: 'List the files of a sale.',
	},
	'sales.deleteAttachment': {
		method: 'DELETE',
		path: '/sale/attachment',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a file of a sale.',
	},
	'purchases.list': {
		method: 'GET',
		path: '/purchaseList',
		query: [
			'Page',
			'Limit',
			'Search',
			'RequiredBy',
			'UpdatedSince',
			'UpdatedUntil',
			'OrderStatus',
			'StockReceivedStatus',
			'RestockReceivedStatus',
			'InvoiceStatus',
			'CreditNoteStatus',
			'UnstockStatus',
			'Status',
			'DropShipTaskID',
		],
		riskLevel: 'read',
		description:
			'List purchases with the status of order, receipt, invoice and payment. Search by number or supplier.',
	},
	'purchaseCreditNotes.list': {
		method: 'GET',
		path: '/purchaseCreditNoteList',
		query: [
			'Page',
			'Limit',
			'Search',
			'UpdatedSince',
			'UpdatedUntil',
			'CreditNoteStatus',
			'Status',
		],
		riskLevel: 'read',
		description: 'List the credit notes of all purchases.',
	},
	'purchases.get': {
		method: 'GET',
		path: '/purchase',
		query: ['ID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description:
			'Read a purchase, with order, receipts, invoices and payments.',
	},
	'purchases.create': {
		method: 'POST',
		path: '/purchase',
		query: [],
		riskLevel: 'write',
		description: 'Start a purchase from a supplier. It has no lines yet.',
	},
	'purchases.update': {
		method: 'PUT',
		path: '/purchase',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the supplier, terms, address or location of a purchase. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'purchases.void': {
		method: 'DELETE',
		path: '/purchase?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a purchase with everything in it. What it did to stock and accounts is taken back.',
	},
	'purchases.undo': {
		method: 'DELETE',
		path: '/purchase?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a purchase with everything in it, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'purchases.getOrder': {
		method: 'GET',
		path: '/purchase/order',
		query: ['TaskID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description: 'Read the order of a purchase.',
	},
	'purchases.saveOrderDraft': {
		method: 'POST',
		path: '/purchase/order',
		query: [],
		riskLevel: 'write',
		description:
			'Write the order of a purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'purchases.saveOrder': {
		method: 'POST',
		path: '/purchase/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the order of a purchase and authorise it if you like. It then counts as on order. Lines you send replace the lines it has.',
	},
	'purchases.getReceipts': {
		method: 'GET',
		path: '/purchase/stock',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the goods received for a purchase.',
	},
	'purchases.saveReceiptDraft': {
		method: 'POST',
		path: '/purchase/stock',
		query: [],
		riskLevel: 'write',
		description:
			'Write the goods received for a purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'purchases.saveReceipt': {
		method: 'POST',
		path: '/purchase/stock',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the goods received for a purchase and authorise it if you like. Authorised goods are added to stock. Lines you send replace the lines it has.',
	},
	'purchases.getInvoices': {
		method: 'GET',
		path: '/purchase/invoice',
		query: ['TaskID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description: 'Read the invoices of a purchase.',
	},
	'purchases.saveInvoiceDraft': {
		method: 'POST',
		path: '/purchase/invoice',
		query: [],
		riskLevel: 'write',
		description:
			'Write the invoice of a purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'purchases.saveInvoice': {
		method: 'POST',
		path: '/purchase/invoice',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the invoice of a purchase and authorise it if you like. An authorised invoice is booked and due. Lines you send replace the lines it has.',
	},
	'purchases.getCreditNotes': {
		method: 'GET',
		path: '/purchase/creditnote',
		query: ['TaskID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description: 'Read the credit notes of a purchase.',
	},
	'purchases.saveCreditNoteDraft': {
		method: 'POST',
		path: '/purchase/creditnote',
		query: [],
		riskLevel: 'write',
		description:
			'Write the credit note of a purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'purchases.saveCreditNote': {
		method: 'POST',
		path: '/purchase/creditnote',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the credit note of a purchase and authorise it if you like. An authorised credit note is booked and can take goods out of stock. Lines you send replace the lines it has.',
	},
	'purchasePayments.list': {
		method: 'GET',
		path: '/purchase/payment',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the payments, refunds and prepayments of a purchase.',
	},
	'purchasePayments.create': {
		method: 'POST',
		path: '/purchase/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a payment, refund or prepayment of a purchase. No money moves.',
	},
	'purchasePayments.update': {
		method: 'PUT',
		path: '/purchase/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded payment of a purchase. A prepayment cannot be changed.',
	},
	'purchasePayments.delete': {
		method: 'DELETE',
		path: '/purchase/payment',
		query: ['ID', 'DeleteAllocation'],
		riskLevel: 'destructive',
		description:
			'Delete a recorded payment of a purchase, with what it was used for unless DeleteAllocation is false.',
	},
	'purchaseJournals.get': {
		method: 'GET',
		path: '/purchase/manualJournal',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the manual journals of a purchase.',
	},
	'purchaseJournals.saveDraft': {
		method: 'POST',
		path: '/purchase/manualJournal',
		query: [],
		riskLevel: 'write',
		description:
			'Write the manual journals of a purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'purchaseJournals.save': {
		method: 'POST',
		path: '/purchase/manualJournal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the manual journals of a purchase and authorise them if you like. Authorised ones are booked. Lines you send replace the lines it has.',
	},
	'purchases.listAttachments': {
		method: 'GET',
		path: '/purchase/attachment',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'List the files of a purchase.',
	},
	'purchases.deleteAttachment': {
		method: 'DELETE',
		path: '/purchase/attachment',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a file of a purchase.',
	},
	'advancedPurchases.get': {
		method: 'GET',
		path: '/advanced-purchase',
		query: ['ID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description:
			'Read an advanced purchase, which can have several receipts and invoices.',
	},
	'advancedPurchases.create': {
		method: 'POST',
		path: '/advanced-purchase',
		query: [],
		riskLevel: 'write',
		description:
			'Start an advanced purchase from a supplier. It has no lines yet.',
	},
	'advancedPurchases.update': {
		method: 'PUT',
		path: '/advanced-purchase',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the supplier, terms, address or location of an advanced purchase. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'advancedPurchases.void': {
		method: 'DELETE',
		path: '/advanced-purchase?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void an advanced purchase with everything in it. What it did to stock and accounts is taken back.',
	},
	'advancedPurchases.undo': {
		method: 'DELETE',
		path: '/advanced-purchase?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo an advanced purchase with everything in it, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'advancedPurchases.getReceipts': {
		method: 'GET',
		path: '/advanced-purchase/stock',
		query: ['PurchaseID'],
		riskLevel: 'read',
		description: 'Read the goods received for an advanced purchase.',
	},
	'advancedPurchases.saveReceiptDraft': {
		method: 'POST',
		path: '/advanced-purchase/stock',
		query: [],
		riskLevel: 'write',
		description:
			'Write the goods received for an advanced purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'advancedPurchases.saveReceipt': {
		method: 'POST',
		path: '/advanced-purchase/stock',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the goods received for an advanced purchase and authorise it if you like. Authorised goods are added to stock. Lines you send replace the lines it has.',
	},
	'advancedPurchases.getInvoices': {
		method: 'GET',
		path: '/advanced-purchase/invoice',
		query: ['PurchaseID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description: 'Read the invoices of an advanced purchase.',
	},
	'advancedPurchases.saveInvoiceDraft': {
		method: 'POST',
		path: '/advanced-purchase/invoice',
		query: [],
		riskLevel: 'write',
		description:
			'Write the invoice of an advanced purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'advancedPurchases.saveInvoice': {
		method: 'POST',
		path: '/advanced-purchase/invoice',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the invoice of an advanced purchase and authorise it if you like. An authorised invoice is booked and due. Lines you send replace the lines it has.',
	},
	'advancedPurchases.getCreditNotes': {
		method: 'GET',
		path: '/advanced-purchase/creditnote',
		query: ['PurchaseID', 'CombineAdditionalCharges'],
		riskLevel: 'read',
		description: 'Read the credit notes of an advanced purchase.',
	},
	'advancedPurchases.saveCreditNoteDraft': {
		method: 'POST',
		path: '/advanced-purchase/creditnote',
		query: [],
		riskLevel: 'write',
		description:
			'Write the credit note of an advanced purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'advancedPurchases.saveCreditNote': {
		method: 'POST',
		path: '/advanced-purchase/creditnote',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the credit note of an advanced purchase and authorise it if you like. An authorised credit note is booked and can take goods out of stock. Lines you send replace the lines it has.',
	},
	'advancedPurchases.updateReceipt': {
		method: 'PUT',
		path: '/advanced-purchase/stock',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the goods received for an advanced purchase, or authorise them. Authorised goods are added to stock.',
	},
	'purchaseReceipts.void': {
		method: 'DELETE',
		path: '/advanced-purchase/stock?Void=true',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Void a receipt of an advanced purchase. What it did to stock and accounts is taken back.',
	},
	'purchaseReceipts.undo': {
		method: 'DELETE',
		path: '/advanced-purchase/stock?Void=false',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Undo a receipt of an advanced purchase, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'purchaseInvoices.void': {
		method: 'DELETE',
		path: '/advanced-purchase/invoice?Void=true',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Void an invoice of an advanced purchase. What it did to stock and accounts is taken back.',
	},
	'purchaseInvoices.undo': {
		method: 'DELETE',
		path: '/advanced-purchase/invoice?Void=false',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description:
			'Undo an invoice of an advanced purchase, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'purchaseCreditNotes.delete': {
		method: 'DELETE',
		path: '/advanced-purchase/creditnote',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description: 'Delete a credit note of an advanced purchase.',
	},
	'advancedPurchases.getPutAway': {
		method: 'GET',
		path: '/advanced-purchase/put-away',
		query: ['PurchaseID'],
		riskLevel: 'read',
		description: 'Read where received goods were put.',
	},
	'advancedPurchases.savePutAwayDraft': {
		method: 'POST',
		path: '/advanced-purchase/put-away',
		query: [],
		riskLevel: 'write',
		description:
			'Write where received goods go as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'advancedPurchases.savePutAway': {
		method: 'POST',
		path: '/advanced-purchase/put-away',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write where received goods go and authorise it if you like, which moves the stock. Lines you send replace the lines it has.',
	},
	'advancedPurchasePayments.list': {
		method: 'GET',
		path: '/advanced-purchase/payment',
		query: ['PurchaseID', 'OrderNumber', 'InvoiceNumber', 'CreditNoteNumber'],
		riskLevel: 'read',
		description:
			'Read the payments, refunds and prepayments of an advanced purchase.',
	},
	'advancedPurchasePayments.create': {
		method: 'POST',
		path: '/advanced-purchase/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a payment, refund or prepayment of an advanced purchase. No money moves.',
	},
	'advancedPurchasePayments.update': {
		method: 'PUT',
		path: '/advanced-purchase/payment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recorded payment of an advanced purchase. A prepayment cannot be changed.',
	},
	'advancedPurchasePayments.delete': {
		method: 'DELETE',
		path: '/advanced-purchase/payment',
		query: ['ID', 'DeleteAllocation'],
		riskLevel: 'destructive',
		description:
			'Delete a recorded payment of an advanced purchase, with what it was used for unless DeleteAllocation is false.',
	},
	'advancedPurchaseJournals.get': {
		method: 'GET',
		path: '/advanced-purchase/manualJournal',
		query: ['PurchaseID'],
		riskLevel: 'read',
		description: 'Read the manual journals of an advanced purchase.',
	},
	'advancedPurchaseJournals.saveDraft': {
		method: 'POST',
		path: '/advanced-purchase/manualJournal',
		query: [],
		riskLevel: 'write',
		description:
			'Write the manual journals of an advanced purchase as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'advancedPurchaseJournals.save': {
		method: 'POST',
		path: '/advanced-purchase/manualJournal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the manual journals of an advanced purchase and authorise them if you like. Authorised ones are booked. Lines you send replace the lines it has.',
	},
	'advancedPurchaseJournals.delete': {
		method: 'DELETE',
		path: '/advanced-purchase/manualJournal',
		query: ['TaskID'],
		riskLevel: 'destructive',
		description: 'Delete the manual journals of an advanced purchase.',
	},
	'stockAdjustments.list': {
		method: 'GET',
		path: '/stockadjustmentList',
		query: ['Page', 'Limit', 'Status'],
		riskLevel: 'read',
		description: 'List stock adjustments.',
	},
	'stockAdjustments.get': {
		method: 'GET',
		path: '/stockadjustment',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read a stock adjustment with its lines.',
	},
	'stockAdjustments.createDraft': {
		method: 'POST',
		path: '/stockadjustment',
		query: [],
		riskLevel: 'write',
		description:
			'Write a stock adjustment as a draft. Stock changes only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'stockAdjustments.create': {
		method: 'POST',
		path: '/stockadjustment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a stock adjustment. If its status is completed, stock changes at once.',
	},
	'stockAdjustments.update': {
		method: 'PUT',
		path: '/stockadjustment',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a stock adjustment, or complete it: stock changes then. Lines you send replace the lines it has.',
	},
	'stockAdjustments.void': {
		method: 'DELETE',
		path: '/stockadjustment?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a stock adjustment. What it did to stock and accounts is taken back.',
	},
	'stockAdjustments.undo': {
		method: 'DELETE',
		path: '/stockadjustment?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a stock adjustment, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'stockTakes.list': {
		method: 'GET',
		path: '/stockTakeList',
		query: ['Page', 'Limit', 'Status', 'Search', 'LocationID'],
		riskLevel: 'read',
		description: 'List stock takes.',
	},
	'stockTakes.get': {
		method: 'GET',
		path: '/stocktake',
		query: ['TaskID', 'includeAUOM'],
		riskLevel: 'read',
		description: 'Read a stock take with its lines.',
	},
	'stockTakes.createDraft': {
		method: 'POST',
		path: '/stocktake',
		query: [],
		riskLevel: 'write',
		description:
			'Write a stock take as a draft. Stock is set to what was counted only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'stockTakes.create': {
		method: 'POST',
		path: '/stocktake',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a stock take. If its status is completed, stock is set to what was counted at once.',
	},
	'stockTakes.update': {
		method: 'PUT',
		path: '/stocktake',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a stock take, or complete it: stock is set to what was counted then. Lines you send replace the lines it has.',
	},
	'stockTakes.void': {
		method: 'DELETE',
		path: '/stocktake?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a stock take. What it did to stock and accounts is taken back.',
	},
	'stockTakes.undo': {
		method: 'DELETE',
		path: '/stocktake?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a stock take, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'stockTransfers.list': {
		method: 'GET',
		path: '/stockTransferList',
		query: ['Page', 'Limit', 'Status', 'Search'],
		riskLevel: 'read',
		description: 'List stock transfers.',
	},
	'stockTransfers.get': {
		method: 'GET',
		path: '/stockTransfer',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read a stock transfer between locations with its lines.',
	},
	'stockTransfers.createDraft': {
		method: 'POST',
		path: '/stockTransfer',
		query: [],
		riskLevel: 'write',
		description:
			'Write a stock transfer between locations as a draft. The goods move only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'stockTransfers.create': {
		method: 'POST',
		path: '/stockTransfer',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a stock transfer between locations. If its status is completed, the goods move at once.',
	},
	'stockTransfers.update': {
		method: 'PUT',
		path: '/stockTransfer',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a stock transfer between locations, or complete it: the goods move then. Lines you send replace the lines it has.',
	},
	'stockTransfers.void': {
		method: 'DELETE',
		path: '/stockTransfer?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a stock transfer between locations. What it did to stock and accounts is taken back.',
	},
	'stockTransfers.undo': {
		method: 'DELETE',
		path: '/stockTransfer?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a stock transfer between locations, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'stockTransfers.getOrder': {
		method: 'GET',
		path: '/stockTransfer/order',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the order of a stock transfer.',
	},
	'stockTransfers.saveOrderDraft': {
		method: 'POST',
		path: '/stockTransfer/order',
		query: [],
		riskLevel: 'write',
		description:
			'Write the order of a stock transfer as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'stockTransfers.saveOrder': {
		method: 'POST',
		path: '/stockTransfer/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the order of a stock transfer and authorise it if you like. Lines you send replace the lines it has.',
	},
	'writeOffs.list': {
		method: 'GET',
		path: '/inventoryWriteOffList',
		query: ['Page', 'Limit', 'Status', 'Search'],
		riskLevel: 'read',
		description: 'List inventory write-offs.',
	},
	'writeOffs.get': {
		method: 'GET',
		path: '/inventoryWriteOff',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read an inventory write-off with its lines.',
	},
	'writeOffs.createDraft': {
		method: 'POST',
		path: '/inventoryWriteOff',
		query: [],
		riskLevel: 'write',
		description:
			'Write an inventory write-off as a draft. The goods leave stock only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'writeOffs.create': {
		method: 'POST',
		path: '/inventoryWriteOff',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write an inventory write-off. If its status is completed, the goods leave stock at once.',
	},
	'writeOffs.update': {
		method: 'PUT',
		path: '/inventoryWriteOff',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an inventory write-off, or complete it: the goods leave stock then. Lines you send replace the lines it has.',
	},
	'writeOffs.void': {
		method: 'DELETE',
		path: '/inventoryWriteOff?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void an inventory write-off. What it did to stock and accounts is taken back.',
	},
	'writeOffs.undo': {
		method: 'DELETE',
		path: '/inventoryWriteOff?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo an inventory write-off, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'assemblies.list': {
		method: 'GET',
		path: '/finishedGoodsList',
		query: ['Page', 'Limit', 'Status', 'Search', 'SaleID'],
		riskLevel: 'read',
		description: 'List assemblies of finished goods.',
	},
	'assemblies.get': {
		method: 'GET',
		path: '/finishedGoods',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read an assembly of finished goods with its lines.',
	},
	'assemblies.createDraft': {
		method: 'POST',
		path: '/finishedGoods',
		query: [],
		riskLevel: 'write',
		description:
			'Write an assembly of finished goods as a draft. Materials leave stock and the finished goods come in only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'assemblies.create': {
		method: 'POST',
		path: '/finishedGoods',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write an assembly of finished goods. If its status is completed, materials leave stock and the finished goods come in at once.',
	},
	'assemblies.update': {
		method: 'PUT',
		path: '/finishedGoods',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an assembly of finished goods, or complete it: materials leave stock and the finished goods come in then. Lines you send replace the lines it has.',
	},
	'assemblies.void': {
		method: 'DELETE',
		path: '/finishedGoods?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void an assembly of finished goods. What it did to stock and accounts is taken back.',
	},
	'assemblies.undo': {
		method: 'DELETE',
		path: '/finishedGoods?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo an assembly of finished goods, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'assemblies.getOrder': {
		method: 'GET',
		path: '/finishedGoods/order',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the material list of an assembly.',
	},
	'assemblies.saveOrderDraft': {
		method: 'POST',
		path: '/finishedGoods/order',
		query: [],
		riskLevel: 'write',
		description:
			'Write the material list of an assembly as a draft. Lines you send replace the lines it has.',
		fixed: { Status: 'DRAFT' },
	},
	'assemblies.saveOrder': {
		method: 'POST',
		path: '/finishedGoods/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the material list of an assembly and authorise it if you like. Lines you send replace the lines it has.',
	},
	'assemblies.getPick': {
		method: 'GET',
		path: '/finishedGoods/pick',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read what was picked for an assembly.',
	},
	'assemblies.savePick': {
		method: 'POST',
		path: '/finishedGoods/pick',
		query: [],
		riskLevel: 'destructive',
		description:
			'Pick the materials of an assembly or complete it, which changes stock. Lines you send replace the lines it has.',
	},
	'disassemblies.list': {
		method: 'GET',
		path: '/disassemblyList',
		query: ['Page', 'Limit', 'Status', 'Search'],
		riskLevel: 'read',
		description: 'List disassemblies.',
	},
	'disassemblies.get': {
		method: 'GET',
		path: '/disassembly',
		query: ['TaskID'],
		riskLevel: 'read',
		description:
			'Read a disassembly of a product into its parts with its lines.',
	},
	'disassemblies.createDraft': {
		method: 'POST',
		path: '/disassembly',
		query: [],
		riskLevel: 'write',
		description:
			'Write a disassembly of a product into its parts as a draft. The product leaves stock and its parts come in only when it is completed.',
		fixed: { Status: 'DRAFT' },
	},
	'disassemblies.create': {
		method: 'POST',
		path: '/disassembly',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a disassembly of a product into its parts. If its status is completed, the product leaves stock and its parts come in at once.',
	},
	'disassemblies.void': {
		method: 'DELETE',
		path: '/disassembly?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a disassembly of a product into its parts. What it did to stock and accounts is taken back.',
	},
	'disassemblies.undo': {
		method: 'DELETE',
		path: '/disassembly?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a disassembly of a product into its parts, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'disassemblies.getOrder': {
		method: 'GET',
		path: '/disassembly/order',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read the parts of a disassembly.',
	},
	'disassemblies.saveOrder': {
		method: 'POST',
		path: '/disassembly/order',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write the parts of a disassembly, start it or complete it, which changes stock. Lines you send replace the lines it has.',
	},
	'journals.list': {
		method: 'GET',
		path: '/journal',
		query: ['Page', 'Limit', 'TaskID', 'Status', 'Search'],
		riskLevel: 'read',
		description: 'List journals, or read one by TaskID.',
	},
	'journals.createDraft': {
		method: 'POST',
		path: '/journal',
		query: [],
		riskLevel: 'write',
		description: 'Write a journal as a draft.',
		fixed: { Status: 'DRAFT' },
	},
	'journals.create': {
		method: 'POST',
		path: '/journal',
		query: [],
		riskLevel: 'destructive',
		description: 'Write a journal. A completed one is booked.',
	},
	'journals.update': {
		method: 'PUT',
		path: '/journal',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a journal, or complete it so it is booked. Lines you send replace the lines it has.',
	},
	'journals.void': {
		method: 'DELETE',
		path: '/journal?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a journal. What it did to stock and accounts is taken back.',
	},
	'journals.undo': {
		method: 'DELETE',
		path: '/journal?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a journal, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'moneyTasks.list': {
		method: 'GET',
		path: '/moneyTaskList',
		query: ['Page', 'Limit', 'Status', 'Search', 'TaskType'],
		riskLevel: 'read',
		description: 'List money spent, money received and bank transfers.',
	},
	'moneyTasks.get': {
		method: 'GET',
		path: '/moneyOperation',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read a record of money spent or received.',
	},
	'moneyTasks.createDraft': {
		method: 'POST',
		path: '/moneyOperation',
		query: [],
		riskLevel: 'write',
		description: 'Record money spent or received as a draft.',
		fixed: { Status: 'DRAFT' },
	},
	'moneyTasks.create': {
		method: 'POST',
		path: '/moneyOperation',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record money spent or received. A completed record is booked. No money moves.',
	},
	'moneyTasks.update': {
		method: 'PUT',
		path: '/moneyOperation',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a record of money spent or received, or complete it so it is booked. Lines you send replace the lines it has.',
	},
	'moneyTasks.void': {
		method: 'DELETE',
		path: '/moneyOperation?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a record of money spent or received. What it did to stock and accounts is taken back.',
	},
	'moneyTasks.undo': {
		method: 'DELETE',
		path: '/moneyOperation?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a record of money spent or received, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'bankTransfers.get': {
		method: 'GET',
		path: '/bankTransfer',
		query: ['TaskID'],
		riskLevel: 'read',
		description: 'Read a record of a transfer between your bank accounts.',
	},
	'bankTransfers.createDraft': {
		method: 'POST',
		path: '/bankTransfer',
		query: [],
		riskLevel: 'write',
		description: 'Record a transfer between your bank accounts as a draft.',
		fixed: { Status: 'DRAFT' },
	},
	'bankTransfers.create': {
		method: 'POST',
		path: '/bankTransfer',
		query: [],
		riskLevel: 'destructive',
		description:
			'Record a transfer between your bank accounts. A completed record is booked. No money moves.',
	},
	'bankTransfers.update': {
		method: 'PUT',
		path: '/bankTransfer',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a record of a transfer between your bank accounts, or complete it so it is booked. Lines you send replace the lines it has.',
	},
	'bankTransfers.void': {
		method: 'DELETE',
		path: '/bankTransfer?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a record of a transfer between your bank accounts. What it did to stock and accounts is taken back.',
	},
	'bankTransfers.undo': {
		method: 'DELETE',
		path: '/bankTransfer?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a record of a transfer between your bank accounts, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'factoryCalendars.get': {
		method: 'GET',
		path: '/production/factoryCalendar',
		query: ['Year'],
		riskLevel: 'read',
		description: 'Read the working days of a year.',
	},
	'factoryCalendars.create': {
		method: 'POST',
		path: '/production/factoryCalendar',
		query: [],
		riskLevel: 'write',
		description: 'Set up the working days of a year.',
	},
	'factoryCalendars.update': {
		method: 'PUT',
		path: '/production/factoryCalendar',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the working days of a year. The days you send replace the old ones, and production is planned around them.',
	},
	'productionBoms.get': {
		method: 'GET',
		path: '/production/productionBom',
		query: ['ProductID', 'ProductFamilyID', 'ReturnAttachmentsContent'],
		riskLevel: 'read',
		description: 'Read how a product is made: operations, materials and times.',
	},
	'productionBoms.create': {
		method: 'POST',
		path: '/production/productionBom',
		query: [],
		riskLevel: 'write',
		description: 'Write down how a product is made.',
	},
	'productionBoms.update': {
		method: 'PUT',
		path: '/production/productionBom',
		query: [],
		riskLevel: 'destructive',
		description: 'Change how a product is made. Send it whole.',
	},
	'productionBoms.delete': {
		method: 'DELETE',
		path: '/production/productionBom',
		query: ['BomID', 'ProductID', 'ProductFamilyID'],
		riskLevel: 'destructive',
		description: 'Delete how a product is made.',
		empty: true,
	},
	'productionOrders.list': {
		method: 'GET',
		path: '/production/orderList',
		query: [
			'LocationID',
			'Page',
			'Limit',
			'Search',
			'Status',
			'DateFrom',
			'DateTo',
			'RequiredByDateFrom',
			'RequiredByDateTo',
			'CompletionDateFrom',
			'CompletionDateTo',
			'SourceTaskID',
		],
		riskLevel: 'read',
		description: 'List production orders by status, location or date.',
	},
	'productionOrders.get': {
		method: 'GET',
		path: '/production/order',
		query: ['ProductionOrderID', 'ReturnAttachmentsContent'],
		riskLevel: 'read',
		description: 'Read a production order with its operations and materials.',
	},
	'productionOrders.create': {
		method: 'POST',
		path: '/production/order',
		query: ['recalculateDates'],
		riskLevel: 'write',
		description:
			'Write a production order. Nothing is made until it is authorised and released.',
	},
	'productionOrders.update': {
		method: 'PUT',
		path: '/production/order',
		query: ['allowRecalculateDates', 'allowRecalculateCyclesAndQuantities'],
		riskLevel: 'write',
		description:
			'Change a production order that is still a draft or planned. Few fields can change.',
	},
	'productionOrders.authorise': {
		method: 'POST',
		path: '/production/order/authorise',
		query: [],
		riskLevel: 'destructive',
		description: 'Authorise a production order and plan its capacity.',
	},
	'productionOrders.release': {
		method: 'POST',
		path: '/production/order/release',
		query: [],
		riskLevel: 'destructive',
		description: 'Release a production order to the floor.',
	},
	'productionOrders.undo': {
		method: 'POST',
		path: '/production/order/undo',
		query: [],
		riskLevel: 'destructive',
		description: 'Take a production order one step back.',
	},
	'productionOrders.void': {
		method: 'POST',
		path: '/production/order/void',
		query: [],
		riskLevel: 'destructive',
		description: 'Void a production order.',
	},
	'productionOrders.getReferenceData': {
		method: 'GET',
		path: '/production/order/referenceData',
		query: [],
		riskLevel: 'read',
		description: 'Read the lists that production orders refer to.',
	},
	'productionOrders.listAttachments': {
		method: 'GET',
		path: '/production/order/attachment',
		query: ['ProductionOrderID', 'ReturnAttachmentsContent'],
		riskLevel: 'read',
		description: 'List the files of a production order.',
	},
	'productionOrders.markAttachment': {
		method: 'PUT',
		path: '/production/order/attachment',
		query: [],
		riskLevel: 'write',
		description: 'Mark a file of a production order as processed or not.',
	},
	'productionOrders.deleteAttachment': {
		method: 'DELETE',
		path: '/production/order/attachment',
		query: ['ProductionOrderAttachmentID'],
		riskLevel: 'destructive',
		description: 'Delete a file of a production order.',
	},
	'productionRuns.list': {
		method: 'GET',
		path: '/production/order/run',
		query: ['ProductionOrderID', 'IncludeAttachmentContent'],
		riskLevel: 'read',
		description: 'Read the runs of a production order.',
	},
	'productionRuns.create': {
		method: 'POST',
		path: '/production/order/run',
		query: [],
		riskLevel: 'destructive',
		description: 'Start new runs of a production order.',
	},
	'productionRuns.update': {
		method: 'PUT',
		path: '/production/order/run',
		query: ['ProductionOrderID', 'IncreaseOrderQuantity'],
		riskLevel: 'destructive',
		description: 'Change the quantity of a run.',
	},
	'productionRuns.complete': {
		method: 'PUT',
		path: '/production/order/run/complete',
		query: [],
		riskLevel: 'destructive',
		description: 'Complete a run, which adds the products to stock.',
	},
	'productionRuns.undo': {
		method: 'POST',
		path: '/production/order/run/undo',
		query: [],
		riskLevel: 'destructive',
		description: 'Undo a run. What it did to stock is taken back.',
	},
	'productionRuns.void': {
		method: 'POST',
		path: '/production/order/run/void',
		query: [],
		riskLevel: 'destructive',
		description: 'Void a run. What it did to stock is taken back.',
	},
	'productionRuns.saveJournals': {
		method: 'PUT',
		path: '/production/order/run/manualJournal',
		query: ['ProductionOrderID'],
		riskLevel: 'destructive',
		description: 'Write the manual journals of a run, which adds costs to it.',
	},
	'productionRuns.startOperation': {
		method: 'PUT',
		path: '/production/order/run/operation/start',
		query: [],
		riskLevel: 'destructive',
		description: 'Start an operation of a run. It uses up its materials.',
	},
	'productionRuns.suspendOperation': {
		method: 'PUT',
		path: '/production/order/run/operation/suspend',
		query: [],
		riskLevel: 'destructive',
		description: 'Pause an operation of a run.',
	},
	'productionRuns.resumeOperation': {
		method: 'PUT',
		path: '/production/order/run/operation/resume',
		query: [],
		riskLevel: 'destructive',
		description: 'Go on with a paused operation of a run.',
	},
	'productionRuns.completeOperation': {
		method: 'PUT',
		path: '/production/order/run/operation/complete',
		query: [],
		riskLevel: 'destructive',
		description: 'Complete an operation of a run.',
	},
	'productionResources.list': {
		method: 'GET',
		path: '/production/resourceList',
		query: ['Page', 'Limit', 'Name', 'OnlyActive'],
		riskLevel: 'read',
		description: 'List machines and people that production uses.',
	},
	'productionResources.get': {
		method: 'GET',
		path: '/production/resource',
		query: ['ResourceID', 'IncludeAttachments'],
		riskLevel: 'read',
		description: 'Read one production resource with capacity and costs.',
	},
	'productionResources.create': {
		method: 'POST',
		path: '/production/resource',
		query: [],
		riskLevel: 'write',
		description: 'Add a production resource.',
	},
	'productionResources.update': {
		method: 'PUT',
		path: '/production/resource',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a production resource. Its capacities, costs and remarks can only be added or deleted.',
	},
	'productionResources.delete': {
		method: 'DELETE',
		path: '/production/resource',
		query: ['ResourceID'],
		riskLevel: 'destructive',
		description: 'Delete a production resource.',
	},
	'workCenters.list': {
		method: 'GET',
		path: '/production/workcenter',
		query: ['Page', 'Limit', 'Name'],
		riskLevel: 'read',
		description: 'List work centers.',
	},
	'workCenters.create': {
		method: 'POST',
		path: '/production/workcenter',
		query: [],
		riskLevel: 'write',
		description: 'Add a work center.',
	},
	'workCenters.update': {
		method: 'PUT',
		path: '/production/workcenter',
		query: [],
		riskLevel: 'write',
		description:
			'Change a work center. Locations that are not there yet are added.',
	},
	'workCenters.delete': {
		method: 'DELETE',
		path: '/production/workcenter',
		query: ['workcenterID'],
		riskLevel: 'destructive',
		description: 'Delete a work center.',
	},
	'suspendReasons.list': {
		method: 'GET',
		path: '/production/suspendReason',
		query: ['Page', 'Limit', 'WorkcenterID'],
		riskLevel: 'read',
		description: 'List the reasons for pausing production.',
	},
	'suspendReasons.delete': {
		method: 'DELETE',
		path: '/production/suspendReason',
		query: ['suspendReasonID'],
		riskLevel: 'destructive',
		description: 'Delete a reason for pausing production.',
	},
	'leads.list': {
		method: 'GET',
		path: '/crm/lead',
		query: ['Page', 'Limit', 'ID', 'Name', 'ModifiedSince'],
		riskLevel: 'read',
		description: 'List leads.',
	},
	'leads.create': {
		method: 'POST',
		path: '/crm/lead',
		query: [],
		riskLevel: 'write',
		description: 'Add a lead.',
	},
	'leads.update': {
		method: 'PUT',
		path: '/crm/lead',
		query: [],
		riskLevel: 'write',
		description:
			'Change a lead. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'opportunities.list': {
		method: 'GET',
		path: '/crm/opportunity',
		query: ['Page', 'Limit', 'ID', 'ModifiedSince'],
		riskLevel: 'read',
		description: 'List sales opportunities.',
	},
	'opportunities.create': {
		method: 'POST',
		path: '/crm/opportunity',
		query: [],
		riskLevel: 'write',
		description: 'Add a sales opportunity.',
	},
	'opportunities.update': {
		method: 'PUT',
		path: '/crm/opportunity',
		query: [],
		riskLevel: 'write',
		description:
			'Change a sales opportunity. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'crmTasks.list': {
		method: 'GET',
		path: '/crm/task',
		query: [
			'Page',
			'Limit',
			'ID',
			'Name',
			'StartDateFrom',
			'StartDateTo',
			'EndDateFrom',
			'EndDateTo',
			'CompleteDateFrom',
			'CompleteDateTo',
			'AssignedTo',
			'Category',
		],
		riskLevel: 'read',
		description: 'List CRM tasks.',
	},
	'crmTasks.create': {
		method: 'POST',
		path: '/crm/task',
		query: [],
		riskLevel: 'write',
		description: 'Add a CRM task.',
	},
	'crmTasks.update': {
		method: 'PUT',
		path: '/crm/task',
		query: [],
		riskLevel: 'write',
		description:
			'Change a CRM task. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'crmTaskCategories.list': {
		method: 'GET',
		path: '/crm/taskcategory',
		query: ['Page', 'Limit', 'ID', 'Name'],
		riskLevel: 'read',
		description: 'List the categories of CRM tasks.',
	},
	'crmTaskCategories.create': {
		method: 'POST',
		path: '/crm/taskcategory',
		query: [],
		riskLevel: 'write',
		description: 'Add a category of CRM tasks.',
	},
	'crmTaskCategories.update': {
		method: 'PUT',
		path: '/crm/taskcategory',
		query: [],
		riskLevel: 'write',
		description:
			'Change a category of CRM tasks. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'crmWorkflows.list': {
		method: 'GET',
		path: '/crm/workflow',
		query: ['Page', 'Limit', 'ID', 'Name'],
		riskLevel: 'read',
		description: 'List CRM workflows.',
	},
	'crmWorkflows.create': {
		method: 'POST',
		path: '/crm/workflow',
		query: [],
		riskLevel: 'write',
		description: 'Add a CRM workflow.',
	},
	'crmWorkflows.update': {
		method: 'PUT',
		path: '/crm/workflow',
		query: [],
		riskLevel: 'write',
		description:
			'Change a CRM workflow. Cin7 does not say whether fields you leave out stay, so read the record first.',
	},
	'opportunities.void': {
		method: 'DELETE',
		path: '/crm/opportunity?Void=true',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Void a sales opportunity. What it did to stock and accounts is taken back.',
	},
	'opportunities.undo': {
		method: 'DELETE',
		path: '/crm/opportunity?Void=false',
		query: ['ID'],
		riskLevel: 'destructive',
		description:
			'Undo a sales opportunity, so it goes back to a draft that can be changed. What it did to stock and accounts is taken back.',
	},
	'crmTaskCategories.delete': {
		method: 'DELETE',
		path: '/crm/taskcategory',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a category of CRM tasks.',
	},
	'crmWorkflows.start': {
		method: 'POST',
		path: '/crm/workflowstart',
		query: ['ID', 'Name', 'StartDate', 'EnityType', 'EntityID'],
		riskLevel: 'destructive',
		description:
			'Start a CRM workflow for a customer, lead or opportunity, which creates its tasks.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks with their type and address. Their passwords, tokens and header values are left out.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an event to an address of yours. Webhooks need the Automation module of Cin7 Core.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a webhook. Send its password, token and headers again, because webhooks.list does not show them.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks',
		query: ['ID'],
		riskLevel: 'destructive',
		description: 'Delete a webhook.',
	},
} as const satisfies Record<string, Route>;
