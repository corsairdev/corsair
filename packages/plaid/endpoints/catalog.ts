// Generated with endpoints/operation-types.ts from Plaid's OpenAPI spec:
// one entry per operation in plaid-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { plaidSchemaEntry } from './openapi-schema';
import { createPlaidOperation as op } from './operations';

export const plaidEndpointsNested = {
	accounts: {
		balance: {
			get: op('accounts.balance.get'),
		},
		get: op('accounts.get'),
	},
	assetReport: {
		auditCopy: {
			create: op('assetReport.auditCopy.create'),
			remove: op('assetReport.auditCopy.remove'),
		},
		create: op('assetReport.create'),
		filter: op('assetReport.filter'),
		get: op('assetReport.get'),
		pdf: {
			get: op('assetReport.pdf.get'),
		},
		refresh: op('assetReport.refresh'),
		remove: op('assetReport.remove'),
	},
	auth: {
		get: op('auth.get'),
		verify: op('auth.verify'),
	},
	bankTransfer: {
		event: {
			list: op('bankTransfer.event.list'),
			sync: op('bankTransfer.event.sync'),
		},
	},
	beta: {
		webhookEvents: {
			list: op('beta.webhookEvents.list'),
		},
	},
	consent: {
		events: {
			get: op('consent.events.get'),
		},
	},
	cra: {
		checkReport: {
			create: op('cra.checkReport.create'),
		},
		checkReportBaseReport: {
			get: op('cra.checkReportBaseReport.get'),
		},
		checkReportIncomeInsights: {
			get: op('cra.checkReportIncomeInsights.get'),
		},
		report: {
			create: op('cra.report.create'),
			get: op('cra.report.get'),
		},
		servicingSubscription: {
			create: op('cra.servicingSubscription.create'),
			delete: op('cra.servicingSubscription.delete'),
			get: op('cra.servicingSubscription.get'),
			list: op('cra.servicingSubscription.list'),
			update: op('cra.servicingSubscription.update'),
		},
	},
	credit: {
		bankIncome: {
			get: op('credit.bankIncome.get'),
		},
		bankIncomePdf: {
			get: op('credit.bankIncomePdf.get'),
		},
		bankStatementsUploads: {
			get: op('credit.bankStatementsUploads.get'),
		},
		employment: {
			get: op('credit.employment.get'),
		},
		payrollIncome: {
			get: op('credit.payrollIncome.get'),
			refresh: op('credit.payrollIncome.refresh'),
		},
		payrollIncomeParsingConfig: {
			update: op('credit.payrollIncomeParsingConfig.update'),
		},
		payrollIncomeRiskSignals: {
			get: op('credit.payrollIncomeRiskSignals.get'),
		},
		relay: {
			create: op('credit.relay.create'),
			get: op('credit.relay.get'),
			refresh: op('credit.relay.refresh'),
			remove: op('credit.relay.remove'),
		},
		sessions: {
			get: op('credit.sessions.get'),
		},
	},
	dashboardUser: {
		get: op('dashboardUser.get'),
		list: op('dashboardUser.list'),
	},
	identity: {
		documentsUploads: {
			get: op('identity.documentsUploads.get'),
		},
		get: op('identity.get'),
		listMatches: op('identity.listMatches'),
		match: op('identity.match'),
	},
	identityVerification: {
		create: op('identityVerification.create'),
		get: op('identityVerification.get'),
		list: op('identityVerification.list'),
		retry: op('identityVerification.retry'),
	},
	institutions: {
		getById: op('institutions.getById'),
		list: op('institutions.list'),
		search: op('institutions.search'),
	},
	investments: {
		auth: {
			get: op('investments.auth.get'),
		},
		holdings: {
			get: op('investments.holdings.get'),
		},
		refresh: op('investments.refresh'),
		transactions: {
			get: op('investments.transactions.get'),
		},
	},
	item: {
		accessToken: {
			invalidate: op('item.accessToken.invalidate'),
		},
		get: op('item.get'),
		publicToken: {
			exchange: op('item.publicToken.exchange'),
		},
		remove: op('item.remove'),
		webhook: {
			update: op('item.webhook.update'),
		},
	},
	liabilities: {
		get: op('liabilities.get'),
	},
	link: {
		token: {
			create: op('link.token.create'),
			get: op('link.token.get'),
		},
	},
	oauth: {
		introspect: op('oauth.introspect'),
		revoke: op('oauth.revoke'),
		token: op('oauth.token'),
	},
	paymentInitiation: {
		consent: {
			create: op('paymentInitiation.consent.create'),
			get: op('paymentInitiation.consent.get'),
			revoke: op('paymentInitiation.consent.revoke'),
		},
		consentPayment: {
			execute: op('paymentInitiation.consentPayment.execute'),
		},
		payment: {
			create: op('paymentInitiation.payment.create'),
			get: op('paymentInitiation.payment.get'),
			list: op('paymentInitiation.payment.list'),
			reverse: op('paymentInitiation.payment.reverse'),
		},
		recipient: {
			create: op('paymentInitiation.recipient.create'),
			get: op('paymentInitiation.recipient.get'),
			list: op('paymentInitiation.recipient.list'),
		},
	},
	processor: {
		stripeBankAccountToken: {
			create: op('processor.stripeBankAccountToken.create'),
		},
		token: {
			create: op('processor.token.create'),
		},
		tokenPermissions: {
			get: op('processor.tokenPermissions.get'),
			set: op('processor.tokenPermissions.set'),
		},
		tokenWebhook: {
			update: op('processor.tokenWebhook.update'),
		},
	},
	sandbox: {
		craCashflowUpdates: {
			update: op('sandbox.craCashflowUpdates.update'),
		},
		craServicing: {
			simulate: op('sandbox.craServicing.simulate'),
		},
		income: {
			fireWebhook: op('sandbox.income.fireWebhook'),
		},
		item: {
			fireWebhook: op('sandbox.item.fireWebhook'),
			resetLogin: op('sandbox.item.resetLogin'),
			setVerificationStatus: op('sandbox.item.setVerificationStatus'),
		},
		payment: {
			simulate: op('sandbox.payment.simulate'),
		},
		processorToken: {
			create: op('sandbox.processorToken.create'),
		},
		publicToken: {
			create: op('sandbox.publicToken.create'),
		},
		transactions: {
			create: op('sandbox.transactions.create'),
		},
		transfer: {
			fireWebhook: op('sandbox.transfer.fireWebhook'),
			simulate: op('sandbox.transfer.simulate'),
		},
		transferLedger: {
			simulateAvailable: op('sandbox.transferLedger.simulateAvailable'),
		},
		transferLedgerDeposit: {
			simulate: op('sandbox.transferLedgerDeposit.simulate'),
		},
		transferLedgerWithdraw: {
			simulate: op('sandbox.transferLedgerWithdraw.simulate'),
		},
		transferRefund: {
			simulate: op('sandbox.transferRefund.simulate'),
		},
		transferTestClock: {
			advance: op('sandbox.transferTestClock.advance'),
			create: op('sandbox.transferTestClock.create'),
			get: op('sandbox.transferTestClock.get'),
			list: op('sandbox.transferTestClock.list'),
		},
		user: {
			fireWebhook: op('sandbox.user.fireWebhook'),
			resetLogin: op('sandbox.user.resetLogin'),
		},
	},
	session: {
		token: {
			create: op('session.token.create'),
		},
	},
	signal: {
		decision: {
			report: op('signal.decision.report'),
		},
		evaluate: op('signal.evaluate'),
		prepare: op('signal.prepare'),
		return: {
			report: op('signal.return.report'),
		},
	},
	statements: {
		download: op('statements.download'),
		list: op('statements.list'),
		refresh: op('statements.refresh'),
	},
	transactions: {
		enrich: op('transactions.enrich'),
		get: op('transactions.get'),
		recurring: {
			get: op('transactions.recurring.get'),
		},
		refresh: op('transactions.refresh'),
		sync: op('transactions.sync'),
	},
	transfer: {
		authorization: {
			cancel: op('transfer.authorization.cancel'),
			create: op('transfer.authorization.create'),
		},
		cancel: op('transfer.cancel'),
		capabilities: {
			get: op('transfer.capabilities.get'),
		},
		configuration: {
			get: op('transfer.configuration.get'),
		},
		create: op('transfer.create'),
		event: {
			list: op('transfer.event.list'),
			sync: op('transfer.event.sync'),
		},
		get: op('transfer.get'),
		intent: {
			create: op('transfer.intent.create'),
			get: op('transfer.intent.get'),
		},
		ledger: {
			deposit: op('transfer.ledger.deposit'),
			distribute: op('transfer.ledger.distribute'),
			get: op('transfer.ledger.get'),
			withdraw: op('transfer.ledger.withdraw'),
		},
		ledgerEvent: {
			list: op('transfer.ledgerEvent.list'),
		},
		list: op('transfer.list'),
		metrics: {
			get: op('transfer.metrics.get'),
		},
		migrateAccount: op('transfer.migrateAccount'),
		originator: {
			get: op('transfer.originator.get'),
			list: op('transfer.originator.list'),
		},
		originatorFundingAccount: {
			create: op('transfer.originatorFundingAccount.create'),
		},
		platformOriginator: {
			create: op('transfer.platformOriginator.create'),
		},
		platformPerson: {
			create: op('transfer.platformPerson.create'),
		},
		platformRequirement: {
			submit: op('transfer.platformRequirement.submit'),
		},
		recurring: {
			cancel: op('transfer.recurring.cancel'),
			create: op('transfer.recurring.create'),
			get: op('transfer.recurring.get'),
			list: op('transfer.recurring.list'),
		},
		refund: {
			cancel: op('transfer.refund.cancel'),
			create: op('transfer.refund.create'),
			get: op('transfer.refund.get'),
		},
		sweep: {
			get: op('transfer.sweep.get'),
			list: op('transfer.sweep.list'),
		},
	},
	user: {
		create: op('user.create'),
		get: op('user.get'),
		items: {
			associate: op('user.items.associate'),
			get: op('user.items.get'),
			remove: op('user.items.remove'),
		},
		products: {
			terminate: op('user.products.terminate'),
		},
		transferLimits: {
			get: op('user.transferLimits.get'),
		},
		update: op('user.update'),
	},
	userAccount: {
		session: {
			get: op('userAccount.session.get'),
		},
	},
	wallet: {
		create: op('wallet.create'),
		get: op('wallet.get'),
		list: op('wallet.list'),
		transaction: {
			execute: op('wallet.transaction.execute'),
			get: op('wallet.transaction.get'),
			list: op('wallet.transaction.list'),
		},
	},
	watchlistScreening: {
		entity: {
			create: op('watchlistScreening.entity.create'),
			get: op('watchlistScreening.entity.get'),
			list: op('watchlistScreening.entity.list'),
			update: op('watchlistScreening.entity.update'),
		},
		entityHistory: {
			list: op('watchlistScreening.entityHistory.list'),
		},
		entityHit: {
			list: op('watchlistScreening.entityHit.list'),
		},
		entityProgram: {
			get: op('watchlistScreening.entityProgram.get'),
			list: op('watchlistScreening.entityProgram.list'),
		},
		entityReview: {
			create: op('watchlistScreening.entityReview.create'),
			list: op('watchlistScreening.entityReview.list'),
		},
		individual: {
			create: op('watchlistScreening.individual.create'),
			get: op('watchlistScreening.individual.get'),
			list: op('watchlistScreening.individual.list'),
			update: op('watchlistScreening.individual.update'),
		},
		individualHistory: {
			list: op('watchlistScreening.individualHistory.list'),
		},
		individualHit: {
			list: op('watchlistScreening.individualHit.list'),
		},
		individualProgram: {
			get: op('watchlistScreening.individualProgram.get'),
			list: op('watchlistScreening.individualProgram.list'),
		},
		individualReview: {
			create: op('watchlistScreening.individualReview.create'),
			list: op('watchlistScreening.individualReview.list'),
		},
	},
	webhookVerificationKey: {
		get: op('webhookVerificationKey.get'),
	},
} as const;

export const plaidEndpointSchemas = {
	'accounts.balance.get': plaidSchemaEntry('accounts.balance.get'),
	'accounts.get': plaidSchemaEntry('accounts.get'),
	'assetReport.auditCopy.create': plaidSchemaEntry(
		'assetReport.auditCopy.create',
	),
	'assetReport.auditCopy.remove': plaidSchemaEntry(
		'assetReport.auditCopy.remove',
	),
	'assetReport.create': plaidSchemaEntry('assetReport.create'),
	'assetReport.filter': plaidSchemaEntry('assetReport.filter'),
	'assetReport.get': plaidSchemaEntry('assetReport.get'),
	'assetReport.pdf.get': plaidSchemaEntry('assetReport.pdf.get'),
	'assetReport.refresh': plaidSchemaEntry('assetReport.refresh'),
	'assetReport.remove': plaidSchemaEntry('assetReport.remove'),
	'auth.get': plaidSchemaEntry('auth.get'),
	'auth.verify': plaidSchemaEntry('auth.verify'),
	'bankTransfer.event.list': plaidSchemaEntry('bankTransfer.event.list'),
	'bankTransfer.event.sync': plaidSchemaEntry('bankTransfer.event.sync'),
	'beta.webhookEvents.list': plaidSchemaEntry('beta.webhookEvents.list'),
	'consent.events.get': plaidSchemaEntry('consent.events.get'),
	'cra.checkReport.create': plaidSchemaEntry('cra.checkReport.create'),
	'cra.checkReportBaseReport.get': plaidSchemaEntry(
		'cra.checkReportBaseReport.get',
	),
	'cra.checkReportIncomeInsights.get': plaidSchemaEntry(
		'cra.checkReportIncomeInsights.get',
	),
	'cra.report.create': plaidSchemaEntry('cra.report.create'),
	'cra.report.get': plaidSchemaEntry('cra.report.get'),
	'cra.servicingSubscription.create': plaidSchemaEntry(
		'cra.servicingSubscription.create',
	),
	'cra.servicingSubscription.delete': plaidSchemaEntry(
		'cra.servicingSubscription.delete',
	),
	'cra.servicingSubscription.get': plaidSchemaEntry(
		'cra.servicingSubscription.get',
	),
	'cra.servicingSubscription.list': plaidSchemaEntry(
		'cra.servicingSubscription.list',
	),
	'cra.servicingSubscription.update': plaidSchemaEntry(
		'cra.servicingSubscription.update',
	),
	'credit.bankIncome.get': plaidSchemaEntry('credit.bankIncome.get'),
	'credit.bankIncomePdf.get': plaidSchemaEntry('credit.bankIncomePdf.get'),
	'credit.bankStatementsUploads.get': plaidSchemaEntry(
		'credit.bankStatementsUploads.get',
	),
	'credit.employment.get': plaidSchemaEntry('credit.employment.get'),
	'credit.payrollIncome.get': plaidSchemaEntry('credit.payrollIncome.get'),
	'credit.payrollIncome.refresh': plaidSchemaEntry(
		'credit.payrollIncome.refresh',
	),
	'credit.payrollIncomeParsingConfig.update': plaidSchemaEntry(
		'credit.payrollIncomeParsingConfig.update',
	),
	'credit.payrollIncomeRiskSignals.get': plaidSchemaEntry(
		'credit.payrollIncomeRiskSignals.get',
	),
	'credit.relay.create': plaidSchemaEntry('credit.relay.create'),
	'credit.relay.get': plaidSchemaEntry('credit.relay.get'),
	'credit.relay.refresh': plaidSchemaEntry('credit.relay.refresh'),
	'credit.relay.remove': plaidSchemaEntry('credit.relay.remove'),
	'credit.sessions.get': plaidSchemaEntry('credit.sessions.get'),
	'dashboardUser.get': plaidSchemaEntry('dashboardUser.get'),
	'dashboardUser.list': plaidSchemaEntry('dashboardUser.list'),
	'identity.documentsUploads.get': plaidSchemaEntry(
		'identity.documentsUploads.get',
	),
	'identity.get': plaidSchemaEntry('identity.get'),
	'identity.listMatches': plaidSchemaEntry('identity.listMatches'),
	'identity.match': plaidSchemaEntry('identity.match'),
	'identityVerification.create': plaidSchemaEntry(
		'identityVerification.create',
	),
	'identityVerification.get': plaidSchemaEntry('identityVerification.get'),
	'identityVerification.list': plaidSchemaEntry('identityVerification.list'),
	'identityVerification.retry': plaidSchemaEntry('identityVerification.retry'),
	'institutions.getById': plaidSchemaEntry('institutions.getById'),
	'institutions.list': plaidSchemaEntry('institutions.list'),
	'institutions.search': plaidSchemaEntry('institutions.search'),
	'investments.auth.get': plaidSchemaEntry('investments.auth.get'),
	'investments.holdings.get': plaidSchemaEntry('investments.holdings.get'),
	'investments.refresh': plaidSchemaEntry('investments.refresh'),
	'investments.transactions.get': plaidSchemaEntry(
		'investments.transactions.get',
	),
	'item.accessToken.invalidate': plaidSchemaEntry(
		'item.accessToken.invalidate',
	),
	'item.get': plaidSchemaEntry('item.get'),
	'item.publicToken.exchange': plaidSchemaEntry('item.publicToken.exchange'),
	'item.remove': plaidSchemaEntry('item.remove'),
	'item.webhook.update': plaidSchemaEntry('item.webhook.update'),
	'liabilities.get': plaidSchemaEntry('liabilities.get'),
	'link.token.create': plaidSchemaEntry('link.token.create'),
	'link.token.get': plaidSchemaEntry('link.token.get'),
	'oauth.introspect': plaidSchemaEntry('oauth.introspect'),
	'oauth.revoke': plaidSchemaEntry('oauth.revoke'),
	'oauth.token': plaidSchemaEntry('oauth.token'),
	'paymentInitiation.consent.create': plaidSchemaEntry(
		'paymentInitiation.consent.create',
	),
	'paymentInitiation.consent.get': plaidSchemaEntry(
		'paymentInitiation.consent.get',
	),
	'paymentInitiation.consent.revoke': plaidSchemaEntry(
		'paymentInitiation.consent.revoke',
	),
	'paymentInitiation.consentPayment.execute': plaidSchemaEntry(
		'paymentInitiation.consentPayment.execute',
	),
	'paymentInitiation.payment.create': plaidSchemaEntry(
		'paymentInitiation.payment.create',
	),
	'paymentInitiation.payment.get': plaidSchemaEntry(
		'paymentInitiation.payment.get',
	),
	'paymentInitiation.payment.list': plaidSchemaEntry(
		'paymentInitiation.payment.list',
	),
	'paymentInitiation.payment.reverse': plaidSchemaEntry(
		'paymentInitiation.payment.reverse',
	),
	'paymentInitiation.recipient.create': plaidSchemaEntry(
		'paymentInitiation.recipient.create',
	),
	'paymentInitiation.recipient.get': plaidSchemaEntry(
		'paymentInitiation.recipient.get',
	),
	'paymentInitiation.recipient.list': plaidSchemaEntry(
		'paymentInitiation.recipient.list',
	),
	'processor.stripeBankAccountToken.create': plaidSchemaEntry(
		'processor.stripeBankAccountToken.create',
	),
	'processor.token.create': plaidSchemaEntry('processor.token.create'),
	'processor.tokenPermissions.get': plaidSchemaEntry(
		'processor.tokenPermissions.get',
	),
	'processor.tokenPermissions.set': plaidSchemaEntry(
		'processor.tokenPermissions.set',
	),
	'processor.tokenWebhook.update': plaidSchemaEntry(
		'processor.tokenWebhook.update',
	),
	'sandbox.craCashflowUpdates.update': plaidSchemaEntry(
		'sandbox.craCashflowUpdates.update',
	),
	'sandbox.craServicing.simulate': plaidSchemaEntry(
		'sandbox.craServicing.simulate',
	),
	'sandbox.income.fireWebhook': plaidSchemaEntry('sandbox.income.fireWebhook'),
	'sandbox.item.fireWebhook': plaidSchemaEntry('sandbox.item.fireWebhook'),
	'sandbox.item.resetLogin': plaidSchemaEntry('sandbox.item.resetLogin'),
	'sandbox.item.setVerificationStatus': plaidSchemaEntry(
		'sandbox.item.setVerificationStatus',
	),
	'sandbox.payment.simulate': plaidSchemaEntry('sandbox.payment.simulate'),
	'sandbox.processorToken.create': plaidSchemaEntry(
		'sandbox.processorToken.create',
	),
	'sandbox.publicToken.create': plaidSchemaEntry('sandbox.publicToken.create'),
	'sandbox.transactions.create': plaidSchemaEntry(
		'sandbox.transactions.create',
	),
	'sandbox.transfer.fireWebhook': plaidSchemaEntry(
		'sandbox.transfer.fireWebhook',
	),
	'sandbox.transfer.simulate': plaidSchemaEntry('sandbox.transfer.simulate'),
	'sandbox.transferLedger.simulateAvailable': plaidSchemaEntry(
		'sandbox.transferLedger.simulateAvailable',
	),
	'sandbox.transferLedgerDeposit.simulate': plaidSchemaEntry(
		'sandbox.transferLedgerDeposit.simulate',
	),
	'sandbox.transferLedgerWithdraw.simulate': plaidSchemaEntry(
		'sandbox.transferLedgerWithdraw.simulate',
	),
	'sandbox.transferRefund.simulate': plaidSchemaEntry(
		'sandbox.transferRefund.simulate',
	),
	'sandbox.transferTestClock.advance': plaidSchemaEntry(
		'sandbox.transferTestClock.advance',
	),
	'sandbox.transferTestClock.create': plaidSchemaEntry(
		'sandbox.transferTestClock.create',
	),
	'sandbox.transferTestClock.get': plaidSchemaEntry(
		'sandbox.transferTestClock.get',
	),
	'sandbox.transferTestClock.list': plaidSchemaEntry(
		'sandbox.transferTestClock.list',
	),
	'sandbox.user.fireWebhook': plaidSchemaEntry('sandbox.user.fireWebhook'),
	'sandbox.user.resetLogin': plaidSchemaEntry('sandbox.user.resetLogin'),
	'session.token.create': plaidSchemaEntry('session.token.create'),
	'signal.decision.report': plaidSchemaEntry('signal.decision.report'),
	'signal.evaluate': plaidSchemaEntry('signal.evaluate'),
	'signal.prepare': plaidSchemaEntry('signal.prepare'),
	'signal.return.report': plaidSchemaEntry('signal.return.report'),
	'statements.download': plaidSchemaEntry('statements.download'),
	'statements.list': plaidSchemaEntry('statements.list'),
	'statements.refresh': plaidSchemaEntry('statements.refresh'),
	'transactions.enrich': plaidSchemaEntry('transactions.enrich'),
	'transactions.get': plaidSchemaEntry('transactions.get'),
	'transactions.recurring.get': plaidSchemaEntry('transactions.recurring.get'),
	'transactions.refresh': plaidSchemaEntry('transactions.refresh'),
	'transactions.sync': plaidSchemaEntry('transactions.sync'),
	'transfer.authorization.cancel': plaidSchemaEntry(
		'transfer.authorization.cancel',
	),
	'transfer.authorization.create': plaidSchemaEntry(
		'transfer.authorization.create',
	),
	'transfer.cancel': plaidSchemaEntry('transfer.cancel'),
	'transfer.capabilities.get': plaidSchemaEntry('transfer.capabilities.get'),
	'transfer.configuration.get': plaidSchemaEntry('transfer.configuration.get'),
	'transfer.create': plaidSchemaEntry('transfer.create'),
	'transfer.event.list': plaidSchemaEntry('transfer.event.list'),
	'transfer.event.sync': plaidSchemaEntry('transfer.event.sync'),
	'transfer.get': plaidSchemaEntry('transfer.get'),
	'transfer.intent.create': plaidSchemaEntry('transfer.intent.create'),
	'transfer.intent.get': plaidSchemaEntry('transfer.intent.get'),
	'transfer.ledger.deposit': plaidSchemaEntry('transfer.ledger.deposit'),
	'transfer.ledger.distribute': plaidSchemaEntry('transfer.ledger.distribute'),
	'transfer.ledger.get': plaidSchemaEntry('transfer.ledger.get'),
	'transfer.ledger.withdraw': plaidSchemaEntry('transfer.ledger.withdraw'),
	'transfer.ledgerEvent.list': plaidSchemaEntry('transfer.ledgerEvent.list'),
	'transfer.list': plaidSchemaEntry('transfer.list'),
	'transfer.metrics.get': plaidSchemaEntry('transfer.metrics.get'),
	'transfer.migrateAccount': plaidSchemaEntry('transfer.migrateAccount'),
	'transfer.originator.get': plaidSchemaEntry('transfer.originator.get'),
	'transfer.originator.list': plaidSchemaEntry('transfer.originator.list'),
	'transfer.originatorFundingAccount.create': plaidSchemaEntry(
		'transfer.originatorFundingAccount.create',
	),
	'transfer.platformOriginator.create': plaidSchemaEntry(
		'transfer.platformOriginator.create',
	),
	'transfer.platformPerson.create': plaidSchemaEntry(
		'transfer.platformPerson.create',
	),
	'transfer.platformRequirement.submit': plaidSchemaEntry(
		'transfer.platformRequirement.submit',
	),
	'transfer.recurring.cancel': plaidSchemaEntry('transfer.recurring.cancel'),
	'transfer.recurring.create': plaidSchemaEntry('transfer.recurring.create'),
	'transfer.recurring.get': plaidSchemaEntry('transfer.recurring.get'),
	'transfer.recurring.list': plaidSchemaEntry('transfer.recurring.list'),
	'transfer.refund.cancel': plaidSchemaEntry('transfer.refund.cancel'),
	'transfer.refund.create': plaidSchemaEntry('transfer.refund.create'),
	'transfer.refund.get': plaidSchemaEntry('transfer.refund.get'),
	'transfer.sweep.get': plaidSchemaEntry('transfer.sweep.get'),
	'transfer.sweep.list': plaidSchemaEntry('transfer.sweep.list'),
	'user.create': plaidSchemaEntry('user.create'),
	'user.get': plaidSchemaEntry('user.get'),
	'user.items.associate': plaidSchemaEntry('user.items.associate'),
	'user.items.get': plaidSchemaEntry('user.items.get'),
	'user.items.remove': plaidSchemaEntry('user.items.remove'),
	'user.products.terminate': plaidSchemaEntry('user.products.terminate'),
	'user.transferLimits.get': plaidSchemaEntry('user.transferLimits.get'),
	'user.update': plaidSchemaEntry('user.update'),
	'userAccount.session.get': plaidSchemaEntry('userAccount.session.get'),
	'wallet.create': plaidSchemaEntry('wallet.create'),
	'wallet.get': plaidSchemaEntry('wallet.get'),
	'wallet.list': plaidSchemaEntry('wallet.list'),
	'wallet.transaction.execute': plaidSchemaEntry('wallet.transaction.execute'),
	'wallet.transaction.get': plaidSchemaEntry('wallet.transaction.get'),
	'wallet.transaction.list': plaidSchemaEntry('wallet.transaction.list'),
	'watchlistScreening.entity.create': plaidSchemaEntry(
		'watchlistScreening.entity.create',
	),
	'watchlistScreening.entity.get': plaidSchemaEntry(
		'watchlistScreening.entity.get',
	),
	'watchlistScreening.entity.list': plaidSchemaEntry(
		'watchlistScreening.entity.list',
	),
	'watchlistScreening.entity.update': plaidSchemaEntry(
		'watchlistScreening.entity.update',
	),
	'watchlistScreening.entityHistory.list': plaidSchemaEntry(
		'watchlistScreening.entityHistory.list',
	),
	'watchlistScreening.entityHit.list': plaidSchemaEntry(
		'watchlistScreening.entityHit.list',
	),
	'watchlistScreening.entityProgram.get': plaidSchemaEntry(
		'watchlistScreening.entityProgram.get',
	),
	'watchlistScreening.entityProgram.list': plaidSchemaEntry(
		'watchlistScreening.entityProgram.list',
	),
	'watchlistScreening.entityReview.create': plaidSchemaEntry(
		'watchlistScreening.entityReview.create',
	),
	'watchlistScreening.entityReview.list': plaidSchemaEntry(
		'watchlistScreening.entityReview.list',
	),
	'watchlistScreening.individual.create': plaidSchemaEntry(
		'watchlistScreening.individual.create',
	),
	'watchlistScreening.individual.get': plaidSchemaEntry(
		'watchlistScreening.individual.get',
	),
	'watchlistScreening.individual.list': plaidSchemaEntry(
		'watchlistScreening.individual.list',
	),
	'watchlistScreening.individual.update': plaidSchemaEntry(
		'watchlistScreening.individual.update',
	),
	'watchlistScreening.individualHistory.list': plaidSchemaEntry(
		'watchlistScreening.individualHistory.list',
	),
	'watchlistScreening.individualHit.list': plaidSchemaEntry(
		'watchlistScreening.individualHit.list',
	),
	'watchlistScreening.individualProgram.get': plaidSchemaEntry(
		'watchlistScreening.individualProgram.get',
	),
	'watchlistScreening.individualProgram.list': plaidSchemaEntry(
		'watchlistScreening.individualProgram.list',
	),
	'watchlistScreening.individualReview.create': plaidSchemaEntry(
		'watchlistScreening.individualReview.create',
	),
	'watchlistScreening.individualReview.list': plaidSchemaEntry(
		'watchlistScreening.individualReview.list',
	),
	'webhookVerificationKey.get': plaidSchemaEntry('webhookVerificationKey.get'),
} satisfies RequiredPluginEndpointSchemas<typeof plaidEndpointsNested>;

export const plaidEndpointMeta = {
	'accounts.balance.get': {
		riskLevel: 'read',
		description: 'Retrieve real-time balance data.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve accounts (POST /accounts/get).',
	},
	'assetReport.auditCopy.create': {
		riskLevel: 'destructive',
		description: 'Create Asset Report Audit Copy.',
	},
	'assetReport.auditCopy.remove': {
		riskLevel: 'destructive',
		description: 'Remove Asset Report Audit Copy.',
	},
	'assetReport.create': {
		riskLevel: 'destructive',
		description: 'Create an Asset Report.',
	},
	'assetReport.filter': {
		riskLevel: 'read',
		description: 'Filter Asset Report (POST /asset_report/filter).',
	},
	'assetReport.get': {
		riskLevel: 'read',
		description: 'Retrieve an Asset Report.',
	},
	'assetReport.pdf.get': {
		riskLevel: 'read',
		description: 'Retrieve a PDF Asset Report.',
	},
	'assetReport.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh an Asset Report.',
	},
	'assetReport.remove': {
		riskLevel: 'destructive',
		description: 'Delete an Asset Report.',
	},
	'auth.get': {
		riskLevel: 'destructive',
		description: 'Retrieve auth data (POST /auth/get).',
	},
	'auth.verify': {
		riskLevel: 'read',
		description: 'Verify auth data (POST /auth/verify).',
	},
	'bankTransfer.event.list': {
		riskLevel: 'read',
		description: 'List bank transfer events.',
	},
	'bankTransfer.event.sync': {
		riskLevel: 'read',
		description: 'Sync bank transfer events.',
	},
	'beta.webhookEvents.list': {
		riskLevel: 'read',
		description: 'List webhook events (POST /beta/webhook_events/list).',
	},
	'consent.events.get': {
		riskLevel: 'read',
		description: 'List a historical log of item consent events.',
	},
	'cra.checkReport.create': {
		riskLevel: 'destructive',
		description: 'Refresh or create a Consumer Report.',
	},
	'cra.checkReportBaseReport.get': {
		riskLevel: 'read',
		description: 'Retrieve a Base Report.',
	},
	'cra.checkReportIncomeInsights.get': {
		riskLevel: 'read',
		description: "Retrieve income insights from your user's banks.",
	},
	'cra.report.create': {
		riskLevel: 'destructive',
		description: 'Generate an updated Consumer Report for your user.',
	},
	'cra.report.get': {
		riskLevel: 'read',
		description: 'Retrieve a Consumer Report for your user.',
	},
	'cra.servicingSubscription.create': {
		riskLevel: 'destructive',
		description: 'Create a CRA servicing subscription.',
	},
	'cra.servicingSubscription.delete': {
		riskLevel: 'destructive',
		description: 'Delete a CRA servicing subscription.',
	},
	'cra.servicingSubscription.get': {
		riskLevel: 'read',
		description: 'Get a CRA servicing subscription.',
	},
	'cra.servicingSubscription.list': {
		riskLevel: 'read',
		description: "List a user's CRA servicing subscriptions.",
	},
	'cra.servicingSubscription.update': {
		riskLevel: 'write',
		description: 'Update a CRA servicing subscription.',
	},
	'credit.bankIncome.get': {
		riskLevel: 'read',
		description:
			'Retrieve information from the bank accounts used for income verification.',
	},
	'credit.bankIncomePdf.get': {
		riskLevel: 'read',
		description:
			'Retrieve information from the bank accounts used for income verification in PDF format.',
	},
	'credit.bankStatementsUploads.get': {
		riskLevel: 'read',
		description: "Retrieve data for a user's uploaded bank statements.",
	},
	'credit.employment.get': {
		riskLevel: 'read',
		description:
			"Retrieve a summary of an individual's employment information.",
	},
	'credit.payrollIncome.get': {
		riskLevel: 'read',
		description: "Retrieve a user's payroll information.",
	},
	'credit.payrollIncome.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh a digital payroll income verification.',
	},
	'credit.payrollIncomeParsingConfig.update': {
		riskLevel: 'write',
		description:
			'Update the parsing configuration for a document income verification.',
	},
	'credit.payrollIncomeRiskSignals.get': {
		riskLevel: 'read',
		description:
			"Retrieve fraud insights for a user's manually uploaded document(s).",
	},
	'credit.relay.create': {
		riskLevel: 'destructive',
		description:
			'Create a relay token to share an Asset Report with a partner client.',
	},
	'credit.relay.get': {
		riskLevel: 'read',
		description:
			'Retrieve the reports associated with a relay token that was shared with you.',
	},
	'credit.relay.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh a report of a relay token.',
	},
	'credit.relay.remove': {
		riskLevel: 'destructive',
		description: 'Remove relay token (POST /credit/relay/remove).',
	},
	'credit.sessions.get': {
		riskLevel: 'read',
		description: 'Retrieve Link sessions for your user.',
	},
	'dashboardUser.get': {
		riskLevel: 'read',
		description: 'Retrieve a Dashboard user.',
	},
	'dashboardUser.list': {
		riskLevel: 'read',
		description: 'List Dashboard users.',
	},
	'identity.documentsUploads.get': {
		riskLevel: 'read',
		description: 'Returns uploaded document identity.',
	},
	'identity.get': {
		riskLevel: 'read',
		description: 'Retrieve identity data.',
	},
	'identity.listMatches': {
		riskLevel: 'read',
		description: 'List Link Identity Match attempts.',
	},
	'identity.match': {
		riskLevel: 'read',
		description: 'Retrieve identity match score.',
	},
	'identityVerification.create': {
		riskLevel: 'destructive',
		description: 'Create a new Identity Verification.',
	},
	'identityVerification.get': {
		riskLevel: 'read',
		description: 'Retrieve Identity Verification.',
	},
	'identityVerification.list': {
		riskLevel: 'read',
		description: 'List Identity Verifications.',
	},
	'identityVerification.retry': {
		riskLevel: 'destructive',
		description: 'Retry an Identity Verification.',
	},
	'institutions.getById': {
		riskLevel: 'read',
		description: 'Get details of an institution.',
	},
	'institutions.list': {
		riskLevel: 'read',
		description: 'Get details of all supported institutions.',
	},
	'institutions.search': {
		riskLevel: 'read',
		description: 'Search institutions (POST /institutions/search).',
	},
	'investments.auth.get': {
		riskLevel: 'read',
		description: 'Get data needed to authorize an investments transfer.',
	},
	'investments.holdings.get': {
		riskLevel: 'read',
		description: 'Get Investment holdings.',
	},
	'investments.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh investment data.',
	},
	'investments.transactions.get': {
		riskLevel: 'read',
		description: 'Get investment transactions.',
	},
	'item.accessToken.invalidate': {
		riskLevel: 'destructive',
		description: 'Invalidate access_token.',
	},
	'item.get': {
		riskLevel: 'read',
		description: 'Retrieve an Item (POST /item/get).',
	},
	'item.publicToken.exchange': {
		riskLevel: 'destructive',
		description: 'Exchange public token for an access token.',
	},
	'item.remove': {
		riskLevel: 'destructive',
		description: 'Remove an Item (POST /item/remove).',
	},
	'item.webhook.update': {
		riskLevel: 'write',
		description: 'Update Webhook URL (POST /item/webhook/update).',
	},
	'liabilities.get': {
		riskLevel: 'read',
		description: 'Retrieve Liabilities data.',
	},
	'link.token.create': {
		riskLevel: 'destructive',
		description: 'Create Link Token (POST /link/token/create).',
	},
	'link.token.get': {
		riskLevel: 'destructive',
		description: 'Get Link Token (POST /link/token/get).',
	},
	'oauth.introspect': {
		riskLevel: 'read',
		description: 'Get metadata about an OAuth token.',
	},
	'oauth.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke an OAuth token.',
	},
	'oauth.token': {
		riskLevel: 'destructive',
		description: 'Create or refresh an OAuth access token.',
	},
	'paymentInitiation.consent.create': {
		riskLevel: 'destructive',
		description: 'Create payment consent.',
	},
	'paymentInitiation.consent.get': {
		riskLevel: 'read',
		description: 'Get payment consent (POST /payment_initiation/consent/get).',
	},
	'paymentInitiation.consent.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke payment consent.',
	},
	'paymentInitiation.consentPayment.execute': {
		riskLevel: 'destructive',
		description: 'Execute a single payment using consent.',
	},
	'paymentInitiation.payment.create': {
		riskLevel: 'destructive',
		description: 'Create a payment (POST /payment_initiation/payment/create).',
	},
	'paymentInitiation.payment.get': {
		riskLevel: 'read',
		description: 'Get payment details (POST /payment_initiation/payment/get).',
	},
	'paymentInitiation.payment.list': {
		riskLevel: 'read',
		description: 'List payments (POST /payment_initiation/payment/list).',
	},
	'paymentInitiation.payment.reverse': {
		riskLevel: 'destructive',
		description: 'Reverse an existing payment.',
	},
	'paymentInitiation.recipient.create': {
		riskLevel: 'destructive',
		description: 'Create payment recipient.',
	},
	'paymentInitiation.recipient.get': {
		riskLevel: 'read',
		description: 'Get payment recipient.',
	},
	'paymentInitiation.recipient.list': {
		riskLevel: 'read',
		description: 'List payment recipients.',
	},
	'processor.stripeBankAccountToken.create': {
		riskLevel: 'destructive',
		description: 'Create Stripe bank account token.',
	},
	'processor.token.create': {
		riskLevel: 'destructive',
		description: 'Create processor token.',
	},
	'processor.tokenPermissions.get': {
		riskLevel: 'read',
		description: "Get a processor token's product permissions.",
	},
	'processor.tokenPermissions.set': {
		riskLevel: 'destructive',
		description: "Control a processor's access to products.",
	},
	'processor.tokenWebhook.update': {
		riskLevel: 'destructive',
		description: "Update a processor token's webhook URL.",
	},
	'sandbox.craCashflowUpdates.update': {
		riskLevel: 'write',
		description: 'Trigger an update for Cash Flow Updates.',
	},
	'sandbox.craServicing.simulate': {
		riskLevel: 'write',
		description: 'Simulate a CRA Servicing report.',
	},
	'sandbox.income.fireWebhook': {
		riskLevel: 'destructive',
		description: 'Manually fire an Income webhook.',
	},
	'sandbox.item.fireWebhook': {
		riskLevel: 'destructive',
		description: 'Fire a test webhook (POST /sandbox/item/fire_webhook).',
	},
	'sandbox.item.resetLogin': {
		riskLevel: 'destructive',
		description: 'Force a Sandbox Item into an error state.',
	},
	'sandbox.item.setVerificationStatus': {
		riskLevel: 'read',
		description: 'Set verification status for Sandbox account.',
	},
	'sandbox.payment.simulate': {
		riskLevel: 'write',
		description: 'Simulate a payment event in Sandbox.',
	},
	'sandbox.processorToken.create': {
		riskLevel: 'destructive',
		description: 'Create a test Item and processor token.',
	},
	'sandbox.publicToken.create': {
		riskLevel: 'destructive',
		description: 'Create a test Item (POST /sandbox/public_token/create).',
	},
	'sandbox.transactions.create': {
		riskLevel: 'write',
		description: 'Create sandbox transactions.',
	},
	'sandbox.transfer.fireWebhook': {
		riskLevel: 'destructive',
		description: 'Manually fire a Transfer webhook.',
	},
	'sandbox.transfer.simulate': {
		riskLevel: 'write',
		description: 'Simulate a transfer event in Sandbox.',
	},
	'sandbox.transferLedger.simulateAvailable': {
		riskLevel: 'read',
		description: 'Simulate converting pending balance to available balance.',
	},
	'sandbox.transferLedgerDeposit.simulate': {
		riskLevel: 'write',
		description: 'Simulate a ledger deposit event in Sandbox.',
	},
	'sandbox.transferLedgerWithdraw.simulate': {
		riskLevel: 'write',
		description: 'Simulate a ledger withdraw event in Sandbox.',
	},
	'sandbox.transferRefund.simulate': {
		riskLevel: 'write',
		description: 'Simulate a refund event in Sandbox.',
	},
	'sandbox.transferTestClock.advance': {
		riskLevel: 'read',
		description: 'Advance a test clock.',
	},
	'sandbox.transferTestClock.create': {
		riskLevel: 'write',
		description:
			'Create a test clock (POST /sandbox/transfer/test_clock/create).',
	},
	'sandbox.transferTestClock.get': {
		riskLevel: 'read',
		description: 'Get a test clock (POST /sandbox/transfer/test_clock/get).',
	},
	'sandbox.transferTestClock.list': {
		riskLevel: 'read',
		description: 'List test clocks (POST /sandbox/transfer/test_clock/list).',
	},
	'sandbox.user.fireWebhook': {
		riskLevel: 'destructive',
		description: 'Fire a test user webhook.',
	},
	'sandbox.user.resetLogin': {
		riskLevel: 'destructive',
		description: 'Force item(s) for a Sandbox User into an error state.',
	},
	'session.token.create': {
		riskLevel: 'destructive',
		description: 'Create a Link token for Layer.',
	},
	'signal.decision.report': {
		riskLevel: 'write',
		description: 'Report whether you initiated an ACH transaction.',
	},
	'signal.evaluate': {
		riskLevel: 'read',
		description: 'Evaluate a planned ACH transaction.',
	},
	'signal.prepare': {
		riskLevel: 'write',
		description: 'Opt-in an Item to Signal Transaction Scores.',
	},
	'signal.return.report': {
		riskLevel: 'write',
		description: 'Report a return for an ACH transaction.',
	},
	'statements.download': {
		riskLevel: 'read',
		description: 'Retrieve a single statement.',
	},
	'statements.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all statements associated with an Item.',
	},
	'statements.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh statements data.',
	},
	'transactions.enrich': {
		riskLevel: 'read',
		description: 'Enrich locally-held transaction data.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description: 'Get transaction data.',
	},
	'transactions.recurring.get': {
		riskLevel: 'read',
		description: 'Fetch recurring transaction streams.',
	},
	'transactions.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh transaction data.',
	},
	'transactions.sync': {
		riskLevel: 'read',
		description: 'Get incremental transaction updates on an Item.',
	},
	'transfer.authorization.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a transfer authorization.',
	},
	'transfer.authorization.create': {
		riskLevel: 'destructive',
		description: 'Create a transfer authorization.',
	},
	'transfer.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a transfer (POST /transfer/cancel).',
	},
	'transfer.capabilities.get': {
		riskLevel: 'read',
		description: 'Get RTP eligibility information of a transfer.',
	},
	'transfer.configuration.get': {
		riskLevel: 'read',
		description: 'Get transfer product configuration.',
	},
	'transfer.create': {
		riskLevel: 'destructive',
		description: 'Create a transfer (POST /transfer/create).',
	},
	'transfer.event.list': {
		riskLevel: 'read',
		description: 'List transfer events.',
	},
	'transfer.event.sync': {
		riskLevel: 'read',
		description: 'Sync transfer events.',
	},
	'transfer.get': {
		riskLevel: 'read',
		description: 'Retrieve a transfer (POST /transfer/get).',
	},
	'transfer.intent.create': {
		riskLevel: 'destructive',
		description: 'Create a transfer intent object to invoke the Transfer UI.',
	},
	'transfer.intent.get': {
		riskLevel: 'read',
		description: 'Retrieve more information about a transfer intent.',
	},
	'transfer.ledger.deposit': {
		riskLevel: 'destructive',
		description: 'Deposit funds into a Plaid Ledger balance.',
	},
	'transfer.ledger.distribute': {
		riskLevel: 'destructive',
		description: 'Move available balance between ledgers.',
	},
	'transfer.ledger.get': {
		riskLevel: 'read',
		description: 'Retrieve Plaid Ledger balance.',
	},
	'transfer.ledger.withdraw': {
		riskLevel: 'destructive',
		description: 'Withdraw funds from a Plaid Ledger balance.',
	},
	'transfer.ledgerEvent.list': {
		riskLevel: 'read',
		description: 'List transfer ledger events.',
	},
	'transfer.list': {
		riskLevel: 'read',
		description: 'List transfers (POST /transfer/list).',
	},
	'transfer.metrics.get': {
		riskLevel: 'read',
		description: 'Get transfer product usage metrics.',
	},
	'transfer.migrateAccount': {
		riskLevel: 'destructive',
		description: 'Migrate account into Transfers.',
	},
	'transfer.originator.get': {
		riskLevel: 'read',
		description: "Get status of an originator's onboarding.",
	},
	'transfer.originator.list': {
		riskLevel: 'read',
		description: "Get status of all originators' onboarding.",
	},
	'transfer.originatorFundingAccount.create': {
		riskLevel: 'destructive',
		description: 'Create a new funding account for an originator.',
	},
	'transfer.platformOriginator.create': {
		riskLevel: 'destructive',
		description: 'Create an originator for Transfer for Platforms customers.',
	},
	'transfer.platformPerson.create': {
		riskLevel: 'destructive',
		description: 'Create a person associated with an originator.',
	},
	'transfer.platformRequirement.submit': {
		riskLevel: 'destructive',
		description:
			'Submit additional onboarding information on behalf of an originator.',
	},
	'transfer.recurring.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a recurring transfer.',
	},
	'transfer.recurring.create': {
		riskLevel: 'destructive',
		description: 'Create a recurring transfer.',
	},
	'transfer.recurring.get': {
		riskLevel: 'read',
		description: 'Retrieve a recurring transfer.',
	},
	'transfer.recurring.list': {
		riskLevel: 'read',
		description: 'List recurring transfers.',
	},
	'transfer.refund.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a refund (POST /transfer/refund/cancel).',
	},
	'transfer.refund.create': {
		riskLevel: 'destructive',
		description: 'Create a refund (POST /transfer/refund/create).',
	},
	'transfer.refund.get': {
		riskLevel: 'read',
		description: 'Retrieve a refund (POST /transfer/refund/get).',
	},
	'transfer.sweep.get': {
		riskLevel: 'read',
		description: 'Retrieve a sweep (POST /transfer/sweep/get).',
	},
	'transfer.sweep.list': {
		riskLevel: 'read',
		description: 'List sweeps (POST /transfer/sweep/list).',
	},
	'user.create': {
		riskLevel: 'write',
		description: 'Create user (POST /user/create).',
	},
	'user.get': {
		riskLevel: 'read',
		description: 'Retrieve user identity and information.',
	},
	'user.items.associate': {
		riskLevel: 'write',
		description: 'Associate Items to a User.',
	},
	'user.items.get': {
		riskLevel: 'read',
		description: 'Get Items associated with a User.',
	},
	'user.items.remove': {
		riskLevel: 'destructive',
		description: 'Remove Items from a User.',
	},
	'user.products.terminate': {
		riskLevel: 'destructive',
		description: 'Terminate products for a user.',
	},
	'user.transferLimits.get': {
		riskLevel: 'read',
		description: "Retrieve a user's transfer limits.",
	},
	'user.update': {
		riskLevel: 'write',
		description: 'Update user information.',
	},
	'userAccount.session.get': {
		riskLevel: 'read',
		description: 'Retrieve User Account.',
	},
	'wallet.create': {
		riskLevel: 'destructive',
		description: 'Create an e-wallet (POST /wallet/create).',
	},
	'wallet.get': {
		riskLevel: 'read',
		description: 'Fetch an e-wallet (POST /wallet/get).',
	},
	'wallet.list': {
		riskLevel: 'read',
		description: 'Fetch a list of e-wallets.',
	},
	'wallet.transaction.execute': {
		riskLevel: 'destructive',
		description: 'Execute a transaction using an e-wallet.',
	},
	'wallet.transaction.get': {
		riskLevel: 'read',
		description: 'Fetch an e-wallet transaction.',
	},
	'wallet.transaction.list': {
		riskLevel: 'read',
		description: 'List e-wallet transactions.',
	},
	'watchlistScreening.entity.create': {
		riskLevel: 'write',
		description: 'Create a watchlist screening for an entity.',
	},
	'watchlistScreening.entity.get': {
		riskLevel: 'read',
		description: 'Get an entity screening.',
	},
	'watchlistScreening.entity.list': {
		riskLevel: 'read',
		description: 'List entity watchlist screenings.',
	},
	'watchlistScreening.entity.update': {
		riskLevel: 'write',
		description: 'Update an entity screening.',
	},
	'watchlistScreening.entityHistory.list': {
		riskLevel: 'read',
		description: 'List history for entity watchlist screenings.',
	},
	'watchlistScreening.entityHit.list': {
		riskLevel: 'read',
		description: 'List hits for entity watchlist screenings.',
	},
	'watchlistScreening.entityProgram.get': {
		riskLevel: 'read',
		description: 'Get entity watchlist screening program.',
	},
	'watchlistScreening.entityProgram.list': {
		riskLevel: 'read',
		description: 'List entity watchlist screening programs.',
	},
	'watchlistScreening.entityReview.create': {
		riskLevel: 'write',
		description: 'Create a review for an entity watchlist screening.',
	},
	'watchlistScreening.entityReview.list': {
		riskLevel: 'read',
		description: 'List reviews for entity watchlist screenings.',
	},
	'watchlistScreening.individual.create': {
		riskLevel: 'write',
		description: 'Create a watchlist screening for a person.',
	},
	'watchlistScreening.individual.get': {
		riskLevel: 'read',
		description: 'Retrieve an individual watchlist screening.',
	},
	'watchlistScreening.individual.list': {
		riskLevel: 'read',
		description: 'List Individual Watchlist Screenings.',
	},
	'watchlistScreening.individual.update': {
		riskLevel: 'write',
		description: 'Update individual watchlist screening.',
	},
	'watchlistScreening.individualHistory.list': {
		riskLevel: 'read',
		description: 'List history for individual watchlist screenings.',
	},
	'watchlistScreening.individualHit.list': {
		riskLevel: 'read',
		description: 'List hits for individual watchlist screening.',
	},
	'watchlistScreening.individualProgram.get': {
		riskLevel: 'read',
		description: 'Get individual watchlist screening program.',
	},
	'watchlistScreening.individualProgram.list': {
		riskLevel: 'read',
		description: 'List individual watchlist screening programs.',
	},
	'watchlistScreening.individualReview.create': {
		riskLevel: 'write',
		description: 'Create a review for an individual watchlist screening.',
	},
	'watchlistScreening.individualReview.list': {
		riskLevel: 'read',
		description: 'List reviews for individual watchlist screenings.',
	},
	'webhookVerificationKey.get': {
		riskLevel: 'read',
		description: 'Get webhook verification key.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof plaidEndpointsNested>;
