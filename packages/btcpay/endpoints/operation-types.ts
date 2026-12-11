// Generated from BTCPay Server's OpenAPI spec (https://docs.btcpayserver.org/API/Greenfield/v1/swagger.json (BTCPay Server Greenfield API, 2.4),
// fetched 2026-12-10); btcpay-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type BtcpayJsonValue =
	| null
	| boolean
	| number
	| string
	| BtcpayJsonValue[]
	| { [key: string]: BtcpayJsonValue | undefined };

export const BTCPAY_OPERATION_IDS = [
	'apiKeys.create',
	'apiKeys.createForUser',
	'apiKeys.getCurrent',
	'apiKeys.revoke',
	'apiKeys.revokeCurrent',
	'apiKeys.revokeForUser',
	'apps.createCrowdfund',
	'apps.createPointOfSale',
	'apps.delete',
	'apps.deleteItemImage',
	'apps.get',
	'apps.getCrowdfund',
	'apps.getPointOfSale',
	'apps.getSales',
	'apps.getTopItems',
	'apps.list',
	'apps.listForStore',
	'apps.updateCrowdfund',
	'apps.updatePointOfSale',
	'apps.uploadItemImage',
	'files.delete',
	'files.get',
	'files.list',
	'files.upload',
	'invitations.accept',
	'invitations.decline',
	'invitations.get',
	'invoices.activatePaymentMethod',
	'invoices.archive',
	'invoices.create',
	'invoices.get',
	'invoices.getRefundTriggerData',
	'invoices.list',
	'invoices.listPaymentMethods',
	'invoices.markStatus',
	'invoices.refund',
	'invoices.unarchive',
	'invoices.update',
	'lightningAddresses.delete',
	'lightningAddresses.get',
	'lightningAddresses.list',
	'lightningAddresses.upsert',
	'notifications.delete',
	'notifications.get',
	'notifications.getSettings',
	'notifications.list',
	'notifications.update',
	'notifications.updateSettings',
	'offerings.create',
	'offerings.createPlan',
	'offerings.get',
	'offerings.getPlan',
	'offerings.list',
	'offerings.update',
	'offerings.updatePlan',
	'paymentMethods.delete',
	'paymentMethods.get',
	'paymentMethods.list',
	'paymentMethods.previewAddresses',
	'paymentMethods.previewProposedAddresses',
	'paymentMethods.update',
	'paymentRequests.archive',
	'paymentRequests.create',
	'paymentRequests.createInvoice',
	'paymentRequests.get',
	'paymentRequests.list',
	'paymentRequests.update',
	'payoutProcessors.getLightning',
	'payoutProcessors.getOnChain',
	'payoutProcessors.list',
	'payoutProcessors.listForStore',
	'payoutProcessors.listLightning',
	'payoutProcessors.listOnChain',
	'payoutProcessors.remove',
	'payoutProcessors.updateLightning',
	'payoutProcessors.updateOnChain',
	'payoutProcessors.updateOnChainForStore',
	'payouts.approve',
	'payouts.cancel',
	'payouts.create',
	'payouts.get',
	'payouts.list',
	'payouts.mark',
	'payouts.markPaid',
	'planCheckouts.create',
	'planCheckouts.get',
	'planCheckouts.proceed',
	'pullPayments.archive',
	'pullPayments.create',
	'pullPayments.createPayout',
	'pullPayments.get',
	'pullPayments.getLnurl',
	'pullPayments.getPayout',
	'pullPayments.list',
	'pullPayments.listPayouts',
	'reports.list',
	'reports.run',
	'server.getEmailSettings',
	'server.getHealth',
	'server.getInfo',
	'server.listLanguages',
	'server.listPermissions',
	'server.listRateSources',
	'server.listRoles',
	'server.updateEmailSettings',
	'serverLightning.connectToNode',
	'serverLightning.createInvoice',
	'serverLightning.getBalance',
	'serverLightning.getDepositAddress',
	'serverLightning.getHistogram',
	'serverLightning.getInfo',
	'serverLightning.getInvoice',
	'serverLightning.getPayment',
	'serverLightning.listChannels',
	'serverLightning.listInvoices',
	'serverLightning.listPayments',
	'serverLightning.openChannel',
	'serverLightning.payInvoice',
	'storeLightning.connectToNode',
	'storeLightning.createInvoice',
	'storeLightning.getBalance',
	'storeLightning.getDepositAddress',
	'storeLightning.getHistogram',
	'storeLightning.getInfo',
	'storeLightning.getInvoice',
	'storeLightning.getPayment',
	'storeLightning.listChannels',
	'storeLightning.listInvoices',
	'storeLightning.listPayments',
	'storeLightning.openChannel',
	'storeLightning.payInvoice',
	'storeUsers.add',
	'storeUsers.cancelInvitation',
	'storeUsers.list',
	'storeUsers.listInvitations',
	'storeUsers.remove',
	'storeUsers.resendInvitation',
	'storeUsers.update',
	'storeUsers.updateRole',
	'stores.create',
	'stores.delete',
	'stores.deleteLogo',
	'stores.get',
	'stores.getEmailSettings',
	'stores.getRateConfiguration',
	'stores.getRates',
	'stores.list',
	'stores.listRoles',
	'stores.previewRateConfiguration',
	'stores.sendEmail',
	'stores.update',
	'stores.updateEmailSettings',
	'stores.updateRateConfiguration',
	'stores.uploadLogo',
	'subscriberPortal.createSession',
	'subscriberPortal.getSession',
	'subscribers.delete',
	'subscribers.get',
	'subscribers.getCredit',
	'subscribers.suspend',
	'subscribers.unsuspend',
	'subscribers.updateCredit',
	'subscribers.updateDates',
	'users.create',
	'users.delete',
	'users.deleteCurrent',
	'users.deleteCurrentPicture',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.setApproval',
	'users.setLock',
	'users.updateCurrent',
	'users.uploadCurrentPicture',
	'wallet.broadcastTransaction',
	'wallet.createTransaction',
	'wallet.deleteObject',
	'wallet.deleteObjectLink',
	'wallet.getAddress',
	'wallet.getFeeRate',
	'wallet.getHistogram',
	'wallet.getObject',
	'wallet.getOverview',
	'wallet.getTransaction',
	'wallet.listObjects',
	'wallet.listTransactions',
	'wallet.listUtxos',
	'wallet.unreserveAddress',
	'wallet.updateTransaction',
	'wallet.upsertObject',
	'wallet.upsertObjectLink',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getDelivery',
	'webhooks.getDeliveryRequest',
	'webhooks.list',
	'webhooks.listDeliveries',
	'webhooks.redeliver',
	'webhooks.update',
] as const;

export type BtcpayOperationId = (typeof BTCPAY_OPERATION_IDS)[number];

export type BtcpayCheckoutOptionsInput = {
	speedPolicy?: BtcpaySpeedPolicyInput | null;
	/** A specific set of payment methods to use for this invoice (ie. BTC, BTC-LightningNetwork). By default, select all payment methods enabled in the store. */
	paymentMethods?: Array<string> | null;
	/** Default payment type for the invoice (e.g., BTC, BTC-LightningNetwork). Default payment method set for the store is used if this parameter is not specified. */
	defaultPaymentMethod?: BtcpayPaymentMethodIdInput | null;
	/** If true, payment methods are enabled individually upon user interaction in the invoice. Default to store's settings' */
	lazyPaymentMethods?: boolean | null;
	/** The number of minutes after which an invoice becomes expired. Defaults to the store's settings. (The default store settings is 15) */
	expirationMinutes?: BtcpayTimeSpanMinutesInput | null;
	/** The number of minutes after an invoice expired after which BTCPay Server still watches for incoming payments. Defaults to the store's settings. (The default store settings is 1440, 1 day) */
	monitoringMinutes?: BtcpayTimeSpanMinutesInput | null;
	/** A percentage determining whether to count the invoice as paid when the invoice is paid within the specified margin of error. Defaults to the store's settings. (The default store settings is 0) */
	paymentTolerance?: number | null;
	/** When the customer has paid the invoice, the absolute HTTP or HTTPS URL where the customer will be redirected when clicking on the `return to store` button. You can use placeholders `{InvoiceId}` or `{OrderId}` in the URL, BTCPay Server will replace those with this invoice `id` or… */
	redirectURL?: string | null;
	/** When the customer has paid the invoice, and a `redirectURL` is set, the checkout is redirected to `redirectURL` automatically if `redirectAutomatically` is true. Defaults to the store's settings. (The default store settings is false) */
	redirectAutomatically?: boolean | null;
	/** The language code (eg. en-US, en, fr-FR...) of the language presented to your customer in the checkout page. BTCPay Server tries to match the best language available. If null or not set, will fallback on the store's default language. You can see the list of language codes with [this… */
	defaultLanguage?: string | null;
};

export type BtcpayCreateOnChainTransactionRequestDestinationInput = {
	/** A wallet address or a BIP21 payment link */
	destination?: string;
	/** The amount to send. If `destination` is a BIP21 link, the amount must be the same or null. */
	amount?: string | null;
	/** Whether to subtract the transaction fee from the provided amount. This makes the receiver receive less, or in other words: he or she pays the transaction fee. Also useful if you want to clear out your wallet. Must be false if `destination` is a BIP21 link */
	subtractFromAmount?: boolean;
};

/** Flexible identifier for selecting a customer. Supports: customer ID (e.g., `cust_abc123`), an email (e.g., `user@example.com`), or a key/value identity (e.g., `Email:user@example.com`). */
export type BtcpayCustomerSelectorInput = string;

/** Represents a feature that can be included in an offering or plan. */
export type BtcpayFeatureModelInput = {
	/** Unique identifier of the feature. */
	id: string;
	/** Short description of the feature. */
	description: string;
};

/** The invoice ID */
export type BtcpayInvoiceIdInput = string;

/** Additional information around the invoice that can be supplied. The mentioned properties are all optional and you can introduce any json format you wish. See [BTCPay Server's documentation](https://docs.btcpayserver.org/Developers/api/invoice-metadata/) for more information. */
export type BtcpayInvoiceMetadataInput = {
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerName?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerEmail?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerCountry?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerZip?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerState?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerCity?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerAddress1?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerAddress2?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerPhone?: string | null;
	/** When using the Point of Sale (except in keypad or cart view), this field is set to the item description of the purchased item. This information is included in the CSV invoice export feature and appears in the invoice details view. */
	itemDesc?: string | null;
	/** When using the Point of Sale (except in keypad or cart view), this field is set to the item code of the purchased item. This information is included in the CSV invoice export feature and appears in the invoice details view. */
	itemCode?: string | null;
	/** Refers to the order ID from an external system, such as an e-commerce platform like WooCommerce. This property is indexed, allowing for efficient invoice searches using the `orderId`. */
	orderId?: string | null;
	/** Refers to a URL linking back to the order page of the external system. This link is displayed in the invoice details view. */
	orderUrl?: string | null;
	/** Represents the tax amount in the invoice currency. This information will appear in the invoice details view. During invoice creation, the value is automatically rounded to significant digits and ensured not to be greater than the invoice's price. */
	taxIncluded?: number | null;
	/** Indicates if this is a physical good; displayed in the invoice details view and in the BitPay API-compatible endpoints. */
	physical?: string | null;
	/** In the invoice details view, a link is provided for navigating to the payment request page associated with the invoice. */
	paymentRequestId?: string | null;
	/** A custom JSON object that represents information displayed in the invoice details view. */
	posData?: Record<string, BtcpayJsonValue>;
	/** A custom JSON object that represents information displayed on the receipt page of an invoice. */
	receiptData?: Record<string, BtcpayJsonValue> | null;
};

/** The status of the invoice */
export type BtcpayInvoiceStatusInput =
	| 'Expired'
	| 'Invalid'
	| 'New'
	| 'Processing'
	| 'Settled';

export type BtcpayInvoiceStatusMarkInput = 'Invalid' | 'Settled';

export type BtcpayLNURLPayPaymentMethodBaseDataInput = {
	/** Whether to use [LUD-01](https://github.com/fiatjaf/lnurl-rfc/blob/luds/01.md)'s bech32 format or to use [LUD-17](https://github.com/fiatjaf/lnurl-rfc/blob/luds/17.md) url formatting. */
	useBech32Scheme?: boolean;
	/** Allow comments to be passed on via lnurl. */
	lud12Enabled?: boolean;
	/** Whether to include a [LUD-21](https://github.com/lnurl/luds/blob/luds/21.md) verify URL in LNURL-pay callback responses, enabling external services to verify payment settlement without authentication. */
	lud21Enabled?: boolean;
};

export type BtcpayLightningNetworkPaymentMethodBaseDataInput = {
	/** The lightning connection string. Set to 'Internal Node' to use the internal node. (See [this doc](https://github.com/btcpayserver/BTCPayServer.Lightning/blob/master/README.md#examples) for some example) */
	connectionString?: string;
};

/** Check whether network fee should be added to the invoice if on-chain payment is used. ([More information](https://docs.btcpayserver.org/FAQ/Stores/#add-network-fee-to-invoice-vary-with-mining-fees)) */
export type BtcpayNetworkFeeModeInput =
	| 'Always'
	| 'MultiplePaymentsOnly'
	| 'Never';

/** Offering's ID */
export type BtcpayOfferingIdInput = string;

export type BtcpayOnChainPaymentMethodBaseDataInput = {
	/** The derivation scheme */
	derivationScheme?: string;
	/** A label that will be shown in the UI */
	label?: string;
	/** The wallet fingerprint followed by the keypath to derive the account key used for signing operation or creating PSBTs */
	accountKeyPath?: string;
};

export type BtcpayOnChainWalletObjectLinkInput = {
	/** The type of wallet object */
	type?: string;
	/** The identifier of the wallet object (unique per type, per wallet) */
	id?: string;
	/** The data of the link */
	linkData?: Record<string, BtcpayJsonValue>;
	/** The data of the neighbour's node (`null` if there isn't any data or `includeNeighbourData` is `false`) */
	objectData?: Record<string, BtcpayJsonValue>;
};

/** Defines how the system should behave when payment is processed during a plan checkout or migration. * `SoftMigration`: Starts the plan only if payment is due. If no payment is due yet, the amount is added as credit instead of starting the plan. * `HardMigration`: Starts the plan immediately,… */
export type BtcpayOnPayBehaviorInput = 'HardMigration' | 'SoftMigration';

/** Payment method IDs. Available payment method IDs for Bitcoin are: - `"BTC-CHAIN"`: Onchain -`"BTC-LN"`: Lightning - `"BTC-LNURL"`: LNURL */
export type BtcpayPaymentMethodIdInput = string;

/** Payout method IDs. Available payment method IDs for Bitcoin are: - `"BTC-CHAIN"`: Onchain -`"BTC-LN"`: Lightning */
export type BtcpayPayoutMethodIdInput = string;

/** Additional information around how the payout is being or has been paid out. The mentioned properties are all optional (except `proofType`) and you can introduce any json format you wish. */
export type BtcpayPayoutPaymentProofInput = {
	/** The type of payment proof it is. */
	proofType?: string;
	/** A unique identifier to the proof of payout payment. */
	id?: string | null;
	/** A link to the proof of payout payment. */
	link?: string | null;
};

/** The state of the payout (`AwaitingApproval`, `AwaitingPayment`, `InProgress`, `Completed`, `Cancelled`) */
export type BtcpayPayoutStateInput =
	| 'AwaitingApproval'
	| 'AwaitingPayment'
	| 'Cancelled'
	| 'Completed'
	| 'InProgress';

/** Unique identifier of the plan checkout session. */
export type BtcpayPlanCheckoutIdInput = string;

/** Plan's ID */
export type BtcpayPlanIdInput = string;

/** Identifier of the portal session. */
export type BtcpayPortalSessionIdInput = string;

export type BtcpayReceiptOptionsInput = {
	/** A public page will be accessible once the invoice is settled. If null or unspecified, it will fallback to the store's settings. (The default store settings is true) */
	enabled?: boolean | null;
	/** Show the QR code of the receipt in the public receipt page. If null or unspecified, it will fallback to the store's settings. (The default store setting is true) */
	showQR?: boolean | null;
	/** Show the payment list in the public receipt page. If null or unspecified, it will fallback to the store's settings. (The default store setting is true) */
	showPayments?: boolean | null;
};

/** This is a risk mitigation parameter for the merchant to configure how they want to fulfill orders depending on the number of block confirmations for the transaction made by the consumer on the selected cryptocurrency. `"HighSpeed"`: 0 confirmations (1 confirmation if RBF enabled in transaction)… */
export type BtcpaySpeedPolicyInput =
	| 'HighSpeed'
	| 'LowMediumSpeed'
	| 'LowSpeed'
	| 'MediumSpeed';

/** Store ID of the item */
export type BtcpayStoreIdInput = string;

export type BtcpayTimeSpanInput = number;

/** A span of times in days */
export type BtcpayTimeSpanDaysInput = BtcpayTimeSpanInput;

/** A span of times in minutes */
export type BtcpayTimeSpanMinutesInput = BtcpayTimeSpanInput;

/** A span of times in seconds */
export type BtcpayTimeSpanSecondsInput = BtcpayTimeSpanInput;

export type BtcpayTransactionStatusInput = 'Confirmed' | 'Unconfirmed';

/** A unix timestamp in seconds */
export type BtcpayUnixTimestampInput = number;

export type BtcpayAddStoreUserResult = {
	/** Invitation details when an invitation was created. */
	storeInvitation?: BtcpayStoreInvitationResult | null;
};

export type BtcpayApiKeyData = {
	/** The ID of the API Key, used to revoke it without sending the secret */
	id?: string | null;
	/** The API Key to use for API Key Authentication */
	apiKey?: string | null;
	/** The label given by the user to this API Key */
	label?: string | null;
	/** Timestamp when the API Key was created. (null if created before 2.4.4) */
	created?: number | null;
	/** The permissions associated to this API Key (can be scoped to a specific store) */
	permissions?: Array<string> | null;
};

export type BtcpayApiKeyDataCurrent = {
	/** The ID of the API Key, used to revoke it without sending the secret */
	id?: string | null;
	/** The label given by the user to this API Key */
	label?: string | null;
	/** Timestamp when the API Key was created. (null if created before 2.4.4) */
	created?: number | null;
	/** The permissions associated to this API Key (can be scoped to a specific store) */
	permissions?: Array<string> | null;
};

export type BtcpayAppBaseData = {
	/** Id of the app */
	id?: string | null;
	/** Name given to the app when it was created */
	appName?: string | null;
	/** Id of the store to which the app belongs */
	storeId?: BtcpayStoreId | null;
	/** UNIX timestamp for when the app was created */
	created?: number | null;
	/** Type of the app which was created */
	appType?: string | null;
	/** If true, the app does not appear in the apps list by default. */
	archived?: boolean | null;
};

export type BtcpayAppItem = {
	/** Unique ID of the item */
	id?: string | null;
	/** The display name of the item */
	title?: string | null;
	/** A description text for the item */
	description?: string | null;
	/** An image URL for the item */
	image?: string | null;
	price?: string | null;
	priceType?: string | null;
	/** A custom text for the buy button for the item */
	buyButtonText?: string | null;
	/** The remaining stock the item */
	inventory?: number | null;
	/** If true, the item does not appear in the list by default. */
	disabled?: boolean | null;
};

export type BtcpayAppItemStats = {
	/** Item ID */
	itemCode?: string | null;
	/** Item Name */
	title?: string | null;
	/** Total sales of that item */
	salesCount?: number | null;
	/** The total amount of sales of that item */
	total?: string | null;
	/** The formatted total amount of sales of that item */
	totalFormatted?: string | null;
};

export type BtcpayAppSalesStats = {
	/** Total sales in that period */
	salesCount?: number | null;
	series?: Array<BtcpayAppSalesStatsItem> | null;
};

export type BtcpayAppSalesStatsItem = {
	/** UNIX timestamp of the beginning of that day */
	date?: number | null;
	/** Short date as label */
	label?: string | null;
	/** Total sales on that day */
	salesCount?: number | null;
};

export type BtcpayApplicationHealthData = {
	/** True if the instance is fully synchronized, according to NBXplorer */
	synchronized?: boolean | null;
};

export type BtcpayApplicationServerInfoData = {
	/** BTCPay Server version */
	version?: string | null;
	/** The Tor hostname */
	onion?: string | null;
	/** The payment methods this server supports */
	supportedPaymentMethods?: Array<string> | null;
	/** True if the instance is fully synchronized, according to NBXplorer */
	fullySynched?: boolean | null;
	syncStatus?: Array<BtcpayApplicationServerInfoSyncStatusData> | null;
};

/** Detailed sync status of the internal full node */
export type BtcpayApplicationServerInfoNodeStatusData = {
	/** The height of the chain of header of the internal full node */
	headers?: number | null;
	/** The height of the latest validated block of the internal full node */
	blocks?: number | null;
	/** The current synchronization progress */
	verificationProgress?: number | null;
} | null;

/** Detailed sync status */
export type BtcpayApplicationServerInfoSyncStatusData = {
	paymentMethodId?: BtcpayPaymentMethodId | null;
	nodeInformation?: BtcpayApplicationServerInfoNodeStatusData | null;
	/** The height of the chain of header of the internal indexer */
	chainHeight?: number | null;
	/** The height of the latest indexed block of the internal indexer */
	syncHeight?: number | null;
	/** True if the full node and the indexer are fully synchronized */
	available?: boolean | null;
};

export type BtcpayApplicationUserData = {
	/** The id of the user */
	id?: string | null;
	/** The email of the user */
	email?: string | null;
	/** The name of the user */
	name?: string | null;
	/** The profile picture URL of the user */
	imageUrl?: string | null;
	/** True if the email has been confirmed by the user */
	emailConfirmed?: boolean | null;
	/** True if the email requires confirmation to log in */
	requiresEmailConfirmation?: boolean | null;
	/** True if an admin has approved the user */
	approved?: boolean | null;
	/** True if the instance requires approval to log in */
	requiresApproval?: boolean | null;
	/** Per-user override for the max number of stores this user can create. Null means the server default applies */
	storeQuota?: number | null;
	/** The creation date of the user as a unix timestamp. Null if created before v1.0.5.6 */
	created?: BtcpayUnixTimestamp | null;
	/** True if an admin has disabled the user */
	disabled?: boolean | null;
	/** Whether Basic authentication is allowed for the Greenfield API */
	allowGreenfieldBasicAuth?: boolean | null;
	/** The roles of the user */
	roles?: Array<string> | null;
};

/** Base URL of the BTCPay Server instance. */
export type BtcpayBaseUrl = string;

export type BtcpayCheckoutOptions = {
	speedPolicy?: BtcpaySpeedPolicy | null;
	/** A specific set of payment methods to use for this invoice (ie. BTC, BTC-LightningNetwork). By default, select all payment methods enabled in the store. */
	paymentMethods?: Array<string> | null;
	/** Default payment type for the invoice (e.g., BTC, BTC-LightningNetwork). Default payment method set for the store is used if this parameter is not specified. */
	defaultPaymentMethod?: BtcpayPaymentMethodId | null;
	/** If true, payment methods are enabled individually upon user interaction in the invoice. Default to store's settings' */
	lazyPaymentMethods?: boolean | null;
	/** The number of minutes after which an invoice becomes expired. Defaults to the store's settings. (The default store settings is 15) */
	expirationMinutes?: BtcpayTimeSpanMinutes | null;
	/** The number of minutes after an invoice expired after which BTCPay Server still watches for incoming payments. Defaults to the store's settings. (The default store settings is 1440, 1 day) */
	monitoringMinutes?: BtcpayTimeSpanMinutes | null;
	/** A percentage determining whether to count the invoice as paid when the invoice is paid within the specified margin of error. Defaults to the store's settings. (The default store settings is 0) */
	paymentTolerance?: number | null;
	/** When the customer has paid the invoice, the absolute HTTP or HTTPS URL where the customer will be redirected when clicking on the `return to store` button. You can use placeholders `{InvoiceId}` or `{OrderId}` in the URL, BTCPay Server will replace those with this invoice `id` or… */
	redirectURL?: string | null;
	/** When the customer has paid the invoice, and a `redirectURL` is set, the checkout is redirected to `redirectURL` automatically if `redirectAutomatically` is true. Defaults to the store's settings. (The default store settings is false) */
	redirectAutomatically?: boolean | null;
	/** The language code (eg. en-US, en, fr-FR...) of the language presented to your customer in the checkout page. BTCPay Server tries to match the best language available. If null or not set, will fallback on the store's default language. You can see the list of language codes with [this… */
	defaultLanguage?: string | null;
};

/** New offering data to create. */
export type BtcpayCreateOfferingModel = {
	/** Display name of the related [application](#tag/Apps). */
	appName?: string | null;
	/** The default URL to redirect to after a plan checkout is successful. */
	successRedirectUrl?: string | null;
	/** Custom metadata for the offering. */
	metadata?: Record<string, BtcpayJsonValue> | null;
	/** List of features included in this offering. */
	features?: Array<BtcpayFeatureModel> | null;
};

export type BtcpayCreateOnChainTransactionResponse = {
	/** Unsigned PSBT in base64 format */
	psbt?: string | null;
};

/** Represents a subscriber's credit balance in a specific currency. */
export type BtcpayCreditModel = {
	/** Currency code of the credit balance. */
	currency?: string | null;
	/** Current credit value as a numeric string. */
	value?: string | null;
};

export type BtcpayCrowdfundAppData = BtcpayCrowdfundBaseData & {
	/** JSON of perks available in the app */
	perks?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayCrowdfundBaseData = BtcpayAppBaseData & {
	/** Display title of the app */
	title?: string | null;
	/** App description */
	description?: string | null;
	/** Whether the app is enabled to be viewed by everyone */
	enabled?: boolean | null;
	/** Whether contributions over the set target amount are allowed */
	enforceTargetAmount?: boolean | null;
	/** UNIX timestamp for crowdfund start time (https://www.unixtimestamp.com/) */
	startDate?: BtcpayUnixTimestamp | null;
	/** UNIX timestamp for crowdfund end time (https://www.unixtimestamp.com/) */
	endDate?: BtcpayUnixTimestamp | null;
	/** Target currency for the crowdfund */
	targetCurrency?: string | null;
	/** Target amount for the crowdfund */
	targetAmount?: number | null;
	/** URL for image used as a cover image for the app */
	mainImageUrl?: string | null;
	/** Tagline for the app displayed to user */
	tagline?: string | null;
	/** Whether sounds on new contributions are enabled */
	soundsEnabled?: boolean | null;
	/** Whether background animations on new contributions are enabled */
	animationsEnabled?: boolean | null;
	/** Contribution goal reset frequency amount */
	resetEveryAmount?: number | null;
	/** Contribution goal reset frequency */
	resetEvery?: string | null;
	/** Whether perk values are displayed */
	displayPerksValue?: boolean | null;
	/** Whether perk ranking is displayed */
	displayPerksRanking?: boolean | null;
	/** Whether perks are sorted by popularity */
	sortPerksByPopularity?: boolean | null;
	/** Array of custom sounds which can be used on new contributions */
	sounds?: Array<string> | null;
	/** Array of custom HEX colors which can be used for background animations on new contributions */
	animationColors?: Array<string> | null;
	/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
	htmlLang?: string | null;
	/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
	htmlMetaTags?: string | null;
	/** Form ID to request customer data */
	formId?: string | null;
};

/** Unique identifier of the customer. */
export type BtcpayCustomerId = string;

/** Represents a customer associated with a store. */
export type BtcpayCustomerModel = {
	storeId?: BtcpayStoreId | null;
	id?: BtcpayCustomerId | null;
	/** External system identifier for the customer. */
	externalId?: string | null;
	/** Identity attributes for matching and lookup (e.g., email, username). */
	identities?: Record<string, BtcpayJsonValue> | null;
	/** Custom metadata associated with the customer. */
	metadata?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayEmailSettingsBase = {
	/** The sender email address */
	from?: string | null;
	/** SMTP server host */
	server?: string | null;
	/** SMTP server port */
	port?: number | null;
	/** SMTP username */
	login?: string | null;
	/** Disable TLS certificate security checks */
	disableCertificateCheck?: boolean | null;
};

/** Represents a feature that can be included in an offering or plan. */
export type BtcpayFeatureModel = {
	/** Unique identifier of the feature. */
	id?: string | null;
	/** Short description of the feature. */
	description?: string | null;
};

export type BtcpayFileData = {
	/** The id of the file */
	id?: string | null;
	/** The id of the user that uploaded the file */
	userId?: string | null;
	/** The internal URI of the file */
	uri?: string | null;
	/** The full URL of the file */
	url?: string | null;
	/** The original name of the file */
	originalName?: string | null;
	/** The storage name of the file */
	storageName?: string | null;
	/** The creation date of the file as a unix timestamp */
	created?: BtcpayUnixTimestamp | null;
};

export type BtcpayGenericPaymentMethodData = {
	/** Whether the payment method is enabled */
	enabled?: boolean | null;
	paymentMethodId?: BtcpayPaymentMethodId | null;
	/** Associated dynamic data based on payment method type. */
	config?:
		| (
				| BtcpayLNURLPayPaymentMethodBaseData
				| BtcpayLightningNetworkPaymentMethodBaseData
				| BtcpayOnChainPaymentMethodBaseData
				| Record<string, BtcpayJsonValue>
		  )
		| null;
};

export type BtcpayGetEmailSettings = BtcpayEmailSettingsBase & {
	/** `true` if the password has been set. */
	passwordSet?: boolean | null;
};

export type BtcpayGetServerEmailSettings = BtcpayGetEmailSettings & {
	/** Indicates if stores can use server email settings */
	enableStoresToUseServerEmailSettings?: boolean | null;
};

/** Histogram data for wallet balances over time */
export type BtcpayHistogramData = {
	/** The timespan of the histogram data */
	type?: string | null;
	/** The current wallet balance */
	balance?: string | null;
	/** An array of historic balances of the wallet */
	series?: Array<string> | null;
	/** An array of timestamps associated with the series data */
	labels?: Array<number> | null;
};

/** An additional status that describes why an invoice is in its current status. */
export type BtcpayInvoiceAdditionalStatus = string;

export type BtcpayInvoiceData = BtcpayInvoiceDataBase & {
	id?: BtcpayInvoiceId | null;
	/** The store identifier that the invoice belongs to */
	storeId?: BtcpayStoreId | null;
	/** The amount of the invoice. Note that the amount will be zero for a top-up invoice that is paid after invoice expiry. */
	amount?: string | null;
	/** The actual amount paid by the customer/buyer. */
	paidAmount?: string | null;
	/** The currency of the invoice */
	currency?: string | null;
	type?: BtcpayInvoiceType | null;
	/** The link to the checkout page, where you can redirect the customer */
	checkoutLink?: string | null;
	/** The creation time of the invoice */
	createdTime?: BtcpayUnixTimestamp | null;
	/** The expiration time of the invoice */
	expirationTime?: BtcpayUnixTimestamp | null;
	/** Expiration time for monitoring of the invoice for any changes */
	monitoringExpiration?: BtcpayUnixTimestamp | null;
	status?: BtcpayInvoiceStatus | null;
	additionalStatus?: BtcpayInvoiceAdditionalStatus | null;
	/** The statuses the invoice can be manually marked as */
	availableStatusesForManualMarking?: Array<BtcpayInvoiceStatus> | null;
	/** true if the invoice is archived */
	archived?: boolean | null;
};

export type BtcpayInvoiceDataBase = {
	metadata?: BtcpayInvoiceMetadata | null;
	/** Additional settings to customize the checkout flow */
	checkout?: BtcpayCheckoutOptions | null;
	/** Additional settings to customize the public receipt */
	receipt?: BtcpayReceiptOptions | null;
};

export type BtcpayInvoiceDataList = Array<
	BtcpayInvoiceData & {
		paymentMethods?: Array<BtcpayInvoicePaymentMethodDataModel> | null;
	}
>;

/** The invoice ID */
export type BtcpayInvoiceId = string;

/** Additional information around the invoice that can be supplied. The mentioned properties are all optional and you can introduce any json format you wish. See [BTCPay Server's documentation](https://docs.btcpayserver.org/Developers/api/invoice-metadata/) for more information. */
export type BtcpayInvoiceMetadata = {
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerName?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerEmail?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerCountry?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerZip?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerState?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerCity?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerAddress1?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerAddress2?: string | null;
	/** Visible in the invoice details view and in the BitPay API-compatible endpoints. */
	buyerPhone?: string | null;
	/** When using the Point of Sale (except in keypad or cart view), this field is set to the item description of the purchased item. This information is included in the CSV invoice export feature and appears in the invoice details view. */
	itemDesc?: string | null;
	/** When using the Point of Sale (except in keypad or cart view), this field is set to the item code of the purchased item. This information is included in the CSV invoice export feature and appears in the invoice details view. */
	itemCode?: string | null;
	/** Refers to the order ID from an external system, such as an e-commerce platform like WooCommerce. This property is indexed, allowing for efficient invoice searches using the `orderId`. */
	orderId?: string | null;
	/** Refers to a URL linking back to the order page of the external system. This link is displayed in the invoice details view. */
	orderUrl?: string | null;
	/** Represents the tax amount in the invoice currency. This information will appear in the invoice details view. During invoice creation, the value is automatically rounded to significant digits and ensured not to be greater than the invoice's price. */
	taxIncluded?: number | null;
	/** Indicates if this is a physical good; displayed in the invoice details view and in the BitPay API-compatible endpoints. */
	physical?: string | null;
	/** In the invoice details view, a link is provided for navigating to the payment request page associated with the invoice. */
	paymentRequestId?: string | null;
	/** A custom JSON object that represents information displayed in the invoice details view. */
	posData?: Record<string, BtcpayJsonValue> | null;
	/** A custom JSON object that represents information displayed on the receipt page of an invoice. */
	receiptData?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayInvoicePaymentMethodDataModel = {
	paymentMethodId?: BtcpayPaymentMethodId | null;
	/** The currency of the payment method (e.g., "BTC" or "LTC") */
	currency?: string | null;
	/** The destination the payment must be made to */
	destination?: string | null;
	/** A payment link that helps pay to the payment destination */
	paymentLink?: string | null;
	/** The rate between this payment method's currency and the invoice currency */
	rate?: string | null;
	/** The amount paid by this payment method */
	paymentMethodPaid?: string | null;
	/** The total amount paid by all payment methods to the invoice, converted to this payment method's currency */
	totalPaid?: string | null;
	/** The total amount left to be paid, converted to this payment method's currency (will be negative if overpaid) */
	due?: string | null;
	/** The invoice amount, converted to this payment method's currency */
	amount?: string | null;
	/** The added merchant fee to pay for additional costs incurred by this payment method. */
	paymentMethodFee?: string | null;
	/** Payments made with this payment method. */
	payments?: Array<BtcpayPayment> | null;
	/** If the payment method is activated (when lazy payments option is enabled */
	activated?: boolean | null;
	/** Additional data provided by the payment method. */
	additionalData?:
		| (
				| {
						/** The key path relative to the account derviation key. */
						keyPath?: string | null;
						/** If the payjoin feature is enabled for this payment method. */
						payjoinEnabled?: boolean | null;
						/** The derivation scheme used to derive addresses (null if `includeSensitive` is `false`) */
						accountDerivation?: string | null;
						/** The recommended fee rate for this payment method. */
						recommendedFeeRate?: string | null;
						/** The fee rate charged to the user as `PaymentMethodFee`. */
						paymentMethodFeeRate?: string | null;
				  }
				| {
						/** The provided comment to a LNUrl payment with comments enabled */
						providedComment?: string | null;
						/** The consumed lightning address of a LN Address payment */
						consumedLightningAddress?: string | null;
				  }
				| Record<string, BtcpayJsonValue>
		  )
		| null;
};

export type BtcpayInvoiceRefundTriggerData = {
	/** The amount in crypto at the time the invoice was paid. */
	paymentAmountThen?: string | null;
	/** The current amount in crypto. */
	paymentAmountNow?: string | null;
	/** The fiat amount at the rate when the refund will be sent. */
	invoiceAmount?: string | null;
	/** The crypto currency of the invoice */
	paymentCurrency?: string | null;
	/** The maximum divisibility supported by the crypto currency of the invoice */
	paymentCurrencyDivisibility?: number | null;
	/** The maximum divisibility supported by the fiat currency of the invoice */
	invoiceCurrencyDivisibility?: number | null;
	/** The fiat currency of the invoice */
	invoiceCurrency?: string | null;
	/** The amount by which the invoice is overpaid */
	overpaidPaymentAmount?: string | null;
};

/** The status of the invoice */
export type BtcpayInvoiceStatus = string;

/** The type of the invoice */
export type BtcpayInvoiceType = string;

export type BtcpayLNURLData = {
	/** Bech32 representation of LNURL */
	lnurlBech32?: string | null;
	/** URI representation of LNURL */
	lnurlUri?: string | null;
};

export type BtcpayLNURLPayPaymentMethodBaseData = {
	/** Whether to use [LUD-01](https://github.com/fiatjaf/lnurl-rfc/blob/luds/01.md)'s bech32 format or to use [LUD-17](https://github.com/fiatjaf/lnurl-rfc/blob/luds/17.md) url formatting. */
	useBech32Scheme?: boolean | null;
	/** Allow comments to be passed on via lnurl. */
	lud12Enabled?: boolean | null;
	/** Whether to include a [LUD-21](https://github.com/lnurl/luds/blob/luds/21.md) verify URL in LNURL-pay callback responses, enabling external services to verify payment settlement without authentication. */
	lud21Enabled?: boolean | null;
};

export type BtcpayLabelData = {
	/** The type of label */
	type?: string | null;
	/** Information about this label */
	text?: string | null;
};

export type BtcpayLightningAddressData = {
	/** The username of the lightning address */
	username?: string | null;
	/** The currency to generate the invoices for this lightning address in. Leave null lto use the store default. */
	currencyCode?: string | null;
	/** The minimum amount in sats this ln address allows */
	min?: string | null;
	/** The maximum amount in sats this ln address allows */
	max?: string | null;
	/** The invoice metadata as JSON. */
	invoiceMetadata?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayLightningAutomatedTransferSettings = {
	payoutMethodId?: BtcpayPayoutMethodId | null;
	/** How often should the processor run */
	intervalSeconds?: BtcpayTimeSpanSeconds | null;
	/** How many failures should the processor tolerate before cancelling the payout */
	cancelPayoutAfterFailures?: number | null;
	/** Skip the interval when ane eligible payout has been approved (or created with pre-approval) */
	processNewPayoutsInstantly?: boolean | null;
};

export type BtcpayLightningChannelData = {
	/** The public key of the node (Node ID) */
	remoteNode?: string | null;
	/** Whether the node is public */
	isPublic?: boolean | null;
	/** Whether the node is online */
	isActive?: boolean | null;
	/** The capacity of the channel in millisatoshi */
	capacity?: string | null;
	/** The local balance of the channel in millisatoshi */
	localBalance?: string | null;
	channelPoint?: string | null;
};

export type BtcpayLightningInvoiceData = {
	/** The invoice's ID */
	id?: string | null;
	status?: BtcpayLightningInvoiceStatus | null;
	/** The BOLT11 representation of the invoice */
	BOLT11?: string | null;
	/** The unix timestamp when the invoice got paid */
	paidAt?: BtcpayUnixTimestamp | null;
	/** The unix timestamp when the invoice expires */
	expiresAt?: BtcpayUnixTimestamp | null;
	/** The amount of the invoice in millisatoshi */
	amount?: string | null;
	/** The amount received in millisatoshi */
	amountReceived?: string | null;
	/** The payment hash */
	paymentHash?: string | null;
	/** The payment preimage (available when status is complete) */
	preimage?: string | null;
	/** The custom TLV records attached to a keysend payment */
	customRecords?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayLightningInvoiceStatus = string;

export type BtcpayLightningNetworkPaymentMethodBaseData = {
	/** The lightning connection string. Set to 'Internal Node' to use the internal node. (See [this doc](https://github.com/btcpayserver/BTCPayServer.Lightning/blob/master/README.md#examples) for some example) */
	connectionString?: string | null;
};

export type BtcpayLightningNodeBalanceData = {
	/** On-chain balance of the Lightning node */
	onchain?: BtcpayOnchainBalanceData | null;
	/** Off-chain balance of the Lightning node */
	offchain?: BtcpayOffchainBalanceData | null;
};

export type BtcpayLightningNodeInformationData = {
	/** Node URIs to connect to this node in the form `pubkey@endpoint[:port]` */
	nodeURIs?: Array<string> | null;
	/** The block height of the lightning node */
	blockHeight?: number | null;
	/** The alias of the lightning node */
	alias?: string | null;
	/** The color attribute of the lightning node */
	color?: string | null;
	/** The version name of the lightning node */
	version?: string | null;
	/** The number of peers */
	peersCount?: number | null;
	/** The number of active channels */
	activeChannelsCount?: number | null;
	/** The number of inactive channels */
	inactiveChannelsCount?: number | null;
	/** The number of pending channels */
	pendingChannelsCount?: number | null;
};

export type BtcpayLightningPaymentData = {
	/** The payment's ID */
	id?: string | null;
	status?: BtcpayLightningPaymentStatus | null;
	/** The BOLT11 representation of the payment */
	BOLT11?: string | null;
	/** The payment hash */
	paymentHash?: string | null;
	/** The payment preimage (available when status is complete) */
	preimage?: string | null;
	/** The unix timestamp when the payment got created */
	createdAt?: BtcpayUnixTimestamp | null;
	/** The total amount (including fees) in millisatoshi */
	totalAmount?: string | null;
	/** The total fees in millisatoshi */
	feeAmount?: string | null;
};

export type BtcpayLightningPaymentStatus = string;

/** Check whether network fee should be added to the invoice if on-chain payment is used. ([More information](https://docs.btcpayserver.org/FAQ/Stores/#add-network-fee-to-invoice-vary-with-mining-fees)) */
export type BtcpayNetworkFeeMode = string;

export type BtcpayNotificationData = {
	/** The id of the notification */
	id?: string | null;
	/** The identifier of the notification */
	identifier?: string | null;
	/** The type of the notification */
	type?: string | null;
	/** The html body of the notifications */
	body?: string | null;
	/** If related to a store, the store id of the notification */
	storeId?: BtcpayStoreId | null;
	/** The link of the notification */
	link?: string | null;
	/** The creation time of the notification */
	createdTime?: BtcpayUnixTimestamp | null;
	/** If the notification has been seen by the user */
	seen?: boolean | null;
};

export type BtcpayNotificationSettingsData = {
	/** The notification types */
	notifications?: Array<BtcpayNotificationSettingsItemData> | null;
};

export type BtcpayNotificationSettingsItemData = {
	/** The identifier of the notification type */
	identifier?: string | null;
	/** The description of the notification type */
	name?: string | null;
	/** If the notification type is enabled */
	enabled?: boolean | null;
};

export type BtcpayOffchainBalanceData = {
	/** The amount of current channel openings in millisatoshi */
	opening?: string | null;
	/** The amount that is available on the local end of active channels in millisatoshi */
	local?: string | null;
	/** The amount that is available on the remote end of active channels in millisatoshi */
	remote?: string | null;
	/** The amount of current channel closings in millisatoshi */
	closing?: string | null;
};

/** Offering's ID */
export type BtcpayOfferingId = string;

export type BtcpayOfferingModel = BtcpayCreateOfferingModel & {
	id?: BtcpayOfferingId | null;
	storeId?: BtcpayStoreId | null;
	/** Identifier of the related [application](#tag/Apps). */
	appId?: string | null;
	/** List of plans available for this offering. */
	plans?: Array<BtcpayOfferingPlanModel> | null;
};

/** Represents a pricing plan for an offering. */
export type BtcpayOfferingPlanModel = {
	id?: BtcpayPlanId | null;
	/** Display name of the plan. */
	name?: string | null;
	/** Current status of the plan. */
	status?: string | null;
	/** Price of the plan as a numeric string. */
	price?: string | null;
	/** Currency code for the price. */
	currency?: string | null;
	/** Recurring interval for billing. */
	recurringType?: string | null;
	/** Number of grace period days after expiry. */
	gracePeriodDays?: number | null;
	/** Number of trial days before billing. */
	trialDays?: number | null;
	/** Short description of the plan. */
	description?: string | null;
	/** Number of active subscribers of this plan. Returned as 0 in public checkout and portal responses for callers without permission to manage subscribers for the store. */
	memberCount?: number | null;
	/** Indicates if the plan is activated before payment confirmation. */
	optimisticActivation?: boolean | null;
	/** List of feature identifiers included in this plan. */
	features?: Array<string> | null;
	/** Indicates if the plan can be renewed. */
	renewable?: boolean | null;
	/** Custom metadata for the plan. */
	metadata?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayOnChainAutomatedTransferSettings = {
	payoutMethodId?: BtcpayPayoutMethodId | null;
	/** How many blocks should the fee rate calculation target to confirm in. */
	feeTargetBlock?: number | null;
	/** How often should the processor run */
	intervalSeconds?: BtcpayTimeSpanSeconds | null;
	/** Only process payouts when this payout sum is reached. */
	threshold?: string | null;
	/** Skip the interval when ane eligible payout has been approved (or created with pre-approval) */
	processNewPayoutsInstantly?: boolean | null;
};

export type BtcpayOnChainPaymentMethodBaseData = {
	/** The derivation scheme */
	derivationScheme?: string | null;
	/** A label that will be shown in the UI */
	label?: string | null;
	/** The wallet fingerprint followed by the keypath to derive the account key used for signing operation or creating PSBTs */
	accountKeyPath?: string | null;
};

export type BtcpayOnChainPaymentMethodPreviewResultAddressItem = {
	/** The key path relative to the account key path. */
	keyPath?: string | null;
	/** The address generated at the key path */
	address?: string | null;
};

export type BtcpayOnChainPaymentMethodPreviewResultData = {
	/** a list of addresses generated by the derivation scheme */
	addresses?: Array<BtcpayOnChainPaymentMethodPreviewResultAddressItem> | null;
};

export type BtcpayOnChainWalletAddressData = {
	/** The bitcoin address */
	address?: string | null;
	/** the derivation path in relation to the HD account */
	keyPath?: string | null;
	/** a bip21 payment link */
	paymentLink?: string | null;
};

export type BtcpayOnChainWalletFeeRateData = {
	/** The fee rate (sats per byte) based on the wallet's configured recommended block confirmation target */
	feeRate?: number | null;
};

export type BtcpayOnChainWalletObjectData = BtcpayOnChainWalletObjectId & {
	data?: Record<string, BtcpayJsonValue> | null;
	/** Links of this object */
	links?: Array<BtcpayOnChainWalletObjectLink> | null;
};

export type BtcpayOnChainWalletObjectId = {
	/** The type of wallet object */
	type?: string | null;
	/** The identifier of the wallet object (unique per type, per wallet) */
	id?: string | null;
};

export type BtcpayOnChainWalletObjectLink = {
	/** The type of wallet object */
	type?: string | null;
	/** The identifier of the wallet object (unique per type, per wallet) */
	id?: string | null;
	/** The data of the link */
	linkData?: Record<string, BtcpayJsonValue> | null;
	/** The data of the neighbour's node (`null` if there isn't any data or `includeNeighbourData` is `false`) */
	objectData?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayOnChainWalletOverviewData = {
	/** The total current balance of the wallet */
	balance?: string | null;
	/** The current unconfirmed balance of the wallet */
	unconfirmedBalance?: string | null;
	/** The current confirmed balance of the wallet */
	confirmedBalance?: string | null;
};

export type BtcpayOnChainWalletTransactionData = {
	/** The transaction id */
	transactionHash?: string | null;
	/** A comment linked to the transaction */
	comment?: string | null;
	/** The amount the wallet balance changed with this transaction */
	amount?: string | null;
	/** The hash of the block that confirmed this transaction. Null if still unconfirmed. */
	blockHash?: string | null;
	/** The height of the block that confirmed this transaction. Null if still unconfirmed. */
	blockHeight?: string | null;
	/** The number of confirmations for this transaction */
	confirmations?: string | null;
	/** The time of the transaction */
	timestamp?: BtcpayUnixTimestamp | null;
	/** The status of this transaction */
	status?: BtcpayTransactionStatus | null;
	/** Labels linked to this transaction */
	labels?: Array<BtcpayLabelData> | null;
};

export type BtcpayOnChainWalletUTXOData = {
	/** A comment linked to this utxo */
	comment?: string | null;
	/** the value of this utxo */
	amount?: string | null;
	/** a link to the configured blockchain explorer to view the utxo */
	link?: string | null;
	/** outpoint of this utxo */
	outpoint?: string | null;
	/** The time of the utxo */
	timestamp?: BtcpayUnixTimestamp | null;
	/** the derivation path in relation to the HD account */
	keyPath?: string | null;
	/** The wallet address of this utxo */
	address?: string | null;
	/** The number of confirmations of this utxo */
	confirmations?: number | null;
	/** Labels linked to this transaction */
	labels?: Array<BtcpayLabelData> | null;
};

/** Defines how the system should behave when payment is processed during a plan checkout or migration. * `SoftMigration`: Starts the plan only if payment is due. If no payment is due yet, the amount is added as credit instead of starting the plan. * `HardMigration`: Starts the plan immediately,… */
export type BtcpayOnPayBehavior = string;

export type BtcpayOnchainBalanceData = {
	/** The confirmed amount in satoshi */
	confirmed?: string | null;
	/** The unconfirmed amount in satoshi */
	unconfirmed?: string | null;
	/** The reserved amount in satoshi */
	reserved?: string | null;
};

export type BtcpayPayment = {
	/** A unique identifier for this payment */
	id?: string | null;
	/** The date the payment was recorded */
	receivedDate?: BtcpayUnixTimestamp | null;
	/** The value of the payment */
	value?: string | null;
	/** The fee paid for the payment */
	fee?: string | null;
	status?: BtcpayPaymentStatus | null;
	/** The destination the payment was made to */
	destination?: string | null;
};

/** Payment method IDs. Available payment method IDs for Bitcoin are: - `"BTC-CHAIN"`: Onchain -`"BTC-LN"`: Lightning - `"BTC-LNURL"`: LNURL */
export type BtcpayPaymentMethodId = string;

export type BtcpayPaymentRequestBaseData = {
	/** The amount of the payment request */
	amount?: string | null;
	/** The title of the payment request */
	title?: string | null;
	/** The currency of the payment request. If empty, the store's default currency code will be used. */
	currency?: string | null;
	/** The email used in invoices generated by the payment request */
	email?: string | null;
	/** The description of the payment request */
	description?: string | null;
	/** The expiry date of the payment request */
	expiryDate?: BtcpayUnixTimestamp | null;
	/** An optional user-defined identifier for this payment request. */
	referenceId?: string | null;
	/** Whether to allow users to create invoices that partially pay the payment request */
	allowCustomPaymentAmounts?: boolean | null;
	/** Form ID to request customer data */
	formId?: string | null;
	/** Form data response */
	formResponse?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayPaymentRequestData = BtcpayPaymentRequestBaseData & {
	/** The id of the payment request */
	id?: string | null;
	/** The store identifier that the payment request belongs to */
	storeId?: BtcpayStoreId | null;
	/** Represents the status of a payment request: * `Pending`: Not enough has been paid or settled. * `Completed`: Paid and fully settled. * `Expired`: Expired before full settlement. * `Processing`: Paid enough, awaiting full settlement. */
	status?: string | null;
	/** The creation date of the payment request */
	createdTime?: BtcpayUnixTimestamp | null;
};

export type BtcpayPaymentRequestDataList = Array<BtcpayPaymentRequestData>;

/** The status of the payment */
export type BtcpayPaymentStatus = string;

export type BtcpayPayoutData = {
	/** The id of the payout */
	id?: string | null;
	/** The revision number of the payout. This revision number is incremented when the payout amount or destination is modified before the approval. */
	revision?: number | null;
	/** The id of the pull payment this payout belongs to */
	pullPaymentId?: string | null;
	/** The creation date of the payout as a unix timestamp */
	date?: string | null;
	/** The destination of the payout (can be an address or a BIP21 url) */
	destination?: string | null;
	/** The currency before being converted into the payout's currency */
	originalCurrency?: string | null;
	/** The amount in originalCurrency before being converted into the payout's currency */
	originalAmount?: string | null;
	/** The currency of the payout after conversion. */
	payoutCurrency?: string | null;
	/** The amount in payoutCurrency after conversion. (This property is set after the payout has been Approved) */
	payoutAmount?: string | null;
	payoutMethodId?: BtcpayPayoutMethodId | null;
	state?: BtcpayPayoutState | null;
	paymentProof?: BtcpayPayoutPaymentProof | null;
	/** Additional information around the payout that can be supplied. The mentioned properties are all optional and you can introduce any json format you wish. */
	metadata?: {
		/** The source of the payout creation. Shown on the payout list page. */
		source?: string | null;
		/** A link to the source of the payout creation. Shown on the payout list page. */
		sourceLink?: string | null;
	} | null;
};

export type BtcpayPayoutDataList = Array<BtcpayPayoutData>;

/** Payout method IDs. Available payment method IDs for Bitcoin are: - `"BTC-CHAIN"`: Onchain -`"BTC-LN"`: Lightning */
export type BtcpayPayoutMethodId = string;

/** Additional information around how the payout is being or has been paid out. The mentioned properties are all optional (except `proofType`) and you can introduce any json format you wish. */
export type BtcpayPayoutPaymentProof = {
	/** The type of payment proof it is. */
	proofType?: string | null;
	/** A unique identifier to the proof of payout payment. */
	id?: string | null;
	/** A link to the proof of payout payment. */
	link?: string | null;
};

export type BtcpayPayoutProcessorData = {
	/** unique identifier of the payout processor */
	name?: string | null;
	/** Human name of the payout processor */
	friendlyName?: string | null;
	/** Supported, payment methods by this processor */
	payoutMethods?: Array<string> | null;
};

/** The state of the payout (`AwaitingApproval`, `AwaitingPayment`, `InProgress`, `Completed`, `Cancelled`) */
export type BtcpayPayoutState = string;

/** Unique identifier of the plan checkout session. */
export type BtcpayPlanCheckoutId = string;

/** Represents a checkout session for activating or purchasing a subscription plan. */
export type BtcpayPlanCheckoutModel = {
	/** Subscriber associated with the checkout. (It can be null if the checkout is for a new subscriber, and the users didn't [proceed with the checkout](#operation/ProceedPlanCheckout)) */
	subscriber?: BtcpaySubscriberModel | null;
	/** Plan being purchased or activated. */
	plan?: BtcpayOfferingPlanModel | null;
	baseUrl?: BtcpayBaseUrl | null;
	id?: BtcpayPlanCheckoutId | null;
	invoiceId?: BtcpayInvoiceId | null;
	/** Configured URL to redirect the user after checkout success. Before the plan starts, this is `null` for callers without permission to manage subscribers for the checkout's store. */
	successRedirectUrl?: string | null;
	/** Checkout expiration timestamp. */
	expiration?: number | null;
	/** Checkout success redirect URL with the `checkoutPlanId` query parameter added. Before the plan starts, this is `null` for callers without permission to manage subscribers for the checkout's store. */
	redirectUrl?: string | null;
	/** Custom metadata that will be attached to the invoice when it is created. */
	invoiceMetadata?: Record<string, BtcpayJsonValue> | null;
	/** Custom metadata for the checkout. */
	metadata?: Record<string, BtcpayJsonValue> | null;
	/** Indicates whether the checkout is for a new subscriber. */
	newSubscriber?: boolean | null;
	/** Indicates if the checkout activates a trial. */
	isTrial?: boolean | null;
	/** Timestamp when checkout was created. */
	created?: number | null;
	/** Indicates if the plan has already been activated. */
	planStarted?: boolean | null;
	/** Metadata for creating a new subscriber. */
	newSubscriberMetadata?: Record<string, BtcpayJsonValue> | null;
	/** Refund amount applied during migration. */
	refundAmount?: string | null;
	/** Amount credited from invoice payments. */
	creditedByInvoice?: string | null;
	/** Defines how to apply payment behavior. */
	onPayBehavior?: BtcpayOnPayBehavior | null;
	/** Indicates whether the checkout session has expired. */
	isExpired?: boolean | null;
	/** Public URL for accessing the checkout session. */
	url?: string | null;
	/** Credit amount to purchase to top-up the account. Used when the user wants to top-up his credits. This will not automatically renew the plan. */
	creditPurchase?: string | null;
};

/** Plan's ID */
export type BtcpayPlanId = string;

export type BtcpayPointOfSaleAppData = BtcpayPointOfSaleBaseData & {
	/** JSON object of app items */
	items?: Array<BtcpayAppItem> | null;
};

export type BtcpayPointOfSaleBaseData = BtcpayAppBaseData & {
	/** Display title of the app */
	title?: string | null;
	/** App description */
	description?: string | null;
	/** App view type (e.g., static, cart, etc...) */
	defaultView?: string | null;
	/** Display item selection for keypad */
	showItems?: boolean | null;
	/** Whether the option to enter a custom amount is shown */
	showCustomAmount?: boolean | null;
	/** Whether the option to enter a discount is shown */
	showDiscount?: boolean | null;
	/** Display the search bar */
	showSearch?: boolean | null;
	/** Display the list of categories */
	showCategories?: boolean | null;
	/** Whether the option to enter a tip is shown */
	enableTips?: boolean | null;
	/** Currency used for the app */
	currency?: string | null;
	/** Payment button text template for items with a set price */
	fixedAmountPayButtonText?: string | null;
	/** Payment button text which appears for items which allow user to input a custom amount */
	customAmountPayButtonText?: string | null;
	/** Prompt which appears next to the tip amount field if tipping is enabled */
	tipText?: string | null;
	/** Array of predefined tip percentage amounts */
	customTipPercentages?: Array<number> | null;
	/** URL user is redirected to once invoice is paid */
	redirectUrl?: string | null;
	/** Whether user is redirected to specified redirect URL automatically after the invoice is paid */
	redirectAutomatically?: boolean | null;
	/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
	htmlLang?: string | null;
	/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
	htmlMetaTags?: string | null;
	/** Form ID to request customer data */
	formId?: string | null;
};

/** Identifier of the portal session. */
export type BtcpayPortalSessionId = string;

/** Represents a subscriber portal session used for managing subscriptions, billing, and account details. */
export type BtcpayPortalSessionModel = {
	baseUrl?: BtcpayBaseUrl | null;
	id?: BtcpayPortalSessionId | null;
	/** The subscriber associated with this portal session. */
	subscriber?: BtcpaySubscriberModel | null;
	/** Expiration timestamp for the portal session. */
	expiration?: number | null;
	/** Indicates whether the portal session is expired. */
	isExpired?: boolean | null;
	/** Public URL where the subscriber can access the portal session. */
	url?: string | null;
};

export type BtcpayPullPaymentData = {
	/** Id of the pull payment */
	id?: string | null;
	/** Name given to pull payment when it was created */
	name?: string | null;
	/** Description given to pull payment when it was created */
	description?: string | null;
	/** The currency of the pull payment's amount */
	currency?: string | null;
	/** The amount in the currency of this pull payment as a decimal string */
	amount?: string | null;
	/** If lightning is activated, do not accept BOLT11 invoices with expiration less than … days */
	BOLT11Expiration?: string | null;
	/** Any payouts created for this pull payment will skip the approval phase upon creation */
	autoApproveClaims?: boolean | null;
	/** Whether this pull payment is archived */
	archived?: boolean | null;
	/** The link to a page to claim payouts to this pull payment */
	viewLink?: string | null;
};

export type BtcpayPullPaymentDataList = Array<BtcpayPullPaymentData>;

export type BtcpayReceiptOptions = {
	/** A public page will be accessible once the invoice is settled. If null or unspecified, it will fallback to the store's settings. (The default store settings is true) */
	enabled?: boolean | null;
	/** Show the QR code of the receipt in the public receipt page. If null or unspecified, it will fallback to the store's settings. (The default store setting is true) */
	showQR?: boolean | null;
	/** Show the payment list in the public receipt page. If null or unspecified, it will fallback to the store's settings. (The default store setting is true) */
	showPayments?: boolean | null;
};

export type BtcpayRoleData = {
	/** The role's Id (Same as role if the role is created at server level, if the role is created at the store level the format is `STOREID::ROLE`) */
	id?: string | null;
	/** The role's name */
	role?: string | null;
	/** The permissions attached to this role */
	permissions?: Array<string> | null;
	/** Whether this role is at the scope of the store or scope of the server */
	isServerRole?: boolean | null;
};

/** This is a risk mitigation parameter for the merchant to configure how they want to fulfill orders depending on the number of block confirmations for the transaction made by the consumer on the selected cryptocurrency. `"HighSpeed"`: 0 confirmations (1 confirmation if RBF enabled in transaction)… */
export type BtcpaySpeedPolicy = string;

export type BtcpayStoreBaseData = {
	/** The name of the store */
	name?: string | null;
	/** The absolute HTTP or HTTPS URL of the store */
	website?: string | null;
	/** The support URI of the store, can contain the placeholders `{OrderId}` and `{InvoiceId}`. Can be any valid URI, such as a website, email, and nostr. */
	supportUrl?: string | null;
	/** Absolute URL to a logo file or a reference to an uploaded file id with `fileid:ID` */
	logoUrl?: string | null;
	/** Absolute HTTP or HTTPS URL to CSS file to customize the public/customer-facing pages of the store. (Invoice, Payment Request, Pull Payment, etc.) or a reference to an uploaded file id with `fileid:ID` */
	cssUrl?: string | null;
	/** Absolute URL to a sound file or a reference to an uploaded file id with `fileid:ID` */
	paymentSoundUrl?: string | null;
	/** The brand color of the store in HEX format */
	brandColor?: string | null;
	/** Apply the brand color to the store's backend as well */
	applyBrandColorToBackend?: boolean | null;
	/** The default currency of the store */
	defaultCurrency?: string | null;
	/** Additional rates to track. The rates of those currencies, in addition to the default currency, will be recorded when a new invoice is created. The rates will then be accessible through reports. */
	additionalTrackedRates?: Array<string> | null;
	/** The time after which an invoice is considered expired if not paid. The value will be rounded down to a minute. */
	invoiceExpiration?: BtcpayTimeSpanSeconds | null;
	/** The minimum expiry of BOLT11 invoices accepted for refunds by default. (in days) */
	refundBOLT11Expiration?: BtcpayTimeSpanDays | null;
	/** The time left that will trigger the countdown timer on the checkout page to be shown. The value will be rounded down to a minute. */
	displayExpirationTimer?: BtcpayTimeSpanSeconds | null;
	/** The time after which an invoice which has been paid but not confirmed will be considered invalid. The value will be rounded down to a minute. */
	monitoringExpiration?: BtcpayTimeSpanSeconds | null;
	speedPolicy?: BtcpaySpeedPolicy | null;
	/** The BOLT11 description of the lightning invoice in the checkout. You can use placeholders '{StoreName}', '{ItemDescription}' and '{OrderId}'. */
	lightningDescriptionTemplate?: string | null;
	/** Consider an invoice fully paid, even if the payment is missing 'x' % of the full amount. */
	paymentTolerance?: number | null;
	/** If true, the store does not appear in the stores list by default. */
	archived?: boolean | null;
	/** If true, then no authentication is needed to create invoices on this store. */
	anyoneCanCreateInvoice?: boolean | null;
	/** Additional settings to customize the public receipt */
	receipt?: BtcpayReceiptOptions | null;
	/** If true, lightning payment methods show amount in satoshi in the checkout page. */
	lightningAmountInSatoshi?: boolean | null;
	/** Should private route hints be included in the lightning payment of the checkout page. */
	lightningPrivateRouteHints?: boolean | null;
	/** Unify on-chain and lightning payment URL. */
	onChainWithLnInvoiceFallback?: boolean | null;
	/** If true, fixed-amount invoices with an amount of 0 can be created. */
	allowZeroAmountInvoices?: boolean | null;
	/** After successful payment, should the checkout page redirect the user automatically to the redirect URL of the invoice? */
	redirectAutomatically?: boolean | null;
	showRecommendedFee?: boolean | null;
	/** The fee rate recommendation in the checkout page for the on-chain payment to be confirmed after 'x' blocks. */
	recommendedFeeBlockTarget?: number | null;
	/** The default language to use in the checkout page. (The different translations available are listed [here](https://github.com/btcpayserver/btcpayserver/tree/master/BTCPayServer/wwwroot/locales) */
	defaultLang?: string | null;
	/** The HTML title of the checkout page (when you over the tab in your browser) */
	htmlTitle?: string | null;
	networkFeeMode?: BtcpayNetworkFeeMode | null;
	/** If true, payjoin will be proposed in the checkout page if possible. ([More information](https://docs.btcpayserver.org/Payjoin/)) */
	payJoinEnabled?: boolean | null;
	/** If true, the language on the checkout page will adapt to the language defined by the user's browser settings */
	autoDetectLanguage?: boolean | null;
	/** If true, the "Pay in wallet" button will be shown on the checkout page (Checkout V2) */
	showPayInWalletButton?: boolean | null;
	/** If true, the store header will be shown on the checkout page (Checkout V2) */
	showStoreHeader?: boolean | null;
	/** If true, payments on the checkout page will be celebrated with confetti (Checkout V2) */
	celebratePayment?: boolean | null;
	/** If true, sounds on the checkout page will be enabled (Checkout V2) */
	playSoundOnPayment?: boolean | null;
	/** If true, payment methods are enabled individually upon user interaction in the invoice */
	lazyPaymentMethods?: boolean | null;
	defaultPaymentMethod?: BtcpayPaymentMethodId | null;
	/** The criteria required to activate specific payment methods. */
	paymentMethodCriteria?: Record<string, BtcpayJsonValue> | null;
};

export type BtcpayStoreData = BtcpayStoreBaseData & {
	/** The id of the store */
	id?: string | null;
};

export type BtcpayStoreDataList = Array<BtcpayStoreData>;

/** Store ID of the item */
export type BtcpayStoreId = string;

export type BtcpayStoreInvitationData = {
	/** The id of the invited store */
	storeId?: string | null;
	/** The name of the invited store */
	storeName?: string | null;
	/** The id of the invited user */
	userId?: string | null;
	/** The email of the invited user */
	userEmail?: string | null;
	/** The store role assigned by the invitation */
	roleId?: string | null;
	/** The id of the user who created the invitation */
	invitedByUserId?: string | null;
	/** The invitation creation time */
	created?: string | null;
	/** The invitation expiration time */
	expiresAt?: string | null;
	/** Whether the invitation has expired */
	isExpired?: boolean | null;
	/** Whether the invitation belongs to the authenticated user */
	isForCurrentUser?: boolean | null;
};

export type BtcpayStoreInvitationDataList = Array<BtcpayStoreInvitationData>;

export type BtcpayStoreInvitationResult = Record<string, BtcpayJsonValue>;

export type BtcpayStoreRateConfiguration = {
	/** A spread applies to the rate fetched in `%`. Must be `>= 0` or `<= 100` */
	spread?: string | null;
	/** When `isCustomScript` is `false`, uses this source in the default `effectiveScript`. When `isCustomScript` is `true`, this field is ignored (set to `null`). See `/misc/rate-sources` for available sources. */
	preferredSource?: string | null;
	/** Whether to use `preferredSource` with default script or a custom `effectiveScript`. */
	isCustomScript?: boolean | null;
	/** When `isCustomScript` is `true`, this represent the custom script used to calculate a currency pair's exchange rate. Else, it represent the script generated by the default rules and `preferredSource`. */
	effectiveScript?: string | null;
};

export type BtcpayStoreRateResult = {
	/** Currency pair in the format of `BTC_USD` */
	currencyPair?: string | null;
	/** Errors relating to this currency pair fetching based on your config */
	errors?: Array<string> | null;
	/** the rate fetched based on the currency pair */
	rate?: string | null;
};

export type BtcpayStoreReportField = {
	/** The field name. */
	name?: string | null;
	/** The report provider's field type. */
	type?: string | null;
};

export type BtcpayStoreReportResponse = {
	/** The canonical report name. */
	reportName?: string | null;
	/** The timezone from the search string, when specified. */
	timeZone?: string | null;
	/** The inclusive start of the effective report range. */
	from?: BtcpayUnixTimestamp | null;
	/** The inclusive end of the effective report range. */
	to?: BtcpayUnixTimestamp | null;
	/** The report columns in the same order as each data row. */
	fields?: Array<BtcpayStoreReportField> | null;
	/** The report rows. Datetime values are Unix timestamps. Amount and decimal values are strings to preserve precision. */
	data?: Array<Array<BtcpayJsonValue>> | null;
};

export type BtcpayStoreUserData = {
	/** The id of the user */
	id?: string | null;
	/** The email of the user */
	email?: string | null;
	/** The store role id of the user */
	roleId?: string | null;
};

export type BtcpayStoreUserDataList = Array<BtcpayStoreUserData>;

/** Represents a subscriber of an offering. */
export type BtcpaySubscriberModel = {
	/** Timestamp when the subscription was created. */
	created?: number | null;
	/** Customer associated with the subscription. */
	customer?: BtcpayCustomerModel | null;
	/** Offering associated with the subscription. */
	offering?: BtcpayOfferingModel | null;
	/** Current active plan of the subscriber. */
	plan?: BtcpayOfferingPlanModel | null;
	/** End of the current billing period. */
	periodEnd?: number | null;
	/** End of the subscriber's trial period. */
	trialEnd?: number | null;
	/** End of the grace period. */
	gracePeriodEnd?: number | null;
	/** Indicates if the subscription is active. (Phase is not `Expired`, and not suspended) */
	isActive?: boolean | null;
	/** Indicates if the subscription is suspended. */
	isSuspended?: boolean | null;
	/** Reason for suspension, if applicable. */
	suspensionReason?: string | null;
	/** Indicates if the subscription renews automatically. */
	autoRenew?: boolean | null;
	/** Custom metadata for the subscription. */
	metadata?: Record<string, BtcpayJsonValue> | null;
	/** ID of the invoice being processed. */
	processingInvoiceId?: string | null;
	/** Plan scheduled for next billing cycle. */
	nextPlan?: BtcpayOfferingPlanModel | null;
	/** Plan scheduled to activate at the end of the current billing period. */
	scheduledPlan?: BtcpayOfferingPlanModel | null;
	/** Timestamp when the scheduled plan change will activate. */
	scheduledPlanActivatesAt?: number | null;
	phase?: BtcpaySubscriptionPhase | null;
};

/** Lifecycle phase of the subscription. */
export type BtcpaySubscriptionPhase = string;

export type BtcpayTimeSpan = number;

/** A span of times in days */
export type BtcpayTimeSpanDays = BtcpayTimeSpan;

/** A span of times in minutes */
export type BtcpayTimeSpanMinutes = BtcpayTimeSpan;

/** A span of times in seconds */
export type BtcpayTimeSpanSeconds = BtcpayTimeSpan;

export type BtcpayTransactionStatus = string;

/** A unix timestamp in seconds */
export type BtcpayUnixTimestamp = number;

export type BtcpayWebhookData = BtcpayWebhookDataBase & {
	/** The id of the webhook */
	id?: string | null;
};

export type BtcpayWebhookDataBase = {
	/** Whether this webhook is enabled or not */
	enabled?: boolean | null;
	/** If true, BTCPay Server will retry to redeliver any failed delivery after 10 seconds, 1 minutes and up to 6 times after 10 minutes. */
	automaticRedelivery?: boolean | null;
	/** The endpoint where BTCPay Server will make the POST request with the webhook body */
	url?: string | null;
	/** Which event should be received by this endpoint */
	authorizedEvents?: {
		/** If true, the endpoint will receive all events related to the store. */
		everything?: boolean | null;
		/** If `everything` is false, the specific events that the endpoint is interested in. Current events are: `InvoiceCreated`, `InvoiceReceivedPayment`, `InvoiceProcessing`, `InvoiceExpired`, `InvoiceSettled`, `InvoiceInvalid`, `InvoicePaymentSettled`, `PaymentRequestCreated`, `PaymentRequestUpdated`,… */
		specificEvents?: Array<string> | null;
	} | null;
};

export type BtcpayWebhookDataCreateResult = BtcpayWebhookData &
	Record<string, BtcpayJsonValue>;

export type BtcpayWebhookDataList = Array<BtcpayWebhookData>;

export type BtcpayWebhookDeliveryData = {
	/** The id of the delivery */
	id?: string | null;
	/** Timestamp of when the delivery should have been broadcasted */
	timestamp?: BtcpayUnixTimestamp | null;
	/** Timestamp of when the delivery has actually been broadcasted. A delay with `timestamp` means your service either failed to process earlier deliveries or is taking too long to respond. */
	deliveryTime?: BtcpayUnixTimestamp | null;
	/** HTTP code received by the remote service, if any. */
	httpCode?: number | null;
	/** User friendly error message, if any. */
	errorMessage?: string | null;
	/** Whether the delivery failed or not (possible values are: `Failed`, `HttpError`, `HttpSuccess`) */
	status?: string | null;
};

export type BtcpayWebhookDeliveryList = Array<BtcpayWebhookDeliveryData>;

export type BtcpayOperationInputs = {
	'apiKeys.create': {
		/** The label of the new API Key */
		label?: string | null;
		/** The permissions granted to this API Key (See API Key Authentication) */
		permissions?: Array<string> | null;
	};
	'apiKeys.createForUser': {
		/** The user's id or email */
		idOrEmail: string;
		/** The label of the new API Key */
		label?: string | null;
		/** The permissions granted to this API Key (See API Key Authentication) */
		permissions?: Array<string> | null;
	};
	'apiKeys.getCurrent': Record<string, never>;
	'apiKeys.revoke': {
		/** The ID of the API Key to revoke */
		apiKeyId: string;
	};
	'apiKeys.revokeCurrent': Record<string, never>;
	'apiKeys.revokeForUser': {
		/** The user's id or email */
		idOrEmail: string;
		/** The ID of the API Key to revoke */
		apiKeyId: string;
	};
	'apps.createCrowdfund': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Id of the app */
		id?: string;
		/** Name given to the app when it was created */
		appName?: string;
		/** UNIX timestamp for when the app was created */
		created?: number;
		/** Type of the app which was created */
		appType?: string;
		/** If true, the app does not appear in the apps list by default. */
		archived?: boolean | null;
		/** Display title of the app */
		title?: string | null;
		/** App description */
		description?: string | null;
		/** Whether the app is enabled to be viewed by everyone */
		enabled?: boolean | null;
		/** Whether contributions over the set target amount are allowed */
		enforceTargetAmount?: boolean | null;
		/** UNIX timestamp for crowdfund start time (https://www.unixtimestamp.com/) */
		startDate?: BtcpayUnixTimestampInput | null;
		/** UNIX timestamp for crowdfund end time (https://www.unixtimestamp.com/) */
		endDate?: BtcpayUnixTimestampInput | null;
		/** Target currency for the crowdfund */
		targetCurrency?: string | null;
		/** Target amount for the crowdfund */
		targetAmount?: number | null;
		/** URL for image used as a cover image for the app */
		mainImageUrl?: string | null;
		/** Tagline for the app displayed to user */
		tagline?: string | null;
		/** Whether sounds on new contributions are enabled */
		soundsEnabled?: boolean | null;
		/** Whether background animations on new contributions are enabled */
		animationsEnabled?: boolean | null;
		/** Contribution goal reset frequency amount */
		resetEveryAmount?: number | null;
		/** Contribution goal reset frequency */
		resetEvery?: 'Never' | 'Hour' | 'Day' | 'Month' | 'Year' | null;
		/** Whether perk values are displayed */
		displayPerksValue?: boolean | null;
		/** Whether perk ranking is displayed */
		displayPerksRanking?: boolean | null;
		/** Whether perks are sorted by popularity */
		sortPerksByPopularity?: boolean | null;
		/** Array of custom sounds which can be used on new contributions */
		sounds?: Array<string> | null;
		/** Array of custom HEX colors which can be used for background animations on new contributions */
		animationColors?: Array<string> | null;
		/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
		htmlLang?: string | null;
		/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
		htmlMetaTags?: string | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** JSON of perks available in the app */
		perksTemplate?: string;
	};
	'apps.createPointOfSale': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Id of the app */
		id?: string;
		/** Name given to the app when it was created */
		appName?: string;
		/** UNIX timestamp for when the app was created */
		created?: number;
		/** Type of the app which was created */
		appType?: string;
		/** If true, the app does not appear in the apps list by default. */
		archived?: boolean | null;
		/** Display title of the app */
		title?: string | null;
		/** App description */
		description?: string | null;
		/** App view type (e.g., static, cart, etc...) */
		defaultView?: 'Static' | 'Cart' | 'Light' | 'Print' | null;
		/** Display item selection for keypad */
		showItems?: boolean | null;
		/** Whether the option to enter a custom amount is shown */
		showCustomAmount?: boolean | null;
		/** Whether the option to enter a discount is shown */
		showDiscount?: boolean | null;
		/** Display the search bar */
		showSearch?: boolean | null;
		/** Display the list of categories */
		showCategories?: boolean | null;
		/** Whether the option to enter a tip is shown */
		enableTips?: boolean | null;
		/** Currency used for the app */
		currency?: string | null;
		/** Payment button text template for items with a set price */
		fixedAmountPayButtonText?: string | null;
		/** Payment button text which appears for items which allow user to input a custom amount */
		customAmountPayButtonText?: string | null;
		/** Prompt which appears next to the tip amount field if tipping is enabled */
		tipText?: string | null;
		/** Array of predefined tip percentage amounts */
		customTipPercentages?: Array<number> | null;
		/** URL user is redirected to once invoice is paid */
		redirectUrl?: string | null;
		/** Whether user is redirected to specified redirect URL automatically after the invoice is paid */
		redirectAutomatically?: boolean | null;
		/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
		htmlLang?: string | null;
		/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
		htmlMetaTags?: string | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** JSON of item available in the app */
		template?: string;
	};
	'apps.delete': {
		/** App ID */
		appId: string;
	};
	'apps.deleteItemImage': {
		/** App ID */
		appId: string;
		/** The file ID */
		fileId: string;
	};
	'apps.get': {
		/** App ID */
		appId: string;
	};
	'apps.getCrowdfund': {
		/** App ID */
		appId: string;
	};
	'apps.getPointOfSale': {
		/** App ID */
		appId: string;
	};
	'apps.getSales': {
		/** App ID */
		appId: string;
		/** How many of the last days */
		numberOfDays?: number | null;
	};
	'apps.getTopItems': {
		/** App ID */
		appId: string;
		/** How many of the items */
		count?: number | null;
		/** Offset for paging */
		offset?: number | null;
	};
	'apps.list': Record<string, never>;
	'apps.listForStore': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'apps.updateCrowdfund': {
		/** App ID */
		appId: string;
		/** Id of the app */
		id?: string;
		/** Name given to the app when it was created */
		appName?: string;
		/** Id of the store to which the app belongs */
		storeId?: BtcpayStoreIdInput;
		/** UNIX timestamp for when the app was created */
		created?: number;
		/** Type of the app which was created */
		appType?: string;
		/** If true, the app does not appear in the apps list by default. */
		archived?: boolean | null;
		/** Display title of the app */
		title?: string | null;
		/** App description */
		description?: string | null;
		/** Whether the app is enabled to be viewed by everyone */
		enabled?: boolean | null;
		/** Whether contributions over the set target amount are allowed */
		enforceTargetAmount?: boolean | null;
		/** UNIX timestamp for crowdfund start time (https://www.unixtimestamp.com/) */
		startDate?: BtcpayUnixTimestampInput | null;
		/** UNIX timestamp for crowdfund end time (https://www.unixtimestamp.com/) */
		endDate?: BtcpayUnixTimestampInput | null;
		/** Target currency for the crowdfund */
		targetCurrency?: string | null;
		/** Target amount for the crowdfund */
		targetAmount?: number | null;
		/** URL for image used as a cover image for the app */
		mainImageUrl?: string | null;
		/** Tagline for the app displayed to user */
		tagline?: string | null;
		/** Whether sounds on new contributions are enabled */
		soundsEnabled?: boolean | null;
		/** Whether background animations on new contributions are enabled */
		animationsEnabled?: boolean | null;
		/** Contribution goal reset frequency amount */
		resetEveryAmount?: number | null;
		/** Contribution goal reset frequency */
		resetEvery?: 'Never' | 'Hour' | 'Day' | 'Month' | 'Year' | null;
		/** Whether perk values are displayed */
		displayPerksValue?: boolean | null;
		/** Whether perk ranking is displayed */
		displayPerksRanking?: boolean | null;
		/** Whether perks are sorted by popularity */
		sortPerksByPopularity?: boolean | null;
		/** Array of custom sounds which can be used on new contributions */
		sounds?: Array<string> | null;
		/** Array of custom HEX colors which can be used for background animations on new contributions */
		animationColors?: Array<string> | null;
		/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
		htmlLang?: string | null;
		/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
		htmlMetaTags?: string | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** JSON of perks available in the app */
		perksTemplate?: string;
	};
	'apps.updatePointOfSale': {
		/** App ID */
		appId: string;
		/** Id of the app */
		id?: string;
		/** Name given to the app when it was created */
		appName?: string;
		/** Id of the store to which the app belongs */
		storeId?: BtcpayStoreIdInput;
		/** UNIX timestamp for when the app was created */
		created?: number;
		/** Type of the app which was created */
		appType?: string;
		/** If true, the app does not appear in the apps list by default. */
		archived?: boolean | null;
		/** Display title of the app */
		title?: string | null;
		/** App description */
		description?: string | null;
		/** App view type (e.g., static, cart, etc...) */
		defaultView?: 'Static' | 'Cart' | 'Light' | 'Print' | null;
		/** Display item selection for keypad */
		showItems?: boolean | null;
		/** Whether the option to enter a custom amount is shown */
		showCustomAmount?: boolean | null;
		/** Whether the option to enter a discount is shown */
		showDiscount?: boolean | null;
		/** Display the search bar */
		showSearch?: boolean | null;
		/** Display the list of categories */
		showCategories?: boolean | null;
		/** Whether the option to enter a tip is shown */
		enableTips?: boolean | null;
		/** Currency used for the app */
		currency?: string | null;
		/** Payment button text template for items with a set price */
		fixedAmountPayButtonText?: string | null;
		/** Payment button text which appears for items which allow user to input a custom amount */
		customAmountPayButtonText?: string | null;
		/** Prompt which appears next to the tip amount field if tipping is enabled */
		tipText?: string | null;
		/** Array of predefined tip percentage amounts */
		customTipPercentages?: Array<number> | null;
		/** URL user is redirected to once invoice is paid */
		redirectUrl?: string | null;
		/** Whether user is redirected to specified redirect URL automatically after the invoice is paid */
		redirectAutomatically?: boolean | null;
		/** Used for SEO, the [HTML Lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) of the page */
		htmlLang?: string | null;
		/** Used for SEO, the [Meta tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta) of the page */
		htmlMetaTags?: string | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** JSON of item available in the app */
		template?: string;
	};
	'apps.uploadItemImage': {
		/** App ID */
		appId: string;
		/** The image */
		file?: FileInput;
	};
	'files.delete': {
		/** The file to delete */
		fileId: string;
	};
	'files.get': {
		/** The file information to fetch */
		fileId: string;
	};
	'files.list': Record<string, never>;
	'files.upload': {
		/** The profile picture */
		file?: FileInput;
	};
	'invitations.accept': {
		/** The raw store invitation token */
		token: string;
	};
	'invitations.decline': {
		/** The raw store invitation token */
		token: string;
	};
	'invitations.get': {
		/** The raw store invitation token */
		token: string;
	};
	'invoices.activatePaymentMethod': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
	};
	'invoices.archive': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
	};
	'invoices.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		metadata?: BtcpayInvoiceMetadataInput;
		/** Additional settings to customize the checkout flow */
		checkout?: BtcpayCheckoutOptionsInput | null;
		/** Additional settings to customize the public receipt */
		receipt?: BtcpayReceiptOptionsInput | null;
		/** The amount of the invoice. If null or unspecified, the invoice will be a top-up invoice. (ie. The invoice will consider any payment as a full payment) */
		amount?: string | null;
		/** The currency of the invoice (if null, empty or unspecified, the currency will be the store's settings default)' */
		currency?: string | null;
		/** Additional search term to help you find this invoice via text search */
		additionalSearchTerms?: Array<string> | null;
	};
	'invoices.get': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** Includes payment methods available to the response */
		includePaymentMethods?: boolean;
	};
	'invoices.getRefundTriggerData': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
	};
	'invoices.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Array of OrderIds to fetch the invoices for */
		orderId?: Array<string>;
		/** A term that can help locating specific invoices. */
		textSearch?: string;
		/** Array of statuses of invoices to be fetched */
		status?: BtcpayInvoiceStatusInput;
		/** End date of the period to retrieve invoices */
		endDate?: BtcpayUnixTimestampInput;
		/** Includes payment methods available to the response */
		includePaymentMethods?: boolean;
		/** Number of records returned in response */
		take?: number | null;
		/** Number of records to skip */
		skip?: number | null;
		/** Start date of the period to retrieve invoices */
		startDate?: BtcpayUnixTimestampInput;
	};
	'invoices.listPaymentMethods': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** If `true`, `additionalData` might include sensitive data (such as xpub). Requires the permission `btcpay.store.canmodifystoresettings`. */
		includeSensitive?: boolean;
		/** If default or true, only returns payments which are accounted (in Bitcoin, this mean not returning RBF'd or double spent payments) */
		onlyAccountedPayments?: boolean;
	};
	'invoices.markStatus': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** Mark an invoice as completed or invalid. */
		status?: BtcpayInvoiceStatusMarkInput;
	};
	'invoices.refund': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		/** Name of the pull payment (Default: 'Refund' followed by the invoice id) */
		name?: string | null;
		/** Description of the pull payment */
		description?: string;
		/** The list of payout methods the refund can be claimed in. Available options can be queried from the `StorePaymentMethods_GetStorePaymentMethods` endpoint. If `null`, falls back to the deprecated single payout method, and if that is also `null`, to the default payout method of the original invoice. */
		payoutMethods?: Array<string> | null;
		/** * `RateThen`: Refund the crypto currency price, at the rate the invoice got paid. * `CurrentRate`: Refund the crypto currency price, at the current rate. *`Fiat`: Refund the invoice currency, at the rate when the refund will be sent. *`OverpaidAmount`: Refund the crypto currency amount that was… */
		refundVariant:
			| 'CurrentRate'
			| 'Custom'
			| 'Fiat'
			| 'OverpaidAmount'
			| 'RateThen';
		/** Optional percentage by which to reduce the refund, e.g. as processing charge or to compensate for the mining fee. */
		subtractPercentage?: string;
		/** The amount to refund if the `refundVariant` is `Custom`. */
		customAmount?: string;
		/** The currency to refund if the `refundVariant` is `Custom` */
		customCurrency?: string;
	};
	'invoices.unarchive': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
	};
	'invoices.update': {
		/** The invoice ID */
		invoiceId: BtcpayInvoiceIdInput;
		metadata?: BtcpayInvoiceMetadataInput;
	};
	'lightningAddresses.delete': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The lightning address username */
		username: string;
	};
	'lightningAddresses.get': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The lightning address username */
		username: string;
	};
	'lightningAddresses.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'lightningAddresses.upsert': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** the lightning address username */
		username: string;
		/** The currency to generate the invoices for this lightning address in. Leave null lto use the store default. */
		currencyCode?: string | null;
		/** The minimum amount in sats this ln address allows */
		min?: string | null;
		/** The maximum amount in sats this ln address allows */
		max?: string | null;
		/** The invoice metadata as JSON. */
		invoiceMetadata?: Record<string, BtcpayJsonValue> | null;
	};
	'notifications.delete': {
		/** The notification to remove */
		id: string;
	};
	'notifications.get': {
		/** The notification to fetch */
		id: string;
	};
	'notifications.getSettings': Record<string, never>;
	'notifications.list': {
		/** Array of store ids to fetch the notifications for */
		storeId?: Array<string>;
		/** Number of records returned in response */
		take?: number | null;
		/** Number of records to skip */
		skip?: number | null;
		/** filter by seen notifications */
		seen?: string | null;
	};
	'notifications.update': {
		/** The notification to update */
		id: string;
		/** Sets the notification as seen/unseen. If left null, sets it to the opposite value */
		seen?: boolean | null;
	};
	'notifications.updateSettings': {
		/** List of the notification type identifiers, which should be disabled. Can also be a single item 'all'. */
		disabled?: Array<string>;
	};
	'offerings.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Display name of the related [application](#tag/Apps). */
		appName: string | null;
		/** The default URL to redirect to after a plan checkout is successful. */
		successRedirectUrl?: string | null;
		/** Custom metadata for the offering. */
		metadata?: Record<string, BtcpayJsonValue> | null;
		/** List of features included in this offering. */
		features?: Array<BtcpayFeatureModelInput> | null;
	};
	'offerings.createPlan': {
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Display name of the plan. */
		name?: string;
		/** Short description of the plan. */
		description?: string;
		/** Currency code for the plan price. */
		currency?: string;
		/** Number of grace period days after expiry. */
		gracePeriodDays?: number | null;
		/** Indicates if the plan is activated before payment confirmation. */
		optimisticActivation?: boolean | null;
		/** Price of the plan as a numeric string. */
		price?: string | null;
		/** Indicates if the plan can be renewed. */
		renewable?: boolean | null;
		/** Number of trial days before billing. */
		trialDays?: number | null;
		/** Custom metadata for the plan. */
		metadata?: Record<string, BtcpayJsonValue>;
		/** Recurring interval for billing. */
		recurringType?: 'Lifetime' | 'Monthly' | 'Quarterly' | 'Yearly' | null;
		/** List of features from the offering included in this plan. */
		features?: Array<string> | null;
	};
	'offerings.get': {
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'offerings.getPlan': {
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** Plan's ID */
		planId: BtcpayPlanIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'offerings.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'offerings.update': {
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Display name of the related [application](#tag/Apps). */
		appName: string | null;
		/** The default URL to redirect to after a plan checkout is successful. */
		successRedirectUrl?: string | null;
		/** Custom metadata for the offering. */
		metadata?: Record<string, BtcpayJsonValue> | null;
		/** List of features included in this offering. */
		features?: Array<BtcpayFeatureModelInput> | null;
	};
	'offerings.updatePlan': {
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** Plan's ID */
		planId: BtcpayPlanIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Display name of the plan. */
		name?: string;
		/** Short description of the plan. */
		description?: string;
		/** Currency code for the plan price. */
		currency?: string;
		/** Number of grace period days after expiry. */
		gracePeriodDays?: number | null;
		/** Indicates if the plan is activated before payment confirmation. */
		optimisticActivation?: boolean | null;
		/** Price of the plan as a numeric string. */
		price?: string | null;
		/** Indicates if the plan can be renewed. */
		renewable?: boolean | null;
		/** Number of trial days before billing. */
		trialDays?: number | null;
		/** Custom metadata for the plan. */
		metadata?: Record<string, BtcpayJsonValue>;
		/** Recurring interval for billing. */
		recurringType?: 'Lifetime' | 'Monthly' | 'Quarterly' | 'Yearly' | null;
		/** List of features from the offering included in this plan. */
		features?: Array<string> | null;
	};
	'paymentMethods.delete': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'paymentMethods.get': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Fetch the config of the payment methods, if `true`, the permission `btcpay.store.canmodifystoresettings` is required. */
		includeConfig?: boolean;
	};
	'paymentMethods.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Fetch payment methods that are enabled/disabled only */
		onlyEnabled?: boolean;
		/** Fetch the config of the payment methods, if `true`, the permission `btcpay.store.canmodifystoresettings` is required. */
		includeConfig?: boolean;
	};
	'paymentMethods.previewAddresses': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The payment method id of the payment method to update */
		paymentMethodId: string;
		/** From which index to fetch the addresses */
		offset?: number;
		/** Number of addresses to preview */
		count?: number;
	};
	'paymentMethods.previewProposedAddresses': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** From which index to fetch the addresses */
		offset?: number;
		/** Number of addresses to preview */
		count?: number;
		/** The derivation scheme */
		derivationScheme?: string;
	};
	'paymentMethods.update': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Whether the payment method is enabled, leave null or unspecified to not change current setting */
		enabled?: boolean | null;
		/** The new payment method config, leave null or unspecified to not change current setting */
		config?:
			| (
					| BtcpayLNURLPayPaymentMethodBaseDataInput
					| BtcpayLightningNetworkPaymentMethodBaseDataInput
					| BtcpayOnChainPaymentMethodBaseDataInput
					| Record<string, BtcpayJsonValue>
					| string
			  )
			| null;
	};
	'paymentRequests.archive': {
		/** The payment request to remove */
		paymentRequestId: string;
	};
	'paymentRequests.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The amount of the payment request */
		amount?: string;
		/** The title of the payment request */
		title?: string;
		/** The currency of the payment request. If empty, the store's default currency code will be used. */
		currency?: string | null;
		/** The email used in invoices generated by the payment request */
		email?: string | null;
		/** The description of the payment request */
		description?: string | null;
		/** The expiry date of the payment request */
		expiryDate?: BtcpayUnixTimestampInput | null;
		/** An optional user-defined identifier for this payment request. */
		referenceId?: string | null;
		/** Whether to allow users to create invoices that partially pay the payment request */
		allowCustomPaymentAmounts?: boolean | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** Form data response */
		formResponse?: Record<string, BtcpayJsonValue> | null;
	};
	'paymentRequests.createInvoice': {
		/** The payment request to create */
		paymentRequestId: string;
		/** The amount of the invoice. If `null` or `unspecified`, it will be set to the payment request's due amount. Note that the payment's request `allowCustomPaymentAmounts` must be `true`, or a 422 error will be sent back.' */
		amount?: string | null;
		/** If `true`, this endpoint will not necessarily create a new invoice, and instead attempt to give back a pending one for this payment request. */
		allowPendingInvoiceReuse?: boolean | null;
	};
	'paymentRequests.get': {
		/** The payment request to fetch */
		paymentRequestId: string;
	};
	'paymentRequests.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'paymentRequests.update': {
		/** The payment request to update */
		paymentRequestId: string;
		/** The amount of the payment request */
		amount?: string;
		/** The title of the payment request */
		title?: string;
		/** The currency of the payment request. If empty, the store's default currency code will be used. */
		currency?: string | null;
		/** The email used in invoices generated by the payment request */
		email?: string | null;
		/** The description of the payment request */
		description?: string | null;
		/** The expiry date of the payment request */
		expiryDate?: BtcpayUnixTimestampInput | null;
		/** An optional user-defined identifier for this payment request. */
		referenceId?: string | null;
		/** Whether to allow users to create invoices that partially pay the payment request */
		allowCustomPaymentAmounts?: boolean | null;
		/** Form ID to request customer data */
		formId?: string | null;
		/** Form data response */
		formResponse?: Record<string, BtcpayJsonValue> | null;
	};
	'payoutProcessors.getLightning': {
		/** The payout method id */
		payoutMethodId: BtcpayPayoutMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'payoutProcessors.getOnChain': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'payoutProcessors.list': Record<string, never>;
	'payoutProcessors.listForStore': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'payoutProcessors.listLightning': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'payoutProcessors.listOnChain': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'payoutProcessors.remove': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The processor */
		processor: string;
	};
	'payoutProcessors.updateLightning': {
		/** The payout method id */
		payoutMethodId: BtcpayPayoutMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** How often should the processor run */
		intervalSeconds?: BtcpayTimeSpanSecondsInput;
		/** How many failures should the processor tolerate before cancelling the payout */
		cancelPayoutAfterFailures?: number | null;
		/** Skip the interval when ane eligible payout has been approved (or created with pre-approval) */
		processNewPayoutsInstantly?: boolean;
	};
	'payoutProcessors.updateOnChain': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** How many blocks should the fee rate calculation target to confirm in. Set to 1 if not provided */
		feeTargetBlock?: number | null;
		/** How often should the processor run */
		intervalSeconds?: BtcpayTimeSpanSecondsInput;
		/** Only process payouts when this payout sum is reached. */
		threshold?: string;
		/** Skip the interval when ane eligible payout has been approved (or created with pre-approval) */
		processNewPayoutsInstantly?: boolean;
	};
	'payoutProcessors.updateOnChainForStore': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** How many blocks should the fee rate calculation target to confirm in. Set to 1 if not provided */
		feeTargetBlock?: number | null;
		/** How often should the processor run */
		intervalSeconds?: BtcpayTimeSpanSecondsInput;
		/** Only process payouts when this payout sum is reached. */
		threshold?: string;
		/** Skip the interval when ane eligible payout has been approved (or created with pre-approval) */
		processNewPayoutsInstantly?: boolean;
	};
	'payouts.approve': {
		/** The ID of the payout */
		payoutId: string;
		/** The revision number of the payout being modified */
		revision?: number;
		/** The rate rule to calculate the rate of the payout. This can also be a fixed decimal. (if null or unspecified, will use the same rate setting as the store's settings) */
		rateRule?: string | null;
	};
	'payouts.cancel': {
		/** The ID of the payout */
		payoutId: string;
	};
	'payouts.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The destination of the payout (can be an address or a BIP21 url) */
		destination?: string;
		/** The amount of the payout in the currency of the pull payment (eg. USD). */
		amount?: string;
		payoutMethodId?: BtcpayPayoutMethodIdInput;
		/** The pull payment to create this for. Optional. */
		pullPaymentId?: string;
		/** Whether to approve this payout automatically upon creation */
		approved?: boolean;
		/** Additional metadata to store with the payout */
		metadata?: Record<string, BtcpayJsonValue>;
	};
	'payouts.get': {
		/** The ID of the payout */
		payoutId: string;
	};
	'payouts.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Whether this should list cancelled payouts */
		includeCancelled?: boolean;
	};
	'payouts.mark': {
		/** The ID of the payout */
		payoutId: string;
		state?: BtcpayPayoutStateInput;
		paymentProof?: BtcpayPayoutPaymentProofInput;
	};
	'payouts.markPaid': {
		/** The ID of the payout */
		payoutId: string;
	};
	'planCheckouts.create': {
		storeId?: BtcpayStoreIdInput;
		offeringId?: BtcpayOfferingIdInput;
		planId?: BtcpayPlanIdInput;
		customerSelector?: BtcpayCustomerSelectorInput;
		/** How long the checkout session is valid, in minutes. */
		durationMinutes?: number | null;
		onPayBehavior?: BtcpayOnPayBehaviorInput | null;
		/** Metadata used when creating a new subscriber. */
		newSubscriberMetadata?: Record<string, BtcpayJsonValue>;
		/** Metadata attached to the created invoice. */
		invoiceMetadata?: Record<string, BtcpayJsonValue>;
		/** Custom metadata for the checkout session. */
		metadata?: Record<string, BtcpayJsonValue>;
		/** Indicates if the checkout starts a trial. */
		isTrial?: boolean | null;
		/** Amount of credit to purchase. */
		creditPurchase?: string | null;
		/** URL to redirect the user after checkout success. (This default to offering's successRedirectLink, also, the `checkoutPlanId` query parameter will be added to the URL.) */
		successRedirectLink?: string;
		/** Email address for creating a new subscriber. Keep `null` to let the user choose an email address in the checkout page. */
		newSubscriberEmail?: string | null;
	};
	'planCheckouts.get': {
		/** Unique identifier of the plan checkout session. */
		checkoutId: BtcpayPlanCheckoutIdInput;
	};
	'planCheckouts.proceed': {
		/** Unique identifier of the plan checkout session. */
		checkoutId: BtcpayPlanCheckoutIdInput;
		/** Optional customer email used when proceeding with the checkout. */
		email?: string;
	};
	'pullPayments.archive': {
		/** The ID of the pull payment */
		pullPaymentId: string;
	};
	'pullPayments.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The name of the pull payment */
		name?: string | null;
		/** The description of the pull payment */
		description?: string | null;
		/** The amount in `currency` of this pull payment as a decimal string */
		amount?: string;
		/** The currency of the amount. */
		currency?: string;
		/** If lightning is activated, do not accept BOLT11 invoices with expiration less than … days */
		BOLT11Expiration?: string | null;
		/** Any payouts created for this pull payment will skip the approval phase upon creation */
		autoApproveClaims?: boolean | null;
		/** When this pull payment is effective. Already started if null or unspecified. */
		startsAt?: number | null;
		/** When this pull payment expires. Never expires if null or unspecified. */
		expiresAt?: number | null;
		/** The list of supported payout methods supported by this pull payment. Available options can be queried from the `StorePaymentMethods_GetStorePaymentMethods` endpoint. If `null`, all available payout methods will be supported. */
		payoutMethods?: Array<string> | null;
	};
	'pullPayments.createPayout': {
		/** The ID of the pull payment */
		pullPaymentId: string;
		/** The destination of the payout (can be an address or a BIP21 url) */
		destination?: string;
		/** The amount of the payout in the currency of the pull payment (eg. USD). */
		amount?: string;
		payoutMethodId?: BtcpayPayoutMethodIdInput;
	};
	'pullPayments.get': {
		/** The ID of the pull payment */
		pullPaymentId: string;
	};
	'pullPayments.getLnurl': {
		/** The ID of the pull payment */
		pullPaymentId: string;
	};
	'pullPayments.getPayout': {
		/** The ID of the pull payment */
		pullPaymentId: string;
		/** The ID of the pull payment payout */
		payoutId: string;
	};
	'pullPayments.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Whether this should list archived pull payments */
		includeArchived?: boolean;
	};
	'pullPayments.listPayouts': {
		/** The ID of the pull payment */
		pullPaymentId: string;
		/** Whether this should list cancelled payouts */
		includeCancelled?: boolean;
	};
	'reports.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'reports.run': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** A report search string containing a report view and date range. */
		search: string;
	};
	'server.getEmailSettings': Record<string, never>;
	'server.getHealth': Record<string, never>;
	'server.getInfo': Record<string, never>;
	'server.listLanguages': Record<string, never>;
	'server.listPermissions': Record<string, never>;
	'server.listRateSources': Record<string, never>;
	'server.listRoles': Record<string, never>;
	'server.updateEmailSettings': {
		/** The sender email address */
		from?: string;
		/** SMTP server host */
		server?: string;
		/** SMTP server port */
		port?: number;
		/** SMTP username */
		login?: string;
		/** Disable TLS certificate security checks */
		disableCertificateCheck?: boolean;
		/** SMTP password. Null or empty preserves the saved password only when login is provided and server is unchanged. */
		password?: string | null;
		/** Indicates if stores can use server email settings */
		enableStoresToUseServerEmailSettings?: boolean;
	};
	'serverLightning.connectToNode': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** Node URI in the form `pubkey@endpoint[:port]` */
		nodeURI?: string | null;
	};
	'serverLightning.createInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** Amount wrapped in a string, represented in a millisatoshi string. (1000 millisatoshi = 1 satoshi) */
		amount?: string;
		/** Description of the invoice in the BOLT11 */
		description?: string | null;
		/** If `descriptionHashOnly` is `true` (default is `false`), then the BOLT11 returned contains a hash of the `description`, rather than the `description`, itself. This allows for much longer descriptions, but they must be communicated via some other mechanism. */
		descriptionHashOnly?: boolean | null;
		/** Expiration time in seconds */
		expiry?: BtcpayTimeSpanSecondsInput;
		/** True if the invoice should include private route hints */
		privateRouteHints?: boolean | null;
	};
	'serverLightning.getBalance': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'serverLightning.getDepositAddress': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'serverLightning.getHistogram': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'serverLightning.getInfo': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'serverLightning.getInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The id of the lightning invoice. */
		id: string;
	};
	'serverLightning.getPayment': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The payment hash of the lightning payment. */
		paymentHash: string;
	};
	'serverLightning.listChannels': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'serverLightning.listInvoices': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** Limit to pending invoices only */
		pendingOnly?: boolean | null;
		/** The index of an invoice that will be used as the start of the list */
		offsetIndex?: number | null;
	};
	'serverLightning.listPayments': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** Also include pending payments */
		includePending?: boolean | null;
		/** The index of a payment that will be used as the start of the list */
		offsetIndex?: number | null;
	};
	'serverLightning.openChannel': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** Node URI in the form `pubkey@endpoint[:port]` */
		nodeURI?: string;
		/** The amount to fund (in satoshi) */
		channelAmount?: string;
		/** The amount to fund (in satoshi per byte) */
		feeRate?: number;
	};
	'serverLightning.payInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The BOLT11 of the invoice to pay */
		BOLT11?: string;
		/** Optional explicit payment amount in millisatoshi (if specified, it overrides the BOLT11 amount) */
		amount?: string | null;
		/** The fee limit expressed as a percentage of the payment amount */
		maxFeePercent?: string | null;
		/** The fee limit expressed as a fixed amount in satoshi */
		maxFeeFlat?: string | null;
		/** The number of seconds after which the payment times out */
		sendTimeout?: BtcpayTimeSpanSecondsInput | null;
	};
	'storeLightning.connectToNode': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Node URI in the form `pubkey@endpoint[:port]` */
		nodeURI?: string | null;
	};
	'storeLightning.createInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Amount wrapped in a string, represented in a millisatoshi string. (1000 millisatoshi = 1 satoshi) */
		amount?: string;
		/** Description of the invoice in the BOLT11 */
		description?: string | null;
		/** If `descriptionHashOnly` is `true` (default is `false`), then the BOLT11 returned contains a hash of the `description`, rather than the `description`, itself. This allows for much longer descriptions, but they must be communicated via some other mechanism. */
		descriptionHashOnly?: boolean | null;
		/** Expiration time in seconds */
		expiry?: BtcpayTimeSpanSecondsInput;
		/** True if the invoice should include private route hints */
		privateRouteHints?: boolean | null;
	};
	'storeLightning.getBalance': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeLightning.getDepositAddress': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
	};
	'storeLightning.getHistogram': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeLightning.getInfo': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeLightning.getInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The id of the lightning invoice. */
		id: string;
	};
	'storeLightning.getPayment': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The payment hash of the lightning payment. */
		paymentHash: string;
	};
	'storeLightning.listChannels': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeLightning.listInvoices': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Limit to pending invoices only */
		pendingOnly?: boolean | null;
		/** The index of an invoice that will be used as the start of the list */
		offsetIndex?: number | null;
	};
	'storeLightning.listPayments': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Also include pending payments */
		includePending?: boolean | null;
		/** The index of an invoice that will be used as the start of the list */
		offsetIndex?: number | null;
	};
	'storeLightning.openChannel': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Node URI in the form `pubkey@endpoint[:port]` */
		nodeURI?: string;
		/** The amount to fund (in satoshi) */
		channelAmount?: string;
		/** The amount to fund (in satoshi per byte) */
		feeRate?: number;
	};
	'storeLightning.payInvoice': {
		/** The cryptoCode of the lightning-node to query */
		cryptoCode: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The BOLT11 of the invoice to pay */
		BOLT11?: string;
		/** Optional explicit payment amount in millisatoshi (if specified, it overrides the BOLT11 amount) */
		amount?: string | null;
		/** The fee limit expressed as a percentage of the payment amount */
		maxFeePercent?: string | null;
		/** The fee limit expressed as a fixed amount in satoshi */
		maxFeeFlat?: string | null;
		/** The number of seconds after which the payment times out */
		sendTimeout?: BtcpayTimeSpanSecondsInput | null;
	};
	'storeUsers.add': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The id or email of the user */
		id?: string;
		/** The role of the user. Default roles are `Owner`, `Manager`, `Employee` and `Guest` */
		storeRole?: string;
		/** Whether to create a store invitation instead of adding the user directly. Defaults to `true`. Setting this to `false` requires server settings permission. */
		requireInvitation?: boolean | null;
	};
	'storeUsers.cancelInvitation': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The user's id or email */
		idOrEmail: string;
	};
	'storeUsers.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeUsers.listInvitations': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'storeUsers.remove': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The user's id or email */
		idOrEmail: string;
	};
	'storeUsers.resendInvitation': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The user's id or email */
		idOrEmail: string;
	};
	'storeUsers.update': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The user's id or email */
		idOrEmail: string;
		/** The id or email of the user */
		id?: string;
		/** The role of the user. Default roles are `Owner`, `Manager`, `Employee` and `Guest` */
		storeRole?: string;
	};
	'storeUsers.updateRole': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The id or email of the user */
		id?: string;
		/** The role of the user. Default roles are `Owner`, `Manager`, `Employee` and `Guest` */
		storeRole?: string;
	};
	'stores.create': {
		/** The name of the store */
		name?: string;
		/** The absolute HTTP or HTTPS URL of the store */
		website?: string | null;
		/** The support URI of the store, can contain the placeholders `{OrderId}` and `{InvoiceId}`. Can be any valid URI, such as a website, email, and nostr. */
		supportUrl?: string | null;
		/** Absolute URL to a logo file or a reference to an uploaded file id with `fileid:ID` */
		logoUrl?: string | null;
		/** Absolute HTTP or HTTPS URL to CSS file to customize the public/customer-facing pages of the store. (Invoice, Payment Request, Pull Payment, etc.) or a reference to an uploaded file id with `fileid:ID` */
		cssUrl?: string | null;
		/** Absolute URL to a sound file or a reference to an uploaded file id with `fileid:ID` */
		paymentSoundUrl?: string | null;
		/** The brand color of the store in HEX format */
		brandColor?: string | null;
		/** Apply the brand color to the store's backend as well */
		applyBrandColorToBackend?: boolean;
		/** The default currency of the store */
		defaultCurrency?: string;
		/** Additional rates to track. The rates of those currencies, in addition to the default currency, will be recorded when a new invoice is created. The rates will then be accessible through reports. */
		additionalTrackedRates?: Array<string>;
		/** The time after which an invoice is considered expired if not paid. The value will be rounded down to a minute. */
		invoiceExpiration?: BtcpayTimeSpanSecondsInput;
		/** The minimum expiry of BOLT11 invoices accepted for refunds by default. (in days) */
		refundBOLT11Expiration?: BtcpayTimeSpanDaysInput;
		/** The time left that will trigger the countdown timer on the checkout page to be shown. The value will be rounded down to a minute. */
		displayExpirationTimer?: BtcpayTimeSpanSecondsInput;
		/** The time after which an invoice which has been paid but not confirmed will be considered invalid. The value will be rounded down to a minute. */
		monitoringExpiration?: BtcpayTimeSpanSecondsInput;
		speedPolicy?: BtcpaySpeedPolicyInput;
		/** The BOLT11 description of the lightning invoice in the checkout. You can use placeholders '{StoreName}', '{ItemDescription}' and '{OrderId}'. */
		lightningDescriptionTemplate?: string | null;
		/** Consider an invoice fully paid, even if the payment is missing 'x' % of the full amount. */
		paymentTolerance?: number;
		/** If true, the store does not appear in the stores list by default. */
		archived?: boolean;
		/** If true, then no authentication is needed to create invoices on this store. */
		anyoneCanCreateInvoice?: boolean;
		/** Additional settings to customize the public receipt */
		receipt?: BtcpayReceiptOptionsInput | null;
		/** If true, lightning payment methods show amount in satoshi in the checkout page. */
		lightningAmountInSatoshi?: boolean;
		/** Should private route hints be included in the lightning payment of the checkout page. */
		lightningPrivateRouteHints?: boolean;
		/** Unify on-chain and lightning payment URL. */
		onChainWithLnInvoiceFallback?: boolean;
		/** If true, fixed-amount invoices with an amount of 0 can be created. */
		allowZeroAmountInvoices?: boolean;
		/** After successful payment, should the checkout page redirect the user automatically to the redirect URL of the invoice? */
		redirectAutomatically?: boolean;
		showRecommendedFee?: boolean;
		/** The fee rate recommendation in the checkout page for the on-chain payment to be confirmed after 'x' blocks. */
		recommendedFeeBlockTarget?: number;
		/** The default language to use in the checkout page. (The different translations available are listed [here](https://github.com/btcpayserver/btcpayserver/tree/master/BTCPayServer/wwwroot/locales) */
		defaultLang?: string;
		/** The HTML title of the checkout page (when you over the tab in your browser) */
		htmlTitle?: string | null;
		networkFeeMode?: BtcpayNetworkFeeModeInput;
		/** If true, payjoin will be proposed in the checkout page if possible. ([More information](https://docs.btcpayserver.org/Payjoin/)) */
		payJoinEnabled?: boolean;
		/** If true, the language on the checkout page will adapt to the language defined by the user's browser settings */
		autoDetectLanguage?: boolean;
		/** If true, the "Pay in wallet" button will be shown on the checkout page (Checkout V2) */
		showPayInWalletButton?: boolean;
		/** If true, the store header will be shown on the checkout page (Checkout V2) */
		showStoreHeader?: boolean;
		/** If true, payments on the checkout page will be celebrated with confetti (Checkout V2) */
		celebratePayment?: boolean;
		/** If true, sounds on the checkout page will be enabled (Checkout V2) */
		playSoundOnPayment?: boolean;
		/** If true, payment methods are enabled individually upon user interaction in the invoice */
		lazyPaymentMethods?: boolean;
		defaultPaymentMethod?: BtcpayPaymentMethodIdInput;
		/** The criteria required to activate specific payment methods. */
		paymentMethodCriteria?: Record<string, BtcpayJsonValue> | null;
	};
	'stores.delete': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.deleteLogo': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.get': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.getEmailSettings': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.getRateConfiguration': {
		/** The rate source to configure (`primary` or `fallback`) */
		rateSource: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.getRates': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The currency pairs to fetch rates for */
		currencyPair?: Array<string> | null;
	};
	'stores.list': Record<string, never>;
	'stores.listRoles': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'stores.previewRateConfiguration': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The currency pairs to preview */
		currencyPair?: Array<string> | null;
		/** A spread applies to the rate fetched in `%`. Must be `>= 0` or `<= 100` */
		spread?: string;
		/** When `isCustomScript` is `false`, uses this source in the default `effectiveScript`. When `isCustomScript` is `true`, this field is ignored (set to `null`). See `/misc/rate-sources` for available sources. */
		preferredSource?: string;
		/** Whether to use `preferredSource` with default script or a custom `effectiveScript`. */
		isCustomScript?: boolean;
		/** When `isCustomScript` is `true`, this represent the custom script used to calculate a currency pair's exchange rate. Else, it represent the script generated by the default rules and `preferredSource`. */
		effectiveScript?: string;
	};
	'stores.sendEmail': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Email of the recipient */
		email?: string;
		/** Subject of the email */
		subject?: string;
		/** Body of the email to send as plain text. */
		body?: string;
	};
	'stores.update': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The name of the store */
		name?: string;
		/** The absolute HTTP or HTTPS URL of the store */
		website?: string | null;
		/** The support URI of the store, can contain the placeholders `{OrderId}` and `{InvoiceId}`. Can be any valid URI, such as a website, email, and nostr. */
		supportUrl?: string | null;
		/** Absolute URL to a logo file or a reference to an uploaded file id with `fileid:ID` */
		logoUrl?: string | null;
		/** Absolute HTTP or HTTPS URL to CSS file to customize the public/customer-facing pages of the store. (Invoice, Payment Request, Pull Payment, etc.) or a reference to an uploaded file id with `fileid:ID` */
		cssUrl?: string | null;
		/** Absolute URL to a sound file or a reference to an uploaded file id with `fileid:ID` */
		paymentSoundUrl?: string | null;
		/** The brand color of the store in HEX format */
		brandColor?: string | null;
		/** Apply the brand color to the store's backend as well */
		applyBrandColorToBackend?: boolean;
		/** The default currency of the store */
		defaultCurrency?: string;
		/** Additional rates to track. The rates of those currencies, in addition to the default currency, will be recorded when a new invoice is created. The rates will then be accessible through reports. */
		additionalTrackedRates?: Array<string>;
		/** The time after which an invoice is considered expired if not paid. The value will be rounded down to a minute. */
		invoiceExpiration?: BtcpayTimeSpanSecondsInput;
		/** The minimum expiry of BOLT11 invoices accepted for refunds by default. (in days) */
		refundBOLT11Expiration?: BtcpayTimeSpanDaysInput;
		/** The time left that will trigger the countdown timer on the checkout page to be shown. The value will be rounded down to a minute. */
		displayExpirationTimer?: BtcpayTimeSpanSecondsInput;
		/** The time after which an invoice which has been paid but not confirmed will be considered invalid. The value will be rounded down to a minute. */
		monitoringExpiration?: BtcpayTimeSpanSecondsInput;
		speedPolicy?: BtcpaySpeedPolicyInput;
		/** The BOLT11 description of the lightning invoice in the checkout. You can use placeholders '{StoreName}', '{ItemDescription}' and '{OrderId}'. */
		lightningDescriptionTemplate?: string | null;
		/** Consider an invoice fully paid, even if the payment is missing 'x' % of the full amount. */
		paymentTolerance?: number;
		/** If true, the store does not appear in the stores list by default. */
		archived?: boolean;
		/** If true, then no authentication is needed to create invoices on this store. */
		anyoneCanCreateInvoice?: boolean;
		/** Additional settings to customize the public receipt */
		receipt?: BtcpayReceiptOptionsInput | null;
		/** If true, lightning payment methods show amount in satoshi in the checkout page. */
		lightningAmountInSatoshi?: boolean;
		/** Should private route hints be included in the lightning payment of the checkout page. */
		lightningPrivateRouteHints?: boolean;
		/** Unify on-chain and lightning payment URL. */
		onChainWithLnInvoiceFallback?: boolean;
		/** If true, fixed-amount invoices with an amount of 0 can be created. */
		allowZeroAmountInvoices?: boolean;
		/** After successful payment, should the checkout page redirect the user automatically to the redirect URL of the invoice? */
		redirectAutomatically?: boolean;
		showRecommendedFee?: boolean;
		/** The fee rate recommendation in the checkout page for the on-chain payment to be confirmed after 'x' blocks. */
		recommendedFeeBlockTarget?: number;
		/** The default language to use in the checkout page. (The different translations available are listed [here](https://github.com/btcpayserver/btcpayserver/tree/master/BTCPayServer/wwwroot/locales) */
		defaultLang?: string;
		/** The HTML title of the checkout page (when you over the tab in your browser) */
		htmlTitle?: string | null;
		networkFeeMode?: BtcpayNetworkFeeModeInput;
		/** If true, payjoin will be proposed in the checkout page if possible. ([More information](https://docs.btcpayserver.org/Payjoin/)) */
		payJoinEnabled?: boolean;
		/** If true, the language on the checkout page will adapt to the language defined by the user's browser settings */
		autoDetectLanguage?: boolean;
		/** If true, the "Pay in wallet" button will be shown on the checkout page (Checkout V2) */
		showPayInWalletButton?: boolean;
		/** If true, the store header will be shown on the checkout page (Checkout V2) */
		showStoreHeader?: boolean;
		/** If true, payments on the checkout page will be celebrated with confetti (Checkout V2) */
		celebratePayment?: boolean;
		/** If true, sounds on the checkout page will be enabled (Checkout V2) */
		playSoundOnPayment?: boolean;
		/** If true, payment methods are enabled individually upon user interaction in the invoice */
		lazyPaymentMethods?: boolean;
		defaultPaymentMethod?: BtcpayPaymentMethodIdInput;
		/** The criteria required to activate specific payment methods. */
		paymentMethodCriteria?: Record<string, BtcpayJsonValue> | null;
		/** The id of the store */
		id?: string;
	};
	'stores.updateEmailSettings': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The sender email address */
		from?: string;
		/** SMTP server host */
		server?: string;
		/** SMTP server port */
		port?: number;
		/** SMTP username */
		login?: string;
		/** Disable TLS certificate security checks */
		disableCertificateCheck?: boolean;
		/** SMTP password. Null or empty preserves the saved password only when login is provided and server is unchanged. */
		password?: string | null;
	};
	'stores.updateRateConfiguration': {
		/** The rate source to configure (`primary` or `fallback`) */
		rateSource: string;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** A spread applies to the rate fetched in `%`. Must be `>= 0` or `<= 100` */
		spread?: string;
		/** When `isCustomScript` is `false`, uses this source in the default `effectiveScript`. When `isCustomScript` is `true`, this field is ignored (set to `null`). See `/misc/rate-sources` for available sources. */
		preferredSource?: string;
		/** Whether to use `preferredSource` with default script or a custom `effectiveScript`. */
		isCustomScript?: boolean;
		/** When `isCustomScript` is `true`, this represent the custom script used to calculate a currency pair's exchange rate. Else, it represent the script generated by the default rules and `preferredSource`. */
		effectiveScript?: string;
	};
	'stores.uploadLogo': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The logo */
		file?: FileInput;
	};
	'subscriberPortal.createSession': {
		storeId?: BtcpayStoreIdInput;
		offeringId?: BtcpayOfferingIdInput;
		customerSelector?: BtcpayCustomerSelectorInput;
		/** Duration in minutes before the portal session expires. */
		durationMinutes?: number | null;
	};
	'subscriberPortal.getSession': {
		/** Identifier of the portal session. */
		portalSessionId: BtcpayPortalSessionIdInput;
	};
	'subscribers.delete': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'subscribers.get': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'subscribers.getCredit': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Currency code for the credit balance. Use `current` to retrieve the current balance in the currency of the current plan. */
		currency: string;
	};
	'subscribers.suspend': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Reason for the suspension. */
		reason?: string;
	};
	'subscribers.unsuspend': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'subscribers.updateCredit': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Currency code for the credit balance. Use `current` to retrieve the current balance in the currency of the current plan. */
		currency: string;
		/** Amount of credit to add as a numeric string. */
		credit?: string;
		/** Amount to deduct as a numeric string. */
		charge?: string;
		/** Short description explaining the credit change. */
		description?: string;
		/** Indicates if the credit balance is allowed to go negative. */
		allowOverdraft?: boolean;
	};
	'subscribers.updateDates': {
		/** Flexible customer selector. Supports: a customer ID (e.g., `cust_GUGnpx3311fkaqGk7f`), an email (e.g., `subscriber@example.com`), or a key/value identity (e.g., `Email:subscriber@example.com`). */
		customerSelector: BtcpayCustomerSelectorInput;
		/** Offering's ID */
		offeringId: BtcpayOfferingIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** New subscription start date as a Unix timestamp. Omit to leave the current start date unchanged. */
		startDate?: number | null;
		/** New expiration date as a Unix timestamp. Updates `trialEnd` if the subscriber is in a trial, otherwise updates `periodEnd`. Grace period end and reminder date are recalculated automatically. Omit to leave the current expiration date unchanged. */
		expirationDate?: number | null;
	};
	'users.create': {
		/** The email of the new user */
		email?: string;
		/** The name of the new user */
		name?: string | null;
		/** The profile picture URL of the new user */
		imageUrl?: string | null;
		/** The password of the new user (if no password is set, an email will be sent to the user requiring him to set the password) */
		password?: string | null;
		/** Make this user administrator (only if you have the `unrestricted` permission of a server administrator) */
		isAdministrator?: boolean | null;
		/** Flag to specify if an email invitation should be sent to the user */
		sendInvitationEmail?: boolean | null;
	};
	'users.delete': {
		/** The user's id or email */
		idOrEmail: string;
	};
	'users.deleteCurrent': Record<string, never>;
	'users.deleteCurrentPicture': Record<string, never>;
	'users.get': {
		/** The user's id or email */
		idOrEmail: string;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': Record<string, never>;
	'users.setApproval': {
		/** The user's id or email */
		idOrEmail: string;
		/** Whether to approve or unapprove the user */
		approved?: boolean;
	};
	'users.setLock': {
		/** The user's id or email */
		idOrEmail: string;
		/** Whether to lock or unlock the user */
		locked?: boolean;
	};
	'users.updateCurrent': {
		/** The email of the user */
		email?: string | null;
		/** The name of the user */
		name?: string | null;
		/** The profile picture URL of the user */
		imageUrl?: string | null;
		/** The current password of the user. Required when changing the email or the password. Incorrect attempts count toward account lockout. */
		currentPassword?: string | null;
		/** The new password of the user */
		newPassword?: string | null;
		/** Whether to allow Basic authentication for the Greenfield API */
		allowGreenfieldBasicAuth?: boolean | null;
	};
	'users.uploadCurrentPicture': {
		/** The profile picture */
		file?: FileInput;
	};
	'wallet.broadcastTransaction': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** A finalized PSBT (base64) or raw transaction hex string */
		transaction: string;
	};
	'wallet.createTransaction': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** What and where to send money */
		destinations?: Array<BtcpayCreateOnChainTransactionRequestDestinationInput>;
		/** Transaction fee. */
		feerate?: number;
		/** Whether to attempt to do a BIP78 payjoin if one of the destinations is a BIP21 with payjoin enabled */
		proceedWithPayjoin?: boolean | null;
		/** Whether to broadcast the transaction after creating it or to simply return the transaction in hex format. */
		proceedWithBroadcast?: boolean | null;
		/** If false, build an unsigned PSBT and skip server-side signing (use the CreateOnChainTransactionPSBT client helper). */
		signWithSeed?: boolean | null;
		/** Whether to send all the spent coins to the destinations (THIS CAN COST YOU SIGNIFICANT AMOUNTS OF MONEY, LEAVE FALSE UNLESS YOU KNOW WHAT YOU ARE DOING). */
		noChange?: boolean | null;
		/** Whether to enable RBF for the transaction. Leave blank to have it random (beneficial to privacy) */
		rbf?: boolean | null;
		/** Whether to exclude unconfirmed UTXOs from the transaction. */
		excludeUnconfirmed?: boolean | null;
		/** Restrict the creation of the transactions from the outpoints provided ONLY (coin selection) */
		selectedInputs?: Array<string> | null;
	};
	'wallet.deleteObject': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The object id to fetch */
		objectId: string;
		/** The object type to fetch */
		objectType: string;
	};
	'wallet.deleteObjectLink': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The object id of the linked neighbour */
		linkId: string;
		/** The object id to fetch */
		objectId: string;
		/** The object type of the linked neighbour */
		linkType: string;
		/** The object type to fetch */
		objectType: string;
	};
	'wallet.getAddress': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Whether to generate a new address for this request even if the previous one was not used */
		forceGenerate?: boolean;
	};
	'wallet.getFeeRate': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The number of blocks away you are willing to target for confirmation. Defaults to the wallet's configured `RecommendedFeeBlockTarget` */
		blockTarget?: number;
	};
	'wallet.getHistogram': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'wallet.getObject': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The object id to fetch */
		objectId: string;
		/** The object type to fetch */
		objectType: string;
		/** Whether or not you should include neighbour's node data in the result (ie, `links.objectData`) */
		includeNeighbourData?: boolean;
	};
	'wallet.getOverview': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'wallet.getTransaction': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The transaction id to fetch */
		transactionId: string;
	};
	'wallet.listObjects': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The ids of objects to fetch, if used, type should be specified */
		ids?: Array<string>;
		/** The type of object to fetch */
		type?: string;
		/** Whether or not you should include neighbour's node data in the result (ie, `links.objectData`) */
		includeNeighbourData?: boolean;
	};
	'wallet.listTransactions': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Transaction label to filter by */
		labelFilter?: string;
		/** Maximum number of transactions to return */
		limit?: number;
		/** Number of transactions to skip from the start */
		skip?: number;
		/** Statuses to filter the transactions with */
		statusFilter?: Array<BtcpayTransactionStatusInput>;
	};
	'wallet.listUtxos': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'wallet.unreserveAddress': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'wallet.updateTransaction': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The transaction id to fetch */
		transactionId: string;
		/** Whether to update the label/comments even if the transaction does not yet exist */
		force?: string;
		/** Transaction comment */
		comment?: string | null;
	};
	'wallet.upsertObject': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The type of wallet object */
		type?: string;
		/** The identifier of the wallet object (unique per type, per wallet) */
		id?: string;
		data?: Record<string, BtcpayJsonValue>;
		/** Links of this object */
		links?: Array<BtcpayOnChainWalletObjectLinkInput> | null;
	};
	'wallet.upsertObjectLink': {
		/** The payment method id of the payment method to update */
		paymentMethodId: BtcpayPaymentMethodIdInput;
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** The object id to fetch */
		objectId: string;
		/** The object type to fetch */
		objectType: string;
		/** The type of wallet object */
		type?: string;
		/** The identifier of the wallet object (unique per type, per wallet) */
		id?: string;
		/** The data of the link */
		data?: Record<string, BtcpayJsonValue>;
	};
	'webhooks.create': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
		/** Whether this webhook is enabled or not */
		enabled?: boolean;
		/** If true, BTCPay Server will retry to redeliver any failed delivery after 10 seconds, 1 minutes and up to 6 times after 10 minutes. */
		automaticRedelivery?: boolean;
		/** The endpoint where BTCPay Server will make the POST request with the webhook body */
		url?: string;
		/** Which event should be received by this endpoint */
		authorizedEvents?: {
			/** If true, the endpoint will receive all events related to the store. */
			everything?: boolean;
			/** If `everything` is false, the specific events that the endpoint is interested in. Current events are: `InvoiceCreated`, `InvoiceReceivedPayment`, `InvoiceProcessing`, `InvoiceExpired`, `InvoiceSettled`, `InvoiceInvalid`, `InvoicePaymentSettled`, `PaymentRequestCreated`, `PaymentRequestUpdated`,… */
			specificEvents?: Array<string>;
		};
		/** Must be used by the callback receiver to ensure the delivery comes from BTCPay Server. BTCPay Server includes the `BTCPay-Sig` HTTP header, whose format is `sha256=HMAC256(UTF8(webhook's secret), body)`. The pattern to authenticate the webhook is similar to [how to secure webhooks in… */
		secret: string | null;
	};
	'webhooks.delete': {
		/** The webhook id */
		webhookId: string;
	};
	'webhooks.get': {
		/** The webhook id */
		webhookId: string;
	};
	'webhooks.getDelivery': {
		/** The id of the delivery */
		deliveryId: string;
		/** The webhook id */
		webhookId: string;
	};
	'webhooks.getDeliveryRequest': {
		/** The id of the delivery */
		deliveryId: string;
		/** The webhook id */
		webhookId: string;
	};
	'webhooks.list': {
		/** The store ID */
		storeId: BtcpayStoreIdInput;
	};
	'webhooks.listDeliveries': {
		/** The webhook id */
		webhookId: string;
		/** The number of latest deliveries to fetch */
		count?: string;
	};
	'webhooks.redeliver': {
		/** The id of the delivery */
		deliveryId: string;
		/** The webhook id */
		webhookId: string;
	};
	'webhooks.update': {
		/** The webhook id */
		webhookId: string;
		/** Whether this webhook is enabled or not */
		enabled?: boolean;
		/** If true, BTCPay Server will retry to redeliver any failed delivery after 10 seconds, 1 minutes and up to 6 times after 10 minutes. */
		automaticRedelivery?: boolean;
		/** The endpoint where BTCPay Server will make the POST request with the webhook body */
		url?: string;
		/** Which event should be received by this endpoint */
		authorizedEvents?: {
			/** If true, the endpoint will receive all events related to the store. */
			everything?: boolean;
			/** If `everything` is false, the specific events that the endpoint is interested in. Current events are: `InvoiceCreated`, `InvoiceReceivedPayment`, `InvoiceProcessing`, `InvoiceExpired`, `InvoiceSettled`, `InvoiceInvalid`, `InvoicePaymentSettled`, `PaymentRequestCreated`, `PaymentRequestUpdated`,… */
			specificEvents?: Array<string>;
		};
		/** Must be used by the callback receiver to ensure the delivery comes from BTCPay Server. BTCPay Server includes the `BTCPay-Sig` HTTP header, whose format is `sha256=HMAC256(UTF8(webhook's secret), body)`. The pattern to authenticate the webhook is similar to [how to secure webhooks in… */
		secret?: string | null;
	};
};

/** A 2xx answered with no body: a success on every route (Y105). */
export type BtcpayEmptyAnswer = {
	/** BTCPay Server accepted the call; it answered with no body. */
	success: true;
};

export type BtcpayOperationOutputs = {
	'apiKeys.create': BtcpayApiKeyData | BtcpayEmptyAnswer;
	'apiKeys.createForUser': BtcpayApiKeyData | BtcpayEmptyAnswer;
	'apiKeys.getCurrent': BtcpayApiKeyDataCurrent | BtcpayEmptyAnswer;
	'apiKeys.revoke': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.revokeCurrent': BtcpayApiKeyData | BtcpayEmptyAnswer;
	'apiKeys.revokeForUser': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'apps.createCrowdfund': BtcpayCrowdfundAppData | BtcpayEmptyAnswer;
	'apps.createPointOfSale': BtcpayPointOfSaleAppData | BtcpayEmptyAnswer;
	'apps.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'apps.deleteItemImage': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'apps.get': BtcpayAppBaseData | BtcpayEmptyAnswer;
	'apps.getCrowdfund': BtcpayCrowdfundAppData | BtcpayEmptyAnswer;
	'apps.getPointOfSale': BtcpayPointOfSaleAppData | BtcpayEmptyAnswer;
	'apps.getSales': BtcpayAppSalesStats | BtcpayEmptyAnswer;
	'apps.getTopItems': Array<BtcpayAppItemStats> | BtcpayEmptyAnswer;
	'apps.list': Array<BtcpayAppBaseData> | BtcpayEmptyAnswer;
	'apps.listForStore': Array<BtcpayAppBaseData> | BtcpayEmptyAnswer;
	'apps.updateCrowdfund': BtcpayCrowdfundAppData | BtcpayEmptyAnswer;
	'apps.updatePointOfSale': BtcpayPointOfSaleAppData | BtcpayEmptyAnswer;
	'apps.uploadItemImage': BtcpayFileData | BtcpayEmptyAnswer;
	'files.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': BtcpayFileData | BtcpayEmptyAnswer;
	'files.list': Array<BtcpayFileData> | BtcpayEmptyAnswer;
	'files.upload': BtcpayFileData | BtcpayEmptyAnswer;
	'invitations.accept': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.decline': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.get': BtcpayStoreInvitationData | BtcpayEmptyAnswer;
	'invoices.activatePaymentMethod': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.archive': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.create': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'invoices.get': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'invoices.getRefundTriggerData':
		| BtcpayInvoiceRefundTriggerData
		| BtcpayEmptyAnswer;
	'invoices.list': BtcpayInvoiceDataList | BtcpayEmptyAnswer;
	'invoices.listPaymentMethods':
		| Array<BtcpayInvoicePaymentMethodDataModel>
		| BtcpayEmptyAnswer;
	'invoices.markStatus': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'invoices.refund': BtcpayPullPaymentData | BtcpayEmptyAnswer;
	'invoices.unarchive': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'invoices.update': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'lightningAddresses.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'lightningAddresses.get': BtcpayLightningAddressData | BtcpayEmptyAnswer;
	'lightningAddresses.list':
		| Array<BtcpayLightningAddressData>
		| BtcpayEmptyAnswer;
	'lightningAddresses.upsert': BtcpayLightningAddressData | BtcpayEmptyAnswer;
	'notifications.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.get': BtcpayNotificationData | BtcpayEmptyAnswer;
	'notifications.getSettings':
		| BtcpayNotificationSettingsData
		| BtcpayEmptyAnswer;
	'notifications.list': BtcpayNotificationData | BtcpayEmptyAnswer;
	'notifications.update': BtcpayNotificationData | BtcpayEmptyAnswer;
	'notifications.updateSettings':
		| BtcpayNotificationSettingsData
		| BtcpayEmptyAnswer;
	'offerings.create': BtcpayOfferingModel | BtcpayEmptyAnswer;
	'offerings.createPlan': BtcpayOfferingPlanModel | BtcpayEmptyAnswer;
	'offerings.get': BtcpayOfferingModel | BtcpayEmptyAnswer;
	'offerings.getPlan': BtcpayOfferingPlanModel | BtcpayEmptyAnswer;
	'offerings.list': Array<BtcpayOfferingModel> | BtcpayEmptyAnswer;
	'offerings.update': BtcpayOfferingModel | BtcpayEmptyAnswer;
	'offerings.updatePlan': BtcpayOfferingPlanModel | BtcpayEmptyAnswer;
	'paymentMethods.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'paymentMethods.get': BtcpayGenericPaymentMethodData | BtcpayEmptyAnswer;
	'paymentMethods.list':
		| Array<BtcpayGenericPaymentMethodData>
		| BtcpayEmptyAnswer;
	'paymentMethods.previewAddresses':
		| BtcpayOnChainPaymentMethodPreviewResultData
		| BtcpayEmptyAnswer;
	'paymentMethods.previewProposedAddresses':
		| BtcpayOnChainPaymentMethodPreviewResultData
		| BtcpayEmptyAnswer;
	'paymentMethods.update': BtcpayGenericPaymentMethodData | BtcpayEmptyAnswer;
	'paymentRequests.archive': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'paymentRequests.create': BtcpayPaymentRequestData | BtcpayEmptyAnswer;
	'paymentRequests.createInvoice': BtcpayInvoiceData | BtcpayEmptyAnswer;
	'paymentRequests.get': BtcpayPaymentRequestData | BtcpayEmptyAnswer;
	'paymentRequests.list': BtcpayPaymentRequestDataList | BtcpayEmptyAnswer;
	'paymentRequests.update': BtcpayPaymentRequestData | BtcpayEmptyAnswer;
	'payoutProcessors.getLightning':
		| Array<BtcpayLightningAutomatedTransferSettings>
		| BtcpayEmptyAnswer;
	'payoutProcessors.getOnChain':
		| Array<BtcpayOnChainAutomatedTransferSettings>
		| BtcpayEmptyAnswer;
	'payoutProcessors.list': Array<BtcpayPayoutProcessorData> | BtcpayEmptyAnswer;
	'payoutProcessors.listForStore':
		| Array<BtcpayPayoutProcessorData>
		| BtcpayEmptyAnswer;
	'payoutProcessors.listLightning':
		| Array<BtcpayLightningAutomatedTransferSettings>
		| BtcpayEmptyAnswer;
	'payoutProcessors.listOnChain':
		| Array<BtcpayOnChainAutomatedTransferSettings>
		| BtcpayEmptyAnswer;
	'payoutProcessors.remove': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'payoutProcessors.updateLightning':
		| BtcpayLightningAutomatedTransferSettings
		| BtcpayEmptyAnswer;
	'payoutProcessors.updateOnChain':
		| BtcpayOnChainAutomatedTransferSettings
		| BtcpayEmptyAnswer;
	'payoutProcessors.updateOnChainForStore':
		| BtcpayOnChainAutomatedTransferSettings
		| BtcpayEmptyAnswer;
	'payouts.approve': BtcpayPayoutData | BtcpayEmptyAnswer;
	'payouts.cancel': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'payouts.create': BtcpayPayoutData | BtcpayEmptyAnswer;
	'payouts.get': BtcpayPayoutData | BtcpayEmptyAnswer;
	'payouts.list': BtcpayPayoutDataList | BtcpayEmptyAnswer;
	'payouts.mark': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'payouts.markPaid': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'planCheckouts.create': BtcpayPlanCheckoutModel | BtcpayEmptyAnswer;
	'planCheckouts.get': BtcpayPlanCheckoutModel | BtcpayEmptyAnswer;
	'planCheckouts.proceed': BtcpayPlanCheckoutModel | BtcpayEmptyAnswer;
	'pullPayments.archive': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'pullPayments.create': BtcpayPullPaymentData | BtcpayEmptyAnswer;
	'pullPayments.createPayout': BtcpayPayoutData | BtcpayEmptyAnswer;
	'pullPayments.get': BtcpayPullPaymentData | BtcpayEmptyAnswer;
	'pullPayments.getLnurl': BtcpayLNURLData | BtcpayEmptyAnswer;
	'pullPayments.getPayout': BtcpayPayoutData | BtcpayEmptyAnswer;
	'pullPayments.list': BtcpayPullPaymentDataList | BtcpayEmptyAnswer;
	'pullPayments.listPayouts': BtcpayPayoutDataList | BtcpayEmptyAnswer;
	'reports.list': Array<string> | BtcpayEmptyAnswer;
	'reports.run': BtcpayStoreReportResponse | BtcpayEmptyAnswer;
	'server.getEmailSettings': BtcpayGetServerEmailSettings | BtcpayEmptyAnswer;
	'server.getHealth': BtcpayApplicationHealthData | BtcpayEmptyAnswer;
	'server.getInfo': BtcpayApplicationServerInfoData | BtcpayEmptyAnswer;
	'server.listLanguages':
		| Array<{
				/** The language code */
				code?: string | null;
				/** The language name */
				currentLanguage?: string | null;
		  }>
		| BtcpayEmptyAnswer;
	'server.listPermissions':
		| Array<{
				/** The permission id */
				name?: string | null;
				/** Permissions included in this array are also granted by this permission */
				included?: Array<string> | null;
		  }>
		| BtcpayEmptyAnswer;
	'server.listRateSources':
		| Array<{
				/** The id of the rate provider */
				id?: string | null;
				/** The name of the rate provider */
				name?: string | null;
		  }>
		| BtcpayEmptyAnswer;
	'server.listRoles': BtcpayRoleData | BtcpayEmptyAnswer;
	'server.updateEmailSettings':
		| BtcpayGetServerEmailSettings
		| BtcpayEmptyAnswer;
	'serverLightning.connectToNode': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'serverLightning.createInvoice':
		| BtcpayLightningInvoiceData
		| BtcpayEmptyAnswer;
	'serverLightning.getBalance':
		| BtcpayLightningNodeBalanceData
		| BtcpayEmptyAnswer;
	'serverLightning.getDepositAddress': string | BtcpayEmptyAnswer;
	'serverLightning.getHistogram': BtcpayHistogramData | BtcpayEmptyAnswer;
	'serverLightning.getInfo':
		| BtcpayLightningNodeInformationData
		| BtcpayEmptyAnswer;
	'serverLightning.getInvoice': BtcpayLightningInvoiceData | BtcpayEmptyAnswer;
	'serverLightning.getPayment': BtcpayLightningPaymentData | BtcpayEmptyAnswer;
	'serverLightning.listChannels':
		| Array<BtcpayLightningChannelData>
		| BtcpayEmptyAnswer;
	'serverLightning.listInvoices':
		| Array<BtcpayLightningInvoiceData>
		| BtcpayEmptyAnswer;
	'serverLightning.listPayments':
		| Array<BtcpayLightningPaymentData>
		| BtcpayEmptyAnswer;
	'serverLightning.openChannel': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'serverLightning.payInvoice': BtcpayLightningPaymentData | BtcpayEmptyAnswer;
	'storeLightning.connectToNode': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'storeLightning.createInvoice':
		| BtcpayLightningInvoiceData
		| BtcpayEmptyAnswer;
	'storeLightning.getBalance':
		| BtcpayLightningNodeBalanceData
		| BtcpayEmptyAnswer;
	'storeLightning.getDepositAddress': string | BtcpayEmptyAnswer;
	'storeLightning.getHistogram': BtcpayHistogramData | BtcpayEmptyAnswer;
	'storeLightning.getInfo':
		| BtcpayLightningNodeInformationData
		| BtcpayEmptyAnswer;
	'storeLightning.getInvoice': BtcpayLightningInvoiceData | BtcpayEmptyAnswer;
	'storeLightning.getPayment': BtcpayLightningPaymentData | BtcpayEmptyAnswer;
	'storeLightning.listChannels':
		| Array<BtcpayLightningChannelData>
		| BtcpayEmptyAnswer;
	'storeLightning.listInvoices':
		| Array<BtcpayLightningInvoiceData>
		| BtcpayEmptyAnswer;
	'storeLightning.listPayments':
		| Array<BtcpayLightningPaymentData>
		| BtcpayEmptyAnswer;
	'storeLightning.openChannel': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'storeLightning.payInvoice': BtcpayLightningPaymentData | BtcpayEmptyAnswer;
	'storeUsers.add': BtcpayAddStoreUserResult | BtcpayEmptyAnswer;
	'storeUsers.cancelInvitation': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'storeUsers.list': BtcpayStoreUserDataList | BtcpayEmptyAnswer;
	'storeUsers.listInvitations':
		| BtcpayStoreInvitationDataList
		| BtcpayEmptyAnswer;
	'storeUsers.remove': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'storeUsers.resendInvitation':
		| BtcpayStoreInvitationResult
		| BtcpayEmptyAnswer;
	'storeUsers.update': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'storeUsers.updateRole': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'stores.create': BtcpayStoreData | BtcpayEmptyAnswer;
	'stores.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'stores.deleteLogo': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'stores.get': BtcpayStoreData | BtcpayEmptyAnswer;
	'stores.getEmailSettings': BtcpayGetEmailSettings | BtcpayEmptyAnswer;
	'stores.getRateConfiguration':
		| BtcpayStoreRateConfiguration
		| BtcpayEmptyAnswer;
	'stores.getRates': Array<BtcpayStoreRateResult> | BtcpayEmptyAnswer;
	'stores.list': BtcpayStoreDataList | BtcpayEmptyAnswer;
	'stores.listRoles': BtcpayRoleData | BtcpayEmptyAnswer;
	'stores.previewRateConfiguration':
		| Array<BtcpayStoreRateResult>
		| BtcpayEmptyAnswer;
	'stores.sendEmail': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'stores.update': BtcpayStoreData | BtcpayEmptyAnswer;
	'stores.updateEmailSettings': BtcpayGetEmailSettings | BtcpayEmptyAnswer;
	'stores.updateRateConfiguration':
		| BtcpayStoreRateConfiguration
		| BtcpayEmptyAnswer;
	'stores.uploadLogo': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'subscriberPortal.createSession':
		| BtcpayPortalSessionModel
		| BtcpayEmptyAnswer;
	'subscriberPortal.getSession': BtcpayPortalSessionModel | BtcpayEmptyAnswer;
	'subscribers.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'subscribers.get': BtcpaySubscriberModel | BtcpayEmptyAnswer;
	'subscribers.getCredit': BtcpayCreditModel | BtcpayEmptyAnswer;
	'subscribers.suspend': BtcpaySubscriberModel | BtcpayEmptyAnswer;
	'subscribers.unsuspend': BtcpaySubscriberModel | BtcpayEmptyAnswer;
	'subscribers.updateCredit': BtcpayCreditModel | BtcpayEmptyAnswer;
	'subscribers.updateDates': BtcpaySubscriberModel | BtcpayEmptyAnswer;
	'users.create': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'users.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'users.deleteCurrent': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'users.deleteCurrentPicture': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'users.getCurrent': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'users.list': Array<BtcpayApplicationUserData> | BtcpayEmptyAnswer;
	'users.setApproval': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'users.setLock': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'users.updateCurrent': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'users.uploadCurrentPicture': BtcpayApplicationUserData | BtcpayEmptyAnswer;
	'wallet.broadcastTransaction':
		| BtcpayOnChainWalletTransactionData
		| BtcpayEmptyAnswer;
	'wallet.createTransaction':
		| BtcpayOnChainWalletTransactionData
		| BtcpayCreateOnChainTransactionResponse
		| string
		| BtcpayEmptyAnswer;
	'wallet.deleteObject': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'wallet.deleteObjectLink': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'wallet.getAddress': BtcpayOnChainWalletAddressData | BtcpayEmptyAnswer;
	'wallet.getFeeRate': BtcpayOnChainWalletFeeRateData | BtcpayEmptyAnswer;
	'wallet.getHistogram': BtcpayHistogramData | BtcpayEmptyAnswer;
	'wallet.getObject': BtcpayOnChainWalletObjectData | BtcpayEmptyAnswer;
	'wallet.getOverview': BtcpayOnChainWalletOverviewData | BtcpayEmptyAnswer;
	'wallet.getTransaction':
		| BtcpayOnChainWalletTransactionData
		| BtcpayEmptyAnswer;
	'wallet.listObjects':
		| Array<BtcpayOnChainWalletObjectData>
		| BtcpayEmptyAnswer;
	'wallet.listTransactions':
		| Array<BtcpayOnChainWalletTransactionData>
		| BtcpayEmptyAnswer;
	'wallet.listUtxos': Array<BtcpayOnChainWalletUTXOData> | BtcpayEmptyAnswer;
	'wallet.unreserveAddress': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'wallet.updateTransaction':
		| BtcpayOnChainWalletTransactionData
		| BtcpayEmptyAnswer;
	'wallet.upsertObject': BtcpayOnChainWalletObjectData | BtcpayEmptyAnswer;
	'wallet.upsertObjectLink': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.create': BtcpayWebhookDataCreateResult | BtcpayEmptyAnswer;
	'webhooks.delete': {
		/** BTCPay Server accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': BtcpayWebhookData | BtcpayEmptyAnswer;
	'webhooks.getDelivery': BtcpayWebhookDeliveryData | BtcpayEmptyAnswer;
	'webhooks.getDeliveryRequest':
		| Record<string, BtcpayJsonValue>
		| BtcpayEmptyAnswer;
	'webhooks.list': BtcpayWebhookDataList | BtcpayEmptyAnswer;
	'webhooks.listDeliveries': BtcpayWebhookDeliveryList | BtcpayEmptyAnswer;
	'webhooks.redeliver': string | BtcpayEmptyAnswer;
	'webhooks.update': BtcpayWebhookData | BtcpayEmptyAnswer;
};
