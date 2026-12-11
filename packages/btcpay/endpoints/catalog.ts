// Generated with endpoints/operation-types.ts from BTCPay Server's OpenAPI spec:
// one entry per operation in btcpay-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { btcpaySchemaEntry } from './openapi-schema';
import { createBtcpayOperation as op } from './operations';

export const btcpayEndpointsNested = {
	apiKeys: {
		create: op('apiKeys.create'),
		createForUser: op('apiKeys.createForUser'),
		getCurrent: op('apiKeys.getCurrent'),
		revoke: op('apiKeys.revoke'),
		revokeCurrent: op('apiKeys.revokeCurrent'),
		revokeForUser: op('apiKeys.revokeForUser'),
	},
	apps: {
		createCrowdfund: op('apps.createCrowdfund'),
		createPointOfSale: op('apps.createPointOfSale'),
		delete: op('apps.delete'),
		deleteItemImage: op('apps.deleteItemImage'),
		get: op('apps.get'),
		getCrowdfund: op('apps.getCrowdfund'),
		getPointOfSale: op('apps.getPointOfSale'),
		getSales: op('apps.getSales'),
		getTopItems: op('apps.getTopItems'),
		list: op('apps.list'),
		listForStore: op('apps.listForStore'),
		updateCrowdfund: op('apps.updateCrowdfund'),
		updatePointOfSale: op('apps.updatePointOfSale'),
		uploadItemImage: op('apps.uploadItemImage'),
	},
	files: {
		delete: op('files.delete'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	invitations: {
		accept: op('invitations.accept'),
		decline: op('invitations.decline'),
		get: op('invitations.get'),
	},
	invoices: {
		activatePaymentMethod: op('invoices.activatePaymentMethod'),
		archive: op('invoices.archive'),
		create: op('invoices.create'),
		get: op('invoices.get'),
		getRefundTriggerData: op('invoices.getRefundTriggerData'),
		list: op('invoices.list'),
		listPaymentMethods: op('invoices.listPaymentMethods'),
		markStatus: op('invoices.markStatus'),
		refund: op('invoices.refund'),
		unarchive: op('invoices.unarchive'),
		update: op('invoices.update'),
	},
	lightningAddresses: {
		delete: op('lightningAddresses.delete'),
		get: op('lightningAddresses.get'),
		list: op('lightningAddresses.list'),
		upsert: op('lightningAddresses.upsert'),
	},
	notifications: {
		delete: op('notifications.delete'),
		get: op('notifications.get'),
		getSettings: op('notifications.getSettings'),
		list: op('notifications.list'),
		update: op('notifications.update'),
		updateSettings: op('notifications.updateSettings'),
	},
	offerings: {
		create: op('offerings.create'),
		createPlan: op('offerings.createPlan'),
		get: op('offerings.get'),
		getPlan: op('offerings.getPlan'),
		list: op('offerings.list'),
		update: op('offerings.update'),
		updatePlan: op('offerings.updatePlan'),
	},
	paymentMethods: {
		delete: op('paymentMethods.delete'),
		get: op('paymentMethods.get'),
		list: op('paymentMethods.list'),
		previewAddresses: op('paymentMethods.previewAddresses'),
		previewProposedAddresses: op('paymentMethods.previewProposedAddresses'),
		update: op('paymentMethods.update'),
	},
	paymentRequests: {
		archive: op('paymentRequests.archive'),
		create: op('paymentRequests.create'),
		createInvoice: op('paymentRequests.createInvoice'),
		get: op('paymentRequests.get'),
		list: op('paymentRequests.list'),
		update: op('paymentRequests.update'),
	},
	payoutProcessors: {
		getLightning: op('payoutProcessors.getLightning'),
		getOnChain: op('payoutProcessors.getOnChain'),
		list: op('payoutProcessors.list'),
		listForStore: op('payoutProcessors.listForStore'),
		listLightning: op('payoutProcessors.listLightning'),
		listOnChain: op('payoutProcessors.listOnChain'),
		remove: op('payoutProcessors.remove'),
		updateLightning: op('payoutProcessors.updateLightning'),
		updateOnChain: op('payoutProcessors.updateOnChain'),
		updateOnChainForStore: op('payoutProcessors.updateOnChainForStore'),
	},
	payouts: {
		approve: op('payouts.approve'),
		cancel: op('payouts.cancel'),
		create: op('payouts.create'),
		get: op('payouts.get'),
		list: op('payouts.list'),
		mark: op('payouts.mark'),
		markPaid: op('payouts.markPaid'),
	},
	planCheckouts: {
		create: op('planCheckouts.create'),
		get: op('planCheckouts.get'),
		proceed: op('planCheckouts.proceed'),
	},
	pullPayments: {
		archive: op('pullPayments.archive'),
		create: op('pullPayments.create'),
		createPayout: op('pullPayments.createPayout'),
		get: op('pullPayments.get'),
		getLnurl: op('pullPayments.getLnurl'),
		getPayout: op('pullPayments.getPayout'),
		list: op('pullPayments.list'),
		listPayouts: op('pullPayments.listPayouts'),
	},
	reports: {
		list: op('reports.list'),
		run: op('reports.run'),
	},
	server: {
		getEmailSettings: op('server.getEmailSettings'),
		getHealth: op('server.getHealth'),
		getInfo: op('server.getInfo'),
		listLanguages: op('server.listLanguages'),
		listPermissions: op('server.listPermissions'),
		listRateSources: op('server.listRateSources'),
		listRoles: op('server.listRoles'),
		updateEmailSettings: op('server.updateEmailSettings'),
	},
	serverLightning: {
		connectToNode: op('serverLightning.connectToNode'),
		createInvoice: op('serverLightning.createInvoice'),
		getBalance: op('serverLightning.getBalance'),
		getDepositAddress: op('serverLightning.getDepositAddress'),
		getHistogram: op('serverLightning.getHistogram'),
		getInfo: op('serverLightning.getInfo'),
		getInvoice: op('serverLightning.getInvoice'),
		getPayment: op('serverLightning.getPayment'),
		listChannels: op('serverLightning.listChannels'),
		listInvoices: op('serverLightning.listInvoices'),
		listPayments: op('serverLightning.listPayments'),
		openChannel: op('serverLightning.openChannel'),
		payInvoice: op('serverLightning.payInvoice'),
	},
	storeLightning: {
		connectToNode: op('storeLightning.connectToNode'),
		createInvoice: op('storeLightning.createInvoice'),
		getBalance: op('storeLightning.getBalance'),
		getDepositAddress: op('storeLightning.getDepositAddress'),
		getHistogram: op('storeLightning.getHistogram'),
		getInfo: op('storeLightning.getInfo'),
		getInvoice: op('storeLightning.getInvoice'),
		getPayment: op('storeLightning.getPayment'),
		listChannels: op('storeLightning.listChannels'),
		listInvoices: op('storeLightning.listInvoices'),
		listPayments: op('storeLightning.listPayments'),
		openChannel: op('storeLightning.openChannel'),
		payInvoice: op('storeLightning.payInvoice'),
	},
	storeUsers: {
		add: op('storeUsers.add'),
		cancelInvitation: op('storeUsers.cancelInvitation'),
		list: op('storeUsers.list'),
		listInvitations: op('storeUsers.listInvitations'),
		remove: op('storeUsers.remove'),
		resendInvitation: op('storeUsers.resendInvitation'),
		update: op('storeUsers.update'),
		updateRole: op('storeUsers.updateRole'),
	},
	stores: {
		create: op('stores.create'),
		delete: op('stores.delete'),
		deleteLogo: op('stores.deleteLogo'),
		get: op('stores.get'),
		getEmailSettings: op('stores.getEmailSettings'),
		getRateConfiguration: op('stores.getRateConfiguration'),
		getRates: op('stores.getRates'),
		list: op('stores.list'),
		listRoles: op('stores.listRoles'),
		previewRateConfiguration: op('stores.previewRateConfiguration'),
		sendEmail: op('stores.sendEmail'),
		update: op('stores.update'),
		updateEmailSettings: op('stores.updateEmailSettings'),
		updateRateConfiguration: op('stores.updateRateConfiguration'),
		uploadLogo: op('stores.uploadLogo'),
	},
	subscriberPortal: {
		createSession: op('subscriberPortal.createSession'),
		getSession: op('subscriberPortal.getSession'),
	},
	subscribers: {
		delete: op('subscribers.delete'),
		get: op('subscribers.get'),
		getCredit: op('subscribers.getCredit'),
		suspend: op('subscribers.suspend'),
		unsuspend: op('subscribers.unsuspend'),
		updateCredit: op('subscribers.updateCredit'),
		updateDates: op('subscribers.updateDates'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		deleteCurrent: op('users.deleteCurrent'),
		deleteCurrentPicture: op('users.deleteCurrentPicture'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		setApproval: op('users.setApproval'),
		setLock: op('users.setLock'),
		updateCurrent: op('users.updateCurrent'),
		uploadCurrentPicture: op('users.uploadCurrentPicture'),
	},
	wallet: {
		broadcastTransaction: op('wallet.broadcastTransaction'),
		createTransaction: op('wallet.createTransaction'),
		deleteObject: op('wallet.deleteObject'),
		deleteObjectLink: op('wallet.deleteObjectLink'),
		getAddress: op('wallet.getAddress'),
		getFeeRate: op('wallet.getFeeRate'),
		getHistogram: op('wallet.getHistogram'),
		getObject: op('wallet.getObject'),
		getOverview: op('wallet.getOverview'),
		getTransaction: op('wallet.getTransaction'),
		listObjects: op('wallet.listObjects'),
		listTransactions: op('wallet.listTransactions'),
		listUtxos: op('wallet.listUtxos'),
		unreserveAddress: op('wallet.unreserveAddress'),
		updateTransaction: op('wallet.updateTransaction'),
		upsertObject: op('wallet.upsertObject'),
		upsertObjectLink: op('wallet.upsertObjectLink'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getDelivery: op('webhooks.getDelivery'),
		getDeliveryRequest: op('webhooks.getDeliveryRequest'),
		list: op('webhooks.list'),
		listDeliveries: op('webhooks.listDeliveries'),
		redeliver: op('webhooks.redeliver'),
		update: op('webhooks.update'),
	},
} as const;

export const btcpayEndpointSchemas = {
	'apiKeys.create': btcpaySchemaEntry('apiKeys.create'),
	'apiKeys.createForUser': btcpaySchemaEntry('apiKeys.createForUser'),
	'apiKeys.getCurrent': btcpaySchemaEntry('apiKeys.getCurrent'),
	'apiKeys.revoke': btcpaySchemaEntry('apiKeys.revoke'),
	'apiKeys.revokeCurrent': btcpaySchemaEntry('apiKeys.revokeCurrent'),
	'apiKeys.revokeForUser': btcpaySchemaEntry('apiKeys.revokeForUser'),
	'apps.createCrowdfund': btcpaySchemaEntry('apps.createCrowdfund'),
	'apps.createPointOfSale': btcpaySchemaEntry('apps.createPointOfSale'),
	'apps.delete': btcpaySchemaEntry('apps.delete'),
	'apps.deleteItemImage': btcpaySchemaEntry('apps.deleteItemImage'),
	'apps.get': btcpaySchemaEntry('apps.get'),
	'apps.getCrowdfund': btcpaySchemaEntry('apps.getCrowdfund'),
	'apps.getPointOfSale': btcpaySchemaEntry('apps.getPointOfSale'),
	'apps.getSales': btcpaySchemaEntry('apps.getSales'),
	'apps.getTopItems': btcpaySchemaEntry('apps.getTopItems'),
	'apps.list': btcpaySchemaEntry('apps.list'),
	'apps.listForStore': btcpaySchemaEntry('apps.listForStore'),
	'apps.updateCrowdfund': btcpaySchemaEntry('apps.updateCrowdfund'),
	'apps.updatePointOfSale': btcpaySchemaEntry('apps.updatePointOfSale'),
	'apps.uploadItemImage': btcpaySchemaEntry('apps.uploadItemImage'),
	'files.delete': btcpaySchemaEntry('files.delete'),
	'files.get': btcpaySchemaEntry('files.get'),
	'files.list': btcpaySchemaEntry('files.list'),
	'files.upload': btcpaySchemaEntry('files.upload'),
	'invitations.accept': btcpaySchemaEntry('invitations.accept'),
	'invitations.decline': btcpaySchemaEntry('invitations.decline'),
	'invitations.get': btcpaySchemaEntry('invitations.get'),
	'invoices.activatePaymentMethod': btcpaySchemaEntry(
		'invoices.activatePaymentMethod',
	),
	'invoices.archive': btcpaySchemaEntry('invoices.archive'),
	'invoices.create': btcpaySchemaEntry('invoices.create'),
	'invoices.get': btcpaySchemaEntry('invoices.get'),
	'invoices.getRefundTriggerData': btcpaySchemaEntry(
		'invoices.getRefundTriggerData',
	),
	'invoices.list': btcpaySchemaEntry('invoices.list'),
	'invoices.listPaymentMethods': btcpaySchemaEntry(
		'invoices.listPaymentMethods',
	),
	'invoices.markStatus': btcpaySchemaEntry('invoices.markStatus'),
	'invoices.refund': btcpaySchemaEntry('invoices.refund'),
	'invoices.unarchive': btcpaySchemaEntry('invoices.unarchive'),
	'invoices.update': btcpaySchemaEntry('invoices.update'),
	'lightningAddresses.delete': btcpaySchemaEntry('lightningAddresses.delete'),
	'lightningAddresses.get': btcpaySchemaEntry('lightningAddresses.get'),
	'lightningAddresses.list': btcpaySchemaEntry('lightningAddresses.list'),
	'lightningAddresses.upsert': btcpaySchemaEntry('lightningAddresses.upsert'),
	'notifications.delete': btcpaySchemaEntry('notifications.delete'),
	'notifications.get': btcpaySchemaEntry('notifications.get'),
	'notifications.getSettings': btcpaySchemaEntry('notifications.getSettings'),
	'notifications.list': btcpaySchemaEntry('notifications.list'),
	'notifications.update': btcpaySchemaEntry('notifications.update'),
	'notifications.updateSettings': btcpaySchemaEntry(
		'notifications.updateSettings',
	),
	'offerings.create': btcpaySchemaEntry('offerings.create'),
	'offerings.createPlan': btcpaySchemaEntry('offerings.createPlan'),
	'offerings.get': btcpaySchemaEntry('offerings.get'),
	'offerings.getPlan': btcpaySchemaEntry('offerings.getPlan'),
	'offerings.list': btcpaySchemaEntry('offerings.list'),
	'offerings.update': btcpaySchemaEntry('offerings.update'),
	'offerings.updatePlan': btcpaySchemaEntry('offerings.updatePlan'),
	'paymentMethods.delete': btcpaySchemaEntry('paymentMethods.delete'),
	'paymentMethods.get': btcpaySchemaEntry('paymentMethods.get'),
	'paymentMethods.list': btcpaySchemaEntry('paymentMethods.list'),
	'paymentMethods.previewAddresses': btcpaySchemaEntry(
		'paymentMethods.previewAddresses',
	),
	'paymentMethods.previewProposedAddresses': btcpaySchemaEntry(
		'paymentMethods.previewProposedAddresses',
	),
	'paymentMethods.update': btcpaySchemaEntry('paymentMethods.update'),
	'paymentRequests.archive': btcpaySchemaEntry('paymentRequests.archive'),
	'paymentRequests.create': btcpaySchemaEntry('paymentRequests.create'),
	'paymentRequests.createInvoice': btcpaySchemaEntry(
		'paymentRequests.createInvoice',
	),
	'paymentRequests.get': btcpaySchemaEntry('paymentRequests.get'),
	'paymentRequests.list': btcpaySchemaEntry('paymentRequests.list'),
	'paymentRequests.update': btcpaySchemaEntry('paymentRequests.update'),
	'payoutProcessors.getLightning': btcpaySchemaEntry(
		'payoutProcessors.getLightning',
	),
	'payoutProcessors.getOnChain': btcpaySchemaEntry(
		'payoutProcessors.getOnChain',
	),
	'payoutProcessors.list': btcpaySchemaEntry('payoutProcessors.list'),
	'payoutProcessors.listForStore': btcpaySchemaEntry(
		'payoutProcessors.listForStore',
	),
	'payoutProcessors.listLightning': btcpaySchemaEntry(
		'payoutProcessors.listLightning',
	),
	'payoutProcessors.listOnChain': btcpaySchemaEntry(
		'payoutProcessors.listOnChain',
	),
	'payoutProcessors.remove': btcpaySchemaEntry('payoutProcessors.remove'),
	'payoutProcessors.updateLightning': btcpaySchemaEntry(
		'payoutProcessors.updateLightning',
	),
	'payoutProcessors.updateOnChain': btcpaySchemaEntry(
		'payoutProcessors.updateOnChain',
	),
	'payoutProcessors.updateOnChainForStore': btcpaySchemaEntry(
		'payoutProcessors.updateOnChainForStore',
	),
	'payouts.approve': btcpaySchemaEntry('payouts.approve'),
	'payouts.cancel': btcpaySchemaEntry('payouts.cancel'),
	'payouts.create': btcpaySchemaEntry('payouts.create'),
	'payouts.get': btcpaySchemaEntry('payouts.get'),
	'payouts.list': btcpaySchemaEntry('payouts.list'),
	'payouts.mark': btcpaySchemaEntry('payouts.mark'),
	'payouts.markPaid': btcpaySchemaEntry('payouts.markPaid'),
	'planCheckouts.create': btcpaySchemaEntry('planCheckouts.create'),
	'planCheckouts.get': btcpaySchemaEntry('planCheckouts.get'),
	'planCheckouts.proceed': btcpaySchemaEntry('planCheckouts.proceed'),
	'pullPayments.archive': btcpaySchemaEntry('pullPayments.archive'),
	'pullPayments.create': btcpaySchemaEntry('pullPayments.create'),
	'pullPayments.createPayout': btcpaySchemaEntry('pullPayments.createPayout'),
	'pullPayments.get': btcpaySchemaEntry('pullPayments.get'),
	'pullPayments.getLnurl': btcpaySchemaEntry('pullPayments.getLnurl'),
	'pullPayments.getPayout': btcpaySchemaEntry('pullPayments.getPayout'),
	'pullPayments.list': btcpaySchemaEntry('pullPayments.list'),
	'pullPayments.listPayouts': btcpaySchemaEntry('pullPayments.listPayouts'),
	'reports.list': btcpaySchemaEntry('reports.list'),
	'reports.run': btcpaySchemaEntry('reports.run'),
	'server.getEmailSettings': btcpaySchemaEntry('server.getEmailSettings'),
	'server.getHealth': btcpaySchemaEntry('server.getHealth'),
	'server.getInfo': btcpaySchemaEntry('server.getInfo'),
	'server.listLanguages': btcpaySchemaEntry('server.listLanguages'),
	'server.listPermissions': btcpaySchemaEntry('server.listPermissions'),
	'server.listRateSources': btcpaySchemaEntry('server.listRateSources'),
	'server.listRoles': btcpaySchemaEntry('server.listRoles'),
	'server.updateEmailSettings': btcpaySchemaEntry('server.updateEmailSettings'),
	'serverLightning.connectToNode': btcpaySchemaEntry(
		'serverLightning.connectToNode',
	),
	'serverLightning.createInvoice': btcpaySchemaEntry(
		'serverLightning.createInvoice',
	),
	'serverLightning.getBalance': btcpaySchemaEntry('serverLightning.getBalance'),
	'serverLightning.getDepositAddress': btcpaySchemaEntry(
		'serverLightning.getDepositAddress',
	),
	'serverLightning.getHistogram': btcpaySchemaEntry(
		'serverLightning.getHistogram',
	),
	'serverLightning.getInfo': btcpaySchemaEntry('serverLightning.getInfo'),
	'serverLightning.getInvoice': btcpaySchemaEntry('serverLightning.getInvoice'),
	'serverLightning.getPayment': btcpaySchemaEntry('serverLightning.getPayment'),
	'serverLightning.listChannels': btcpaySchemaEntry(
		'serverLightning.listChannels',
	),
	'serverLightning.listInvoices': btcpaySchemaEntry(
		'serverLightning.listInvoices',
	),
	'serverLightning.listPayments': btcpaySchemaEntry(
		'serverLightning.listPayments',
	),
	'serverLightning.openChannel': btcpaySchemaEntry(
		'serverLightning.openChannel',
	),
	'serverLightning.payInvoice': btcpaySchemaEntry('serverLightning.payInvoice'),
	'storeLightning.connectToNode': btcpaySchemaEntry(
		'storeLightning.connectToNode',
	),
	'storeLightning.createInvoice': btcpaySchemaEntry(
		'storeLightning.createInvoice',
	),
	'storeLightning.getBalance': btcpaySchemaEntry('storeLightning.getBalance'),
	'storeLightning.getDepositAddress': btcpaySchemaEntry(
		'storeLightning.getDepositAddress',
	),
	'storeLightning.getHistogram': btcpaySchemaEntry(
		'storeLightning.getHistogram',
	),
	'storeLightning.getInfo': btcpaySchemaEntry('storeLightning.getInfo'),
	'storeLightning.getInvoice': btcpaySchemaEntry('storeLightning.getInvoice'),
	'storeLightning.getPayment': btcpaySchemaEntry('storeLightning.getPayment'),
	'storeLightning.listChannels': btcpaySchemaEntry(
		'storeLightning.listChannels',
	),
	'storeLightning.listInvoices': btcpaySchemaEntry(
		'storeLightning.listInvoices',
	),
	'storeLightning.listPayments': btcpaySchemaEntry(
		'storeLightning.listPayments',
	),
	'storeLightning.openChannel': btcpaySchemaEntry('storeLightning.openChannel'),
	'storeLightning.payInvoice': btcpaySchemaEntry('storeLightning.payInvoice'),
	'storeUsers.add': btcpaySchemaEntry('storeUsers.add'),
	'storeUsers.cancelInvitation': btcpaySchemaEntry(
		'storeUsers.cancelInvitation',
	),
	'storeUsers.list': btcpaySchemaEntry('storeUsers.list'),
	'storeUsers.listInvitations': btcpaySchemaEntry('storeUsers.listInvitations'),
	'storeUsers.remove': btcpaySchemaEntry('storeUsers.remove'),
	'storeUsers.resendInvitation': btcpaySchemaEntry(
		'storeUsers.resendInvitation',
	),
	'storeUsers.update': btcpaySchemaEntry('storeUsers.update'),
	'storeUsers.updateRole': btcpaySchemaEntry('storeUsers.updateRole'),
	'stores.create': btcpaySchemaEntry('stores.create'),
	'stores.delete': btcpaySchemaEntry('stores.delete'),
	'stores.deleteLogo': btcpaySchemaEntry('stores.deleteLogo'),
	'stores.get': btcpaySchemaEntry('stores.get'),
	'stores.getEmailSettings': btcpaySchemaEntry('stores.getEmailSettings'),
	'stores.getRateConfiguration': btcpaySchemaEntry(
		'stores.getRateConfiguration',
	),
	'stores.getRates': btcpaySchemaEntry('stores.getRates'),
	'stores.list': btcpaySchemaEntry('stores.list'),
	'stores.listRoles': btcpaySchemaEntry('stores.listRoles'),
	'stores.previewRateConfiguration': btcpaySchemaEntry(
		'stores.previewRateConfiguration',
	),
	'stores.sendEmail': btcpaySchemaEntry('stores.sendEmail'),
	'stores.update': btcpaySchemaEntry('stores.update'),
	'stores.updateEmailSettings': btcpaySchemaEntry('stores.updateEmailSettings'),
	'stores.updateRateConfiguration': btcpaySchemaEntry(
		'stores.updateRateConfiguration',
	),
	'stores.uploadLogo': btcpaySchemaEntry('stores.uploadLogo'),
	'subscriberPortal.createSession': btcpaySchemaEntry(
		'subscriberPortal.createSession',
	),
	'subscriberPortal.getSession': btcpaySchemaEntry(
		'subscriberPortal.getSession',
	),
	'subscribers.delete': btcpaySchemaEntry('subscribers.delete'),
	'subscribers.get': btcpaySchemaEntry('subscribers.get'),
	'subscribers.getCredit': btcpaySchemaEntry('subscribers.getCredit'),
	'subscribers.suspend': btcpaySchemaEntry('subscribers.suspend'),
	'subscribers.unsuspend': btcpaySchemaEntry('subscribers.unsuspend'),
	'subscribers.updateCredit': btcpaySchemaEntry('subscribers.updateCredit'),
	'subscribers.updateDates': btcpaySchemaEntry('subscribers.updateDates'),
	'users.create': btcpaySchemaEntry('users.create'),
	'users.delete': btcpaySchemaEntry('users.delete'),
	'users.deleteCurrent': btcpaySchemaEntry('users.deleteCurrent'),
	'users.deleteCurrentPicture': btcpaySchemaEntry('users.deleteCurrentPicture'),
	'users.get': btcpaySchemaEntry('users.get'),
	'users.getCurrent': btcpaySchemaEntry('users.getCurrent'),
	'users.list': btcpaySchemaEntry('users.list'),
	'users.setApproval': btcpaySchemaEntry('users.setApproval'),
	'users.setLock': btcpaySchemaEntry('users.setLock'),
	'users.updateCurrent': btcpaySchemaEntry('users.updateCurrent'),
	'users.uploadCurrentPicture': btcpaySchemaEntry('users.uploadCurrentPicture'),
	'wallet.broadcastTransaction': btcpaySchemaEntry(
		'wallet.broadcastTransaction',
	),
	'wallet.createTransaction': btcpaySchemaEntry('wallet.createTransaction'),
	'wallet.deleteObject': btcpaySchemaEntry('wallet.deleteObject'),
	'wallet.deleteObjectLink': btcpaySchemaEntry('wallet.deleteObjectLink'),
	'wallet.getAddress': btcpaySchemaEntry('wallet.getAddress'),
	'wallet.getFeeRate': btcpaySchemaEntry('wallet.getFeeRate'),
	'wallet.getHistogram': btcpaySchemaEntry('wallet.getHistogram'),
	'wallet.getObject': btcpaySchemaEntry('wallet.getObject'),
	'wallet.getOverview': btcpaySchemaEntry('wallet.getOverview'),
	'wallet.getTransaction': btcpaySchemaEntry('wallet.getTransaction'),
	'wallet.listObjects': btcpaySchemaEntry('wallet.listObjects'),
	'wallet.listTransactions': btcpaySchemaEntry('wallet.listTransactions'),
	'wallet.listUtxos': btcpaySchemaEntry('wallet.listUtxos'),
	'wallet.unreserveAddress': btcpaySchemaEntry('wallet.unreserveAddress'),
	'wallet.updateTransaction': btcpaySchemaEntry('wallet.updateTransaction'),
	'wallet.upsertObject': btcpaySchemaEntry('wallet.upsertObject'),
	'wallet.upsertObjectLink': btcpaySchemaEntry('wallet.upsertObjectLink'),
	'webhooks.create': btcpaySchemaEntry('webhooks.create'),
	'webhooks.delete': btcpaySchemaEntry('webhooks.delete'),
	'webhooks.get': btcpaySchemaEntry('webhooks.get'),
	'webhooks.getDelivery': btcpaySchemaEntry('webhooks.getDelivery'),
	'webhooks.getDeliveryRequest': btcpaySchemaEntry(
		'webhooks.getDeliveryRequest',
	),
	'webhooks.list': btcpaySchemaEntry('webhooks.list'),
	'webhooks.listDeliveries': btcpaySchemaEntry('webhooks.listDeliveries'),
	'webhooks.redeliver': btcpaySchemaEntry('webhooks.redeliver'),
	'webhooks.update': btcpaySchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof btcpayEndpointsNested>;

export const btcpayEndpointMeta = {
	'apiKeys.create': {
		riskLevel: 'destructive',
		description:
			'Create a new API Key. Body: label, permissions. Permission: unrestricted. The answer holds the new API key (its apiKey value), which acts with the permissions given for whoever has it; revoke it with apiKeys.revoke.',
	},
	'apiKeys.createForUser': {
		riskLevel: 'destructive',
		description:
			'Create a new API Key for a user. Body: label, permissions. Permission: btcpay.server.canmanageusers. Creates an API key that acts as another user with the permissions given; the answer holds the key (its apiKey value) for whoever has it.',
	},
	'apiKeys.getCurrent': {
		riskLevel: 'read',
		description:
			'Returns the API key this account uses: its id, label and permissions (the key value itself is left out). Permission: btcpay.server.canmanageusers.',
	},
	'apiKeys.revoke': {
		riskLevel: 'destructive',
		description:
			'Revoke the current API key so that it cannot be used anymore. Permission: unrestricted. Apps and scripts that use the key stop working.',
	},
	'apiKeys.revokeCurrent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Revoke the current API key so that it cannot be used anymore. Revokes the API key this account uses: every later call through this connection fails until a new key is stored.',
	},
	'apiKeys.revokeForUser': {
		riskLevel: 'destructive',
		description:
			"Revoke the API key of a target user so that it cannot be used anymore. Permission: unrestricted. Apps and scripts that use the user's key stop working.",
	},
	'apps.createCrowdfund': {
		riskLevel: 'destructive',
		description:
			'Create a new Crowdfund app. Body: id, appName, created, appType, archived, title, description, enabled, enforceTargetAmount, startDate, and more. Permission: btcpay.store.canmodifystoresettings. A Crowdfund app is a public page that takes contributions; whoever has the link can pay it.',
	},
	'apps.createPointOfSale': {
		riskLevel: 'destructive',
		description:
			'Point of Sale app allows accepting payments for items in a virtual store. Body: id, appName, created, appType, archived, title, description, defaultView, showItems, showCustomAmount, and more. Permission: btcpay.store.canmodifystoresettings. A Point of Sale app is a public page that sells its items at the prices set; whoever has the link can pay it.',
	},
	'apps.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes app with specified ID. Permission: btcpay.store.canmodifystoresettings. The app's public page stops working.",
	},
	'apps.deleteItemImage': {
		riskLevel: 'destructive',
		description:
			'Deletes the app item image. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Returns basic app data shared between all types of apps. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.getCrowdfund': {
		riskLevel: 'read',
		description:
			'Returns crowdfund app data. Permission: btcpay.store.canviewstoresettings.',
	},
	'apps.getPointOfSale': {
		riskLevel: 'read',
		description:
			'Returns POS app data. Permission: btcpay.store.canviewstoresettings.',
	},
	'apps.getSales': {
		riskLevel: 'read',
		description:
			'Returns sales statistics for the app. Query: numberOfDays. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.getTopItems': {
		riskLevel: 'read',
		description:
			'Returns top items statistics for the app. Pages with count and offset. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Returns basic app data for apps in stores where the caller has the btcpay.store.canmodifystoresettings permission. Store-scoped API keys only return apps from their authorized stores. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.listForStore': {
		riskLevel: 'read',
		description:
			'Returns basic app data for all apps for a store. Permission: btcpay.store.canmodifystoresettings.',
	},
	'apps.updateCrowdfund': {
		riskLevel: 'destructive',
		description:
			'Full update. GET the app first, modify the data, then PUT the complete payload. Body: id, appName, storeId, created, appType, archived, title, description, enabled, enforceTargetAmount, and more. Permission: btcpay.store.canmodifystoresettings. Can change the perks, prices and goal a public Crowdfund page takes payments for.',
	},
	'apps.updatePointOfSale': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint for updating the properties of a POS app. Body: id, appName, storeId, created, appType, archived, title, description, defaultView, showItems, and more. Permission: btcpay.store.canmodifystoresettings. Can change the items and prices a public Point of Sale page sells.',
	},
	'apps.uploadItemImage': {
		riskLevel: 'write',
		description:
			'Uploads an image for an app item. Body: file. Permission: btcpay.store.canmodifystoresettings.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the file. Permission: btcpay.server.canmodifyserversettings.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'View information about the specified file. Permission: btcpay.server.canmodifyserversettings.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Load all files that exist. Permission: btcpay.server.canmodifyserversettings.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Uploads a file. Body: file. Permission: btcpay.server.canmodifyserversettings.',
	},
	'invitations.accept': {
		riskLevel: 'destructive',
		description:
			"Accept the current user's pending invitation identified by its token. Permission: btcpay.user.canmodifyprofile. Joins the store with the invitation's role.",
	},
	'invitations.decline': {
		riskLevel: 'destructive',
		description:
			"Decline the current user's invitation identified by its token. Permission: btcpay.user.canmodifyprofile. The invitation can't be used afterwards.",
	},
	'invitations.get': {
		riskLevel: 'read',
		description:
			'Get invitation details from its token before accepting or declining it. Permission: btcpay.user.canmodifyprofile.',
	},
	'invoices.activatePaymentMethod': {
		riskLevel: 'write',
		description:
			'Activate an invoice payment method (if lazy payments mode is enabled). Permission: btcpay.store.canviewinvoices.',
	},
	'invoices.archive': {
		riskLevel: 'destructive',
		description:
			'Archives the specified invoice. Permission: btcpay.store.canmodifyinvoices. Hides the invoice from lists; invoices.unarchive brings it back.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			"Create a new invoice. Body: metadata, checkout, receipt, amount, currency, additionalSearchTerms. Permission: btcpay.store.cancreateinvoice. The invoice's checkoutLink is a public payment page: whoever has the link can pay it at the amount set.",
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'View information about the specified invoice. Query: includePaymentMethods. Permission: btcpay.store.canviewinvoices.',
	},
	'invoices.getRefundTriggerData': {
		riskLevel: 'read',
		description:
			'View calculated refund amounts for the specified invoice/payment-method. Permission: btcpay.store.cancreatepullpayments.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'View information about the existing invoices. Query: orderId, textSearch, status, endDate, includePaymentMethods, startDate. Pages with take and skip. Permission: btcpay.store.canviewinvoices.',
	},
	'invoices.listPaymentMethods': {
		riskLevel: 'read',
		description:
			"View information about the specified invoice's payment methods. Query: includeSensitive, onlyAccountedPayments. Permission: btcpay.store.canviewinvoices.",
	},
	'invoices.markStatus': {
		riskLevel: 'destructive',
		description:
			'Mark an invoice as invalid or settled. Body: status. Permission: btcpay.store.canmanageinvoicestatus. Marks the invoice Settled (the merchant ships without the payment arriving) or Invalid; settled invoices fire InvoiceSettled webhooks.',
	},
	'invoices.refund': {
		riskLevel: 'destructive',
		description:
			"Refund invoice. Body: name, description, payoutMethods, refundVariant (required), subtractPercentage, customAmount, customCurrency. Permission: btcpay.store.cancreatepullpayments. Creates a refund: a pull payment the customer claims through its link (viewLink in pullPayments.get), paid from the store's funds. Archive the pull payment to stop it before it is claimed.",
	},
	'invoices.unarchive': {
		riskLevel: 'write',
		description:
			'Unarchive an invoice. Permission: btcpay.store.canmodifyinvoices.',
	},
	'invoices.update': {
		riskLevel: 'write',
		description:
			'Updates the specified invoice. Body: metadata. Permission: btcpay.store.canmodifyinvoices.',
	},
	'lightningAddresses.delete': {
		riskLevel: 'destructive',
		description:
			'Remove store configured lightning address. Permission: btcpay.store.canmodifystoresettings. The Lightning address stops receiving payments.',
	},
	'lightningAddresses.get': {
		riskLevel: 'read',
		description:
			'Get store configured lightning address. Permission: btcpay.store.canviewstoresettings.',
	},
	'lightningAddresses.list': {
		riskLevel: 'read',
		description:
			'Get store configured lightning addresses. Permission: btcpay.store.canviewstoresettings.',
	},
	'lightningAddresses.upsert': {
		riskLevel: 'destructive',
		description:
			'Add or update store configured lightning address. Body: currencyCode, min, max, invoiceMetadata. Permission: btcpay.store.canmodifystoresettings. The Lightning address receives payments for the store from whoever has it, at the amounts set.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the specified notification. Permission: btcpay.user.canmanagenotificationsforuser.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			'View information about the specified notification. Permission: btcpay.user.canmanagenotificationsforuser or btcpay.user.canviewnotificationsforuser.',
	},
	'notifications.getSettings': {
		riskLevel: 'read',
		description:
			'View information about your notification settings. Permission: btcpay.user.canmanagenotificationsforuser.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			"View current user's notifications. Query: storeId, seen. Pages with take and skip. Permission: btcpay.user.canmanagenotificationsforuser or btcpay.user.canviewnotificationsforuser.",
	},
	'notifications.update': {
		riskLevel: 'write',
		description:
			'Updates the notification. Body: seen. Permission: btcpay.user.canmanagenotificationsforuser.',
	},
	'notifications.updateSettings': {
		riskLevel: 'write',
		description:
			"Updates the current user's notification settings. Body: disabled. Permission: btcpay.user.canmanagenotificationsforuser.",
	},
	'offerings.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new offering for the specified store. Body: appName (required), successRedirectUrl, metadata, features. Permission: btcpay.store.canmodifyofferings. An offering's plans are sold through public plan checkouts.",
	},
	'offerings.createPlan': {
		riskLevel: 'destructive',
		description:
			'Creates a new plan for a specific offering. Body: name, description, currency, gracePeriodDays, optimisticActivation, price, renewable, trialDays, metadata, recurringType, and more. Permission: btcpay.store.canmodifyofferings. Sets a price subscribers are billed at through public plan checkouts.',
	},
	'offerings.get': {
		riskLevel: 'read',
		description:
			'Returns a specific offering for a store. Permission: btcpay.store.canviewofferings.',
	},
	'offerings.getPlan': {
		riskLevel: 'read',
		description:
			'Returns a specific plan for a given offering. Permission: btcpay.store.canviewofferings.',
	},
	'offerings.list': {
		riskLevel: 'read',
		description:
			'Retrieves all offerings associated with the specified store. Permission: btcpay.store.canviewofferings.',
	},
	'offerings.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing offering for the specified store. Body: appName (required), successRedirectUrl, metadata, features. Permission: btcpay.store.canmodifyofferings. Changes the offering subscribers are billed under.',
	},
	'offerings.updatePlan': {
		riskLevel: 'destructive',
		description:
			'Updates an existing plan for a specific offering. Body: name, description, currency, gracePeriodDays, optimisticActivation, price, renewable, trialDays, metadata, recurringType, and more. Permission: btcpay.store.canmodifyofferings. Can change the price and billing of a plan subscribers are on.',
	},
	'paymentMethods.delete': {
		riskLevel: 'destructive',
		description:
			"Delete information about the stores' configured payment method. Permission: btcpay.store.canmodifystoresettings. The store stops accepting that payment method on new invoices.",
	},
	'paymentMethods.get': {
		riskLevel: 'read',
		description:
			"Returns one of the store's payment methods. includeConfig adds its settings; a Lightning connectionString (it holds the node's macaroon or access key) is left out. Query: includeConfig. Permission: btcpay.store.canviewstoresettings.",
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description:
			"Lists the store's payment methods (on-chain wallets, Lightning, LNURL). includeConfig adds each one's settings; a Lightning connectionString (it holds the node's macaroon or access key) is left out. Query: onlyEnabled, includeConfig. Permission: btcpay.store.canviewstoresettings.",
	},
	'paymentMethods.previewAddresses': {
		riskLevel: 'read',
		description:
			'View addresses of the current payment method of the store. Pages with offset and count. Permission: btcpay.store.canviewwallet.',
	},
	'paymentMethods.previewProposedAddresses': {
		riskLevel: 'read',
		description:
			'View addresses of a proposed payment method of the store. Pages with offset and count. Body: derivationScheme. Permission: btcpay.store.canmanagewalletsettings.',
	},
	'paymentMethods.update': {
		riskLevel: 'destructive',
		description:
			"Update information about the stores' configured payment method. Body: enabled, config. Permission: btcpay.store.canmodifystoresettings. Changes where the store receives payments (the wallet's derivation scheme or the Lightning node): invoices pay to the new destination.",
	},
	'paymentRequests.archive': {
		riskLevel: 'destructive',
		description:
			"Archives the specified payment request. The store is resolved automatically from the payment request. Permission: btcpay.store.canmodifypaymentrequests. The payment request's page stops taking payments.",
	},
	'paymentRequests.create': {
		riskLevel: 'destructive',
		description:
			'Create a new payment request. Body: amount, title, currency, email, description, expiryDate, referenceId, allowCustomPaymentAmounts, formId, formResponse. Permission: btcpay.store.canmodifypaymentrequests. The payment request is a public page: whoever has the link can pay it at the amount set.',
	},
	'paymentRequests.createInvoice': {
		riskLevel: 'write',
		description:
			"Creates an invoice for (part of) a payment request, as its public page does when someone pays it: amount (when the request allows custom amounts) and the payer's email. Body: amount, allowPendingInvoiceReuse. Permission: btcpay.store.canviewpaymentrequests.",
	},
	'paymentRequests.get': {
		riskLevel: 'read',
		description:
			'View information about the specified payment request. The store is resolved automatically from the payment request. Permission: btcpay.store.canviewpaymentrequests.',
	},
	'paymentRequests.list': {
		riskLevel: 'read',
		description:
			'View information about the existing payment requests. Permission: btcpay.store.canviewpaymentrequests.',
	},
	'paymentRequests.update': {
		riskLevel: 'destructive',
		description:
			'Update a payment request. The store is resolved automatically from the payment request. Body: amount, title, currency, email, description, expiryDate, referenceId, allowCustomPaymentAmounts, formId, formResponse. Permission: btcpay.store.canmodifypaymentrequests. Can change the amount or currency of a public payment request page.',
	},
	'payoutProcessors.getLightning': {
		riskLevel: 'read',
		description:
			'Get configured store Lightning automated payout processors. Permission: btcpay.store.canviewstoresettings.',
	},
	'payoutProcessors.getOnChain': {
		riskLevel: 'read',
		description:
			'Get configured store onchain automated payout processors. Permission: btcpay.store.canviewstoresettings.',
	},
	'payoutProcessors.list': {
		riskLevel: 'read',
		description: 'Get payout processors available in this instance.',
	},
	'payoutProcessors.listForStore': {
		riskLevel: 'read',
		description:
			'Get store configured payout processors. Permission: btcpay.store.canviewstoresettings.',
	},
	'payoutProcessors.listLightning': {
		riskLevel: 'read',
		description:
			"Returns the store's Lightning automated payout processor settings for every payout method that has one. Permission: btcpay.store.canviewstoresettings.",
	},
	'payoutProcessors.listOnChain': {
		riskLevel: 'read',
		description:
			"Returns the store's on-chain automated payout processor settings for every payment method that has one. Permission: btcpay.store.canviewstoresettings.",
	},
	'payoutProcessors.remove': {
		riskLevel: 'destructive',
		description:
			'Remove store configured payout processor. Permission: btcpay.store.canmodifystoresettings. Payouts of that payment method are no longer sent automatically.',
	},
	'payoutProcessors.updateLightning': {
		riskLevel: 'destructive',
		description:
			"Update configured store Lightning automated payout processors. Body: intervalSeconds, cancelPayoutAfterFailures, processNewPayoutsInstantly. Permission: btcpay.store.canviewstoresettings. An automated payout processor sends approved payouts from the store's wallet or Lightning node on its own schedule, with no further approval.",
	},
	'payoutProcessors.updateOnChain': {
		riskLevel: 'destructive',
		description:
			"Update configured store onchain automated payout processors. Body: feeTargetBlock, intervalSeconds, threshold, processNewPayoutsInstantly. Permission: btcpay.store.canviewstoresettings. An automated payout processor sends approved payouts from the store's wallet or Lightning node on its own schedule, with no further approval.",
	},
	'payoutProcessors.updateOnChainForStore': {
		riskLevel: 'destructive',
		description:
			"Sets the store's on-chain automated payout processor (interval, fee block target, threshold) for its on-chain payment method. Body: feeTargetBlock, intervalSeconds, threshold, processNewPayoutsInstantly. Permission: btcpay.store.canviewstoresettings. An automated payout processor sends approved payouts from the store's wallet or Lightning node on its own schedule, with no further approval.",
	},
	'payouts.approve': {
		riskLevel: 'destructive',
		description:
			'Approve a payout. Body: revision, rateRule. Permission: btcpay.store.canmanagepullpayments. Approves the payout at the rate given; an automated payout processor then sends it with no further step.',
	},
	'payouts.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancel the payout. Permission: btcpay.store.canmanagepullpayments. The payout won't be sent.",
	},
	'payouts.create': {
		riskLevel: 'destructive',
		description:
			"Create a new payout. Body: destination, amount, payoutMethodId, pullPaymentId, approved, metadata. Permission: btcpay.store.cancreatenonapprovedpullpayments or btcpay.store.cancreatepullpayments. Creates a payout from the store's funds to the destination (approved at once by approved: true).",
	},
	'payouts.get': {
		riskLevel: 'read',
		description: 'Get payout. Permission: btcpay.store.canmanagepullpayments.',
	},
	'payouts.list': {
		riskLevel: 'read',
		description:
			'Get payouts. Query: includeCancelled. Takes no permission (public route on the server).',
	},
	'payouts.mark': {
		riskLevel: 'destructive',
		description:
			"Mark a payout with a state. Completed and cancelled payouts are final and cannot transition to another state; attempts return 400 invalid-state. Body: state, paymentProof. Permission: btcpay.store.canmanagepullpayments. Sets the payout's state (Completed marks it paid without sending; Cancelled stops it).",
	},
	'payouts.markPaid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Mark a payout as paid. Completed or cancelled payouts cannot be marked paid and return 400 invalid-state. Permission: btcpay.store.canmanagepullpayments. Marks the payout paid without sending anything: it won't be sent afterwards.",
	},
	'planCheckouts.create': {
		riskLevel: 'destructive',
		description:
			'Creates a checkout session for purchasing or activating a plan. Body: storeId, offeringId, planId, customerSelector, durationMinutes, onPayBehavior, newSubscriberMetadata, invoiceMetadata, metadata, isTrial, and more. Permission: btcpay.store.canmanagesubscribers. The checkout url is a public page: whoever has the link can pay it for the plan.',
	},
	'planCheckouts.get': {
		riskLevel: 'read',
		description:
			"Retrieves the details of a plan checkout session. Authentication is optional. Before the plan starts, callers without the btcpay.store.canmanagesubscribers permission for the checkout's store receive null for successRedirectUrl, redirectUrl, and subscriber.offering.successRedirectUrl. After the plan starts, these values are returned to all callers. Regardless of whether the plan has started, callers without this permission receive null for every metadata field (including invoiceMetadata and newSubscriberMetadata), 0 for every memberCount, and only the checkout's plan and the subscriber's current and next plans, with their features, in subscriber.offering. Permission: btcpay.store.canmanagesubscribers.",
	},
	'planCheckouts.proceed': {
		riskLevel: 'destructive',
		description:
			"Continues a plan checkout session. Behavior: ; If payment is required, the checkout assigns a BTCPay Server invoice and invoiceId will be set. Repeated or concurrent requests reuse the existing invoice unless it is expired or invalid. ; If no payment is required (for example, the subscriber already has enough credit or no credit purchase is needed), the plan will start immediately and planStarted will be true. ; Before the plan starts, callers without the btcpay.store.canmanagesubscribers permission for the checkout's store receive null for successRedirectUrl, redirectUrl, and subscriber.offering.successRedirectUrl. ; Regardless of whether the plan has started, callers without this permission receive null for every metadata field (including invoiceMetadata and newSubscriberMetadata), 0 for every memberCount, and only the checkout's plan and the subscriber's current and next plans, with their features, in subscriber.offering. Query: email. Permission: btcpay.store.canmanagesubscribers. Starts the plan for the subscriber (an invoice to pay, or at once for a free trial).",
	},
	'pullPayments.archive': {
		riskLevel: 'destructive',
		description:
			'Archive this pull payment (Will cancel all payouts awaiting for payment). The store is resolved automatically from the pull payment. Permission: btcpay.store.canarchivepullpayments. Its link stops taking claims; payouts already claimed stay.',
	},
	'pullPayments.create': {
		riskLevel: 'destructive',
		description:
			"A pull payment allows its receiver to ask for payouts up to amount of currency every period. Body: name, description, amount, currency, BOLT11Expiration, autoApproveClaims, startsAt, expiresAt, payoutMethods. Permission: btcpay.store.cancreatenonapprovedpullpayments or btcpay.store.cancreatepullpayments. The pull payment's link (viewLink) lets whoever has it claim payouts up to the amount from the store's funds.",
	},
	'pullPayments.createPayout': {
		riskLevel: 'destructive',
		description:
			'Create a new payout. Body: destination, amount, payoutMethodId. Takes no permission (public route on the server). Claims a payout from the pull payment to the destination; the store pays it once approved (automatically if autoApproveClaims or a payout processor runs).',
	},
	'pullPayments.get': {
		riskLevel: 'read',
		description:
			'Returns a pull payment: name, amount, currency, period, archived state and viewLink (the page where its payouts are claimed). Takes no permission (public route on the server).',
	},
	'pullPayments.getLnurl': {
		riskLevel: 'destructive',
		description:
			"Get Pull Payment LNURL details. Takes no permission (public route on the server). The answer is the pull payment's LNURL-withdraw link, which withdraws its funds for whoever scans it.",
	},
	'pullPayments.getPayout': {
		riskLevel: 'read',
		description:
			'Get payout. Takes no permission (public route on the server).',
	},
	'pullPayments.list': {
		riskLevel: 'read',
		description:
			'Get the pull payments of a store. Query: includeArchived. Permission: btcpay.store.canmanagepullpayments.',
	},
	'pullPayments.listPayouts': {
		riskLevel: 'read',
		description:
			'Get payouts. Query: includeCancelled. Takes no permission (public route on the server).',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Get the names of reports currently available for the store. Permission: btcpay.store.canviewreports.',
	},
	'reports.run': {
		riskLevel: 'read',
		description:
			'Run an available store report over an explicit date range. The search value is a comma-separated list of field:value filters. Required report filter: ; view: The report name returned by Get available reports, for example view:Invoices. Date filters: ; daterange: A predefined range. Supported values are alltime, today, yesterday, thisweek, lastweek, thismonth, lastmonth, last30d, thisquarter, lastquarter, thisyear, lastyear, yeartodate, -1d, -24h, -3d, and -7d. alltime covers the Unix epoch through the current time. ; startdate: The inclusive start date or timestamp. Use this instead of daterange for a custom range. ; enddate: The inclusive end date or timestamp. It is optional when startdate is present and defaults to the current time. It cannot be used without startdate. ; timezone: An IANA timezone such as America/New_York or Asia/Tokyo. It is required with daterange and whenever startdate or enddate does not contain an explicit UTC offset. Dates with an explicit offset use ISO 8601, for example 2026-01-01T00:00:00Z or 2026-01-01T09:00:00+09:00. The resolved start date must be before the resolved end date. Other search filters are accepted but ignored by the built-in report providers. Body: search (required). Permission: btcpay.store.canviewreports.',
	},
	'server.getEmailSettings': {
		riskLevel: 'read',
		description:
			'Retrieve the email settings configured for the server. The password field will be masked if present. Permission: btcpay.server.canmodifyserversettings.',
	},
	'server.getHealth': {
		riskLevel: 'read',
		description:
			'Returns whether the server is fully synched with its blockchains (synchronized). Takes no API key. Takes no permission (public route on the server).',
	},
	'server.getInfo': {
		riskLevel: 'read',
		description: 'Information about the server, chains and sync states.',
	},
	'server.listLanguages': {
		riskLevel: 'read',
		description:
			'The supported language codes. Returns code, currentLanguage. Takes no permission (public route on the server).',
	},
	'server.listPermissions': {
		riskLevel: 'read',
		description:
			'The metadata of available permissions. Returns name, included. Takes no permission (public route on the server).',
	},
	'server.listRateSources': {
		riskLevel: 'read',
		description:
			'View available rate providers that you can use in stores. Returns id, name. Takes no permission (public route on the server).',
	},
	'server.listRoles': {
		riskLevel: 'read',
		description:
			"View information about the store's roles at the server's scope. Permission: btcpay.server.canmodifyserversettings.",
	},
	'server.updateEmailSettings': {
		riskLevel: 'destructive',
		description:
			"Update server's email settings. Body: from, server, port, login, disableCertificateCheck, password, enableStoresToUseServerEmailSettings. Permission: btcpay.server.canmodifyserversettings. Changes the SMTP server and sender every server email goes through.",
	},
	'serverLightning.connectToNode': {
		riskLevel: 'write',
		description:
			'Connect to another lightning node. Body: nodeURI. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.createInvoice': {
		riskLevel: 'write',
		description:
			'Create a lightning invoice. Body: amount, description, descriptionHashOnly, expiry, privateRouteHints. Permission: btcpay.server.cancreatelightninginvoiceinternalnode.',
	},
	'serverLightning.getBalance': {
		riskLevel: 'read',
		description:
			'View balance of the lightning node. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.getDepositAddress': {
		riskLevel: 'write',
		description:
			'Get an on-chain deposit address for the lightning node. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.getHistogram': {
		riskLevel: 'read',
		description:
			'View balance histogram of the lightning node. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.getInfo': {
		riskLevel: 'read',
		description:
			'View information about the lightning node. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.getInvoice': {
		riskLevel: 'read',
		description:
			'View information about the requested lightning invoice. Permission: btcpay.server.canviewlightninginvoiceinternalnode.',
	},
	'serverLightning.getPayment': {
		riskLevel: 'read',
		description:
			'View information about the requested lightning payment. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.listChannels': {
		riskLevel: 'read',
		description:
			'View information about the current channels of the lightning node. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.listInvoices': {
		riskLevel: 'read',
		description:
			'View information about the lightning invoices. Query: pendingOnly. Pages with offsetIndex. Permission: btcpay.server.canviewlightninginvoiceinternalnode.',
	},
	'serverLightning.listPayments': {
		riskLevel: 'read',
		description:
			'View information about the lightning payments. Query: includePending. Pages with offsetIndex. Permission: btcpay.server.canuseinternallightningnode.',
	},
	'serverLightning.openChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Open a channel with another lightning node. You should connect to that node first. Body: nodeURI, channelAmount, feeRate. Permission: btcpay.server.canuseinternallightningnode. Opens a channel by committing the amount from the node's on-chain funds (an on-chain transaction with fees); the funds stay locked until the channel closes.",
	},
	'serverLightning.payInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Pay a lightning invoice. In case the payment response times out, the status will be reported as pending and the final status can be resolved using the Get payment endpoint. The default wait time for payment responses is 30 seconds — it might take longer if multiple routes are tried or a hold invoice is getting paid. Body: BOLT11, amount, maxFeePercent, maxFeeFlat, sendTimeout. Permission: btcpay.server.canuseinternallightningnode. Pays the BOLT11 invoice from the node's funds: the payment is final and cannot be recalled.",
	},
	'storeLightning.connectToNode': {
		riskLevel: 'write',
		description:
			'Connect to another lightning node. Body: nodeURI. Permission: btcpay.store.cancreatelightninginvoice.',
	},
	'storeLightning.createInvoice': {
		riskLevel: 'write',
		description:
			'Create a lightning invoice. Body: amount, description, descriptionHashOnly, expiry, privateRouteHints. Permission: btcpay.server.cancreatelightninginvoiceinternalnode.',
	},
	'storeLightning.getBalance': {
		riskLevel: 'read',
		description:
			'View balance of the lightning node. Permission: btcpay.store.canuselightningnode.',
	},
	'storeLightning.getDepositAddress': {
		riskLevel: 'write',
		description:
			'Get an on-chain deposit address for the lightning node. Permission: btcpay.store.cancreatelightninginvoice.',
	},
	'storeLightning.getHistogram': {
		riskLevel: 'read',
		description:
			'View balance histogram of the lightning node. Permission: btcpay.store.canuselightningnode.',
	},
	'storeLightning.getInfo': {
		riskLevel: 'read',
		description:
			'View information about the lightning node. Permission: btcpay.store.canuselightningnode.',
	},
	'storeLightning.getInvoice': {
		riskLevel: 'read',
		description:
			'View information about the requested lightning invoice. Permission: btcpay.store.canviewlightninginvoice.',
	},
	'storeLightning.getPayment': {
		riskLevel: 'read',
		description:
			'View information about the requested lightning payment. Permission: btcpay.store.canuselightningnode.',
	},
	'storeLightning.listChannels': {
		riskLevel: 'read',
		description:
			'View information about the current channels of the lightning node. Permission: btcpay.store.cancreatelightninginvoice.',
	},
	'storeLightning.listInvoices': {
		riskLevel: 'read',
		description:
			'View information about the lightning invoices. Query: pendingOnly. Pages with offsetIndex. Permission: btcpay.store.canviewlightninginvoice.',
	},
	'storeLightning.listPayments': {
		riskLevel: 'read',
		description:
			'View information about the lightning payments. Query: includePending. Pages with offsetIndex. Permission: btcpay.store.cancreatelightninginvoice.',
	},
	'storeLightning.openChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Open a channel with another lightning node. You should connect to that node first. Body: nodeURI, channelAmount, feeRate. Permission: btcpay.store.cancreatelightninginvoice. Opens a channel by committing the amount from the node's on-chain funds (an on-chain transaction with fees); the funds stay locked until the channel closes.",
	},
	'storeLightning.payInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Pay a lightning invoice. In case the payment response times out, the status will be reported as pending and the final status can be resolved using the Get payment endpoint. The default wait time for payment responses is 30 seconds — it might take longer if multiple routes are tried or a hold invoice is getting paid. Body: BOLT11, amount, maxFeePercent, maxFeeFlat, sendTimeout. Permission: btcpay.store.cancreatelightninginvoice. Pays the BOLT11 invoice from the node's funds: the payment is final and cannot be recalled.",
	},
	'storeUsers.add': {
		riskLevel: 'destructive',
		description:
			'Add a store user. By default, this creates a store invitation. To add the user directly, set requireInvitation to false; this requires server settings permission. Body: id, storeRole, requireInvitation. Permission: btcpay.store.canmodifystoresettings. Gives the user the role on the store, or creates an invitation BTCPay emails them (its token and link are left out of the answer).',
	},
	'storeUsers.cancelInvitation': {
		riskLevel: 'destructive',
		description:
			"Cancel the specified user's pending store invitation. Permission: btcpay.store.canmodifystoresettings.",
	},
	'storeUsers.list': {
		riskLevel: 'read',
		description:
			'View users of the specified store. Permission: btcpay.store.canviewstoresettings.',
	},
	'storeUsers.listInvitations': {
		riskLevel: 'read',
		description:
			'View pending and expired invitations for the specified store. Permission: btcpay.store.canviewstoresettings.',
	},
	'storeUsers.remove': {
		riskLevel: 'destructive',
		description:
			'Removes the specified store user. If there is no other owner, this endpoint will fail. Permission: btcpay.store.canmodifystoresettings. The user loses access to the store.',
	},
	'storeUsers.resendInvitation': {
		riskLevel: 'destructive',
		description:
			'Generate and deliver a new token for an existing pending store invitation. Permission: btcpay.store.canmodifystoresettings. Makes a new invitation token (the old one stops working) and emails the link; the token and link are left out of the answer.',
	},
	'storeUsers.update': {
		riskLevel: 'destructive',
		description:
			'Update the role of an existing store user. Body: id, storeRole. Permission: btcpay.store.canmodifystoresettings. Changes what the user can do in the store.',
	},
	'storeUsers.updateRole': {
		riskLevel: 'destructive',
		description:
			"Changes a store user's role: the body names the user (userId or email) and the role. Body: id, storeRole. Permission: btcpay.store.canmodifystoresettings. Changes what the user can do in the store.",
	},
	'stores.create': {
		riskLevel: 'write',
		description:
			'Create a new store (default values can be different if the server settings use a default store template). Body: name, website, supportUrl, logoUrl, cssUrl, paymentSoundUrl, brandColor, applyBrandColorToBackend, defaultCurrency, additionalTrackedRates, and more. Permission: btcpay.store.canmodifystoresettings.',
	},
	'stores.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the specified store. If there is another user with access, only your access will be removed. Permission: btcpay.store.canmodifystoresettings. Deletes the store with its invoices, apps, payment requests and settings; it cannot be undone.',
	},
	'stores.deleteLogo': {
		riskLevel: 'destructive',
		description:
			"Delete the store's logo. Permission: btcpay.store.canmodifystoresettings.",
	},
	'stores.get': {
		riskLevel: 'read',
		description:
			'View information about the specified store. Permission: btcpay.store.canviewstoresettings.',
	},
	'stores.getEmailSettings': {
		riskLevel: 'read',
		description:
			'Retrieve the email settings configured for specific store. The password field will be masked if present. Permission: btcpay.store.canmodifystoresettings.',
	},
	'stores.getRateConfiguration': {
		riskLevel: 'read',
		description:
			'View rate settings for the specified store and rate source (primary or fallback). Permission: btcpay.store.canviewstoresettings.',
	},
	'stores.getRates': {
		riskLevel: 'read',
		description:
			'Get rates on the store. Query: currencyPair. Permission: btcpay.store.canviewstoresettings.',
	},
	'stores.list': {
		riskLevel: 'read',
		description:
			'View information about the available stores. Permission: btcpay.store.canviewstoresettings.',
	},
	'stores.listRoles': {
		riskLevel: 'read',
		description:
			"View information about the specified store's roles. Permission: btcpay.store.canmodifystoresettings.",
	},
	'stores.previewRateConfiguration': {
		riskLevel: 'read',
		description:
			'Preview rate configuration results before you set it on the store. Query: currencyPair. Body: spread, preferredSource, isCustomScript, effectiveScript. Permission: btcpay.store.canmodifystoresettings.',
	},
	'stores.sendEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send an email using the store's SMTP server. Body: email, subject, body. Permission: btcpay.store.canmodifystoresettings. Emails the recipient from the store's SMTP account.",
	},
	'stores.update': {
		riskLevel: 'destructive',
		description:
			'Update the specified store (default values can be different if the server settings use a default store template). Body: name, website, supportUrl, logoUrl, cssUrl, paymentSoundUrl, brandColor, applyBrandColorToBackend, defaultCurrency, additionalTrackedRates, and more. Permission: btcpay.store.canmodifystoresettings. Can change the default currency, payment tolerance, invoice expiry, speed policy and refund settings of every new invoice.',
	},
	'stores.updateEmailSettings': {
		riskLevel: 'destructive',
		description:
			"Update a store's email settings. Body: from, server, port, login, disableCertificateCheck, password. Permission: btcpay.store.canmodifystoresettings. Changes the SMTP server and sender the store's emails go through.",
	},
	'stores.updateRateConfiguration': {
		riskLevel: 'destructive',
		description:
			'Update rate settings for the specified store and rate source (primary or fallback). Body: spread, preferredSource, isCustomScript, effectiveScript. Permission: btcpay.store.canmodifystoresettings. Changes the exchange rates invoices are priced at.',
	},
	'stores.uploadLogo': {
		riskLevel: 'write',
		description:
			'Uploads a logo for the store. Body: file. Permission: btcpay.store.canmodifystoresettings.',
	},
	'subscriberPortal.createSession': {
		riskLevel: 'destructive',
		description:
			"Creates a portal session that allows a subscriber to manage their subscriptions, view billing details, or update account information. Body: storeId, offeringId, customerSelector, durationMinutes. Permission: btcpay.store.canmanagesubscribers. The answer's url opens the subscriber's portal (plan, credit, payment) for whoever has it.",
	},
	'subscriberPortal.getSession': {
		riskLevel: 'destructive',
		description:
			"Retrieves the details of an existing subscriber portal session. Authentication is optional. Callers without the btcpay.store.canmanagesubscribers permission for the subscriber's store receive null for every metadata field, 0 for every memberCount, and only the subscriber's current and next plans and the plans they can change to, with their features, in subscriber.offering. Permission: btcpay.store.canmanagesubscribers. The answer's url opens the subscriber's portal (plan, credit, payment) for whoever has it.",
	},
	'subscribers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a subscriber for a specific offering by customer selector. Permission: btcpay.store.canmanagesubscribers. Removes the subscriber and their plan.',
	},
	'subscribers.get': {
		riskLevel: 'read',
		description:
			'Retrieves a subscriber for a specific offering by customer selector. Permission: btcpay.store.canviewofferings.',
	},
	'subscribers.getCredit': {
		riskLevel: 'read',
		description:
			'Retrieves the credit balance for a subscriber in the specified currency. Permission: btcpay.store.canmanagesubscribers.',
	},
	'subscribers.suspend': {
		riskLevel: 'destructive',
		description:
			"Suspends a subscriber for the specified offering. Body: reason. Permission: btcpay.store.canmanagesubscribers. The subscriber loses the plan's access until unsuspended.",
	},
	'subscribers.unsuspend': {
		riskLevel: 'destructive',
		description:
			"Removes suspension from a subscriber for the specified offering. Permission: btcpay.store.canmanagesubscribers. Gives the subscriber the plan's access again.",
	},
	'subscribers.updateCredit': {
		riskLevel: 'destructive',
		description:
			"Adds credit or charges credit for a subscriber in a given currency. Body: credit, charge, description, allowOverdraft. Permission: btcpay.store.cancreditsubscribers. Adds to or charges the subscriber's credit balance, which pays their plan.",
	},
	'subscribers.updateDates': {
		riskLevel: 'destructive',
		description:
			"Manually overrides the subscription start date and/or expiration date for a subscriber. Omitting a field leaves the corresponding date unchanged. An empty body {} is a no-op and returns the subscriber unchanged. When expirationDate is provided, the grace period end and reminder date are recalculated automatically from the plan settings. Body: startDate, expirationDate. Permission: btcpay.store.canmanagesubscribers. Changes when the subscriber's plan renews or ends, and so when they are charged.",
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			"Create a new user. This operation can be called without authentication in any of this cases: ; There is not any administrator yet on the server, ; User registrations are not disabled in the server's policies. If the first administrator is created by this call, user registrations are automatically disabled. Body: email, name, imageUrl, password, isAdministrator, sendInvitationEmail. Permission: btcpay.server.cancreateuser. Creates a sign-in for the email given (an admin when isAdministrator is true).",
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a user. Must be an admin to perform this operation. Attempting to delete the only admin user will not succeed. All data associated with the user will be deleted as well if the operation succeeds. Permission: btcpay.user.candeleteuser. Deletes the user's account and the stores only they own.",
	},
	'users.deleteCurrent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes user profile and associated user data for user making the request. Permission: btcpay.user.candeleteuser. Deletes the current user and its stores it alone owns; the API key stops working.',
	},
	'users.deleteCurrentPicture': {
		riskLevel: 'destructive',
		description:
			'Deletes the user profile picture. Permission: btcpay.user.canmodifyprofile.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get 1 user by ID or Email. Permission: btcpay.server.canviewusers.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'View information about the current user. Permission: btcpay.user.canviewprofile.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Lists every user on the server (admin only): id, email, name, roles, approval and lock state. Permission: btcpay.server.canviewusers.',
	},
	'users.setApproval': {
		riskLevel: 'destructive',
		description:
			'Approve or unapprove a user. Must be an admin to perform this operation. Attempting to (un)approve a user for which this requirement does not exist will not succeed. Body: approved. Permission: btcpay.user.canmodifyserversettings. An approved user can sign in; removing approval locks them out.',
	},
	'users.setLock': {
		riskLevel: 'destructive',
		description:
			"Lock or unlock a user. Must be an admin to perform this operation. Attempting to lock the only admin user will not succeed. Body: locked. Permission: btcpay.user.canmodifyserversettings. A locked user can't sign in or use their API keys until unlocked.",
	},
	'users.updateCurrent': {
		riskLevel: 'destructive',
		description:
			'Update the current user. Body: email, name, imageUrl, currentPassword, newPassword, allowGreenfieldBasicAuth. Permission: btcpay.user.canmodifyprofile. A new email or password changes how the current user signs in.',
	},
	'users.uploadCurrentPicture': {
		riskLevel: 'write',
		description:
			'Uploads a profile picture for the current user. Body: file. Permission: btcpay.user.canmodifyprofile.',
	},
	'wallet.broadcastTransaction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Broadcast a raw transaction hex string or a finalized PSBT for the specified wallet. Body: transaction (required). Permission: btcpay.store.canbroadcasttransactions. Sends the signed transaction to the network: it cannot be recalled.',
	},
	'wallet.createTransaction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create store on-chain wallet transaction. Requires btcpay.store.cancreatetransactions and btcpay.store.cansigntransactions. Also requires btcpay.store.canbroadcasttransactions when proceedWithBroadcast is true, including Payjoin. Body: destinations, feerate, proceedWithPayjoin, proceedWithBroadcast, signWithSeed, noChange, rbf, excludeUnconfirmed, selectedInputs. Permission: btcpay.store.cancreatetransactions or btcpay.store.cansigntransactions. Builds, signs with the hot wallet's stored seed and broadcasts a transaction that sends coins to the destinations (proceedWithBroadcast false leaves it unsent); a broadcast transaction cannot be recalled.",
	},
	'wallet.deleteObject': {
		riskLevel: 'destructive',
		description:
			'Remove wallet object. Permission: btcpay.store.canmanagewallettransactions.',
	},
	'wallet.deleteObjectLink': {
		riskLevel: 'destructive',
		description:
			'Remove wallet object link. Permission: btcpay.store.canmanagewallettransactions.',
	},
	'wallet.getAddress': {
		riskLevel: 'read',
		description:
			'Get or generate address for wallet. Query: forceGenerate. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.getFeeRate': {
		riskLevel: 'read',
		description:
			'Get wallet onchain fee rate. Query: blockTarget. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.getHistogram': {
		riskLevel: 'read',
		description:
			'View the balance histogram of the specified wallet. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.getObject': {
		riskLevel: 'read',
		description:
			'View wallet object. Query: includeNeighbourData. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.getOverview': {
		riskLevel: 'read',
		description:
			'View information about the specified wallet. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.getTransaction': {
		riskLevel: 'read',
		description:
			'Get store on-chain wallet transaction. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.listObjects': {
		riskLevel: 'read',
		description:
			'View wallet objects. Query: ids, type, includeNeighbourData. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.listTransactions': {
		riskLevel: 'read',
		description:
			'Get store on-chain wallet transactions. Query: labelFilter, statusFilter. Pages with limit and skip. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.listUtxos': {
		riskLevel: 'read',
		description:
			'Get store on-chain wallet utxos. Permission: btcpay.store.canviewwallet.',
	},
	'wallet.unreserveAddress': {
		riskLevel: 'destructive',
		description:
			'UnReserve address. Permission: btcpay.store.canmanagewallettransactions. The address may be handed out again for another payment.',
	},
	'wallet.updateTransaction': {
		riskLevel: 'write',
		description:
			'Patch store on-chain wallet transaction info. Query: force. Body: comment. Permission: btcpay.store.canmanagewallettransactions.',
	},
	'wallet.upsertObject': {
		riskLevel: 'write',
		description:
			'Add/Update wallet objects. Body: type, id, data, links. Permission: btcpay.store.canmanagewallettransactions.',
	},
	'wallet.upsertObjectLink': {
		riskLevel: 'write',
		description:
			'Add/Update wallet object link. Body: type, id, data. Permission: btcpay.store.canmanagewallettransactions.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Create a new webhook. Body: enabled, automaticRedelivery, url, authorizedEvents, secret (required). Permission: btcpay.store.webhooks.canmodifywebhooks. BTCPay Server sends every chosen event, with invoice metadata, to this URL. The answer leaves the secret out: store the secret you send as the tenant's webhook secret.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook. Permission: btcpay.store.webhooks.canmodifywebhooks. BTCPay Server stops sending events to its URL.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'View webhook. Permission: btcpay.store.webhooks.canmodifywebhooks.',
	},
	'webhooks.getDelivery': {
		riskLevel: 'read',
		description:
			'Information about a webhook delivery. Permission: btcpay.store.webhooks.canmodifywebhooks.',
	},
	'webhooks.getDeliveryRequest': {
		riskLevel: 'read',
		description:
			"The delivery's JSON request sent to the endpoint. Permission: btcpay.store.webhooks.canmodifywebhooks.",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'View webhooks of a store. Permission: btcpay.store.webhooks.canmodifywebhooks.',
	},
	'webhooks.listDeliveries': {
		riskLevel: 'read',
		description:
			'List the latest deliveries to the webhook, ordered from the most recent. Pages with count. Permission: btcpay.store.webhooks.canmodifywebhooks.',
	},
	'webhooks.redeliver': {
		riskLevel: 'destructive',
		description:
			"Redeliver the delivery. Permission: btcpay.store.webhooks.canmodifywebhooks. Sends the delivery again: a receiver that doesn't deduplicate on deliveryId repeats what it did.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a webhook. Body: enabled, automaticRedelivery, url, authorizedEvents, secret. Permission: btcpay.store.webhooks.canmodifywebhooks. Can point the webhook at another URL or change its events or secret.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof btcpayEndpointsNested>;
