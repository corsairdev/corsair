// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createStripeOperation as op } from '../operations';
export const stripeGeneratedEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	accountLinks: {
		create: op('accountLinks.create'),
	},
	accountSessions: {
		create: op('accountSessions.create'),
	},
	accounts: {
		create: op('accounts.create'),
		createExternalAccount: op('accounts.createExternalAccount'),
		createLoginLink: op('accounts.createLoginLink'),
		createPerson: op('accounts.createPerson'),
		delete: op('accounts.delete'),
		deleteExternalAccount: op('accounts.deleteExternalAccount'),
		deletePerson: op('accounts.deletePerson'),
		get: op('accounts.get'),
		getCapability: op('accounts.getCapability'),
		getExternalAccount: op('accounts.getExternalAccount'),
		getPerson: op('accounts.getPerson'),
		list: op('accounts.list'),
		listCapabilities: op('accounts.listCapabilities'),
		listExternalAccounts: op('accounts.listExternalAccounts'),
		listPersons: op('accounts.listPersons'),
		reject: op('accounts.reject'),
		unreject: op('accounts.unreject'),
		update: op('accounts.update'),
		updateCapability: op('accounts.updateCapability'),
		updateExternalAccount: op('accounts.updateExternalAccount'),
		updatePerson: op('accounts.updatePerson'),
	},
	applePay: {
		domains: {
			create: op('applePay.domains.create'),
			delete: op('applePay.domains.delete'),
			get: op('applePay.domains.get'),
			list: op('applePay.domains.list'),
		},
	},
	applicationFees: {
		createRefund: op('applicationFees.createRefund'),
		get: op('applicationFees.get'),
		getRefund: op('applicationFees.getRefund'),
		list: op('applicationFees.list'),
		listRefunds: op('applicationFees.listRefunds'),
		updateRefund: op('applicationFees.updateRefund'),
	},
	apps: {
		installs: {
			create: op('apps.installs.create'),
			get: op('apps.installs.get'),
			list: op('apps.installs.list'),
			uninstall: op('apps.installs.uninstall'),
			update: op('apps.installs.update'),
		},
		secrets: {
			create: op('apps.secrets.create'),
			deleteWhere: op('apps.secrets.deleteWhere'),
			find: op('apps.secrets.find'),
			list: op('apps.secrets.list'),
		},
	},
	balanceSettings: {
		get: op('balanceSettings.get'),
		update: op('balanceSettings.update'),
	},
	balanceTransactions: {
		get: op('balanceTransactions.get'),
		list: op('balanceTransactions.list'),
	},
	billing: {
		alerts: {
			activate: op('billing.alerts.activate'),
			archive: op('billing.alerts.archive'),
			create: op('billing.alerts.create'),
			deactivate: op('billing.alerts.deactivate'),
			get: op('billing.alerts.get'),
			list: op('billing.alerts.list'),
		},
		creditBalanceSummary: {
			get: op('billing.creditBalanceSummary.get'),
		},
		creditBalanceTransactions: {
			get: op('billing.creditBalanceTransactions.get'),
			list: op('billing.creditBalanceTransactions.list'),
		},
		creditGrants: {
			create: op('billing.creditGrants.create'),
			expire: op('billing.creditGrants.expire'),
			get: op('billing.creditGrants.get'),
			list: op('billing.creditGrants.list'),
			update: op('billing.creditGrants.update'),
			voidGrant: op('billing.creditGrants.voidGrant'),
		},
		feedbackOptions: {
			create: op('billing.feedbackOptions.create'),
			deactivate: op('billing.feedbackOptions.deactivate'),
			get: op('billing.feedbackOptions.get'),
			list: op('billing.feedbackOptions.list'),
			update: op('billing.feedbackOptions.update'),
		},
		meterEventAdjustments: {
			create: op('billing.meterEventAdjustments.create'),
		},
		meterEvents: {
			create: op('billing.meterEvents.create'),
		},
		meters: {
			create: op('billing.meters.create'),
			deactivate: op('billing.meters.deactivate'),
			get: op('billing.meters.get'),
			list: op('billing.meters.list'),
			listEventSummaries: op('billing.meters.listEventSummaries'),
			reactivate: op('billing.meters.reactivate'),
			update: op('billing.meters.update'),
		},
	},
	billingPortal: {
		configurations: {
			create: op('billingPortal.configurations.create'),
			get: op('billingPortal.configurations.get'),
			list: op('billingPortal.configurations.list'),
			update: op('billingPortal.configurations.update'),
		},
		sessions: {
			create: op('billingPortal.sessions.create'),
		},
	},
	charges: {
		capture: op('charges.capture'),
		getRefund: op('charges.getRefund'),
		listRefunds: op('charges.listRefunds'),
		search: op('charges.search'),
	},
	checkout: {
		sessions: {
			create: op('checkout.sessions.create'),
			expire: op('checkout.sessions.expire'),
			get: op('checkout.sessions.get'),
			list: op('checkout.sessions.list'),
			listLineItems: op('checkout.sessions.listLineItems'),
			update: op('checkout.sessions.update'),
		},
	},
	climate: {
		orders: {
			cancel: op('climate.orders.cancel'),
			create: op('climate.orders.create'),
			get: op('climate.orders.get'),
			list: op('climate.orders.list'),
			update: op('climate.orders.update'),
		},
		products: {
			get: op('climate.products.get'),
			list: op('climate.products.list'),
		},
		suppliers: {
			get: op('climate.suppliers.get'),
			list: op('climate.suppliers.list'),
		},
	},
	confirmationTokens: {
		get: op('confirmationTokens.get'),
	},
	countrySpecs: {
		get: op('countrySpecs.get'),
		list: op('countrySpecs.list'),
	},
	coupons: {
		delete: op('coupons.delete'),
		get: op('coupons.get'),
		update: op('coupons.update'),
	},
	creditNotes: {
		create: op('creditNotes.create'),
		get: op('creditNotes.get'),
		list: op('creditNotes.list'),
		listLines: op('creditNotes.listLines'),
		preview: op('creditNotes.preview'),
		previewLines: op('creditNotes.previewLines'),
		update: op('creditNotes.update'),
		voidCreditNote: op('creditNotes.voidCreditNote'),
	},
	customerSessions: {
		create: op('customerSessions.create'),
	},
	customers: {
		createBalanceTransaction: op('customers.createBalanceTransaction'),
		createFundingInstructions: op('customers.createFundingInstructions'),
		createSource: op('customers.createSource'),
		createTaxId: op('customers.createTaxId'),
		deleteDiscount: op('customers.deleteDiscount'),
		deleteSource: op('customers.deleteSource'),
		deleteTaxId: op('customers.deleteTaxId'),
		getBalanceTransaction: op('customers.getBalanceTransaction'),
		getCashBalance: op('customers.getCashBalance'),
		getCashBalanceTransaction: op('customers.getCashBalanceTransaction'),
		getPaymentMethod: op('customers.getPaymentMethod'),
		getSource: op('customers.getSource'),
		getTaxId: op('customers.getTaxId'),
		listBalanceTransactions: op('customers.listBalanceTransactions'),
		listCashBalanceTransactions: op('customers.listCashBalanceTransactions'),
		listPaymentMethods: op('customers.listPaymentMethods'),
		listSources: op('customers.listSources'),
		listTaxIds: op('customers.listTaxIds'),
		search: op('customers.search'),
		update: op('customers.update'),
		updateBalanceTransaction: op('customers.updateBalanceTransaction'),
		updateCashBalance: op('customers.updateCashBalance'),
		updateSource: op('customers.updateSource'),
		verify: op('customers.verify'),
	},
	disputes: {
		close: op('disputes.close'),
		get: op('disputes.get'),
		list: op('disputes.list'),
		update: op('disputes.update'),
	},
	entitlements: {
		activeEntitlements: {
			get: op('entitlements.activeEntitlements.get'),
			list: op('entitlements.activeEntitlements.list'),
		},
		features: {
			create: op('entitlements.features.create'),
			get: op('entitlements.features.get'),
			list: op('entitlements.features.list'),
			update: op('entitlements.features.update'),
		},
	},
	ephemeralKeys: {
		create: op('ephemeralKeys.create'),
		delete: op('ephemeralKeys.delete'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	exchangeRates: {
		get: op('exchangeRates.get'),
		list: op('exchangeRates.list'),
	},
	fileLinks: {
		create: op('fileLinks.create'),
		get: op('fileLinks.get'),
		list: op('fileLinks.list'),
		update: op('fileLinks.update'),
	},
	files: {
		create: op('files.create'),
		get: op('files.get'),
		list: op('files.list'),
	},
	financialConnections: {
		accounts: {
			disconnect: op('financialConnections.accounts.disconnect'),
			get: op('financialConnections.accounts.get'),
			list: op('financialConnections.accounts.list'),
			listOwners: op('financialConnections.accounts.listOwners'),
			refresh: op('financialConnections.accounts.refresh'),
			subscribe: op('financialConnections.accounts.subscribe'),
			unsubscribe: op('financialConnections.accounts.unsubscribe'),
		},
		sessions: {
			create: op('financialConnections.sessions.create'),
			get: op('financialConnections.sessions.get'),
		},
		transactions: {
			get: op('financialConnections.transactions.get'),
			list: op('financialConnections.transactions.list'),
		},
	},
	forwarding: {
		requests: {
			create: op('forwarding.requests.create'),
			get: op('forwarding.requests.get'),
			list: op('forwarding.requests.list'),
		},
	},
	identity: {
		verificationReports: {
			get: op('identity.verificationReports.get'),
			list: op('identity.verificationReports.list'),
		},
		verificationSessions: {
			cancel: op('identity.verificationSessions.cancel'),
			create: op('identity.verificationSessions.create'),
			get: op('identity.verificationSessions.get'),
			list: op('identity.verificationSessions.list'),
			redact: op('identity.verificationSessions.redact'),
			update: op('identity.verificationSessions.update'),
		},
	},
	invoicePayments: {
		get: op('invoicePayments.get'),
		list: op('invoicePayments.list'),
	},
	invoiceRenderingTemplates: {
		archive: op('invoiceRenderingTemplates.archive'),
		get: op('invoiceRenderingTemplates.get'),
		list: op('invoiceRenderingTemplates.list'),
		unarchive: op('invoiceRenderingTemplates.unarchive'),
	},
	invoiceitems: {
		create: op('invoiceitems.create'),
		delete: op('invoiceitems.delete'),
		get: op('invoiceitems.get'),
		list: op('invoiceitems.list'),
		update: op('invoiceitems.update'),
	},
	invoices: {
		addLines: op('invoices.addLines'),
		attachPayment: op('invoices.attachPayment'),
		create: op('invoices.create'),
		createPreview: op('invoices.createPreview'),
		delete: op('invoices.delete'),
		finalizeInvoice: op('invoices.finalizeInvoice'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		listLines: op('invoices.listLines'),
		markUncollectible: op('invoices.markUncollectible'),
		pay: op('invoices.pay'),
		removeLines: op('invoices.removeLines'),
		search: op('invoices.search'),
		sendInvoice: op('invoices.sendInvoice'),
		update: op('invoices.update'),
		updateLine: op('invoices.updateLine'),
		updateLines: op('invoices.updateLines'),
		voidInvoice: op('invoices.voidInvoice'),
	},
	issuing: {
		authorizations: {
			get: op('issuing.authorizations.get'),
			list: op('issuing.authorizations.list'),
			update: op('issuing.authorizations.update'),
		},
		cardholders: {
			create: op('issuing.cardholders.create'),
			get: op('issuing.cardholders.get'),
			list: op('issuing.cardholders.list'),
			update: op('issuing.cardholders.update'),
		},
		cards: {
			create: op('issuing.cards.create'),
			get: op('issuing.cards.get'),
			list: op('issuing.cards.list'),
			update: op('issuing.cards.update'),
		},
		disputes: {
			create: op('issuing.disputes.create'),
			get: op('issuing.disputes.get'),
			list: op('issuing.disputes.list'),
			submit: op('issuing.disputes.submit'),
			update: op('issuing.disputes.update'),
		},
		personalizationDesigns: {
			create: op('issuing.personalizationDesigns.create'),
			get: op('issuing.personalizationDesigns.get'),
			list: op('issuing.personalizationDesigns.list'),
			update: op('issuing.personalizationDesigns.update'),
		},
		physicalBundles: {
			get: op('issuing.physicalBundles.get'),
			list: op('issuing.physicalBundles.list'),
		},
		tokens: {
			get: op('issuing.tokens.get'),
			list: op('issuing.tokens.list'),
			update: op('issuing.tokens.update'),
		},
		transactions: {
			get: op('issuing.transactions.get'),
			list: op('issuing.transactions.list'),
			update: op('issuing.transactions.update'),
		},
	},
	mandates: {
		get: op('mandates.get'),
	},
	paymentAttemptRecords: {
		get: op('paymentAttemptRecords.get'),
		list: op('paymentAttemptRecords.list'),
	},
	paymentIntents: {
		applyCustomerBalance: op('paymentIntents.applyCustomerBalance'),
		cancel: op('paymentIntents.cancel'),
		capture: op('paymentIntents.capture'),
		confirm: op('paymentIntents.confirm'),
		incrementAuthorization: op('paymentIntents.incrementAuthorization'),
		listAmountDetailsLineItems: op('paymentIntents.listAmountDetailsLineItems'),
		search: op('paymentIntents.search'),
		verifyMicrodeposits: op('paymentIntents.verifyMicrodeposits'),
	},
	paymentLinks: {
		create: op('paymentLinks.create'),
		get: op('paymentLinks.get'),
		list: op('paymentLinks.list'),
		listLineItems: op('paymentLinks.listLineItems'),
		update: op('paymentLinks.update'),
	},
	paymentMethodConfigurations: {
		create: op('paymentMethodConfigurations.create'),
		get: op('paymentMethodConfigurations.get'),
		list: op('paymentMethodConfigurations.list'),
		update: op('paymentMethodConfigurations.update'),
	},
	paymentMethodDomains: {
		create: op('paymentMethodDomains.create'),
		get: op('paymentMethodDomains.get'),
		list: op('paymentMethodDomains.list'),
		update: op('paymentMethodDomains.update'),
		validate: op('paymentMethodDomains.validate'),
	},
	paymentMethods: {
		attach: op('paymentMethods.attach'),
		create: op('paymentMethods.create'),
		detach: op('paymentMethods.detach'),
		get: op('paymentMethods.get'),
		list: op('paymentMethods.list'),
		update: op('paymentMethods.update'),
	},
	paymentRecords: {
		get: op('paymentRecords.get'),
		list: op('paymentRecords.list'),
		reportPayment: op('paymentRecords.reportPayment'),
		reportPaymentAttempt: op('paymentRecords.reportPaymentAttempt'),
		reportPaymentAttemptCanceled: op(
			'paymentRecords.reportPaymentAttemptCanceled',
		),
		reportPaymentAttemptFailed: op('paymentRecords.reportPaymentAttemptFailed'),
		reportPaymentAttemptGuaranteed: op(
			'paymentRecords.reportPaymentAttemptGuaranteed',
		),
		reportPaymentAttemptInformational: op(
			'paymentRecords.reportPaymentAttemptInformational',
		),
		reportRefund: op('paymentRecords.reportRefund'),
	},
	payouts: {
		cancel: op('payouts.cancel'),
		create: op('payouts.create'),
		get: op('payouts.get'),
		list: op('payouts.list'),
		reverse: op('payouts.reverse'),
		update: op('payouts.update'),
	},
	plans: {
		create: op('plans.create'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		list: op('plans.list'),
		update: op('plans.update'),
	},
	prices: {
		get: op('prices.get'),
		search: op('prices.search'),
		update: op('prices.update'),
	},
	productCatalog: {
		trialOffers: {
			create: op('productCatalog.trialOffers.create'),
			get: op('productCatalog.trialOffers.get'),
			list: op('productCatalog.trialOffers.list'),
			update: op('productCatalog.trialOffers.update'),
		},
	},
	products: {
		create: op('products.create'),
		createFeature: op('products.createFeature'),
		delete: op('products.delete'),
		deleteFeature: op('products.deleteFeature'),
		get: op('products.get'),
		getFeature: op('products.getFeature'),
		list: op('products.list'),
		listFeatures: op('products.listFeatures'),
		search: op('products.search'),
		update: op('products.update'),
	},
	promotionCodes: {
		create: op('promotionCodes.create'),
		get: op('promotionCodes.get'),
		list: op('promotionCodes.list'),
		update: op('promotionCodes.update'),
	},
	quotes: {
		accept: op('quotes.accept'),
		cancel: op('quotes.cancel'),
		create: op('quotes.create'),
		finalizeQuote: op('quotes.finalizeQuote'),
		get: op('quotes.get'),
		list: op('quotes.list'),
		listComputedUpfrontLineItems: op('quotes.listComputedUpfrontLineItems'),
		listLineItems: op('quotes.listLineItems'),
		pdf: op('quotes.pdf'),
		update: op('quotes.update'),
	},
	radar: {
		earlyFraudWarnings: {
			get: op('radar.earlyFraudWarnings.get'),
			list: op('radar.earlyFraudWarnings.list'),
		},
		paymentEvaluations: {
			create: op('radar.paymentEvaluations.create'),
		},
		valueListItems: {
			create: op('radar.valueListItems.create'),
			delete: op('radar.valueListItems.delete'),
			get: op('radar.valueListItems.get'),
			list: op('radar.valueListItems.list'),
		},
		valueLists: {
			create: op('radar.valueLists.create'),
			delete: op('radar.valueLists.delete'),
			get: op('radar.valueLists.get'),
			list: op('radar.valueLists.list'),
			update: op('radar.valueLists.update'),
		},
	},
	refunds: {
		cancel: op('refunds.cancel'),
		create: op('refunds.create'),
		get: op('refunds.get'),
		list: op('refunds.list'),
		update: op('refunds.update'),
	},
	reporting: {
		reportRuns: {
			create: op('reporting.reportRuns.create'),
			get: op('reporting.reportRuns.get'),
			list: op('reporting.reportRuns.list'),
		},
		reportTypes: {
			get: op('reporting.reportTypes.get'),
			list: op('reporting.reportTypes.list'),
		},
	},
	reviews: {
		approve: op('reviews.approve'),
		get: op('reviews.get'),
		list: op('reviews.list'),
	},
	setupAttempts: {
		list: op('setupAttempts.list'),
	},
	setupIntents: {
		cancel: op('setupIntents.cancel'),
		confirm: op('setupIntents.confirm'),
		create: op('setupIntents.create'),
		get: op('setupIntents.get'),
		list: op('setupIntents.list'),
		update: op('setupIntents.update'),
		verifyMicrodeposits: op('setupIntents.verifyMicrodeposits'),
	},
	shippingRates: {
		create: op('shippingRates.create'),
		get: op('shippingRates.get'),
		list: op('shippingRates.list'),
		update: op('shippingRates.update'),
	},
	sigma: {
		scheduledQueryRuns: {
			get: op('sigma.scheduledQueryRuns.get'),
			list: op('sigma.scheduledQueryRuns.list'),
		},
	},
	sources: {
		sourceTransactions: op('sources.sourceTransactions'),
		update: op('sources.update'),
		verify: op('sources.verify'),
	},
	subscriptionItems: {
		create: op('subscriptionItems.create'),
		delete: op('subscriptionItems.delete'),
		get: op('subscriptionItems.get'),
		list: op('subscriptionItems.list'),
		update: op('subscriptionItems.update'),
	},
	subscriptionSchedules: {
		cancel: op('subscriptionSchedules.cancel'),
		create: op('subscriptionSchedules.create'),
		get: op('subscriptionSchedules.get'),
		list: op('subscriptionSchedules.list'),
		release: op('subscriptionSchedules.release'),
		update: op('subscriptionSchedules.update'),
	},
	subscriptions: {
		cancel: op('subscriptions.cancel'),
		create: op('subscriptions.create'),
		deleteDiscount: op('subscriptions.deleteDiscount'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		migrate: op('subscriptions.migrate'),
		pause: op('subscriptions.pause'),
		resume: op('subscriptions.resume'),
		search: op('subscriptions.search'),
		update: op('subscriptions.update'),
	},
	tax: {
		associations: {
			find: op('tax.associations.find'),
		},
		calculations: {
			create: op('tax.calculations.create'),
			get: op('tax.calculations.get'),
			listLineItems: op('tax.calculations.listLineItems'),
		},
		locations: {
			create: op('tax.locations.create'),
			get: op('tax.locations.get'),
			list: op('tax.locations.list'),
		},
		registrations: {
			create: op('tax.registrations.create'),
			get: op('tax.registrations.get'),
			list: op('tax.registrations.list'),
			update: op('tax.registrations.update'),
		},
		settings: {
			get: op('tax.settings.get'),
			update: op('tax.settings.update'),
		},
		transactions: {
			createFromCalculation: op('tax.transactions.createFromCalculation'),
			createReversal: op('tax.transactions.createReversal'),
			get: op('tax.transactions.get'),
			listLineItems: op('tax.transactions.listLineItems'),
		},
	},
	taxCodes: {
		get: op('taxCodes.get'),
		list: op('taxCodes.list'),
	},
	taxIds: {
		create: op('taxIds.create'),
		delete: op('taxIds.delete'),
		get: op('taxIds.get'),
		list: op('taxIds.list'),
	},
	taxRates: {
		create: op('taxRates.create'),
		get: op('taxRates.get'),
		list: op('taxRates.list'),
		update: op('taxRates.update'),
	},
	terminal: {
		configurations: {
			create: op('terminal.configurations.create'),
			delete: op('terminal.configurations.delete'),
			get: op('terminal.configurations.get'),
			list: op('terminal.configurations.list'),
			update: op('terminal.configurations.update'),
		},
		connectionTokens: {
			create: op('terminal.connectionTokens.create'),
		},
		locations: {
			create: op('terminal.locations.create'),
			delete: op('terminal.locations.delete'),
			get: op('terminal.locations.get'),
			list: op('terminal.locations.list'),
			update: op('terminal.locations.update'),
		},
		onboardingLinks: {
			create: op('terminal.onboardingLinks.create'),
		},
		readers: {
			cancelAction: op('terminal.readers.cancelAction'),
			collectInputs: op('terminal.readers.collectInputs'),
			collectPaymentMethod: op('terminal.readers.collectPaymentMethod'),
			confirmPaymentIntent: op('terminal.readers.confirmPaymentIntent'),
			create: op('terminal.readers.create'),
			delete: op('terminal.readers.delete'),
			get: op('terminal.readers.get'),
			list: op('terminal.readers.list'),
			processPaymentIntent: op('terminal.readers.processPaymentIntent'),
			processSetupIntent: op('terminal.readers.processSetupIntent'),
			refundPayment: op('terminal.readers.refundPayment'),
			setReaderDisplay: op('terminal.readers.setReaderDisplay'),
			update: op('terminal.readers.update'),
		},
	},
	testHelpers: {
		confirmationTokens: {
			create: op('testHelpers.confirmationTokens.create'),
		},
		customers: {
			fundCashBalance: op('testHelpers.customers.fundCashBalance'),
		},
		issuing: {
			authorizations: {
				capture: op('testHelpers.issuing.authorizations.capture'),
				create: op('testHelpers.issuing.authorizations.create'),
				expire: op('testHelpers.issuing.authorizations.expire'),
				finalizeAmount: op('testHelpers.issuing.authorizations.finalizeAmount'),
				increment: op('testHelpers.issuing.authorizations.increment'),
				respond: op('testHelpers.issuing.authorizations.respond'),
				reverse: op('testHelpers.issuing.authorizations.reverse'),
			},
			cards: {
				deliverCard: op('testHelpers.issuing.cards.deliverCard'),
				failCard: op('testHelpers.issuing.cards.failCard'),
				returnCard: op('testHelpers.issuing.cards.returnCard'),
				shipCard: op('testHelpers.issuing.cards.shipCard'),
				submitCard: op('testHelpers.issuing.cards.submitCard'),
			},
			personalizationDesigns: {
				activate: op('testHelpers.issuing.personalizationDesigns.activate'),
				deactivate: op('testHelpers.issuing.personalizationDesigns.deactivate'),
				reject: op('testHelpers.issuing.personalizationDesigns.reject'),
			},
			transactions: {
				createForceCapture: op(
					'testHelpers.issuing.transactions.createForceCapture',
				),
				createUnlinkedRefund: op(
					'testHelpers.issuing.transactions.createUnlinkedRefund',
				),
				refund: op('testHelpers.issuing.transactions.refund'),
			},
		},
		refunds: {
			expire: op('testHelpers.refunds.expire'),
		},
		terminal: {
			readers: {
				presentPaymentMethod: op(
					'testHelpers.terminal.readers.presentPaymentMethod',
				),
				succeedInputCollection: op(
					'testHelpers.terminal.readers.succeedInputCollection',
				),
				timeoutInputCollection: op(
					'testHelpers.terminal.readers.timeoutInputCollection',
				),
			},
		},
		testClocks: {
			advance: op('testHelpers.testClocks.advance'),
			create: op('testHelpers.testClocks.create'),
			delete: op('testHelpers.testClocks.delete'),
			get: op('testHelpers.testClocks.get'),
			list: op('testHelpers.testClocks.list'),
		},
		treasury: {
			inboundTransfers: {
				fail: op('testHelpers.treasury.inboundTransfers.fail'),
				returnInboundTransfer: op(
					'testHelpers.treasury.inboundTransfers.returnInboundTransfer',
				),
				succeed: op('testHelpers.treasury.inboundTransfers.succeed'),
			},
			outboundPayments: {
				fail: op('testHelpers.treasury.outboundPayments.fail'),
				post: op('testHelpers.treasury.outboundPayments.post'),
				returnOutboundPayment: op(
					'testHelpers.treasury.outboundPayments.returnOutboundPayment',
				),
				update: op('testHelpers.treasury.outboundPayments.update'),
			},
			outboundTransfers: {
				fail: op('testHelpers.treasury.outboundTransfers.fail'),
				post: op('testHelpers.treasury.outboundTransfers.post'),
				returnOutboundTransfer: op(
					'testHelpers.treasury.outboundTransfers.returnOutboundTransfer',
				),
				update: op('testHelpers.treasury.outboundTransfers.update'),
			},
			receivedCredits: {
				create: op('testHelpers.treasury.receivedCredits.create'),
			},
			receivedDebits: {
				create: op('testHelpers.treasury.receivedDebits.create'),
			},
		},
	},
	threeDSecure: {
		authentications: {
			cancel: op('threeDSecure.authentications.cancel'),
			create: op('threeDSecure.authentications.create'),
			get: op('threeDSecure.authentications.get'),
			list: op('threeDSecure.authentications.list'),
			submit: op('threeDSecure.authentications.submit'),
		},
	},
	tokens: {
		get: op('tokens.get'),
	},
	topups: {
		cancel: op('topups.cancel'),
		create: op('topups.create'),
		get: op('topups.get'),
		list: op('topups.list'),
		update: op('topups.update'),
	},
	transfers: {
		create: op('transfers.create'),
		createReversal: op('transfers.createReversal'),
		get: op('transfers.get'),
		getReversal: op('transfers.getReversal'),
		list: op('transfers.list'),
		listReversals: op('transfers.listReversals'),
		update: op('transfers.update'),
		updateReversal: op('transfers.updateReversal'),
	},
	treasury: {
		creditReversals: {
			create: op('treasury.creditReversals.create'),
			get: op('treasury.creditReversals.get'),
			list: op('treasury.creditReversals.list'),
		},
		debitReversals: {
			create: op('treasury.debitReversals.create'),
			get: op('treasury.debitReversals.get'),
			list: op('treasury.debitReversals.list'),
		},
		financialAccounts: {
			close: op('treasury.financialAccounts.close'),
			create: op('treasury.financialAccounts.create'),
			get: op('treasury.financialAccounts.get'),
			getFeatures: op('treasury.financialAccounts.getFeatures'),
			list: op('treasury.financialAccounts.list'),
			update: op('treasury.financialAccounts.update'),
			updateFeatures: op('treasury.financialAccounts.updateFeatures'),
		},
		inboundTransfers: {
			cancel: op('treasury.inboundTransfers.cancel'),
			create: op('treasury.inboundTransfers.create'),
			get: op('treasury.inboundTransfers.get'),
			list: op('treasury.inboundTransfers.list'),
		},
		outboundPayments: {
			cancel: op('treasury.outboundPayments.cancel'),
			create: op('treasury.outboundPayments.create'),
			get: op('treasury.outboundPayments.get'),
			list: op('treasury.outboundPayments.list'),
		},
		outboundTransfers: {
			cancel: op('treasury.outboundTransfers.cancel'),
			create: op('treasury.outboundTransfers.create'),
			get: op('treasury.outboundTransfers.get'),
			list: op('treasury.outboundTransfers.list'),
		},
		receivedCredits: {
			get: op('treasury.receivedCredits.get'),
			list: op('treasury.receivedCredits.list'),
		},
		receivedDebits: {
			get: op('treasury.receivedDebits.get'),
			list: op('treasury.receivedDebits.list'),
		},
		transactionEntries: {
			get: op('treasury.transactionEntries.get'),
			list: op('treasury.transactionEntries.list'),
		},
		transactions: {
			get: op('treasury.transactions.get'),
			list: op('treasury.transactions.list'),
		},
	},
	webhookEndpoints: {
		create: op('webhookEndpoints.create'),
		delete: op('webhookEndpoints.delete'),
		get: op('webhookEndpoints.get'),
		list: op('webhookEndpoints.list'),
		update: op('webhookEndpoints.update'),
	},
} as const;
export const stripeGeneratedEndpointSchemas = {
	'account.get': schemaEntry('account.get'),
	'accountLinks.create': schemaEntry('accountLinks.create'),
	'accountSessions.create': schemaEntry('accountSessions.create'),
	'accounts.create': schemaEntry('accounts.create'),
	'accounts.createExternalAccount': schemaEntry(
		'accounts.createExternalAccount',
	),
	'accounts.createLoginLink': schemaEntry('accounts.createLoginLink'),
	'accounts.createPerson': schemaEntry('accounts.createPerson'),
	'accounts.delete': schemaEntry('accounts.delete'),
	'accounts.deleteExternalAccount': schemaEntry(
		'accounts.deleteExternalAccount',
	),
	'accounts.deletePerson': schemaEntry('accounts.deletePerson'),
	'accounts.get': schemaEntry('accounts.get'),
	'accounts.getCapability': schemaEntry('accounts.getCapability'),
	'accounts.getExternalAccount': schemaEntry('accounts.getExternalAccount'),
	'accounts.getPerson': schemaEntry('accounts.getPerson'),
	'accounts.list': schemaEntry('accounts.list'),
	'accounts.listCapabilities': schemaEntry('accounts.listCapabilities'),
	'accounts.listExternalAccounts': schemaEntry('accounts.listExternalAccounts'),
	'accounts.listPersons': schemaEntry('accounts.listPersons'),
	'accounts.reject': schemaEntry('accounts.reject'),
	'accounts.unreject': schemaEntry('accounts.unreject'),
	'accounts.update': schemaEntry('accounts.update'),
	'accounts.updateCapability': schemaEntry('accounts.updateCapability'),
	'accounts.updateExternalAccount': schemaEntry(
		'accounts.updateExternalAccount',
	),
	'accounts.updatePerson': schemaEntry('accounts.updatePerson'),
	'applePay.domains.create': schemaEntry('applePay.domains.create'),
	'applePay.domains.delete': schemaEntry('applePay.domains.delete'),
	'applePay.domains.get': schemaEntry('applePay.domains.get'),
	'applePay.domains.list': schemaEntry('applePay.domains.list'),
	'applicationFees.createRefund': schemaEntry('applicationFees.createRefund'),
	'applicationFees.get': schemaEntry('applicationFees.get'),
	'applicationFees.getRefund': schemaEntry('applicationFees.getRefund'),
	'applicationFees.list': schemaEntry('applicationFees.list'),
	'applicationFees.listRefunds': schemaEntry('applicationFees.listRefunds'),
	'applicationFees.updateRefund': schemaEntry('applicationFees.updateRefund'),
	'apps.installs.create': schemaEntry('apps.installs.create'),
	'apps.installs.get': schemaEntry('apps.installs.get'),
	'apps.installs.list': schemaEntry('apps.installs.list'),
	'apps.installs.uninstall': schemaEntry('apps.installs.uninstall'),
	'apps.installs.update': schemaEntry('apps.installs.update'),
	'apps.secrets.create': schemaEntry('apps.secrets.create'),
	'apps.secrets.deleteWhere': schemaEntry('apps.secrets.deleteWhere'),
	'apps.secrets.find': schemaEntry('apps.secrets.find'),
	'apps.secrets.list': schemaEntry('apps.secrets.list'),
	'balanceSettings.get': schemaEntry('balanceSettings.get'),
	'balanceSettings.update': schemaEntry('balanceSettings.update'),
	'balanceTransactions.get': schemaEntry('balanceTransactions.get'),
	'balanceTransactions.list': schemaEntry('balanceTransactions.list'),
	'billing.alerts.activate': schemaEntry('billing.alerts.activate'),
	'billing.alerts.archive': schemaEntry('billing.alerts.archive'),
	'billing.alerts.create': schemaEntry('billing.alerts.create'),
	'billing.alerts.deactivate': schemaEntry('billing.alerts.deactivate'),
	'billing.alerts.get': schemaEntry('billing.alerts.get'),
	'billing.alerts.list': schemaEntry('billing.alerts.list'),
	'billing.creditBalanceSummary.get': schemaEntry(
		'billing.creditBalanceSummary.get',
	),
	'billing.creditBalanceTransactions.get': schemaEntry(
		'billing.creditBalanceTransactions.get',
	),
	'billing.creditBalanceTransactions.list': schemaEntry(
		'billing.creditBalanceTransactions.list',
	),
	'billing.creditGrants.create': schemaEntry('billing.creditGrants.create'),
	'billing.creditGrants.expire': schemaEntry('billing.creditGrants.expire'),
	'billing.creditGrants.get': schemaEntry('billing.creditGrants.get'),
	'billing.creditGrants.list': schemaEntry('billing.creditGrants.list'),
	'billing.creditGrants.update': schemaEntry('billing.creditGrants.update'),
	'billing.creditGrants.voidGrant': schemaEntry(
		'billing.creditGrants.voidGrant',
	),
	'billing.feedbackOptions.create': schemaEntry(
		'billing.feedbackOptions.create',
	),
	'billing.feedbackOptions.deactivate': schemaEntry(
		'billing.feedbackOptions.deactivate',
	),
	'billing.feedbackOptions.get': schemaEntry('billing.feedbackOptions.get'),
	'billing.feedbackOptions.list': schemaEntry('billing.feedbackOptions.list'),
	'billing.feedbackOptions.update': schemaEntry(
		'billing.feedbackOptions.update',
	),
	'billing.meterEventAdjustments.create': schemaEntry(
		'billing.meterEventAdjustments.create',
	),
	'billing.meterEvents.create': schemaEntry('billing.meterEvents.create'),
	'billing.meters.create': schemaEntry('billing.meters.create'),
	'billing.meters.deactivate': schemaEntry('billing.meters.deactivate'),
	'billing.meters.get': schemaEntry('billing.meters.get'),
	'billing.meters.list': schemaEntry('billing.meters.list'),
	'billing.meters.listEventSummaries': schemaEntry(
		'billing.meters.listEventSummaries',
	),
	'billing.meters.reactivate': schemaEntry('billing.meters.reactivate'),
	'billing.meters.update': schemaEntry('billing.meters.update'),
	'billingPortal.configurations.create': schemaEntry(
		'billingPortal.configurations.create',
	),
	'billingPortal.configurations.get': schemaEntry(
		'billingPortal.configurations.get',
	),
	'billingPortal.configurations.list': schemaEntry(
		'billingPortal.configurations.list',
	),
	'billingPortal.configurations.update': schemaEntry(
		'billingPortal.configurations.update',
	),
	'billingPortal.sessions.create': schemaEntry('billingPortal.sessions.create'),
	'charges.capture': schemaEntry('charges.capture'),
	'charges.getRefund': schemaEntry('charges.getRefund'),
	'charges.listRefunds': schemaEntry('charges.listRefunds'),
	'charges.search': schemaEntry('charges.search'),
	'checkout.sessions.create': schemaEntry('checkout.sessions.create'),
	'checkout.sessions.expire': schemaEntry('checkout.sessions.expire'),
	'checkout.sessions.get': schemaEntry('checkout.sessions.get'),
	'checkout.sessions.list': schemaEntry('checkout.sessions.list'),
	'checkout.sessions.listLineItems': schemaEntry(
		'checkout.sessions.listLineItems',
	),
	'checkout.sessions.update': schemaEntry('checkout.sessions.update'),
	'climate.orders.cancel': schemaEntry('climate.orders.cancel'),
	'climate.orders.create': schemaEntry('climate.orders.create'),
	'climate.orders.get': schemaEntry('climate.orders.get'),
	'climate.orders.list': schemaEntry('climate.orders.list'),
	'climate.orders.update': schemaEntry('climate.orders.update'),
	'climate.products.get': schemaEntry('climate.products.get'),
	'climate.products.list': schemaEntry('climate.products.list'),
	'climate.suppliers.get': schemaEntry('climate.suppliers.get'),
	'climate.suppliers.list': schemaEntry('climate.suppliers.list'),
	'confirmationTokens.get': schemaEntry('confirmationTokens.get'),
	'countrySpecs.get': schemaEntry('countrySpecs.get'),
	'countrySpecs.list': schemaEntry('countrySpecs.list'),
	'coupons.delete': schemaEntry('coupons.delete'),
	'coupons.get': schemaEntry('coupons.get'),
	'coupons.update': schemaEntry('coupons.update'),
	'creditNotes.create': schemaEntry('creditNotes.create'),
	'creditNotes.get': schemaEntry('creditNotes.get'),
	'creditNotes.list': schemaEntry('creditNotes.list'),
	'creditNotes.listLines': schemaEntry('creditNotes.listLines'),
	'creditNotes.preview': schemaEntry('creditNotes.preview'),
	'creditNotes.previewLines': schemaEntry('creditNotes.previewLines'),
	'creditNotes.update': schemaEntry('creditNotes.update'),
	'creditNotes.voidCreditNote': schemaEntry('creditNotes.voidCreditNote'),
	'customerSessions.create': schemaEntry('customerSessions.create'),
	'customers.createBalanceTransaction': schemaEntry(
		'customers.createBalanceTransaction',
	),
	'customers.createFundingInstructions': schemaEntry(
		'customers.createFundingInstructions',
	),
	'customers.createSource': schemaEntry('customers.createSource'),
	'customers.createTaxId': schemaEntry('customers.createTaxId'),
	'customers.deleteDiscount': schemaEntry('customers.deleteDiscount'),
	'customers.deleteSource': schemaEntry('customers.deleteSource'),
	'customers.deleteTaxId': schemaEntry('customers.deleteTaxId'),
	'customers.getBalanceTransaction': schemaEntry(
		'customers.getBalanceTransaction',
	),
	'customers.getCashBalance': schemaEntry('customers.getCashBalance'),
	'customers.getCashBalanceTransaction': schemaEntry(
		'customers.getCashBalanceTransaction',
	),
	'customers.getPaymentMethod': schemaEntry('customers.getPaymentMethod'),
	'customers.getSource': schemaEntry('customers.getSource'),
	'customers.getTaxId': schemaEntry('customers.getTaxId'),
	'customers.listBalanceTransactions': schemaEntry(
		'customers.listBalanceTransactions',
	),
	'customers.listCashBalanceTransactions': schemaEntry(
		'customers.listCashBalanceTransactions',
	),
	'customers.listPaymentMethods': schemaEntry('customers.listPaymentMethods'),
	'customers.listSources': schemaEntry('customers.listSources'),
	'customers.listTaxIds': schemaEntry('customers.listTaxIds'),
	'customers.search': schemaEntry('customers.search'),
	'customers.update': schemaEntry('customers.update'),
	'customers.updateBalanceTransaction': schemaEntry(
		'customers.updateBalanceTransaction',
	),
	'customers.updateCashBalance': schemaEntry('customers.updateCashBalance'),
	'customers.updateSource': schemaEntry('customers.updateSource'),
	'customers.verify': schemaEntry('customers.verify'),
	'disputes.close': schemaEntry('disputes.close'),
	'disputes.get': schemaEntry('disputes.get'),
	'disputes.list': schemaEntry('disputes.list'),
	'disputes.update': schemaEntry('disputes.update'),
	'entitlements.activeEntitlements.get': schemaEntry(
		'entitlements.activeEntitlements.get',
	),
	'entitlements.activeEntitlements.list': schemaEntry(
		'entitlements.activeEntitlements.list',
	),
	'entitlements.features.create': schemaEntry('entitlements.features.create'),
	'entitlements.features.get': schemaEntry('entitlements.features.get'),
	'entitlements.features.list': schemaEntry('entitlements.features.list'),
	'entitlements.features.update': schemaEntry('entitlements.features.update'),
	'ephemeralKeys.create': schemaEntry('ephemeralKeys.create'),
	'ephemeralKeys.delete': schemaEntry('ephemeralKeys.delete'),
	'events.get': schemaEntry('events.get'),
	'events.list': schemaEntry('events.list'),
	'exchangeRates.get': schemaEntry('exchangeRates.get'),
	'exchangeRates.list': schemaEntry('exchangeRates.list'),
	'fileLinks.create': schemaEntry('fileLinks.create'),
	'fileLinks.get': schemaEntry('fileLinks.get'),
	'fileLinks.list': schemaEntry('fileLinks.list'),
	'fileLinks.update': schemaEntry('fileLinks.update'),
	'files.create': schemaEntry('files.create'),
	'files.get': schemaEntry('files.get'),
	'files.list': schemaEntry('files.list'),
	'financialConnections.accounts.disconnect': schemaEntry(
		'financialConnections.accounts.disconnect',
	),
	'financialConnections.accounts.get': schemaEntry(
		'financialConnections.accounts.get',
	),
	'financialConnections.accounts.list': schemaEntry(
		'financialConnections.accounts.list',
	),
	'financialConnections.accounts.listOwners': schemaEntry(
		'financialConnections.accounts.listOwners',
	),
	'financialConnections.accounts.refresh': schemaEntry(
		'financialConnections.accounts.refresh',
	),
	'financialConnections.accounts.subscribe': schemaEntry(
		'financialConnections.accounts.subscribe',
	),
	'financialConnections.accounts.unsubscribe': schemaEntry(
		'financialConnections.accounts.unsubscribe',
	),
	'financialConnections.sessions.create': schemaEntry(
		'financialConnections.sessions.create',
	),
	'financialConnections.sessions.get': schemaEntry(
		'financialConnections.sessions.get',
	),
	'financialConnections.transactions.get': schemaEntry(
		'financialConnections.transactions.get',
	),
	'financialConnections.transactions.list': schemaEntry(
		'financialConnections.transactions.list',
	),
	'forwarding.requests.create': schemaEntry('forwarding.requests.create'),
	'forwarding.requests.get': schemaEntry('forwarding.requests.get'),
	'forwarding.requests.list': schemaEntry('forwarding.requests.list'),
	'identity.verificationReports.get': schemaEntry(
		'identity.verificationReports.get',
	),
	'identity.verificationReports.list': schemaEntry(
		'identity.verificationReports.list',
	),
	'identity.verificationSessions.cancel': schemaEntry(
		'identity.verificationSessions.cancel',
	),
	'identity.verificationSessions.create': schemaEntry(
		'identity.verificationSessions.create',
	),
	'identity.verificationSessions.get': schemaEntry(
		'identity.verificationSessions.get',
	),
	'identity.verificationSessions.list': schemaEntry(
		'identity.verificationSessions.list',
	),
	'identity.verificationSessions.redact': schemaEntry(
		'identity.verificationSessions.redact',
	),
	'identity.verificationSessions.update': schemaEntry(
		'identity.verificationSessions.update',
	),
	'invoicePayments.get': schemaEntry('invoicePayments.get'),
	'invoicePayments.list': schemaEntry('invoicePayments.list'),
	'invoiceRenderingTemplates.archive': schemaEntry(
		'invoiceRenderingTemplates.archive',
	),
	'invoiceRenderingTemplates.get': schemaEntry('invoiceRenderingTemplates.get'),
	'invoiceRenderingTemplates.list': schemaEntry(
		'invoiceRenderingTemplates.list',
	),
	'invoiceRenderingTemplates.unarchive': schemaEntry(
		'invoiceRenderingTemplates.unarchive',
	),
	'invoiceitems.create': schemaEntry('invoiceitems.create'),
	'invoiceitems.delete': schemaEntry('invoiceitems.delete'),
	'invoiceitems.get': schemaEntry('invoiceitems.get'),
	'invoiceitems.list': schemaEntry('invoiceitems.list'),
	'invoiceitems.update': schemaEntry('invoiceitems.update'),
	'invoices.addLines': schemaEntry('invoices.addLines'),
	'invoices.attachPayment': schemaEntry('invoices.attachPayment'),
	'invoices.create': schemaEntry('invoices.create'),
	'invoices.createPreview': schemaEntry('invoices.createPreview'),
	'invoices.delete': schemaEntry('invoices.delete'),
	'invoices.finalizeInvoice': schemaEntry('invoices.finalizeInvoice'),
	'invoices.get': schemaEntry('invoices.get'),
	'invoices.list': schemaEntry('invoices.list'),
	'invoices.listLines': schemaEntry('invoices.listLines'),
	'invoices.markUncollectible': schemaEntry('invoices.markUncollectible'),
	'invoices.pay': schemaEntry('invoices.pay'),
	'invoices.removeLines': schemaEntry('invoices.removeLines'),
	'invoices.search': schemaEntry('invoices.search'),
	'invoices.sendInvoice': schemaEntry('invoices.sendInvoice'),
	'invoices.update': schemaEntry('invoices.update'),
	'invoices.updateLine': schemaEntry('invoices.updateLine'),
	'invoices.updateLines': schemaEntry('invoices.updateLines'),
	'invoices.voidInvoice': schemaEntry('invoices.voidInvoice'),
	'issuing.authorizations.get': schemaEntry('issuing.authorizations.get'),
	'issuing.authorizations.list': schemaEntry('issuing.authorizations.list'),
	'issuing.authorizations.update': schemaEntry('issuing.authorizations.update'),
	'issuing.cardholders.create': schemaEntry('issuing.cardholders.create'),
	'issuing.cardholders.get': schemaEntry('issuing.cardholders.get'),
	'issuing.cardholders.list': schemaEntry('issuing.cardholders.list'),
	'issuing.cardholders.update': schemaEntry('issuing.cardholders.update'),
	'issuing.cards.create': schemaEntry('issuing.cards.create'),
	'issuing.cards.get': schemaEntry('issuing.cards.get'),
	'issuing.cards.list': schemaEntry('issuing.cards.list'),
	'issuing.cards.update': schemaEntry('issuing.cards.update'),
	'issuing.disputes.create': schemaEntry('issuing.disputes.create'),
	'issuing.disputes.get': schemaEntry('issuing.disputes.get'),
	'issuing.disputes.list': schemaEntry('issuing.disputes.list'),
	'issuing.disputes.submit': schemaEntry('issuing.disputes.submit'),
	'issuing.disputes.update': schemaEntry('issuing.disputes.update'),
	'issuing.personalizationDesigns.create': schemaEntry(
		'issuing.personalizationDesigns.create',
	),
	'issuing.personalizationDesigns.get': schemaEntry(
		'issuing.personalizationDesigns.get',
	),
	'issuing.personalizationDesigns.list': schemaEntry(
		'issuing.personalizationDesigns.list',
	),
	'issuing.personalizationDesigns.update': schemaEntry(
		'issuing.personalizationDesigns.update',
	),
	'issuing.physicalBundles.get': schemaEntry('issuing.physicalBundles.get'),
	'issuing.physicalBundles.list': schemaEntry('issuing.physicalBundles.list'),
	'issuing.tokens.get': schemaEntry('issuing.tokens.get'),
	'issuing.tokens.list': schemaEntry('issuing.tokens.list'),
	'issuing.tokens.update': schemaEntry('issuing.tokens.update'),
	'issuing.transactions.get': schemaEntry('issuing.transactions.get'),
	'issuing.transactions.list': schemaEntry('issuing.transactions.list'),
	'issuing.transactions.update': schemaEntry('issuing.transactions.update'),
	'mandates.get': schemaEntry('mandates.get'),
	'paymentAttemptRecords.get': schemaEntry('paymentAttemptRecords.get'),
	'paymentAttemptRecords.list': schemaEntry('paymentAttemptRecords.list'),
	'paymentIntents.applyCustomerBalance': schemaEntry(
		'paymentIntents.applyCustomerBalance',
	),
	'paymentIntents.cancel': schemaEntry('paymentIntents.cancel'),
	'paymentIntents.capture': schemaEntry('paymentIntents.capture'),
	'paymentIntents.confirm': schemaEntry('paymentIntents.confirm'),
	'paymentIntents.incrementAuthorization': schemaEntry(
		'paymentIntents.incrementAuthorization',
	),
	'paymentIntents.listAmountDetailsLineItems': schemaEntry(
		'paymentIntents.listAmountDetailsLineItems',
	),
	'paymentIntents.search': schemaEntry('paymentIntents.search'),
	'paymentIntents.verifyMicrodeposits': schemaEntry(
		'paymentIntents.verifyMicrodeposits',
	),
	'paymentLinks.create': schemaEntry('paymentLinks.create'),
	'paymentLinks.get': schemaEntry('paymentLinks.get'),
	'paymentLinks.list': schemaEntry('paymentLinks.list'),
	'paymentLinks.listLineItems': schemaEntry('paymentLinks.listLineItems'),
	'paymentLinks.update': schemaEntry('paymentLinks.update'),
	'paymentMethodConfigurations.create': schemaEntry(
		'paymentMethodConfigurations.create',
	),
	'paymentMethodConfigurations.get': schemaEntry(
		'paymentMethodConfigurations.get',
	),
	'paymentMethodConfigurations.list': schemaEntry(
		'paymentMethodConfigurations.list',
	),
	'paymentMethodConfigurations.update': schemaEntry(
		'paymentMethodConfigurations.update',
	),
	'paymentMethodDomains.create': schemaEntry('paymentMethodDomains.create'),
	'paymentMethodDomains.get': schemaEntry('paymentMethodDomains.get'),
	'paymentMethodDomains.list': schemaEntry('paymentMethodDomains.list'),
	'paymentMethodDomains.update': schemaEntry('paymentMethodDomains.update'),
	'paymentMethodDomains.validate': schemaEntry('paymentMethodDomains.validate'),
	'paymentMethods.attach': schemaEntry('paymentMethods.attach'),
	'paymentMethods.create': schemaEntry('paymentMethods.create'),
	'paymentMethods.detach': schemaEntry('paymentMethods.detach'),
	'paymentMethods.get': schemaEntry('paymentMethods.get'),
	'paymentMethods.list': schemaEntry('paymentMethods.list'),
	'paymentMethods.update': schemaEntry('paymentMethods.update'),
	'paymentRecords.get': schemaEntry('paymentRecords.get'),
	'paymentRecords.list': schemaEntry('paymentRecords.list'),
	'paymentRecords.reportPayment': schemaEntry('paymentRecords.reportPayment'),
	'paymentRecords.reportPaymentAttempt': schemaEntry(
		'paymentRecords.reportPaymentAttempt',
	),
	'paymentRecords.reportPaymentAttemptCanceled': schemaEntry(
		'paymentRecords.reportPaymentAttemptCanceled',
	),
	'paymentRecords.reportPaymentAttemptFailed': schemaEntry(
		'paymentRecords.reportPaymentAttemptFailed',
	),
	'paymentRecords.reportPaymentAttemptGuaranteed': schemaEntry(
		'paymentRecords.reportPaymentAttemptGuaranteed',
	),
	'paymentRecords.reportPaymentAttemptInformational': schemaEntry(
		'paymentRecords.reportPaymentAttemptInformational',
	),
	'paymentRecords.reportRefund': schemaEntry('paymentRecords.reportRefund'),
	'payouts.cancel': schemaEntry('payouts.cancel'),
	'payouts.create': schemaEntry('payouts.create'),
	'payouts.get': schemaEntry('payouts.get'),
	'payouts.list': schemaEntry('payouts.list'),
	'payouts.reverse': schemaEntry('payouts.reverse'),
	'payouts.update': schemaEntry('payouts.update'),
	'plans.create': schemaEntry('plans.create'),
	'plans.delete': schemaEntry('plans.delete'),
	'plans.get': schemaEntry('plans.get'),
	'plans.list': schemaEntry('plans.list'),
	'plans.update': schemaEntry('plans.update'),
	'prices.get': schemaEntry('prices.get'),
	'prices.search': schemaEntry('prices.search'),
	'prices.update': schemaEntry('prices.update'),
	'productCatalog.trialOffers.create': schemaEntry(
		'productCatalog.trialOffers.create',
	),
	'productCatalog.trialOffers.get': schemaEntry(
		'productCatalog.trialOffers.get',
	),
	'productCatalog.trialOffers.list': schemaEntry(
		'productCatalog.trialOffers.list',
	),
	'productCatalog.trialOffers.update': schemaEntry(
		'productCatalog.trialOffers.update',
	),
	'products.create': schemaEntry('products.create'),
	'products.createFeature': schemaEntry('products.createFeature'),
	'products.delete': schemaEntry('products.delete'),
	'products.deleteFeature': schemaEntry('products.deleteFeature'),
	'products.get': schemaEntry('products.get'),
	'products.getFeature': schemaEntry('products.getFeature'),
	'products.list': schemaEntry('products.list'),
	'products.listFeatures': schemaEntry('products.listFeatures'),
	'products.search': schemaEntry('products.search'),
	'products.update': schemaEntry('products.update'),
	'promotionCodes.create': schemaEntry('promotionCodes.create'),
	'promotionCodes.get': schemaEntry('promotionCodes.get'),
	'promotionCodes.list': schemaEntry('promotionCodes.list'),
	'promotionCodes.update': schemaEntry('promotionCodes.update'),
	'quotes.accept': schemaEntry('quotes.accept'),
	'quotes.cancel': schemaEntry('quotes.cancel'),
	'quotes.create': schemaEntry('quotes.create'),
	'quotes.finalizeQuote': schemaEntry('quotes.finalizeQuote'),
	'quotes.get': schemaEntry('quotes.get'),
	'quotes.list': schemaEntry('quotes.list'),
	'quotes.listComputedUpfrontLineItems': schemaEntry(
		'quotes.listComputedUpfrontLineItems',
	),
	'quotes.listLineItems': schemaEntry('quotes.listLineItems'),
	'quotes.pdf': schemaEntry('quotes.pdf'),
	'quotes.update': schemaEntry('quotes.update'),
	'radar.earlyFraudWarnings.get': schemaEntry('radar.earlyFraudWarnings.get'),
	'radar.earlyFraudWarnings.list': schemaEntry('radar.earlyFraudWarnings.list'),
	'radar.paymentEvaluations.create': schemaEntry(
		'radar.paymentEvaluations.create',
	),
	'radar.valueListItems.create': schemaEntry('radar.valueListItems.create'),
	'radar.valueListItems.delete': schemaEntry('radar.valueListItems.delete'),
	'radar.valueListItems.get': schemaEntry('radar.valueListItems.get'),
	'radar.valueListItems.list': schemaEntry('radar.valueListItems.list'),
	'radar.valueLists.create': schemaEntry('radar.valueLists.create'),
	'radar.valueLists.delete': schemaEntry('radar.valueLists.delete'),
	'radar.valueLists.get': schemaEntry('radar.valueLists.get'),
	'radar.valueLists.list': schemaEntry('radar.valueLists.list'),
	'radar.valueLists.update': schemaEntry('radar.valueLists.update'),
	'refunds.cancel': schemaEntry('refunds.cancel'),
	'refunds.create': schemaEntry('refunds.create'),
	'refunds.get': schemaEntry('refunds.get'),
	'refunds.list': schemaEntry('refunds.list'),
	'refunds.update': schemaEntry('refunds.update'),
	'reporting.reportRuns.create': schemaEntry('reporting.reportRuns.create'),
	'reporting.reportRuns.get': schemaEntry('reporting.reportRuns.get'),
	'reporting.reportRuns.list': schemaEntry('reporting.reportRuns.list'),
	'reporting.reportTypes.get': schemaEntry('reporting.reportTypes.get'),
	'reporting.reportTypes.list': schemaEntry('reporting.reportTypes.list'),
	'reviews.approve': schemaEntry('reviews.approve'),
	'reviews.get': schemaEntry('reviews.get'),
	'reviews.list': schemaEntry('reviews.list'),
	'setupAttempts.list': schemaEntry('setupAttempts.list'),
	'setupIntents.cancel': schemaEntry('setupIntents.cancel'),
	'setupIntents.confirm': schemaEntry('setupIntents.confirm'),
	'setupIntents.create': schemaEntry('setupIntents.create'),
	'setupIntents.get': schemaEntry('setupIntents.get'),
	'setupIntents.list': schemaEntry('setupIntents.list'),
	'setupIntents.update': schemaEntry('setupIntents.update'),
	'setupIntents.verifyMicrodeposits': schemaEntry(
		'setupIntents.verifyMicrodeposits',
	),
	'shippingRates.create': schemaEntry('shippingRates.create'),
	'shippingRates.get': schemaEntry('shippingRates.get'),
	'shippingRates.list': schemaEntry('shippingRates.list'),
	'shippingRates.update': schemaEntry('shippingRates.update'),
	'sigma.scheduledQueryRuns.get': schemaEntry('sigma.scheduledQueryRuns.get'),
	'sigma.scheduledQueryRuns.list': schemaEntry('sigma.scheduledQueryRuns.list'),
	'sources.sourceTransactions': schemaEntry('sources.sourceTransactions'),
	'sources.update': schemaEntry('sources.update'),
	'sources.verify': schemaEntry('sources.verify'),
	'subscriptionItems.create': schemaEntry('subscriptionItems.create'),
	'subscriptionItems.delete': schemaEntry('subscriptionItems.delete'),
	'subscriptionItems.get': schemaEntry('subscriptionItems.get'),
	'subscriptionItems.list': schemaEntry('subscriptionItems.list'),
	'subscriptionItems.update': schemaEntry('subscriptionItems.update'),
	'subscriptionSchedules.cancel': schemaEntry('subscriptionSchedules.cancel'),
	'subscriptionSchedules.create': schemaEntry('subscriptionSchedules.create'),
	'subscriptionSchedules.get': schemaEntry('subscriptionSchedules.get'),
	'subscriptionSchedules.list': schemaEntry('subscriptionSchedules.list'),
	'subscriptionSchedules.release': schemaEntry('subscriptionSchedules.release'),
	'subscriptionSchedules.update': schemaEntry('subscriptionSchedules.update'),
	'subscriptions.cancel': schemaEntry('subscriptions.cancel'),
	'subscriptions.create': schemaEntry('subscriptions.create'),
	'subscriptions.deleteDiscount': schemaEntry('subscriptions.deleteDiscount'),
	'subscriptions.get': schemaEntry('subscriptions.get'),
	'subscriptions.list': schemaEntry('subscriptions.list'),
	'subscriptions.migrate': schemaEntry('subscriptions.migrate'),
	'subscriptions.pause': schemaEntry('subscriptions.pause'),
	'subscriptions.resume': schemaEntry('subscriptions.resume'),
	'subscriptions.search': schemaEntry('subscriptions.search'),
	'subscriptions.update': schemaEntry('subscriptions.update'),
	'tax.associations.find': schemaEntry('tax.associations.find'),
	'tax.calculations.create': schemaEntry('tax.calculations.create'),
	'tax.calculations.get': schemaEntry('tax.calculations.get'),
	'tax.calculations.listLineItems': schemaEntry(
		'tax.calculations.listLineItems',
	),
	'tax.locations.create': schemaEntry('tax.locations.create'),
	'tax.locations.get': schemaEntry('tax.locations.get'),
	'tax.locations.list': schemaEntry('tax.locations.list'),
	'tax.registrations.create': schemaEntry('tax.registrations.create'),
	'tax.registrations.get': schemaEntry('tax.registrations.get'),
	'tax.registrations.list': schemaEntry('tax.registrations.list'),
	'tax.registrations.update': schemaEntry('tax.registrations.update'),
	'tax.settings.get': schemaEntry('tax.settings.get'),
	'tax.settings.update': schemaEntry('tax.settings.update'),
	'tax.transactions.createFromCalculation': schemaEntry(
		'tax.transactions.createFromCalculation',
	),
	'tax.transactions.createReversal': schemaEntry(
		'tax.transactions.createReversal',
	),
	'tax.transactions.get': schemaEntry('tax.transactions.get'),
	'tax.transactions.listLineItems': schemaEntry(
		'tax.transactions.listLineItems',
	),
	'taxCodes.get': schemaEntry('taxCodes.get'),
	'taxCodes.list': schemaEntry('taxCodes.list'),
	'taxIds.create': schemaEntry('taxIds.create'),
	'taxIds.delete': schemaEntry('taxIds.delete'),
	'taxIds.get': schemaEntry('taxIds.get'),
	'taxIds.list': schemaEntry('taxIds.list'),
	'taxRates.create': schemaEntry('taxRates.create'),
	'taxRates.get': schemaEntry('taxRates.get'),
	'taxRates.list': schemaEntry('taxRates.list'),
	'taxRates.update': schemaEntry('taxRates.update'),
	'terminal.configurations.create': schemaEntry(
		'terminal.configurations.create',
	),
	'terminal.configurations.delete': schemaEntry(
		'terminal.configurations.delete',
	),
	'terminal.configurations.get': schemaEntry('terminal.configurations.get'),
	'terminal.configurations.list': schemaEntry('terminal.configurations.list'),
	'terminal.configurations.update': schemaEntry(
		'terminal.configurations.update',
	),
	'terminal.connectionTokens.create': schemaEntry(
		'terminal.connectionTokens.create',
	),
	'terminal.locations.create': schemaEntry('terminal.locations.create'),
	'terminal.locations.delete': schemaEntry('terminal.locations.delete'),
	'terminal.locations.get': schemaEntry('terminal.locations.get'),
	'terminal.locations.list': schemaEntry('terminal.locations.list'),
	'terminal.locations.update': schemaEntry('terminal.locations.update'),
	'terminal.onboardingLinks.create': schemaEntry(
		'terminal.onboardingLinks.create',
	),
	'terminal.readers.cancelAction': schemaEntry('terminal.readers.cancelAction'),
	'terminal.readers.collectInputs': schemaEntry(
		'terminal.readers.collectInputs',
	),
	'terminal.readers.collectPaymentMethod': schemaEntry(
		'terminal.readers.collectPaymentMethod',
	),
	'terminal.readers.confirmPaymentIntent': schemaEntry(
		'terminal.readers.confirmPaymentIntent',
	),
	'terminal.readers.create': schemaEntry('terminal.readers.create'),
	'terminal.readers.delete': schemaEntry('terminal.readers.delete'),
	'terminal.readers.get': schemaEntry('terminal.readers.get'),
	'terminal.readers.list': schemaEntry('terminal.readers.list'),
	'terminal.readers.processPaymentIntent': schemaEntry(
		'terminal.readers.processPaymentIntent',
	),
	'terminal.readers.processSetupIntent': schemaEntry(
		'terminal.readers.processSetupIntent',
	),
	'terminal.readers.refundPayment': schemaEntry(
		'terminal.readers.refundPayment',
	),
	'terminal.readers.setReaderDisplay': schemaEntry(
		'terminal.readers.setReaderDisplay',
	),
	'terminal.readers.update': schemaEntry('terminal.readers.update'),
	'testHelpers.confirmationTokens.create': schemaEntry(
		'testHelpers.confirmationTokens.create',
	),
	'testHelpers.customers.fundCashBalance': schemaEntry(
		'testHelpers.customers.fundCashBalance',
	),
	'testHelpers.issuing.authorizations.capture': schemaEntry(
		'testHelpers.issuing.authorizations.capture',
	),
	'testHelpers.issuing.authorizations.create': schemaEntry(
		'testHelpers.issuing.authorizations.create',
	),
	'testHelpers.issuing.authorizations.expire': schemaEntry(
		'testHelpers.issuing.authorizations.expire',
	),
	'testHelpers.issuing.authorizations.finalizeAmount': schemaEntry(
		'testHelpers.issuing.authorizations.finalizeAmount',
	),
	'testHelpers.issuing.authorizations.increment': schemaEntry(
		'testHelpers.issuing.authorizations.increment',
	),
	'testHelpers.issuing.authorizations.respond': schemaEntry(
		'testHelpers.issuing.authorizations.respond',
	),
	'testHelpers.issuing.authorizations.reverse': schemaEntry(
		'testHelpers.issuing.authorizations.reverse',
	),
	'testHelpers.issuing.cards.deliverCard': schemaEntry(
		'testHelpers.issuing.cards.deliverCard',
	),
	'testHelpers.issuing.cards.failCard': schemaEntry(
		'testHelpers.issuing.cards.failCard',
	),
	'testHelpers.issuing.cards.returnCard': schemaEntry(
		'testHelpers.issuing.cards.returnCard',
	),
	'testHelpers.issuing.cards.shipCard': schemaEntry(
		'testHelpers.issuing.cards.shipCard',
	),
	'testHelpers.issuing.cards.submitCard': schemaEntry(
		'testHelpers.issuing.cards.submitCard',
	),
	'testHelpers.issuing.personalizationDesigns.activate': schemaEntry(
		'testHelpers.issuing.personalizationDesigns.activate',
	),
	'testHelpers.issuing.personalizationDesigns.deactivate': schemaEntry(
		'testHelpers.issuing.personalizationDesigns.deactivate',
	),
	'testHelpers.issuing.personalizationDesigns.reject': schemaEntry(
		'testHelpers.issuing.personalizationDesigns.reject',
	),
	'testHelpers.issuing.transactions.createForceCapture': schemaEntry(
		'testHelpers.issuing.transactions.createForceCapture',
	),
	'testHelpers.issuing.transactions.createUnlinkedRefund': schemaEntry(
		'testHelpers.issuing.transactions.createUnlinkedRefund',
	),
	'testHelpers.issuing.transactions.refund': schemaEntry(
		'testHelpers.issuing.transactions.refund',
	),
	'testHelpers.refunds.expire': schemaEntry('testHelpers.refunds.expire'),
	'testHelpers.terminal.readers.presentPaymentMethod': schemaEntry(
		'testHelpers.terminal.readers.presentPaymentMethod',
	),
	'testHelpers.terminal.readers.succeedInputCollection': schemaEntry(
		'testHelpers.terminal.readers.succeedInputCollection',
	),
	'testHelpers.terminal.readers.timeoutInputCollection': schemaEntry(
		'testHelpers.terminal.readers.timeoutInputCollection',
	),
	'testHelpers.testClocks.advance': schemaEntry(
		'testHelpers.testClocks.advance',
	),
	'testHelpers.testClocks.create': schemaEntry('testHelpers.testClocks.create'),
	'testHelpers.testClocks.delete': schemaEntry('testHelpers.testClocks.delete'),
	'testHelpers.testClocks.get': schemaEntry('testHelpers.testClocks.get'),
	'testHelpers.testClocks.list': schemaEntry('testHelpers.testClocks.list'),
	'testHelpers.treasury.inboundTransfers.fail': schemaEntry(
		'testHelpers.treasury.inboundTransfers.fail',
	),
	'testHelpers.treasury.inboundTransfers.returnInboundTransfer': schemaEntry(
		'testHelpers.treasury.inboundTransfers.returnInboundTransfer',
	),
	'testHelpers.treasury.inboundTransfers.succeed': schemaEntry(
		'testHelpers.treasury.inboundTransfers.succeed',
	),
	'testHelpers.treasury.outboundPayments.fail': schemaEntry(
		'testHelpers.treasury.outboundPayments.fail',
	),
	'testHelpers.treasury.outboundPayments.post': schemaEntry(
		'testHelpers.treasury.outboundPayments.post',
	),
	'testHelpers.treasury.outboundPayments.returnOutboundPayment': schemaEntry(
		'testHelpers.treasury.outboundPayments.returnOutboundPayment',
	),
	'testHelpers.treasury.outboundPayments.update': schemaEntry(
		'testHelpers.treasury.outboundPayments.update',
	),
	'testHelpers.treasury.outboundTransfers.fail': schemaEntry(
		'testHelpers.treasury.outboundTransfers.fail',
	),
	'testHelpers.treasury.outboundTransfers.post': schemaEntry(
		'testHelpers.treasury.outboundTransfers.post',
	),
	'testHelpers.treasury.outboundTransfers.returnOutboundTransfer': schemaEntry(
		'testHelpers.treasury.outboundTransfers.returnOutboundTransfer',
	),
	'testHelpers.treasury.outboundTransfers.update': schemaEntry(
		'testHelpers.treasury.outboundTransfers.update',
	),
	'testHelpers.treasury.receivedCredits.create': schemaEntry(
		'testHelpers.treasury.receivedCredits.create',
	),
	'testHelpers.treasury.receivedDebits.create': schemaEntry(
		'testHelpers.treasury.receivedDebits.create',
	),
	'threeDSecure.authentications.cancel': schemaEntry(
		'threeDSecure.authentications.cancel',
	),
	'threeDSecure.authentications.create': schemaEntry(
		'threeDSecure.authentications.create',
	),
	'threeDSecure.authentications.get': schemaEntry(
		'threeDSecure.authentications.get',
	),
	'threeDSecure.authentications.list': schemaEntry(
		'threeDSecure.authentications.list',
	),
	'threeDSecure.authentications.submit': schemaEntry(
		'threeDSecure.authentications.submit',
	),
	'tokens.get': schemaEntry('tokens.get'),
	'topups.cancel': schemaEntry('topups.cancel'),
	'topups.create': schemaEntry('topups.create'),
	'topups.get': schemaEntry('topups.get'),
	'topups.list': schemaEntry('topups.list'),
	'topups.update': schemaEntry('topups.update'),
	'transfers.create': schemaEntry('transfers.create'),
	'transfers.createReversal': schemaEntry('transfers.createReversal'),
	'transfers.get': schemaEntry('transfers.get'),
	'transfers.getReversal': schemaEntry('transfers.getReversal'),
	'transfers.list': schemaEntry('transfers.list'),
	'transfers.listReversals': schemaEntry('transfers.listReversals'),
	'transfers.update': schemaEntry('transfers.update'),
	'transfers.updateReversal': schemaEntry('transfers.updateReversal'),
	'treasury.creditReversals.create': schemaEntry(
		'treasury.creditReversals.create',
	),
	'treasury.creditReversals.get': schemaEntry('treasury.creditReversals.get'),
	'treasury.creditReversals.list': schemaEntry('treasury.creditReversals.list'),
	'treasury.debitReversals.create': schemaEntry(
		'treasury.debitReversals.create',
	),
	'treasury.debitReversals.get': schemaEntry('treasury.debitReversals.get'),
	'treasury.debitReversals.list': schemaEntry('treasury.debitReversals.list'),
	'treasury.financialAccounts.close': schemaEntry(
		'treasury.financialAccounts.close',
	),
	'treasury.financialAccounts.create': schemaEntry(
		'treasury.financialAccounts.create',
	),
	'treasury.financialAccounts.get': schemaEntry(
		'treasury.financialAccounts.get',
	),
	'treasury.financialAccounts.getFeatures': schemaEntry(
		'treasury.financialAccounts.getFeatures',
	),
	'treasury.financialAccounts.list': schemaEntry(
		'treasury.financialAccounts.list',
	),
	'treasury.financialAccounts.update': schemaEntry(
		'treasury.financialAccounts.update',
	),
	'treasury.financialAccounts.updateFeatures': schemaEntry(
		'treasury.financialAccounts.updateFeatures',
	),
	'treasury.inboundTransfers.cancel': schemaEntry(
		'treasury.inboundTransfers.cancel',
	),
	'treasury.inboundTransfers.create': schemaEntry(
		'treasury.inboundTransfers.create',
	),
	'treasury.inboundTransfers.get': schemaEntry('treasury.inboundTransfers.get'),
	'treasury.inboundTransfers.list': schemaEntry(
		'treasury.inboundTransfers.list',
	),
	'treasury.outboundPayments.cancel': schemaEntry(
		'treasury.outboundPayments.cancel',
	),
	'treasury.outboundPayments.create': schemaEntry(
		'treasury.outboundPayments.create',
	),
	'treasury.outboundPayments.get': schemaEntry('treasury.outboundPayments.get'),
	'treasury.outboundPayments.list': schemaEntry(
		'treasury.outboundPayments.list',
	),
	'treasury.outboundTransfers.cancel': schemaEntry(
		'treasury.outboundTransfers.cancel',
	),
	'treasury.outboundTransfers.create': schemaEntry(
		'treasury.outboundTransfers.create',
	),
	'treasury.outboundTransfers.get': schemaEntry(
		'treasury.outboundTransfers.get',
	),
	'treasury.outboundTransfers.list': schemaEntry(
		'treasury.outboundTransfers.list',
	),
	'treasury.receivedCredits.get': schemaEntry('treasury.receivedCredits.get'),
	'treasury.receivedCredits.list': schemaEntry('treasury.receivedCredits.list'),
	'treasury.receivedDebits.get': schemaEntry('treasury.receivedDebits.get'),
	'treasury.receivedDebits.list': schemaEntry('treasury.receivedDebits.list'),
	'treasury.transactionEntries.get': schemaEntry(
		'treasury.transactionEntries.get',
	),
	'treasury.transactionEntries.list': schemaEntry(
		'treasury.transactionEntries.list',
	),
	'treasury.transactions.get': schemaEntry('treasury.transactions.get'),
	'treasury.transactions.list': schemaEntry('treasury.transactions.list'),
	'webhookEndpoints.create': schemaEntry('webhookEndpoints.create'),
	'webhookEndpoints.delete': schemaEntry('webhookEndpoints.delete'),
	'webhookEndpoints.get': schemaEntry('webhookEndpoints.get'),
	'webhookEndpoints.list': schemaEntry('webhookEndpoints.list'),
	'webhookEndpoints.update': schemaEntry('webhookEndpoints.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof stripeGeneratedEndpointsNested
>;
export const stripeGeneratedEndpointMeta = {
	'account.get': {
		description: 'Retrieve account. Retrieves the details of an account.',
		riskLevel: 'read',
	},
	'accountLinks.create': {
		description:
			'Create an account link. Creates an AccountLink object that includes a single-use Stripe URL that the platform can redirect their user to in order to take them through the Connect Onboarding flow.',
		riskLevel: 'write',
	},
	'accountSessions.create': {
		description:
			'Create an Account Session. Creates an AccountSession object that includes a single-use token that the platform can use on their front-end to grant client-side API access.',
		riskLevel: 'write',
	},
	'accounts.create': {
		description:
			'Create an account. With Connect, you can create Stripe accounts for your users. To do this, you’ll first need to register your platform.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'accounts.createExternalAccount': {
		description:
			'Create an external account. Create an external account for a given account.',
		riskLevel: 'write',
	},
	'accounts.createLoginLink': {
		description:
			'Create a login link. Creates a login link for a connected account to access the Express Dashboard.',
		riskLevel: 'write',
	},
	'accounts.createPerson': {
		description: 'Create a person. Creates a new person.',
		riskLevel: 'write',
	},
	'accounts.delete': {
		description:
			'Delete an account. With Connect, you can delete accounts you manage.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'accounts.deleteExternalAccount': {
		description:
			'Delete an external account. Delete a specified external account for a given account.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'accounts.deletePerson': {
		description:
			'Delete a person. Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the representative. If your integration is using the executive parameter, you cannot delete the only verified executive on file.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'accounts.get': {
		description: 'Retrieve account. Retrieves the details of an account.',
		riskLevel: 'read',
	},
	'accounts.getCapability': {
		description:
			'Retrieve an Account Capability. Retrieves information about the specified Account Capability.',
		riskLevel: 'read',
	},
	'accounts.getExternalAccount': {
		description:
			'Retrieve an external account. Retrieve a specified external account for a given account.',
		riskLevel: 'read',
	},
	'accounts.getPerson': {
		description: 'Retrieve a person. Retrieves an existing person.',
		riskLevel: 'read',
	},
	'accounts.list': {
		description:
			'List all connected accounts. Returns a list of accounts connected to your platform via Connect. If you’re not a platform, the list is empty.',
		riskLevel: 'read',
	},
	'accounts.listCapabilities': {
		description:
			'List all account capabilities. Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first.',
		riskLevel: 'read',
	},
	'accounts.listExternalAccounts': {
		description:
			'List all external accounts. List external accounts for an account.',
		riskLevel: 'read',
	},
	'accounts.listPersons': {
		description:
			'List all persons. Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.',
		riskLevel: 'read',
	},
	'accounts.reject': {
		description:
			'Reject an account. With Connect, you can reject accounts that you have flagged as suspicious.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'accounts.unreject': {
		description:
			'Unreject an account. With Connect, you can unreject accounts that you have previously rejected.',
		riskLevel: 'write',
	},
	'accounts.update': {
		description:
			'Update an account. Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
		riskLevel: 'write',
	},
	'accounts.updateCapability': {
		description:
			'Update an Account Capability. Updates an existing Account Capability. Request or remove a capability by updating its requested parameter.',
		riskLevel: 'write',
	},
	'accounts.updateExternalAccount': {
		description:
			'Update a bank account. Updates the metadata, account holder name, account holder type of a bank account belonging to a connected account and optionally sets it as the default for its currency. Other bank account details are not editable by design.',
		riskLevel: 'write',
	},
	'accounts.updatePerson': {
		description: 'Update a person. Updates an existing person.',
		riskLevel: 'write',
	},
	'applePay.domains.create': {
		description: 'Create an apple pay domain.',
		riskLevel: 'write',
	},
	'applePay.domains.delete': {
		description: 'Delete an apple pay domain.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'applePay.domains.get': {
		description: 'Retrieve an apple pay domain.',
		riskLevel: 'read',
	},
	'applePay.domains.list': {
		description: 'List apple pay domains.',
		riskLevel: 'read',
	},
	'applicationFees.createRefund': {
		description:
			'Create an application fee refund. Refunds an application fee that has previously been collected but not yet refunded. Funds will be refunded to the Stripe account from which the fee was originally collected.',
		riskLevel: 'write',
	},
	'applicationFees.get': {
		description:
			'Retrieve an application fee. Retrieves the details of an application fee that your account has collected. The same information is returned when refunding the application fee.',
		riskLevel: 'read',
	},
	'applicationFees.getRefund': {
		description:
			'Retrieve an application fee refund. By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee.',
		riskLevel: 'read',
	},
	'applicationFees.list': {
		description:
			'List all application fees. Returns a list of application fees you’ve previously collected. The application fees are returned in sorted order, with the most recent fees appearing first.',
		riskLevel: 'read',
	},
	'applicationFees.listRefunds': {
		description:
			'List all application fee refunds. You can see a list of the refunds belonging to a specific application fee. Note that the 10 most recent refunds are always available by default on the application fee object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds.',
		riskLevel: 'read',
	},
	'applicationFees.updateRefund': {
		description:
			'Update an application fee refund. Updates the specified application fee refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'apps.installs.create': {
		description:
			'Create an app install. Creates an app install. An account installs its own private app with its own key; public and testing installs are made from the Dashboard. An app developer acting on a connected account through Stripe-Account installs or reinstalls its app there, and an embedding platform can do the same once the app’s developer approves its request to embed the app and the platform has accepted the Embedding Platform Terms and Conditions in the Dashboard. For a...',
		riskLevel: 'write',
	},
	'apps.installs.get': {
		description:
			'Retrieve an app install. Retrieves an app install. The installing account, the app’s developer (with the keys of the account that owns the app or of the app’s managed sandbox), and the embedding platform that created the install can retrieve it.',
		riskLevel: 'read',
	},
	'apps.installs.list': {
		description:
			'List all app installs. Returns a list of app installs. An app developer filtering by its own app with its own key sees that app’s installs across the accounts that installed it. An app developer acting on a connected account through Stripe-Account and filtering by its app sees that account’s installs of the app, and an embedding platform acting on a connected account sees only the installs it created there. Other callers see the installs on their own account. A live key...',
		riskLevel: 'read',
	},
	'apps.installs.uninstall': {
		description:
			'Uninstall an app install. Uninstalls an app from the account that installed it.',
		riskLevel: 'write',
	},
	'apps.installs.update': {
		description:
			'Update an app install. Reauthorizes an app install. The installer grants the permissions, content security policy entries, and endpoints that the version being installed requests. An account reauthorizes its own installs on any channel with its own key, which grants all of that access, so only give app_install_write to keys that may approve an app’s access. App developers and embedding platforms reauthorize installs on connected accounts through Stripe-Account. An app...',
		riskLevel: 'write',
	},
	'apps.secrets.create': {
		description:
			'Set a Secret. Create or replace a secret in the secret store.',
		riskLevel: 'write',
	},
	'apps.secrets.deleteWhere': {
		description:
			'Delete a Secret. Deletes a secret from the secret store by name and scope.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'apps.secrets.find': {
		description:
			'Find a Secret. Finds a secret in the secret store by name and scope.',
		riskLevel: 'read',
	},
	'apps.secrets.list': {
		description: 'List secrets. List all secrets stored on the given scope.',
		riskLevel: 'read',
	},
	'balanceSettings.get': {
		description:
			'Retrieve balance settings. Retrieves balance settings for a given connected account. Related guide: Making API calls for connected accounts',
		riskLevel: 'read',
	},
	'balanceSettings.update': {
		description:
			'Update balance settings. Updates balance settings for a given connected account. Related guide: Making API calls for connected accounts',
		riskLevel: 'write',
	},
	'balanceTransactions.get': {
		description:
			'Retrieve a balance transaction. Retrieves the balance transaction with the given ID.',
		riskLevel: 'read',
	},
	'balanceTransactions.list': {
		description:
			'List all balance transactions. Returns a list of transactions that have contributed to the Stripe account balance (for example, charges, transfers, and so on). The transactions return in sorted order, with the most recent transactions appearing first.',
		riskLevel: 'read',
	},
	'billing.alerts.activate': {
		description:
			'Activate a billing alert. Reactivates this alert, allowing it to trigger again.',
		riskLevel: 'write',
	},
	'billing.alerts.archive': {
		description:
			'Archive a billing alert. Archives this alert, removing it from the list view and APIs. This is non-reversible.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.alerts.create': {
		description: 'Create a billing alert. Creates a billing alert',
		riskLevel: 'write',
	},
	'billing.alerts.deactivate': {
		description:
			'Deactivate a billing alert. Deactivates this alert, preventing it from triggering.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.alerts.get': {
		description:
			'Retrieve a billing alert. Retrieves a billing alert given an ID',
		riskLevel: 'read',
	},
	'billing.alerts.list': {
		description:
			'List billing alerts. Lists billing active and inactive alerts',
		riskLevel: 'read',
	},
	'billing.creditBalanceSummary.get': {
		description:
			'Retrieve the credit balance summary for a customer. Retrieves the credit balance summary for a customer.',
		riskLevel: 'read',
	},
	'billing.creditBalanceTransactions.get': {
		description:
			'Retrieve a credit balance transaction. Retrieves a credit balance transaction.',
		riskLevel: 'read',
	},
	'billing.creditBalanceTransactions.list': {
		description:
			'List credit balance transactions. Retrieve a list of credit balance transactions.',
		riskLevel: 'read',
	},
	'billing.creditGrants.create': {
		description: 'Create a credit grant. Creates a credit grant.',
		riskLevel: 'write',
	},
	'billing.creditGrants.expire': {
		description: 'Expire a credit grant. Expires a credit grant.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.creditGrants.get': {
		description: 'Retrieve a credit grant. Retrieves a credit grant.',
		riskLevel: 'read',
	},
	'billing.creditGrants.list': {
		description: 'List credit grants. Retrieve a list of credit grants.',
		riskLevel: 'read',
	},
	'billing.creditGrants.update': {
		description: 'Update a credit grant. Updates a credit grant.',
		riskLevel: 'write',
	},
	'billing.creditGrants.voidGrant': {
		description: 'Void a credit grant. Voids a credit grant.',
		riskLevel: 'write',
	},
	'billing.feedbackOptions.create': {
		description: 'Create a feedback option. Creates a new feedback option.',
		riskLevel: 'write',
	},
	'billing.feedbackOptions.deactivate': {
		description:
			'Deactivate a feedback option. Deactivates a feedback option. Deactivated feedback options cannot be used in portal configurations.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.feedbackOptions.get': {
		description:
			'Retrieve a feedback option. Retrieves a feedback option object given an ID.',
		riskLevel: 'read',
	},
	'billing.feedbackOptions.list': {
		description:
			'List all feedback options. Returns a list of your feedback options.',
		riskLevel: 'read',
	},
	'billing.feedbackOptions.update': {
		description:
			'Update a feedback option. Updates the description of an existing feedback option.',
		riskLevel: 'write',
	},
	'billing.meterEventAdjustments.create': {
		description:
			'Create a billing meter event adjustment. Creates a billing meter event adjustment.',
		riskLevel: 'write',
	},
	'billing.meterEvents.create': {
		description: 'Create a billing meter event. Creates a billing meter event.',
		riskLevel: 'write',
	},
	'billing.meters.create': {
		description: 'Create a billing meter. Creates a billing meter.',
		riskLevel: 'write',
	},
	'billing.meters.deactivate': {
		description:
			'Deactivate a billing meter. When a meter is deactivated, no more meter events will be accepted for this meter. You can’t attach a deactivated meter to a price.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'billing.meters.get': {
		description:
			'Retrieve a billing meter. Retrieves a billing meter given an ID.',
		riskLevel: 'read',
	},
	'billing.meters.list': {
		description: 'List billing meters. Retrieve a list of billing meters.',
		riskLevel: 'read',
	},
	'billing.meters.listEventSummaries': {
		description:
			'List billing meter event summaries. Retrieve a list of billing meter event summaries.',
		riskLevel: 'read',
	},
	'billing.meters.reactivate': {
		description:
			'Reactivate a billing meter. When a meter is reactivated, events for this meter can be accepted and you can attach the meter to a price.',
		riskLevel: 'write',
	},
	'billing.meters.update': {
		description: 'Update a billing meter. Updates a billing meter.',
		riskLevel: 'write',
	},
	'billingPortal.configurations.create': {
		description:
			'Create a portal configuration. Creates a configuration that describes the functionality and behavior of a PortalSession',
		riskLevel: 'write',
	},
	'billingPortal.configurations.get': {
		description:
			'Retrieve a portal configuration. Retrieves a configuration that describes the functionality of the customer portal.',
		riskLevel: 'read',
	},
	'billingPortal.configurations.list': {
		description:
			'List portal configurations. Returns a list of configurations that describe the functionality of the customer portal.',
		riskLevel: 'read',
	},
	'billingPortal.configurations.update': {
		description:
			'Update a portal configuration. Updates a configuration that describes the functionality of the customer portal.',
		riskLevel: 'write',
	},
	'billingPortal.sessions.create': {
		description:
			'Create a portal session. Creates a session of the customer portal.',
		riskLevel: 'write',
	},
	'charges.capture': {
		description:
			'Capture a charge. This method is deprecated and will be removed soon. If your integration uses it, you need to update it to use a different payment flow, such as the Payment Intents API.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'charges.getRefund': {
		description: 'Retrieves the details of an existing refund.',
		riskLevel: 'read',
	},
	'charges.listRefunds': {
		description:
			'List all refunds. You can see a list of the refunds belonging to a specific charge. Note that the 10 most recent refunds are always available by default on the charge object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds.',
		riskLevel: 'read',
	},
	'charges.search': {
		description:
			'Search charges. Search for charges you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'checkout.sessions.create': {
		description:
			'Create a Checkout Session. Creates a Checkout Session object.',
		riskLevel: 'write',
	},
	'checkout.sessions.expire': {
		description:
			'Expire a Checkout Session. A Checkout Session can be expired when it is in one of these statuses: open',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'checkout.sessions.get': {
		description:
			'Retrieve a Checkout Session. Retrieves a Checkout Session object.',
		riskLevel: 'read',
	},
	'checkout.sessions.list': {
		description:
			'List all Checkout Sessions. Returns a list of Checkout Sessions.',
		riskLevel: 'read',
	},
	'checkout.sessions.listLineItems': {
		description:
			"Retrieve a Checkout Session's line items. When retrieving a Checkout Session, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'checkout.sessions.update': {
		description:
			'Update a Checkout Session. Updates a Checkout Session object.',
		riskLevel: 'write',
	},
	'climate.orders.cancel': {
		description:
			'Cancel an order. Cancels a Climate order. You can cancel an order within 24 hours of creation. Stripe refunds the reservation amount_subtotal, but not the amount_fees for user-triggered cancellations. Frontier might cancel reservations if suppliers fail to deliver. If Frontier cancels the reservation, Stripe provides 90 days advance notice and refunds the amount_total.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'climate.orders.create': {
		description:
			'Create an order. Creates a Climate order object for a given Climate product. The order will be processed immediately after creation and payment will be deducted your Stripe balance.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'climate.orders.get': {
		description:
			'Retrieve an order. Retrieves the details of a Climate order object with the given ID.',
		riskLevel: 'read',
	},
	'climate.orders.list': {
		description:
			'List orders. Lists all Climate order objects. The orders are returned sorted by creation date, with the most recently created orders appearing first.',
		riskLevel: 'read',
	},
	'climate.orders.update': {
		description:
			'Update an order. Updates the specified order by setting the values of the parameters passed.',
		riskLevel: 'write',
	},
	'climate.products.get': {
		description:
			'Retrieve a product. Retrieves the details of a Climate product with the given ID.',
		riskLevel: 'read',
	},
	'climate.products.list': {
		description: 'List products. Lists all available Climate product objects.',
		riskLevel: 'read',
	},
	'climate.suppliers.get': {
		description: 'Retrieve a supplier. Retrieves a Climate supplier object.',
		riskLevel: 'read',
	},
	'climate.suppliers.list': {
		description:
			'List suppliers. Lists all available Climate supplier objects.',
		riskLevel: 'read',
	},
	'confirmationTokens.get': {
		description:
			'Retrieve a ConfirmationToken. Retrieves an existing ConfirmationToken object',
		riskLevel: 'read',
	},
	'countrySpecs.get': {
		description:
			'Retrieve a Country Spec. Returns a Country Spec for a given Country code.',
		riskLevel: 'read',
	},
	'countrySpecs.list': {
		description:
			'List Country Specs. Lists all Country Spec objects available in the API.',
		riskLevel: 'read',
	},
	'coupons.delete': {
		description:
			'Delete a coupon. You can delete coupons via the coupon management page of the Stripe dashboard. However, deleting a coupon does not affect any customers who have already applied the coupon; it means that new customers can’t redeem the coupon. You can also delete coupons via the API.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'coupons.get': {
		description: 'Retrieve a coupon. Retrieves the coupon with the given ID.',
		riskLevel: 'read',
	},
	'coupons.update': {
		description:
			'Update a coupon. Updates the metadata of a coupon. Other coupon details (currency, duration, amount_off) are, by design, not editable.',
		riskLevel: 'write',
	},
	'creditNotes.create': {
		description:
			'Create a credit note. Issue a credit note to adjust the amount of a finalized invoice. A credit note will first reduce the invoice’s amount_remaining (and amount_due), but not below zero. This amount is indicated by the credit note’s pre_payment_amount. The excess amount is indicated by post_payment_amount, and it can result in any combination of the following:',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'creditNotes.get': {
		description:
			'Retrieve a credit note. Retrieves the credit note object with the given identifier.',
		riskLevel: 'read',
	},
	'creditNotes.list': {
		description: 'List all credit notes. Returns a list of credit notes.',
		riskLevel: 'read',
	},
	'creditNotes.listLines': {
		description:
			"Retrieve a credit note's line items. When retrieving a credit note, you’ll get a lines property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'creditNotes.preview': {
		description:
			'Preview a credit note. Get a preview of a credit note without creating it.',
		riskLevel: 'read',
	},
	'creditNotes.previewLines': {
		description:
			"Retrieve a credit note preview's line items. When retrieving a credit note preview, you’ll get a lines property containing the first handful of those items. This URL you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'creditNotes.update': {
		description: 'Update a credit note. Updates an existing credit note.',
		riskLevel: 'write',
	},
	'creditNotes.voidCreditNote': {
		description:
			'Void a credit note. Marks a credit note as void. Learn more about voiding credit notes.',
		riskLevel: 'write',
	},
	'customerSessions.create': {
		description:
			'Create a Customer Session. Creates a Customer Session object that includes a single-use client secret that you can use on your front-end to grant client-side API access for certain customer resources.',
		riskLevel: 'write',
	},
	'customers.createBalanceTransaction': {
		description:
			'Create a customer balance transaction. Creates an immutable transaction that updates the customer’s credit balance.',
		riskLevel: 'write',
	},
	'customers.createFundingInstructions': {
		description:
			'Create or retrieve funding instructions for a customer cash balance. Retrieve funding instructions for a customer cash balance. If funding instructions do not yet exist for the customer, new funding instructions will be created. If funding instructions have already been created for a given customer, the same funding instructions will be retrieved. In other words, we will return the same funding instructions each time.',
		riskLevel: 'write',
	},
	'customers.createSource': {
		description:
			'Create a card. When you create a new credit card, you must specify a customer or recipient on which to create it.',
		riskLevel: 'write',
	},
	'customers.createTaxId': {
		description:
			'Create a Customer tax ID. Creates a new tax_id object for a customer.',
		riskLevel: 'write',
	},
	'customers.deleteDiscount': {
		description:
			'Delete a customer discount. Removes the currently applied discount on a customer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'customers.deleteSource': {
		description:
			'Delete a customer source. Delete a specified source for a given customer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'customers.deleteTaxId': {
		description: 'Delete a Customer tax ID. Deletes an existing tax_id object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'customers.getBalanceTransaction': {
		description:
			'Retrieve a customer balance transaction. Retrieves a specific customer balance transaction that updated the customer’s balances.',
		riskLevel: 'read',
	},
	'customers.getCashBalance': {
		description:
			'Retrieve a cash balance. Retrieves a customer’s cash balance.',
		riskLevel: 'read',
	},
	'customers.getCashBalanceTransaction': {
		description:
			'Retrieve a cash balance transaction. Retrieves a specific cash balance transaction, which updated the customer’s cash balance.',
		riskLevel: 'read',
	},
	'customers.getPaymentMethod': {
		description:
			"Retrieve a Customer's PaymentMethod. Retrieves a PaymentMethod object for a given Customer.",
		riskLevel: 'read',
	},
	'customers.getSource': {
		description: 'Retrieve a specified source for a given customer.',
		riskLevel: 'read',
	},
	'customers.getTaxId': {
		description:
			'Retrieve a Customer tax ID. Retrieves the tax_id object with the given identifier.',
		riskLevel: 'read',
	},
	'customers.listBalanceTransactions': {
		description:
			'List customer balance transactions. Returns a list of transactions that updated the customer’s balances.',
		riskLevel: 'read',
	},
	'customers.listCashBalanceTransactions': {
		description:
			'List cash balance transactions. Returns a list of transactions that modified the customer’s cash balance.',
		riskLevel: 'read',
	},
	'customers.listPaymentMethods': {
		description:
			"List a Customer's PaymentMethods. Returns a list of PaymentMethods for a given Customer",
		riskLevel: 'read',
	},
	'customers.listSources': {
		description: 'List sources for a specified customer.',
		riskLevel: 'read',
	},
	'customers.listTaxIds': {
		description:
			'List all Customer tax IDs. Returns a list of tax IDs for a customer.',
		riskLevel: 'read',
	},
	'customers.search': {
		description:
			'Search customers. Search for customers you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'customers.update': {
		description:
			'Update a customer. Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged. For example, if you pass the source parameter, that becomes the customer’s active source (such as a card) to be used for all charges in the future. When you update a customer to a new valid card source by passing the source parameter: for each of the customer’s current subscriptions, if the subscription bills automatically and...',
		riskLevel: 'write',
	},
	'customers.updateBalanceTransaction': {
		description:
			'Update a customer credit balance transaction. Most credit balance transaction fields are immutable, but you may update its description and metadata.',
		riskLevel: 'write',
	},
	'customers.updateCashBalance': {
		description:
			"Update a cash balance's settings. Changes the settings on a customer’s cash balance.",
		riskLevel: 'write',
	},
	'customers.updateSource': {
		description:
			'Update a card. Update a specified source for a given customer.',
		riskLevel: 'write',
	},
	'customers.verify': {
		description:
			'Verify a bank account. Verify a specified bank account for a given customer.',
		riskLevel: 'write',
	},
	'disputes.close': {
		description:
			'Close a dispute. Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute (accepting it), acknowledging it as lost.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'disputes.get': {
		description: 'Retrieve a dispute. Retrieves the dispute with the given ID.',
		riskLevel: 'read',
	},
	'disputes.list': {
		description: 'List all disputes. Returns a list of your disputes.',
		riskLevel: 'read',
	},
	'disputes.update': {
		description:
			'Update a dispute. When you get a dispute, contacting your customer is always the best first step. If that doesn’t work, you can submit evidence to help us resolve the dispute in your favor. You can do this in your dashboard, but if you prefer, you can use the API to submit evidence programmatically.',
		riskLevel: 'write',
	},
	'entitlements.activeEntitlements.get': {
		description: 'Retrieve an active entitlement.',
		riskLevel: 'read',
	},
	'entitlements.activeEntitlements.list': {
		description:
			'List all active entitlements. Retrieve a list of active entitlements for a customer',
		riskLevel: 'read',
	},
	'entitlements.features.create': {
		description: 'Create a feature. Creates a feature',
		riskLevel: 'write',
	},
	'entitlements.features.get': {
		description: 'Retrieve a feature. Retrieves a feature',
		riskLevel: 'read',
	},
	'entitlements.features.list': {
		description: 'List all features. Retrieve a list of features',
		riskLevel: 'read',
	},
	'entitlements.features.update': {
		description:
			'Updates a feature. Update a feature’s metadata or permanently deactivate it.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'ephemeralKeys.create': {
		description:
			'Create an ephemeral key. Creates a short-lived API key for a given resource.',
		riskLevel: 'write',
	},
	'ephemeralKeys.delete': {
		description:
			'Immediately invalidate an ephemeral key. Invalidates a short-lived API key for a given resource.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.get': {
		description:
			'Retrieve an event. Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.',
		riskLevel: 'read',
	},
	'events.list': {
		description:
			'List all events. List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in event object api_version attribute (not according to your current Stripe API version or Stripe-Version header). The list includes only events for the account that makes the request. A platform’s list doesn’t include events from its connected accounts. To list a connected account’s events, make the request as the connected...',
		riskLevel: 'read',
	},
	'exchangeRates.get': {
		description:
			'Retrieve an exchange rate. [Deprecated] The ExchangeRate APIs are deprecated. Please use the FX Quotes API instead.',
		riskLevel: 'read',
	},
	'exchangeRates.list': {
		description:
			'List all exchange rates. [Deprecated] The ExchangeRate APIs are deprecated. Please use the FX Quotes API instead.',
		riskLevel: 'read',
	},
	'fileLinks.create': {
		description: 'Create a file link. Creates a new file link object.',
		riskLevel: 'write',
	},
	'fileLinks.get': {
		description:
			'Retrieve a file link. Retrieves the file link with the given ID.',
		riskLevel: 'read',
	},
	'fileLinks.list': {
		description: 'List all file links. Returns a list of file links.',
		riskLevel: 'read',
	},
	'fileLinks.update': {
		description:
			'Update a file link. Updates an existing file link object. Expired links can no longer be updated.',
		riskLevel: 'write',
	},
	'files.create': {
		description:
			'Create a file. To upload a file to Stripe, you need to send a request of type multipart/form-data. Include the file you want to upload in the request, and the parameters for creating a file.',
		riskLevel: 'write',
	},
	'files.get': {
		description:
			'Retrieve a file. Retrieves the details of an existing file object. After you supply a unique file ID, Stripe returns the corresponding file object. Learn how to access file contents.',
		riskLevel: 'read',
	},
	'files.list': {
		description:
			'List all files. Returns a list of the files that your account has access to. Stripe sorts and returns the files by their creation dates, placing the most recently created files at the top.',
		riskLevel: 'read',
	},
	'financialConnections.accounts.disconnect': {
		description:
			'Disconnect an Account. Disables your access to a Financial Connections Account. You will no longer be able to access data associated with the account (e.g. balances, transactions).',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'financialConnections.accounts.get': {
		description:
			'Retrieve an Account. Retrieves the details of a Financial Connections Account.',
		riskLevel: 'read',
	},
	'financialConnections.accounts.list': {
		description:
			'List Accounts. Returns a list of Financial Connections Account objects.',
		riskLevel: 'read',
	},
	'financialConnections.accounts.listOwners': {
		description: 'List Account Owners. Lists all owners for a given Account',
		riskLevel: 'read',
	},
	'financialConnections.accounts.refresh': {
		description:
			'Refresh Account data. Refreshes the data associated with a Financial Connections Account.',
		riskLevel: 'write',
	},
	'financialConnections.accounts.subscribe': {
		description:
			'Subscribe to data refreshes for an Account. Subscribes to periodic refreshes of data associated with a Financial Connections Account. When the account status is active, data is typically refreshed once a day.',
		riskLevel: 'write',
	},
	'financialConnections.accounts.unsubscribe': {
		description:
			'Unsubscribe from data refreshes for an Account. Unsubscribes from periodic refreshes of data associated with a Financial Connections Account.',
		riskLevel: 'write',
	},
	'financialConnections.sessions.create': {
		description:
			'Create a Session. To launch the Financial Connections authorization flow, create a Session. The session’s client_secret can be used to launch the flow using Stripe.js.',
		riskLevel: 'write',
	},
	'financialConnections.sessions.get': {
		description:
			'Retrieve a Session. Retrieves the details of a Financial Connections Session',
		riskLevel: 'read',
	},
	'financialConnections.transactions.get': {
		description:
			'Retrieve a Transaction. Retrieves the details of a Financial Connections Transaction',
		riskLevel: 'read',
	},
	'financialConnections.transactions.list': {
		description:
			'List Transactions. Returns a list of Financial Connections Transaction objects.',
		riskLevel: 'read',
	},
	'forwarding.requests.create': {
		description:
			'Create a ForwardingRequest. Creates a ForwardingRequest object.',
		riskLevel: 'write',
	},
	'forwarding.requests.get': {
		description:
			'Retrieve a ForwardingRequest. Retrieves a ForwardingRequest object.',
		riskLevel: 'read',
	},
	'forwarding.requests.list': {
		description:
			'List all ForwardingRequests. Lists all ForwardingRequest objects.',
		riskLevel: 'read',
	},
	'identity.verificationReports.get': {
		description:
			'Retrieve a VerificationReport. Retrieves an existing VerificationReport',
		riskLevel: 'read',
	},
	'identity.verificationReports.list': {
		description: 'List VerificationReports. List all verification reports.',
		riskLevel: 'read',
	},
	'identity.verificationSessions.cancel': {
		description:
			'Cancel a VerificationSession. A VerificationSession object can be canceled when it is in requires_input status.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'identity.verificationSessions.create': {
		description:
			'Create a VerificationSession. Creates a VerificationSession object.',
		riskLevel: 'write',
	},
	'identity.verificationSessions.get': {
		description:
			'Retrieve a VerificationSession. Retrieves the details of a VerificationSession that was previously created.',
		riskLevel: 'read',
	},
	'identity.verificationSessions.list': {
		description:
			'List VerificationSessions. Returns a list of VerificationSessions',
		riskLevel: 'read',
	},
	'identity.verificationSessions.redact': {
		description:
			'Redact a VerificationSession. Redact a VerificationSession to remove all collected information from Stripe. This will redact the VerificationSession and all objects related to it, including VerificationReports, Events, request logs, etc.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'identity.verificationSessions.update': {
		description:
			'Update a VerificationSession. Updates a VerificationSession object.',
		riskLevel: 'write',
	},
	'invoicePayments.get': {
		description:
			'Retrieve an InvoicePayment. Retrieves the invoice payment with the given ID.',
		riskLevel: 'read',
	},
	'invoicePayments.list': {
		description:
			'List all payments for an invoice. When retrieving an invoice, there is an includable payments property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of payments.',
		riskLevel: 'read',
	},
	'invoiceRenderingTemplates.archive': {
		description:
			'Archive an invoice rendering template. Updates the status of an invoice rendering template to ‘archived’ so no new Stripe objects (customers, invoices, etc.) can reference it. The template can also no longer be updated. However, if the template is already set on a Stripe object, it will continue to be applied on invoices generated by it.',
		riskLevel: 'write',
	},
	'invoiceRenderingTemplates.get': {
		description:
			'Retrieve an invoice rendering template. Retrieves an invoice rendering template with the given ID. It by default returns the latest version of the template. Optionally, specify a version to see previous versions.',
		riskLevel: 'read',
	},
	'invoiceRenderingTemplates.list': {
		description:
			'List all invoice rendering templates. List all templates, ordered by creation date, with the most recently created template appearing first.',
		riskLevel: 'read',
	},
	'invoiceRenderingTemplates.unarchive': {
		description:
			'Unarchive an invoice rendering template. Unarchive an invoice rendering template so it can be used on new Stripe objects again.',
		riskLevel: 'write',
	},
	'invoiceitems.create': {
		description:
			'Create an invoice item. Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.',
		riskLevel: 'write',
	},
	'invoiceitems.delete': {
		description:
			'Delete an invoice item. Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they’re not attached to invoices, or if it’s attached to a draft invoice.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoiceitems.get': {
		description:
			'Retrieve an invoice item. Retrieves the invoice item with the given ID.',
		riskLevel: 'read',
	},
	'invoiceitems.list': {
		description:
			'List all invoice items. Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.',
		riskLevel: 'read',
	},
	'invoiceitems.update': {
		description:
			'Update an invoice item. Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it’s attached to is closed.',
		riskLevel: 'write',
	},
	'invoices.addLines': {
		description:
			'Bulk add invoice line items. Adds multiple line items to an invoice. This is only possible when an invoice is still a draft.',
		riskLevel: 'write',
	},
	'invoices.attachPayment': {
		description:
			'Attach a payment to an Invoice. Attaches a PaymentIntent or an Out of Band Payment to the invoice, adding it to the list of payments.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.create': {
		description:
			'Create an invoice. This endpoint creates a draft invoice for a given customer. The invoice remains a draft until you finalize the invoice, which allows you to pay or send the invoice to your customers.',
		riskLevel: 'write',
	},
	'invoices.createPreview': {
		description:
			'Create a preview invoice. At any time, you can preview the upcoming invoice for a subscription or subscription schedule. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.',
		riskLevel: 'write',
	},
	'invoices.delete': {
		description:
			'Delete a draft invoice. Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized or if an invoice is for a subscription, it must be voided.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.finalizeInvoice': {
		description:
			'Finalize an invoice. Stripe automatically finalizes drafts before sending and attempting payment on invoices. However, if you’d like to finalize a draft invoice manually, you can do so using this method.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.get': {
		description:
			'Retrieve an invoice. Retrieves the invoice with the given ID.',
		riskLevel: 'read',
	},
	'invoices.list': {
		description:
			'List all invoices. You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.',
		riskLevel: 'read',
	},
	'invoices.listLines': {
		description:
			"Retrieve an invoice's line items. When retrieving an invoice, you’ll get a lines property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'invoices.markUncollectible': {
		description:
			'Mark an invoice as uncollectible. Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.pay': {
		description:
			'Pay an invoice. Stripe automatically creates and then attempts to collect payment on invoices for customers on subscriptions according to your subscriptions settings. However, if you’d like to attempt payment on an invoice out of the normal collection schedule or for some other reason, you can do so.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.removeLines': {
		description:
			'Bulk remove invoice line items. Removes multiple line items from an invoice. This is only possible when an invoice is still a draft.',
		riskLevel: 'write',
	},
	'invoices.search': {
		description:
			'Search invoices. Search for invoices you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'invoices.sendInvoice': {
		description:
			'Send an invoice for manual payment. Stripe will automatically send invoices to customers according to your subscriptions settings. However, if you’d like to manually send an invoice to your customer out of the normal schedule, you can do so. When sending invoices that have already been paid, there will be no reference to the payment in the email.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'invoices.update': {
		description:
			'Update an invoice. Draft invoices are fully editable. Once an invoice is finalized, you can no longer change most of its details, including monetary values and collection_method. For most invoices, this also includes description.',
		riskLevel: 'write',
	},
	'invoices.updateLine': {
		description:
			"Update an invoice's line item. Updates an invoice’s line item. Some fields, such as tax_amounts, only live on the invoice line item, so they can only be updated through this endpoint. Other fields, such as amount, live on both the invoice item and the invoice line item, so updates on this endpoint will propagate to the invoice item as well. Updating an invoice’s line item is only possible before the invoice is finalized.",
		riskLevel: 'write',
	},
	'invoices.updateLines': {
		description:
			'Bulk update invoice line items. Updates multiple line items on an invoice. This is only possible when an invoice is still a draft.',
		riskLevel: 'write',
	},
	'invoices.voidInvoice': {
		description:
			'Void an invoice. Mark a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to deletion, however it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issuing.authorizations.get': {
		description:
			'Retrieve an authorization. Retrieves an Issuing Authorization object.',
		riskLevel: 'read',
	},
	'issuing.authorizations.list': {
		description:
			'List all authorizations. Returns a list of Issuing Authorization objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.authorizations.update': {
		description:
			'Update an authorization. Updates the specified Issuing Authorization object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'issuing.cardholders.create': {
		description:
			'Create a cardholder. Creates a new Issuing Cardholder object that can be issued cards.',
		riskLevel: 'write',
	},
	'issuing.cardholders.get': {
		description:
			'Retrieve a cardholder. Retrieves an Issuing Cardholder object.',
		riskLevel: 'read',
	},
	'issuing.cardholders.list': {
		description:
			'List all cardholders. Returns a list of Issuing Cardholder objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.cardholders.update': {
		description:
			'Update a cardholder. Updates the specified Issuing Cardholder object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'issuing.cards.create': {
		description: 'Create a card. Creates an Issuing Card object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issuing.cards.get': {
		description: 'Retrieve a card. Retrieves an Issuing Card object.',
		riskLevel: 'read',
	},
	'issuing.cards.list': {
		description:
			'List all cards. Returns a list of Issuing Card objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.cards.update': {
		description:
			'Update a card. Updates the specified Issuing Card object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'issuing.disputes.create': {
		description:
			'Create a dispute. Creates an Issuing Dispute object. Individual pieces of evidence within the evidence object are optional at this point. Stripe only validates that required evidence is present during submission. Refer to Dispute reasons and evidence for more details about evidence requirements.',
		riskLevel: 'write',
	},
	'issuing.disputes.get': {
		description: 'Retrieve a dispute. Retrieves an Issuing Dispute object.',
		riskLevel: 'read',
	},
	'issuing.disputes.list': {
		description:
			'List all disputes. Returns a list of Issuing Dispute objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.disputes.submit': {
		description:
			'Submit a dispute. Submits an Issuing Dispute to the card network. Stripe validates that all evidence fields required for the dispute’s reason are present. For more details, see Dispute reasons and evidence.',
		riskLevel: 'write',
	},
	'issuing.disputes.update': {
		description:
			'Update a dispute. Updates the specified Issuing Dispute object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Properties on the evidence object can be unset by passing in an empty string.',
		riskLevel: 'write',
	},
	'issuing.personalizationDesigns.create': {
		description:
			'Create a personalization design. Creates a personalization design object.',
		riskLevel: 'write',
	},
	'issuing.personalizationDesigns.get': {
		description:
			'Retrieve a personalization design. Retrieves a personalization design object.',
		riskLevel: 'read',
	},
	'issuing.personalizationDesigns.list': {
		description:
			'List all personalization designs. Returns a list of personalization design objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.personalizationDesigns.update': {
		description:
			'Update a personalization design. Updates a card personalization object.',
		riskLevel: 'write',
	},
	'issuing.physicalBundles.get': {
		description:
			'Retrieve a physical bundle. Retrieves a physical bundle object.',
		riskLevel: 'read',
	},
	'issuing.physicalBundles.list': {
		description:
			'List all physical bundles. Returns a list of physical bundle objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.tokens.get': {
		description:
			'Retrieve an issuing token. Retrieves an Issuing Token object.',
		riskLevel: 'read',
	},
	'issuing.tokens.list': {
		description:
			'List all issuing tokens for card. Lists all Issuing Token objects for a given card.',
		riskLevel: 'read',
	},
	'issuing.tokens.update': {
		description:
			'Update a token status. Attempts to update the specified Issuing Token object to the status specified.',
		riskLevel: 'write',
	},
	'issuing.transactions.get': {
		description:
			'Retrieve a transaction. Retrieves an Issuing Transaction object.',
		riskLevel: 'read',
	},
	'issuing.transactions.list': {
		description:
			'List all transactions. Returns a list of Issuing Transaction objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'issuing.transactions.update': {
		description:
			'Update a transaction. Updates the specified Issuing Transaction object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'mandates.get': {
		description: 'Retrieve a Mandate. Retrieves a Mandate object.',
		riskLevel: 'read',
	},
	'paymentAttemptRecords.get': {
		description:
			'Retrieve a Payment Attempt Record. Retrieves a Payment Attempt Record with the given ID',
		riskLevel: 'read',
	},
	'paymentAttemptRecords.list': {
		description:
			'List Payment Attempt Records. List all the Payment Attempt Records attached to the specified Payment Record.',
		riskLevel: 'read',
	},
	'paymentIntents.applyCustomerBalance': {
		description:
			'Reconcile a customer_balance PaymentIntent. Manually reconcile the remaining amount for a customer_balance PaymentIntent.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentIntents.cancel': {
		description:
			'Cancel a PaymentIntent. You can cancel a PaymentIntent object when it’s in one of these statuses: requires_payment_method, requires_capture, requires_confirmation, requires_action or, in rare cases, processing.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentIntents.capture': {
		description:
			'Capture a PaymentIntent. Capture the funds of an existing uncaptured PaymentIntent when its status is requires_capture.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentIntents.confirm': {
		description:
			'Confirm a PaymentIntent. Confirm that your customer intends to pay with current or provided payment method. Upon confirmation, the PaymentIntent will attempt to initiate a payment.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentIntents.incrementAuthorization': {
		description:
			'Increment an authorization. Perform an incremental authorization on an eligible PaymentIntent. To be eligible, the PaymentIntent’s status must be requires_capture and incremental_authorization_supported must be true.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentIntents.listAmountDetailsLineItems': {
		description:
			'List all PaymentIntent LineItems. Lists all LineItems of a given PaymentIntent.',
		riskLevel: 'read',
	},
	'paymentIntents.search': {
		description:
			'Search PaymentIntents. Search for PaymentIntents you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'paymentIntents.verifyMicrodeposits': {
		description:
			'Verify microdeposits on a PaymentIntent. Verifies microdeposits on a PaymentIntent object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentLinks.create': {
		description: 'Create a payment link. Creates a payment link.',
		riskLevel: 'write',
	},
	'paymentLinks.get': {
		description: 'Retrieve payment link. Retrieve a payment link.',
		riskLevel: 'read',
	},
	'paymentLinks.list': {
		description:
			'List all payment links. Returns a list of your payment links.',
		riskLevel: 'read',
	},
	'paymentLinks.listLineItems': {
		description:
			"Retrieve a payment link's line items. When retrieving a payment link, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'paymentLinks.update': {
		description: 'Update a payment link. Updates a payment link.',
		riskLevel: 'write',
	},
	'paymentMethodConfigurations.create': {
		description:
			'Create a payment method configuration. Creates a payment method configuration',
		riskLevel: 'write',
	},
	'paymentMethodConfigurations.get': {
		description: 'Retrieve payment method configuration.',
		riskLevel: 'read',
	},
	'paymentMethodConfigurations.list': {
		description: 'List payment method configurations.',
		riskLevel: 'read',
	},
	'paymentMethodConfigurations.update': {
		description: 'Update payment method configuration.',
		riskLevel: 'write',
	},
	'paymentMethodDomains.create': {
		description:
			'Create a payment method domain. Creates a payment method domain.',
		riskLevel: 'write',
	},
	'paymentMethodDomains.get': {
		description:
			'Retrieve a payment method domain. Retrieves the details of an existing payment method domain.',
		riskLevel: 'read',
	},
	'paymentMethodDomains.list': {
		description:
			'List payment method domains. Lists the details of existing payment method domains.',
		riskLevel: 'read',
	},
	'paymentMethodDomains.update': {
		description:
			'Update a payment method domain. Updates an existing payment method domain.',
		riskLevel: 'write',
	},
	'paymentMethodDomains.validate': {
		description:
			'Validate an existing payment method domain. Some payment methods might require additional steps to register a domain. If the requirements weren’t satisfied when the domain was created, the payment method will be inactive on the domain. The payment method doesn’t appear in Elements or Embedded Checkout for this domain until it is active.',
		riskLevel: 'write',
	},
	'paymentMethods.attach': {
		description:
			'Attach a PaymentMethod to a Customer. Attaches a PaymentMethod object to a Customer.',
		riskLevel: 'write',
	},
	'paymentMethods.create': {
		description:
			'Create a PaymentMethod. Creates a PaymentMethod object. Read the Stripe.js reference to learn how to create PaymentMethods via Stripe.js.',
		riskLevel: 'write',
	},
	'paymentMethods.detach': {
		description:
			'Detach a PaymentMethod from a Customer. Detaches a PaymentMethod object from a Customer. Detachment is permanent and irreversible — once detached, a PaymentMethod can no longer be used for payments or re-attached to a Customer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'paymentMethods.get': {
		description:
			'Retrieve a PaymentMethod. Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use Retrieve a Customer’s PaymentMethods',
		riskLevel: 'read',
	},
	'paymentMethods.list': {
		description: 'List PaymentMethods. Returns a list of all PaymentMethods.',
		riskLevel: 'read',
	},
	'paymentMethods.update': {
		description:
			'Update a PaymentMethod. Updates a PaymentMethod object. A PaymentMethod must be attached to a customer to be updated.',
		riskLevel: 'write',
	},
	'paymentRecords.get': {
		description:
			'Retrieve a Payment Record. Retrieves a Payment Record with the given ID',
		riskLevel: 'read',
	},
	'paymentRecords.list': {
		description:
			'List Payment Records. List all the Payment Records for a given merchant.',
		riskLevel: 'read',
	},
	'paymentRecords.reportPayment': {
		description:
			'Report a payment. Report a new Payment Record. You may report a Payment Record as it is initialized and later report updates through the other report_* methods, or report Payment Records in a terminal state directly, through this method.',
		riskLevel: 'write',
	},
	'paymentRecords.reportPaymentAttempt': {
		description:
			'Report a payment attempt. Report a new payment attempt on the specified Payment Record. A new payment attempt can only be specified if all other payment attempts are canceled or failed.',
		riskLevel: 'write',
	},
	'paymentRecords.reportPaymentAttemptCanceled': {
		description:
			'Report payment attempt canceled. Report that the most recent payment attempt on the specified Payment Record was canceled.',
		riskLevel: 'write',
	},
	'paymentRecords.reportPaymentAttemptFailed': {
		description:
			'Report payment attempt failed. Report that the most recent payment attempt on the specified Payment Record failed or errored.',
		riskLevel: 'write',
	},
	'paymentRecords.reportPaymentAttemptGuaranteed': {
		description:
			'Report payment attempt guaranteed. Report that the most recent payment attempt on the specified Payment Record was guaranteed.',
		riskLevel: 'write',
	},
	'paymentRecords.reportPaymentAttemptInformational': {
		description:
			'Report payment attempt informational. Report informational updates on the specified Payment Record.',
		riskLevel: 'write',
	},
	'paymentRecords.reportRefund': {
		description:
			'Report a refund. Report that the most recent payment attempt on the specified Payment Record was refunded.',
		riskLevel: 'write',
	},
	'payouts.cancel': {
		description:
			'Cancel a payout. You can cancel a previously created payout if its status is pending. Stripe refunds the funds to your available balance. You can’t cancel automatic Stripe payouts.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'payouts.create': {
		description:
			'Create a payout. To send funds to your own bank account, create a new payout object. Your Stripe balance must cover the payout amount. If it doesn’t, you receive an “Insufficient Funds” error.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'payouts.get': {
		description:
			'Retrieve a payout. Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list. Stripe returns the corresponding payout information.',
		riskLevel: 'read',
	},
	'payouts.list': {
		description:
			'List all payouts. Returns a list of existing payouts sent to third-party bank accounts or payouts that Stripe sent to you. The payouts return in sorted order, with the most recently created payouts appearing first.',
		riskLevel: 'read',
	},
	'payouts.reverse': {
		description:
			'Reverse a payout. Reverses a payout by debiting the destination bank account. At this time, you can only reverse payouts for connected accounts to US and Canadian bank accounts. If the payout is manual and in the pending status, use /v1/payouts/:id/cancel instead.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'payouts.update': {
		description:
			'Update a payout. Updates the specified payout by setting the values of the parameters you pass. We don’t change parameters that you don’t provide. This request only accepts the metadata as arguments.',
		riskLevel: 'write',
	},
	'plans.create': {
		description:
			'Create a plan. You can now model subscriptions more flexibly using the Prices API. It replaces the Plans API and is backwards compatible to simplify your migration.',
		riskLevel: 'write',
	},
	'plans.delete': {
		description:
			'Delete a plan. Deleting plans means new subscribers can’t be added. Existing subscribers aren’t affected.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'plans.get': {
		description: 'Retrieve a plan. Retrieves the plan with the given ID.',
		riskLevel: 'read',
	},
	'plans.list': {
		description: 'List all plans. Returns a list of your plans.',
		riskLevel: 'read',
	},
	'plans.update': {
		description:
			'Update a plan. Updates the specified plan by setting the values of the parameters passed. Any parameters not provided are left unchanged. By design, you cannot change a plan’s ID, amount, currency, or billing cycle.',
		riskLevel: 'write',
	},
	'prices.get': {
		description: 'Retrieve a price. Retrieves the price with the given ID.',
		riskLevel: 'read',
	},
	'prices.search': {
		description:
			'Search prices. Search for prices you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'prices.update': {
		description:
			'Update a price. Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
		riskLevel: 'write',
	},
	'productCatalog.trialOffers.create': {
		description: 'Create a trial offer. Creates a trial offer.',
		riskLevel: 'write',
	},
	'productCatalog.trialOffers.get': {
		description:
			'Retrieve a trial offer. Retrieves the trial offer with the given ID.',
		riskLevel: 'read',
	},
	'productCatalog.trialOffers.list': {
		description: 'List trial offers. Returns a list of trial offers.',
		riskLevel: 'read',
	},
	'productCatalog.trialOffers.update': {
		description:
			'Update a trial offer. Updates the specified trial offer by setting the values of the parameters passed. Any parameters not provided are left unchanged.',
		riskLevel: 'write',
	},
	'products.create': {
		description: 'Create a product. Creates a new product object.',
		riskLevel: 'write',
	},
	'products.createFeature': {
		description:
			'Attach a feature to a product. Creates a product_feature, which represents a feature attachment to a product',
		riskLevel: 'write',
	},
	'products.delete': {
		description:
			'Delete a product. Delete a product. Deleting a product is only possible if it has no prices associated with it. Additionally, deleting a product with type=good is only possible if it has no SKUs associated with it.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'products.deleteFeature': {
		description:
			'Remove a feature from a product. Deletes the feature attachment to a product',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'products.get': {
		description:
			'Retrieve a product. Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list, and Stripe will return the corresponding product information.',
		riskLevel: 'read',
	},
	'products.getFeature': {
		description:
			'Retrieve a product_feature. Retrieves a product_feature, which represents a feature attachment to a product',
		riskLevel: 'read',
	},
	'products.list': {
		description:
			'List all products. Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.',
		riskLevel: 'read',
	},
	'products.listFeatures': {
		description:
			'List all features attached to a product. Retrieve a list of features for a product',
		riskLevel: 'read',
	},
	'products.search': {
		description:
			'Search products. Search for products you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'products.update': {
		description:
			'Update a product. Updates the specific product by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'promotionCodes.create': {
		description:
			'Create a promotion code. A promotion code points to an underlying promotion. You can optionally restrict the code to a specific customer, redemption limit, and expiration date.',
		riskLevel: 'write',
	},
	'promotionCodes.get': {
		description:
			'Retrieve a promotion code. Retrieves the promotion code with the given ID. In order to retrieve a promotion code by the customer-facing code use list with the desired code.',
		riskLevel: 'read',
	},
	'promotionCodes.list': {
		description:
			'List all promotion codes. Returns a list of your promotion codes.',
		riskLevel: 'read',
	},
	'promotionCodes.update': {
		description:
			'Update a promotion code. Updates the specified promotion code by setting the values of the parameters passed. Most fields are, by design, not editable.',
		riskLevel: 'write',
	},
	'quotes.accept': {
		description: 'Accept a quote. Accepts the specified quote.',
		riskLevel: 'write',
	},
	'quotes.cancel': {
		description: 'Cancel a quote. Cancels the quote.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'quotes.create': {
		description:
			'Create a quote. A quote models prices and services for a customer. Default options for header, description, footer, and expires_at can be set in the dashboard via the quote template.',
		riskLevel: 'write',
	},
	'quotes.finalizeQuote': {
		description: 'Finalize a quote. Finalizes the quote.',
		riskLevel: 'write',
	},
	'quotes.get': {
		description: 'Retrieve a quote. Retrieves the quote with the given ID.',
		riskLevel: 'read',
	},
	'quotes.list': {
		description: 'List all quotes. Returns a list of your quotes.',
		riskLevel: 'read',
	},
	'quotes.listComputedUpfrontLineItems': {
		description:
			"Retrieve a quote's upfront line items. When retrieving a quote, there is an includable computed.upfront.line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of upfront line items.",
		riskLevel: 'read',
	},
	'quotes.listLineItems': {
		description:
			"Retrieve a quote's line items. When retrieving a quote, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.",
		riskLevel: 'read',
	},
	'quotes.pdf': {
		description:
			'Download quote PDF. Download the PDF for a finalized quote. Explanation for special handling can be found here',
		riskLevel: 'read',
	},
	'quotes.update': {
		description:
			'Update a quote. A quote models prices and services for a customer.',
		riskLevel: 'write',
	},
	'radar.earlyFraudWarnings.get': {
		description:
			'Retrieve an early fraud warning. Retrieves the details of an early fraud warning that has previously been created.',
		riskLevel: 'read',
	},
	'radar.earlyFraudWarnings.list': {
		description:
			'List all early fraud warnings. Returns a list of early fraud warnings.',
		riskLevel: 'read',
	},
	'radar.paymentEvaluations.create': {
		description:
			'Create a Payment Evaluation. Request a Radar API fraud risk score from Stripe for a payment before sending it for external processor authorization.',
		riskLevel: 'write',
	},
	'radar.valueListItems.create': {
		description:
			'Create a value list item. Creates a new ValueListItem object, which is added to the specified parent value list.',
		riskLevel: 'write',
	},
	'radar.valueListItems.delete': {
		description:
			'Delete a value list item. Deletes a ValueListItem object, removing it from its parent value list.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'radar.valueListItems.get': {
		description:
			'Retrieve a value list item. Retrieves a ValueListItem object.',
		riskLevel: 'read',
	},
	'radar.valueListItems.list': {
		description:
			'List all value list items. Returns a list of ValueListItem objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'radar.valueLists.create': {
		description:
			'Create a value list. Creates a new ValueList object, which can then be referenced in rules.',
		riskLevel: 'write',
	},
	'radar.valueLists.delete': {
		description:
			'Delete a value list. Deletes a ValueList object, also deleting any items contained within the value list. To be deleted, a value list must not be referenced in any rules.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'radar.valueLists.get': {
		description: 'Retrieve a value list. Retrieves a ValueList object.',
		riskLevel: 'read',
	},
	'radar.valueLists.list': {
		description:
			'List all value lists. Returns a list of ValueList objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'radar.valueLists.update': {
		description:
			'Update a value list. Updates a ValueList object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Note that item_type is immutable.',
		riskLevel: 'write',
	},
	'refunds.cancel': {
		description:
			'Cancel a refund. Cancels a refund with a status of requires_action.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'refunds.create': {
		description:
			'Create a refund. When you create a new refund, you must specify a Charge or a PaymentIntent object on which to create it.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'refunds.get': {
		description:
			'Retrieve a refund. Retrieves the details of an existing refund.',
		riskLevel: 'read',
	},
	'refunds.list': {
		description:
			'List all refunds. Returns a list of all refunds you created. We return the refunds in sorted order, with the most recent refunds appearing first. The 10 most recent refunds are always available by default on the Charge object.',
		riskLevel: 'read',
	},
	'refunds.update': {
		description:
			'Update a refund. Updates the refund that you specify by setting the values of the passed parameters. Any parameters that you don’t provide remain unchanged.',
		riskLevel: 'write',
	},
	'reporting.reportRuns.create': {
		description:
			'Create a Report Run. Creates a new object and begin running the report. (Certain report types require a live-mode API key.)',
		riskLevel: 'write',
	},
	'reporting.reportRuns.get': {
		description:
			'Retrieve a Report Run. Retrieves the details of an existing Report Run.',
		riskLevel: 'read',
	},
	'reporting.reportRuns.list': {
		description:
			'List all Report Runs. Returns a list of Report Runs, with the most recent appearing first.',
		riskLevel: 'read',
	},
	'reporting.reportTypes.get': {
		description:
			'Retrieve a Report Type. Retrieves the details of a Report Type. (Certain report types require a live-mode API key.)',
		riskLevel: 'read',
	},
	'reporting.reportTypes.list': {
		description: 'List all Report Types. Returns a full list of Report Types.',
		riskLevel: 'read',
	},
	'reviews.approve': {
		description:
			'Approve a review. Approves a Review object, closing it and removing it from the list of reviews.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reviews.get': {
		description: 'Retrieve a review. Retrieves a Review object.',
		riskLevel: 'read',
	},
	'reviews.list': {
		description:
			'List all open reviews. Returns a list of Review objects that have open set to true. The objects are sorted in descending order by creation date, with the most recently created object appearing first.',
		riskLevel: 'read',
	},
	'setupAttempts.list': {
		description:
			'List all SetupAttempts. Returns a list of SetupAttempts that associate with a provided SetupIntent.',
		riskLevel: 'read',
	},
	'setupIntents.cancel': {
		description:
			'Cancel a SetupIntent. You can cancel a SetupIntent object when it’s in one of these statuses: requires_payment_method, requires_confirmation, or requires_action.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'setupIntents.confirm': {
		description:
			'Confirm a SetupIntent. Confirm that your customer intends to set up the current or provided payment method. For example, you would confirm a SetupIntent when a customer hits the “Save” button on a payment method management page on your website.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'setupIntents.create': {
		description: 'Create a SetupIntent. Creates a SetupIntent object.',
		riskLevel: 'write',
	},
	'setupIntents.get': {
		description:
			'Retrieve a SetupIntent. Retrieves the details of a SetupIntent that has previously been created.',
		riskLevel: 'read',
	},
	'setupIntents.list': {
		description: 'List all SetupIntents. Returns a list of SetupIntents.',
		riskLevel: 'read',
	},
	'setupIntents.update': {
		description: 'Update a SetupIntent. Updates a SetupIntent object.',
		riskLevel: 'write',
	},
	'setupIntents.verifyMicrodeposits': {
		description:
			'Verify microdeposits on a SetupIntent. Verifies microdeposits on a SetupIntent object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'shippingRates.create': {
		description: 'Create a shipping rate. Creates a new shipping rate object.',
		riskLevel: 'write',
	},
	'shippingRates.get': {
		description:
			'Retrieve a shipping rate. Returns the shipping rate object with the given ID.',
		riskLevel: 'read',
	},
	'shippingRates.list': {
		description:
			'List all shipping rates. Returns a list of your shipping rates.',
		riskLevel: 'read',
	},
	'shippingRates.update': {
		description:
			'Update a shipping rate. Updates an existing shipping rate object.',
		riskLevel: 'write',
	},
	'sigma.scheduledQueryRuns.get': {
		description:
			'Retrieve a scheduled query run. Retrieves the details of a scheduled query run.',
		riskLevel: 'read',
	},
	'sigma.scheduledQueryRuns.list': {
		description:
			'List all scheduled query runs. Returns a list of scheduled query runs.',
		riskLevel: 'read',
	},
	'sources.sourceTransactions': {
		description: 'List source transactions for a given source.',
		riskLevel: 'read',
	},
	'sources.update': {
		description:
			'Update a source. Updates the specified source by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'sources.verify': {
		description: 'Verify a given source.',
		riskLevel: 'write',
	},
	'subscriptionItems.create': {
		description:
			'Create a subscription item. Adds a new item to an existing subscription. No existing items will be changed or replaced.',
		riskLevel: 'write',
	},
	'subscriptionItems.delete': {
		description:
			'Delete a subscription item. Deletes an item from the subscription. Removing a subscription item from a subscription will not cancel the subscription.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'subscriptionItems.get': {
		description:
			'Retrieve a subscription item. Retrieves the subscription item with the given ID.',
		riskLevel: 'read',
	},
	'subscriptionItems.list': {
		description:
			'List all subscription items. Returns a list of your subscription items for a given subscription.',
		riskLevel: 'read',
	},
	'subscriptionItems.update': {
		description:
			'Update a subscription item. Updates the plan or quantity of an item on a current subscription.',
		riskLevel: 'write',
	},
	'subscriptionSchedules.cancel': {
		description:
			'Cancel a schedule. Cancels a subscription schedule and its associated subscription immediately (if the subscription schedule has an active subscription). A subscription schedule can only be canceled if its status is not_started or active.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'subscriptionSchedules.create': {
		description:
			'Create a schedule. Creates a new subscription schedule object. Each customer can have up to 500 active or scheduled subscriptions.',
		riskLevel: 'write',
	},
	'subscriptionSchedules.get': {
		description:
			'Retrieve a schedule. Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation.',
		riskLevel: 'read',
	},
	'subscriptionSchedules.list': {
		description:
			'List all schedules. Retrieves the list of your subscription schedules.',
		riskLevel: 'read',
	},
	'subscriptionSchedules.release': {
		description:
			'Release a schedule. Releases the subscription schedule immediately, which will stop scheduling of its phases, but leave any existing subscription in place. A schedule can only be released if its status is not_started or active. If the subscription schedule is currently associated with a subscription, releasing it will remove its subscription property and set the subscription’s ID to the released_subscription property.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'subscriptionSchedules.update': {
		description:
			'Update a schedule. Updates an existing subscription schedule.',
		riskLevel: 'write',
	},
	'subscriptions.cancel': {
		description:
			'Cancel a subscription. Cancels a customer’s subscription immediately. The customer won’t be charged again for the subscription. After it’s canceled, the subscription is largely immutable. You can still update its metadata and cancellation_details.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'subscriptions.create': {
		description:
			'Create a subscription. Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions.',
		riskLevel: 'write',
	},
	'subscriptions.deleteDiscount': {
		description:
			'Delete a subscription discount. Removes the currently applied discount on a subscription.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'subscriptions.get': {
		description:
			'Retrieve a subscription. Retrieves the subscription with the given ID.',
		riskLevel: 'read',
	},
	'subscriptions.list': {
		description:
			'List subscriptions. By default, returns a list of subscriptions that have not been canceled. In order to list canceled subscriptions, specify status=canceled.',
		riskLevel: 'read',
	},
	'subscriptions.migrate': {
		description:
			'Migrate a subscription. Upgrade the billing_mode of an existing subscription.',
		riskLevel: 'write',
	},
	'subscriptions.pause': {
		description:
			'Pause a subscription. Pauses a subscription by transitioning it to the paused status. A paused subscription does not generate invoices and will not advance to new billing periods. The subscription can be resumed later using the resume endpoint. Cannot pause subscriptions with attached schedules.',
		riskLevel: 'write',
	},
	'subscriptions.resume': {
		description:
			'Resume a subscription. Initiates resumption of a paused subscription, optionally resetting the billing cycle anchor and creating prorations. Resume is only available for subscriptions that use charge_automatically collection. If Stripe doesn’t generate a resumption invoice, the subscription becomes active immediately. When a resumption invoice is generated, Stripe finalizes it immediately. If the invoice is paid or marked uncollectible, the subscription becomes active. If...',
		riskLevel: 'write',
	},
	'subscriptions.search': {
		description:
			'Search subscriptions. Search for subscriptions you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India.',
		riskLevel: 'read',
	},
	'subscriptions.update': {
		description:
			'Update a subscription. Updates an existing subscription to match the specified parameters. When changing prices or quantities, we optionally prorate the price we charge next month to make up for any price changes. To preview how the proration is calculated, use the create preview endpoint.',
		riskLevel: 'write',
	},
	'tax.associations.find': {
		description:
			'Find a Tax Association. Finds a tax association object by PaymentIntent id.',
		riskLevel: 'read',
	},
	'tax.calculations.create': {
		description:
			'Create a Calculation. Calculates tax based on the input and returns a Tax Calculation object.',
		riskLevel: 'write',
	},
	'tax.calculations.get': {
		description:
			'Retrieve a Calculation. Retrieves a Tax Calculation object, if the calculation hasn’t expired.',
		riskLevel: 'read',
	},
	'tax.calculations.listLineItems': {
		description:
			"Retrieve a Calculation's line items. Retrieves the line items of a tax calculation as a collection, if the calculation hasn’t expired.",
		riskLevel: 'read',
	},
	'tax.locations.create': {
		description:
			'Create a tax location. Create a tax location to use in calculating taxes for a service, ticket, or other type of product. The resulting object contains the ID, address, type, and description of the tax location.',
		riskLevel: 'write',
	},
	'tax.locations.get': {
		description:
			'Retrieve a tax location. Fetch the details of a specific tax location using its unique identifier. Use a tax location to calculate taxes based on the location of the end product, such as a performance, instead of the customer address. For more details, check the integration guide.',
		riskLevel: 'read',
	},
	'tax.locations.list': {
		description:
			'List tax locations. Retrieve a list of all tax locations. Tax locations can represent the venues for services, tickets, or other product types.',
		riskLevel: 'read',
	},
	'tax.registrations.create': {
		description:
			'Create a registration. Creates a new Tax Registration object.',
		riskLevel: 'write',
	},
	'tax.registrations.get': {
		description: 'Retrieve a registration. Returns a Tax Registration object.',
		riskLevel: 'read',
	},
	'tax.registrations.list': {
		description:
			'List registrations. Returns a list of Tax Registration objects.',
		riskLevel: 'read',
	},
	'tax.registrations.update': {
		description:
			'Update a registration. Updates an existing Tax Registration object.',
		riskLevel: 'write',
	},
	'tax.settings.get': {
		description: 'Retrieve settings. Retrieves Tax Settings for a merchant.',
		riskLevel: 'read',
	},
	'tax.settings.update': {
		description:
			'Update settings. Updates Tax Settings parameters used in tax calculations. All parameters are editable but none can be removed once set. Check the returned Tax Settings object and validate that its status is active.',
		riskLevel: 'write',
	},
	'tax.transactions.createFromCalculation': {
		description:
			'Create a Transaction from a Calculation. Creates a Tax Transaction from a calculation, if that calculation hasn’t expired. Calculations expire after 90 days.',
		riskLevel: 'write',
	},
	'tax.transactions.createReversal': {
		description:
			'Create a reversal Transaction. Partially or fully reverses a previously created Transaction.',
		riskLevel: 'write',
	},
	'tax.transactions.get': {
		description: 'Retrieve a Transaction. Retrieves a Tax Transaction object.',
		riskLevel: 'read',
	},
	'tax.transactions.listLineItems': {
		description:
			"Retrieve a Transaction's line items. Retrieves the line items of a committed standalone transaction as a collection.",
		riskLevel: 'read',
	},
	'taxCodes.get': {
		description:
			'Retrieve a tax code. Retrieves the details of an existing tax code. Supply the unique tax code ID and Stripe will return the corresponding tax code information.',
		riskLevel: 'read',
	},
	'taxCodes.list': {
		description:
			'List all tax codes. A list of all tax codes available to add to Products in order to allow specific tax calculations.',
		riskLevel: 'read',
	},
	'taxIds.create': {
		description:
			'Create a tax ID. Creates a new account or customer tax_id object.',
		riskLevel: 'write',
	},
	'taxIds.delete': {
		description:
			'Delete a tax ID. Deletes an existing account or customer tax_id object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'taxIds.get': {
		description:
			'Retrieve a tax ID. Retrieves an account or customer tax_id object.',
		riskLevel: 'read',
	},
	'taxIds.list': {
		description: 'List all tax IDs. Returns a list of tax IDs.',
		riskLevel: 'read',
	},
	'taxRates.create': {
		description: 'Create a tax rate. Creates a new tax rate.',
		riskLevel: 'write',
	},
	'taxRates.get': {
		description: 'Retrieve a tax rate. Retrieves a tax rate with the given ID',
		riskLevel: 'read',
	},
	'taxRates.list': {
		description:
			'List all tax rates. Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first.',
		riskLevel: 'read',
	},
	'taxRates.update': {
		description: 'Update a tax rate. Updates an existing tax rate.',
		riskLevel: 'write',
	},
	'terminal.configurations.create': {
		description: 'Create a Configuration. Creates a new Configuration object.',
		riskLevel: 'write',
	},
	'terminal.configurations.delete': {
		description: 'Delete a Configuration. Deletes a Configuration object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'terminal.configurations.get': {
		description: 'Retrieve a Configuration. Retrieves a Configuration object.',
		riskLevel: 'read',
	},
	'terminal.configurations.list': {
		description:
			'List all Configurations. Returns a list of Configuration objects.',
		riskLevel: 'read',
	},
	'terminal.configurations.update': {
		description: 'Update a Configuration. Updates a new Configuration object.',
		riskLevel: 'write',
	},
	'terminal.connectionTokens.create': {
		description:
			'Create a Connection Token. To connect to a reader the Stripe Terminal SDK needs to retrieve a short-lived connection token from Stripe, proxied through your server. On your backend, add an endpoint that creates and returns a connection token.',
		riskLevel: 'write',
	},
	'terminal.locations.create': {
		description:
			'Create a Location. Creates a new Location object. For further details, including which address fields are required in each country, see the Manage locations guide.',
		riskLevel: 'write',
	},
	'terminal.locations.delete': {
		description: 'Delete a Location. Deletes a Location object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'terminal.locations.get': {
		description: 'Retrieve a Location. Retrieves a Location object.',
		riskLevel: 'read',
	},
	'terminal.locations.list': {
		description: 'List all Locations. Returns a list of Location objects.',
		riskLevel: 'read',
	},
	'terminal.locations.update': {
		description:
			'Update a Location. Updates a Location object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'terminal.onboardingLinks.create': {
		description:
			'Create an Onboarding Link. Creates a new OnboardingLink object that contains a redirect_url used for onboarding onto Tap to Pay on iPhone.',
		riskLevel: 'write',
	},
	'terminal.readers.cancelAction': {
		description:
			'Cancel the current reader action. Cancels the current reader action. See Programmatic Cancellation for more details.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'terminal.readers.collectInputs': {
		description:
			'Collect inputs using a Reader. Initiates an input collection flow on a Reader to display input forms and collect information from your customers.',
		riskLevel: 'write',
	},
	'terminal.readers.collectPaymentMethod': {
		description:
			'Hand off a PaymentIntent to a Reader and collect card details. Initiates a payment flow on a Reader and updates the PaymentIntent with card details before manual confirmation. See Collecting a Payment method for more details.',
		riskLevel: 'write',
	},
	'terminal.readers.confirmPaymentIntent': {
		description:
			'Confirm a PaymentIntent on the Reader. Finalizes a payment on a Reader. See Confirming a Payment for more details.',
		riskLevel: 'write',
	},
	'terminal.readers.create': {
		description: 'Create a Reader. Creates a new Reader object.',
		riskLevel: 'write',
	},
	'terminal.readers.delete': {
		description: 'Delete a Reader. Deletes a Reader object.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'terminal.readers.get': {
		description: 'Retrieve a Reader. Retrieves a Reader object.',
		riskLevel: 'read',
	},
	'terminal.readers.list': {
		description: 'List all Readers. Returns a list of Reader objects.',
		riskLevel: 'read',
	},
	'terminal.readers.processPaymentIntent': {
		description:
			'Hand-off a PaymentIntent to a Reader. Initiates a payment flow on a Reader. See process the payment for more details.',
		riskLevel: 'write',
	},
	'terminal.readers.processSetupIntent': {
		description:
			'Hand-off a SetupIntent to a Reader. Initiates a SetupIntent flow on a Reader. See Save directly without charging for more details.',
		riskLevel: 'write',
	},
	'terminal.readers.refundPayment': {
		description:
			'Refund a Charge or a PaymentIntent in-person. Initiates an in-person refund on a Reader. See Refund an Interac Payment for more details.',
		riskLevel: 'write',
	},
	'terminal.readers.setReaderDisplay': {
		description:
			'Set reader display. Sets the reader display to show cart details.',
		riskLevel: 'write',
	},
	'terminal.readers.update': {
		description:
			'Update a Reader. Updates a Reader object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'testHelpers.confirmationTokens.create': {
		description:
			'Create a test Confirmation Token. Creates a test mode Confirmation Token server side for your integration tests.',
		riskLevel: 'write',
	},
	'testHelpers.customers.fundCashBalance': {
		description:
			'Fund a cash balance in sandbox. Create a test incoming bank transfer',
		riskLevel: 'write',
	},
	'testHelpers.issuing.authorizations.capture': {
		description: 'Capture a test-mode authorization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.issuing.authorizations.create': {
		description: 'Create a test-mode authorization.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.authorizations.expire': {
		description: 'Expire a test-mode authorization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.issuing.authorizations.finalizeAmount': {
		description:
			"Finalize a test-mode authorization's amount. Finalize the amount on an Authorization prior to capture, when the initial authorization was for an estimated amount.",
		riskLevel: 'write',
	},
	'testHelpers.issuing.authorizations.increment': {
		description: 'Increment a test-mode authorization.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.authorizations.respond': {
		description:
			'Respond to fraud challenge. Respond to a fraud challenge on a testmode Issuing authorization, simulating either a confirmation of fraud or a correction of legitimacy.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.authorizations.reverse': {
		description: 'Reverse a test-mode authorization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.issuing.cards.deliverCard': {
		description:
			'Deliver a testmode card. Updates the shipping status of the specified Issuing Card object to delivered.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.cards.failCard': {
		description:
			'Fail a testmode card. Updates the shipping status of the specified Issuing Card object to failure.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.cards.returnCard': {
		description:
			'Return a testmode card. Updates the shipping status of the specified Issuing Card object to returned.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.cards.shipCard': {
		description:
			'Ship a testmode card. Updates the shipping status of the specified Issuing Card object to shipped.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.cards.submitCard': {
		description:
			'Submit a testmode card. Updates the shipping status of the specified Issuing Card object to submitted. This method requires Stripe Version ‘2024-09-30.acacia’ or later.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.personalizationDesigns.activate': {
		description:
			'Activate a testmode personalization design. Updates the status of the specified testmode personalization design object to active.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.personalizationDesigns.deactivate': {
		description:
			'Deactivate a testmode personalization design. Updates the status of the specified testmode personalization design object to inactive.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.issuing.personalizationDesigns.reject': {
		description:
			'Reject a testmode personalization design. Updates the status of the specified testmode personalization design object to rejected.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.issuing.transactions.createForceCapture': {
		description:
			'Create a test-mode force capture. Allows the user to capture an arbitrary amount, also known as a forced capture.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.transactions.createUnlinkedRefund': {
		description:
			'Create a test-mode unlinked refund. Allows the user to refund an arbitrary amount, also known as a unlinked refund.',
		riskLevel: 'write',
	},
	'testHelpers.issuing.transactions.refund': {
		description: 'Refund a test-mode transaction.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.refunds.expire': {
		description:
			'Expire a pending refund. Expire a refund with a status of requires_action.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.terminal.readers.presentPaymentMethod': {
		description:
			'Simulate presenting a payment method. Presents a payment method on a simulated reader. Can be used to simulate accepting a payment, saving a card or refunding a transaction.',
		riskLevel: 'write',
	},
	'testHelpers.terminal.readers.succeedInputCollection': {
		description:
			'Simulate a successful input collection. Use this endpoint to trigger a successful input collection on a simulated reader.',
		riskLevel: 'write',
	},
	'testHelpers.terminal.readers.timeoutInputCollection': {
		description:
			'Simulate an input collection timeout. Use this endpoint to complete an input collection with a timeout error on a simulated reader.',
		riskLevel: 'write',
	},
	'testHelpers.testClocks.advance': {
		description:
			'Advance a test clock. Starts advancing a test clock to a specified time in the future. Advancement is done when status changes to Ready.',
		riskLevel: 'write',
	},
	'testHelpers.testClocks.create': {
		description:
			'Create a test clock. Creates a new test clock that can be attached to new customers and quotes.',
		riskLevel: 'write',
	},
	'testHelpers.testClocks.delete': {
		description: 'Delete a test clock. Deletes a test clock.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.testClocks.get': {
		description: 'Retrieve a test clock. Retrieves a test clock.',
		riskLevel: 'read',
	},
	'testHelpers.testClocks.list': {
		description: 'List all test clocks. Returns a list of your test clocks.',
		riskLevel: 'read',
	},
	'testHelpers.treasury.inboundTransfers.fail': {
		description:
			'Test helper: Fail an InboundTransfer. Transitions a test InboundTransfer to the failed status. The InboundTransfer must already be in the processing state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.inboundTransfers.returnInboundTransfer': {
		description:
			'Test helper: Return an InboundTransfer. Marks the test InboundTransfer object as returned and links the InboundTransfer to a ReceivedDebit. The InboundTransfer must already be in the succeeded state.',
		riskLevel: 'write',
	},
	'testHelpers.treasury.inboundTransfers.succeed': {
		description:
			'Test helper: Succeed an InboundTransfer. Transitions a test InboundTransfer to the succeeded status. The InboundTransfer must already be in the processing state.',
		riskLevel: 'write',
	},
	'testHelpers.treasury.outboundPayments.fail': {
		description:
			'Test helper: Fail an OutboundPayment. Transitions a test OutboundPayment to the failed status. The OutboundPayment must already be in the processing state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundPayments.post': {
		description:
			'Test helper: Post an OutboundPayment. Transitions a test OutboundPayment to the posted status. The OutboundPayment must already be in the processing state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundPayments.returnOutboundPayment': {
		description:
			'Test helper: Return an OutboundPayment. Transitions a test OutboundPayment to the returned status. The OutboundPayment must already be in the posted state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundPayments.update': {
		description:
			'Test helper: Update an OutboundPayment. Updates a test OutboundPayment with tracking details. The OutboundPayment must not be cancelable, and can’t be in the canceled or failed states.',
		riskLevel: 'write',
	},
	'testHelpers.treasury.outboundTransfers.fail': {
		description:
			'Test helper: Fail an OutboundTransfer. Transitions a test OutboundTransfer to the failed status. The OutboundTransfer must already be in the processing state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundTransfers.post': {
		description:
			'Test helper: Post an OutboundTransfer. Transitions a test OutboundTransfer to the posted status. The OutboundTransfer must already be in the processing state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundTransfers.returnOutboundTransfer': {
		description:
			'Test helper: Return an OutboundTransfer. Transitions a test OutboundTransfer to the returned status. The OutboundTransfer must already be in the posted state.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'testHelpers.treasury.outboundTransfers.update': {
		description:
			'Test helper: Update an OutboundTransfer. Updates a test OutboundTransfer with tracking details. The OutboundTransfer must not be cancelable, and can’t be in the canceled or failed states.',
		riskLevel: 'write',
	},
	'testHelpers.treasury.receivedCredits.create': {
		description:
			'Test helper: Create a ReceivedCredit. Simulates a test ReceivedCredit initiated by a third party. In live mode, you can’t directly create ReceivedCredit objects initiated by third parties.',
		riskLevel: 'write',
	},
	'testHelpers.treasury.receivedDebits.create': {
		description:
			'Test helper: Create a ReceivedDebit. Simulates a test ReceivedDebit initiated by a third party. In live mode, you can’t directly create ReceivedDebit objects initiated by third parties.',
		riskLevel: 'write',
	},
	'threeDSecure.authentications.cancel': {
		description:
			'Cancel a 3DS Authentication. This endpoint cancels a 3DS Authentication. You can cancel a 3DS Authentication object when it’s in a non-final status: requires_submission or requires_challenge.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'threeDSecure.authentications.create': {
		description:
			'Create a 3DS Authentication. This endpoint creates a 3DS Authentication. Refer to the Create a 3DS Authentication object section of the Standalone 3DS guide for more information.',
		riskLevel: 'write',
	},
	'threeDSecure.authentications.get': {
		description:
			'Retrieve a 3DS Authentication. This endpoint retrieves a 3DS Authentication.',
		riskLevel: 'read',
	},
	'threeDSecure.authentications.list': {
		description:
			'List all 3D Secure Authentications. Returns a list of 3D Secure Authentications.',
		riskLevel: 'read',
	},
	'threeDSecure.authentications.submit': {
		description:
			'Submit a 3DS Authentication. This endpoint submits a 3DS Authentication. You can submit a 3DS Authentication object when it has status requires_submission. Refer to the Submit the 3DS Authentication object section of the Standalone 3DS guide for more information.',
		riskLevel: 'write',
	},
	'tokens.get': {
		description: 'Retrieve a token. Retrieves the token with the given ID.',
		riskLevel: 'read',
	},
	'topups.cancel': {
		description:
			'Cancel a top-up. Cancels a top-up. Only pending top-ups can be canceled.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'topups.create': {
		description: 'Create a top-up. Top up the balance of an account',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'topups.get': {
		description:
			'Retrieve a top-up. Retrieves the details of a top-up that has previously been created. Supply the unique top-up ID that was returned from your previous request, and Stripe will return the corresponding top-up information.',
		riskLevel: 'read',
	},
	'topups.list': {
		description: 'List all top-ups. Returns a list of top-ups.',
		riskLevel: 'read',
	},
	'topups.update': {
		description:
			'Update a top-up. Updates the metadata of a top-up. Other top-up details are not editable by design.',
		riskLevel: 'write',
	},
	'transfers.create': {
		description:
			'Create a transfer. To send funds from your Stripe account to a connected account, you create a new transfer object. Your Stripe balance must be able to cover the transfer amount, or you’ll receive an “Insufficient Funds” error.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'transfers.createReversal': {
		description:
			'Create a transfer reversal. When you create a new reversal, you must specify a transfer to create it on.',
		riskLevel: 'write',
	},
	'transfers.get': {
		description:
			'Retrieve a transfer. Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list, and Stripe will return the corresponding transfer information.',
		riskLevel: 'read',
	},
	'transfers.getReversal': {
		description:
			'Retrieve a reversal. By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer.',
		riskLevel: 'read',
	},
	'transfers.list': {
		description:
			'List all transfers. Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.',
		riskLevel: 'read',
	},
	'transfers.listReversals': {
		description:
			'List all reversals. You can see a list of the reversals belonging to a specific transfer. Note that the 10 most recent reversals are always available by default on the transfer object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional reversals.',
		riskLevel: 'read',
	},
	'transfers.update': {
		description:
			'Update a transfer. Updates the specified transfer by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'transfers.updateReversal': {
		description:
			'Update a reversal. Updates the specified reversal by setting the values of the parameters passed. Any parameters not provided will be left unchanged.',
		riskLevel: 'write',
	},
	'treasury.creditReversals.create': {
		description:
			'Create a CreditReversal. Reverses a ReceivedCredit and creates a CreditReversal object.',
		riskLevel: 'write',
	},
	'treasury.creditReversals.get': {
		description:
			'Retrieve a CreditReversal. Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list',
		riskLevel: 'read',
	},
	'treasury.creditReversals.list': {
		description: 'List all CreditReversals. Returns a list of CreditReversals.',
		riskLevel: 'read',
	},
	'treasury.debitReversals.create': {
		description:
			'Create a DebitReversal. Reverses a ReceivedDebit and creates a DebitReversal object.',
		riskLevel: 'write',
	},
	'treasury.debitReversals.get': {
		description: 'Retrieve a DebitReversal. Retrieves a DebitReversal object.',
		riskLevel: 'read',
	},
	'treasury.debitReversals.list': {
		description: 'List all DebitReversals. Returns a list of DebitReversals.',
		riskLevel: 'read',
	},
	'treasury.financialAccounts.close': {
		description:
			'Close a FinancialAccount. Closes a FinancialAccount. A FinancialAccount can only be closed if it has a zero balance, has no pending InboundTransfers, and has canceled all attached Issuing cards.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.financialAccounts.create': {
		description:
			'Create a FinancialAccount. Creates a new FinancialAccount. Each connected account can have up to three FinancialAccounts by default.',
		riskLevel: 'write',
	},
	'treasury.financialAccounts.get': {
		description:
			'Retrieve a FinancialAccount. Retrieves the details of a FinancialAccount.',
		riskLevel: 'read',
	},
	'treasury.financialAccounts.getFeatures': {
		description:
			'Retrieve FinancialAccount Features. Retrieves Features information associated with the FinancialAccount.',
		riskLevel: 'read',
	},
	'treasury.financialAccounts.list': {
		description:
			'List all FinancialAccounts. Returns a list of FinancialAccounts.',
		riskLevel: 'read',
	},
	'treasury.financialAccounts.update': {
		description:
			'Update a FinancialAccount. Updates the details of a FinancialAccount.',
		riskLevel: 'write',
	},
	'treasury.financialAccounts.updateFeatures': {
		description:
			'Update FinancialAccount Features. Updates the Features associated with a FinancialAccount.',
		riskLevel: 'write',
	},
	'treasury.inboundTransfers.cancel': {
		description: 'Cancel an InboundTransfer. Cancels an InboundTransfer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.inboundTransfers.create': {
		description: 'Create an InboundTransfer. Creates an InboundTransfer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.inboundTransfers.get': {
		description:
			'Retrieve an InboundTransfer. Retrieves the details of an existing InboundTransfer.',
		riskLevel: 'read',
	},
	'treasury.inboundTransfers.list': {
		description:
			'List all InboundTransfers. Returns a list of InboundTransfers sent from the specified FinancialAccount.',
		riskLevel: 'read',
	},
	'treasury.outboundPayments.cancel': {
		description: 'Cancel an OutboundPayment.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.outboundPayments.create': {
		description: 'Create an OutboundPayment. Creates an OutboundPayment.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.outboundPayments.get': {
		description:
			'Retrieve an OutboundPayment. Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list.',
		riskLevel: 'read',
	},
	'treasury.outboundPayments.list': {
		description:
			'List all OutboundPayments. Returns a list of OutboundPayments sent from the specified FinancialAccount.',
		riskLevel: 'read',
	},
	'treasury.outboundTransfers.cancel': {
		description:
			'Cancel an OutboundTransfer. An OutboundTransfer can be canceled if the funds have not yet been paid out.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.outboundTransfers.create': {
		description: 'Create an OutboundTransfer. Creates an OutboundTransfer.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'treasury.outboundTransfers.get': {
		description:
			'Retrieve an OutboundTransfer. Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list.',
		riskLevel: 'read',
	},
	'treasury.outboundTransfers.list': {
		description:
			'List all OutboundTransfers. Returns a list of OutboundTransfers sent from the specified FinancialAccount.',
		riskLevel: 'read',
	},
	'treasury.receivedCredits.get': {
		description:
			'Retrieve a ReceivedCredit. Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list.',
		riskLevel: 'read',
	},
	'treasury.receivedCredits.list': {
		description: 'List all ReceivedCredits. Returns a list of ReceivedCredits.',
		riskLevel: 'read',
	},
	'treasury.receivedDebits.get': {
		description:
			'Retrieve a ReceivedDebit. Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list',
		riskLevel: 'read',
	},
	'treasury.receivedDebits.list': {
		description: 'List all ReceivedDebits. Returns a list of ReceivedDebits.',
		riskLevel: 'read',
	},
	'treasury.transactionEntries.get': {
		description:
			'Retrieve a TransactionEntry. Retrieves a TransactionEntry object.',
		riskLevel: 'read',
	},
	'treasury.transactionEntries.list': {
		description:
			'List all TransactionEntries. Retrieves a list of TransactionEntry objects.',
		riskLevel: 'read',
	},
	'treasury.transactions.get': {
		description:
			'Retrieve a Transaction. Retrieves the details of an existing Transaction.',
		riskLevel: 'read',
	},
	'treasury.transactions.list': {
		description:
			'List all Transactions. Retrieves a list of Transaction objects.',
		riskLevel: 'read',
	},
	'webhookEndpoints.create': {
		description:
			'Create a webhook endpoint. A webhook endpoint must have a url and a list of enabled_events. You may optionally specify the Boolean connect parameter. If set to true, then a Connect webhook endpoint that notifies the specified url about events from all connected accounts is created; otherwise an account webhook endpoint that notifies the specified url only about events from your account is created. You can also create webhook endpoints in the webhooks settings section of...',
		riskLevel: 'write',
	},
	'webhookEndpoints.delete': {
		description:
			'Delete a webhook endpoint. You can also delete webhook endpoints via the webhook endpoint management page of the Stripe dashboard.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhookEndpoints.get': {
		description:
			'Retrieve a webhook endpoint. Retrieves the webhook endpoint with the given ID.',
		riskLevel: 'read',
	},
	'webhookEndpoints.list': {
		description:
			'List all webhook endpoints. Returns a list of your webhook endpoints.',
		riskLevel: 'read',
	},
	'webhookEndpoints.update': {
		description:
			'Update a webhook endpoint. Updates the webhook endpoint. You may edit the url, the list of enabled_events, and the status of your endpoint.',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof stripeGeneratedEndpointsNested
>;
