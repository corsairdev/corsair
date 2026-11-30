import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { PaystackContext } from './context';
import {
	addressVerificationListStatesAvs,
	applePayListDomains,
	applePayUnregisterApplePayDomain,
	balanceFetch,
	balanceFetchLedger,
	banksList,
	banksValidateAccount,
	bulkChargesFetchBulkChargeBatch,
	bulkChargesInitiateBulkCharge,
	bulkChargesListBulkChargeBatches,
	bulkChargesListChargesInBatch,
	bulkChargesPauseBulkCharge,
	bulkChargesResumeBulkChargeBatch,
	chargesCheckPending,
	chargesCreate,
	chargesSubmitPhone,
	countriesList,
	customersCreate,
	customersDeactivateAuthorization,
	customersFetch,
	customersFetchMandateAuthorizations,
	customersInitializeAuthorization,
	customersList,
	customersSetRiskAction,
	customersUpdate,
	customersValidate,
	decisionsResolveCardBin,
	directDebitListMandateAuthorizations,
	directDebitTriggerDirectDebitActivationCharge,
	disputesList,
	integrationFetchPaymentSessionTimeout,
	integrationUpdatePaymentSessionTimeout,
	ordersFetchProduct,
	ordersList,
	ordersValidate,
	pagesAddProducts,
	pagesCheckSlugAvailability,
	pagesCreatePayment,
	pagesFetchPayment,
	pagesListPayment,
	pagesUpdatePayment,
	paymentRequestsArchivePaymentRequest,
	paymentRequestsCreatePaymentRequest,
	paymentRequestsFetchPaymentRequest,
	paymentRequestsFinalizePaymentRequest,
	paymentRequestsGetPaymentRequestTotals,
	paymentRequestsListPaymentRequests,
	paymentRequestsSendPaymentRequestNotification,
	paymentRequestsUpdatePaymentRequest,
	paymentRequestsVerifyPaymentRequest,
	plansCreate,
	plansFetch,
	plansList,
	plansUpdate,
	productsDelete,
	productsFetch,
	productsList,
	productsUpdate,
	refundsCreate,
	refundsFetch,
	refundsList,
	settlementsList,
	splitsAddSubaccount,
	splitsCreate,
	splitsFetch,
	splitsList,
	splitsRemoveSubaccountFrom,
	splitsUpdate,
	storefrontsAddProducts,
	storefrontsCreate,
	storefrontsDelete,
	storefrontsDuplicate,
	storefrontsFetch,
	storefrontsFetchOrders,
	storefrontsList,
	storefrontsListProducts,
	storefrontsPublish,
	storefrontsUpdate,
	storefrontsVerifySlug,
	subaccountsCreate,
	subaccountsFetch,
	subaccountsList,
	subaccountsUpdate,
	subscriptionsDisable,
	subscriptionsFetch,
	subscriptionsGenerateUpdateLink,
	subscriptionsList,
	subscriptionsSendUpdateLink,
	transactionsExport,
	transactionsFetch,
	transactionsFetchTimeline,
	transactionsGetTotals,
	transactionsInitialize,
	transactionsList,
	transactionsVerify,
	transferRecipientsCreateBulkTransferRecipient,
	transferRecipientsCreateTransferRecipient,
	transferRecipientsDeleteTransferRecipient,
	transferRecipientsFetchTransferRecipient,
	transferRecipientsListTransferRecipients,
	transferRecipientsUpdateTransferRecipient,
	transfersDisableOtp,
	transfersEnableOtpRequirement,
	transfersList,
	transfersResendOtp,
	virtualTerminalsAddSplitCodeVirtualTerminal,
	virtualTerminalsAssignDestinationVirtualTerminal,
	virtualTerminalsCreateVirtualTerminal,
	virtualTerminalsDeactivateVirtualTerminal,
	virtualTerminalsFetchVirtualTerminal,
	virtualTerminalsListVirtualTerminals,
	virtualTerminalsUnassignDestinationFromVirtualTerminal,
} from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PaystackSchema } from './schema';

export type { PaystackContext };

const paystackEndpointsNested = {
	pages: {
		addProducts: pagesAddProducts,
		checkSlugAvailability: pagesCheckSlugAvailability,
		createPayment: pagesCreatePayment,
		fetchPayment: pagesFetchPayment,
		listPayment: pagesListPayment,
		updatePayment: pagesUpdatePayment,
	},
	storefronts: {
		addProducts: storefrontsAddProducts,
		create: storefrontsCreate,
		delete: storefrontsDelete,
		duplicate: storefrontsDuplicate,
		fetch: storefrontsFetch,
		fetchOrders: storefrontsFetchOrders,
		listProducts: storefrontsListProducts,
		list: storefrontsList,
		publish: storefrontsPublish,
		update: storefrontsUpdate,
		verifySlug: storefrontsVerifySlug,
	},
	virtualTerminals: {
		addSplitCodeVirtualTerminal: virtualTerminalsAddSplitCodeVirtualTerminal,
		assignDestinationVirtualTerminal:
			virtualTerminalsAssignDestinationVirtualTerminal,
		createVirtualTerminal: virtualTerminalsCreateVirtualTerminal,
		deactivateVirtualTerminal: virtualTerminalsDeactivateVirtualTerminal,
		fetchVirtualTerminal: virtualTerminalsFetchVirtualTerminal,
		listVirtualTerminals: virtualTerminalsListVirtualTerminals,
		unassignDestinationFromVirtualTerminal:
			virtualTerminalsUnassignDestinationFromVirtualTerminal,
	},
	splits: {
		addSubaccount: splitsAddSubaccount,
		create: splitsCreate,
		fetch: splitsFetch,
		list: splitsList,
		removeSubaccountFrom: splitsRemoveSubaccountFrom,
		update: splitsUpdate,
	},
	paymentRequests: {
		archivePaymentRequest: paymentRequestsArchivePaymentRequest,
		createPaymentRequest: paymentRequestsCreatePaymentRequest,
		fetchPaymentRequest: paymentRequestsFetchPaymentRequest,
		finalizePaymentRequest: paymentRequestsFinalizePaymentRequest,
		getPaymentRequestTotals: paymentRequestsGetPaymentRequestTotals,
		listPaymentRequests: paymentRequestsListPaymentRequests,
		sendPaymentRequestNotification:
			paymentRequestsSendPaymentRequestNotification,
		updatePaymentRequest: paymentRequestsUpdatePaymentRequest,
		verifyPaymentRequest: paymentRequestsVerifyPaymentRequest,
	},
	transferRecipients: {
		createBulkTransferRecipient: transferRecipientsCreateBulkTransferRecipient,
		createTransferRecipient: transferRecipientsCreateTransferRecipient,
		deleteTransferRecipient: transferRecipientsDeleteTransferRecipient,
		fetchTransferRecipient: transferRecipientsFetchTransferRecipient,
		listTransferRecipients: transferRecipientsListTransferRecipients,
		updateTransferRecipient: transferRecipientsUpdateTransferRecipient,
	},
	charges: {
		checkPending: chargesCheckPending,
		create: chargesCreate,
		submitPhone: chargesSubmitPhone,
	},
	customers: {
		create: customersCreate,
		deactivateAuthorization: customersDeactivateAuthorization,
		fetch: customersFetch,
		fetchMandateAuthorizations: customersFetchMandateAuthorizations,
		initializeAuthorization: customersInitializeAuthorization,
		list: customersList,
		setRiskAction: customersSetRiskAction,
		update: customersUpdate,
		validate: customersValidate,
	},
	plans: {
		create: plansCreate,
		fetch: plansFetch,
		list: plansList,
		update: plansUpdate,
	},
	refunds: {
		create: refundsCreate,
		fetch: refundsFetch,
		list: refundsList,
	},
	subaccounts: {
		create: subaccountsCreate,
		fetch: subaccountsFetch,
		list: subaccountsList,
		update: subaccountsUpdate,
	},
	products: {
		delete: productsDelete,
		fetch: productsFetch,
		list: productsList,
		update: productsUpdate,
	},
	transfers: {
		disableOtp: transfersDisableOtp,
		enableOtpRequirement: transfersEnableOtpRequirement,
		list: transfersList,
		resendOtp: transfersResendOtp,
	},
	subscriptions: {
		disable: subscriptionsDisable,
		fetch: subscriptionsFetch,
		generateUpdateLink: subscriptionsGenerateUpdateLink,
		list: subscriptionsList,
		sendUpdateLink: subscriptionsSendUpdateLink,
	},
	transactions: {
		export: transactionsExport,
		fetch: transactionsFetch,
		fetchTimeline: transactionsFetchTimeline,
		getTotals: transactionsGetTotals,
		initialize: transactionsInitialize,
		list: transactionsList,
		verify: transactionsVerify,
	},
	balance: {
		fetch: balanceFetch,
		fetchLedger: balanceFetchLedger,
	},
	bulkCharges: {
		fetchBulkChargeBatch: bulkChargesFetchBulkChargeBatch,
		initiateBulkCharge: bulkChargesInitiateBulkCharge,
		listBulkChargeBatches: bulkChargesListBulkChargeBatches,
		listChargesInBatch: bulkChargesListChargesInBatch,
		pauseBulkCharge: bulkChargesPauseBulkCharge,
		resumeBulkChargeBatch: bulkChargesResumeBulkChargeBatch,
	},
	integration: {
		fetchPaymentSessionTimeout: integrationFetchPaymentSessionTimeout,
		updatePaymentSessionTimeout: integrationUpdatePaymentSessionTimeout,
	},
	orders: {
		fetchProduct: ordersFetchProduct,
		list: ordersList,
		validate: ordersValidate,
	},
	applePay: {
		listDomains: applePayListDomains,
		unregisterApplePayDomain: applePayUnregisterApplePayDomain,
	},
	banks: {
		list: banksList,
		validateAccount: banksValidateAccount,
	},
	disputes: {
		list: disputesList,
	},
	directDebit: {
		listMandateAuthorizations: directDebitListMandateAuthorizations,
		triggerDirectDebitActivationCharge:
			directDebitTriggerDirectDebitActivationCharge,
	},
	settlements: {
		list: settlementsList,
	},
	countries: {
		list: countriesList,
	},
	addressVerification: {
		listStatesAvs: addressVerificationListStatesAvs,
	},
	decisions: {
		resolveCardBin: decisionsResolveCardBin,
	},
} as const;

const paystackWebhooksNested = {} as const;

export const paystackEndpointSchemas = {
	'pages.addProducts': {
		input: EndpointInputSchemas['pages.addProducts'],
		output: EndpointOutputSchemas['pages.addProducts'],
	},
	'storefronts.addProducts': {
		input: EndpointInputSchemas['storefronts.addProducts'],
		output: EndpointOutputSchemas['storefronts.addProducts'],
	},
	'virtualTerminals.addSplitCodeVirtualTerminal': {
		input: EndpointInputSchemas['virtualTerminals.addSplitCodeVirtualTerminal'],
		output:
			EndpointOutputSchemas['virtualTerminals.addSplitCodeVirtualTerminal'],
	},
	'splits.addSubaccount': {
		input: EndpointInputSchemas['splits.addSubaccount'],
		output: EndpointOutputSchemas['splits.addSubaccount'],
	},
	'paymentRequests.archivePaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.archivePaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.archivePaymentRequest'],
	},
	'virtualTerminals.assignDestinationVirtualTerminal': {
		input:
			EndpointInputSchemas['virtualTerminals.assignDestinationVirtualTerminal'],
		output:
			EndpointOutputSchemas[
				'virtualTerminals.assignDestinationVirtualTerminal'
			],
	},
	'transferRecipients.createBulkTransferRecipient': {
		input:
			EndpointInputSchemas['transferRecipients.createBulkTransferRecipient'],
		output:
			EndpointOutputSchemas['transferRecipients.createBulkTransferRecipient'],
	},
	'charges.checkPending': {
		input: EndpointInputSchemas['charges.checkPending'],
		output: EndpointOutputSchemas['charges.checkPending'],
	},
	'pages.checkSlugAvailability': {
		input: EndpointInputSchemas['pages.checkSlugAvailability'],
		output: EndpointOutputSchemas['pages.checkSlugAvailability'],
	},
	'charges.create': {
		input: EndpointInputSchemas['charges.create'],
		output: EndpointOutputSchemas['charges.create'],
	},
	'customers.create': {
		input: EndpointInputSchemas['customers.create'],
		output: EndpointOutputSchemas['customers.create'],
	},
	'pages.createPayment': {
		input: EndpointInputSchemas['pages.createPayment'],
		output: EndpointOutputSchemas['pages.createPayment'],
	},
	'paymentRequests.createPaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.createPaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.createPaymentRequest'],
	},
	'plans.create': {
		input: EndpointInputSchemas['plans.create'],
		output: EndpointOutputSchemas['plans.create'],
	},
	'refunds.create': {
		input: EndpointInputSchemas['refunds.create'],
		output: EndpointOutputSchemas['refunds.create'],
	},
	'splits.create': {
		input: EndpointInputSchemas['splits.create'],
		output: EndpointOutputSchemas['splits.create'],
	},
	'storefronts.create': {
		input: EndpointInputSchemas['storefronts.create'],
		output: EndpointOutputSchemas['storefronts.create'],
	},
	'subaccounts.create': {
		input: EndpointInputSchemas['subaccounts.create'],
		output: EndpointOutputSchemas['subaccounts.create'],
	},
	'transferRecipients.createTransferRecipient': {
		input: EndpointInputSchemas['transferRecipients.createTransferRecipient'],
		output: EndpointOutputSchemas['transferRecipients.createTransferRecipient'],
	},
	'virtualTerminals.createVirtualTerminal': {
		input: EndpointInputSchemas['virtualTerminals.createVirtualTerminal'],
		output: EndpointOutputSchemas['virtualTerminals.createVirtualTerminal'],
	},
	'customers.deactivateAuthorization': {
		input: EndpointInputSchemas['customers.deactivateAuthorization'],
		output: EndpointOutputSchemas['customers.deactivateAuthorization'],
	},
	'virtualTerminals.deactivateVirtualTerminal': {
		input: EndpointInputSchemas['virtualTerminals.deactivateVirtualTerminal'],
		output: EndpointOutputSchemas['virtualTerminals.deactivateVirtualTerminal'],
	},
	'products.delete': {
		input: EndpointInputSchemas['products.delete'],
		output: EndpointOutputSchemas['products.delete'],
	},
	'storefronts.delete': {
		input: EndpointInputSchemas['storefronts.delete'],
		output: EndpointOutputSchemas['storefronts.delete'],
	},
	'transferRecipients.deleteTransferRecipient': {
		input: EndpointInputSchemas['transferRecipients.deleteTransferRecipient'],
		output: EndpointOutputSchemas['transferRecipients.deleteTransferRecipient'],
	},
	'transfers.disableOtp': {
		input: EndpointInputSchemas['transfers.disableOtp'],
		output: EndpointOutputSchemas['transfers.disableOtp'],
	},
	'subscriptions.disable': {
		input: EndpointInputSchemas['subscriptions.disable'],
		output: EndpointOutputSchemas['subscriptions.disable'],
	},
	'storefronts.duplicate': {
		input: EndpointInputSchemas['storefronts.duplicate'],
		output: EndpointOutputSchemas['storefronts.duplicate'],
	},
	'transfers.enableOtpRequirement': {
		input: EndpointInputSchemas['transfers.enableOtpRequirement'],
		output: EndpointOutputSchemas['transfers.enableOtpRequirement'],
	},
	'transactions.export': {
		input: EndpointInputSchemas['transactions.export'],
		output: EndpointOutputSchemas['transactions.export'],
	},
	'balance.fetch': {
		input: EndpointInputSchemas['balance.fetch'],
		output: EndpointOutputSchemas['balance.fetch'],
	},
	'bulkCharges.fetchBulkChargeBatch': {
		input: EndpointInputSchemas['bulkCharges.fetchBulkChargeBatch'],
		output: EndpointOutputSchemas['bulkCharges.fetchBulkChargeBatch'],
	},
	'customers.fetch': {
		input: EndpointInputSchemas['customers.fetch'],
		output: EndpointOutputSchemas['customers.fetch'],
	},
	'customers.fetchMandateAuthorizations': {
		input: EndpointInputSchemas['customers.fetchMandateAuthorizations'],
		output: EndpointOutputSchemas['customers.fetchMandateAuthorizations'],
	},
	'pages.fetchPayment': {
		input: EndpointInputSchemas['pages.fetchPayment'],
		output: EndpointOutputSchemas['pages.fetchPayment'],
	},
	'paymentRequests.fetchPaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.fetchPaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.fetchPaymentRequest'],
	},
	'integration.fetchPaymentSessionTimeout': {
		input: EndpointInputSchemas['integration.fetchPaymentSessionTimeout'],
		output: EndpointOutputSchemas['integration.fetchPaymentSessionTimeout'],
	},
	'plans.fetch': {
		input: EndpointInputSchemas['plans.fetch'],
		output: EndpointOutputSchemas['plans.fetch'],
	},
	'products.fetch': {
		input: EndpointInputSchemas['products.fetch'],
		output: EndpointOutputSchemas['products.fetch'],
	},
	'orders.fetchProduct': {
		input: EndpointInputSchemas['orders.fetchProduct'],
		output: EndpointOutputSchemas['orders.fetchProduct'],
	},
	'refunds.fetch': {
		input: EndpointInputSchemas['refunds.fetch'],
		output: EndpointOutputSchemas['refunds.fetch'],
	},
	'splits.fetch': {
		input: EndpointInputSchemas['splits.fetch'],
		output: EndpointOutputSchemas['splits.fetch'],
	},
	'storefronts.fetch': {
		input: EndpointInputSchemas['storefronts.fetch'],
		output: EndpointOutputSchemas['storefronts.fetch'],
	},
	'storefronts.fetchOrders': {
		input: EndpointInputSchemas['storefronts.fetchOrders'],
		output: EndpointOutputSchemas['storefronts.fetchOrders'],
	},
	'subaccounts.fetch': {
		input: EndpointInputSchemas['subaccounts.fetch'],
		output: EndpointOutputSchemas['subaccounts.fetch'],
	},
	'subscriptions.fetch': {
		input: EndpointInputSchemas['subscriptions.fetch'],
		output: EndpointOutputSchemas['subscriptions.fetch'],
	},
	'transactions.fetch': {
		input: EndpointInputSchemas['transactions.fetch'],
		output: EndpointOutputSchemas['transactions.fetch'],
	},
	'transactions.fetchTimeline': {
		input: EndpointInputSchemas['transactions.fetchTimeline'],
		output: EndpointOutputSchemas['transactions.fetchTimeline'],
	},
	'transferRecipients.fetchTransferRecipient': {
		input: EndpointInputSchemas['transferRecipients.fetchTransferRecipient'],
		output: EndpointOutputSchemas['transferRecipients.fetchTransferRecipient'],
	},
	'virtualTerminals.fetchVirtualTerminal': {
		input: EndpointInputSchemas['virtualTerminals.fetchVirtualTerminal'],
		output: EndpointOutputSchemas['virtualTerminals.fetchVirtualTerminal'],
	},
	'balance.fetchLedger': {
		input: EndpointInputSchemas['balance.fetchLedger'],
		output: EndpointOutputSchemas['balance.fetchLedger'],
	},
	'paymentRequests.finalizePaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.finalizePaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.finalizePaymentRequest'],
	},
	'subscriptions.generateUpdateLink': {
		input: EndpointInputSchemas['subscriptions.generateUpdateLink'],
		output: EndpointOutputSchemas['subscriptions.generateUpdateLink'],
	},
	'paymentRequests.getPaymentRequestTotals': {
		input: EndpointInputSchemas['paymentRequests.getPaymentRequestTotals'],
		output: EndpointOutputSchemas['paymentRequests.getPaymentRequestTotals'],
	},
	'transactions.getTotals': {
		input: EndpointInputSchemas['transactions.getTotals'],
		output: EndpointOutputSchemas['transactions.getTotals'],
	},
	'customers.initializeAuthorization': {
		input: EndpointInputSchemas['customers.initializeAuthorization'],
		output: EndpointOutputSchemas['customers.initializeAuthorization'],
	},
	'transactions.initialize': {
		input: EndpointInputSchemas['transactions.initialize'],
		output: EndpointOutputSchemas['transactions.initialize'],
	},
	'bulkCharges.initiateBulkCharge': {
		input: EndpointInputSchemas['bulkCharges.initiateBulkCharge'],
		output: EndpointOutputSchemas['bulkCharges.initiateBulkCharge'],
	},
	'applePay.listDomains': {
		input: EndpointInputSchemas['applePay.listDomains'],
		output: EndpointOutputSchemas['applePay.listDomains'],
	},
	'banks.list': {
		input: EndpointInputSchemas['banks.list'],
		output: EndpointOutputSchemas['banks.list'],
	},
	'bulkCharges.listBulkChargeBatches': {
		input: EndpointInputSchemas['bulkCharges.listBulkChargeBatches'],
		output: EndpointOutputSchemas['bulkCharges.listBulkChargeBatches'],
	},
	'bulkCharges.listChargesInBatch': {
		input: EndpointInputSchemas['bulkCharges.listChargesInBatch'],
		output: EndpointOutputSchemas['bulkCharges.listChargesInBatch'],
	},
	'customers.list': {
		input: EndpointInputSchemas['customers.list'],
		output: EndpointOutputSchemas['customers.list'],
	},
	'disputes.list': {
		input: EndpointInputSchemas['disputes.list'],
		output: EndpointOutputSchemas['disputes.list'],
	},
	'directDebit.listMandateAuthorizations': {
		input: EndpointInputSchemas['directDebit.listMandateAuthorizations'],
		output: EndpointOutputSchemas['directDebit.listMandateAuthorizations'],
	},
	'orders.list': {
		input: EndpointInputSchemas['orders.list'],
		output: EndpointOutputSchemas['orders.list'],
	},
	'pages.listPayment': {
		input: EndpointInputSchemas['pages.listPayment'],
		output: EndpointOutputSchemas['pages.listPayment'],
	},
	'paymentRequests.listPaymentRequests': {
		input: EndpointInputSchemas['paymentRequests.listPaymentRequests'],
		output: EndpointOutputSchemas['paymentRequests.listPaymentRequests'],
	},
	'plans.list': {
		input: EndpointInputSchemas['plans.list'],
		output: EndpointOutputSchemas['plans.list'],
	},
	'products.list': {
		input: EndpointInputSchemas['products.list'],
		output: EndpointOutputSchemas['products.list'],
	},
	'refunds.list': {
		input: EndpointInputSchemas['refunds.list'],
		output: EndpointOutputSchemas['refunds.list'],
	},
	'settlements.list': {
		input: EndpointInputSchemas['settlements.list'],
		output: EndpointOutputSchemas['settlements.list'],
	},
	'splits.list': {
		input: EndpointInputSchemas['splits.list'],
		output: EndpointOutputSchemas['splits.list'],
	},
	'storefronts.listProducts': {
		input: EndpointInputSchemas['storefronts.listProducts'],
		output: EndpointOutputSchemas['storefronts.listProducts'],
	},
	'storefronts.list': {
		input: EndpointInputSchemas['storefronts.list'],
		output: EndpointOutputSchemas['storefronts.list'],
	},
	'subaccounts.list': {
		input: EndpointInputSchemas['subaccounts.list'],
		output: EndpointOutputSchemas['subaccounts.list'],
	},
	'subscriptions.list': {
		input: EndpointInputSchemas['subscriptions.list'],
		output: EndpointOutputSchemas['subscriptions.list'],
	},
	'transactions.list': {
		input: EndpointInputSchemas['transactions.list'],
		output: EndpointOutputSchemas['transactions.list'],
	},
	'transferRecipients.listTransferRecipients': {
		input: EndpointInputSchemas['transferRecipients.listTransferRecipients'],
		output: EndpointOutputSchemas['transferRecipients.listTransferRecipients'],
	},
	'transfers.list': {
		input: EndpointInputSchemas['transfers.list'],
		output: EndpointOutputSchemas['transfers.list'],
	},
	'virtualTerminals.listVirtualTerminals': {
		input: EndpointInputSchemas['virtualTerminals.listVirtualTerminals'],
		output: EndpointOutputSchemas['virtualTerminals.listVirtualTerminals'],
	},
	'countries.list': {
		input: EndpointInputSchemas['countries.list'],
		output: EndpointOutputSchemas['countries.list'],
	},
	'addressVerification.listStatesAvs': {
		input: EndpointInputSchemas['addressVerification.listStatesAvs'],
		output: EndpointOutputSchemas['addressVerification.listStatesAvs'],
	},
	'bulkCharges.pauseBulkCharge': {
		input: EndpointInputSchemas['bulkCharges.pauseBulkCharge'],
		output: EndpointOutputSchemas['bulkCharges.pauseBulkCharge'],
	},
	'storefronts.publish': {
		input: EndpointInputSchemas['storefronts.publish'],
		output: EndpointOutputSchemas['storefronts.publish'],
	},
	'splits.removeSubaccountFrom': {
		input: EndpointInputSchemas['splits.removeSubaccountFrom'],
		output: EndpointOutputSchemas['splits.removeSubaccountFrom'],
	},
	'transfers.resendOtp': {
		input: EndpointInputSchemas['transfers.resendOtp'],
		output: EndpointOutputSchemas['transfers.resendOtp'],
	},
	'decisions.resolveCardBin': {
		input: EndpointInputSchemas['decisions.resolveCardBin'],
		output: EndpointOutputSchemas['decisions.resolveCardBin'],
	},
	'bulkCharges.resumeBulkChargeBatch': {
		input: EndpointInputSchemas['bulkCharges.resumeBulkChargeBatch'],
		output: EndpointOutputSchemas['bulkCharges.resumeBulkChargeBatch'],
	},
	'paymentRequests.sendPaymentRequestNotification': {
		input:
			EndpointInputSchemas['paymentRequests.sendPaymentRequestNotification'],
		output:
			EndpointOutputSchemas['paymentRequests.sendPaymentRequestNotification'],
	},
	'subscriptions.sendUpdateLink': {
		input: EndpointInputSchemas['subscriptions.sendUpdateLink'],
		output: EndpointOutputSchemas['subscriptions.sendUpdateLink'],
	},
	'customers.setRiskAction': {
		input: EndpointInputSchemas['customers.setRiskAction'],
		output: EndpointOutputSchemas['customers.setRiskAction'],
	},
	'charges.submitPhone': {
		input: EndpointInputSchemas['charges.submitPhone'],
		output: EndpointOutputSchemas['charges.submitPhone'],
	},
	'directDebit.triggerDirectDebitActivationCharge': {
		input:
			EndpointInputSchemas['directDebit.triggerDirectDebitActivationCharge'],
		output:
			EndpointOutputSchemas['directDebit.triggerDirectDebitActivationCharge'],
	},
	'virtualTerminals.unassignDestinationFromVirtualTerminal': {
		input:
			EndpointInputSchemas[
				'virtualTerminals.unassignDestinationFromVirtualTerminal'
			],
		output:
			EndpointOutputSchemas[
				'virtualTerminals.unassignDestinationFromVirtualTerminal'
			],
	},
	'applePay.unregisterApplePayDomain': {
		input: EndpointInputSchemas['applePay.unregisterApplePayDomain'],
		output: EndpointOutputSchemas['applePay.unregisterApplePayDomain'],
	},
	'customers.update': {
		input: EndpointInputSchemas['customers.update'],
		output: EndpointOutputSchemas['customers.update'],
	},
	'pages.updatePayment': {
		input: EndpointInputSchemas['pages.updatePayment'],
		output: EndpointOutputSchemas['pages.updatePayment'],
	},
	'paymentRequests.updatePaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.updatePaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.updatePaymentRequest'],
	},
	'integration.updatePaymentSessionTimeout': {
		input: EndpointInputSchemas['integration.updatePaymentSessionTimeout'],
		output: EndpointOutputSchemas['integration.updatePaymentSessionTimeout'],
	},
	'plans.update': {
		input: EndpointInputSchemas['plans.update'],
		output: EndpointOutputSchemas['plans.update'],
	},
	'products.update': {
		input: EndpointInputSchemas['products.update'],
		output: EndpointOutputSchemas['products.update'],
	},
	'splits.update': {
		input: EndpointInputSchemas['splits.update'],
		output: EndpointOutputSchemas['splits.update'],
	},
	'storefronts.update': {
		input: EndpointInputSchemas['storefronts.update'],
		output: EndpointOutputSchemas['storefronts.update'],
	},
	'subaccounts.update': {
		input: EndpointInputSchemas['subaccounts.update'],
		output: EndpointOutputSchemas['subaccounts.update'],
	},
	'transferRecipients.updateTransferRecipient': {
		input: EndpointInputSchemas['transferRecipients.updateTransferRecipient'],
		output: EndpointOutputSchemas['transferRecipients.updateTransferRecipient'],
	},
	'banks.validateAccount': {
		input: EndpointInputSchemas['banks.validateAccount'],
		output: EndpointOutputSchemas['banks.validateAccount'],
	},
	'customers.validate': {
		input: EndpointInputSchemas['customers.validate'],
		output: EndpointOutputSchemas['customers.validate'],
	},
	'orders.validate': {
		input: EndpointInputSchemas['orders.validate'],
		output: EndpointOutputSchemas['orders.validate'],
	},
	'paymentRequests.verifyPaymentRequest': {
		input: EndpointInputSchemas['paymentRequests.verifyPaymentRequest'],
		output: EndpointOutputSchemas['paymentRequests.verifyPaymentRequest'],
	},
	'storefronts.verifySlug': {
		input: EndpointInputSchemas['storefronts.verifySlug'],
		output: EndpointOutputSchemas['storefronts.verifySlug'],
	},
	'transactions.verify': {
		input: EndpointInputSchemas['transactions.verify'],
		output: EndpointOutputSchemas['transactions.verify'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof paystackEndpointsNested
>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

const paystackEndpointMeta = {
	'pages.addProducts': write(
		'Add Products. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.addProducts': write(
		'Add Products to Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.addSplitCodeVirtualTerminal': write(
		'Add Split Code to Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.addSubaccount': write(
		'Add Subaccount to Split. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.archivePaymentRequest': destructive(
		'Archive Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.assignDestinationVirtualTerminal': write(
		'Assign Destination to Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.createBulkTransferRecipient': destructive(
		'Bulk Create Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'charges.checkPending': read(
		'Check pending charge. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'pages.checkSlugAvailability': read(
		'Check Slug Availability. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'charges.create': destructive(
		'Create Charge. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.create': write(
		'Create Customer. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'pages.createPayment': write(
		'Create Page. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.createPaymentRequest': write(
		'Create Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'plans.create': write(
		'Create Plan. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'refunds.create': destructive(
		'Create Refund. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.create': write(
		'Create Split. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.create': write(
		'Create Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subaccounts.create': write(
		'Create Subaccount. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.createTransferRecipient': destructive(
		'Create Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.createVirtualTerminal': write(
		'Create Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.deactivateAuthorization': destructive(
		'Deactivate Authorization. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.deactivateVirtualTerminal': destructive(
		'Deactivate Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'products.delete': destructive(
		'Delete Product. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.delete': destructive(
		'Delete Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.deleteTransferRecipient': destructive(
		'Delete Transfer Recipient. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transfers.disableOtp': destructive(
		'Disable OTP for Transfers. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subscriptions.disable': destructive(
		'Disable Subscription. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.duplicate': write(
		'Duplicate Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transfers.enableOtpRequirement': destructive(
		'Enable OTP requirement for Transfers. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.export': read(
		'Export Transactions. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'balance.fetch': read(
		'Fetch Balance. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.fetchBulkChargeBatch': read(
		'Fetch Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.fetch': read(
		'Fetch Customer. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.fetchMandateAuthorizations': read(
		'Fetch Mandate Authorizations. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'pages.fetchPayment': read(
		'Fetch Page. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.fetchPaymentRequest': read(
		'Fetch Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'integration.fetchPaymentSessionTimeout': read(
		'Fetch Payment Session Timeout. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'plans.fetch': read(
		'Fetch Plan. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'products.fetch': read(
		'Fetch Product. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'orders.fetchProduct': read(
		'Fetch Products Order. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'refunds.fetch': read(
		'Fetch Refund. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.fetch': read(
		'Fetch Split. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.fetch': read(
		'Fetch Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.fetchOrders': read(
		'Fetch Storefront Orders. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subaccounts.fetch': read(
		'Fetch Subaccount. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subscriptions.fetch': read(
		'Fetch Subscription. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.fetch': read(
		'Fetch Transaction. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.fetchTimeline': read(
		'Fetch Transaction Timeline. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.fetchTransferRecipient': read(
		'Fetch Transfer recipient. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.fetchVirtualTerminal': read(
		'Fetch Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'balance.fetchLedger': read(
		'Balance Ledger. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.finalizePaymentRequest': write(
		'Finalize Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subscriptions.generateUpdateLink': read(
		'Generate Update Subscription Link. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.getPaymentRequestTotals': read(
		'Payment Request Total. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.getTotals': read(
		'Transaction Totals. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.initializeAuthorization': destructive(
		'Initialize Authorization. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.initialize': destructive(
		'Initialize Transaction. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.initiateBulkCharge': destructive(
		'Initiate Bulk Charge. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'applePay.listDomains': read(
		'List Domains. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'banks.list': read(
		'List Banks. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.listBulkChargeBatches': read(
		'List Bulk Charge Batches. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.listChargesInBatch': read(
		'List Charges in a Batch. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.list': read(
		'List Customers. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'disputes.list': read(
		'List Disputes. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'directDebit.listMandateAuthorizations': read(
		'List Mandate Authorizations. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'orders.list': read(
		'List Orders. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'pages.listPayment': read(
		'List Pages. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.listPaymentRequests': read(
		'List Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'plans.list': read(
		'List Plans. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'products.list': read(
		'List Products. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'refunds.list': read(
		'List Refunds. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'settlements.list': read(
		'Fetch Settlements. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.list': read(
		'List Splits. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.listProducts': read(
		'List Products in Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.list': read(
		'List Storefronts. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subaccounts.list': read(
		'List Subaccounts. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subscriptions.list': read(
		'List Subscriptions. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.list': read(
		'List Transactions. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.listTransferRecipients': read(
		'List Transfer Recipients. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transfers.list': read(
		'List Transfers. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.listVirtualTerminals': read(
		'List Virtual Terminals. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'countries.list': read(
		'List Countries. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'addressVerification.listStatesAvs': read(
		'List States (AVS). Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.pauseBulkCharge': write(
		'Pause Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.publish': write(
		'Publish Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.removeSubaccountFrom': write(
		'Remove Subaccount from split. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transfers.resendOtp': destructive(
		'Resend OTP for Transfer. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'decisions.resolveCardBin': read(
		'Resolve Card BIN. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'bulkCharges.resumeBulkChargeBatch': write(
		'Resume Bulk Charge Batch. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.sendPaymentRequestNotification': destructive(
		'Send Notification. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subscriptions.sendUpdateLink': destructive(
		'Send Update Subscription Link. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.setRiskAction': write(
		'Set Risk Action. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'charges.submitPhone': destructive(
		'Submit Phone. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'directDebit.triggerDirectDebitActivationCharge': destructive(
		'Trigger Activation Charge. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'virtualTerminals.unassignDestinationFromVirtualTerminal': write(
		'Unassign Destination from Virtual Terminal. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'applePay.unregisterApplePayDomain': destructive(
		'Unregister Domain. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.update': write(
		'Update Customer. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'pages.updatePayment': write(
		'Update Page. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.updatePaymentRequest': write(
		'Update Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'integration.updatePaymentSessionTimeout': write(
		'Update Payment Session Timeout. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'plans.update': write(
		'Update Plan. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'products.update': write(
		'Update product. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'splits.update': write(
		'Update Split. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.update': write(
		'Update Storefront. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'subaccounts.update': write(
		'Update Subaccount. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transferRecipients.updateTransferRecipient': destructive(
		'Update Transfer recipient. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'banks.validateAccount': write(
		'Validate Bank Account. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'customers.validate': write(
		'Validate Customer. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'orders.validate': read(
		'Validate pay for me order. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'paymentRequests.verifyPaymentRequest': read(
		'Verify Payment Request. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'storefronts.verifySlug': read(
		'Verify Storefront Slug. Account numbers, emails, and authorization codes are not returned or stored.',
	),
	'transactions.verify': read(
		'Verify Transaction. Account numbers, emails, and authorization codes are not returned or stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<typeof paystackEndpointsNested>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const paystackAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type PaystackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalPaystackPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof paystackEndpointsNested>;
};

export type PaystackKeyBuilderContext =
	KeyBuilderContext<PaystackPluginOptions>;

export type BasePaystackPlugin<T extends PaystackPluginOptions> = CorsairPlugin<
	'paystack',
	typeof PaystackSchema,
	typeof paystackEndpointsNested,
	typeof paystackWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalPaystackPlugin = BasePaystackPlugin<PaystackPluginOptions>;
export type ExternalPaystackPlugin<T extends PaystackPluginOptions> =
	BasePaystackPlugin<T>;

export function paystack<const T extends PaystackPluginOptions>(
	incomingOptions: PaystackPluginOptions & T = {} as PaystackPluginOptions & T,
): ExternalPaystackPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'paystack',
		authConfig: paystackAuthConfig,
		schema: PaystackSchema,
		options,
		hooks: options.hooks,
		endpoints: paystackEndpointsNested,
		webhooks: paystackWebhooksNested,
		endpointMeta: paystackEndpointMeta,
		endpointSchemas: paystackEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: PaystackKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('paystack', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('paystack', 'api_key');
			return '';
		},
	} satisfies InternalPaystackPlugin;
}
