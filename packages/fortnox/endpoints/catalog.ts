// Generated with endpoints/operation-types.ts from Fortnox's OpenAPI spec:
// one entry per operation in fortnox-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fortnoxSchemaEntry } from './openapi-schema';
import { createFortnoxOperation as op } from './operations';

export const fortnoxEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	articles: {
		calculateBundlePrices: op('articles.calculateBundlePrices'),
		create: op('articles.create'),
		delete: op('articles.delete'),
		get: op('articles.get'),
		list: op('articles.list'),
		update: op('articles.update'),
	},
	companyInformation: {
		get: op('companyInformation.get'),
	},
	costCenters: {
		create: op('costCenters.create'),
		delete: op('costCenters.delete'),
		get: op('costCenters.get'),
		list: op('costCenters.list'),
		update: op('costCenters.update'),
	},
	currencies: {
		create: op('currencies.create'),
		delete: op('currencies.delete'),
		get: op('currencies.get'),
		list: op('currencies.list'),
		update: op('currencies.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	financialYears: {
		create: op('financialYears.create'),
		get: op('financialYears.get'),
		list: op('financialYears.list'),
	},
	invoicePayments: {
		bookkeep: op('invoicePayments.bookkeep'),
		create: op('invoicePayments.create'),
		delete: op('invoicePayments.delete'),
		get: op('invoicePayments.get'),
		list: op('invoicePayments.list'),
		update: op('invoicePayments.update'),
	},
	invoices: {
		bookkeep: op('invoices.bookkeep'),
		cancel: op('invoices.cancel'),
		create: op('invoices.create'),
		credit: op('invoices.credit'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		markSent: op('invoices.markSent'),
		markWarehouseReady: op('invoices.markWarehouseReady'),
		sendElectronic: op('invoices.sendElectronic'),
		sendEmail: op('invoices.sendEmail'),
		update: op('invoices.update'),
	},
	offers: {
		cancel: op('offers.cancel'),
		create: op('offers.create'),
		createInvoice: op('offers.createInvoice'),
		createOrder: op('offers.createOrder'),
		get: op('offers.get'),
		list: op('offers.list'),
		markSent: op('offers.markSent'),
		sendEmail: op('offers.sendEmail'),
		update: op('offers.update'),
	},
	orders: {
		cancel: op('orders.cancel'),
		create: op('orders.create'),
		createInvoice: op('orders.createInvoice'),
		get: op('orders.get'),
		list: op('orders.list'),
		markSent: op('orders.markSent'),
		sendEmail: op('orders.sendEmail'),
		update: op('orders.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	supplierInvoicePayments: {
		bookkeep: op('supplierInvoicePayments.bookkeep'),
		create: op('supplierInvoicePayments.create'),
		delete: op('supplierInvoicePayments.delete'),
		get: op('supplierInvoicePayments.get'),
		list: op('supplierInvoicePayments.list'),
		update: op('supplierInvoicePayments.update'),
	},
	supplierInvoices: {
		addComment: op('supplierInvoices.addComment'),
		approveBookkeeping: op('supplierInvoices.approveBookkeeping'),
		approvePayment: op('supplierInvoices.approvePayment'),
		bookkeep: op('supplierInvoices.bookkeep'),
		cancel: op('supplierInvoices.cancel'),
		create: op('supplierInvoices.create'),
		credit: op('supplierInvoices.credit'),
		deleteComment: op('supplierInvoices.deleteComment'),
		get: op('supplierInvoices.get'),
		list: op('supplierInvoices.list'),
		listComments: op('supplierInvoices.listComments'),
		update: op('supplierInvoices.update'),
	},
	suppliers: {
		create: op('suppliers.create'),
		get: op('suppliers.get'),
		list: op('suppliers.list'),
		update: op('suppliers.update'),
	},
	units: {
		create: op('units.create'),
		delete: op('units.delete'),
		get: op('units.get'),
		list: op('units.list'),
		update: op('units.update'),
	},
	vouchers: {
		create: op('vouchers.create'),
		get: op('vouchers.get'),
		list: op('vouchers.list'),
	},
} as const;

export const fortnoxEndpointSchemas = {
	'accounts.create': fortnoxSchemaEntry('accounts.create'),
	'accounts.delete': fortnoxSchemaEntry('accounts.delete'),
	'accounts.get': fortnoxSchemaEntry('accounts.get'),
	'accounts.list': fortnoxSchemaEntry('accounts.list'),
	'accounts.update': fortnoxSchemaEntry('accounts.update'),
	'articles.calculateBundlePrices': fortnoxSchemaEntry(
		'articles.calculateBundlePrices',
	),
	'articles.create': fortnoxSchemaEntry('articles.create'),
	'articles.delete': fortnoxSchemaEntry('articles.delete'),
	'articles.get': fortnoxSchemaEntry('articles.get'),
	'articles.list': fortnoxSchemaEntry('articles.list'),
	'articles.update': fortnoxSchemaEntry('articles.update'),
	'companyInformation.get': fortnoxSchemaEntry('companyInformation.get'),
	'costCenters.create': fortnoxSchemaEntry('costCenters.create'),
	'costCenters.delete': fortnoxSchemaEntry('costCenters.delete'),
	'costCenters.get': fortnoxSchemaEntry('costCenters.get'),
	'costCenters.list': fortnoxSchemaEntry('costCenters.list'),
	'costCenters.update': fortnoxSchemaEntry('costCenters.update'),
	'currencies.create': fortnoxSchemaEntry('currencies.create'),
	'currencies.delete': fortnoxSchemaEntry('currencies.delete'),
	'currencies.get': fortnoxSchemaEntry('currencies.get'),
	'currencies.list': fortnoxSchemaEntry('currencies.list'),
	'currencies.update': fortnoxSchemaEntry('currencies.update'),
	'customers.create': fortnoxSchemaEntry('customers.create'),
	'customers.delete': fortnoxSchemaEntry('customers.delete'),
	'customers.get': fortnoxSchemaEntry('customers.get'),
	'customers.list': fortnoxSchemaEntry('customers.list'),
	'customers.update': fortnoxSchemaEntry('customers.update'),
	'financialYears.create': fortnoxSchemaEntry('financialYears.create'),
	'financialYears.get': fortnoxSchemaEntry('financialYears.get'),
	'financialYears.list': fortnoxSchemaEntry('financialYears.list'),
	'invoicePayments.bookkeep': fortnoxSchemaEntry('invoicePayments.bookkeep'),
	'invoicePayments.create': fortnoxSchemaEntry('invoicePayments.create'),
	'invoicePayments.delete': fortnoxSchemaEntry('invoicePayments.delete'),
	'invoicePayments.get': fortnoxSchemaEntry('invoicePayments.get'),
	'invoicePayments.list': fortnoxSchemaEntry('invoicePayments.list'),
	'invoicePayments.update': fortnoxSchemaEntry('invoicePayments.update'),
	'invoices.bookkeep': fortnoxSchemaEntry('invoices.bookkeep'),
	'invoices.cancel': fortnoxSchemaEntry('invoices.cancel'),
	'invoices.create': fortnoxSchemaEntry('invoices.create'),
	'invoices.credit': fortnoxSchemaEntry('invoices.credit'),
	'invoices.get': fortnoxSchemaEntry('invoices.get'),
	'invoices.list': fortnoxSchemaEntry('invoices.list'),
	'invoices.markSent': fortnoxSchemaEntry('invoices.markSent'),
	'invoices.markWarehouseReady': fortnoxSchemaEntry(
		'invoices.markWarehouseReady',
	),
	'invoices.sendElectronic': fortnoxSchemaEntry('invoices.sendElectronic'),
	'invoices.sendEmail': fortnoxSchemaEntry('invoices.sendEmail'),
	'invoices.update': fortnoxSchemaEntry('invoices.update'),
	'offers.cancel': fortnoxSchemaEntry('offers.cancel'),
	'offers.create': fortnoxSchemaEntry('offers.create'),
	'offers.createInvoice': fortnoxSchemaEntry('offers.createInvoice'),
	'offers.createOrder': fortnoxSchemaEntry('offers.createOrder'),
	'offers.get': fortnoxSchemaEntry('offers.get'),
	'offers.list': fortnoxSchemaEntry('offers.list'),
	'offers.markSent': fortnoxSchemaEntry('offers.markSent'),
	'offers.sendEmail': fortnoxSchemaEntry('offers.sendEmail'),
	'offers.update': fortnoxSchemaEntry('offers.update'),
	'orders.cancel': fortnoxSchemaEntry('orders.cancel'),
	'orders.create': fortnoxSchemaEntry('orders.create'),
	'orders.createInvoice': fortnoxSchemaEntry('orders.createInvoice'),
	'orders.get': fortnoxSchemaEntry('orders.get'),
	'orders.list': fortnoxSchemaEntry('orders.list'),
	'orders.markSent': fortnoxSchemaEntry('orders.markSent'),
	'orders.sendEmail': fortnoxSchemaEntry('orders.sendEmail'),
	'orders.update': fortnoxSchemaEntry('orders.update'),
	'projects.create': fortnoxSchemaEntry('projects.create'),
	'projects.delete': fortnoxSchemaEntry('projects.delete'),
	'projects.get': fortnoxSchemaEntry('projects.get'),
	'projects.list': fortnoxSchemaEntry('projects.list'),
	'projects.update': fortnoxSchemaEntry('projects.update'),
	'supplierInvoicePayments.bookkeep': fortnoxSchemaEntry(
		'supplierInvoicePayments.bookkeep',
	),
	'supplierInvoicePayments.create': fortnoxSchemaEntry(
		'supplierInvoicePayments.create',
	),
	'supplierInvoicePayments.delete': fortnoxSchemaEntry(
		'supplierInvoicePayments.delete',
	),
	'supplierInvoicePayments.get': fortnoxSchemaEntry(
		'supplierInvoicePayments.get',
	),
	'supplierInvoicePayments.list': fortnoxSchemaEntry(
		'supplierInvoicePayments.list',
	),
	'supplierInvoicePayments.update': fortnoxSchemaEntry(
		'supplierInvoicePayments.update',
	),
	'supplierInvoices.addComment': fortnoxSchemaEntry(
		'supplierInvoices.addComment',
	),
	'supplierInvoices.approveBookkeeping': fortnoxSchemaEntry(
		'supplierInvoices.approveBookkeeping',
	),
	'supplierInvoices.approvePayment': fortnoxSchemaEntry(
		'supplierInvoices.approvePayment',
	),
	'supplierInvoices.bookkeep': fortnoxSchemaEntry('supplierInvoices.bookkeep'),
	'supplierInvoices.cancel': fortnoxSchemaEntry('supplierInvoices.cancel'),
	'supplierInvoices.create': fortnoxSchemaEntry('supplierInvoices.create'),
	'supplierInvoices.credit': fortnoxSchemaEntry('supplierInvoices.credit'),
	'supplierInvoices.deleteComment': fortnoxSchemaEntry(
		'supplierInvoices.deleteComment',
	),
	'supplierInvoices.get': fortnoxSchemaEntry('supplierInvoices.get'),
	'supplierInvoices.list': fortnoxSchemaEntry('supplierInvoices.list'),
	'supplierInvoices.listComments': fortnoxSchemaEntry(
		'supplierInvoices.listComments',
	),
	'supplierInvoices.update': fortnoxSchemaEntry('supplierInvoices.update'),
	'suppliers.create': fortnoxSchemaEntry('suppliers.create'),
	'suppliers.get': fortnoxSchemaEntry('suppliers.get'),
	'suppliers.list': fortnoxSchemaEntry('suppliers.list'),
	'suppliers.update': fortnoxSchemaEntry('suppliers.update'),
	'units.create': fortnoxSchemaEntry('units.create'),
	'units.delete': fortnoxSchemaEntry('units.delete'),
	'units.get': fortnoxSchemaEntry('units.get'),
	'units.list': fortnoxSchemaEntry('units.list'),
	'units.update': fortnoxSchemaEntry('units.update'),
	'vouchers.create': fortnoxSchemaEntry('vouchers.create'),
	'vouchers.get': fortnoxSchemaEntry('vouchers.get'),
	'vouchers.list': fortnoxSchemaEntry('vouchers.list'),
} satisfies RequiredPluginEndpointSchemas<typeof fortnoxEndpointsNested>;

export const fortnoxEndpointMeta = {
	'accounts.create': {
		riskLevel: 'write',
		description:
			'The created account will be returned if everything succeeded, if there were any problems an error will be returned.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the specified account in the users current year.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an account. You need to supply the unique account number that was returned when the account was created or retrieved from the list of accounts.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'The accounts are returned sorted by account number with the lowest number appearing first.',
	},
	'accounts.update': {
		riskLevel: 'write',
		description:
			'Updates the specified account with the values provided in the properties. Any property not provided will be left unchanged. Note that even though the account number is writeable you can&acute;t change the number of an existing account.',
	},
	'articles.calculateBundlePrices': {
		riskLevel: 'destructive',
		description:
			'This is a helper method to calculate the prices for all sub items in a bundle. Several bundles can be included in the same request, as separate rows, and be calculated at the same time. Some properties are required for the price calculation to work: * The bundle row (the top row) must have a Price. This is the price of the bundle, which the prices of the sub items will be calculated from. The goal of the calculation is to make the sum of the prices of the sub items equal to this price. * Each sub item row must have an AmountInBundle and a SalesPriceInBundle. These values are necessary in order to determine how large part of the bundle\'s value the sub item represents, and what the price of the sub item must be. * If a sub item row has UserPrice set to true, the Price property must also be set. The Price property of the sub items is normally not used as input, but if the UserPrice flag is set, the provided Price will be used as the price of the sub item and not calculated. This works in the same way as if a sub item had a fixed price in the bundle. This method can also (optionally) calculate the price of the price adjustment row of a bundle. To have the price adjustment row price calculated, an additional sub row having the PriceAdjustment property set to true must be included in the request. If a price adjustment row is provided, in order for its price to be calculated, the following properties must be set (in addition to the properties specified above): * The Quantity on all rows, the bundle row and the sub rows. * The Discount on the bundle row (if the bundle should be sold with a discount). <i>This method will only calculate the prices of the sub rows and return these prices in the response. No modifications will be made to any entities in the database.</i> <b>Example:</b> To add a bundle to an invoice, first get the bundle article from the article registry. Here you will find the sub items included in the bundle, and how many of each there are in a bundle. <code>GET /3/articles-v2/toolbox</code> Response (simplified): <pre><code> { "Article": { . . "Bundle": { "Comment": "", "PriceAdjustmentRow": { . . }, "SubItems": [ { "ArticleNumber": "hammer", "Quantity": "2", "FixedPrice": false }, { "ArticleNumber": "wrench", "Quantity": "3", "FixedPrice": false } ] } } } </code></pre> Then lookup the sales price for each of the included articles in the price list you intend to use on the invoice. <i>This should always be the base price for the article, i.e. the price where FromQuantity is 0</i> <code>GET /3/prices/sublist/A/hammer</code> Response (simplified): <pre><code> { "Prices": [ { "ArticleNumber": "hammer", "FromQuantity": 0, "PriceList": "A", "Price": 200 } ] } </code></pre> <code>GET /3/prices/sublist/A/wrench</code> Response (simplified): <pre><code> { "Prices": [ { "ArticleNumber": "wrench", "FromQuantity": 0, "PriceList": "A", "Price": 300 } ] } </code></pre> Now we have all the information we need to calculate the prices for the bundle. Let\'s assume that we want to sell this bundle for 1100 SEK, and that the customer bought 2 bundles. We also want the price adjustment to be calculated. We create a bundle price calculation request with the following properties: <pre><code> { "BundlePriceCalculation": { "Rows": [ { "Price": 1100, // The price we want to set on the bundle "Quantity": 2, // The number of bundles sold (only required since we want to calculate the price adjustment row) "Bundle": { "SubRows": [ { "Quantity": 4, // The number of hammers on the invoice. The bundle contains 2, but we sold 2 bundles. "BundleSubItem": { "AmountInBundle": 2, // The amount of hammers in a bundle "SalesPriceInBundle": 200 // The sales price of the hammer } }, { "Quantity": 6, "BundleSubItem": { "AmountInBundle": 3, "SalesPriceInBundle": 300 } }, { "Quantity": 1, "BundleSubItem": { "PriceAdjustment": true } } ] } } ] } } </code></pre> We do the calculation by calling the endpoint with the request above: <code>POST /3/articles-v2/calculatebundleprices</code> Response (simplified): <pre><code> { "BundlePriceCalculation": { "Rows": [ { "Price": 1100, "Quantity": 2, "Bundle": { "SubRows": [ { "Price": 169.23, // The price that the hammer should have on the invoice "Quantity": 4, "BundleSubItem": { "AmountInBundle": 2, "SalesPriceInBundle": 200 } }, { "Price": 253.85, // The price that the wrench should have on the invoice "Quantity": 6, "BundleSubItem": { "AmountInBundle": 3, "SalesPriceInBundle": 300 } }, { "Price": -0.02, // The price to set on the price adjustment row "Quantity": 1, // Quantity is always 1 on a price adjustment row "BundleSubItem": { "AmountInBundle": 0, "PriceAdjustment": true, "SalesPriceInBundle": 0 } } ] } } ] } } </code></pre> And there we have it. When we create our invoice, the price of the hammer should be set to 169.23 SEK, the price of the wrench must be set to 253.85 SEK, and the price adjustment row must be set to -0.02 SEK. The closest we could get to the desired price of 1100 SEK was 1100.01 SEK (2 * 169.23 + 3 * 253.85 = 1100.01 SEK), so the price for one bundle needed to be adjusted by -0.01 SEK. Since we calculated the price for 2 bundles, the total adjustment was -0.02 SEK. Worth noting is that the prices for the articles in a bundle is always calculated based on exactly 1.0 bundle, the prices of the articles is not effected by the number of bundles sold. However, as seen in this example, the price adjustment might be. The same goes for discount. If a bundle is sold with a discount, the discount will not affect the calculated prices of the individual sub articles in the bundle, but it might affect the price on the price adjustment row.',
	},
	'articles.create': {
		riskLevel: 'write',
		description:
			'The created article will be returned if everything succeeded, if there were any problems an error will be returned.',
	},
	'articles.delete': {
		riskLevel: 'destructive',
		description:
			'<p>Deletes the article permanently.</p> <p>You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles.</p>.',
	},
	'articles.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an article. You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles.',
	},
	'articles.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of articles. The articles are returned sorted by article number with the lowest number appearing first.',
	},
	'articles.update': {
		riskLevel: 'write',
		description:
			'Updates the specified article with the values provided in the properties. Any property not provided will be left unchanged. You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles. Note that even though the article number is writeable you can not change the number of an existing article.',
	},
	'companyInformation.get': {
		riskLevel: 'read',
		description: 'Retrieve a company information.',
	},
	'costCenters.create': {
		riskLevel: 'write',
		description:
			'Create a cost center. Use the Fortnox costCenters resource in the request.',
	},
	'costCenters.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a cost center. Use the Fortnox record identifier in the request.',
	},
	'costCenters.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single cost center. Use the Fortnox record identifier in the request.',
	},
	'costCenters.list': {
		riskLevel: 'read',
		description:
			'The cost centers register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records.',
	},
	'costCenters.update': {
		riskLevel: 'write',
		description:
			'Update a cost center. Use the Fortnox record identifier in the request.',
	},
	'currencies.create': {
		riskLevel: 'write',
		description:
			'Create a currency. Use the Fortnox currencies resource in the request.',
	},
	'currencies.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a currency. Use the Fortnox record identifier in the request.',
	},
	'currencies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single currency. Use the Fortnox record identifier in the request.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description:
			'The currency register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records.',
	},
	'currencies.update': {
		riskLevel: 'write',
		description:
			'Update a currency. Use the Fortnox record identifier in the request.',
	},
	'customers.create': {
		riskLevel: 'destructive',
		description:
			'The created customer will be returned if everything succeeded, if there were any problems an error will be returned.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the customer permanently. If everything succeeded the response will be of the type 204 \\u2013 No content and the response body will be empty. If there were any problems an error will be returned. You need to supply the unique customer number of the customer that you want to delete.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'You need to supply the unique customer number that was returned when the customer was created or retrieved from the list of customers.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'The customers are returned sorted by customer number with the lowest number appearing first.',
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			'<p>The updated customer will be returned if everything succeeded, if there were any problems an error will be returned.</p> <p>You need to supply the unique customer number of the customer that you want to update.</p> <p>Only the properties provided in the request body will be updated, properties not provided will be left unchanged.</p>.',
	},
	'financialYears.create': {
		riskLevel: 'write',
		description:
			'Create a financial year. Use the Fortnox financialYears resource in the request.',
	},
	'financialYears.get': {
		riskLevel: 'read',
		description: 'Retrieve a financial year.',
	},
	'financialYears.list': {
		riskLevel: 'read',
		description: 'Add the query param to filter on specific date.',
	},
	'invoicePayments.bookkeep': {
		riskLevel: 'destructive',
		description: 'Update an invoice payment.',
	},
	'invoicePayments.create': {
		riskLevel: 'destructive',
		description:
			'Create an invoice payment. Use the Fortnox invoicePayments resource in the request.',
	},
	'invoicePayments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an invoice payment.',
	},
	'invoicePayments.get': {
		riskLevel: 'read',
		description: 'Retrieve an invoice payment.',
	},
	'invoicePayments.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of invoice payments. Use the Fortnox invoicePayments resource in the request.',
	},
	'invoicePayments.update': {
		riskLevel: 'destructive',
		description:
			'Update an invoice payment. Use the Fortnox record identifier in the request.',
	},
	'invoices.bookkeep': {
		riskLevel: 'destructive',
		description:
			'Bookkeep an invoice. Use the Fortnox record identifier in the request.',
	},
	'invoices.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an invoice. Use the Fortnox record identifier in the request.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			'An endpoint for creating an invoice. While it is possible to create an invoice without rows, we encourage you to add them if you can. Omitted values in the payload will be supplied by Predefined values which can be edited in the Fortnox account settings. Note that Predefined values will always be overwritten by values provided through the API. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table> Note: The <b>EuQuarterlyReport</b> property will become obsolete at 2021-12-01. This property is currently used by the <b>Quarterly</b> report as one of the conditions that determine if an invoice should be included in the report or not. A new version of the <b>Quarterly</b> report is released at 2021-12-01. In the new report, this property will not be used when determining if an invoice should be included in the report or not, with one exception: if the invoice is created before 2021-12-01, and this property is false, the invoice will be excluded from the report. For invoices created 2021-12-01 and later, this property will have no effect.',
	},
	'invoices.credit': {
		riskLevel: 'destructive',
		description:
			'The created credit invoice will be referenced in the property CreditInvoiceReference.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single invoice. Use the Fortnox record identifier in the request.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of invoices. Use the Fortnox invoices resource in the request.',
	},
	'invoices.markSent': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to set invoice as sent, without generating an invoice.',
	},
	'invoices.markWarehouseReady': {
		riskLevel: 'destructive',
		description:
			'Used for marking a document as ready in the warehouse module. DeliveryState needs to be set to &quot;delivery&quot;.',
	},
	'invoices.sendElectronic': {
		riskLevel: 'destructive',
		description:
			'Send an invoice as e-print. Use the Fortnox record identifier in the request.',
	},
	'invoices.sendEmail': {
		riskLevel: 'destructive',
		description:
			'You can use the properties in the EmailInformation to customize the e-mail message on each invoice.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description:
			'Note that there are two approaches for updating the rows on an invoice. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the invoice needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the invoice then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an invoice is updated. Note: The <b>EuQuarterlyReport</b> property will become obsolete at 2021-12-01. This property is currently used by the <b>Quarterly</b> report as one of the conditions that determine if an invoice should be included in the report or not. A new version of the <b>Quarterly</b> report is released at 2021-12-01. In the new report, this property will not be used when determining if an invoice should be included in the report or not, with one exception: if the invoice is created before 2021-12-01, and this property is false, the invoice will be excluded from the report. For invoices created 2021-12-01 and later, this property will have no effect.',
	},
	'offers.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels given offer. Use the Fortnox record identifier in the request.',
	},
	'offers.create': {
		riskLevel: 'destructive',
		description:
			'An endpoint for creating an offer. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table>.',
	},
	'offers.createInvoice': {
		riskLevel: 'destructive',
		description:
			'Create invoice out of given offer. Use the Fortnox record identifier in the request.',
	},
	'offers.createOrder': {
		riskLevel: 'destructive',
		description:
			'Create order out of given offer. Use the Fortnox record identifier in the request.',
	},
	'offers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single offer. Use the Fortnox record identifier in the request.',
	},
	'offers.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of offers. Use the Fortnox offers resource in the request.',
	},
	'offers.markSent': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to set offer as sent, without generating an offer.',
	},
	'offers.sendEmail': {
		riskLevel: 'destructive',
		description:
			'You can use the properties in the EmailInformation to customize the e-mail message on each offer.',
	},
	'offers.update': {
		riskLevel: 'destructive',
		description:
			'Note that there are two approaches for updating the rows on an offer. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the offer needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the offer then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an offer is updated.',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels given order. Use the Fortnox record identifier in the request.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'An endpoint for creating an order. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table>.',
	},
	'orders.createInvoice': {
		riskLevel: 'destructive',
		description:
			'Create invoice out of given order. Use the Fortnox record identifier in the request.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single order. Use the Fortnox record identifier in the request.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of orders. Use the Fortnox orders resource in the request.',
	},
	'orders.markSent': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to set order as sent, without generating an order.',
	},
	'orders.sendEmail': {
		riskLevel: 'destructive',
		description:
			'You can use the properties in the EmailInformation to customize the e-mail message on each order.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Note that there are two approaches for updating the rows on an order. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the order needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the order then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an order is updated.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create a project. Use the Fortnox projects resource in the request.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a project. Use the Fortnox record identifier in the request.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single project. Use the Fortnox record identifier in the request.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'The project register can return a list of records or a single record. By specifying a ProjectNumber in the URL, a single record will be returned. If no ProjectNumber is provided, a list of records will be returned.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update a project. Use the Fortnox record identifier in the request.',
	},
	'supplierInvoicePayments.bookkeep': {
		riskLevel: 'destructive',
		description: 'Update a supplier invoice payment.',
	},
	'supplierInvoicePayments.create': {
		riskLevel: 'destructive',
		description:
			'Create a supplier invoice payment. Use the Fortnox supplierInvoicePayments resource in the request.',
	},
	'supplierInvoicePayments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a supplier invoice payment.',
	},
	'supplierInvoicePayments.get': {
		riskLevel: 'read',
		description: 'Retrieve a supplier invoice payment.',
	},
	'supplierInvoicePayments.list': {
		riskLevel: 'read',
		description: 'Get supplier invoice payments.',
	},
	'supplierInvoicePayments.update': {
		riskLevel: 'destructive',
		description:
			'Update a supplier invoice payment. Use the Fortnox record identifier in the request.',
	},
	'supplierInvoices.addComment': {
		riskLevel: 'destructive',
		description:
			'Add a comment to a supplier invoice. Use the Fortnox record identifier in the request.',
	},
	'supplierInvoices.approveBookkeeping': {
		riskLevel: 'destructive',
		description: 'Update a supplier invoice.',
	},
	'supplierInvoices.approvePayment': {
		riskLevel: 'destructive',
		description: 'Update a supplier invoice.',
	},
	'supplierInvoices.bookkeep': {
		riskLevel: 'destructive',
		description: 'Update a supplier invoice.',
	},
	'supplierInvoices.cancel': {
		riskLevel: 'destructive',
		description: 'Update a supplier invoice.',
	},
	'supplierInvoices.create': {
		riskLevel: 'destructive',
		description:
			'Create a supplier invoice. Use the Fortnox supplierInvoices resource in the request.',
	},
	'supplierInvoices.credit': {
		riskLevel: 'destructive',
		description:
			'The created credit invoice will be referenced in the property CreditReference.',
	},
	'supplierInvoices.deleteComment': {
		riskLevel: 'destructive',
		description:
			'Delete a comment from a supplier invoice. Use the Fortnox record identifier in the request.',
	},
	'supplierInvoices.get': {
		riskLevel: 'read',
		description: 'Retrieve a supplier invoice.',
	},
	'supplierInvoices.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of supplier invoices. Use the Fortnox supplierInvoices resource in the request.',
	},
	'supplierInvoices.listComments': {
		riskLevel: 'read',
		description: 'Retrieve comments for a supplier invoice.',
	},
	'supplierInvoices.update': {
		riskLevel: 'destructive',
		description:
			'Update a supplier invoice. Use the Fortnox record identifier in the request.',
	},
	'suppliers.create': {
		riskLevel: 'destructive',
		description:
			'Create a supplier. Use the Fortnox suppliers resource in the request.',
	},
	'suppliers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single supplier. Use the Fortnox record identifier in the request.',
	},
	'suppliers.list': {
		riskLevel: 'read',
		description:
			'The supplier register can return a list of records or a single record. By specifying a SupplierNumber in the URL, a single record will be returned. Not specifying a SupplierNumber will return a list of records.',
	},
	'suppliers.update': {
		riskLevel: 'destructive',
		description:
			'Update a supplier. Use the Fortnox record identifier in the request.',
	},
	'units.create': {
		riskLevel: 'write',
		description:
			'Create a unit. Use the Fortnox units resource in the request.',
	},
	'units.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a unit. Use the Fortnox record identifier in the request.',
	},
	'units.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single unit. Use the Fortnox record identifier in the request.',
	},
	'units.list': {
		riskLevel: 'read',
		description:
			'The units register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records.',
	},
	'units.update': {
		riskLevel: 'write',
		description:
			'Update a unit. Use the Fortnox record identifier in the request.',
	},
	'vouchers.create': {
		riskLevel: 'destructive',
		description:
			'The created voucher will be returned if everything succeeded, if there were any problems an error will be returned. If no query param is used the voucher will be created in the preselected financial year. Go to the financialyears endpoint to read on how to retreive the Financial year id.',
	},
	'vouchers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a list of vouchers for a specific series. Use the Fortnox record identifier in the request.',
	},
	'vouchers.list': {
		riskLevel: 'read',
		description:
			'Note that vouchers have two keys, one for voucher series and one for voucher number. The financial year is also specified for each voucher, this is due to the same voucher series and number is used each year. To get a unique voucher you need the voucher series, the voucher number and the financial year. These properties will always be returned where ever vouchers is used.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof fortnoxEndpointsNested>;
