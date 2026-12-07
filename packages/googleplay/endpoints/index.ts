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
		enrollApp: createEndpoint('appSigning.enrollApp'),
		rotateAppSigningKey: createEndpoint('appSigning.rotateAppSigningKey'),
	},
	applications: {
		dataSafety: createEndpoint('applications.dataSafety'),
		deviceTierConfigs: {
			create: createEndpoint('applications.deviceTierConfigs.create'),
			get: createEndpoint('applications.deviceTierConfigs.get'),
			list: createEndpoint('applications.deviceTierConfigs.list'),
		},
		tracks: {
			releases: {
				list: createEndpoint('applications.tracks.releases.list'),
			},
		},
	},
	edits: {
		apks: {
			addexternallyhosted: createEndpoint('edits.apks.addexternallyhosted'),
			list: createEndpoint('edits.apks.list'),
			upload: createEndpoint('edits.apks.upload'),
		},
		bundles: {
			list: createEndpoint('edits.bundles.list'),
			upload: createEndpoint('edits.bundles.upload'),
		},
		commit: createEndpoint('edits.commit'),
		countryavailability: {
			get: createEndpoint('edits.countryavailability.get'),
		},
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
		insert: createEndpoint('edits.insert'),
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
	inappproducts: {
		batchDelete: createEndpoint('inappproducts.batchDelete'),
		batchGet: createEndpoint('inappproducts.batchGet'),
		batchUpdate: createEndpoint('inappproducts.batchUpdate'),
		delete: createEndpoint('inappproducts.delete'),
		get: createEndpoint('inappproducts.get'),
		insert: createEndpoint('inappproducts.insert'),
		list: createEndpoint('inappproducts.list'),
		patch: createEndpoint('inappproducts.patch'),
		update: createEndpoint('inappproducts.update'),
	},
	internalAppSharingArtifacts: {
		uploadApk: createEndpoint('internalAppSharingArtifacts.uploadApk'),
		uploadBundle: createEndpoint('internalAppSharingArtifacts.uploadBundle'),
	},
	monetization: {
		convertRegionPrices: createEndpoint('monetization.convertRegionPrices'),
		oneTimeProducts: {
			batchDelete: createEndpoint('monetization.oneTimeProducts.batchDelete'),
			batchGet: createEndpoint('monetization.oneTimeProducts.batchGet'),
			batchUpdate: createEndpoint('monetization.oneTimeProducts.batchUpdate'),
			delete: createEndpoint('monetization.oneTimeProducts.delete'),
			get: createEndpoint('monetization.oneTimeProducts.get'),
			list: createEndpoint('monetization.oneTimeProducts.list'),
			patch: createEndpoint('monetization.oneTimeProducts.patch'),
			purchaseOptions: {
				batchDelete: createEndpoint(
					'monetization.oneTimeProducts.purchaseOptions.batchDelete',
				),
				batchUpdateStates: createEndpoint(
					'monetization.oneTimeProducts.purchaseOptions.batchUpdateStates',
				),
				offers: {
					activate: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.activate',
					),
					batchDelete: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.batchDelete',
					),
					batchGet: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.batchGet',
					),
					batchUpdate: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate',
					),
					batchUpdateStates: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates',
					),
					cancel: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.cancel',
					),
					deactivate: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.deactivate',
					),
					list: createEndpoint(
						'monetization.oneTimeProducts.purchaseOptions.offers.list',
					),
				},
			},
		},
		subscriptions: {
			basePlans: {
				activate: createEndpoint(
					'monetization.subscriptions.basePlans.activate',
				),
				batchMigratePrices: createEndpoint(
					'monetization.subscriptions.basePlans.batchMigratePrices',
				),
				batchUpdateStates: createEndpoint(
					'monetization.subscriptions.basePlans.batchUpdateStates',
				),
				deactivate: createEndpoint(
					'monetization.subscriptions.basePlans.deactivate',
				),
				delete: createEndpoint('monetization.subscriptions.basePlans.delete'),
				migratePrices: createEndpoint(
					'monetization.subscriptions.basePlans.migratePrices',
				),
				offers: {
					activate: createEndpoint(
						'monetization.subscriptions.basePlans.offers.activate',
					),
					batchGet: createEndpoint(
						'monetization.subscriptions.basePlans.offers.batchGet',
					),
					batchUpdate: createEndpoint(
						'monetization.subscriptions.basePlans.offers.batchUpdate',
					),
					batchUpdateStates: createEndpoint(
						'monetization.subscriptions.basePlans.offers.batchUpdateStates',
					),
					create: createEndpoint(
						'monetization.subscriptions.basePlans.offers.create',
					),
					deactivate: createEndpoint(
						'monetization.subscriptions.basePlans.offers.deactivate',
					),
					delete: createEndpoint(
						'monetization.subscriptions.basePlans.offers.delete',
					),
					get: createEndpoint(
						'monetization.subscriptions.basePlans.offers.get',
					),
					list: createEndpoint(
						'monetization.subscriptions.basePlans.offers.list',
					),
					patch: createEndpoint(
						'monetization.subscriptions.basePlans.offers.patch',
					),
				},
			},
			batchGet: createEndpoint('monetization.subscriptions.batchGet'),
			batchUpdate: createEndpoint('monetization.subscriptions.batchUpdate'),
			create: createEndpoint('monetization.subscriptions.create'),
			delete: createEndpoint('monetization.subscriptions.delete'),
			get: createEndpoint('monetization.subscriptions.get'),
			list: createEndpoint('monetization.subscriptions.list'),
			patch: createEndpoint('monetization.subscriptions.patch'),
		},
	},
	orders: {
		batchGet: createEndpoint('orders.batchGet'),
		get: createEndpoint('orders.get'),
		refund: createEndpoint('orders.refund'),
		reviewRefund: createEndpoint('orders.reviewRefund'),
	},
	purchases: {
		products: {
			acknowledge: createEndpoint('purchases.products.acknowledge'),
			consume: createEndpoint('purchases.products.consume'),
			get: createEndpoint('purchases.products.get'),
		},
		productsV2: {
			get: createEndpoint('purchases.productsV2.get'),
		},
		subscriptions: {
			acknowledge: createEndpoint('purchases.subscriptions.acknowledge'),
		},
		subscriptionsV2: {
			activateoffertargeting: createEndpoint(
				'purchases.subscriptionsV2.activateoffertargeting',
			),
			cancel: createEndpoint('purchases.subscriptionsV2.cancel'),
			cancelplantransition: createEndpoint(
				'purchases.subscriptionsV2.cancelplantransition',
			),
			deactivateoffertargeting: createEndpoint(
				'purchases.subscriptionsV2.deactivateoffertargeting',
			),
			defer: createEndpoint('purchases.subscriptionsV2.defer'),
			get: createEndpoint('purchases.subscriptionsV2.get'),
			revoke: createEndpoint('purchases.subscriptionsV2.revoke'),
			scheduleplantransition: createEndpoint(
				'purchases.subscriptionsV2.scheduleplantransition',
			),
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
	systemApks: {
		variants: {
			create: createEndpoint('systemApks.variants.create'),
			download: createEndpoint('systemApks.variants.download'),
			get: createEndpoint('systemApks.variants.get'),
			list: createEndpoint('systemApks.variants.list'),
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
	'appSigning.enrollApp': metaFor('appSigning.enrollApp'),
	'appSigning.rotateAppSigningKey': metaFor('appSigning.rotateAppSigningKey'),
	'applications.dataSafety': metaFor('applications.dataSafety'),
	'applications.deviceTierConfigs.create': metaFor(
		'applications.deviceTierConfigs.create',
	),
	'applications.deviceTierConfigs.get': metaFor(
		'applications.deviceTierConfigs.get',
	),
	'applications.deviceTierConfigs.list': metaFor(
		'applications.deviceTierConfigs.list',
	),
	'applications.tracks.releases.list': metaFor(
		'applications.tracks.releases.list',
	),
	'edits.apks.addexternallyhosted': metaFor('edits.apks.addexternallyhosted'),
	'edits.apks.list': metaFor('edits.apks.list'),
	'edits.apks.upload': metaFor('edits.apks.upload'),
	'edits.bundles.list': metaFor('edits.bundles.list'),
	'edits.bundles.upload': metaFor('edits.bundles.upload'),
	'edits.commit': metaFor('edits.commit'),
	'edits.countryavailability.get': metaFor('edits.countryavailability.get'),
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
	'edits.insert': metaFor('edits.insert'),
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
	'inappproducts.batchDelete': metaFor('inappproducts.batchDelete'),
	'inappproducts.batchGet': metaFor('inappproducts.batchGet'),
	'inappproducts.batchUpdate': metaFor('inappproducts.batchUpdate'),
	'inappproducts.delete': metaFor('inappproducts.delete'),
	'inappproducts.get': metaFor('inappproducts.get'),
	'inappproducts.insert': metaFor('inappproducts.insert'),
	'inappproducts.list': metaFor('inappproducts.list'),
	'inappproducts.patch': metaFor('inappproducts.patch'),
	'inappproducts.update': metaFor('inappproducts.update'),
	'internalAppSharingArtifacts.uploadApk': metaFor(
		'internalAppSharingArtifacts.uploadApk',
	),
	'internalAppSharingArtifacts.uploadBundle': metaFor(
		'internalAppSharingArtifacts.uploadBundle',
	),
	'monetization.convertRegionPrices': metaFor(
		'monetization.convertRegionPrices',
	),
	'monetization.oneTimeProducts.batchDelete': metaFor(
		'monetization.oneTimeProducts.batchDelete',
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
	'monetization.oneTimeProducts.get': metaFor(
		'monetization.oneTimeProducts.get',
	),
	'monetization.oneTimeProducts.list': metaFor(
		'monetization.oneTimeProducts.list',
	),
	'monetization.oneTimeProducts.patch': metaFor(
		'monetization.oneTimeProducts.patch',
	),
	'monetization.oneTimeProducts.purchaseOptions.batchDelete': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.batchDelete',
	),
	'monetization.oneTimeProducts.purchaseOptions.batchUpdateStates': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.batchUpdateStates',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.activate': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.activate',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.batchDelete': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.batchDelete',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.batchGet': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.batchGet',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdate',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates':
		metaFor(
			'monetization.oneTimeProducts.purchaseOptions.offers.batchUpdateStates',
		),
	'monetization.oneTimeProducts.purchaseOptions.offers.cancel': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.cancel',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.deactivate': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.deactivate',
	),
	'monetization.oneTimeProducts.purchaseOptions.offers.list': metaFor(
		'monetization.oneTimeProducts.purchaseOptions.offers.list',
	),
	'monetization.subscriptions.basePlans.activate': metaFor(
		'monetization.subscriptions.basePlans.activate',
	),
	'monetization.subscriptions.basePlans.batchMigratePrices': metaFor(
		'monetization.subscriptions.basePlans.batchMigratePrices',
	),
	'monetization.subscriptions.basePlans.batchUpdateStates': metaFor(
		'monetization.subscriptions.basePlans.batchUpdateStates',
	),
	'monetization.subscriptions.basePlans.deactivate': metaFor(
		'monetization.subscriptions.basePlans.deactivate',
	),
	'monetization.subscriptions.basePlans.delete': metaFor(
		'monetization.subscriptions.basePlans.delete',
	),
	'monetization.subscriptions.basePlans.migratePrices': metaFor(
		'monetization.subscriptions.basePlans.migratePrices',
	),
	'monetization.subscriptions.basePlans.offers.activate': metaFor(
		'monetization.subscriptions.basePlans.offers.activate',
	),
	'monetization.subscriptions.basePlans.offers.batchGet': metaFor(
		'monetization.subscriptions.basePlans.offers.batchGet',
	),
	'monetization.subscriptions.basePlans.offers.batchUpdate': metaFor(
		'monetization.subscriptions.basePlans.offers.batchUpdate',
	),
	'monetization.subscriptions.basePlans.offers.batchUpdateStates': metaFor(
		'monetization.subscriptions.basePlans.offers.batchUpdateStates',
	),
	'monetization.subscriptions.basePlans.offers.create': metaFor(
		'monetization.subscriptions.basePlans.offers.create',
	),
	'monetization.subscriptions.basePlans.offers.deactivate': metaFor(
		'monetization.subscriptions.basePlans.offers.deactivate',
	),
	'monetization.subscriptions.basePlans.offers.delete': metaFor(
		'monetization.subscriptions.basePlans.offers.delete',
	),
	'monetization.subscriptions.basePlans.offers.get': metaFor(
		'monetization.subscriptions.basePlans.offers.get',
	),
	'monetization.subscriptions.basePlans.offers.list': metaFor(
		'monetization.subscriptions.basePlans.offers.list',
	),
	'monetization.subscriptions.basePlans.offers.patch': metaFor(
		'monetization.subscriptions.basePlans.offers.patch',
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
	'orders.batchGet': metaFor('orders.batchGet'),
	'orders.get': metaFor('orders.get'),
	'orders.refund': metaFor('orders.refund'),
	'orders.reviewRefund': metaFor('orders.reviewRefund'),
	'purchases.products.acknowledge': metaFor('purchases.products.acknowledge'),
	'purchases.products.consume': metaFor('purchases.products.consume'),
	'purchases.products.get': metaFor('purchases.products.get'),
	'purchases.productsV2.get': metaFor('purchases.productsV2.get'),
	'purchases.subscriptions.acknowledge': metaFor(
		'purchases.subscriptions.acknowledge',
	),
	'purchases.subscriptionsV2.activateoffertargeting': metaFor(
		'purchases.subscriptionsV2.activateoffertargeting',
	),
	'purchases.subscriptionsV2.cancel': metaFor(
		'purchases.subscriptionsV2.cancel',
	),
	'purchases.subscriptionsV2.cancelplantransition': metaFor(
		'purchases.subscriptionsV2.cancelplantransition',
	),
	'purchases.subscriptionsV2.deactivateoffertargeting': metaFor(
		'purchases.subscriptionsV2.deactivateoffertargeting',
	),
	'purchases.subscriptionsV2.defer': metaFor('purchases.subscriptionsV2.defer'),
	'purchases.subscriptionsV2.get': metaFor('purchases.subscriptionsV2.get'),
	'purchases.subscriptionsV2.revoke': metaFor(
		'purchases.subscriptionsV2.revoke',
	),
	'purchases.subscriptionsV2.scheduleplantransition': metaFor(
		'purchases.subscriptionsV2.scheduleplantransition',
	),
	'purchases.voidedPurchases.list': metaFor('purchases.voidedPurchases.list'),
	'reviews.get': metaFor('reviews.get'),
	'reviews.list': metaFor('reviews.list'),
	'reviews.reply': metaFor('reviews.reply'),
	'systemApks.variants.create': metaFor('systemApks.variants.create'),
	'systemApks.variants.download': metaFor('systemApks.variants.download'),
	'systemApks.variants.get': metaFor('systemApks.variants.get'),
	'systemApks.variants.list': metaFor('systemApks.variants.list'),
	'users.create': metaFor('users.create'),
	'users.delete': metaFor('users.delete'),
	'users.list': metaFor('users.list'),
	'users.patch': metaFor('users.patch'),
} as const;
