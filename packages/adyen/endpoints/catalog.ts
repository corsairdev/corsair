// Generated with endpoints/operation-types.ts from Adyen's OpenAPI spec:
// one entry per operation in adyen-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { adyenSchemaEntry } from './openapi-schema';
import { createAdyenOperation as op } from './operations';

export const adyenEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	applePay: {
		sessions: {
			create: op('applePay.sessions.create'),
		},
	},
	calculateTax: {
		create: op('calculateTax.create'),
	},
	cardDetails: {
		create: op('cardDetails.create'),
	},
	companies: {
		androidApps: {
			create: op('companies.androidApps.create'),
			get: op('companies.androidApps.get'),
			list: op('companies.androidApps.list'),
			update: op('companies.androidApps.update'),
		},
		androidCertificates: {
			create: op('companies.androidCertificates.create'),
			list: op('companies.androidCertificates.list'),
		},
		apiCredentials: {
			create: op('companies.apiCredentials.create'),
			generateApiKey: op('companies.apiCredentials.generateApiKey'),
			get: op('companies.apiCredentials.get'),
			list: op('companies.apiCredentials.list'),
			update: op('companies.apiCredentials.update'),
		},
		apiCredentialsAllowedOrigins: {
			create: op('companies.apiCredentialsAllowedOrigins.create'),
			delete: op('companies.apiCredentialsAllowedOrigins.delete'),
			get: op('companies.apiCredentialsAllowedOrigins.get'),
			list: op('companies.apiCredentialsAllowedOrigins.list'),
		},
		apiCredentialsGenerateClientKey: {
			create: op('companies.apiCredentialsGenerateClientKey.create'),
		},
		billingEntities: {
			list: op('companies.billingEntities.list'),
		},
		campaignManagement: {
			create: op('companies.campaignManagement.create'),
			delete: op('companies.campaignManagement.delete'),
			update: op('companies.campaignManagement.update'),
		},
		campaignManagementAccountHolders: {
			get: op('companies.campaignManagementAccountHolders.get'),
		},
		campaignManagementStatus: {
			create: op('companies.campaignManagementStatus.create'),
		},
		clientCertificates: {
			create: op('companies.clientCertificates.create'),
			list: op('companies.clientCertificates.list'),
		},
		get: op('companies.get'),
		list: op('companies.list'),
		merchants: {
			list: op('companies.merchants.list'),
		},
		nonprofits: {
			create: op('companies.nonprofits.create'),
		},
		shippingLocations: {
			create: op('companies.shippingLocations.create'),
			list: op('companies.shippingLocations.list'),
		},
		terminalActions: {
			get: op('companies.terminalActions.get'),
			list: op('companies.terminalActions.list'),
		},
		terminalLogos: {
			get: op('companies.terminalLogos.get'),
			update: op('companies.terminalLogos.update'),
		},
		terminalModels: {
			list: op('companies.terminalModels.list'),
		},
		terminalOrders: {
			create: op('companies.terminalOrders.create'),
			get: op('companies.terminalOrders.get'),
			list: op('companies.terminalOrders.list'),
			update: op('companies.terminalOrders.update'),
		},
		terminalOrdersCancel: {
			create: op('companies.terminalOrdersCancel.create'),
		},
		terminalProducts: {
			list: op('companies.terminalProducts.list'),
		},
		terminalSettings: {
			get: op('companies.terminalSettings.get'),
			update: op('companies.terminalSettings.update'),
		},
		terminalThemes: {
			create: op('companies.terminalThemes.create'),
			delete: op('companies.terminalThemes.delete'),
			get: op('companies.terminalThemes.get'),
			list: op('companies.terminalThemes.list'),
			update: op('companies.terminalThemes.update'),
		},
		terminalThemesApply: {
			create: op('companies.terminalThemesApply.create'),
		},
		terminalThemesAssets: {
			create: op('companies.terminalThemesAssets.create'),
			delete: op('companies.terminalThemesAssets.delete'),
		},
		terminalThemesAssetsReplace: {
			create: op('companies.terminalThemesAssetsReplace.create'),
		},
		terminalThemesUnapply: {
			create: op('companies.terminalThemesUnapply.create'),
		},
		users: {
			create: op('companies.users.create'),
			get: op('companies.users.get'),
			list: op('companies.users.list'),
			update: op('companies.users.update'),
		},
		webhooks: {
			create: op('companies.webhooks.create'),
			delete: op('companies.webhooks.delete'),
			generateHmac: op('companies.webhooks.generateHmac'),
			get: op('companies.webhooks.get'),
			list: op('companies.webhooks.list'),
			test: op('companies.webhooks.test'),
			update: op('companies.webhooks.update'),
		},
	},
	donationCampaigns: {
		create: op('donationCampaigns.create'),
	},
	donations: {
		create: op('donations.create'),
	},
	forward: {
		create: op('forward.create'),
	},
	me: {
		allowedOrigins: {
			create: op('me.allowedOrigins.create'),
			delete: op('me.allowedOrigins.delete'),
			get: op('me.allowedOrigins.get'),
			list: op('me.allowedOrigins.list'),
		},
		generateClientKey: {
			create: op('me.generateClientKey.create'),
		},
	},
	merchants: {
		activate: op('merchants.activate'),
		apiCredentials: {
			create: op('merchants.apiCredentials.create'),
			generateApiKey: op('merchants.apiCredentials.generateApiKey'),
			get: op('merchants.apiCredentials.get'),
			list: op('merchants.apiCredentials.list'),
			update: op('merchants.apiCredentials.update'),
		},
		apiCredentialsAllowedOrigins: {
			create: op('merchants.apiCredentialsAllowedOrigins.create'),
			delete: op('merchants.apiCredentialsAllowedOrigins.delete'),
			get: op('merchants.apiCredentialsAllowedOrigins.get'),
			list: op('merchants.apiCredentialsAllowedOrigins.list'),
		},
		apiCredentialsGenerateClientKey: {
			create: op('merchants.apiCredentialsGenerateClientKey.create'),
		},
		billingEntities: {
			list: op('merchants.billingEntities.list'),
		},
		create: op('merchants.create'),
		get: op('merchants.get'),
		list: op('merchants.list'),
		paymentMethodSettings: {
			create: op('merchants.paymentMethodSettings.create'),
			get: op('merchants.paymentMethodSettings.get'),
			list: op('merchants.paymentMethodSettings.list'),
			update: op('merchants.paymentMethodSettings.update'),
		},
		paymentMethodSettingsAddApplePayDomains: {
			create: op('merchants.paymentMethodSettingsAddApplePayDomains.create'),
		},
		paymentMethodSettingsGetApplePayDomains: {
			get: op('merchants.paymentMethodSettingsGetApplePayDomains.get'),
		},
		payoutSettings: {
			create: op('merchants.payoutSettings.create'),
			delete: op('merchants.payoutSettings.delete'),
			get: op('merchants.payoutSettings.get'),
			list: op('merchants.payoutSettings.list'),
			update: op('merchants.payoutSettings.update'),
		},
		shippingLocations: {
			create: op('merchants.shippingLocations.create'),
			list: op('merchants.shippingLocations.list'),
		},
		splitConfigurations: {
			addRule: op('merchants.splitConfigurations.addRule'),
			create: op('merchants.splitConfigurations.create'),
			delete: op('merchants.splitConfigurations.delete'),
			get: op('merchants.splitConfigurations.get'),
			list: op('merchants.splitConfigurations.list'),
			update: op('merchants.splitConfigurations.update'),
		},
		splitConfigurationsRules: {
			delete: op('merchants.splitConfigurationsRules.delete'),
			update: op('merchants.splitConfigurationsRules.update'),
		},
		splitConfigurationsRulesSplitLogic: {
			update: op('merchants.splitConfigurationsRulesSplitLogic.update'),
		},
		stores: {
			create: op('merchants.stores.create'),
			get: op('merchants.stores.get'),
			list: op('merchants.stores.list'),
			update: op('merchants.stores.update'),
		},
		storesTerminalLogos: {
			get: op('merchants.storesTerminalLogos.get'),
			update: op('merchants.storesTerminalLogos.update'),
		},
		storesTerminalSettings: {
			get: op('merchants.storesTerminalSettings.get'),
			update: op('merchants.storesTerminalSettings.update'),
		},
		terminalLogos: {
			get: op('merchants.terminalLogos.get'),
			update: op('merchants.terminalLogos.update'),
		},
		terminalModels: {
			list: op('merchants.terminalModels.list'),
		},
		terminalOrders: {
			create: op('merchants.terminalOrders.create'),
			get: op('merchants.terminalOrders.get'),
			list: op('merchants.terminalOrders.list'),
			update: op('merchants.terminalOrders.update'),
		},
		terminalOrdersCancel: {
			create: op('merchants.terminalOrdersCancel.create'),
		},
		terminalProducts: {
			list: op('merchants.terminalProducts.list'),
		},
		terminalSettings: {
			get: op('merchants.terminalSettings.get'),
			update: op('merchants.terminalSettings.update'),
		},
		terminalThemes: {
			create: op('merchants.terminalThemes.create'),
			delete: op('merchants.terminalThemes.delete'),
			get: op('merchants.terminalThemes.get'),
			list: op('merchants.terminalThemes.list'),
			update: op('merchants.terminalThemes.update'),
		},
		terminalThemesApply: {
			create: op('merchants.terminalThemesApply.create'),
		},
		terminalThemesAssets: {
			create: op('merchants.terminalThemesAssets.create'),
			delete: op('merchants.terminalThemesAssets.delete'),
		},
		terminalThemesAssetsReplace: {
			create: op('merchants.terminalThemesAssetsReplace.create'),
		},
		terminalThemesUnapply: {
			create: op('merchants.terminalThemesUnapply.create'),
		},
		users: {
			create: op('merchants.users.create'),
			get: op('merchants.users.get'),
			list: op('merchants.users.list'),
			update: op('merchants.users.update'),
		},
		webhooks: {
			create: op('merchants.webhooks.create'),
			delete: op('merchants.webhooks.delete'),
			generateHmac: op('merchants.webhooks.generateHmac'),
			get: op('merchants.webhooks.get'),
			list: op('merchants.webhooks.list'),
			test: op('merchants.webhooks.test'),
			update: op('merchants.webhooks.update'),
		},
	},
	orders: {
		cancel: {
			create: op('orders.cancel.create'),
		},
		create: op('orders.create'),
	},
	paymentLinks: {
		create: op('paymentLinks.create'),
		get: op('paymentLinks.get'),
		update: op('paymentLinks.update'),
	},
	paymentMethods: {
		balance: {
			create: op('paymentMethods.balance.create'),
		},
		list: op('paymentMethods.list'),
	},
	payments: {
		cancel: op('payments.cancel'),
		cancelByReference: op('payments.cancelByReference'),
		capture: op('payments.capture'),
		create: op('payments.create'),
		refund: op('payments.refund'),
		reverse: op('payments.reverse'),
		submitDetails: op('payments.submitDetails'),
		updateAmount: op('payments.updateAmount'),
	},
	paypal: {
		updateOrder: {
			create: op('paypal.updateOrder.create'),
		},
	},
	sessions: {
		create: op('sessions.create'),
		get: op('sessions.get'),
		update: op('sessions.update'),
	},
	storedPaymentMethods: {
		create: op('storedPaymentMethods.create'),
		delete: op('storedPaymentMethods.delete'),
		list: op('storedPaymentMethods.list'),
	},
	stores: {
		create: op('stores.create'),
		get: op('stores.get'),
		list: op('stores.list'),
		terminalLogos: {
			get: op('stores.terminalLogos.get'),
			update: op('stores.terminalLogos.update'),
		},
		terminalSettings: {
			get: op('stores.terminalSettings.get'),
			update: op('stores.terminalSettings.update'),
		},
		terminalThemesApply: {
			create: op('stores.terminalThemesApply.create'),
		},
		terminalThemesUnapply: {
			create: op('stores.terminalThemesUnapply.create'),
		},
		update: op('stores.update'),
	},
	terminals: {
		list: op('terminals.list'),
		reassign: {
			create: op('terminals.reassign.create'),
		},
		scheduleActions: {
			create: op('terminals.scheduleActions.create'),
		},
		terminalLogos: {
			get: op('terminals.terminalLogos.get'),
			update: op('terminals.terminalLogos.update'),
		},
		terminalSettings: {
			get: op('terminals.terminalSettings.get'),
			update: op('terminals.terminalSettings.update'),
		},
		terminalThemesApply: {
			create: op('terminals.terminalThemesApply.create'),
		},
		terminalThemesUnapply: {
			create: op('terminals.terminalThemesUnapply.create'),
		},
	},
	validateShopperId: {
		create: op('validateShopperId.create'),
	},
	verifyShopperTaxIdentification: {
		create: op('verifyShopperTaxIdentification.create'),
	},
} as const;

export const adyenEndpointSchemas = {
	'account.get': adyenSchemaEntry('account.get'),
	'applePay.sessions.create': adyenSchemaEntry('applePay.sessions.create'),
	'calculateTax.create': adyenSchemaEntry('calculateTax.create'),
	'cardDetails.create': adyenSchemaEntry('cardDetails.create'),
	'companies.androidApps.create': adyenSchemaEntry(
		'companies.androidApps.create',
	),
	'companies.androidApps.get': adyenSchemaEntry('companies.androidApps.get'),
	'companies.androidApps.list': adyenSchemaEntry('companies.androidApps.list'),
	'companies.androidApps.update': adyenSchemaEntry(
		'companies.androidApps.update',
	),
	'companies.androidCertificates.create': adyenSchemaEntry(
		'companies.androidCertificates.create',
	),
	'companies.androidCertificates.list': adyenSchemaEntry(
		'companies.androidCertificates.list',
	),
	'companies.apiCredentials.create': adyenSchemaEntry(
		'companies.apiCredentials.create',
	),
	'companies.apiCredentials.generateApiKey': adyenSchemaEntry(
		'companies.apiCredentials.generateApiKey',
	),
	'companies.apiCredentials.get': adyenSchemaEntry(
		'companies.apiCredentials.get',
	),
	'companies.apiCredentials.list': adyenSchemaEntry(
		'companies.apiCredentials.list',
	),
	'companies.apiCredentials.update': adyenSchemaEntry(
		'companies.apiCredentials.update',
	),
	'companies.apiCredentialsAllowedOrigins.create': adyenSchemaEntry(
		'companies.apiCredentialsAllowedOrigins.create',
	),
	'companies.apiCredentialsAllowedOrigins.delete': adyenSchemaEntry(
		'companies.apiCredentialsAllowedOrigins.delete',
	),
	'companies.apiCredentialsAllowedOrigins.get': adyenSchemaEntry(
		'companies.apiCredentialsAllowedOrigins.get',
	),
	'companies.apiCredentialsAllowedOrigins.list': adyenSchemaEntry(
		'companies.apiCredentialsAllowedOrigins.list',
	),
	'companies.apiCredentialsGenerateClientKey.create': adyenSchemaEntry(
		'companies.apiCredentialsGenerateClientKey.create',
	),
	'companies.billingEntities.list': adyenSchemaEntry(
		'companies.billingEntities.list',
	),
	'companies.campaignManagement.create': adyenSchemaEntry(
		'companies.campaignManagement.create',
	),
	'companies.campaignManagement.delete': adyenSchemaEntry(
		'companies.campaignManagement.delete',
	),
	'companies.campaignManagement.update': adyenSchemaEntry(
		'companies.campaignManagement.update',
	),
	'companies.campaignManagementAccountHolders.get': adyenSchemaEntry(
		'companies.campaignManagementAccountHolders.get',
	),
	'companies.campaignManagementStatus.create': adyenSchemaEntry(
		'companies.campaignManagementStatus.create',
	),
	'companies.clientCertificates.create': adyenSchemaEntry(
		'companies.clientCertificates.create',
	),
	'companies.clientCertificates.list': adyenSchemaEntry(
		'companies.clientCertificates.list',
	),
	'companies.get': adyenSchemaEntry('companies.get'),
	'companies.list': adyenSchemaEntry('companies.list'),
	'companies.merchants.list': adyenSchemaEntry('companies.merchants.list'),
	'companies.nonprofits.create': adyenSchemaEntry(
		'companies.nonprofits.create',
	),
	'companies.shippingLocations.create': adyenSchemaEntry(
		'companies.shippingLocations.create',
	),
	'companies.shippingLocations.list': adyenSchemaEntry(
		'companies.shippingLocations.list',
	),
	'companies.terminalActions.get': adyenSchemaEntry(
		'companies.terminalActions.get',
	),
	'companies.terminalActions.list': adyenSchemaEntry(
		'companies.terminalActions.list',
	),
	'companies.terminalLogos.get': adyenSchemaEntry(
		'companies.terminalLogos.get',
	),
	'companies.terminalLogos.update': adyenSchemaEntry(
		'companies.terminalLogos.update',
	),
	'companies.terminalModels.list': adyenSchemaEntry(
		'companies.terminalModels.list',
	),
	'companies.terminalOrders.create': adyenSchemaEntry(
		'companies.terminalOrders.create',
	),
	'companies.terminalOrders.get': adyenSchemaEntry(
		'companies.terminalOrders.get',
	),
	'companies.terminalOrders.list': adyenSchemaEntry(
		'companies.terminalOrders.list',
	),
	'companies.terminalOrders.update': adyenSchemaEntry(
		'companies.terminalOrders.update',
	),
	'companies.terminalOrdersCancel.create': adyenSchemaEntry(
		'companies.terminalOrdersCancel.create',
	),
	'companies.terminalProducts.list': adyenSchemaEntry(
		'companies.terminalProducts.list',
	),
	'companies.terminalSettings.get': adyenSchemaEntry(
		'companies.terminalSettings.get',
	),
	'companies.terminalSettings.update': adyenSchemaEntry(
		'companies.terminalSettings.update',
	),
	'companies.terminalThemes.create': adyenSchemaEntry(
		'companies.terminalThemes.create',
	),
	'companies.terminalThemes.delete': adyenSchemaEntry(
		'companies.terminalThemes.delete',
	),
	'companies.terminalThemes.get': adyenSchemaEntry(
		'companies.terminalThemes.get',
	),
	'companies.terminalThemes.list': adyenSchemaEntry(
		'companies.terminalThemes.list',
	),
	'companies.terminalThemes.update': adyenSchemaEntry(
		'companies.terminalThemes.update',
	),
	'companies.terminalThemesApply.create': adyenSchemaEntry(
		'companies.terminalThemesApply.create',
	),
	'companies.terminalThemesAssets.create': adyenSchemaEntry(
		'companies.terminalThemesAssets.create',
	),
	'companies.terminalThemesAssets.delete': adyenSchemaEntry(
		'companies.terminalThemesAssets.delete',
	),
	'companies.terminalThemesAssetsReplace.create': adyenSchemaEntry(
		'companies.terminalThemesAssetsReplace.create',
	),
	'companies.terminalThemesUnapply.create': adyenSchemaEntry(
		'companies.terminalThemesUnapply.create',
	),
	'companies.users.create': adyenSchemaEntry('companies.users.create'),
	'companies.users.get': adyenSchemaEntry('companies.users.get'),
	'companies.users.list': adyenSchemaEntry('companies.users.list'),
	'companies.users.update': adyenSchemaEntry('companies.users.update'),
	'companies.webhooks.create': adyenSchemaEntry('companies.webhooks.create'),
	'companies.webhooks.delete': adyenSchemaEntry('companies.webhooks.delete'),
	'companies.webhooks.generateHmac': adyenSchemaEntry(
		'companies.webhooks.generateHmac',
	),
	'companies.webhooks.get': adyenSchemaEntry('companies.webhooks.get'),
	'companies.webhooks.list': adyenSchemaEntry('companies.webhooks.list'),
	'companies.webhooks.test': adyenSchemaEntry('companies.webhooks.test'),
	'companies.webhooks.update': adyenSchemaEntry('companies.webhooks.update'),
	'donationCampaigns.create': adyenSchemaEntry('donationCampaigns.create'),
	'donations.create': adyenSchemaEntry('donations.create'),
	'forward.create': adyenSchemaEntry('forward.create'),
	'me.allowedOrigins.create': adyenSchemaEntry('me.allowedOrigins.create'),
	'me.allowedOrigins.delete': adyenSchemaEntry('me.allowedOrigins.delete'),
	'me.allowedOrigins.get': adyenSchemaEntry('me.allowedOrigins.get'),
	'me.allowedOrigins.list': adyenSchemaEntry('me.allowedOrigins.list'),
	'me.generateClientKey.create': adyenSchemaEntry(
		'me.generateClientKey.create',
	),
	'merchants.activate': adyenSchemaEntry('merchants.activate'),
	'merchants.apiCredentials.create': adyenSchemaEntry(
		'merchants.apiCredentials.create',
	),
	'merchants.apiCredentials.generateApiKey': adyenSchemaEntry(
		'merchants.apiCredentials.generateApiKey',
	),
	'merchants.apiCredentials.get': adyenSchemaEntry(
		'merchants.apiCredentials.get',
	),
	'merchants.apiCredentials.list': adyenSchemaEntry(
		'merchants.apiCredentials.list',
	),
	'merchants.apiCredentials.update': adyenSchemaEntry(
		'merchants.apiCredentials.update',
	),
	'merchants.apiCredentialsAllowedOrigins.create': adyenSchemaEntry(
		'merchants.apiCredentialsAllowedOrigins.create',
	),
	'merchants.apiCredentialsAllowedOrigins.delete': adyenSchemaEntry(
		'merchants.apiCredentialsAllowedOrigins.delete',
	),
	'merchants.apiCredentialsAllowedOrigins.get': adyenSchemaEntry(
		'merchants.apiCredentialsAllowedOrigins.get',
	),
	'merchants.apiCredentialsAllowedOrigins.list': adyenSchemaEntry(
		'merchants.apiCredentialsAllowedOrigins.list',
	),
	'merchants.apiCredentialsGenerateClientKey.create': adyenSchemaEntry(
		'merchants.apiCredentialsGenerateClientKey.create',
	),
	'merchants.billingEntities.list': adyenSchemaEntry(
		'merchants.billingEntities.list',
	),
	'merchants.create': adyenSchemaEntry('merchants.create'),
	'merchants.get': adyenSchemaEntry('merchants.get'),
	'merchants.list': adyenSchemaEntry('merchants.list'),
	'merchants.paymentMethodSettings.create': adyenSchemaEntry(
		'merchants.paymentMethodSettings.create',
	),
	'merchants.paymentMethodSettings.get': adyenSchemaEntry(
		'merchants.paymentMethodSettings.get',
	),
	'merchants.paymentMethodSettings.list': adyenSchemaEntry(
		'merchants.paymentMethodSettings.list',
	),
	'merchants.paymentMethodSettings.update': adyenSchemaEntry(
		'merchants.paymentMethodSettings.update',
	),
	'merchants.paymentMethodSettingsAddApplePayDomains.create': adyenSchemaEntry(
		'merchants.paymentMethodSettingsAddApplePayDomains.create',
	),
	'merchants.paymentMethodSettingsGetApplePayDomains.get': adyenSchemaEntry(
		'merchants.paymentMethodSettingsGetApplePayDomains.get',
	),
	'merchants.payoutSettings.create': adyenSchemaEntry(
		'merchants.payoutSettings.create',
	),
	'merchants.payoutSettings.delete': adyenSchemaEntry(
		'merchants.payoutSettings.delete',
	),
	'merchants.payoutSettings.get': adyenSchemaEntry(
		'merchants.payoutSettings.get',
	),
	'merchants.payoutSettings.list': adyenSchemaEntry(
		'merchants.payoutSettings.list',
	),
	'merchants.payoutSettings.update': adyenSchemaEntry(
		'merchants.payoutSettings.update',
	),
	'merchants.shippingLocations.create': adyenSchemaEntry(
		'merchants.shippingLocations.create',
	),
	'merchants.shippingLocations.list': adyenSchemaEntry(
		'merchants.shippingLocations.list',
	),
	'merchants.splitConfigurations.addRule': adyenSchemaEntry(
		'merchants.splitConfigurations.addRule',
	),
	'merchants.splitConfigurations.create': adyenSchemaEntry(
		'merchants.splitConfigurations.create',
	),
	'merchants.splitConfigurations.delete': adyenSchemaEntry(
		'merchants.splitConfigurations.delete',
	),
	'merchants.splitConfigurations.get': adyenSchemaEntry(
		'merchants.splitConfigurations.get',
	),
	'merchants.splitConfigurations.list': adyenSchemaEntry(
		'merchants.splitConfigurations.list',
	),
	'merchants.splitConfigurations.update': adyenSchemaEntry(
		'merchants.splitConfigurations.update',
	),
	'merchants.splitConfigurationsRules.delete': adyenSchemaEntry(
		'merchants.splitConfigurationsRules.delete',
	),
	'merchants.splitConfigurationsRules.update': adyenSchemaEntry(
		'merchants.splitConfigurationsRules.update',
	),
	'merchants.splitConfigurationsRulesSplitLogic.update': adyenSchemaEntry(
		'merchants.splitConfigurationsRulesSplitLogic.update',
	),
	'merchants.stores.create': adyenSchemaEntry('merchants.stores.create'),
	'merchants.stores.get': adyenSchemaEntry('merchants.stores.get'),
	'merchants.stores.list': adyenSchemaEntry('merchants.stores.list'),
	'merchants.stores.update': adyenSchemaEntry('merchants.stores.update'),
	'merchants.storesTerminalLogos.get': adyenSchemaEntry(
		'merchants.storesTerminalLogos.get',
	),
	'merchants.storesTerminalLogos.update': adyenSchemaEntry(
		'merchants.storesTerminalLogos.update',
	),
	'merchants.storesTerminalSettings.get': adyenSchemaEntry(
		'merchants.storesTerminalSettings.get',
	),
	'merchants.storesTerminalSettings.update': adyenSchemaEntry(
		'merchants.storesTerminalSettings.update',
	),
	'merchants.terminalLogos.get': adyenSchemaEntry(
		'merchants.terminalLogos.get',
	),
	'merchants.terminalLogos.update': adyenSchemaEntry(
		'merchants.terminalLogos.update',
	),
	'merchants.terminalModels.list': adyenSchemaEntry(
		'merchants.terminalModels.list',
	),
	'merchants.terminalOrders.create': adyenSchemaEntry(
		'merchants.terminalOrders.create',
	),
	'merchants.terminalOrders.get': adyenSchemaEntry(
		'merchants.terminalOrders.get',
	),
	'merchants.terminalOrders.list': adyenSchemaEntry(
		'merchants.terminalOrders.list',
	),
	'merchants.terminalOrders.update': adyenSchemaEntry(
		'merchants.terminalOrders.update',
	),
	'merchants.terminalOrdersCancel.create': adyenSchemaEntry(
		'merchants.terminalOrdersCancel.create',
	),
	'merchants.terminalProducts.list': adyenSchemaEntry(
		'merchants.terminalProducts.list',
	),
	'merchants.terminalSettings.get': adyenSchemaEntry(
		'merchants.terminalSettings.get',
	),
	'merchants.terminalSettings.update': adyenSchemaEntry(
		'merchants.terminalSettings.update',
	),
	'merchants.terminalThemes.create': adyenSchemaEntry(
		'merchants.terminalThemes.create',
	),
	'merchants.terminalThemes.delete': adyenSchemaEntry(
		'merchants.terminalThemes.delete',
	),
	'merchants.terminalThemes.get': adyenSchemaEntry(
		'merchants.terminalThemes.get',
	),
	'merchants.terminalThemes.list': adyenSchemaEntry(
		'merchants.terminalThemes.list',
	),
	'merchants.terminalThemes.update': adyenSchemaEntry(
		'merchants.terminalThemes.update',
	),
	'merchants.terminalThemesApply.create': adyenSchemaEntry(
		'merchants.terminalThemesApply.create',
	),
	'merchants.terminalThemesAssets.create': adyenSchemaEntry(
		'merchants.terminalThemesAssets.create',
	),
	'merchants.terminalThemesAssets.delete': adyenSchemaEntry(
		'merchants.terminalThemesAssets.delete',
	),
	'merchants.terminalThemesAssetsReplace.create': adyenSchemaEntry(
		'merchants.terminalThemesAssetsReplace.create',
	),
	'merchants.terminalThemesUnapply.create': adyenSchemaEntry(
		'merchants.terminalThemesUnapply.create',
	),
	'merchants.users.create': adyenSchemaEntry('merchants.users.create'),
	'merchants.users.get': adyenSchemaEntry('merchants.users.get'),
	'merchants.users.list': adyenSchemaEntry('merchants.users.list'),
	'merchants.users.update': adyenSchemaEntry('merchants.users.update'),
	'merchants.webhooks.create': adyenSchemaEntry('merchants.webhooks.create'),
	'merchants.webhooks.delete': adyenSchemaEntry('merchants.webhooks.delete'),
	'merchants.webhooks.generateHmac': adyenSchemaEntry(
		'merchants.webhooks.generateHmac',
	),
	'merchants.webhooks.get': adyenSchemaEntry('merchants.webhooks.get'),
	'merchants.webhooks.list': adyenSchemaEntry('merchants.webhooks.list'),
	'merchants.webhooks.test': adyenSchemaEntry('merchants.webhooks.test'),
	'merchants.webhooks.update': adyenSchemaEntry('merchants.webhooks.update'),
	'orders.cancel.create': adyenSchemaEntry('orders.cancel.create'),
	'orders.create': adyenSchemaEntry('orders.create'),
	'paymentLinks.create': adyenSchemaEntry('paymentLinks.create'),
	'paymentLinks.get': adyenSchemaEntry('paymentLinks.get'),
	'paymentLinks.update': adyenSchemaEntry('paymentLinks.update'),
	'paymentMethods.balance.create': adyenSchemaEntry(
		'paymentMethods.balance.create',
	),
	'paymentMethods.list': adyenSchemaEntry('paymentMethods.list'),
	'payments.cancel': adyenSchemaEntry('payments.cancel'),
	'payments.cancelByReference': adyenSchemaEntry('payments.cancelByReference'),
	'payments.capture': adyenSchemaEntry('payments.capture'),
	'payments.create': adyenSchemaEntry('payments.create'),
	'payments.refund': adyenSchemaEntry('payments.refund'),
	'payments.reverse': adyenSchemaEntry('payments.reverse'),
	'payments.submitDetails': adyenSchemaEntry('payments.submitDetails'),
	'payments.updateAmount': adyenSchemaEntry('payments.updateAmount'),
	'paypal.updateOrder.create': adyenSchemaEntry('paypal.updateOrder.create'),
	'sessions.create': adyenSchemaEntry('sessions.create'),
	'sessions.get': adyenSchemaEntry('sessions.get'),
	'sessions.update': adyenSchemaEntry('sessions.update'),
	'storedPaymentMethods.create': adyenSchemaEntry(
		'storedPaymentMethods.create',
	),
	'storedPaymentMethods.delete': adyenSchemaEntry(
		'storedPaymentMethods.delete',
	),
	'storedPaymentMethods.list': adyenSchemaEntry('storedPaymentMethods.list'),
	'stores.create': adyenSchemaEntry('stores.create'),
	'stores.get': adyenSchemaEntry('stores.get'),
	'stores.list': adyenSchemaEntry('stores.list'),
	'stores.terminalLogos.get': adyenSchemaEntry('stores.terminalLogos.get'),
	'stores.terminalLogos.update': adyenSchemaEntry(
		'stores.terminalLogos.update',
	),
	'stores.terminalSettings.get': adyenSchemaEntry(
		'stores.terminalSettings.get',
	),
	'stores.terminalSettings.update': adyenSchemaEntry(
		'stores.terminalSettings.update',
	),
	'stores.terminalThemesApply.create': adyenSchemaEntry(
		'stores.terminalThemesApply.create',
	),
	'stores.terminalThemesUnapply.create': adyenSchemaEntry(
		'stores.terminalThemesUnapply.create',
	),
	'stores.update': adyenSchemaEntry('stores.update'),
	'terminals.list': adyenSchemaEntry('terminals.list'),
	'terminals.reassign.create': adyenSchemaEntry('terminals.reassign.create'),
	'terminals.scheduleActions.create': adyenSchemaEntry(
		'terminals.scheduleActions.create',
	),
	'terminals.terminalLogos.get': adyenSchemaEntry(
		'terminals.terminalLogos.get',
	),
	'terminals.terminalLogos.update': adyenSchemaEntry(
		'terminals.terminalLogos.update',
	),
	'terminals.terminalSettings.get': adyenSchemaEntry(
		'terminals.terminalSettings.get',
	),
	'terminals.terminalSettings.update': adyenSchemaEntry(
		'terminals.terminalSettings.update',
	),
	'terminals.terminalThemesApply.create': adyenSchemaEntry(
		'terminals.terminalThemesApply.create',
	),
	'terminals.terminalThemesUnapply.create': adyenSchemaEntry(
		'terminals.terminalThemesUnapply.create',
	),
	'validateShopperId.create': adyenSchemaEntry('validateShopperId.create'),
	'verifyShopperTaxIdentification.create': adyenSchemaEntry(
		'verifyShopperTaxIdentification.create',
	),
} satisfies RequiredPluginEndpointSchemas<typeof adyenEndpointsNested>;

export const adyenEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get API credential details.',
	},
	'applePay.sessions.create': {
		riskLevel: 'write',
		description: 'Get an Apple Pay session.',
	},
	'calculateTax.create': {
		riskLevel: 'read',
		description: 'Calculate the tax for a transaction.',
	},
	'cardDetails.create': {
		riskLevel: 'read',
		description: 'Get the brands and other details of a card.',
	},
	'companies.androidApps.create': {
		riskLevel: 'write',
		description:
			'Upload Android App (POST /v3/companies/{companyId}/androidApps).',
	},
	'companies.androidApps.get': {
		riskLevel: 'read',
		description:
			'Get Android app (GET /v3/companies/{companyId}/androidApps/{id}).',
	},
	'companies.androidApps.list': {
		riskLevel: 'read',
		description: 'Get a list of Android apps.',
	},
	'companies.androidApps.update': {
		riskLevel: 'write',
		description: 'Reprocess Android App.',
	},
	'companies.androidCertificates.create': {
		riskLevel: 'write',
		description: 'Upload Android certificate.',
	},
	'companies.androidCertificates.list': {
		riskLevel: 'read',
		description: 'Get a list of Android certificates.',
	},
	'companies.apiCredentials.create': {
		riskLevel: 'destructive',
		description: 'Create an API credential.',
	},
	'companies.apiCredentials.generateApiKey': {
		riskLevel: 'destructive',
		description: 'Generate new API key.',
	},
	'companies.apiCredentials.get': {
		riskLevel: 'read',
		description: 'Get an API credential.',
	},
	'companies.apiCredentials.list': {
		riskLevel: 'read',
		description: 'Get a list of API credentials.',
	},
	'companies.apiCredentials.update': {
		riskLevel: 'destructive',
		description: 'Update an API credential.',
	},
	'companies.apiCredentialsAllowedOrigins.create': {
		riskLevel: 'destructive',
		description: 'Create an allowed origin.',
	},
	'companies.apiCredentialsAllowedOrigins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an allowed origin.',
	},
	'companies.apiCredentialsAllowedOrigins.get': {
		riskLevel: 'read',
		description: 'Get an allowed origin.',
	},
	'companies.apiCredentialsAllowedOrigins.list': {
		riskLevel: 'read',
		description: 'Get a list of allowed origins.',
	},
	'companies.apiCredentialsGenerateClientKey.create': {
		riskLevel: 'destructive',
		description: 'Generate new client key.',
	},
	'companies.billingEntities.list': {
		riskLevel: 'read',
		description: 'Get a list of billing entities.',
	},
	'companies.campaignManagement.create': {
		riskLevel: 'write',
		description: 'Create a donation campaign.',
	},
	'companies.campaignManagement.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a donation campaign.',
	},
	'companies.campaignManagement.update': {
		riskLevel: 'write',
		description: 'Update a donation campaign.',
	},
	'companies.campaignManagementAccountHolders.get': {
		riskLevel: 'read',
		description: 'Get the donation campaigns for an account holder.',
	},
	'companies.campaignManagementStatus.create': {
		riskLevel: 'write',
		description: 'Activate or end a donation campaign.',
	},
	'companies.clientCertificates.create': {
		riskLevel: 'write',
		description: 'Generate a client certificate.',
	},
	'companies.clientCertificates.list': {
		riskLevel: 'read',
		description: 'Retrieve all valid client certificates for this company.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get a company account.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Get a list of company accounts.',
	},
	'companies.merchants.list': {
		riskLevel: 'read',
		description: 'Get a list of merchant accounts.',
	},
	'companies.nonprofits.create': {
		riskLevel: 'read',
		description: 'Get a list of nonprofits.',
	},
	'companies.shippingLocations.create': {
		riskLevel: 'destructive',
		description: 'Create a shipping location.',
	},
	'companies.shippingLocations.list': {
		riskLevel: 'read',
		description: 'Get a list of shipping locations.',
	},
	'companies.terminalActions.get': {
		riskLevel: 'read',
		description:
			'Get terminal action (GET /v3/companies/{companyId}/terminalActions/{actionId}).',
	},
	'companies.terminalActions.list': {
		riskLevel: 'read',
		description: 'Get a list of terminal actions.',
	},
	'companies.terminalLogos.get': {
		riskLevel: 'read',
		description: 'Get the terminal logo.',
	},
	'companies.terminalLogos.update': {
		riskLevel: 'write',
		description: 'Update the terminal logo.',
	},
	'companies.terminalModels.list': {
		riskLevel: 'read',
		description: 'Get a list of terminal models.',
	},
	'companies.terminalOrders.create': {
		riskLevel: 'destructive',
		description:
			'Create an order (POST /v3/companies/{companyId}/terminalOrders).',
	},
	'companies.terminalOrders.get': {
		riskLevel: 'read',
		description:
			'Get an order (GET /v3/companies/{companyId}/terminalOrders/{orderId}).',
	},
	'companies.terminalOrders.list': {
		riskLevel: 'read',
		description: 'Get a list of orders.',
	},
	'companies.terminalOrders.update': {
		riskLevel: 'destructive',
		description:
			'Update an order (PATCH /v3/companies/{companyId}/terminalOrders/{orderId}).',
	},
	'companies.terminalOrdersCancel.create': {
		riskLevel: 'destructive',
		description:
			'Cancel an order (POST /v3/companies/{companyId}/terminalOrders/{orderId}/cancel).',
	},
	'companies.terminalProducts.list': {
		riskLevel: 'read',
		description: 'Get a list of terminal products.',
	},
	'companies.terminalSettings.get': {
		riskLevel: 'destructive',
		description: 'Get terminal settings.',
	},
	'companies.terminalSettings.update': {
		riskLevel: 'destructive',
		description: 'Update terminal settings.',
	},
	'companies.terminalThemes.create': {
		riskLevel: 'write',
		description: 'Create a terminal theme.',
	},
	'companies.terminalThemes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a terminal theme.',
	},
	'companies.terminalThemes.get': {
		riskLevel: 'read',
		description: 'Get a terminal theme.',
	},
	'companies.terminalThemes.list': {
		riskLevel: 'read',
		description: 'List terminal themes.',
	},
	'companies.terminalThemes.update': {
		riskLevel: 'write',
		description: 'Update the metadata of a terminal theme.',
	},
	'companies.terminalThemesApply.create': {
		riskLevel: 'write',
		description: 'Apply a terminal theme.',
	},
	'companies.terminalThemesAssets.create': {
		riskLevel: 'write',
		description: 'Add an asset to a terminal theme.',
	},
	'companies.terminalThemesAssets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an asset from a terminal theme.',
	},
	'companies.terminalThemesAssetsReplace.create': {
		riskLevel: 'write',
		description: 'Replace a theme asset.',
	},
	'companies.terminalThemesUnapply.create': {
		riskLevel: 'write',
		description: 'Unapply a terminal theme.',
	},
	'companies.users.create': {
		riskLevel: 'destructive',
		description: 'Create a new user (POST /v3/companies/{companyId}/users).',
	},
	'companies.users.get': {
		riskLevel: 'read',
		description:
			'Get user details (GET /v3/companies/{companyId}/users/{userId}).',
	},
	'companies.users.list': {
		riskLevel: 'read',
		description: 'Get a list of users (GET /v3/companies/{companyId}/users).',
	},
	'companies.users.update': {
		riskLevel: 'destructive',
		description:
			'Update user details (PATCH /v3/companies/{companyId}/users/{userId}).',
	},
	'companies.webhooks.create': {
		riskLevel: 'write',
		description: 'Set up a webhook (POST /v3/companies/{companyId}/webhooks).',
	},
	'companies.webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a webhook (DELETE /v3/companies/{companyId}/webhooks/{webhookId}).',
	},
	'companies.webhooks.generateHmac': {
		riskLevel: 'destructive',
		description: 'Generate an HMAC key.',
	},
	'companies.webhooks.get': {
		riskLevel: 'read',
		description:
			'Get a webhook (GET /v3/companies/{companyId}/webhooks/{webhookId}).',
	},
	'companies.webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhooks (GET /v3/companies/{companyId}/webhooks).',
	},
	'companies.webhooks.test': {
		riskLevel: 'destructive',
		description:
			'Test a webhook (POST /v3/companies/{companyId}/webhooks/{webhookId}/test).',
	},
	'companies.webhooks.update': {
		riskLevel: 'write',
		description:
			'Update a webhook (PATCH /v3/companies/{companyId}/webhooks/{webhookId}).',
	},
	'donationCampaigns.create': {
		riskLevel: 'read',
		description: 'Get a list of donation campaigns.',
	},
	'donations.create': {
		riskLevel: 'destructive',
		description: 'Make a donation (POST /v72/donations).',
	},
	'forward.create': {
		riskLevel: 'destructive',
		description: 'Forward stored payment details.',
	},
	'me.allowedOrigins.create': {
		riskLevel: 'write',
		description: 'Add allowed origin (POST /v3/me/allowedOrigins).',
	},
	'me.allowedOrigins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove allowed origin.',
	},
	'me.allowedOrigins.get': {
		riskLevel: 'read',
		description: 'Get allowed origin details.',
	},
	'me.allowedOrigins.list': {
		riskLevel: 'read',
		description: 'Get allowed origins (GET /v3/me/allowedOrigins).',
	},
	'me.generateClientKey.create': {
		riskLevel: 'destructive',
		description: 'Generate a client key.',
	},
	'merchants.activate': {
		riskLevel: 'write',
		description: 'Request to activate a merchant account.',
	},
	'merchants.apiCredentials.create': {
		riskLevel: 'destructive',
		description: 'Create an API credential.',
	},
	'merchants.apiCredentials.generateApiKey': {
		riskLevel: 'destructive',
		description: 'Generate new API key.',
	},
	'merchants.apiCredentials.get': {
		riskLevel: 'read',
		description: 'Get an API credential.',
	},
	'merchants.apiCredentials.list': {
		riskLevel: 'read',
		description: 'Get a list of API credentials.',
	},
	'merchants.apiCredentials.update': {
		riskLevel: 'destructive',
		description: 'Update an API credential.',
	},
	'merchants.apiCredentialsAllowedOrigins.create': {
		riskLevel: 'destructive',
		description: 'Create an allowed origin.',
	},
	'merchants.apiCredentialsAllowedOrigins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an allowed origin.',
	},
	'merchants.apiCredentialsAllowedOrigins.get': {
		riskLevel: 'read',
		description: 'Get an allowed origin.',
	},
	'merchants.apiCredentialsAllowedOrigins.list': {
		riskLevel: 'read',
		description: 'Get a list of allowed origins.',
	},
	'merchants.apiCredentialsGenerateClientKey.create': {
		riskLevel: 'destructive',
		description: 'Generate new client key.',
	},
	'merchants.billingEntities.list': {
		riskLevel: 'read',
		description: 'Get a list of billing entities.',
	},
	'merchants.create': {
		riskLevel: 'write',
		description: 'Create a merchant account.',
	},
	'merchants.get': {
		riskLevel: 'read',
		description: 'Get a merchant account.',
	},
	'merchants.list': {
		riskLevel: 'read',
		description: 'Get a list of merchant accounts.',
	},
	'merchants.paymentMethodSettings.create': {
		riskLevel: 'destructive',
		description: 'Request a payment method.',
	},
	'merchants.paymentMethodSettings.get': {
		riskLevel: 'destructive',
		description: 'Get payment method details.',
	},
	'merchants.paymentMethodSettings.list': {
		riskLevel: 'destructive',
		description: 'Get all payment methods.',
	},
	'merchants.paymentMethodSettings.update': {
		riskLevel: 'destructive',
		description: 'Update a payment method.',
	},
	'merchants.paymentMethodSettingsAddApplePayDomains.create': {
		riskLevel: 'write',
		description: 'Add an Apple Pay domain.',
	},
	'merchants.paymentMethodSettingsGetApplePayDomains.get': {
		riskLevel: 'read',
		description: 'Get Apple Pay domains.',
	},
	'merchants.payoutSettings.create': {
		riskLevel: 'destructive',
		description: 'Add a payout setting.',
	},
	'merchants.payoutSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a payout setting.',
	},
	'merchants.payoutSettings.get': {
		riskLevel: 'read',
		description: 'Get a payout setting.',
	},
	'merchants.payoutSettings.list': {
		riskLevel: 'read',
		description: 'Get a list of payout settings.',
	},
	'merchants.payoutSettings.update': {
		riskLevel: 'destructive',
		description: 'Update a payout setting.',
	},
	'merchants.shippingLocations.create': {
		riskLevel: 'destructive',
		description: 'Create a shipping location.',
	},
	'merchants.shippingLocations.list': {
		riskLevel: 'read',
		description: 'Get a list of shipping locations.',
	},
	'merchants.splitConfigurations.addRule': {
		riskLevel: 'write',
		description:
			'Create a rule (POST /v3/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}).',
	},
	'merchants.splitConfigurations.create': {
		riskLevel: 'write',
		description: 'Create a split configuration profile.',
	},
	'merchants.splitConfigurations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a split configuration profile.',
	},
	'merchants.splitConfigurations.get': {
		riskLevel: 'read',
		description: 'Get a split configuration profile.',
	},
	'merchants.splitConfigurations.list': {
		riskLevel: 'read',
		description: 'Get a list of split configuration profiles.',
	},
	'merchants.splitConfigurations.update': {
		riskLevel: 'write',
		description: 'Update the description of the split configuration profile.',
	},
	'merchants.splitConfigurationsRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a rule (DELETE /v3/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}).',
	},
	'merchants.splitConfigurationsRules.update': {
		riskLevel: 'write',
		description: 'Update the split conditions.',
	},
	'merchants.splitConfigurationsRulesSplitLogic.update': {
		riskLevel: 'write',
		description: 'Update the split logic.',
	},
	'merchants.stores.create': {
		riskLevel: 'write',
		description: 'Create a store (POST /v3/merchants/{merchantId}/stores).',
	},
	'merchants.stores.get': {
		riskLevel: 'read',
		description:
			'Get a store (GET /v3/merchants/{merchantId}/stores/{storeId}).',
	},
	'merchants.stores.list': {
		riskLevel: 'read',
		description: 'Get a list of stores.',
	},
	'merchants.stores.update': {
		riskLevel: 'destructive',
		description:
			'Update a store (PATCH /v3/merchants/{merchantId}/stores/{storeId}).',
	},
	'merchants.storesTerminalLogos.get': {
		riskLevel: 'read',
		description: 'Get the terminal logo.',
	},
	'merchants.storesTerminalLogos.update': {
		riskLevel: 'write',
		description: 'Update the terminal logo.',
	},
	'merchants.storesTerminalSettings.get': {
		riskLevel: 'destructive',
		description: 'Get terminal settings.',
	},
	'merchants.storesTerminalSettings.update': {
		riskLevel: 'destructive',
		description: 'Update terminal settings.',
	},
	'merchants.terminalLogos.get': {
		riskLevel: 'read',
		description: 'Get the terminal logo.',
	},
	'merchants.terminalLogos.update': {
		riskLevel: 'write',
		description: 'Update the terminal logo.',
	},
	'merchants.terminalModels.list': {
		riskLevel: 'read',
		description: 'Get a list of terminal models.',
	},
	'merchants.terminalOrders.create': {
		riskLevel: 'destructive',
		description:
			'Create an order (POST /v3/merchants/{merchantId}/terminalOrders).',
	},
	'merchants.terminalOrders.get': {
		riskLevel: 'read',
		description:
			'Get an order (GET /v3/merchants/{merchantId}/terminalOrders/{orderId}).',
	},
	'merchants.terminalOrders.list': {
		riskLevel: 'read',
		description: 'Get a list of orders.',
	},
	'merchants.terminalOrders.update': {
		riskLevel: 'destructive',
		description:
			'Update an order (PATCH /v3/merchants/{merchantId}/terminalOrders/{orderId}).',
	},
	'merchants.terminalOrdersCancel.create': {
		riskLevel: 'destructive',
		description:
			'Cancel an order (POST /v3/merchants/{merchantId}/terminalOrders/{orderId}/cancel).',
	},
	'merchants.terminalProducts.list': {
		riskLevel: 'read',
		description: 'Get a list of terminal products.',
	},
	'merchants.terminalSettings.get': {
		riskLevel: 'destructive',
		description: 'Get terminal settings.',
	},
	'merchants.terminalSettings.update': {
		riskLevel: 'destructive',
		description: 'Update terminal settings.',
	},
	'merchants.terminalThemes.create': {
		riskLevel: 'write',
		description: 'Create a terminal theme.',
	},
	'merchants.terminalThemes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a terminal theme.',
	},
	'merchants.terminalThemes.get': {
		riskLevel: 'read',
		description: 'Get a terminal theme.',
	},
	'merchants.terminalThemes.list': {
		riskLevel: 'read',
		description: 'List terminal themes.',
	},
	'merchants.terminalThemes.update': {
		riskLevel: 'write',
		description: 'Update the metadata of a terminal theme.',
	},
	'merchants.terminalThemesApply.create': {
		riskLevel: 'write',
		description: 'Apply a terminal theme.',
	},
	'merchants.terminalThemesAssets.create': {
		riskLevel: 'write',
		description: 'Add an asset to a terminal theme.',
	},
	'merchants.terminalThemesAssets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an asset from a terminal theme.',
	},
	'merchants.terminalThemesAssetsReplace.create': {
		riskLevel: 'write',
		description: 'Replace a theme asset.',
	},
	'merchants.terminalThemesUnapply.create': {
		riskLevel: 'write',
		description: 'Unapply a terminal theme.',
	},
	'merchants.users.create': {
		riskLevel: 'destructive',
		description: 'Create a new user (POST /v3/merchants/{merchantId}/users).',
	},
	'merchants.users.get': {
		riskLevel: 'read',
		description:
			'Get user details (GET /v3/merchants/{merchantId}/users/{userId}).',
	},
	'merchants.users.list': {
		riskLevel: 'read',
		description: 'Get a list of users (GET /v3/merchants/{merchantId}/users).',
	},
	'merchants.users.update': {
		riskLevel: 'destructive',
		description:
			'Update a user (PATCH /v3/merchants/{merchantId}/users/{userId}).',
	},
	'merchants.webhooks.create': {
		riskLevel: 'write',
		description: 'Set up a webhook (POST /v3/merchants/{merchantId}/webhooks).',
	},
	'merchants.webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a webhook (DELETE /v3/merchants/{merchantId}/webhooks/{webhookId}).',
	},
	'merchants.webhooks.generateHmac': {
		riskLevel: 'destructive',
		description: 'Generate an HMAC key.',
	},
	'merchants.webhooks.get': {
		riskLevel: 'read',
		description:
			'Get a webhook (GET /v3/merchants/{merchantId}/webhooks/{webhookId}).',
	},
	'merchants.webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhooks (GET /v3/merchants/{merchantId}/webhooks).',
	},
	'merchants.webhooks.test': {
		riskLevel: 'destructive',
		description:
			'Test a webhook (POST /v3/merchants/{merchantId}/webhooks/{webhookId}/test).',
	},
	'merchants.webhooks.update': {
		riskLevel: 'write',
		description:
			'Update a webhook (PATCH /v3/merchants/{merchantId}/webhooks/{webhookId}).',
	},
	'orders.cancel.create': {
		riskLevel: 'destructive',
		description: 'Cancel an order (POST /v72/orders/cancel).',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description: 'Create an order (POST /v72/orders).',
	},
	'paymentLinks.create': {
		riskLevel: 'write',
		description: 'Create a payment link.',
	},
	'paymentLinks.get': {
		riskLevel: 'read',
		description: 'Get a payment link (GET /v72/paymentLinks/{linkId}).',
	},
	'paymentLinks.update': {
		riskLevel: 'destructive',
		description: 'Update the status of a payment link.',
	},
	'paymentMethods.balance.create': {
		riskLevel: 'read',
		description: 'Get the balance of a gift card.',
	},
	'paymentMethods.list': {
		riskLevel: 'read',
		description: 'Get a list of available payment methods.',
	},
	'payments.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an authorised payment.',
	},
	'payments.cancelByReference': {
		riskLevel: 'destructive',
		description: 'Cancel an authorised payment.',
	},
	'payments.capture': {
		riskLevel: 'destructive',
		description: 'Capture an authorised payment.',
	},
	'payments.create': {
		riskLevel: 'destructive',
		description: 'Start a transaction (POST /v72/payments).',
	},
	'payments.refund': {
		riskLevel: 'destructive',
		description: 'Refund a captured payment.',
	},
	'payments.reverse': {
		riskLevel: 'destructive',
		description: 'Refund or cancel a payment.',
	},
	'payments.submitDetails': {
		riskLevel: 'destructive',
		description: 'Submit details for a payment.',
	},
	'payments.updateAmount': {
		riskLevel: 'destructive',
		description: 'Update an authorised amount.',
	},
	'paypal.updateOrder.create': {
		riskLevel: 'write',
		description: 'Updates the order for PayPal Express Checkout.',
	},
	'sessions.create': {
		riskLevel: 'write',
		description: 'Create a payment session.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Get the result of a payment session.',
	},
	'sessions.update': {
		riskLevel: 'write',
		description: 'Update a payment session.',
	},
	'storedPaymentMethods.create': {
		riskLevel: 'destructive',
		description: 'Create a token to store payment details.',
	},
	'storedPaymentMethods.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a token for stored payment details.',
	},
	'storedPaymentMethods.list': {
		riskLevel: 'read',
		description: 'Get tokens for stored payment details.',
	},
	'stores.create': {
		riskLevel: 'write',
		description: 'Create a store (POST /v3/stores).',
	},
	'stores.get': {
		riskLevel: 'read',
		description: 'Get a store (GET /v3/stores/{storeId}).',
	},
	'stores.list': {
		riskLevel: 'read',
		description: 'Get a list of stores.',
	},
	'stores.terminalLogos.get': {
		riskLevel: 'read',
		description: 'Get the terminal logo.',
	},
	'stores.terminalLogos.update': {
		riskLevel: 'write',
		description: 'Update the terminal logo.',
	},
	'stores.terminalSettings.get': {
		riskLevel: 'destructive',
		description: 'Get terminal settings.',
	},
	'stores.terminalSettings.update': {
		riskLevel: 'destructive',
		description: 'Update terminal settings.',
	},
	'stores.terminalThemesApply.create': {
		riskLevel: 'write',
		description: 'Apply a terminal theme.',
	},
	'stores.terminalThemesUnapply.create': {
		riskLevel: 'write',
		description: 'Unapply a terminal theme.',
	},
	'stores.update': {
		riskLevel: 'destructive',
		description: 'Update a store (PATCH /v3/stores/{storeId}).',
	},
	'terminals.list': {
		riskLevel: 'read',
		description: 'Get a list of terminals.',
	},
	'terminals.reassign.create': {
		riskLevel: 'destructive',
		description:
			'Reassign a terminal (POST /v3/terminals/{terminalId}/reassign).',
	},
	'terminals.scheduleActions.create': {
		riskLevel: 'write',
		description: 'Create a terminal action.',
	},
	'terminals.terminalLogos.get': {
		riskLevel: 'read',
		description: 'Get the terminal logo.',
	},
	'terminals.terminalLogos.update': {
		riskLevel: 'write',
		description:
			'Update the logo (PATCH /v3/terminals/{terminalId}/terminalLogos).',
	},
	'terminals.terminalSettings.get': {
		riskLevel: 'destructive',
		description: 'Get terminal settings.',
	},
	'terminals.terminalSettings.update': {
		riskLevel: 'destructive',
		description: 'Update terminal settings.',
	},
	'terminals.terminalThemesApply.create': {
		riskLevel: 'write',
		description: 'Apply a terminal theme.',
	},
	'terminals.terminalThemesUnapply.create': {
		riskLevel: 'write',
		description: 'Unapply a terminal theme.',
	},
	'validateShopperId.create': {
		riskLevel: 'write',
		description: 'Validates shopper Id.',
	},
	'verifyShopperTaxIdentification.create': {
		riskLevel: 'write',
		description: "Verify the shopper's tax identification.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof adyenEndpointsNested>;
