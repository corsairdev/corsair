// Generated from the BusinessCentral API reference (https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/,
// fetched 2026-12-08); businesscentral-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type BusinessCentralJsonValue =
	| null
	| boolean
	| number
	| string
	| BusinessCentralJsonValue[]
	| { [key: string]: BusinessCentralJsonValue | undefined };

export const BUSINESSCENTRAL_OPERATION_IDS = [
	'companies.list',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.list',
	'customers.update',
	'items.create',
	'items.delete',
	'items.get',
	'items.list',
	'items.update',
	'purchaseOrders.create',
	'purchaseOrders.delete',
	'purchaseOrders.get',
	'purchaseOrders.list',
	'purchaseOrders.update',
	'salesInvoices.create',
	'salesInvoices.delete',
	'salesInvoices.get',
	'salesInvoices.list',
	'salesInvoices.post',
	'salesInvoices.update',
	'salesOrders.create',
	'salesOrders.delete',
	'salesOrders.get',
	'salesOrders.list',
	'salesOrders.shipAndInvoice',
	'salesOrders.update',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.renew',
	'vendors.create',
	'vendors.delete',
	'vendors.get',
	'vendors.list',
	'vendors.update',
] as const;

export type BusinessCentralOperationId =
	(typeof BUSINESSCENTRAL_OPERATION_IDS)[number];

export type BusinessCentralCompany = {
	[key: string]: BusinessCentralJsonValue | undefined;
	id?: string | null;
	name?: string | null;
	displayName?: string | null;
	systemVersion?: string | null;
	timestamp?: number | null;
};

export type BusinessCentralCustomer = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the customer. Non-editable. */
	id?: string | null;
	/** Specifies the number of the customer. */
	number?: string | null;
	/** Specifies the customer's name. This name will appear on all sales documents for the customer. */
	displayName?: string | null;
	/** Specifies the type of customer, can be "Company" or "Person". */
	type?: string | null;
	/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
	addressLine1?: string | null;
	/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
	addressLine2?: string | null;
	/** Specifies the customer's city. */
	city?: string | null;
	/** Specifies the customer's state. */
	state?: string | null;
	/** Specifies the customer's country. */
	country?: string | null;
	/** Specifies the customer's postal code. */
	postalCode?: string | null;
	/** Specifies the customer's telephone number. */
	phoneNumber?: string | null;
	/** Specifies the customer's email address. */
	email?: string | null;
	/** Specifies the customer's home page address. */
	website?: string | null;
	salespersonCode?: string | null;
	/** Specifies total balance due. */
	balanceDue?: number | null;
	creditLimit?: number | null;
	/** Specifies if the customer or vendor is liable for sales tax. Set to **true** if the customer is tax liable. */
	taxLiable?: boolean | null;
	/** Specifies which tax area the customer belongs to. */
	taxAreaId?: string | null;
	/** Specified the display name of the tax area the customer belongs to. */
	taxAreaDisplayName?: string | null;
	/** Specified the tax registration number of the customer. */
	taxRegistrationNumber?: string | null;
	/** Specifies which currency the customer uses. */
	currencyId?: string | null;
	/** The default currency code for the customer. */
	currencyCode?: string | null;
	/** Specifies which payment term the customer uses. */
	paymentTermsId?: string | null;
	/** Specifies which shipment method the customer uses. */
	shipmentMethodId?: string | null;
	/** Specifies which payment method the customer uses. */
	paymentMethodId?: string | null;
	/** Specifies which transactions with the customer can't be posted. It can be " ", "Ship", "Invoice" or "All". */
	blocked?: string | null;
	/** The last datetime the customer was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralItem = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the item. Non-editable. */
	id?: string | null;
	/** Specifies the number of the item. */
	number?: string | null;
	/** Specifies the item's name. This name will appear on all sales documents for the item. */
	displayName?: string | null;
	displayName2?: string | null;
	/** Specifies the type of the item. It can be "Inventory", "Service" or "Non-Inventory". */
	type?: string | null;
	/** The ID of the item category in the item. */
	itemCategoryId?: string | null;
	/** The code of the item category in the item. */
	itemCategoryCode?: string | null;
	/** Specifies that entries can't be posted to the item. **True** indicates account is blocked and posting is not allowed. */
	blocked?: boolean | null;
	/** This is the Global Trade Item Number. */
	gtin?: string | null;
	/** Specifies how many units, such as pieces, boxes, or cans, of the item are in inventory. Read-Only. */
	inventory?: number | null;
	/** Specifies the price for one unit of the item in the specified item. */
	unitPrice?: number | null;
	/** Specifies that the unitPrice includes tax. Set to **true**, if unitPrice includes tax. */
	priceIncludesTax?: boolean | null;
	/** The unit cost of each individual item in the item. */
	unitCost?: number | null;
	/** Specifies the ID of the Tax Group for the item. */
	taxGroupId?: string | null;
	/** A Tax Group represents a group of inventory items or resources that are subject to identical tax terms. */
	taxGroupCode?: string | null;
	/** Specifies the ID of the unit of measure. */
	baseUnitOfMeasureId?: string | null;
	/** The item's base unit of measure code. */
	baseUnitOfMeasureCode?: string | null;
	generalProductPostingGroupId?: string | null;
	generalProductPostingGroupCode?: string | null;
	inventoryPostingGroupId?: string | null;
	inventoryPostingGroupCode?: string | null;
	/** The last datetime the item was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralPurchaseOrder = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the purchase order. Non-editable. */
	id?: string | null;
	/** Specifies the number of the purchase order. */
	number?: string | null;
	/** The order date. */
	orderDate?: string | null;
	/** The date that the purchase order is posted. */
	postingDate?: string | null;
	/** The unique ID of vendor. */
	vendorId?: string | null;
	/** Specifies vendor's number. */
	vendorNumber?: string | null;
	/** Specifies vendor's name. */
	vendorName?: string | null;
	/** Pay to name of the purchase order. */
	payToName?: string | null;
	/** Pay to vendor id. */
	payToVendorId?: string | null;
	/** Pay to vendor number. */
	payToVendorNumber?: string | null;
	/** Ship to name. */
	shipToName?: string | null;
	/** Ship to contact. */
	shipToContact?: string | null;
	/** Buy from address line 1. */
	buyFromAddressLine1?: string | null;
	/** Buy from address line 2. */
	buyFromAddressLine2?: string | null;
	/** Buy from city. */
	buyFromCity?: string | null;
	/** Buy from country. */
	buyFromCountry?: string | null;
	/** Buy from state. */
	buyFromState?: string | null;
	/** Buy from post code. */
	buyFromPostCode?: string | null;
	/** Pay to address line 1. */
	payToAddressLine1?: string | null;
	/** Pay to address line 2. */
	payToAddressLine2?: string | null;
	/** Pay to city. */
	payToCity?: string | null;
	/** Pay to country. */
	payToCountry?: string | null;
	/** Pay to state. */
	payToState?: string | null;
	/** Pay to post code. */
	payToPostCode?: string | null;
	/** Ship to address line 1. */
	shipToAddressLine1?: string | null;
	/** Ship to address line 2. */
	shipToAddressLine2?: string | null;
	/** Ship to city. */
	shipToCity?: string | null;
	/** Ship to country. */
	shipToCountry?: string | null;
	/** Ship to state. */
	shipToState?: string | null;
	/** Ship to post code. */
	shipToPostCode?: string | null;
	/** The code for shortcut dimension 1. */
	shortcutDimension1Code?: string | null;
	/** The code for shortcut dimension 2. */
	shortcutDimension2Code?: string | null;
	/** Specifies which currency the purchase order uses. */
	currencyId?: string | null;
	/** The default currency code for the purchase order. */
	currencyCode?: string | null;
	/** Specifies whether the prices include Tax or not. Read-Only. */
	pricesIncludeTax?: boolean | null;
	/** Specifies which payment term the purchase order uses. */
	paymentTermsId?: string | null;
	/** Specifies which shipment method the purchase order uses. */
	shipmentMethodId?: string | null;
	/** The purchaser in the purchase order. */
	purchaser?: string | null;
	/** The date the receipt was requested. */
	requestedReceiptDate?: string | null;
	/** The purchase order discount amount. */
	discountAmount?: number | null;
	/** Specifies whether the discount is applied before tax. */
	discountAppliedBeforeTax?: boolean | null;
	/** The total amount excluding tax. Read-Only. */
	totalAmountExcludingTax?: number | null;
	/** The total tax amount for the purchase order. Read-Only. */
	totalTaxAmount?: number | null;
	/** The total amount including tax. Read-Only. */
	totalAmountIncludingTax?: number | null;
	/** Specifies whether the purchase order has been fully received. */
	fullyReceived?: boolean | null;
	/** The status of the purchase order. It can be "Draft", "In Review" or "Open". */
	status?: string | null;
	/** The last datetime the purchase order was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralSalesInvoice = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the sales invoice. Non-editable. */
	id?: string | null;
	/** Specifies the number of the sales invoice. */
	number?: string | null;
	/** Specifies an external document number for the sales invoice. */
	externalDocumentNumber?: string | null;
	/** The invoice date . */
	invoiceDate?: string | null;
	/** The date that the sales invoice is posted. */
	postingDate?: string | null;
	/** T he date the sales invoice is due. */
	dueDate?: string | null;
	promisedPayDate?: string | null;
	/** The customer purchase order reference for the invoice. */
	customerPurchaseOrderReference?: string | null;
	/** The unique ID of customer. */
	customerId?: string | null;
	/** The customer's number. */
	customerNumber?: string | null;
	/** The customer's name. */
	customerName?: string | null;
	/** Bill to name. */
	billToName?: string | null;
	/** Bill to customer id. */
	billToCustomerId?: string | null;
	/** Bill to customer number. */
	billToCustomerNumber?: string | null;
	/** Ship to name. */
	shipToName?: string | null;
	/** Ship to contact. */
	shipToContact?: string | null;
	/** Sell to address line 1. */
	sellToAddressLine1?: string | null;
	/** Sell to address line 2. */
	sellToAddressLine2?: string | null;
	/** Sell to city. */
	sellToCity?: string | null;
	/** Sell to country. */
	sellToCountry?: string | null;
	/** Sell to state. */
	sellToState?: string | null;
	/** Sell to post code. */
	sellToPostCode?: string | null;
	/** Bill to address line 1. */
	billToAddressLine1?: string | null;
	/** Bill to address line 2. */
	billToAddressLine2?: string | null;
	/** Bill to city. */
	billToCity?: string | null;
	/** Bill to country. */
	billToCountry?: string | null;
	/** Bill to state. */
	billToState?: string | null;
	/** Bill to post code. */
	billToPostCode?: string | null;
	/** Ship to address line 1. */
	shipToAddressLine1?: string | null;
	/** Ship to address line 2. */
	shipToAddressLine2?: string | null;
	/** Ship to city. */
	shipToCity?: string | null;
	/** Ship to country. */
	shipToCountry?: string | null;
	/** Ship to state. */
	shipToState?: string | null;
	/** Ship to post code. */
	shipToPostCode?: string | null;
	/** Specifies which currency the sales invoice uses. */
	currencyId?: string | null;
	shortcutDimension1Code?: string | null;
	shortcutDimension2Code?: string | null;
	/** The default currency code for the sales invoice. */
	currencyCode?: string | null;
	/** The id of the order to which the sales invoice is associated to. Read-Only. */
	orderId?: string | null;
	/** The number of the order to which the sales invoice is associated to. Read-Only. */
	orderNumber?: string | null;
	/** Specifies which payment term the sales invoice uses. */
	paymentTermsId?: string | null;
	/** Specifies which shipment method the sales invoice uses. */
	shipmentMethodId?: string | null;
	/** The salesperson code for the sales invoice. */
	salesperson?: string | null;
	disputeStatusId?: string | null;
	disputeStatus?: string | null;
	/** Specifies whether the prices include Tax or not. Read-Only. */
	pricesIncludeTax?: boolean | null;
	/** The amount including VAT. */
	remainingAmount?: number | null;
	/** The sales invoice discount amount. */
	discountAmount?: number | null;
	/** Specifies whether the discount is applied before tax. */
	discountAppliedBeforeTax?: boolean | null;
	/** The total amount excluding tax. Read-Only. */
	totalAmountExcludingTax?: number | null;
	/** The total tax amount for the sales invoice. Read-Only. */
	totalTaxAmount?: number | null;
	/** The total amount including tax. Read-Only. */
	totalAmountIncludingTax?: number | null;
	/** The status of the sales invoice. It can be " ", "Draft", "In Review", "Open", "Paid", "Canceled" or "Corrective". */
	status?: string | null;
	/** The last datetime the sales invoice was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	/** Specifies the sales invoice's telephone number. */
	phoneNumber?: string | null;
	/** Specifies the sales invoice's email address. */
	email?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralSalesOrder = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the sales order. Non-editable. */
	id?: string | null;
	/** Specifies the number of the sales order. */
	number?: string | null;
	/** Specifies an external document number for the sales order. */
	externalDocumentNumber?: string | null;
	/** The order date. */
	orderDate?: string | null;
	/** The date that the sales order is posted. */
	postingDate?: string | null;
	/** The unique ID of customer. */
	customerId?: string | null;
	/** The customer's number. */
	customerNumber?: string | null;
	/** The customer's name. */
	customerName?: string | null;
	/** Bill to name. */
	billToName?: string | null;
	/** Bill to customer id. */
	billToCustomerId?: string | null;
	/** Bill to customer number. */
	billToCustomerNumber?: string | null;
	/** Ship to name. */
	shipToName?: string | null;
	/** Ship to contact. */
	shipToContact?: string | null;
	/** Sell to address line 1. */
	sellToAddressLine1?: string | null;
	/** Sell to address line 2. */
	sellToAddressLine2?: string | null;
	/** Sell to city. */
	sellToCity?: string | null;
	/** Sell to country. */
	sellToCountry?: string | null;
	/** Sell to state. */
	sellToState?: string | null;
	/** Sell to post code. */
	sellToPostCode?: string | null;
	/** Bill to address line 1. */
	billToAddressLine1?: string | null;
	/** Bill to address line 2. */
	billToAddressLine2?: string | null;
	/** Bill to city. */
	billToCity?: string | null;
	/** Bill to country. */
	billToCountry?: string | null;
	/** Bill to state. */
	billToState?: string | null;
	/** Bill to post code. */
	billToPostCode?: string | null;
	/** Ship to address line 1. */
	shipToAddressLine1?: string | null;
	/** Ship to address line 2. */
	shipToAddressLine2?: string | null;
	/** Ship to city. */
	shipToCity?: string | null;
	/** Ship to country. */
	shipToCountry?: string | null;
	/** Ship to state. */
	shipToState?: string | null;
	/** Ship to post code. */
	shipToPostCode?: string | null;
	shortcutDimension1Code?: string | null;
	shortcutDimension2Code?: string | null;
	/** Specifies which currency the sales order uses. */
	currencyId?: string | null;
	/** The default currency code for the sales order. */
	currencyCode?: string | null;
	/** Specifies whether the prices include Tax or not. Read-Only. */
	pricesIncludeTax?: boolean | null;
	/** Specifies which payment term the sales order uses. */
	paymentTermsId?: string | null;
	/** Specifies which shipment method the sales order uses. */
	shipmentMethodId?: string | null;
	/** The salesperson code for the sales order. */
	salesperson?: string | null;
	/** Specifies whether partial shipping of items is preferred or not. */
	partialShipping?: boolean | null;
	/** The requested delivery date. */
	requestedDeliveryDate?: string | null;
	/** The sales order discount amount. */
	discountAmount?: number | null;
	/** Specifies whether the discount is applied before tax. */
	discountAppliedBeforeTax?: boolean | null;
	/** The total amount excluding tax. Read-Only. */
	totalAmountExcludingTax?: number | null;
	/** The total tax amount for the sales order. Read-Only. */
	totalTaxAmount?: number | null;
	/** The total amount including tax. Read-Only. */
	totalAmountIncludingTax?: number | null;
	/** Specifies whether the items of the sales order were fully shipped or not. */
	fullyShipped?: boolean | null;
	/** Specifies the status of the sales order. It can be "Draft", "In Review" or "Open". */
	status?: string | null;
	/** The last datetime the sales order was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	/** Specifies the sales order's telephone number. */
	phoneNumber?: string | null;
	/** Specifies the sales order's email address. */
	email?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralVendor = {
	[key: string]: BusinessCentralJsonValue | undefined;
	/** The unique ID of the vendor. Non-editable. */
	id?: string | null;
	/** Specifies the number of the vendor. */
	number?: string | null;
	/** Specifies the vendor's name. This name will appear on all sales documents for the vendor. */
	displayName?: string | null;
	/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
	addressLine1?: string | null;
	/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
	addressLine2?: string | null;
	/** Specifies the vendor's city. */
	city?: string | null;
	/** Specifies the vendor's state. */
	state?: string | null;
	/** Specifies the vendor's country. */
	country?: string | null;
	/** Specifies the vendor's postal code. */
	postalCode?: string | null;
	/** Specifies the vendor's telephone number. */
	phoneNumber?: string | null;
	/** Specifies the vendor's email address. */
	email?: string | null;
	/** Specifies the vendor's home page address. */
	website?: string | null;
	/** Specified the tax registration number of the vendor. */
	taxRegistrationNumber?: string | null;
	/** Specifies which currency the vendor uses. */
	currencyId?: string | null;
	/** The default currency code for the vendor. */
	currencyCode?: string | null;
	/** Specifies a 1099 code for the vendor. US only. */
	irs1099Code?: string | null;
	/** Specifies which payment term the vendor uses. */
	paymentTermsId?: string | null;
	/** Specifies which payment method the vendor uses. */
	paymentMethodId?: string | null;
	/** Specifies if the vendor or vendor is liable for sales tax. Set to **true** if the vendor is tax liable. */
	taxLiable?: boolean | null;
	/** Specifies which transactions with the customer can't be posted. It can be <Member Name=" ", "Payment" or "All". */
	blocked?: string | null;
	/** Specifies vendor's total balance. */
	balance?: number | null;
	/** The last datetime the vendor was modified. Read-Only. */
	lastModifiedDateTime?: string | null;
	'@odata.etag'?: string | null;
};

export type BusinessCentralOperationInputs = {
	'companies.list': {
		environment: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'customers.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the customer. */
		number?: string;
		/** Specifies the customer's name. This name will appear on all sales documents for the customer. */
		displayName: string;
		/** Specifies the type of customer, can be "Company" or "Person". */
		type?: string;
		/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
		addressLine1?: string;
		/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
		addressLine2?: string;
		/** Specifies the customer's city. */
		city?: string;
		/** Specifies the customer's state. */
		state?: string;
		/** Specifies the customer's country. */
		country?: string;
		/** Specifies the customer's postal code. */
		postalCode?: string;
		/** Specifies the customer's telephone number. */
		phoneNumber?: string;
		/** Specifies the customer's email address. */
		email?: string;
		/** Specifies the customer's home page address. */
		website?: string;
		salespersonCode?: string;
		creditLimit?: number;
		/** Specifies if the customer or vendor is liable for sales tax. Set to **true** if the customer is tax liable. */
		taxLiable?: boolean;
		/** Specifies which tax area the customer belongs to. */
		taxAreaId?: string;
		/** Specified the tax registration number of the customer. */
		taxRegistrationNumber?: string;
		/** Specifies which currency the customer uses. */
		currencyId?: string;
		/** The default currency code for the customer. */
		currencyCode?: string;
		/** Specifies which payment term the customer uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the customer uses. */
		shipmentMethodId?: string;
		/** Specifies which payment method the customer uses. */
		paymentMethodId?: string;
		/** Specifies which transactions with the customer can't be posted. It can be " ", "Ship", "Invoice" or "All". */
		blocked?: string;
	};
	'customers.delete': {
		environment: string;
		companyId: string;
		customerId: string;
		ifMatch: string;
	};
	'customers.get': {
		environment: string;
		companyId: string;
		customerId: string;
	};
	'customers.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'customers.update': {
		environment: string;
		companyId: string;
		customerId: string;
		ifMatch: string;
		/** Specifies the number of the customer. */
		number?: string;
		/** Specifies the customer's name. This name will appear on all sales documents for the customer. */
		displayName?: string;
		/** Specifies the type of customer, can be "Company" or "Person". */
		type?: string;
		/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
		addressLine1?: string;
		/** Specifies the customer's address. This address will appear on all sales documents for the customer. */
		addressLine2?: string;
		/** Specifies the customer's city. */
		city?: string;
		/** Specifies the customer's state. */
		state?: string;
		/** Specifies the customer's country. */
		country?: string;
		/** Specifies the customer's postal code. */
		postalCode?: string;
		/** Specifies the customer's telephone number. */
		phoneNumber?: string;
		/** Specifies the customer's email address. */
		email?: string;
		/** Specifies the customer's home page address. */
		website?: string;
		salespersonCode?: string;
		creditLimit?: number;
		/** Specifies if the customer or vendor is liable for sales tax. Set to **true** if the customer is tax liable. */
		taxLiable?: boolean;
		/** Specifies which tax area the customer belongs to. */
		taxAreaId?: string;
		/** Specified the tax registration number of the customer. */
		taxRegistrationNumber?: string;
		/** Specifies which currency the customer uses. */
		currencyId?: string;
		/** The default currency code for the customer. */
		currencyCode?: string;
		/** Specifies which payment term the customer uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the customer uses. */
		shipmentMethodId?: string;
		/** Specifies which payment method the customer uses. */
		paymentMethodId?: string;
		/** Specifies which transactions with the customer can't be posted. It can be " ", "Ship", "Invoice" or "All". */
		blocked?: string;
	};
	'items.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the item. */
		number?: string;
		/** Specifies the item's name. This name will appear on all sales documents for the item. */
		displayName: string;
		displayName2?: string;
		/** Specifies the type of the item. It can be "Inventory", "Service" or "Non-Inventory". */
		type?: string;
		/** The ID of the item category in the item. */
		itemCategoryId?: string;
		/** The code of the item category in the item. */
		itemCategoryCode?: string;
		/** Specifies that entries can't be posted to the item. **True** indicates account is blocked and posting is not allowed. */
		blocked?: boolean;
		/** This is the Global Trade Item Number. */
		gtin?: string;
		/** Specifies the price for one unit of the item in the specified item. */
		unitPrice?: number;
		/** Specifies that the unitPrice includes tax. Set to **true**, if unitPrice includes tax. */
		priceIncludesTax?: boolean;
		/** The unit cost of each individual item in the item. */
		unitCost?: number;
		/** Specifies the ID of the Tax Group for the item. */
		taxGroupId?: string;
		/** A Tax Group represents a group of inventory items or resources that are subject to identical tax terms. */
		taxGroupCode?: string;
		/** Specifies the ID of the unit of measure. */
		baseUnitOfMeasureId?: string;
		/** The item's base unit of measure code. */
		baseUnitOfMeasureCode?: string;
		generalProductPostingGroupId?: string;
		generalProductPostingGroupCode?: string;
		inventoryPostingGroupId?: string;
		inventoryPostingGroupCode?: string;
	};
	'items.delete': {
		environment: string;
		companyId: string;
		itemId: string;
		ifMatch: string;
	};
	'items.get': {
		environment: string;
		companyId: string;
		itemId: string;
	};
	'items.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'items.update': {
		environment: string;
		companyId: string;
		itemId: string;
		ifMatch: string;
		/** Specifies the number of the item. */
		number?: string;
		/** Specifies the item's name. This name will appear on all sales documents for the item. */
		displayName?: string;
		displayName2?: string;
		/** Specifies the type of the item. It can be "Inventory", "Service" or "Non-Inventory". */
		type?: string;
		/** The ID of the item category in the item. */
		itemCategoryId?: string;
		/** The code of the item category in the item. */
		itemCategoryCode?: string;
		/** Specifies that entries can't be posted to the item. **True** indicates account is blocked and posting is not allowed. */
		blocked?: boolean;
		/** This is the Global Trade Item Number. */
		gtin?: string;
		/** Specifies the price for one unit of the item in the specified item. */
		unitPrice?: number;
		/** Specifies that the unitPrice includes tax. Set to **true**, if unitPrice includes tax. */
		priceIncludesTax?: boolean;
		/** The unit cost of each individual item in the item. */
		unitCost?: number;
		/** Specifies the ID of the Tax Group for the item. */
		taxGroupId?: string;
		/** A Tax Group represents a group of inventory items or resources that are subject to identical tax terms. */
		taxGroupCode?: string;
		/** Specifies the ID of the unit of measure. */
		baseUnitOfMeasureId?: string;
		/** The item's base unit of measure code. */
		baseUnitOfMeasureCode?: string;
		generalProductPostingGroupId?: string;
		generalProductPostingGroupCode?: string;
		inventoryPostingGroupId?: string;
		inventoryPostingGroupCode?: string;
	};
	'purchaseOrders.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the purchase order. */
		number?: string;
		/** The order date. */
		orderDate?: string;
		/** The date that the purchase order is posted. */
		postingDate?: string;
		/** The unique ID of vendor. */
		vendorId?: string;
		/** Specifies vendor's number. */
		vendorNumber?: string;
		/** Pay to name of the purchase order. */
		payToName?: string;
		/** Pay to vendor id. */
		payToVendorId?: string;
		/** Pay to vendor number. */
		payToVendorNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Buy from address line 1. */
		buyFromAddressLine1?: string;
		/** Buy from address line 2. */
		buyFromAddressLine2?: string;
		/** Buy from city. */
		buyFromCity?: string;
		/** Buy from country. */
		buyFromCountry?: string;
		/** Buy from state. */
		buyFromState?: string;
		/** Buy from post code. */
		buyFromPostCode?: string;
		/** Pay to address line 1. */
		payToAddressLine1?: string;
		/** Pay to address line 2. */
		payToAddressLine2?: string;
		/** Pay to city. */
		payToCity?: string;
		/** Pay to country. */
		payToCountry?: string;
		/** Pay to state. */
		payToState?: string;
		/** Pay to post code. */
		payToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		/** The code for shortcut dimension 1. */
		shortcutDimension1Code?: string;
		/** The code for shortcut dimension 2. */
		shortcutDimension2Code?: string;
		/** Specifies which currency the purchase order uses. */
		currencyId?: string;
		/** The default currency code for the purchase order. */
		currencyCode?: string;
		/** Specifies which payment term the purchase order uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the purchase order uses. */
		shipmentMethodId?: string;
		/** The purchaser in the purchase order. */
		purchaser?: string;
		/** The date the receipt was requested. */
		requestedReceiptDate?: string;
		/** The purchase order discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies whether the purchase order has been fully received. */
		fullyReceived?: boolean;
	};
	'purchaseOrders.delete': {
		environment: string;
		companyId: string;
		purchaseOrderId: string;
		ifMatch: string;
	};
	'purchaseOrders.get': {
		environment: string;
		companyId: string;
		purchaseOrderId: string;
	};
	'purchaseOrders.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'purchaseOrders.update': {
		environment: string;
		companyId: string;
		purchaseOrderId: string;
		ifMatch: string;
		/** Specifies the number of the purchase order. */
		number?: string;
		/** The order date. */
		orderDate?: string;
		/** The date that the purchase order is posted. */
		postingDate?: string;
		/** The unique ID of vendor. */
		vendorId?: string;
		/** Specifies vendor's number. */
		vendorNumber?: string;
		/** Pay to name of the purchase order. */
		payToName?: string;
		/** Pay to vendor id. */
		payToVendorId?: string;
		/** Pay to vendor number. */
		payToVendorNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Buy from address line 1. */
		buyFromAddressLine1?: string;
		/** Buy from address line 2. */
		buyFromAddressLine2?: string;
		/** Buy from city. */
		buyFromCity?: string;
		/** Buy from country. */
		buyFromCountry?: string;
		/** Buy from state. */
		buyFromState?: string;
		/** Buy from post code. */
		buyFromPostCode?: string;
		/** Pay to address line 1. */
		payToAddressLine1?: string;
		/** Pay to address line 2. */
		payToAddressLine2?: string;
		/** Pay to city. */
		payToCity?: string;
		/** Pay to country. */
		payToCountry?: string;
		/** Pay to state. */
		payToState?: string;
		/** Pay to post code. */
		payToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		/** The code for shortcut dimension 1. */
		shortcutDimension1Code?: string;
		/** The code for shortcut dimension 2. */
		shortcutDimension2Code?: string;
		/** Specifies which currency the purchase order uses. */
		currencyId?: string;
		/** The default currency code for the purchase order. */
		currencyCode?: string;
		/** Specifies which payment term the purchase order uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the purchase order uses. */
		shipmentMethodId?: string;
		/** The purchaser in the purchase order. */
		purchaser?: string;
		/** The date the receipt was requested. */
		requestedReceiptDate?: string;
		/** The purchase order discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies whether the purchase order has been fully received. */
		fullyReceived?: boolean;
	};
	'salesInvoices.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the sales invoice. */
		number?: string;
		/** Specifies an external document number for the sales invoice. */
		externalDocumentNumber?: string;
		/** The invoice date . */
		invoiceDate?: string;
		/** The date that the sales invoice is posted. */
		postingDate?: string;
		/** T he date the sales invoice is due. */
		dueDate?: string;
		promisedPayDate?: string;
		/** The customer purchase order reference for the invoice. */
		customerPurchaseOrderReference?: string;
		/** The unique ID of customer. */
		customerId?: string;
		/** The customer's number. */
		customerNumber?: string;
		/** Bill to name. */
		billToName?: string;
		/** Bill to customer id. */
		billToCustomerId?: string;
		/** Bill to customer number. */
		billToCustomerNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Sell to address line 1. */
		sellToAddressLine1?: string;
		/** Sell to address line 2. */
		sellToAddressLine2?: string;
		/** Sell to city. */
		sellToCity?: string;
		/** Sell to country. */
		sellToCountry?: string;
		/** Sell to state. */
		sellToState?: string;
		/** Sell to post code. */
		sellToPostCode?: string;
		/** Bill to address line 1. */
		billToAddressLine1?: string;
		/** Bill to address line 2. */
		billToAddressLine2?: string;
		/** Bill to city. */
		billToCity?: string;
		/** Bill to country. */
		billToCountry?: string;
		/** Bill to state. */
		billToState?: string;
		/** Bill to post code. */
		billToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		/** Specifies which currency the sales invoice uses. */
		currencyId?: string;
		shortcutDimension1Code?: string;
		shortcutDimension2Code?: string;
		/** The default currency code for the sales invoice. */
		currencyCode?: string;
		/** Specifies which payment term the sales invoice uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the sales invoice uses. */
		shipmentMethodId?: string;
		/** The salesperson code for the sales invoice. */
		salesperson?: string;
		disputeStatusId?: string;
		disputeStatus?: string;
		/** The sales invoice discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies the sales invoice's telephone number. */
		phoneNumber?: string;
		/** Specifies the sales invoice's email address. */
		email?: string;
	};
	'salesInvoices.delete': {
		environment: string;
		companyId: string;
		salesInvoiceId: string;
		ifMatch: string;
	};
	'salesInvoices.get': {
		environment: string;
		companyId: string;
		salesInvoiceId: string;
	};
	'salesInvoices.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'salesInvoices.post': {
		environment: string;
		companyId: string;
		salesInvoiceId: string;
	};
	'salesInvoices.update': {
		environment: string;
		companyId: string;
		salesInvoiceId: string;
		ifMatch: string;
		/** Specifies the number of the sales invoice. */
		number?: string;
		/** Specifies an external document number for the sales invoice. */
		externalDocumentNumber?: string;
		/** The invoice date . */
		invoiceDate?: string;
		/** The date that the sales invoice is posted. */
		postingDate?: string;
		/** T he date the sales invoice is due. */
		dueDate?: string;
		promisedPayDate?: string;
		/** The customer purchase order reference for the invoice. */
		customerPurchaseOrderReference?: string;
		/** The unique ID of customer. */
		customerId?: string;
		/** The customer's number. */
		customerNumber?: string;
		/** Bill to name. */
		billToName?: string;
		/** Bill to customer id. */
		billToCustomerId?: string;
		/** Bill to customer number. */
		billToCustomerNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Sell to address line 1. */
		sellToAddressLine1?: string;
		/** Sell to address line 2. */
		sellToAddressLine2?: string;
		/** Sell to city. */
		sellToCity?: string;
		/** Sell to country. */
		sellToCountry?: string;
		/** Sell to state. */
		sellToState?: string;
		/** Sell to post code. */
		sellToPostCode?: string;
		/** Bill to address line 1. */
		billToAddressLine1?: string;
		/** Bill to address line 2. */
		billToAddressLine2?: string;
		/** Bill to city. */
		billToCity?: string;
		/** Bill to country. */
		billToCountry?: string;
		/** Bill to state. */
		billToState?: string;
		/** Bill to post code. */
		billToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		/** Specifies which currency the sales invoice uses. */
		currencyId?: string;
		shortcutDimension1Code?: string;
		shortcutDimension2Code?: string;
		/** The default currency code for the sales invoice. */
		currencyCode?: string;
		/** Specifies which payment term the sales invoice uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the sales invoice uses. */
		shipmentMethodId?: string;
		/** The salesperson code for the sales invoice. */
		salesperson?: string;
		disputeStatusId?: string;
		disputeStatus?: string;
		/** The sales invoice discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies the sales invoice's telephone number. */
		phoneNumber?: string;
		/** Specifies the sales invoice's email address. */
		email?: string;
	};
	'salesOrders.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the sales order. */
		number?: string;
		/** Specifies an external document number for the sales order. */
		externalDocumentNumber?: string;
		/** The order date. */
		orderDate?: string;
		/** The date that the sales order is posted. */
		postingDate?: string;
		/** The unique ID of customer. */
		customerId?: string;
		/** The customer's number. */
		customerNumber?: string;
		/** Bill to name. */
		billToName?: string;
		/** Bill to customer id. */
		billToCustomerId?: string;
		/** Bill to customer number. */
		billToCustomerNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Sell to address line 1. */
		sellToAddressLine1?: string;
		/** Sell to address line 2. */
		sellToAddressLine2?: string;
		/** Sell to city. */
		sellToCity?: string;
		/** Sell to country. */
		sellToCountry?: string;
		/** Sell to state. */
		sellToState?: string;
		/** Sell to post code. */
		sellToPostCode?: string;
		/** Bill to address line 1. */
		billToAddressLine1?: string;
		/** Bill to address line 2. */
		billToAddressLine2?: string;
		/** Bill to city. */
		billToCity?: string;
		/** Bill to country. */
		billToCountry?: string;
		/** Bill to state. */
		billToState?: string;
		/** Bill to post code. */
		billToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		shortcutDimension1Code?: string;
		shortcutDimension2Code?: string;
		/** Specifies which currency the sales order uses. */
		currencyId?: string;
		/** The default currency code for the sales order. */
		currencyCode?: string;
		/** Specifies which payment term the sales order uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the sales order uses. */
		shipmentMethodId?: string;
		/** The salesperson code for the sales order. */
		salesperson?: string;
		/** Specifies whether partial shipping of items is preferred or not. */
		partialShipping?: boolean;
		/** The requested delivery date. */
		requestedDeliveryDate?: string;
		/** The sales order discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies the sales order's telephone number. */
		phoneNumber?: string;
		/** Specifies the sales order's email address. */
		email?: string;
	};
	'salesOrders.delete': {
		environment: string;
		companyId: string;
		salesOrderId: string;
		ifMatch: string;
	};
	'salesOrders.get': {
		environment: string;
		companyId: string;
		salesOrderId: string;
	};
	'salesOrders.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'salesOrders.shipAndInvoice': {
		environment: string;
		companyId: string;
		salesOrderId: string;
	};
	'salesOrders.update': {
		environment: string;
		companyId: string;
		salesOrderId: string;
		ifMatch: string;
		/** Specifies the number of the sales order. */
		number?: string;
		/** Specifies an external document number for the sales order. */
		externalDocumentNumber?: string;
		/** The order date. */
		orderDate?: string;
		/** The date that the sales order is posted. */
		postingDate?: string;
		/** The unique ID of customer. */
		customerId?: string;
		/** The customer's number. */
		customerNumber?: string;
		/** Bill to name. */
		billToName?: string;
		/** Bill to customer id. */
		billToCustomerId?: string;
		/** Bill to customer number. */
		billToCustomerNumber?: string;
		/** Ship to name. */
		shipToName?: string;
		/** Ship to contact. */
		shipToContact?: string;
		/** Sell to address line 1. */
		sellToAddressLine1?: string;
		/** Sell to address line 2. */
		sellToAddressLine2?: string;
		/** Sell to city. */
		sellToCity?: string;
		/** Sell to country. */
		sellToCountry?: string;
		/** Sell to state. */
		sellToState?: string;
		/** Sell to post code. */
		sellToPostCode?: string;
		/** Bill to address line 1. */
		billToAddressLine1?: string;
		/** Bill to address line 2. */
		billToAddressLine2?: string;
		/** Bill to city. */
		billToCity?: string;
		/** Bill to country. */
		billToCountry?: string;
		/** Bill to state. */
		billToState?: string;
		/** Bill to post code. */
		billToPostCode?: string;
		/** Ship to address line 1. */
		shipToAddressLine1?: string;
		/** Ship to address line 2. */
		shipToAddressLine2?: string;
		/** Ship to city. */
		shipToCity?: string;
		/** Ship to country. */
		shipToCountry?: string;
		/** Ship to state. */
		shipToState?: string;
		/** Ship to post code. */
		shipToPostCode?: string;
		shortcutDimension1Code?: string;
		shortcutDimension2Code?: string;
		/** Specifies which currency the sales order uses. */
		currencyId?: string;
		/** The default currency code for the sales order. */
		currencyCode?: string;
		/** Specifies which payment term the sales order uses. */
		paymentTermsId?: string;
		/** Specifies which shipment method the sales order uses. */
		shipmentMethodId?: string;
		/** The salesperson code for the sales order. */
		salesperson?: string;
		/** Specifies whether partial shipping of items is preferred or not. */
		partialShipping?: boolean;
		/** The requested delivery date. */
		requestedDeliveryDate?: string;
		/** The sales order discount amount. */
		discountAmount?: number;
		/** Specifies whether the discount is applied before tax. */
		discountAppliedBeforeTax?: boolean;
		/** Specifies the sales order's telephone number. */
		phoneNumber?: string;
		/** Specifies the sales order's email address. */
		email?: string;
	};
	'subscriptions.create': {
		environment: string;
		notificationUrl: string;
		resource: string;
		clientState: string;
	};
	'subscriptions.delete': {
		environment: string;
		subscriptionId: string;
		ifMatch: string;
	};
	'subscriptions.renew': {
		environment: string;
		subscriptionId: string;
		ifMatch: string;
	};
	'vendors.create': {
		environment: string;
		companyId: string;
		/** Specifies the number of the vendor. */
		number?: string;
		/** Specifies the vendor's name. This name will appear on all sales documents for the vendor. */
		displayName: string;
		/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
		addressLine1?: string;
		/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
		addressLine2?: string;
		/** Specifies the vendor's city. */
		city?: string;
		/** Specifies the vendor's state. */
		state?: string;
		/** Specifies the vendor's country. */
		country?: string;
		/** Specifies the vendor's postal code. */
		postalCode?: string;
		/** Specifies the vendor's telephone number. */
		phoneNumber?: string;
		/** Specifies the vendor's email address. */
		email?: string;
		/** Specifies the vendor's home page address. */
		website?: string;
		/** Specified the tax registration number of the vendor. */
		taxRegistrationNumber?: string;
		/** Specifies which currency the vendor uses. */
		currencyId?: string;
		/** The default currency code for the vendor. */
		currencyCode?: string;
		/** Specifies a 1099 code for the vendor. US only. */
		irs1099Code?: string;
		/** Specifies which payment term the vendor uses. */
		paymentTermsId?: string;
		/** Specifies which payment method the vendor uses. */
		paymentMethodId?: string;
		/** Specifies if the vendor or vendor is liable for sales tax. Set to **true** if the vendor is tax liable. */
		taxLiable?: boolean;
		/** Specifies which transactions with the customer can't be posted. It can be <Member Name=" ", "Payment" or "All". */
		blocked?: string;
	};
	'vendors.delete': {
		environment: string;
		companyId: string;
		vendorId: string;
		ifMatch: string;
	};
	'vendors.get': {
		environment: string;
		companyId: string;
		vendorId: string;
	};
	'vendors.list': {
		environment: string;
		companyId: string;
		filter?: string;
		select?: string;
		top?: number;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'vendors.update': {
		environment: string;
		companyId: string;
		vendorId: string;
		ifMatch: string;
		/** Specifies the number of the vendor. */
		number?: string;
		/** Specifies the vendor's name. This name will appear on all sales documents for the vendor. */
		displayName?: string;
		/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
		addressLine1?: string;
		/** Specifies the vendor's address. This address will appear on all sales documents for the vendor. */
		addressLine2?: string;
		/** Specifies the vendor's city. */
		city?: string;
		/** Specifies the vendor's state. */
		state?: string;
		/** Specifies the vendor's country. */
		country?: string;
		/** Specifies the vendor's postal code. */
		postalCode?: string;
		/** Specifies the vendor's telephone number. */
		phoneNumber?: string;
		/** Specifies the vendor's email address. */
		email?: string;
		/** Specifies the vendor's home page address. */
		website?: string;
		/** Specified the tax registration number of the vendor. */
		taxRegistrationNumber?: string;
		/** Specifies which currency the vendor uses. */
		currencyId?: string;
		/** The default currency code for the vendor. */
		currencyCode?: string;
		/** Specifies a 1099 code for the vendor. US only. */
		irs1099Code?: string;
		/** Specifies which payment term the vendor uses. */
		paymentTermsId?: string;
		/** Specifies which payment method the vendor uses. */
		paymentMethodId?: string;
		/** Specifies if the vendor or vendor is liable for sales tax. Set to **true** if the vendor is tax liable. */
		taxLiable?: boolean;
		/** Specifies which transactions with the customer can't be posted. It can be <Member Name=" ", "Payment" or "All". */
		blocked?: string;
	};
};

export type BusinessCentralOperationOutputs = {
	'companies.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralCompany> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'customers.create': BusinessCentralCustomer;
	'customers.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': BusinessCentralCustomer;
	'customers.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralCustomer> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'customers.update': BusinessCentralCustomer;
	'items.create': BusinessCentralItem;
	'items.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'items.get': BusinessCentralItem;
	'items.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralItem> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'items.update': BusinessCentralItem;
	'purchaseOrders.create': BusinessCentralPurchaseOrder;
	'purchaseOrders.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'purchaseOrders.get': BusinessCentralPurchaseOrder;
	'purchaseOrders.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralPurchaseOrder> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'purchaseOrders.update': BusinessCentralPurchaseOrder;
	'salesInvoices.create': BusinessCentralSalesInvoice;
	'salesInvoices.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoices.get': BusinessCentralSalesInvoice;
	'salesInvoices.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralSalesInvoice> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'salesInvoices.post': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoices.update': BusinessCentralSalesInvoice;
	'salesOrders.create': BusinessCentralSalesOrder;
	'salesOrders.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.get': BusinessCentralSalesOrder;
	'salesOrders.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralSalesOrder> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'salesOrders.shipAndInvoice': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'salesOrders.update': BusinessCentralSalesOrder;
	'subscriptions.create': {
		[key: string]: BusinessCentralJsonValue | undefined;
		subscriptionId?: string | null;
		notificationUrl?: string | null;
		resource?: string | null;
		expirationDateTime?: string | null;
		'@odata.etag'?: string | null;
	};
	'subscriptions.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.renew': {
		[key: string]: BusinessCentralJsonValue | undefined;
		subscriptionId?: string | null;
		notificationUrl?: string | null;
		resource?: string | null;
		expirationDateTime?: string | null;
		'@odata.etag'?: string | null;
	};
	'vendors.create': BusinessCentralVendor;
	'vendors.delete': {
		/** BusinessCentral accepted the call; it answered with no body. */
		success: true;
	};
	'vendors.get': BusinessCentralVendor;
	'vendors.list': {
		[key: string]: BusinessCentralJsonValue | undefined;
		value?: Array<BusinessCentralVendor> | null;
		'@odata.context'?: string | null;
		'@odata.nextLink'?: string | null;
	};
	'vendors.update': BusinessCentralVendor;
};
