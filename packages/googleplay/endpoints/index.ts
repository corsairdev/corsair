// Generated from Google Discovery documents.

import { metaFor } from './discovery';
import { createEndpoint } from './execute';

export const endpoints = {
	appRecovery: {
		addTargeting: createEndpoint('appRecovery.addTargeting'),
		cancel: createEndpoint('appRecovery.cancel'),
		create: createEndpoint('appRecovery.create'),
		deploy: createEndpoint('appRecovery.deploy'),
		list: createEndpoint('appRecovery.list'),
	},
	appSigning: {
		enroll: createEndpoint('appSigning.enroll'),
		rotateKey: createEndpoint('appSigning.rotateKey'),
	},
	applications: {
		deviceTierConfigs: {
			create: createEndpoint('applications.deviceTierConfigs.create'),
			get: createEndpoint('applications.deviceTierConfigs.get'),
			list: createEndpoint('applications.deviceTierConfigs.list'),
		},
		updateDataSafety: createEndpoint('applications.updateDataSafety'),
	},
	basePlans: {
		offers: {
			activate: createEndpoint('basePlans.offers.activate'),
			batchGet: createEndpoint('basePlans.offers.batchGet'),
			batchUpdate: createEndpoint('basePlans.offers.batchUpdate'),
			batchUpdateStates: createEndpoint('basePlans.offers.batchUpdateStates'),
			create: createEndpoint('basePlans.offers.create'),
			deactivate: createEndpoint('basePlans.offers.deactivate'),
			delete: createEndpoint('basePlans.offers.delete'),
			get: createEndpoint('basePlans.offers.get'),
			list: createEndpoint('basePlans.offers.list'),
			patch: createEndpoint('basePlans.offers.patch'),
		},
	},
	edits: {
		apks: {
			list: createEndpoint('edits.apks.list'),
			upload: createEndpoint('edits.apks.upload'),
		},
		bundles: {
			list: createEndpoint('edits.bundles.list'),
			upload: createEndpoint('edits.bundles.upload'),
		},
		commit: createEndpoint('edits.commit'),
		countryAvailability: {
			get: createEndpoint('edits.countryAvailability.get'),
		},
		create: createEndpoint('edits.create'),
		delete: createEndpoint('edits.delete'),
		deobfuscationFiles: {
			upload: createEndpoint('edits.deobfuscationFiles.upload'),
		},
		details: {
			get: createEndpoint('edits.details.get'),
			patch: createEndpoint('edits.details.patch'),
			update: createEndpoint('edits.details.update'),
		},
		expansionFiles: {
			get: createEndpoint('edits.expansionFiles.get'),
			patch: createEndpoint('edits.expansionFiles.patch'),
			update: createEndpoint('edits.expansionFiles.update'),
			upload: createEndpoint('edits.expansionFiles.upload'),
		},
		get: createEndpoint('edits.get'),
		images: {
			delete: createEndpoint('edits.images.delete'),
			deleteAll: createEndpoint('edits.images.deleteAll'),
			list: createEndpoint('edits.images.list'),
			upload: createEndpoint('edits.images.upload'),
		},
		listings: {
			delete: createEndpoint('edits.listings.delete'),
			deleteAll: createEndpoint('edits.listings.deleteAll'),
			get: createEndpoint('edits.listings.get'),
			list: createEndpoint('edits.listings.list'),
			patch: createEndpoint('edits.listings.patch'),
			update: createEndpoint('edits.listings.update'),
		},
		testers: {
			get: createEndpoint('edits.testers.get'),
			patch: createEndpoint('edits.testers.patch'),
			update: createEndpoint('edits.testers.update'),
		},
		tracks: {
			create: createEndpoint('edits.tracks.create'),
			get: createEndpoint('edits.tracks.get'),
			list: createEndpoint('edits.tracks.list'),
			patch: createEndpoint('edits.tracks.patch'),
			update: createEndpoint('edits.tracks.update'),
		},
		validate: createEndpoint('edits.validate'),
	},
	externalTransactions: {
		create: createEndpoint('externalTransactions.create'),
		get: createEndpoint('externalTransactions.get'),
		refund: createEndpoint('externalTransactions.refund'),
	},
	generatedApks: {
		download: createEndpoint('generatedApks.download'),
		list: createEndpoint('generatedApks.list'),
	},
	grants: {
		create: createEndpoint('grants.create'),
		delete: createEndpoint('grants.delete'),
		patch: createEndpoint('grants.patch'),
	},
	inAppProducts: {
		batchGet: createEndpoint('inAppProducts.batchGet'),
		batchUpdate: createEndpoint('inAppProducts.batchUpdate'),
		create: createEndpoint('inAppProducts.create'),
		delete: createEndpoint('inAppProducts.delete'),
		deleteMany: createEndpoint('inAppProducts.deleteMany'),
		get: createEndpoint('inAppProducts.get'),
		list: createEndpoint('inAppProducts.list'),
		patch: createEndpoint('inAppProducts.patch'),
		update: createEndpoint('inAppProducts.update'),
	},
	internalAppSharingArtifacts: {
		uploadApk: createEndpoint('internalAppSharingArtifacts.uploadApk'),
		uploadBundle: createEndpoint('internalAppSharingArtifacts.uploadBundle'),
	},
	monetization: {
		convertRegionPrices: createEndpoint('monetization.convertRegionPrices'),
		oneTimeProducts: {
			batchGet: createEndpoint('monetization.oneTimeProducts.batchGet'),
			batchUpdate: createEndpoint('monetization.oneTimeProducts.batchUpdate'),
			delete: createEndpoint('monetization.oneTimeProducts.delete'),
			deleteMany: createEndpoint('monetization.oneTimeProducts.deleteMany'),
			get: createEndpoint('monetization.oneTimeProducts.get'),
			list: createEndpoint('monetization.oneTimeProducts.list'),
			patch: createEndpoint('monetization.oneTimeProducts.patch'),
		},
		subscriptions: {
			batchGet: createEndpoint('monetization.subscriptions.batchGet'),
			batchUpdate: createEndpoint('monetization.subscriptions.batchUpdate'),
			create: createEndpoint('monetization.subscriptions.create'),
			delete: createEndpoint('monetization.subscriptions.delete'),
			get: createEndpoint('monetization.subscriptions.get'),
			list: createEndpoint('monetization.subscriptions.list'),
			patch: createEndpoint('monetization.subscriptions.patch'),
		},
	},
	oneTimeProducts: {
		purchaseOptions: {
			batchUpdateStates: createEndpoint(
				'oneTimeProducts.purchaseOptions.batchUpdateStates',
			),
			deleteMany: createEndpoint('oneTimeProducts.purchaseOptions.deleteMany'),
		},
	},
	orders: {
		batchGet: createEndpoint('orders.batchGet'),
		get: createEndpoint('orders.get'),
		refund: createEndpoint('orders.refund'),
		reviewRefund: createEndpoint('orders.reviewRefund'),
	},
	purchaseOptions: {
		offers: {
			activate: createEndpoint('purchaseOptions.offers.activate'),
			batchGet: createEndpoint('purchaseOptions.offers.batchGet'),
			batchUpdate: createEndpoint('purchaseOptions.offers.batchUpdate'),
			batchUpdateStates: createEndpoint(
				'purchaseOptions.offers.batchUpdateStates',
			),
			cancel: createEndpoint('purchaseOptions.offers.cancel'),
			deactivate: createEndpoint('purchaseOptions.offers.deactivate'),
			deleteMany: createEndpoint('purchaseOptions.offers.deleteMany'),
			list: createEndpoint('purchaseOptions.offers.list'),
		},
	},
	purchases: {
		oneTimePurchases: {
			get: createEndpoint('purchases.oneTimePurchases.get'),
		},
		products: {
			acknowledge: createEndpoint('purchases.products.acknowledge'),
			consume: createEndpoint('purchases.products.consume'),
			get: createEndpoint('purchases.products.get'),
		},
		subscriptionPurchases: {
			activateOfferTargeting: createEndpoint(
				'purchases.subscriptionPurchases.activateOfferTargeting',
			),
			cancel: createEndpoint('purchases.subscriptionPurchases.cancel'),
			cancelPlanTransition: createEndpoint(
				'purchases.subscriptionPurchases.cancelPlanTransition',
			),
			deactivateOfferTargeting: createEndpoint(
				'purchases.subscriptionPurchases.deactivateOfferTargeting',
			),
			defer: createEndpoint('purchases.subscriptionPurchases.defer'),
			get: createEndpoint('purchases.subscriptionPurchases.get'),
			revoke: createEndpoint('purchases.subscriptionPurchases.revoke'),
			schedulePlanTransition: createEndpoint(
				'purchases.subscriptionPurchases.schedulePlanTransition',
			),
		},
		subscriptions: {
			acknowledge: createEndpoint('purchases.subscriptions.acknowledge'),
		},
		voidedPurchases: {
			list: createEndpoint('purchases.voidedPurchases.list'),
		},
	},
	reviews: {
		get: createEndpoint('reviews.get'),
		list: createEndpoint('reviews.list'),
		reply: createEndpoint('reviews.reply'),
	},
	subscriptions: {
		basePlans: {
			activate: createEndpoint('subscriptions.basePlans.activate'),
			batchMigratePrices: createEndpoint(
				'subscriptions.basePlans.batchMigratePrices',
			),
			batchUpdateStates: createEndpoint(
				'subscriptions.basePlans.batchUpdateStates',
			),
			deactivate: createEndpoint('subscriptions.basePlans.deactivate'),
			delete: createEndpoint('subscriptions.basePlans.delete'),
			migratePrices: createEndpoint('subscriptions.basePlans.migratePrices'),
		},
	},
	systemApks: {
		variants: {
			create: createEndpoint('systemApks.variants.create'),
			download: createEndpoint('systemApks.variants.download'),
			get: createEndpoint('systemApks.variants.get'),
			list: createEndpoint('systemApks.variants.list'),
		},
	},
	tracks: {
		releases: {
			list: createEndpoint('tracks.releases.list'),
		},
	},
	users: {
		create: createEndpoint('users.create'),
		delete: createEndpoint('users.delete'),
		list: createEndpoint('users.list'),
		patch: createEndpoint('users.patch'),
	},
} as const;

export const endpointMeta = {
	'appRecovery.addTargeting': metaFor('appRecovery.addTargeting'),
	'appRecovery.cancel': metaFor('appRecovery.cancel'),
	'appRecovery.create': metaFor('appRecovery.create'),
	'appRecovery.deploy': metaFor('appRecovery.deploy'),
	'appRecovery.list': metaFor('appRecovery.list'),
	'appSigning.enroll': metaFor('appSigning.enroll'),
	'appSigning.rotateKey': metaFor('appSigning.rotateKey'),
	'applications.deviceTierConfigs.create': metaFor(
		'applications.deviceTierConfigs.create',
	),
	'applications.deviceTierConfigs.get': metaFor(
		'applications.deviceTierConfigs.get',
	),
	'applications.deviceTierConfigs.list': metaFor(
		'applications.deviceTierConfigs.list',
	),
	'applications.updateDataSafety': metaFor('applications.updateDataSafety'),
	'basePlans.offers.activate': metaFor('basePlans.offers.activate'),
	'basePlans.offers.batchGet': metaFor('basePlans.offers.batchGet'),
	'basePlans.offers.batchUpdate': metaFor('basePlans.offers.batchUpdate'),
	'basePlans.offers.batchUpdateStates': metaFor(
		'basePlans.offers.batchUpdateStates',
	),
	'basePlans.offers.create': metaFor('basePlans.offers.create'),
	'basePlans.offers.deactivate': metaFor('basePlans.offers.deactivate'),
	'basePlans.offers.delete': metaFor('basePlans.offers.delete'),
	'basePlans.offers.get': metaFor('basePlans.offers.get'),
	'basePlans.offers.list': metaFor('basePlans.offers.list'),
	'basePlans.offers.patch': metaFor('basePlans.offers.patch'),
	'edits.apks.list': metaFor('edits.apks.list'),
	'edits.apks.upload': metaFor('edits.apks.upload'),
	'edits.bundles.list': metaFor('edits.bundles.list'),
	'edits.bundles.upload': metaFor('edits.bundles.upload'),
	'edits.commit': metaFor('edits.commit'),
	'edits.countryAvailability.get': metaFor('edits.countryAvailability.get'),
	'edits.create': metaFor('edits.create'),
	'edits.delete': metaFor('edits.delete'),
	'edits.deobfuscationFiles.upload': metaFor('edits.deobfuscationFiles.upload'),
	'edits.details.get': metaFor('edits.details.get'),
	'edits.details.patch': metaFor('edits.details.patch'),
	'edits.details.update': metaFor('edits.details.update'),
	'edits.expansionFiles.get': metaFor('edits.expansionFiles.get'),
	'edits.expansionFiles.patch': metaFor('edits.expansionFiles.patch'),
	'edits.expansionFiles.update': metaFor('edits.expansionFiles.update'),
	'edits.expansionFiles.upload': metaFor('edits.expansionFiles.upload'),
	'edits.get': metaFor('edits.get'),
	'edits.images.delete': metaFor('edits.images.delete'),
	'edits.images.deleteAll': metaFor('edits.images.deleteAll'),
	'edits.images.list': metaFor('edits.images.list'),
	'edits.images.upload': metaFor('edits.images.upload'),
	'edits.listings.delete': metaFor('edits.listings.delete'),
	'edits.listings.deleteAll': metaFor('edits.listings.deleteAll'),
	'edits.listings.get': metaFor('edits.listings.get'),
	'edits.listings.list': metaFor('edits.listings.list'),
	'edits.listings.patch': metaFor('edits.listings.patch'),
	'edits.listings.update': metaFor('edits.listings.update'),
	'edits.testers.get': metaFor('edits.testers.get'),
	'edits.testers.patch': metaFor('edits.testers.patch'),
	'edits.testers.update': metaFor('edits.testers.update'),
	'edits.tracks.create': metaFor('edits.tracks.create'),
	'edits.tracks.get': metaFor('edits.tracks.get'),
	'edits.tracks.list': metaFor('edits.tracks.list'),
	'edits.tracks.patch': metaFor('edits.tracks.patch'),
	'edits.tracks.update': metaFor('edits.tracks.update'),
	'edits.validate': metaFor('edits.validate'),
	'externalTransactions.create': metaFor('externalTransactions.create'),
	'externalTransactions.get': metaFor('externalTransactions.get'),
	'externalTransactions.refund': metaFor('externalTransactions.refund'),
	'generatedApks.download': metaFor('generatedApks.download'),
	'generatedApks.list': metaFor('generatedApks.list'),
	'grants.create': metaFor('grants.create'),
	'grants.delete': metaFor('grants.delete'),
	'grants.patch': metaFor('grants.patch'),
	'inAppProducts.batchGet': metaFor('inAppProducts.batchGet'),
	'inAppProducts.batchUpdate': metaFor('inAppProducts.batchUpdate'),
	'inAppProducts.create': metaFor('inAppProducts.create'),
	'inAppProducts.delete': metaFor('inAppProducts.delete'),
	'inAppProducts.deleteMany': metaFor('inAppProducts.deleteMany'),
	'inAppProducts.get': metaFor('inAppProducts.get'),
	'inAppProducts.list': metaFor('inAppProducts.list'),
	'inAppProducts.patch': metaFor('inAppProducts.patch'),
	'inAppProducts.update': metaFor('inAppProducts.update'),
	'internalAppSharingArtifacts.uploadApk': metaFor(
		'internalAppSharingArtifacts.uploadApk',
	),
	'internalAppSharingArtifacts.uploadBundle': metaFor(
		'internalAppSharingArtifacts.uploadBundle',
	),
	'monetization.convertRegionPrices': metaFor(
		'monetization.convertRegionPrices',
	),
	'monetization.oneTimeProducts.batchGet': metaFor(
		'monetization.oneTimeProducts.batchGet',
	),
	'monetization.oneTimeProducts.batchUpdate': metaFor(
		'monetization.oneTimeProducts.batchUpdate',
	),
	'monetization.oneTimeProducts.delete': metaFor(
		'monetization.oneTimeProducts.delete',
	),
	'monetization.oneTimeProducts.deleteMany': metaFor(
		'monetization.oneTimeProducts.deleteMany',
	),
	'monetization.oneTimeProducts.get': metaFor(
		'monetization.oneTimeProducts.get',
	),
	'monetization.oneTimeProducts.list': metaFor(
		'monetization.oneTimeProducts.list',
	),
	'monetization.oneTimeProducts.patch': metaFor(
		'monetization.oneTimeProducts.patch',
	),
	'monetization.subscriptions.batchGet': metaFor(
		'monetization.subscriptions.batchGet',
	),
	'monetization.subscriptions.batchUpdate': metaFor(
		'monetization.subscriptions.batchUpdate',
	),
	'monetization.subscriptions.create': metaFor(
		'monetization.subscriptions.create',
	),
	'monetization.subscriptions.delete': metaFor(
		'monetization.subscriptions.delete',
	),
	'monetization.subscriptions.get': metaFor('monetization.subscriptions.get'),
	'monetization.subscriptions.list': metaFor('monetization.subscriptions.list'),
	'monetization.subscriptions.patch': metaFor(
		'monetization.subscriptions.patch',
	),
	'oneTimeProducts.purchaseOptions.batchUpdateStates': metaFor(
		'oneTimeProducts.purchaseOptions.batchUpdateStates',
	),
	'oneTimeProducts.purchaseOptions.deleteMany': metaFor(
		'oneTimeProducts.purchaseOptions.deleteMany',
	),
	'orders.batchGet': metaFor('orders.batchGet'),
	'orders.get': metaFor('orders.get'),
	'orders.refund': metaFor('orders.refund'),
	'orders.reviewRefund': metaFor('orders.reviewRefund'),
	'purchaseOptions.offers.activate': metaFor('purchaseOptions.offers.activate'),
	'purchaseOptions.offers.batchGet': metaFor('purchaseOptions.offers.batchGet'),
	'purchaseOptions.offers.batchUpdate': metaFor(
		'purchaseOptions.offers.batchUpdate',
	),
	'purchaseOptions.offers.batchUpdateStates': metaFor(
		'purchaseOptions.offers.batchUpdateStates',
	),
	'purchaseOptions.offers.cancel': metaFor('purchaseOptions.offers.cancel'),
	'purchaseOptions.offers.deactivate': metaFor(
		'purchaseOptions.offers.deactivate',
	),
	'purchaseOptions.offers.deleteMany': metaFor(
		'purchaseOptions.offers.deleteMany',
	),
	'purchaseOptions.offers.list': metaFor('purchaseOptions.offers.list'),
	'purchases.oneTimePurchases.get': metaFor('purchases.oneTimePurchases.get'),
	'purchases.products.acknowledge': metaFor('purchases.products.acknowledge'),
	'purchases.products.consume': metaFor('purchases.products.consume'),
	'purchases.products.get': metaFor('purchases.products.get'),
	'purchases.subscriptionPurchases.activateOfferTargeting': metaFor(
		'purchases.subscriptionPurchases.activateOfferTargeting',
	),
	'purchases.subscriptionPurchases.cancel': metaFor(
		'purchases.subscriptionPurchases.cancel',
	),
	'purchases.subscriptionPurchases.cancelPlanTransition': metaFor(
		'purchases.subscriptionPurchases.cancelPlanTransition',
	),
	'purchases.subscriptionPurchases.deactivateOfferTargeting': metaFor(
		'purchases.subscriptionPurchases.deactivateOfferTargeting',
	),
	'purchases.subscriptionPurchases.defer': metaFor(
		'purchases.subscriptionPurchases.defer',
	),
	'purchases.subscriptionPurchases.get': metaFor(
		'purchases.subscriptionPurchases.get',
	),
	'purchases.subscriptionPurchases.revoke': metaFor(
		'purchases.subscriptionPurchases.revoke',
	),
	'purchases.subscriptionPurchases.schedulePlanTransition': metaFor(
		'purchases.subscriptionPurchases.schedulePlanTransition',
	),
	'purchases.subscriptions.acknowledge': metaFor(
		'purchases.subscriptions.acknowledge',
	),
	'purchases.voidedPurchases.list': metaFor('purchases.voidedPurchases.list'),
	'reviews.get': metaFor('reviews.get'),
	'reviews.list': metaFor('reviews.list'),
	'reviews.reply': metaFor('reviews.reply'),
	'subscriptions.basePlans.activate': metaFor(
		'subscriptions.basePlans.activate',
	),
	'subscriptions.basePlans.batchMigratePrices': metaFor(
		'subscriptions.basePlans.batchMigratePrices',
	),
	'subscriptions.basePlans.batchUpdateStates': metaFor(
		'subscriptions.basePlans.batchUpdateStates',
	),
	'subscriptions.basePlans.deactivate': metaFor(
		'subscriptions.basePlans.deactivate',
	),
	'subscriptions.basePlans.delete': metaFor('subscriptions.basePlans.delete'),
	'subscriptions.basePlans.migratePrices': metaFor(
		'subscriptions.basePlans.migratePrices',
	),
	'systemApks.variants.create': metaFor('systemApks.variants.create'),
	'systemApks.variants.download': metaFor('systemApks.variants.download'),
	'systemApks.variants.get': metaFor('systemApks.variants.get'),
	'systemApks.variants.list': metaFor('systemApks.variants.list'),
	'tracks.releases.list': metaFor('tracks.releases.list'),
	'users.create': metaFor('users.create'),
	'users.delete': metaFor('users.delete'),
	'users.list': metaFor('users.list'),
	'users.patch': metaFor('users.patch'),
} as const;
