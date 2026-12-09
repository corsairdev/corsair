// Generated with endpoints/operation-types.ts from GetResponse's OpenAPI spec:
// one entry per operation in getresponse-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { getresponseSchemaEntry } from './openapi-schema';
import { createGetResponseOperation as op } from './operations';

export const getresponseEndpointsNested = {
	abTests: {
		cancel: op('abTests.cancel'),
		chooseWinner: op('abTests.chooseWinner'),
		create: op('abTests.create'),
		delete: op('abTests.delete'),
		get: op('abTests.get'),
		list: op('abTests.list'),
	},
	accounts: {
		get: op('accounts.get'),
		getBadge: op('accounts.getBadge'),
		getBilling: op('accounts.getBilling'),
		getBlocklist: op('accounts.getBlocklist'),
		getSendingLimits: op('accounts.getSendingLimits'),
		listIndustries: op('accounts.listIndustries'),
		listLoginHistory: op('accounts.listLoginHistory'),
		listTimezones: op('accounts.listTimezones'),
		update: op('accounts.update'),
		updateBadge: op('accounts.updateBadge'),
		updateBlocklist: op('accounts.updateBlocklist'),
	},
	addresses: {
		create: op('addresses.create'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		list: op('addresses.list'),
		update: op('addresses.update'),
	},
	autoresponders: {
		create: op('autoresponders.create'),
		delete: op('autoresponders.delete'),
		get: op('autoresponders.get'),
		getStatistics: op('autoresponders.getStatistics'),
		getThumbnail: op('autoresponders.getThumbnail'),
		list: op('autoresponders.list'),
		listStatistics: op('autoresponders.listStatistics'),
		update: op('autoresponders.update'),
	},
	callbacks: {
		disable: op('callbacks.disable'),
		get: op('callbacks.get'),
		update: op('callbacks.update'),
	},
	campaigns: {
		create: op('campaigns.create'),
		get: op('campaigns.get'),
		getBalanceStatistics: op('campaigns.getBalanceStatistics'),
		getBlocklist: op('campaigns.getBlocklist'),
		getListSizeStatistics: op('campaigns.getListSizeStatistics'),
		getLocationStatistics: op('campaigns.getLocationStatistics'),
		getOriginStatistics: op('campaigns.getOriginStatistics'),
		getRemovalStatistics: op('campaigns.getRemovalStatistics'),
		getSubscriptionStatistics: op('campaigns.getSubscriptionStatistics'),
		getSummaryStatistics: op('campaigns.getSummaryStatistics'),
		list: op('campaigns.list'),
		listContacts: op('campaigns.listContacts'),
		update: op('campaigns.update'),
		updateBlocklist: op('campaigns.updateBlocklist'),
	},
	carts: {
		create: op('carts.create'),
		delete: op('carts.delete'),
		get: op('carts.get'),
		list: op('carts.list'),
		update: op('carts.update'),
	},
	categories: {
		create: op('categories.create'),
		delete: op('categories.delete'),
		get: op('categories.get'),
		list: op('categories.list'),
		update: op('categories.update'),
	},
	clickTracks: {
		get: op('clickTracks.get'),
		list: op('clickTracks.list'),
	},
	contacts: {
		create: op('contacts.create'),
		createMany: op('contacts.createMany'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		listActivities: op('contacts.listActivities'),
		listConsents: op('contacts.listConsents'),
		update: op('contacts.update'),
		upsertCustomFields: op('contacts.upsertCustomFields'),
		upsertTags: op('contacts.upsertTags'),
	},
	customEvents: {
		create: op('customEvents.create'),
		delete: op('customEvents.delete'),
		get: op('customEvents.get'),
		list: op('customEvents.list'),
		trigger: op('customEvents.trigger'),
		update: op('customEvents.update'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		get: op('customFields.get'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	customReports: {
		create: op('customReports.create'),
		get: op('customReports.get'),
		list: op('customReports.list'),
	},
	ecommerce: {
		getPerformanceStatistics: op('ecommerce.getPerformanceStatistics'),
		getRevenueStatistics: op('ecommerce.getRevenueStatistics'),
	},
	files: {
		create: op('files.create'),
		delete: op('files.delete'),
		get: op('files.get'),
		getQuota: op('files.getQuota'),
		list: op('files.list'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		list: op('folders.list'),
	},
	forms: {
		get: op('forms.get'),
		list: op('forms.list'),
		listVariants: op('forms.listVariants'),
	},
	fromFields: {
		create: op('fromFields.create'),
		delete: op('fromFields.delete'),
		get: op('fromFields.get'),
		list: op('fromFields.list'),
		setDefault: op('fromFields.setDefault'),
	},
	gdprFields: {
		get: op('gdprFields.get'),
		list: op('gdprFields.list'),
	},
	images: {
		list: op('images.list'),
		upload: op('images.upload'),
	},
	imports: {
		create: op('imports.create'),
		get: op('imports.get'),
		list: op('imports.list'),
	},
	landingPages: {
		get: op('landingPages.get'),
		getPerformance: op('landingPages.getPerformance'),
		list: op('landingPages.list'),
	},
	legacyForms: {
		get: op('legacyForms.get'),
		list: op('legacyForms.list'),
	},
	legacyLandingPages: {
		get: op('legacyLandingPages.get'),
		list: op('legacyLandingPages.list'),
	},
	metaFields: {
		create: op('metaFields.create'),
		delete: op('metaFields.delete'),
		get: op('metaFields.get'),
		list: op('metaFields.list'),
		update: op('metaFields.update'),
	},
	newsletters: {
		cancel: op('newsletters.cancel'),
		create: op('newsletters.create'),
		delete: op('newsletters.delete'),
		get: op('newsletters.get'),
		getStatistics: op('newsletters.getStatistics'),
		getThumbnail: op('newsletters.getThumbnail'),
		list: op('newsletters.list'),
		listStatistics: op('newsletters.listStatistics'),
		sendDraft: op('newsletters.sendDraft'),
	},
	orders: {
		create: op('orders.create'),
		delete: op('orders.delete'),
		get: op('orders.get'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	popups: {
		get: op('popups.get'),
		getPerformance: op('popups.getPerformance'),
		list: op('popups.list'),
	},
	predefinedFields: {
		create: op('predefinedFields.create'),
		delete: op('predefinedFields.delete'),
		get: op('predefinedFields.get'),
		list: op('predefinedFields.list'),
		update: op('predefinedFields.update'),
	},
	productVariants: {
		create: op('productVariants.create'),
		delete: op('productVariants.delete'),
		get: op('productVariants.get'),
		list: op('productVariants.list'),
		update: op('productVariants.update'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
		upsertCategories: op('products.upsertCategories'),
		upsertMetaFields: op('products.upsertMetaFields'),
	},
	rssNewsletters: {
		create: op('rssNewsletters.create'),
		delete: op('rssNewsletters.delete'),
		get: op('rssNewsletters.get'),
		getStatistics: op('rssNewsletters.getStatistics'),
		list: op('rssNewsletters.list'),
		listStatistics: op('rssNewsletters.listStatistics'),
		update: op('rssNewsletters.update'),
	},
	searchContacts: {
		create: op('searchContacts.create'),
		delete: op('searchContacts.delete'),
		get: op('searchContacts.get'),
		list: op('searchContacts.list'),
		listContacts: op('searchContacts.listContacts'),
		search: op('searchContacts.search'),
		update: op('searchContacts.update'),
		upsertCustomFields: op('searchContacts.upsertCustomFields'),
	},
	shops: {
		create: op('shops.create'),
		delete: op('shops.delete'),
		get: op('shops.get'),
		list: op('shops.list'),
		update: op('shops.update'),
	},
	sms: {
		get: op('sms.get'),
		getStatistics: op('sms.getStatistics'),
		list: op('sms.list'),
		listSenderNames: op('sms.listSenderNames'),
		send: op('sms.send'),
	},
	smsAutomations: {
		get: op('smsAutomations.get'),
		list: op('smsAutomations.list'),
	},
	splitTests: {
		get: op('splitTests.get'),
		list: op('splitTests.list'),
	},
	subscriptionConfirmations: {
		listBodies: op('subscriptionConfirmations.listBodies'),
		listSubjects: op('subscriptionConfirmations.listSubjects'),
	},
	suppressions: {
		create: op('suppressions.create'),
		delete: op('suppressions.delete'),
		get: op('suppressions.get'),
		list: op('suppressions.list'),
		update: op('suppressions.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
	},
	taxes: {
		create: op('taxes.create'),
		delete: op('taxes.delete'),
		get: op('taxes.get'),
		list: op('taxes.list'),
		update: op('taxes.update'),
	},
	tracking: {
		get: op('tracking.get'),
		listFacebookPixels: op('tracking.listFacebookPixels'),
	},
	transactionalEmailTemplates: {
		create: op('transactionalEmailTemplates.create'),
		delete: op('transactionalEmailTemplates.delete'),
		get: op('transactionalEmailTemplates.get'),
		list: op('transactionalEmailTemplates.list'),
		update: op('transactionalEmailTemplates.update'),
	},
	transactionalEmails: {
		get: op('transactionalEmails.get'),
		getStatistics: op('transactionalEmails.getStatistics'),
		list: op('transactionalEmails.list'),
		send: op('transactionalEmails.send'),
	},
	webinars: {
		get: op('webinars.get'),
		list: op('webinars.list'),
	},
	websites: {
		get: op('websites.get'),
		getPerformance: op('websites.getPerformance'),
		list: op('websites.list'),
	},
	workflows: {
		get: op('workflows.get'),
		list: op('workflows.list'),
		update: op('workflows.update'),
	},
} as const;

export const getresponseEndpointSchemas = {
	'abTests.cancel': getresponseSchemaEntry('abTests.cancel'),
	'abTests.chooseWinner': getresponseSchemaEntry('abTests.chooseWinner'),
	'abTests.create': getresponseSchemaEntry('abTests.create'),
	'abTests.delete': getresponseSchemaEntry('abTests.delete'),
	'abTests.get': getresponseSchemaEntry('abTests.get'),
	'abTests.list': getresponseSchemaEntry('abTests.list'),
	'accounts.get': getresponseSchemaEntry('accounts.get'),
	'accounts.getBadge': getresponseSchemaEntry('accounts.getBadge'),
	'accounts.getBilling': getresponseSchemaEntry('accounts.getBilling'),
	'accounts.getBlocklist': getresponseSchemaEntry('accounts.getBlocklist'),
	'accounts.getSendingLimits': getresponseSchemaEntry(
		'accounts.getSendingLimits',
	),
	'accounts.listIndustries': getresponseSchemaEntry('accounts.listIndustries'),
	'accounts.listLoginHistory': getresponseSchemaEntry(
		'accounts.listLoginHistory',
	),
	'accounts.listTimezones': getresponseSchemaEntry('accounts.listTimezones'),
	'accounts.update': getresponseSchemaEntry('accounts.update'),
	'accounts.updateBadge': getresponseSchemaEntry('accounts.updateBadge'),
	'accounts.updateBlocklist': getresponseSchemaEntry(
		'accounts.updateBlocklist',
	),
	'addresses.create': getresponseSchemaEntry('addresses.create'),
	'addresses.delete': getresponseSchemaEntry('addresses.delete'),
	'addresses.get': getresponseSchemaEntry('addresses.get'),
	'addresses.list': getresponseSchemaEntry('addresses.list'),
	'addresses.update': getresponseSchemaEntry('addresses.update'),
	'autoresponders.create': getresponseSchemaEntry('autoresponders.create'),
	'autoresponders.delete': getresponseSchemaEntry('autoresponders.delete'),
	'autoresponders.get': getresponseSchemaEntry('autoresponders.get'),
	'autoresponders.getStatistics': getresponseSchemaEntry(
		'autoresponders.getStatistics',
	),
	'autoresponders.getThumbnail': getresponseSchemaEntry(
		'autoresponders.getThumbnail',
	),
	'autoresponders.list': getresponseSchemaEntry('autoresponders.list'),
	'autoresponders.listStatistics': getresponseSchemaEntry(
		'autoresponders.listStatistics',
	),
	'autoresponders.update': getresponseSchemaEntry('autoresponders.update'),
	'callbacks.disable': getresponseSchemaEntry('callbacks.disable'),
	'callbacks.get': getresponseSchemaEntry('callbacks.get'),
	'callbacks.update': getresponseSchemaEntry('callbacks.update'),
	'campaigns.create': getresponseSchemaEntry('campaigns.create'),
	'campaigns.get': getresponseSchemaEntry('campaigns.get'),
	'campaigns.getBalanceStatistics': getresponseSchemaEntry(
		'campaigns.getBalanceStatistics',
	),
	'campaigns.getBlocklist': getresponseSchemaEntry('campaigns.getBlocklist'),
	'campaigns.getListSizeStatistics': getresponseSchemaEntry(
		'campaigns.getListSizeStatistics',
	),
	'campaigns.getLocationStatistics': getresponseSchemaEntry(
		'campaigns.getLocationStatistics',
	),
	'campaigns.getOriginStatistics': getresponseSchemaEntry(
		'campaigns.getOriginStatistics',
	),
	'campaigns.getRemovalStatistics': getresponseSchemaEntry(
		'campaigns.getRemovalStatistics',
	),
	'campaigns.getSubscriptionStatistics': getresponseSchemaEntry(
		'campaigns.getSubscriptionStatistics',
	),
	'campaigns.getSummaryStatistics': getresponseSchemaEntry(
		'campaigns.getSummaryStatistics',
	),
	'campaigns.list': getresponseSchemaEntry('campaigns.list'),
	'campaigns.listContacts': getresponseSchemaEntry('campaigns.listContacts'),
	'campaigns.update': getresponseSchemaEntry('campaigns.update'),
	'campaigns.updateBlocklist': getresponseSchemaEntry(
		'campaigns.updateBlocklist',
	),
	'carts.create': getresponseSchemaEntry('carts.create'),
	'carts.delete': getresponseSchemaEntry('carts.delete'),
	'carts.get': getresponseSchemaEntry('carts.get'),
	'carts.list': getresponseSchemaEntry('carts.list'),
	'carts.update': getresponseSchemaEntry('carts.update'),
	'categories.create': getresponseSchemaEntry('categories.create'),
	'categories.delete': getresponseSchemaEntry('categories.delete'),
	'categories.get': getresponseSchemaEntry('categories.get'),
	'categories.list': getresponseSchemaEntry('categories.list'),
	'categories.update': getresponseSchemaEntry('categories.update'),
	'clickTracks.get': getresponseSchemaEntry('clickTracks.get'),
	'clickTracks.list': getresponseSchemaEntry('clickTracks.list'),
	'contacts.create': getresponseSchemaEntry('contacts.create'),
	'contacts.createMany': getresponseSchemaEntry('contacts.createMany'),
	'contacts.delete': getresponseSchemaEntry('contacts.delete'),
	'contacts.get': getresponseSchemaEntry('contacts.get'),
	'contacts.list': getresponseSchemaEntry('contacts.list'),
	'contacts.listActivities': getresponseSchemaEntry('contacts.listActivities'),
	'contacts.listConsents': getresponseSchemaEntry('contacts.listConsents'),
	'contacts.update': getresponseSchemaEntry('contacts.update'),
	'contacts.upsertCustomFields': getresponseSchemaEntry(
		'contacts.upsertCustomFields',
	),
	'contacts.upsertTags': getresponseSchemaEntry('contacts.upsertTags'),
	'customEvents.create': getresponseSchemaEntry('customEvents.create'),
	'customEvents.delete': getresponseSchemaEntry('customEvents.delete'),
	'customEvents.get': getresponseSchemaEntry('customEvents.get'),
	'customEvents.list': getresponseSchemaEntry('customEvents.list'),
	'customEvents.trigger': getresponseSchemaEntry('customEvents.trigger'),
	'customEvents.update': getresponseSchemaEntry('customEvents.update'),
	'customFields.create': getresponseSchemaEntry('customFields.create'),
	'customFields.delete': getresponseSchemaEntry('customFields.delete'),
	'customFields.get': getresponseSchemaEntry('customFields.get'),
	'customFields.list': getresponseSchemaEntry('customFields.list'),
	'customFields.update': getresponseSchemaEntry('customFields.update'),
	'customReports.create': getresponseSchemaEntry('customReports.create'),
	'customReports.get': getresponseSchemaEntry('customReports.get'),
	'customReports.list': getresponseSchemaEntry('customReports.list'),
	'ecommerce.getPerformanceStatistics': getresponseSchemaEntry(
		'ecommerce.getPerformanceStatistics',
	),
	'ecommerce.getRevenueStatistics': getresponseSchemaEntry(
		'ecommerce.getRevenueStatistics',
	),
	'files.create': getresponseSchemaEntry('files.create'),
	'files.delete': getresponseSchemaEntry('files.delete'),
	'files.get': getresponseSchemaEntry('files.get'),
	'files.getQuota': getresponseSchemaEntry('files.getQuota'),
	'files.list': getresponseSchemaEntry('files.list'),
	'folders.create': getresponseSchemaEntry('folders.create'),
	'folders.delete': getresponseSchemaEntry('folders.delete'),
	'folders.list': getresponseSchemaEntry('folders.list'),
	'forms.get': getresponseSchemaEntry('forms.get'),
	'forms.list': getresponseSchemaEntry('forms.list'),
	'forms.listVariants': getresponseSchemaEntry('forms.listVariants'),
	'fromFields.create': getresponseSchemaEntry('fromFields.create'),
	'fromFields.delete': getresponseSchemaEntry('fromFields.delete'),
	'fromFields.get': getresponseSchemaEntry('fromFields.get'),
	'fromFields.list': getresponseSchemaEntry('fromFields.list'),
	'fromFields.setDefault': getresponseSchemaEntry('fromFields.setDefault'),
	'gdprFields.get': getresponseSchemaEntry('gdprFields.get'),
	'gdprFields.list': getresponseSchemaEntry('gdprFields.list'),
	'images.list': getresponseSchemaEntry('images.list'),
	'images.upload': getresponseSchemaEntry('images.upload'),
	'imports.create': getresponseSchemaEntry('imports.create'),
	'imports.get': getresponseSchemaEntry('imports.get'),
	'imports.list': getresponseSchemaEntry('imports.list'),
	'landingPages.get': getresponseSchemaEntry('landingPages.get'),
	'landingPages.getPerformance': getresponseSchemaEntry(
		'landingPages.getPerformance',
	),
	'landingPages.list': getresponseSchemaEntry('landingPages.list'),
	'legacyForms.get': getresponseSchemaEntry('legacyForms.get'),
	'legacyForms.list': getresponseSchemaEntry('legacyForms.list'),
	'legacyLandingPages.get': getresponseSchemaEntry('legacyLandingPages.get'),
	'legacyLandingPages.list': getresponseSchemaEntry('legacyLandingPages.list'),
	'metaFields.create': getresponseSchemaEntry('metaFields.create'),
	'metaFields.delete': getresponseSchemaEntry('metaFields.delete'),
	'metaFields.get': getresponseSchemaEntry('metaFields.get'),
	'metaFields.list': getresponseSchemaEntry('metaFields.list'),
	'metaFields.update': getresponseSchemaEntry('metaFields.update'),
	'newsletters.cancel': getresponseSchemaEntry('newsletters.cancel'),
	'newsletters.create': getresponseSchemaEntry('newsletters.create'),
	'newsletters.delete': getresponseSchemaEntry('newsletters.delete'),
	'newsletters.get': getresponseSchemaEntry('newsletters.get'),
	'newsletters.getStatistics': getresponseSchemaEntry(
		'newsletters.getStatistics',
	),
	'newsletters.getThumbnail': getresponseSchemaEntry(
		'newsletters.getThumbnail',
	),
	'newsletters.list': getresponseSchemaEntry('newsletters.list'),
	'newsletters.listStatistics': getresponseSchemaEntry(
		'newsletters.listStatistics',
	),
	'newsletters.sendDraft': getresponseSchemaEntry('newsletters.sendDraft'),
	'orders.create': getresponseSchemaEntry('orders.create'),
	'orders.delete': getresponseSchemaEntry('orders.delete'),
	'orders.get': getresponseSchemaEntry('orders.get'),
	'orders.list': getresponseSchemaEntry('orders.list'),
	'orders.update': getresponseSchemaEntry('orders.update'),
	'popups.get': getresponseSchemaEntry('popups.get'),
	'popups.getPerformance': getresponseSchemaEntry('popups.getPerformance'),
	'popups.list': getresponseSchemaEntry('popups.list'),
	'predefinedFields.create': getresponseSchemaEntry('predefinedFields.create'),
	'predefinedFields.delete': getresponseSchemaEntry('predefinedFields.delete'),
	'predefinedFields.get': getresponseSchemaEntry('predefinedFields.get'),
	'predefinedFields.list': getresponseSchemaEntry('predefinedFields.list'),
	'predefinedFields.update': getresponseSchemaEntry('predefinedFields.update'),
	'productVariants.create': getresponseSchemaEntry('productVariants.create'),
	'productVariants.delete': getresponseSchemaEntry('productVariants.delete'),
	'productVariants.get': getresponseSchemaEntry('productVariants.get'),
	'productVariants.list': getresponseSchemaEntry('productVariants.list'),
	'productVariants.update': getresponseSchemaEntry('productVariants.update'),
	'products.create': getresponseSchemaEntry('products.create'),
	'products.delete': getresponseSchemaEntry('products.delete'),
	'products.get': getresponseSchemaEntry('products.get'),
	'products.list': getresponseSchemaEntry('products.list'),
	'products.update': getresponseSchemaEntry('products.update'),
	'products.upsertCategories': getresponseSchemaEntry(
		'products.upsertCategories',
	),
	'products.upsertMetaFields': getresponseSchemaEntry(
		'products.upsertMetaFields',
	),
	'rssNewsletters.create': getresponseSchemaEntry('rssNewsletters.create'),
	'rssNewsletters.delete': getresponseSchemaEntry('rssNewsletters.delete'),
	'rssNewsletters.get': getresponseSchemaEntry('rssNewsletters.get'),
	'rssNewsletters.getStatistics': getresponseSchemaEntry(
		'rssNewsletters.getStatistics',
	),
	'rssNewsletters.list': getresponseSchemaEntry('rssNewsletters.list'),
	'rssNewsletters.listStatistics': getresponseSchemaEntry(
		'rssNewsletters.listStatistics',
	),
	'rssNewsletters.update': getresponseSchemaEntry('rssNewsletters.update'),
	'searchContacts.create': getresponseSchemaEntry('searchContacts.create'),
	'searchContacts.delete': getresponseSchemaEntry('searchContacts.delete'),
	'searchContacts.get': getresponseSchemaEntry('searchContacts.get'),
	'searchContacts.list': getresponseSchemaEntry('searchContacts.list'),
	'searchContacts.listContacts': getresponseSchemaEntry(
		'searchContacts.listContacts',
	),
	'searchContacts.search': getresponseSchemaEntry('searchContacts.search'),
	'searchContacts.update': getresponseSchemaEntry('searchContacts.update'),
	'searchContacts.upsertCustomFields': getresponseSchemaEntry(
		'searchContacts.upsertCustomFields',
	),
	'shops.create': getresponseSchemaEntry('shops.create'),
	'shops.delete': getresponseSchemaEntry('shops.delete'),
	'shops.get': getresponseSchemaEntry('shops.get'),
	'shops.list': getresponseSchemaEntry('shops.list'),
	'shops.update': getresponseSchemaEntry('shops.update'),
	'sms.get': getresponseSchemaEntry('sms.get'),
	'sms.getStatistics': getresponseSchemaEntry('sms.getStatistics'),
	'sms.list': getresponseSchemaEntry('sms.list'),
	'sms.listSenderNames': getresponseSchemaEntry('sms.listSenderNames'),
	'sms.send': getresponseSchemaEntry('sms.send'),
	'smsAutomations.get': getresponseSchemaEntry('smsAutomations.get'),
	'smsAutomations.list': getresponseSchemaEntry('smsAutomations.list'),
	'splitTests.get': getresponseSchemaEntry('splitTests.get'),
	'splitTests.list': getresponseSchemaEntry('splitTests.list'),
	'subscriptionConfirmations.listBodies': getresponseSchemaEntry(
		'subscriptionConfirmations.listBodies',
	),
	'subscriptionConfirmations.listSubjects': getresponseSchemaEntry(
		'subscriptionConfirmations.listSubjects',
	),
	'suppressions.create': getresponseSchemaEntry('suppressions.create'),
	'suppressions.delete': getresponseSchemaEntry('suppressions.delete'),
	'suppressions.get': getresponseSchemaEntry('suppressions.get'),
	'suppressions.list': getresponseSchemaEntry('suppressions.list'),
	'suppressions.update': getresponseSchemaEntry('suppressions.update'),
	'tags.create': getresponseSchemaEntry('tags.create'),
	'tags.delete': getresponseSchemaEntry('tags.delete'),
	'tags.get': getresponseSchemaEntry('tags.get'),
	'tags.list': getresponseSchemaEntry('tags.list'),
	'taxes.create': getresponseSchemaEntry('taxes.create'),
	'taxes.delete': getresponseSchemaEntry('taxes.delete'),
	'taxes.get': getresponseSchemaEntry('taxes.get'),
	'taxes.list': getresponseSchemaEntry('taxes.list'),
	'taxes.update': getresponseSchemaEntry('taxes.update'),
	'tracking.get': getresponseSchemaEntry('tracking.get'),
	'tracking.listFacebookPixels': getresponseSchemaEntry(
		'tracking.listFacebookPixels',
	),
	'transactionalEmailTemplates.create': getresponseSchemaEntry(
		'transactionalEmailTemplates.create',
	),
	'transactionalEmailTemplates.delete': getresponseSchemaEntry(
		'transactionalEmailTemplates.delete',
	),
	'transactionalEmailTemplates.get': getresponseSchemaEntry(
		'transactionalEmailTemplates.get',
	),
	'transactionalEmailTemplates.list': getresponseSchemaEntry(
		'transactionalEmailTemplates.list',
	),
	'transactionalEmailTemplates.update': getresponseSchemaEntry(
		'transactionalEmailTemplates.update',
	),
	'transactionalEmails.get': getresponseSchemaEntry('transactionalEmails.get'),
	'transactionalEmails.getStatistics': getresponseSchemaEntry(
		'transactionalEmails.getStatistics',
	),
	'transactionalEmails.list': getresponseSchemaEntry(
		'transactionalEmails.list',
	),
	'transactionalEmails.send': getresponseSchemaEntry(
		'transactionalEmails.send',
	),
	'webinars.get': getresponseSchemaEntry('webinars.get'),
	'webinars.list': getresponseSchemaEntry('webinars.list'),
	'websites.get': getresponseSchemaEntry('websites.get'),
	'websites.getPerformance': getresponseSchemaEntry('websites.getPerformance'),
	'websites.list': getresponseSchemaEntry('websites.list'),
	'workflows.get': getresponseSchemaEntry('workflows.get'),
	'workflows.list': getresponseSchemaEntry('workflows.list'),
	'workflows.update': getresponseSchemaEntry('workflows.update'),
} satisfies RequiredPluginEndpointSchemas<typeof getresponseEndpointsNested>;

export const getresponseEndpointMeta = {
	'abTests.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This method allows you to schedule the cancellation of an A/B test. Cancelling an A/B test is an asynchronous operation. Stops a running A/B test for good; GetResponse has no route to resume it.',
	},
	'abTests.chooseWinner': {
		riskLevel: 'destructive',
		description:
			'Choose A/B test winner. Sends the chosen winning variant to the rest of the list.',
	},
	'abTests.create': {
		riskLevel: 'destructive',
		description:
			'Create a new A/B test. Takes `name`, `campaign`, `fromField`, `replyTo`, `deliverySettings`, `flags`, `trackOpens`, `variants` and more Schedules a subject-line A/B test: the variants go to a sample of the list, then the winner to the rest.',
	},
	'abTests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'This method allows you to delete an A/B test. Deletion is only permitted when the test is in one of the following states: `draft`, `cancelled`, `finished`, or `completed`.',
	},
	'abTests.get': {
		riskLevel: 'read',
		description:
			'Get a single A/B test by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'abTests.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Account information. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'accounts.getBadge': {
		riskLevel: 'read',
		description: 'Current status of your GetResponse badge.',
	},
	'accounts.getBilling': {
		riskLevel: 'read',
		description:
			'Billing information. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'accounts.getBlocklist': {
		riskLevel: 'read',
		description: 'Returns account blocklist masks.',
	},
	'accounts.getSendingLimits': {
		riskLevel: 'read',
		description:
			'Send limits. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'accounts.listIndustries': {
		riskLevel: 'read',
		description: "List of Industry Tags in account's language context.",
	},
	'accounts.listLoginHistory': {
		riskLevel: 'read',
		description:
			'History of logins. Pages start at 1 (`page`) and `perPage` takes up to 1000 (100 by default); a page past the last one comes back as an empty list.',
	},
	'accounts.listTimezones': {
		riskLevel: 'read',
		description: "List of timezones in account's language context.",
	},
	'accounts.update': {
		riskLevel: 'write',
		description:
			'Update account. Takes `firstName`, `lastName`, `companyName`, `phone`, `state`, `city`, `street`, `zipCode` and more',
	},
	'accounts.updateBadge': {
		riskLevel: 'write',
		description: 'Turn on/off the GetResponse Badge. Takes `status`, `type`',
	},
	'accounts.updateBlocklist': {
		riskLevel: 'destructive',
		description:
			'Update account blocklist. Takes `masks` Adds or removes blocked addresses and domains for the whole account.',
	},
	'addresses.create': {
		riskLevel: 'write',
		description:
			'Create address. Takes `countryCode`, `name`, `firstName`, `lastName`, `address1`, `address2`, `city`, `zip` and more',
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete address. The deletion is permanent.',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Get an address by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			"Sending a GET request to this URL returns collection of address resources. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * name * firstName * lastName * address1 * address2 * city * zip * province * provinceCode * phone * company * createdOn The `name` field can be a pattern and we'll try to match this phrase. You can specify which page of the results you want and how many results per page to display. You can also specify the sort-order using one or more of the allowed fields (listed below in the request params section).",
	},
	'addresses.update': {
		riskLevel: 'write',
		description:
			'Update an existing address. You should send only those fields that need to be changed. The rest of the properties will stay the same.',
	},
	'autoresponders.create': {
		riskLevel: 'destructive',
		description:
			'The action-based autoresponder feature has been migrated over to marketing automation. Your existing autoresponders are now converted into workflows. You can no longer create and update action-based autoresponders using our API. This request allows you to create an autoresponder. Remember to select the proper `sendSettings` - depending on `type` you need to fill corresponding setting (eg. if you selected type `delay`, then you MUST fill `delayInHours` field). An enabled autoresponder emails every contact that reaches its cycle day.',
	},
	'autoresponders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete autoresponder. The deletion is permanent.',
	},
	'autoresponders.get': {
		riskLevel: 'read',
		description:
			'Get a single autoresponder by its ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'autoresponders.getStatistics': {
		riskLevel: 'read',
		description:
			'This requst returns the statistics summary for a single given autoresponder. As in all statistics, you can change the date and time range (hourly daily monthly or total). Keep in mind that all statistics date ranges are given in standard UTC period type objects. (See ISO 8601 standard) (https://app.getresponse.com/statistics.html?t=followup#total). You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'autoresponders.getThumbnail': {
		riskLevel: 'read',
		description: 'Get the autoresponder thumbnail.',
	},
	'autoresponders.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'autoresponders.listStatistics': {
		riskLevel: 'read',
		description:
			'This returns the statistics summary for selected autoresponders. You can select them by specifying the autoresponder or campaign IDs. As in all statistics, you can change the date and time range (hourly daily monthly or total). Keep in mind that all statistics date ranges are given in standard UTC period type objects. (See ISO 8601 standard) (https://app.getresponse.com/statistics.html?t=followup#total). You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'autoresponders.update': {
		riskLevel: 'destructive',
		description:
			'The action-based autoresponder feature has been migrated over to marketing automation. Your existing autoresponders are now converted into workflows. You can no longer create and update action-based autoresponders using our API. This method allows you to update an autoresponder. The same rules as in creating an autoresponder apply. Can enable an autoresponder or change what it sends to contacts on its cycle day.',
	},
	'callbacks.disable': {
		riskLevel: 'destructive',
		description:
			'Disable callbacks. The deletion is permanent. Stops callback deliveries for the whole account.',
	},
	'callbacks.get': {
		riskLevel: 'destructive',
		description:
			"Get callbacks configuration. Its URL can hold the receiving server's secret, so the call needs approval.",
	},
	'callbacks.update': {
		riskLevel: 'destructive',
		description:
			'Enable or update callbacks configuration. Takes `url`, `actions` Sends contact events (subscribe, open, click, unsubscribe) to the URL you set.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'This endpoint allows you to create a campaign (contact list). You can create up to 1000 campaigns (contact lists).',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a single campaign (contact list) by its unique campaignId. The response includes additional campaign settings such as postal address, subscription notification and confirmation settings, opt-in type, and profile information.',
	},
	'campaigns.getBalanceStatistics': {
		riskLevel: 'read',
		description:
			'Returns the balance of subscriptions. Dates in the YYYY-MM-DD format are used as keys in the response.',
	},
	'campaigns.getBlocklist': {
		riskLevel: 'read',
		description: 'Returns campaign blocklist masks.',
	},
	'campaigns.getListSizeStatistics': {
		riskLevel: 'read',
		description:
			'Returns the number of the total added and removed subscribers, grouped by default or by time period. Contact moves between lists are not reflected in these statistics.',
	},
	'campaigns.getLocationStatistics': {
		riskLevel: 'read',
		description:
			'The results are indexed with the location name (PL, EN, etc.).',
	},
	'campaigns.getOriginStatistics': {
		riskLevel: 'read',
		description: 'The results are indexed with the campaign ID.',
	},
	'campaigns.getRemovalStatistics': {
		riskLevel: 'read',
		description:
			'Returns the number and reason for removed contacts. Dates in the YYYY-MM-DD format are used as keys in the response.',
	},
	'campaigns.getSubscriptionStatistics': {
		riskLevel: 'read',
		description:
			'Returns the number and origin of subscriptions, grouped by a specified campaigns for each day on which any changes were made. Dates in the YYYY-MM-DD format are used as keys in the response.',
	},
	'campaigns.getSummaryStatistics': {
		riskLevel: 'read',
		description: 'The results are indexed with the campaign ID.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Returns a list of campaigns (contact lists). You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'campaigns.listContacts': {
		riskLevel: 'read',
		description:
			'Provides all contacts from a single campaign. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'campaigns.update': {
		riskLevel: 'write',
		description:
			'Update a campaign. Takes `campaignId`, `name`, `languageCode`, `isDefault`, `postal`, `confirmation`, `optinTypes`, `subscriptionNotifications` and more; fields you leave out keep their values.',
	},
	'campaigns.updateBlocklist': {
		riskLevel: 'destructive',
		description:
			'Updates campaign blocklist masks. Takes `masks`; fields you leave out keep their values. Adds or removes blocked addresses and domains for one list.',
	},
	'carts.create': {
		riskLevel: 'destructive',
		description:
			'Sending a POST request to this URL will create a new cart resource. In order to create a new cart, you need to send the cart resource in the body of the request (remember that you need to serialize the body into a JSON string) A cart can start abandoned-cart workflows that email the shopper.',
	},
	'carts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete cart. The deletion is permanent.',
	},
	'carts.get': {
		riskLevel: 'read',
		description:
			'This method returns cart with the given `cartId` in the context of a given `shopId`',
	},
	'carts.list': {
		riskLevel: 'read',
		description:
			'Sending a GET request to this URL returns a collection of cart resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * externalId * createdOn You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'carts.update': {
		riskLevel: 'destructive',
		description:
			'Update properties of the shop cart. You should send only those fields that need to be changed. The rest of the properties will stay the same. In case of selectedVariants, when the collection is updated, the old one is completely removed. A cart change can start abandoned-cart workflows that email the shopper.',
	},
	'categories.create': {
		riskLevel: 'write',
		description:
			'Create shop category. You can pass the `parentId` parameter to create a sub-category of a given parent. Unlike most POST methods, this call is idempotent, that is: sending the same request 10 times will not create 10 new categories. Only one category will be created.',
	},
	'categories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete category. The deletion is permanent.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'This method returns a category according to the given `categoryId`.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			"Sending a GET request to this URL returns a collection of category resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: *name * createdOn * parentId The `name` fields can be a pattern and we'll try to match this phrase. The `parentId` will search for sub-categories of a given parent category. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.",
	},
	'categories.update': {
		riskLevel: 'write',
		description:
			'Update the properties of the shop category. You can specify a `parentId` to assign a category as sub-category for an existing category. You should send only those fields that need to be changed. The rest of the properties will stay the same.',
	},
	'clickTracks.get': {
		riskLevel: 'read',
		description:
			'Get click tracked link details by click track ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'clickTracks.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new contact. Takes `ipAddress`, `openTrackingConsent`, `name`, `campaign`, `email`, `dayOfCycle`, `scoring`, `tags` and more Adding a contact to a list starts its autoresponders (day 0) and "subscribed" workflows, and sends the confirmation email on double opt-in lists.',
	},
	'contacts.createMany': {
		riskLevel: 'destructive',
		description:
			'This endpoint lets you create multiple contacts in one request. Note This endpoint is subject to special limits and throttling. You can make 80 calls per time frame (10 minutes) and only 1 call per second. The allowed batch size is 1000 contacts. For more information, check our API Docs. Adds many contacts at once; each one starts its list\'s autoresponders and "subscribed" workflows, and gets the confirmation email on double opt-in lists.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact by contact ID. The deletion is permanent.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Returns all available information about an active (non-deleted) contact identified by `contactId`. The response includes basic contact data, associated tags, and values of custom fields',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'contacts.listActivities': {
		riskLevel: 'read',
		description:
			"By default, only activities from the last 14 days are returned. To get earlier data, use the `query[createdOn]` parameter. Email open activities, including historical opens, follow your account's current open tracking consent settings: - If contact consent handling is disabled, open activities remain visible regardless of the contact's consent. - If contact consent handling is enabled, open activities are visible when the contact has given consent and hidden when the contact has refused consent. - If the contact has not declared consent, open activities are visible only when your account is configured to assume consent.",
	},
	'contacts.listConsents': {
		riskLevel: 'read',
		description:
			'Returns a list of all consent fields assigned to the contact, including their current status and history of changes.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			"Skip the fields you don't want to update. If tags and custom fields are provided, they'll be replaced with the values sent in this request. If the `campaignId` changes, the contact will be moved from the original campaign (list) to the new campaign (list). Their activity history and statistics will also be moved. Moving a contact to another list or changing its cycle day can start autoresponders and workflows.",
	},
	'contacts.upsertCustomFields': {
		riskLevel: 'destructive',
		description:
			"Upsert (add or update) the custom fields of a contact. This method doesn't remove (unassign) custom fields. A custom field change can start automation workflows that email the contact.",
	},
	'contacts.upsertTags': {
		riskLevel: 'destructive',
		description:
			'Upsert (add or update) the tags of a contact. This method doesn\'t remove (unassign) tags. A tag can start "tag assigned" automation workflows that email the contact.',
	},
	'customEvents.create': {
		riskLevel: 'write',
		description: 'Create custom event. Takes `name`, `attributes`',
	},
	'customEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a custom event by custom event ID. The deletion is permanent.',
	},
	'customEvents.get': {
		riskLevel: 'read',
		description:
			'Get custom events by custom event ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'customEvents.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'customEvents.trigger': {
		riskLevel: 'destructive',
		description:
			'Trigger a custom event. Takes `name`, `attributes` Triggers the custom event for a contact, which starts the workflows that listen for it.',
	},
	'customEvents.update': {
		riskLevel: 'write',
		description:
			'Update custom event details. Takes `name`, `attributes`; fields you leave out keep their values.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Create a custom field. Takes `name`, `type`, `format`, `hidden`, `values`',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a single custom field definition. The deletion is permanent.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Returns a list of custom fields',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Update the custom field definition. Takes `hidden`, `values`; fields you leave out keep their values.',
	},
	'customReports.create': {
		riskLevel: 'write',
		description:
			'The endpoint allows scheduling a custom report of a specific type for a given time period. Depending on the report type, you can also narrow down the data using appropriate filters. Important: The reports you can generate depend on your pricing plan. More information about using the endpoint, along with examples, can be found in the Case Study section of the API documentation.',
	},
	'customReports.get': {
		riskLevel: 'read',
		description:
			'The endpoint allows retrieving detailed information about a custom report based on the provided `customReportId`. It returns report data, including: * details about the report, * generation statuses of the report files, * URLs from which the report files can be downloaded. More information on using custom reports can be found in the Case Study section of the API documentation.',
	},
	'customReports.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'ecommerce.getPerformanceStatistics': {
		riskLevel: 'read',
		description:
			'Get the ecommerce general performance statistics. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'ecommerce.getRevenueStatistics': {
		riskLevel: 'read',
		description:
			'Get the ecommerce revenue statistics. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'files.create': {
		riskLevel: 'destructive',
		description:
			'Create a file. Takes `content`, `name`, `extension`, `folder` The file is served from a public URL anyone can open.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete file by file ID. The deletion is permanent.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Get file by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'files.getQuota': {
		riskLevel: 'read',
		description: 'Get storage space information.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			"By default, you can only search files in the root directory. To search for files in all folders, use the parameter `query[allFolders]=true`. To search for files in a specified folder, use the parameter `query[folderId]=`. Note: these two parameters can't be used together. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.",
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder. Takes `name`',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete folder by folder ID. The deletion is permanent.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			'Get form by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'forms.listVariants': {
		riskLevel: 'read',
		description:
			'Get the list of form variants (A/B tests). `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'fromFields.create': {
		riskLevel: 'destructive',
		description:
			"Create 'From' address. Takes `email`, `name` GetResponse emails the new address a confirmation link before it can be used.",
	},
	'fromFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete 'From' address. The deletion is permanent.",
	},
	'fromFields.get': {
		riskLevel: 'read',
		description:
			"Get a single 'From' address by ID. `fields` limits the answer to the fields you name (the ID always comes back).",
	},
	'fromFields.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'fromFields.setDefault': {
		riskLevel: 'write',
		description: "Set a 'From' address as default.",
	},
	'gdprFields.get': {
		riskLevel: 'read',
		description:
			'Get GDPR Field details. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'gdprFields.list': {
		riskLevel: 'read',
		description:
			'Get the GDPR fields list. Pages start at 1 (`page`) and `perPage` takes up to 1000 (100 by default); a page past the last one comes back as an empty list.',
	},
	'images.list': {
		riskLevel: 'read',
		description:
			'Get images list. Pages start at 1 (`page`) and `perPage` takes up to 1000 (100 by default); a page past the last one comes back as an empty list.',
	},
	'images.upload': {
		riskLevel: 'destructive',
		description:
			'Upload image. Takes `file` The uploaded image is served from a public URL anyone can open.',
	},
	'imports.create': {
		riskLevel: 'destructive',
		description:
			"This endpoint lets you schedule a contact import. That way, you can add and update your contacts using a single API call. Since API imports are asynchronous, you should check periodically for updates while your original API request is being processed. To keep track of your import status, use GET import (provide the importId from the response), or subscribe to an import finished webhook. Please note, that this endpoint has specific rate limits - for details please refer to Create Import Limits. For more information on imports, check our API Docs or Help Center Uploads a file of people's contact data and adds or updates them in bulk (people's data, X37).",
	},
	'imports.get': {
		riskLevel: 'read',
		description:
			'Get import details by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'imports.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'landingPages.get': {
		riskLevel: 'read',
		description:
			'Get a single landing page by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'landingPages.getPerformance': {
		riskLevel: 'read',
		description:
			'Get details for landing page statistics. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'landingPages.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'legacyForms.get': {
		riskLevel: 'read',
		description: 'Get Legacy Form by ID.',
	},
	'legacyForms.list': {
		riskLevel: 'read',
		description:
			'Get the list of Legacy Forms. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'legacyLandingPages.get': {
		riskLevel: 'read',
		description:
			'Get single landing page by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'legacyLandingPages.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'metaFields.create': {
		riskLevel: 'write',
		description:
			'Sending a POST request to this URL will create a new meta field resource. In order to create a new meta field, you need to send a meta field resource in the body of the request (remember that you need to serialize the body into a JSON string)',
	},
	'metaFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete meta field. The deletion is permanent.',
	},
	'metaFields.get': {
		riskLevel: 'read',
		description:
			'This method returns meta field with a given `metaFieldId` in the context of a given `shopId`',
	},
	'metaFields.list': {
		riskLevel: 'read',
		description:
			'Sending a GET request to this URL returns a collection of meta field resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * name * value * description * createdOn You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'metaFields.update': {
		riskLevel: 'write',
		description:
			"Update the properties of a shop's meta field. You should send only those fields that need to be changed. The rest of the properties will stay the same.",
	},
	'newsletters.cancel': {
		riskLevel: 'destructive',
		description:
			'Using this method, you can cancel the sending of the newsletter. It will also turn the newsletter into a draft. Stops sending a queued newsletter and turns it back into a draft (newsletters.sendDraft sends it again).',
	},
	'newsletters.create': {
		riskLevel: 'destructive',
		description:
			'This method creates a new newsletter and puts it in a queue to send. NOTE: This method has a limit of 256 calls per day. Creates a newsletter and puts it in the sending queue (a `draft` type only saves it).',
	},
	'newsletters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete newsletter. The deletion is permanent.',
	},
	'newsletters.get': {
		riskLevel: 'read',
		description:
			'Get a single newsletter by its ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'newsletters.getStatistics': {
		riskLevel: 'read',
		description:
			'This makes it possible to easily fetch statistics for a single newsletter. You can group the data hourly, daily, monthly and as a total sum. Remember that all statistics date ranges are given in standard UTC period type objects. (See ISO 8601 standard). You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'newsletters.getThumbnail': {
		riskLevel: 'read',
		description: 'Get newsletter thumbnail.',
	},
	'newsletters.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'newsletters.listStatistics': {
		riskLevel: 'read',
		description:
			'This makes it possible to fetch newsletter statistics based on the list of campaign or newsletter IDs (you can pass them in the query parameter - see the description below). Remember that all the statistics date ranges are returned in standard UTC period type objects. (See ISO 8601 standard). You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'newsletters.sendDraft': {
		riskLevel: 'destructive',
		description:
			'Send the newsletter draft. Takes `sendSettings` Sends a saved draft newsletter to its recipients.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Sending a POST request to this URL will create a new order resource. In order to create a new order, you need to send the order resource in the body of the request (remember that you need to serialize the body into a JSON string). Unless `additionalFlags=skipAutomation`, a new order can start purchase workflows that email the buyer.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete order. The deletion is permanent.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'This method returns the order according to the given `orderId`.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			"Sending a GET request to this URL returns a collection of order resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * description * status * externalId * processedAt The `description` fields can be a pattern and we'll try to match this phrase. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.",
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			"Update the properties of a shop's order. You should send only those fields that need to be changed. The rest of the properties will stay the same. However, in case of `billingAddress` and `shippingAddress`, you must send the entire representation. Individual fields can't be updated. If you want to update individual fields of an address, you can do so using `POST /v3/addresses/{addressId}`. In case of `selectedVariants`, when the collection is updated, the old collection is completely removed. The same goes for meta fields. Individual fields can't be updated either. The full representations of `selectedVariants` and `metaFields` must be sent instead. Unless `additionalFlags=skipAutomation`, an order change can start purchase workflows that email the buyer.",
	},
	'popups.get': {
		riskLevel: 'read',
		description:
			'Get a single form or popup by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'popups.getPerformance': {
		riskLevel: 'read',
		description:
			'Get statistics for a single form or popup. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'popups.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'predefinedFields.create': {
		riskLevel: 'write',
		description: 'Makes it possible to create a new predefined field.',
	},
	'predefinedFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a predefined field. The deletion is permanent.',
	},
	'predefinedFields.get': {
		riskLevel: 'read',
		description: 'Get detailed information about a specified predefined field.',
	},
	'predefinedFields.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'predefinedFields.update': {
		riskLevel: 'write',
		description:
			'Update a predefined field. Takes `value`; fields you leave out keep their values.',
	},
	'productVariants.create': {
		riskLevel: 'write',
		description:
			'Sending a POST request to this URL will create a new product variant resource. In order to create a new product variant, you need to send a product variant resource in the body of the request (remember that you need to serialize the body into a JSON string) There is no need to create every element (like: image, meta field, tax) one by one by their own endpoints. All these elements can be created during this method.',
	},
	'productVariants.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete product variant. The deletion is permanent.',
	},
	'productVariants.get': {
		riskLevel: 'read',
		description:
			'This method returns product variant according to the given `variantId` in the context of a given `shopId` and `productId`',
	},
	'productVariants.list': {
		riskLevel: 'read',
		description:
			"Sending a GET request to this URL returns a collection of product variant resources that belong to the given shop and product. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * name * sku * description The `description` fields can be a pattern and we'll try to match this phrase.",
	},
	'productVariants.update': {
		riskLevel: 'write',
		description:
			"Update properties of a product variant. You should send only those fields that need to be changed. The remaining properties will stay the same. However, when updating metafields, images, and taxes, you need to send entire collections. Individual fields can't be updated. If you want to update particular metafields or tax resources, you can do so using their particular endpoints, i.e: * taxes - `POST /v3/shops/{shopId}/taxes/{taxId}` * metaFields - `POST /v3/shops/{shopId}/meta-fields/{metaFieldId}`",
	},
	'products.create': {
		riskLevel: 'write',
		description:
			"Sending a POST request to this URL will create a new product resource. In order to create a new product, you need to send the product resource in the body of the request (remember that you need to serialize the body into a JSON string) You don't need a separate endpoint for each element (e.g. variant, category, meta-field). You can create them all with this method. Please note that categories aren't required, but if a product has at least one category, then one of those categories must be marked as default. This can be set by field `isDefault`. If none of the elements contains isDefault=true, then the system picks the first one from the collection by default.",
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete product. The deletion is permanent.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'This method returns product according to the given `productId` in the context of a given `shopId`.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Sending a GET request to this URL returns a collection of product resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * name * vendor * category * categoryId * externalId * variantName * metaFieldNames * metaFieldValues * createdOn The `metaFieldNames` and `metaFieldValues` fields can be a list of values separated by a comma [,]. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			"Update the properties of a shop's product. You should only send those fields that need to be changed. The remaining properties will stay the same. However, when updating variants, categories, and meta fields, you need to send entire collections. Individual fields can't be updated. If you want to update particular fields, you can do so using their specific endpoints, i.e.: * categories - `POST /v3/shops/{shopId}/categories/{categoryId}` * variants - POST `/v3/shops/{shopId}/products/{productId}/variants/{variantId}` * metaFields - `POST /v3/shops/{shopId}/meta-fields/{metaFieldId}`",
	},
	'products.upsertCategories': {
		riskLevel: 'write',
		description:
			"This method makes it possible to assign product categories, and to set a default product category. This method doesn't remove or unassign product categories. It returns a list of product categories. Please note that if you assign only one category to a given product, that category is marked as default. If you try to remove the default mark, your change won't be executed.",
	},
	'products.upsertMetaFields': {
		riskLevel: 'write',
		description:
			"This method makes it possible to assign meta fields. It doesn't remove or unassign meta fields. It returns a list of product meta fields.",
	},
	'rssNewsletters.create': {
		riskLevel: 'destructive',
		description:
			'Create RSS newsletter. Takes `flags`, `rssFeedUrl`, `subject`, `name`, `status`, `editor`, `fromField`, `replyTo` and more An enabled RSS newsletter emails the list whenever the feed has new items.',
	},
	'rssNewsletters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete RSS newsletter. The deletion is permanent.',
	},
	'rssNewsletters.get': {
		riskLevel: 'read',
		description:
			'Get RSS newsletter by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'rssNewsletters.getStatistics': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'rssNewsletters.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'rssNewsletters.listStatistics': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'rssNewsletters.update': {
		riskLevel: 'destructive',
		description:
			'Update RSS newsletter. Takes `flags`, `rssFeedUrl`, `subject`, `name`, `status`, `editor`, `fromField`, `replyTo` and more; fields you leave out keep their values. Can enable an RSS newsletter or change what it sends to the list.',
	},
	'searchContacts.create': {
		riskLevel: 'write',
		description:
			'Makes it possible to create a new search-contact. Please refer to Segments (search contacts) reference manual',
	},
	'searchContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete search contacts. The deletion is permanent.',
	},
	'searchContacts.get': {
		riskLevel: 'read',
		description: 'Get the definition of a specific contact-search filter.',
	},
	'searchContacts.list': {
		riskLevel: 'read',
		description:
			'Makes it possible to retrieve a collection of short representations of search-contact (known as custom filters in the panel). Every item represents a basic filter object. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'searchContacts.listContacts': {
		riskLevel: 'read',
		description: 'Get contacts from saved search contacts by ID.',
	},
	'searchContacts.search': {
		riskLevel: 'read',
		description:
			'Makes it possible to get a collection of contacts according to a given condition. Please refer to Segments (search contacts) reference manual',
	},
	'searchContacts.update': {
		riskLevel: 'write',
		description: 'Update specified search contacts.',
	},
	'searchContacts.upsertCustomFields': {
		riskLevel: 'destructive',
		description:
			"Makes it possible to add and update custom field values for all contacts that meet the search criteria. This method doesn't remove or overwrite custom fields with the values from the request. Sets custom fields on every contact the saved search matches; the changes can start automation workflows.",
	},
	'shops.create': {
		riskLevel: 'write',
		description: 'This method makes it possible to create a new shop.',
	},
	'shops.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'This method deletes a shop.',
	},
	'shops.get': {
		riskLevel: 'read',
		description: 'This method returns the shop according to the given `shopId`',
	},
	'shops.list': {
		riskLevel: 'read',
		description:
			"Sending a GET request to this URL returns a collection of shop resources. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below in the request params section). You can basically search by: * name The `name` fields can be a pattern and we'll try to match this phrase. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.",
	},
	'shops.update': {
		riskLevel: 'write',
		description:
			'This makes it possible to update shop preferences. You should send only those fields that need to be changed. The rest of the properties remain the same.',
	},
	'sms.get': {
		riskLevel: 'read',
		description:
			'Get a single SMS message by its ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'sms.getStatistics': {
		riskLevel: 'read',
		description:
			'Get details for the SMS message statistics. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'sms.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'sms.listSenderNames': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'sms.send': {
		riskLevel: 'destructive',
		description:
			'Sends a new SMS (text) message to a list of recipients Sends a text message to the recipients right away (paid SMS add-on).',
	},
	'smsAutomations.get': {
		riskLevel: 'read',
		description:
			'Get a single automated SMS message by its ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'smsAutomations.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'splitTests.get': {
		riskLevel: 'read',
		description: 'Get a single A/B test by ID.',
	},
	'splitTests.list': {
		riskLevel: 'read',
		description:
			'The list of A/B tests. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'subscriptionConfirmations.listBodies': {
		riskLevel: 'read',
		description:
			'Sending GET request to this url, returns collection of SUBSCRIPTION CONFIRMATIONS bodies. Language code used in url must be in ISO 639-1 Language Code Standard.',
	},
	'subscriptionConfirmations.listSubjects': {
		riskLevel: 'read',
		description:
			'Sending GET request to this url, returns collection of SUBSCRIPTION CONFIRMATIONS subjects. Language code used in url must be in ISO 639-1 Language Code Standard.',
	},
	'suppressions.create': {
		riskLevel: 'write',
		description: 'Creates a new suppression list. Takes `name`, `masks`',
	},
	'suppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a given suppression list by ID. The deletion is permanent.',
	},
	'suppressions.get': {
		riskLevel: 'read',
		description: 'Get a suppression list by ID.',
	},
	'suppressions.list': {
		riskLevel: 'read',
		description:
			'Get suppression lists. Pages start at 1 (`page`) and `perPage` takes up to 1000 (100 by default); a page past the last one comes back as an empty list.',
	},
	'suppressions.update': {
		riskLevel: 'write',
		description:
			'Update a suppression list by ID. Takes `name`, `masks`; fields you leave out keep their values.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Add a new tag. Takes `name`',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tag by ID. The deletion is permanent.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific tag by its ID',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Provides a list of tags. You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'taxes.create': {
		riskLevel: 'write',
		description:
			'Sending a POST request to this URL will create a new tax resource. In order to create a new tax, you need to send a tax resource in the body of the request (remember that you need to serialize the body into a JSON string)',
	},
	'taxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tax by ID. The deletion is permanent.',
	},
	'taxes.get': {
		riskLevel: 'read',
		description:
			'This method returns tax with a given `taxId` in the context of a given `shopId`',
	},
	'taxes.list': {
		riskLevel: 'read',
		description:
			'Sending GET request to this URL returns a collection of tax resources that belong to the given shop. You can narrow down the list of resources by passing proper query parameters (the list of which you can find below, in the request params section). You can basically search by: * name * createdOn You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'taxes.update': {
		riskLevel: 'write',
		description:
			'Update the properties of the shop tax. You should only send the fields that need to be changed. The rest of the properties will stay the same.',
	},
	'tracking.get': {
		riskLevel: 'read',
		description:
			'With code snippets you will be able to track Purchases, Abandoned carts, and Visited URLs. Find more in our Help Center.',
	},
	'tracking.listFacebookPixels': {
		riskLevel: 'read',
		description:
			'Returns the name and ID of "Facebook Pixels" assigned to a user\'s account.',
	},
	'transactionalEmailTemplates.create': {
		riskLevel: 'write',
		description: 'This method creates a new transactional email template',
	},
	'transactionalEmailTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete transactional email template. The deletion is permanent.',
	},
	'transactionalEmailTemplates.get': {
		riskLevel: 'read',
		description:
			'Get a single template by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'transactionalEmailTemplates.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'transactionalEmailTemplates.update': {
		riskLevel: 'write',
		description:
			'This method allows you to update transactional email template',
	},
	'transactionalEmails.get': {
		riskLevel: 'read',
		description:
			'Get transactional email details by transactional email ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'transactionalEmails.getStatistics': {
		riskLevel: 'read',
		description:
			'Get the overall statistics of transactional emails. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'transactionalEmails.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'transactionalEmails.send': {
		riskLevel: 'destructive',
		description:
			'Send transactional email. Takes `fromField`, `replyTo`, `tag`, `recipients`, `contentType` Sends an email to the recipient right away.',
	},
	'webinars.get': {
		riskLevel: 'read',
		description:
			'Get a webinar by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'webinars.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'websites.get': {
		riskLevel: 'read',
		description:
			'Get a single Website by ID. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'websites.getPerformance': {
		riskLevel: 'read',
		description:
			'Get details for website statistics. `fields` limits the answer to the fields you name (the ID always comes back).',
	},
	'websites.list': {
		riskLevel: 'read',
		description:
			'You can filter the resource using criteria specified as `query[*]`. You can provide multiple criteria, to use AND logic. You can sort the resource using parameters specified as `sort[*]`. You can specify multiple fields to sort by.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get a single workflow by ID.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'Get the list of workflows.',
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description:
			'Update single workflow. Setting `active` starts a marketing automation workflow that can email and tag contacts.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof getresponseEndpointsNested
>;
