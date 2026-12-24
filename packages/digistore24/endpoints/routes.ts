export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Inputs sent in the query string. Path inputs are named in `path`; the rest go in the body. */
	query: readonly string[];
	/** The input that is the whole body. */
	raw?: string;
	contentType?: 'application/json' | 'application/x-www-form-urlencoded';
	/** Values this operation always sends. */
	fixed?: Readonly<Record<string, unknown>>;
	/** The vendor documents an empty reply for this call. */
	empty?: boolean;
};

export const routes = {
	'purchases.addBalance': {
		method: 'POST',
		path: '/addBalanceToPurchase',
		riskLevel: 'destructive',
		description:
			'Add credit to a subscription or instalment order. The next payments are reduced by it.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'products.copy': {
		method: 'POST',
		path: '/copyProduct',
		riskLevel: 'destructive',
		description:
			'Copy a product, with changes in data. The copy can go on sale like the original; set is_active to N to prepare it first.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.logAccess': {
		method: 'POST',
		path: '/logMemberAccess',
		riskLevel: 'write',
		description:
			'Record that a buyer logged in and opened paid content. German refund rules rely on it, so send only real visits.',
		query: [],
		empty: true,
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.bill': {
		method: 'POST',
		path: '/createBillingOnDemand',
		riskLevel: 'destructive',
		description:
			'Charge a buyer for a further product, using the payment details of an earlier order. Needs the Billing on demand right.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'addons.create': {
		method: 'POST',
		path: '/createAddon',
		riskLevel: 'destructive',
		description:
			'Offer one product as an add-on of another, with its own price.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.changeAddons': {
		method: 'POST',
		path: '/createAddonChangePurchase',
		riskLevel: 'destructive',
		description:
			'Add or remove products on a running order and charge the difference. Needs the Billing on demand right.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'buyUrls.create': {
		method: 'POST',
		path: '/createBuyUrl',
		riskLevel: 'destructive',
		description:
			'Create an order link with prefilled buyer details, special prices or a voucher. Anyone with the link can buy at those terms.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'images.create': {
		method: 'POST',
		path: '/createImage',
		riskLevel: 'write',
		description: 'Copy an image from a public link into Digistore24.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'jointVentures.create': {
		method: 'POST',
		path: '/createJointVenture',
		riskLevel: 'destructive',
		description: "Give a partner a share of a product's sales.",
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'etickets.create': {
		method: 'POST',
		path: '/createEticket',
		riskLevel: 'destructive',
		description:
			"Issue free e-tickets to a person. Digistore24 doesn't say whether it emails them.",
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'account.requestFeature': {
		method: 'POST',
		path: '/createFeatureRequest',
		riskLevel: 'destructive',
		description:
			"Send a feature request to Digistore24's product team. At most 5 in 24 hours.",
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'paymentPlans.create': {
		method: 'POST',
		path: '/createPaymentplan',
		riskLevel: 'destructive',
		description:
			'Add a price to a product: one payment, instalments or a subscription. Buyers can choose it unless is_active is N.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'products.create': {
		method: 'POST',
		path: '/createProduct',
		riskLevel: 'destructive',
		description:
			'Create a product. It can go on sale once approved and active. Set is_active to N to prepare it first.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'productGroups.create': {
		method: 'POST',
		path: '/createProductGroup',
		riskLevel: 'write',
		description: 'Create a folder for organizing products.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'shipping.create': {
		method: 'POST',
		path: '/createShippingCostPolicy',
		riskLevel: 'destructive',
		description:
			'Create a shipping cost rule. It changes what buyers pay unless is_active is false.',
		query: [],
		contentType: 'application/json',
	},
	'conversionTools.createSocialProof': {
		method: 'POST',
		path: '/createSocialProofBubble',
		riskLevel: 'write',
		description:
			'Create a widget that shows recent purchases. Nothing shows until you place its code on a page.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'upgrades.create': {
		method: 'POST',
		path: '/createUpgrade',
		riskLevel: 'destructive',
		description:
			'Create an upgrade path buyers can take from one product to another.',
		query: [],
		contentType: 'application/json',
	},
	'upsells.createButton': {
		method: 'POST',
		path: '/createUpsellBuyButton',
		riskLevel: 'write',
		description:
			'Create a buy button for a thank-you page. Nothing shows until you place its code on a page.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.upgrade': {
		method: 'POST',
		path: '/createUpgradePurchase',
		riskLevel: 'destructive',
		description:
			'Upgrade an order and charge the buyer without asking them. Needs the Billing on demand right. Make sure the buyer agreed first.',
		query: [],
		contentType: 'application/json',
	},
	'vouchers.create': {
		method: 'POST',
		path: '/createVoucher',
		riskLevel: 'destructive',
		description: 'Create a discount code buyers can use.',
		query: [],
		contentType: 'application/json',
	},
	'marketplace.create': {
		method: 'POST',
		path: '/createMarketplaceEntry',
		riskLevel: 'write',
		description:
			"Prepare a marketplace entry for one of your products. It isn't listed until marketplace.requestApproval and Digistore24's review.",
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'buyUrls.delete': {
		method: 'DELETE',
		path: '/deleteBuyUrl',
		riskLevel: 'destructive',
		description: 'Delete a personal order link, so it stops working.',
		query: ['id'],
		empty: true,
	},
	'images.delete': {
		method: 'DELETE',
		path: '/deleteImage',
		riskLevel: 'destructive',
		description: 'Delete an image.',
		query: ['image_id'],
		empty: true,
	},
	'orderForms.delete': {
		method: 'DELETE',
		path: '/deleteOrderform',
		riskLevel: 'destructive',
		description: 'Delete an order form.',
		query: ['orderform_id'],
		empty: true,
	},
	'paymentPlans.delete': {
		method: 'DELETE',
		path: '/deletePaymentplan',
		riskLevel: 'destructive',
		description: "Delete a payment plan, so new buyers can't choose it.",
		query: ['paymentplan_id'],
		empty: true,
	},
	'products.delete': {
		method: 'DELETE',
		path: '/deleteProduct',
		riskLevel: 'destructive',
		description: 'Delete a product. It can no longer be sold.',
		query: ['product_id'],
		empty: true,
	},
	'productGroups.delete': {
		method: 'DELETE',
		path: '/deleteProductGroup',
		riskLevel: 'destructive',
		description: 'Delete a product folder.',
		query: ['product_group_id'],
		empty: true,
	},
	'shipping.delete': {
		method: 'DELETE',
		path: '/deleteShippingCostPolicy',
		riskLevel: 'destructive',
		description: 'Delete a shipping cost rule.',
		query: ['policy_id'],
		empty: true,
	},
	'upgrades.delete': {
		method: 'DELETE',
		path: '/deleteUpgrade',
		riskLevel: 'destructive',
		description: 'Delete an upgrade path.',
		query: ['upgrade_id'],
		empty: true,
	},
	'upsells.deleteAll': {
		method: 'DELETE',
		path: '/deleteUpsells',
		riskLevel: 'destructive',
		description: 'Remove every upsell shown after a product.',
		query: ['product_id'],
	},
	'vouchers.delete': {
		method: 'DELETE',
		path: '/deleteVoucher',
		riskLevel: 'destructive',
		description: 'Delete a voucher, so its code stops working.',
		query: ['code'],
		empty: true,
	},
	'marketplace.delete': {
		method: 'POST',
		path: '/deleteMarketplaceEntry',
		riskLevel: 'destructive',
		description: 'Delete a marketplace entry.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'affiliates.getCommission': {
		method: 'GET',
		path: '/getAffiliateCommission',
		riskLevel: 'read',
		description:
			"Get an affiliate's commission for some or all of your products.",
		query: ['affiliate_id', 'product_ids'],
	},
	'buyers.get': {
		method: 'GET',
		path: '/getBuyer',
		riskLevel: 'read',
		description: "Get one buyer's contact details.",
		query: ['buyer_id'],
	},
	'deliveries.get': {
		method: 'GET',
		path: '/getDelivery',
		riskLevel: 'read',
		description: 'Get one delivery with address, items and tracking.',
		query: ['delivery_id'],
	},
	'deliveries.setInProgress': {
		method: 'GET',
		path: '/getDelivery',
		riskLevel: 'write',
		description:
			'Mark a delivery as in progress, so others know it is being handled. Check is_set_in_progress in the reply.',
		query: ['delivery_id', 'set_in_progress'],
		fixed: { set_in_progress: true },
	},
	'etickets.get': {
		method: 'GET',
		path: '/getEticket',
		riskLevel: 'read',
		description: 'Get one e-ticket with its download link.',
		query: ['eticket_id'],
	},
	'etickets.getSettings': {
		method: 'GET',
		path: '/getEticketSettings',
		riskLevel: 'read',
		description:
			'List the owners, templates and places you can use for e-tickets.',
		query: [],
	},
	'account.getSettings': {
		method: 'GET',
		path: '/getGlobalSettings',
		riskLevel: 'read',
		description:
			'Get the allowed image types and other fixed values used by other calls.',
		query: [],
	},
	'images.get': {
		method: 'GET',
		path: '/getImage',
		riskLevel: 'read',
		description: 'Get one image with its link.',
		query: ['image_id'],
	},
	'marketplace.get': {
		method: 'GET',
		path: '/getMarketplaceEntry',
		riskLevel: 'read',
		description: 'Get one marketplace entry with its approval status.',
		query: ['entry_id'],
	},
	'serviceProofs.get': {
		method: 'GET',
		path: '/getServiceProofRequest',
		riskLevel: 'read',
		description: 'Get one request to prove a delivered service.',
		query: ['service_proof_id'],
	},
	'orderForms.get': {
		method: 'GET',
		path: '/getOrderform',
		riskLevel: 'read',
		description: 'Get one order form with its settings.',
		query: ['orderform_id'],
	},
	'orderForms.getOptions': {
		method: 'GET',
		path: '/getOrderformMetas',
		riskLevel: 'read',
		description: 'List the allowed values for order form settings.',
		query: [],
	},
	'products.get': {
		method: 'GET',
		path: '/getProduct',
		riskLevel: 'read',
		description: 'Get one product with its texts, links, settings and images.',
		query: ['product_id'],
	},
	'products.listAddons': {
		method: 'GET',
		path: '/getProductAddons',
		riskLevel: 'read',
		description: 'List the add-ons sold with a product.',
		query: ['product_id', 'active_only'],
	},
	'products.listSplitTests': {
		method: 'GET',
		path: '/getSplittests',
		riskLevel: 'read',
		description: 'List the split tests of a product.',
		query: ['product_id', 'position', 'show_paused'],
	},
	'productGroups.get': {
		method: 'GET',
		path: '/getProductGroup',
		riskLevel: 'read',
		description: 'Get one product folder.',
		query: ['product_group_id'],
	},
	'shipping.get': {
		method: 'GET',
		path: '/getShippingCostPolicy',
		riskLevel: 'read',
		description: 'Get one shipping cost rule.',
		query: ['policy_id'],
	},
	'purchases.get': {
		method: 'GET',
		path: '/getPurchase',
		riskLevel: 'read',
		description:
			'Get one or more orders with payments, items, buyer and billing status. Several comma-separated IDs return an object keyed by ID.',
		query: ['purchase_id'],
	},
	'purchases.getAffiliateInvite': {
		method: 'GET',
		path: '/getCustomerToAffiliateBuyerDetails',
		riskLevel: 'read',
		description:
			"Get the buyer's invitation to the customer-to-affiliate program for an order.",
		query: ['purchase_id'],
	},
	'purchases.getTracking': {
		method: 'GET',
		path: '/getPurchaseTracking',
		riskLevel: 'read',
		description:
			'Get the affiliate and campaign tracking data of one or more orders.',
		query: ['purchase_id'],
	},
	'purchases.listDownloads': {
		method: 'GET',
		path: '/getPurchaseDownloads',
		riskLevel: 'read',
		description:
			'List the download links of one or more orders and how often they were used.',
		query: ['purchase_id'],
	},
	'affiliates.getReferrer': {
		method: 'GET',
		path: '/getReferringAffiliate',
		riskLevel: 'read',
		description: 'See who referred an affiliate.',
		query: ['affiliate_id'],
	},
	'upgrades.getSmart': {
		method: 'GET',
		path: '/getSmartupgrade',
		riskLevel: 'read',
		description:
			'Get one smart upgrade widget, and with purchase_id what it offers that buyer.',
		query: ['smartupgrade_id', 'purchase_id'],
	},
	'upgrades.get': {
		method: 'GET',
		path: '/getUpgrade',
		riskLevel: 'read',
		description:
			'Get one upgrade path. With order_ids it also says which orders can use it.',
		query: ['upgrade_id', 'order_ids'],
	},
	'upsells.get': {
		method: 'GET',
		path: '/getUpsells',
		riskLevel: 'read',
		description: 'Get the upsells shown after a product, by position.',
		query: ['product_id'],
	},
	'account.me': {
		method: 'GET',
		path: '/getUserInfo',
		riskLevel: 'read',
		description:
			'Get the ID, name and roles of the account the API key belongs to.',
		query: [],
	},
	'vouchers.get': {
		method: 'GET',
		path: '/getVoucher',
		riskLevel: 'read',
		description: 'Get one voucher by its code.',
		query: ['code'],
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/ipnDelete',
		riskLevel: 'destructive',
		description:
			'Delete an IPN connection by its domain_id. Notifications to it stop.',
		query: ['domain_id'],
		empty: true,
	},
	'webhooks.get': {
		method: 'GET',
		path: '/ipnInfo',
		riskLevel: 'read',
		description:
			'Get the settings of an IPN (webhook) connection made through the API. Its password is left out.',
		query: ['domain_id'],
	},
	'webhooks.create': {
		method: 'POST',
		path: '/ipnSetup',
		riskLevel: 'destructive',
		description:
			'Create or replace the IPN connection with this domain_id. Digistore24 then posts order data to ipn_url.',
		query: [],
		empty: true,
		contentType: 'application/json',
	},
	'account.listAccess': {
		method: 'GET',
		path: '/listAccountAccess',
		riskLevel: 'read',
		description:
			'List which accounts can access yours, and which ones you can access.',
		query: [],
	},
	'buyers.list': {
		method: 'GET',
		path: '/listBuyers',
		riskLevel: 'read',
		description: 'List your buyers with contact details.',
		query: ['page_no', 'page_size'],
	},
	'buyUrls.list': {
		method: 'GET',
		path: '/listBuyUrls',
		riskLevel: 'read',
		description: 'List the personal order links you have created.',
		query: [],
	},
	'affiliates.listCommissions': {
		method: 'GET',
		path: '/listCommissions',
		riskLevel: 'read',
		description: 'List commissions earned or paid, by date, type or order.',
		query: [
			'from',
			'to',
			'page_no',
			'page_size',
			'transaction_type',
			'commission_type',
			'purchase_id',
		],
	},
	'conversionTools.list': {
		method: 'GET',
		path: '/listConversionTools',
		riskLevel: 'read',
		description:
			'List conversion tools of the given types: smartupgrade, socialproof_box, socialproof_bubble, countdown.',
		query: ['type'],
	},
	'reference.listCountries': {
		method: 'GET',
		path: '/listCountries',
		riskLevel: 'read',
		description: 'List the countries Digistore24 supports, with their codes.',
		query: [],
	},
	'reference.listCurrencies': {
		method: 'GET',
		path: '/listCurrencies',
		riskLevel: 'read',
		description:
			'List currencies with their lowest and highest price, and exchange rates with convert_to.',
		query: ['convert_to'],
	},
	'etickets.listLocations': {
		method: 'GET',
		path: '/listEticketLocations',
		riskLevel: 'read',
		description: 'List event places.',
		query: [],
	},
	'orderForms.listCustomRecords': {
		method: 'GET',
		path: '/listCustomFormRecords',
		riskLevel: 'read',
		description:
			'List what buyers entered in custom forms, for all orders or one.',
		query: ['purchase_id'],
	},
	'etickets.listTemplates': {
		method: 'GET',
		path: '/listEticketTemplates',
		riskLevel: 'read',
		description: 'List e-ticket templates.',
		query: [],
	},
	'serviceProofs.list': {
		method: 'GET',
		path: '/listServiceProofRequests',
		riskLevel: 'read',
		description: 'List requests to prove that a service was delivered.',
		query: ['search'],
	},
	'deliveries.list': {
		method: 'GET',
		path: '/listDeliveries',
		riskLevel: 'read',
		description: 'List deliveries, filtered by order, status or date.',
		query: ['search'],
	},
	'etickets.list': {
		method: 'GET',
		path: '/listEtickets',
		riskLevel: 'read',
		description:
			'List e-tickets, filtered by order, buyer, event place or date.',
		query: ['search'],
	},
	'images.list': {
		method: 'GET',
		path: '/listImages',
		riskLevel: 'read',
		description: 'List your images of one usage type, such as product.',
		query: ['usage_type'],
	},
	'invoices.list': {
		method: 'GET',
		path: '/listInvoices',
		riskLevel: 'read',
		description: 'List the invoices of an order with their links.',
		query: ['purchase_id'],
	},
	'marketplace.list': {
		method: 'GET',
		path: '/listMarketplaceEntries',
		riskLevel: 'read',
		description: 'List your marketplace entries.',
		query: ['sort_by'],
	},
	'orderForms.list': {
		method: 'GET',
		path: '/listOrderforms',
		riskLevel: 'read',
		description: 'List your order forms.',
		query: [],
	},
	'purchases.listByEmail': {
		method: 'GET',
		path: '/listPurchasesOfEmail',
		riskLevel: 'read',
		description: "List the orders of one buyer's email address.",
		query: ['email', 'limit'],
	},
	'paymentPlans.list': {
		method: 'GET',
		path: '/listPaymentPlans',
		riskLevel: 'read',
		description: 'List the payment plans of a product.',
		query: ['product_id'],
	},
	'payouts.list': {
		method: 'GET',
		path: '/listPayouts',
		riskLevel: 'read',
		description: 'List payouts made to you.',
		query: [],
	},
	'productGroups.list': {
		method: 'GET',
		path: '/listProductGroups',
		riskLevel: 'read',
		description: 'List your product folders.',
		query: [],
	},
	'shipping.list': {
		method: 'GET',
		path: '/listShippingCostPolicies',
		riskLevel: 'read',
		description: 'List your shipping cost rules.',
		query: [],
	},
	'products.list': {
		method: 'GET',
		path: '/listProducts',
		riskLevel: 'read',
		description:
			'List your products. Digistore24 may return them as a list or under products.',
		query: ['sort_by', 'show_deleted', 'merchant_id'],
	},
	'products.listTypes': {
		method: 'GET',
		path: '/listProductTypes',
		riskLevel: 'read',
		description: 'List the product types you can use for a new product.',
		query: [],
	},
	'purchases.list': {
		method: 'GET',
		path: '/listPurchases',
		riskLevel: 'read',
		description:
			'List your orders, including those you earn a commission on. Without from, only the last 24 hours. Filter by buyer, product, status or affiliate in search.',
		query: [
			'from',
			'to',
			'search',
			'sort_by',
			'sort_order',
			'load_transactions',
			'page_no',
			'page_size',
			'merchant_id',
		],
	},
	'rebilling.listStatusChanges': {
		method: 'GET',
		path: '/listRebillingStatusChanges',
		riskLevel: 'read',
		description:
			'List subscriptions whose payments started or stopped in a period.',
		query: ['from', 'to', 'page_no', 'page_size'],
	},
	'upgrades.listSmart': {
		method: 'GET',
		path: '/listSmartUpgrades',
		riskLevel: 'read',
		description: 'List your smart upgrade widgets.',
		query: [],
	},
	'transactions.list': {
		method: 'GET',
		path: '/listTransactions',
		riskLevel: 'read',
		description:
			'List payments, refunds and chargebacks. Without from, only the last 24 hours.',
		query: [
			'from',
			'to',
			'search',
			'sort_by',
			'sort_order',
			'page_no',
			'page_size',
		],
	},
	'upgrades.list': {
		method: 'GET',
		path: '/listUpgrades',
		riskLevel: 'read',
		description: 'List the upgrade paths between your products.',
		query: [],
	},
	'vouchers.list': {
		method: 'GET',
		path: '/listVouchers',
		riskLevel: 'read',
		description: 'List your voucher codes.',
		query: [],
	},
	'affiliates.getForEmail': {
		method: 'GET',
		path: '/getAffiliateForEmail',
		riskLevel: 'read',
		description: 'See which affiliate an email address is assigned to.',
		query: ['email'],
	},
	'purchases.chargeRebilling': {
		method: 'POST',
		path: '/createRebillingPayment',
		riskLevel: 'destructive',
		description:
			'Charge the next payment of an order now. Needs the Billing on demand right and a payment plan billed by trigger.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'account.ping': {
		method: 'GET',
		path: '/ping',
		riskLevel: 'read',
		description: "Check the connection and read Digistore24's server time.",
		query: [],
	},
	'purchases.refundPart': {
		method: 'POST',
		path: '/refundPartially',
		riskLevel: 'destructive',
		description:
			'Refund part of a payment. It counts as a discount, and the order status stays the same.',
		query: [],
		empty: true,
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.refund': {
		method: 'POST',
		path: '/refundPurchase',
		riskLevel: 'destructive',
		description:
			'Refund every payment of an order that may be refunded. force true tries even when the refund policy says no.',
		query: [],
		empty: true,
		contentType: 'application/x-www-form-urlencoded',
	},
	'transactions.refund': {
		method: 'POST',
		path: '/refundTransaction',
		riskLevel: 'destructive',
		description:
			'Refund one payment of an order. force true tries even when the refund policy says no.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'affiliates.getTrackingScript': {
		method: 'GET',
		path: '/renderJsTrackingCode',
		riskLevel: 'read',
		description:
			'Get a script for your landing page that stores the current affiliate and campaign in form fields.',
		query: [
			'affiliate_input',
			'campaignkey_input',
			'trackingkey_input',
			'callback',
		],
	},
	'transactions.reportFraud': {
		method: 'POST',
		path: '/reportFraud',
		riskLevel: 'destructive',
		description:
			'Report the buyer or the affiliate of a payment to Digistore24 as fraud.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'marketplace.requestApproval': {
		method: 'POST',
		path: '/requestMarketplaceEntryApproval',
		riskLevel: 'destructive',
		description:
			'Send a marketplace entry to Digistore24 for review. It is listed publicly once approved.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'invoices.resend': {
		method: 'POST',
		path: '/resendInvoiceMail',
		riskLevel: 'destructive',
		description: 'Email all invoices of an order to the buyer again.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.resendConfirmation': {
		method: 'POST',
		path: '/resendPurchaseConfirmationMail',
		riskLevel: 'destructive',
		description: 'Email the order confirmation to the buyer again.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'affiliates.setForEmail': {
		method: 'POST',
		path: '/setAffiliateForEmail',
		riskLevel: 'destructive',
		description:
			'Assign an email address to an affiliate, who then earns the commission on its orders.',
		query: [],
		empty: true,
		contentType: 'application/x-www-form-urlencoded',
	},
	'affiliates.setReferrer': {
		method: 'POST',
		path: '/setReferringAffiliate',
		riskLevel: 'destructive',
		description: 'Set who referred an affiliate and what they earn for it.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'purchases.startRebilling': {
		method: 'POST',
		path: '/startRebilling',
		riskLevel: 'destructive',
		description:
			'Resume stopped payments, so the buyer is charged again. Check modified and note in the reply.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'affiliates.getTopList': {
		method: 'GET',
		path: '/statsAffiliateToplist',
		riskLevel: 'read',
		description: 'Rank your affiliates by sales in a period.',
		query: ['from', 'to', 'affiliate', 'currency'],
	},
	'stats.getClicksAndEarnings': {
		method: 'GET',
		path: '/statsClicksAndEarningsByDateAndCampaignKey',
		riskLevel: 'read',
		description: 'Get clicks and earnings by date and campaign key.',
		query: [
			'from',
			'to',
			'interval',
			'viewRole',
			'dateType',
			'currency',
			'convertCurrencies',
		],
	},
	'stats.getDailyAmounts': {
		method: 'GET',
		path: '/statsDailyAmounts',
		riskLevel: 'read',
		description: 'Get sales amounts per day.',
		query: ['from', 'to'],
	},
	'payouts.getExpected': {
		method: 'GET',
		path: '/statsExpectedPayouts',
		riskLevel: 'read',
		description: 'See the payouts you can expect, with dates and amounts.',
		query: ['api_version'],
	},
	'marketplace.getStats': {
		method: 'GET',
		path: '/statsMarketplace',
		riskLevel: 'read',
		description: 'Get sales figures of your marketplace entries.',
		query: ['language'],
	},
	'stats.getSales': {
		method: 'GET',
		path: '/statsSales',
		riskLevel: 'read',
		description: 'Get sales figures by day, week, month, quarter or year.',
		query: ['period', 'from', 'to'],
	},
	'stats.getSummary': {
		method: 'GET',
		path: '/statsSalesSummary',
		riskLevel: 'read',
		description:
			"Get today's, this month's and this year's sales in one reply.",
		query: [],
	},
	'purchases.stopRebilling': {
		method: 'POST',
		path: '/stopRebilling',
		riskLevel: 'destructive',
		description:
			'Stop the recurring payments of a subscription or instalment order.',
		query: [],
		contentType: 'application/x-www-form-urlencoded',
	},
	'addons.update': {
		method: 'PUT',
		path: '/updateAddon',
		riskLevel: 'destructive',
		description:
			"Change an add-on's price, quantity rules or whether buyers can choose it.",
		query: ['addon_id'],
		contentType: 'application/json',
	},
	'affiliates.setCommission': {
		method: 'PUT',
		path: '/updateAffiliateCommission',
		riskLevel: 'destructive',
		description:
			'Change an affiliate\'s commission or approval for your products. With product_ids "all" it covers every product.',
		query: ['affiliate_id', 'product_ids'],
		contentType: 'application/json',
	},
	'buyers.update': {
		method: 'PUT',
		path: '/updateBuyer',
		riskLevel: 'destructive',
		description:
			"Change a buyer's contact details. A new email address changes where Digistore24 sends their order emails.",
		query: ['buyer_id'],
		contentType: 'application/json',
	},
	'deliveries.update': {
		method: 'PUT',
		path: '/updateDelivery',
		riskLevel: 'destructive',
		description:
			"Change a delivery's status, quantity or tracking. notify_via_email true emails the buyer.",
		query: ['delivery_id', 'notify_via_email'],
		contentType: 'application/json',
	},
	'jointVentures.update': {
		method: 'PUT',
		path: '/updateJointVenture',
		riskLevel: 'destructive',
		description: "Change a partner's share, rights or approval.",
		query: ['joint_venture_id'],
		contentType: 'application/json',
	},
	'orderForms.update': {
		method: 'PUT',
		path: '/updateOrderform',
		riskLevel: 'destructive',
		description:
			'Change a live order form: texts, layout, scripts and upsells.',
		query: ['orderform_id'],
		contentType: 'application/json',
	},
	'paymentPlans.update': {
		method: 'PUT',
		path: '/updatePaymentplan',
		riskLevel: 'destructive',
		description:
			"Change a payment plan's price, billing or whether buyers can choose it.",
		query: ['paymentplan_id'],
		contentType: 'application/json',
	},
	'products.update': {
		method: 'PUT',
		path: '/updateProduct',
		riskLevel: 'destructive',
		description:
			"Change a product's texts, links, prices, affiliate terms, approval or whether it is on sale.",
		query: ['product_id'],
		contentType: 'application/json',
	},
	'products.editTexts': {
		method: 'PUT',
		path: '/updateProduct',
		riskLevel: 'write',
		description:
			"Change a product's names, descriptions, access instructions or notes. Price, links and whether it is on sale stay as they are.",
		query: ['product_id'],
		contentType: 'application/json',
	},
	'productGroups.update': {
		method: 'PUT',
		path: '/updateProductGroup',
		riskLevel: 'write',
		description: 'Rename or reorder a product folder.',
		query: ['product_group_id'],
		contentType: 'application/json',
	},
	'purchases.update': {
		method: 'PUT',
		path: '/updatePurchase',
		riskLevel: 'destructive',
		description:
			"Change an order's tracking or custom value, unlock its invoices, or move its next payment date.",
		query: ['purchase_id'],
		contentType: 'application/json',
	},
	'serviceProofs.answer': {
		method: 'PUT',
		path: '/updateServiceProofRequest',
		riskLevel: 'destructive',
		description:
			'Answer a proof request: send proof that the service was delivered, or accept the refund with exec_refund.',
		query: ['service_proof_id'],
		contentType: 'application/json',
	},
	'shipping.update': {
		method: 'PUT',
		path: '/updateShippingCostPolicy',
		riskLevel: 'destructive',
		description: 'Change a shipping cost rule, and so what buyers pay.',
		query: ['policy_id'],
		contentType: 'application/json',
	},
	'conversionTools.updateSocialProof': {
		method: 'PUT',
		path: '/updateSocialProofBubble',
		riskLevel: 'destructive',
		description:
			'Change a social proof widget that may already be on your pages.',
		query: ['social_proof_id'],
		contentType: 'application/json',
	},
	'upsells.replace': {
		method: 'PUT',
		path: '/updateUpsells',
		riskLevel: 'destructive',
		description:
			'Replace the upsells shown after a product. Positions you leave out are removed.',
		query: ['product_id'],
		raw: 'positions',
		contentType: 'application/json',
	},
	'upsells.updateButton': {
		method: 'PUT',
		path: '/updateUpsellBuyButton',
		riskLevel: 'destructive',
		description: 'Change a buy button that may already be on your pages.',
		query: ['upsell_buy_button_id'],
		contentType: 'application/json',
	},
	'vouchers.update': {
		method: 'PUT',
		path: '/updateVoucher',
		riskLevel: 'destructive',
		description:
			"Change a voucher's discount, products, dates or remaining uses. Its code stays the same.",
		query: ['code'],
		contentType: 'application/json',
	},
	'products.setLegalDetails': {
		method: 'PUT',
		path: '/{productId}/legal-requirements',
		riskLevel: 'destructive',
		description:
			"Replace a product's legal details, such as manufacturer address and safety information, which buyers see. Printed books need the manufacturer's address; other goods need safety information too.",
		query: [],
		contentType: 'application/json',
	},
	'products.listDeliverableTypes': {
		method: 'GET',
		path: '/deliverable-types',
		riskLevel: 'read',
		description:
			"List the deliverable types used in a product's legal details.",
		query: [],
	},
	'affiliates.validate': {
		method: 'GET',
		path: '/validateAffiliate',
		riskLevel: 'read',
		description:
			'Check whether an affiliate name exists and may promote your products.',
		query: ['affiliate_name', 'product_ids'],
	},
	'vouchers.validate': {
		method: 'GET',
		path: '/validateCouponCode',
		riskLevel: 'read',
		description:
			'Check whether a prepaid coupon code is valid and how much is left on it.',
		query: ['code'],
	},
	'etickets.validate': {
		method: 'GET',
		path: '/validateEticket',
		riskLevel: 'read',
		description:
			"Check whether an e-ticket is valid for a place and date. It doesn't mark the ticket as used.",
		query: ['eticket_id', 'template_id', 'location_id', 'date', 'seperator'],
	},
	'licenses.validate': {
		method: 'GET',
		path: '/validateLicenseKey',
		riskLevel: 'read',
		description:
			'Check a license key against an order, with its payment status.',
		query: ['purchase_id', 'license_key'],
	},
	'account.getOnboardingStatus': {
		method: 'GET',
		path: '/getOnboardingAccountStatus',
		riskLevel: 'read',
		description:
			'See whether your vendor account has a verified email, payout method, tax details and seller contract.',
		query: ['data'],
	},
} as const satisfies Record<string, Route>;
