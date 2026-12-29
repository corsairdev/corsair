// Generated with endpoints/operation-types.ts from Finmo's OpenAPI spec:
// one entry per operation in finmo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { finmoSchemaEntry } from './openapi-schema';
import { createFinmoOperation as op } from './operations';

export const finmoEndpointsNested = {
	cardTokens: {
		get: op('cardTokens.get'),
		list: op('cardTokens.list'),
	},
	checkouts: {
		cancel: op('checkouts.cancel'),
		create: op('checkouts.create'),
		get: op('checkouts.get'),
		list: op('checkouts.list'),
	},
	customers: {
		checkWalletReadiness: op('customers.checkWalletReadiness'),
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		getFields: op('customers.getFields'),
		list: op('customers.list'),
		setGlobalAccountEnabled: op('customers.setGlobalAccountEnabled'),
		update: op('customers.update'),
	},
	fxConversions: {
		create: op('fxConversions.create'),
		get: op('fxConversions.get'),
		list: op('fxConversions.list'),
		simulate: op('fxConversions.simulate'),
	},
	fxRates: {
		get: op('fxRates.get'),
		quote: op('fxRates.quote'),
	},
	payinIntents: {
		capture: op('payinIntents.capture'),
		create: op('payinIntents.create'),
		get: op('payinIntents.get'),
		increaseAuthorization: op('payinIntents.increaseAuthorization'),
		list: op('payinIntents.list'),
	},
	payinMethods: {
		getRequiredFields: op('payinMethods.getRequiredFields'),
		list: op('payinMethods.list'),
	},
	payins: {
		cancel: op('payins.cancel'),
		create: op('payins.create'),
		downloadMemo: op('payins.downloadMemo'),
		get: op('payins.get'),
		list: op('payins.list'),
		simulate: op('payins.simulate'),
	},
	paymentPlans: {
		create: op('paymentPlans.create'),
		delete: op('paymentPlans.delete'),
		get: op('paymentPlans.get'),
		list: op('paymentPlans.list'),
	},
	payoutBeneficiaries: {
		create: op('payoutBeneficiaries.create'),
		get: op('payoutBeneficiaries.get'),
		list: op('payoutBeneficiaries.list'),
		update: op('payoutBeneficiaries.update'),
		validate: op('payoutBeneficiaries.validate'),
	},
	payoutMethods: {
		getRequiredFields: op('payoutMethods.getRequiredFields'),
		list: op('payoutMethods.list'),
	},
	payoutSenders: {
		create: op('payoutSenders.create'),
		delete: op('payoutSenders.delete'),
		get: op('payoutSenders.get'),
		list: op('payoutSenders.list'),
		update: op('payoutSenders.update'),
		validate: op('payoutSenders.validate'),
	},
	payouts: {
		create: op('payouts.create'),
		downloadMemo: op('payouts.downloadMemo'),
		get: op('payouts.get'),
		list: op('payouts.list'),
		simulate: op('payouts.simulate'),
	},
	qrCodes: {
		decode: op('qrCodes.decode'),
	},
	recurringPayins: {
		chargeNow: op('recurringPayins.chargeNow'),
		create: op('recurringPayins.create'),
		get: op('recurringPayins.get'),
		list: op('recurringPayins.list'),
	},
	refunds: {
		create: op('refunds.create'),
		get: op('refunds.get'),
		list: op('refunds.list'),
		simulate: op('refunds.simulate'),
	},
	transactions: {
		get: op('transactions.get'),
		list: op('transactions.list'),
	},
	virtualAccounts: {
		create: op('virtualAccounts.create'),
		delete: op('virtualAccounts.delete'),
		get: op('virtualAccounts.get'),
		list: op('virtualAccounts.list'),
		simulatePayin: op('virtualAccounts.simulatePayin'),
	},
	walletTransactions: {
		get: op('walletTransactions.get'),
		list: op('walletTransactions.list'),
	},
	walletTransfers: {
		create: op('walletTransfers.create'),
		get: op('walletTransfers.get'),
		list: op('walletTransfers.list'),
	},
	wallets: {
		create: op('wallets.create'),
		get: op('wallets.get'),
		list: op('wallets.list'),
	},
	webhookNotifications: {
		get: op('webhookNotifications.get'),
		list: op('webhookNotifications.list'),
		resend: op('webhookNotifications.resend'),
	},
} as const;

export const finmoEndpointSchemas = {
	'cardTokens.get': finmoSchemaEntry('cardTokens.get'),
	'cardTokens.list': finmoSchemaEntry('cardTokens.list'),
	'checkouts.cancel': finmoSchemaEntry('checkouts.cancel'),
	'checkouts.create': finmoSchemaEntry('checkouts.create'),
	'checkouts.get': finmoSchemaEntry('checkouts.get'),
	'checkouts.list': finmoSchemaEntry('checkouts.list'),
	'customers.checkWalletReadiness': finmoSchemaEntry(
		'customers.checkWalletReadiness',
	),
	'customers.create': finmoSchemaEntry('customers.create'),
	'customers.delete': finmoSchemaEntry('customers.delete'),
	'customers.get': finmoSchemaEntry('customers.get'),
	'customers.getFields': finmoSchemaEntry('customers.getFields'),
	'customers.list': finmoSchemaEntry('customers.list'),
	'customers.setGlobalAccountEnabled': finmoSchemaEntry(
		'customers.setGlobalAccountEnabled',
	),
	'customers.update': finmoSchemaEntry('customers.update'),
	'fxConversions.create': finmoSchemaEntry('fxConversions.create'),
	'fxConversions.get': finmoSchemaEntry('fxConversions.get'),
	'fxConversions.list': finmoSchemaEntry('fxConversions.list'),
	'fxConversions.simulate': finmoSchemaEntry('fxConversions.simulate'),
	'fxRates.get': finmoSchemaEntry('fxRates.get'),
	'fxRates.quote': finmoSchemaEntry('fxRates.quote'),
	'payinIntents.capture': finmoSchemaEntry('payinIntents.capture'),
	'payinIntents.create': finmoSchemaEntry('payinIntents.create'),
	'payinIntents.get': finmoSchemaEntry('payinIntents.get'),
	'payinIntents.increaseAuthorization': finmoSchemaEntry(
		'payinIntents.increaseAuthorization',
	),
	'payinIntents.list': finmoSchemaEntry('payinIntents.list'),
	'payinMethods.getRequiredFields': finmoSchemaEntry(
		'payinMethods.getRequiredFields',
	),
	'payinMethods.list': finmoSchemaEntry('payinMethods.list'),
	'payins.cancel': finmoSchemaEntry('payins.cancel'),
	'payins.create': finmoSchemaEntry('payins.create'),
	'payins.downloadMemo': finmoSchemaEntry('payins.downloadMemo'),
	'payins.get': finmoSchemaEntry('payins.get'),
	'payins.list': finmoSchemaEntry('payins.list'),
	'payins.simulate': finmoSchemaEntry('payins.simulate'),
	'paymentPlans.create': finmoSchemaEntry('paymentPlans.create'),
	'paymentPlans.delete': finmoSchemaEntry('paymentPlans.delete'),
	'paymentPlans.get': finmoSchemaEntry('paymentPlans.get'),
	'paymentPlans.list': finmoSchemaEntry('paymentPlans.list'),
	'payoutBeneficiaries.create': finmoSchemaEntry('payoutBeneficiaries.create'),
	'payoutBeneficiaries.get': finmoSchemaEntry('payoutBeneficiaries.get'),
	'payoutBeneficiaries.list': finmoSchemaEntry('payoutBeneficiaries.list'),
	'payoutBeneficiaries.update': finmoSchemaEntry('payoutBeneficiaries.update'),
	'payoutBeneficiaries.validate': finmoSchemaEntry(
		'payoutBeneficiaries.validate',
	),
	'payoutMethods.getRequiredFields': finmoSchemaEntry(
		'payoutMethods.getRequiredFields',
	),
	'payoutMethods.list': finmoSchemaEntry('payoutMethods.list'),
	'payoutSenders.create': finmoSchemaEntry('payoutSenders.create'),
	'payoutSenders.delete': finmoSchemaEntry('payoutSenders.delete'),
	'payoutSenders.get': finmoSchemaEntry('payoutSenders.get'),
	'payoutSenders.list': finmoSchemaEntry('payoutSenders.list'),
	'payoutSenders.update': finmoSchemaEntry('payoutSenders.update'),
	'payoutSenders.validate': finmoSchemaEntry('payoutSenders.validate'),
	'payouts.create': finmoSchemaEntry('payouts.create'),
	'payouts.downloadMemo': finmoSchemaEntry('payouts.downloadMemo'),
	'payouts.get': finmoSchemaEntry('payouts.get'),
	'payouts.list': finmoSchemaEntry('payouts.list'),
	'payouts.simulate': finmoSchemaEntry('payouts.simulate'),
	'qrCodes.decode': finmoSchemaEntry('qrCodes.decode'),
	'recurringPayins.chargeNow': finmoSchemaEntry('recurringPayins.chargeNow'),
	'recurringPayins.create': finmoSchemaEntry('recurringPayins.create'),
	'recurringPayins.get': finmoSchemaEntry('recurringPayins.get'),
	'recurringPayins.list': finmoSchemaEntry('recurringPayins.list'),
	'refunds.create': finmoSchemaEntry('refunds.create'),
	'refunds.get': finmoSchemaEntry('refunds.get'),
	'refunds.list': finmoSchemaEntry('refunds.list'),
	'refunds.simulate': finmoSchemaEntry('refunds.simulate'),
	'transactions.get': finmoSchemaEntry('transactions.get'),
	'transactions.list': finmoSchemaEntry('transactions.list'),
	'virtualAccounts.create': finmoSchemaEntry('virtualAccounts.create'),
	'virtualAccounts.delete': finmoSchemaEntry('virtualAccounts.delete'),
	'virtualAccounts.get': finmoSchemaEntry('virtualAccounts.get'),
	'virtualAccounts.list': finmoSchemaEntry('virtualAccounts.list'),
	'virtualAccounts.simulatePayin': finmoSchemaEntry(
		'virtualAccounts.simulatePayin',
	),
	'walletTransactions.get': finmoSchemaEntry('walletTransactions.get'),
	'walletTransactions.list': finmoSchemaEntry('walletTransactions.list'),
	'walletTransfers.create': finmoSchemaEntry('walletTransfers.create'),
	'walletTransfers.get': finmoSchemaEntry('walletTransfers.get'),
	'walletTransfers.list': finmoSchemaEntry('walletTransfers.list'),
	'wallets.create': finmoSchemaEntry('wallets.create'),
	'wallets.get': finmoSchemaEntry('wallets.get'),
	'wallets.list': finmoSchemaEntry('wallets.list'),
	'webhookNotifications.get': finmoSchemaEntry('webhookNotifications.get'),
	'webhookNotifications.list': finmoSchemaEntry('webhookNotifications.list'),
	'webhookNotifications.resend': finmoSchemaEntry(
		'webhookNotifications.resend',
	),
} satisfies RequiredPluginEndpointSchemas<typeof finmoEndpointsNested>;

export const finmoEndpointMeta = {
	'cardTokens.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific Card Tokenization using the reference ID (```card_tkn_*```).',
	},
	'cardTokens.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Card Tokenizations. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Note: `card_brand` supports multiple values; pass as comma-separated list if needed. Use page and limit to paginate the results.',
	},
	'checkouts.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a checkout session and any existing Payins that are in ```PENDING``` status. Upon successful execution of the API, the Checkout status updates to ```CANCELLED```, and a ```CHECKOUT_CANCELLED``` webhook is triggered. If the Payin is cancelled, a ```PAYIN_CANCELLED``` webhook will also be triggered.',
	},
	'checkouts.create': {
		riskLevel: 'destructive',
		description:
			'Checkout generates a secure, Finmo-hosted payment page that facilitates the collection of payments via local methods such as bank transfers, cards, direct debit, and wallets swiftly. It functions seamlessly across devices, potentially boosting your conversion rates. Checkout simplifies the process of creating an optimal payment experience: * Designed to minimize friction * Mobile-ready * Supports multiple global payment methods * White Label – Customize by adding logo, support details, and payment instructions specific to the payment method * Customizabl.',
	},
	'checkouts.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Checkout by using the Checkout reference id (```xo_*```). In case a Payin is created or completed, Finmo will return the payin reference (```Payin_id```) in the API response. Use this reference to retrieve more details about the Payin transaction.',
	},
	'checkouts.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Checkout Pages. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'customers.checkWalletReadiness': {
		riskLevel: 'read',
		description:
			'Establish a Finmo wallet for a customer, which functions similarly to a traditional bank account, though it is subject to local compliance regulations concerning e-money account issuance. The wallet feature enable customers to deposit funds securely with Finmo, which are safeguarded by our banking partners. In accordance with local regulations regarding account issuance, Finmo must capture and verify the identity of the individual for whom the wallet is created. While creating a wallet for a customer if an error is encountered, indicating that th.',
	},
	'customers.create': {
		riskLevel: 'destructive',
		description:
			'Create customer profile to save the payment methods a customer can use, facilitating recurring transactions and track their payment history. A customer object is beneficial to store a card token for subscriptions or create a Finmo customer wallet to manage their funds. > To issue a Customer Wallet or Virtual Account(VA), Finmo is required to collect additional information to meet regulatory requirements for account creation. You must provide all mandatory fields to enable these capabilities. Use the Get Customer Fields API to retrieve the complete list o.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete a customer profile using customer reference id (```customer_*```). When a customer is deleted, their status is updated to ```DELETED```; however, their data remains in the database due to local regulations. This ensures that all transactional activities can still be accessed if required.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a customer by using their customer reference ID (```customer_*```).',
	},
	'customers.getFields': {
		riskLevel: 'read',
		description:
			'This API retrieves the mandatory fields required to create a transacting customer for your organisation. Once all required fields are provided, the customer is moved to the UNDER_REVIEW state and, upon approval, can be used to create Customer Wallets or Virtual Accounts and to send or receive funds. TYPE is mandatory and must be specified as part of the query parameter. Supported values are: [company, individual] Note: Customers can now be created in a PENDING_INFO state by providing a minimal set of fields. This is intended for non-transactional.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all customers. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'customers.setGlobalAccountEnabled': {
		riskLevel: 'destructive',
		description:
			"Once the customer’s details are complete and verified, GCA activation can be triggered by the merchant. The customer's is_wallet_ready status must be set to true to ensure all prechecks for GCA activation are complete. ### Activation and Deactivation - True (`is_gca_enabled = true`): Activates GCA, granting the customer access to multi-currency transactions (payin, payout and conversion). - False (`is_gca_enabled = false`): Deactivates GCA, removing customer access and deleting related Virtual Accounts. Once the GCA is deactivated, any further up.",
	},
	'customers.update': {
		riskLevel: 'destructive',
		description:
			'Update one or more fields in a customer profile. Note: 1. To enable/disable a customer, send only the is_enabled parameter in UPDATE API. Sending any other parameters along with is_enabled in request body will result in Bad Request 2. Use the Get Customer Fields API to retrieve the complete list of mandatory fields for creating a transactional customer and enabling fund transfers via a Customer Wallet or Virtual Account. 3. Please ensure that all required mandatory documents are uploaded before updating a customer. You can refer to the **Document Upl.',
	},
	'fxConversions.create': {
		riskLevel: 'destructive',
		description:
			'Convert money from one currency to another using spot FX rates and, upon success the API will return the details of the completed conversion. If you have an FX rate (```fx_rate_id```) obtained previously from the Get FX Rate API, you can use it for the conversion. If no ```fx_rate_id``` is provided, the platform will use the live rate for the conversion. Most conversions are completed within 2 minutes or less. However, since Finmo uses live rates, conversions may not occur instantly on non-trading days. In such cases, Finmo will send an ```FX_CONVERSION_.',
	},
	'fxConversions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific FX-Conversion using the FX-Conversion ID (```fx_conv_*```).',
	},
	'fxConversions.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the FX-Conversions. Use query parameters to filter the list. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'fxConversions.simulate': {
		riskLevel: 'destructive',
		description:
			'Use this Method in the sandbox to simulate the completion of the FX-Conversion. To complete the FX-Conversion, it must be in a ```PENDING``` status. Upon successful execution of this API, the FX-Conversion status updates to ```COMPLETED``` or ```CANCELLED```. You will receive a ```406``` error if the FX-Conversion is not in a ```PENDING``` status or if you attempt to complete an already completed or cancelled FX-Conversion. Finmo does not support the cancellation of FX-Conversions at the moment. The platform operates on a good funds model, which always c.',
	},
	'fxRates.get': {
		riskLevel: 'read',
		description:
			'Retrieve FX (foreign exchange) rate information based on the provided FX Rate ID(```fx_rate_id```).',
	},
	'fxRates.quote': {
		riskLevel: 'read',
		description:
			'Retrieve current exchangeable rate for a certain currency pair and use it in booking an FX Conversion. The quoted rate is usually valid for 20 seconds because Finmo’s platform supports only live rates at this point.',
	},
	'payinIntents.capture': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to manually capture a payin intent. This endpoint can only be used for payin intent created with is_auto_capture as false.',
	},
	'payinIntents.create': {
		riskLevel: 'destructive',
		description:
			'A Payin Intent reserves or authorizes funds for a payment that may be captured immediately or later. Use this endpoint to create a Payin Intent either standalone or linked to a Recurring Payin. - Supports configurable capture behavior via `is_auto_capture` and `capture_delay` (max 14 days). For more information about Payins, see the Payin APIs and the Hosted Checkout documentation.',
	},
	'payinIntents.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific Payin Intent using the Payin Intent reference ID (```payin_intent_*```).',
	},
	'payinIntents.increaseAuthorization': {
		riskLevel: 'destructive',
		description: 'Use this endpoint to increase the authorization amount.',
	},
	'payinIntents.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Payin Intents. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Note: Query parameters that support multiple values can accept either a single value or comma-separated values. Use page and limit to paginate the results.',
	},
	'payinMethods.getRequiredFields': {
		riskLevel: 'read',
		description:
			'Retrieve the required parameters for a specific Payin-Method. The parameters are returned as a list of objects. The name of each field appears in the ```name``` variable of the ```payin_method_param``` array. The parameters returned could be optional or mandatory, for example, if you pass the Payin-Method for accepting payments via NPP in Australia (Payin-Method name: ```au_bank_npp```), the parameter returned is a ```payid_reference```. This is an optional field so in case this field is not provided, Finmo may generate a random value.',
	},
	'payinMethods.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Payin-Methods available. Filter the results by specifying the ```currency``` and ```country``` query parameters. You can also filter the results by specifying the ```is_va_allowed``` (Virtual Account) to fetch Payin-Methods specifically for creating Virtual Accounts (e.g., generating a bank account number in Australia with a BSB/Account No). Some Payin-Methods can generate a static Virtual Account and facilitate payments, while other Payin-Methods allow payments through Checkout Page or Direct API. The result includes **VA-only.',
	},
	'payins.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a Payin where the status of the payment is ```PENDING``` relevant to Payin-Methods where ```is_cancellable = true``` in the response to List Payin-Methods by country & currency. This API triggers the Payment Cancelled Webhook upon successful execution of the request.',
	},
	'payins.create': {
		riskLevel: 'destructive',
		description:
			"Payin is the primary Method for collecting funds from customers and depositing them into either the customer wallet or the Merchant's Payin wallet. For more information about Payin, use Finmo’s Client Portal. Finmo supports the following scenarios for collecting funds from end customers: * eCommerce Purchases: Merchants can accept payments through either the Direct API or Hosted Checkout Methods. Payment options include PUSH-DEBIT, where we create one-time or dynamic virtual accounts or PayIDs, requiring customers to transfer funds from their ban.",
	},
	'payins.downloadMemo': {
		riskLevel: 'read',
		description: 'Download the generated Finmo transaction memo as a PDF file.',
	},
	'payins.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific payment using the Payin reference ID(```Payin_*```).',
	},
	'payins.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Payin’s created. Use query parameters to filter the list. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'payins.simulate': {
		riskLevel: 'destructive',
		description:
			'Use this Method in the sandbox to simulate the completion or cancellation of a Payin , i.e., funds deposited, charged to the customer, or cancellation of the Payin. The Payin must be in a ```PENDING``` status to complete or cancel it. Upon successful execution, the Payin status updates to ```COMPLETED``` or ```CANCELLED```. If the Payin is not in a ```PENDING``` status or if you attempt to complete an already completed or cancelled Payin, a ```406``` error will be returned.',
	},
	'paymentPlans.create': {
		riskLevel: 'destructive',
		description:
			'Payment Plan is a method for creating recurring payment schedules that can be used to collect funds from customers on a regular basis. Payment plans allow merchants to: * Set up recurring payments: Create automated payment schedules with specified frequencies (weekly, monthly, quarterly, yearly) * Flexible amount structures: Define either fixed amounts per cycle or custom schedules with varying amounts * Auto-debit capabilities: Enable automatic debiting from customer accounts when supported * Multi-cycle support: Set up plans that ru.',
	},
	'paymentPlans.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete a payment plan using payment plan reference id (```payment_plan_*```). When a payment plan is deleted, it is marked as deleted (```is_deleted: true```) and deactivated (```is_active: false```); however, the data remains in the database for audit and compliance purposes. This ensures that all transactional activities can still be accessed if required.',
	},
	'paymentPlans.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific Payment Plan using the reference ID (payment_plan_*).',
	},
	'paymentPlans.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all Payment Plans. Use query parameters to filter the list. This API comes with Pagination support, you can customize `limit` and `page` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'payoutBeneficiaries.create': {
		riskLevel: 'destructive',
		description:
			"Add a beneficiary to transfer funds. The beneficiary can be an individual or a company, serving as the receiver of funds. Fill in the required fields provided by the Get Required Fields by Payout Method API. > Beneficiary will be activated after 24 hours of creation. > The body parameters listed below are exhaustive and represent all the beneficiary details accepted by Finmo, which vary depending on the market. > Since beneficiary parameters may differ by market, it is recommended to create a beneficiary token when intending to send funds to one's own ac.",
	},
	'payoutBeneficiaries.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of an individual Payout beneficiary using the beneficiary ID (```po_ben_*```).',
	},
	'payoutBeneficiaries.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Payout beneficiaries. Use query parameters to filter the list. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'payoutBeneficiaries.update': {
		riskLevel: 'destructive',
		description:
			'Update details of an individual Payout beneficiary using the beneficiary ID (```po_ben_*```).',
	},
	'payoutBeneficiaries.validate': {
		riskLevel: 'destructive',
		description:
			'Validate beneficiary details using either the ```Payout_beneficiary_id``` or the provided ```Payout_beneficiary_param``` object details.',
	},
	'payoutMethods.getRequiredFields': {
		riskLevel: 'read',
		description:
			"Retrieve the required parameters for a specific Payout-Method. The parameters returned could be both ```SENDER``` and ```BENEFICIARY``` objects. These parameters returned within these objects can be used to create a ```SENDER``` and ```BENEFICIARY``` token so you don't need to provide all these details while making multiple Payouts via Finmo. For example, if you pass Payout-Method for local bank transfers in Australia (Payin-Method name: ```au_bank_acct```), the beneficiary object parameters returned will be ```bsb``` and ```account number```. This impli.",
	},
	'payoutMethods.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of Payout-Methods available. The parameters will be ```SENDER``` and ```BENEFICIARY``` objects and other required fields to be provided for both parties. Filter the results by specifying the ```currency``` and ```country``` query parameters. For certain jurisdictions such as Malaysia, Taiwan, etc., while performing inbound cross-border Payouts, some additional pieces of extra information may be required for both sender (source of funds) & beneficiary (receiver of funds) due to local regulatory reporting. This API will assist you in ensuri.',
	},
	'payoutSenders.create': {
		riskLevel: 'destructive',
		description:
			'Create a payout sender to be used as the payer for payouts. The payout sender can be an individual or a company, serving as the source of funds for payouts. Required fields: `sender_name`, `type` (must be "individual" or "company"). All other fields are optional. Conditional requirements: - If `type` is "individual", provide an `individual` object with the required individual details. - If `type` is "company", provide a `company` object with the required company details. ### Sender Party explained - As a merchant paying an invoice from a supplier.',
	},
	'payoutSenders.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete a payout sender profile using the payout sender ID.',
	},
	'payoutSenders.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific sender that has been previously created using a sender ID (po_sender_*).',
	},
	'payoutSenders.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all payout senders. You can filter the list with query parameters. This API comes with Pagination support, you can customize limit and page query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'payoutSenders.update': {
		riskLevel: 'destructive',
		description:
			'Update the details of an existing payout sender. All fields are optional - only include fields you want to update.',
	},
	'payoutSenders.validate': {
		riskLevel: 'destructive',
		description:
			"Validates a payout sender (either an existing one by ID, or inline sender data) against a specific payout method's required fields. Validate sender details using either the payout_sender_id or the provided payout_sender object details. Note: Provide either payout_sender_id (to validate an existing sender) OR payout_sender (to validate inline data) — not both. payout_method_name is always required.",
	},
	'payouts.create': {
		riskLevel: 'destructive',
		description:
			'A Payout refers to sending funds to beneficiaries from your Finmo Wallet. Finmo acts as a remitter of funds for both domestic and cross-border fund transfers. Finmo Payouts include domestic fund transfers like NPP in Australia, FAST in Singapore, ACH in the US, SEPA SCT in the EU, or wire transfers using SWIFT. > Beneficiary will be activated after 24 hours of creation. > The platform is accessible through an API integration and allows Payouts via the dashboard. To use Payout via Finmo, you need to load funds into your Payout wallet. You can create a.',
	},
	'payouts.downloadMemo': {
		riskLevel: 'read',
		description: 'Download the generated Finmo transaction memo as a PDF file.',
	},
	'payouts.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific Payout using the Payout reference ID(```Payout_*```).',
	},
	'payouts.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Payouts. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'payouts.simulate': {
		riskLevel: 'destructive',
		description:
			'Use this Method in the sandbox to simulate the completion of a Payout i.e. transfer of funds to the beneficiary. The Payout must be in a ```PENDING``` status to complete or cancel it. Upon successful execution, the Payin status updates to ```COMPLETED```, ```FAILED``` or ```RETURNED```.',
	},
	'qrCodes.decode': {
		riskLevel: 'read',
		description:
			'Decode a QR code string to extract beneficiary payment details before creating a payout. Use this endpoint to validate and parse a QR code prior to initiating a payout. This proxy endpoint currently supports one market: * 🇵🇭 Philippines (PHP): QRPH Scan2Pay — decodes QR codes following the EMVCo standard used by Philippine payment rails. ### How it works 1. Capture the raw QR code string (scanned or copied from a QR image). 2. Pass the `qr_code_text` and `currency` as query parameters to this endpoint. 3. The API returns the decoded beneficiary detai.',
	},
	'recurringPayins.chargeNow': {
		riskLevel: 'destructive',
		description: 'Use this endpoint to trigger a usage based recurring payin.',
	},
	'recurringPayins.create': {
		riskLevel: 'destructive',
		description:
			'Recurring Payin is a method for setting up automated, recurring payments from customers. This allows merchants to collect funds on a scheduled basis without requiring manual intervention for each payment. Recurring Payins are useful for: * Subscription Services: Monthly or yearly subscription payments * Membership Fees: Recurring membership or service fees * Utility Bills: Automated bill payments ### Key Features * Flexible Scheduling: Support for WEEKLY, MONTHLY, QUARTERLY, and YEARLY frequencies * Auto Debit: Automatic payment p.',
	},
	'recurringPayins.get': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specific recurring payment using the Recurring Payin reference ID (```recur_payin_*```).',
	},
	'recurringPayins.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Recurring Payins. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'refunds.create': {
		riskLevel: 'destructive',
		description:
			'Refund of a Payin. When the Payin status is `completed`, you can issue a full or partial refund of the collected amount. Whether a Payin Method is eligible for a refund or not depends on the ```is_refundable``` field returned by Get Required Fields by Payin Method. If a refund is made on a Payin that has already been settled, you must ensure sufficient balance in your Payin wallet. There are two options: 1. Wait for Incoming Funds: Wait for more funds from customers to accumulate in your Payin wallet before initiating a refund. 2. **Fund Your Payin W.',
	},
	'refunds.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific refund by using refund reference ID (```refund_*```).',
	},
	'refunds.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the refunds. Use query parameters to filter the list. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'refunds.simulate': {
		riskLevel: 'destructive',
		description:
			'Use this Method in the sandbox to simulate the completion of a refund related to a payin/va-payin.. To complete the refund, the Payin must be in a ```PENDING``` status. Upon successful execution of this API, the refund status updates to ```COMPLETED```.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Transaction using the Transaction Reference ID (```txn_*```). To search by using other Parameters or to get multiple results, see List all Transaction.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			"Retrieve all wallet transactions by ```customer_id```. It supports filtering by event type. Use this API to search and view transactions, including payin, payout, refund, virtual accounts, top-ups, and all other transfers that occur across the wallets. This single endpoint can be used for reconciliation and is equivalent to the 'Transactions' tab on the dashboard. Transactions in this list are all ```COMPLETED``` transactions, similar to Wallet Transactions, and will provide you with the following fields: * Transaction date & time * Transaction event typ.",
	},
	'virtualAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Create a Virtual Account for an existing customer. Virtual Account is a Bank account number issued to a Finmo Wallet. The Virtual account can receive funds from any bank using the bank’s own tools. Merchants who wish to enable the Virtual Account creation should contact the Finmo support team at support@finmo.net, and we will review your request promptly. Please ensure to use your registered email and include your organization ID in the email. Virtual accounts can be classified into two types: 1. Static VA: As the name suggests, Static VAs are fixed.',
	},
	'virtualAccounts.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a virtual account using Virtual Account reference ID (```va_*```). However, the ability to delete a virtual account depends on the underlying Payin method used to create it. If the Payin method's attribute ```is_cancellable = false```, the virtual account cannot be deleted.",
	},
	'virtualAccounts.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a virtual account by using virtual account reference ID (```va_*```).',
	},
	'virtualAccounts.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Virtual Accounts created for a customer. Use page and limit to paginate the results.',
	},
	'virtualAccounts.simulatePayin': {
		riskLevel: 'destructive',
		description:
			'Use this method in the sandbox to simulate a deposit to a virtual account that was issued to a customer. This method is relevant only for testing in the sandbox. The currency of the transfer must be supported by the specific virtual account.',
	},
	'walletTransactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Wallet Transaction using the Wallet Transaction ID (```w_txn_*```).',
	},
	'walletTransactions.list': {
		riskLevel: 'read',
		description:
			'In Finmo, everything revolves around the concept of wallets and transaction ledgers. While collecting funds from customers, they can be deposited into the organization’s Payin wallet or the customer wallets. For Payouts, the Payout wallet needs to be funded to transfer funds either locally or cross-border. All successful transactions (such as Payin, Payout, refund, etc.) with a status of ```COMPLETED``` will affect the balance of the wallet. These transactions will appear under Wallet Transactions. Transactions with a status of ```PENDING```, ```CANCELLE.',
	},
	'walletTransfers.create': {
		riskLevel: 'destructive',
		description:
			'Facilitates the transfer of funds between different wallets (within the organization wallets and between the customer wallets).',
	},
	'walletTransfers.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Wallet Fund Transfer using the wallet-fund-transfer reference ID (```wft_*```).',
	},
	'walletTransfers.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Wallet Transfer. You can filter the list with query parameters. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'wallets.create': {
		riskLevel: 'destructive',
		description:
			'Create a Wallet. Finmo supports three types of wallet infrastructure: 1. Organization Wallets: Created automatically when you sign up with Finmo, these system-generated wallets include Payin, Payout, and Fees wallets. 2. Person Wallets: Designed for individual customers. 3. Company Wallets: Intended for business or organizational customers. These wallets also have an authorized officer linked to the company wallet. Represents an individual Wallet designated for a client, business, or customer. The Wallet serves as the central hub for all fina.',
	},
	'wallets.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Wallet using the Wallet Reference ID (```wallet_*```).',
	},
	'wallets.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the Wallets. Use query parameters to filter the list. This API comes with Pagination support, you can customize ```limit``` and ```page``` query parameters as per the requirements. Use page and limit to paginate the results.',
	},
	'webhookNotifications.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of a specific Webhook using the Webhook Notification ID (```webhook_*```).',
	},
	'webhookNotifications.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all the webhooks that were triggered. Use query parameters to filter the list. If a webhook is missed (possibly due to a communication failure), it can be retriggered. This allows for the delivery of any critical event information that may not have been received initially. Use page and limit to paginate the results.',
	},
	'webhookNotifications.resend': {
		riskLevel: 'destructive',
		description:
			'Resend a webhook that was not sent successfully using the Webhook Notification ID(```webhook_*```).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof finmoEndpointsNested>;
