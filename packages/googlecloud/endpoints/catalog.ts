// Generated with endpoints/operation-types.ts from the Google Cloud discovery
// documents: one entry per operation in googlecloud-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { googlecloudSchemaEntry } from './openapi-schema';
import { createGoogleCloudOperation as op } from './operations';

export const googlecloudEndpointsNested = {
	artifactRegistry: {
		locations: {
			get: op('artifactRegistry.locations.get'),
			getProjectConfig: op('artifactRegistry.locations.getProjectConfig'),
			getVpcscConfig: op('artifactRegistry.locations.getVpcscConfig'),
			list: op('artifactRegistry.locations.list'),
			operations: {
				cancel: op('artifactRegistry.locations.operations.cancel'),
				get: op('artifactRegistry.locations.operations.get'),
			},
			repositories: {
				aptArtifacts: {
					import: op(
						'artifactRegistry.locations.repositories.aptArtifacts.import',
					),
					upload: op(
						'artifactRegistry.locations.repositories.aptArtifacts.upload',
					),
				},
				attachments: {
					create: op(
						'artifactRegistry.locations.repositories.attachments.create',
					),
					delete: op(
						'artifactRegistry.locations.repositories.attachments.delete',
					),
					get: op('artifactRegistry.locations.repositories.attachments.get'),
					list: op('artifactRegistry.locations.repositories.attachments.list'),
				},
				checkPrewarmedArtifact: op(
					'artifactRegistry.locations.repositories.checkPrewarmedArtifact',
				),
				create: op('artifactRegistry.locations.repositories.create'),
				delete: op('artifactRegistry.locations.repositories.delete'),
				dockerImages: {
					get: op('artifactRegistry.locations.repositories.dockerImages.get'),
					list: op('artifactRegistry.locations.repositories.dockerImages.list'),
				},
				exportArtifact: op(
					'artifactRegistry.locations.repositories.exportArtifact',
				),
				files: {
					delete: op('artifactRegistry.locations.repositories.files.delete'),
					download: op(
						'artifactRegistry.locations.repositories.files.download',
					),
					get: op('artifactRegistry.locations.repositories.files.get'),
					list: op('artifactRegistry.locations.repositories.files.list'),
					patch: op('artifactRegistry.locations.repositories.files.patch'),
					upload: op('artifactRegistry.locations.repositories.files.upload'),
				},
				genericArtifacts: {
					upload: op(
						'artifactRegistry.locations.repositories.genericArtifacts.upload',
					),
				},
				get: op('artifactRegistry.locations.repositories.get'),
				getIamPolicy: op(
					'artifactRegistry.locations.repositories.getIamPolicy',
				),
				goModules: {
					upload: op(
						'artifactRegistry.locations.repositories.goModules.upload',
					),
				},
				googetArtifacts: {
					import: op(
						'artifactRegistry.locations.repositories.googetArtifacts.import',
					),
					upload: op(
						'artifactRegistry.locations.repositories.googetArtifacts.upload',
					),
				},
				kfpArtifacts: {
					upload: op(
						'artifactRegistry.locations.repositories.kfpArtifacts.upload',
					),
				},
				list: op('artifactRegistry.locations.repositories.list'),
				mavenArtifacts: {
					get: op('artifactRegistry.locations.repositories.mavenArtifacts.get'),
					list: op(
						'artifactRegistry.locations.repositories.mavenArtifacts.list',
					),
				},
				npmPackages: {
					get: op('artifactRegistry.locations.repositories.npmPackages.get'),
					list: op('artifactRegistry.locations.repositories.npmPackages.list'),
				},
				packages: {
					delete: op('artifactRegistry.locations.repositories.packages.delete'),
					get: op('artifactRegistry.locations.repositories.packages.get'),
					list: op('artifactRegistry.locations.repositories.packages.list'),
					patch: op('artifactRegistry.locations.repositories.packages.patch'),
					tags: {
						create: op(
							'artifactRegistry.locations.repositories.packages.tags.create',
						),
						delete: op(
							'artifactRegistry.locations.repositories.packages.tags.delete',
						),
						get: op(
							'artifactRegistry.locations.repositories.packages.tags.get',
						),
						list: op(
							'artifactRegistry.locations.repositories.packages.tags.list',
						),
						patch: op(
							'artifactRegistry.locations.repositories.packages.tags.patch',
						),
					},
					versions: {
						batchDelete: op(
							'artifactRegistry.locations.repositories.packages.versions.batchDelete',
						),
						delete: op(
							'artifactRegistry.locations.repositories.packages.versions.delete',
						),
						get: op(
							'artifactRegistry.locations.repositories.packages.versions.get',
						),
						list: op(
							'artifactRegistry.locations.repositories.packages.versions.list',
						),
						patch: op(
							'artifactRegistry.locations.repositories.packages.versions.patch',
						),
					},
				},
				patch: op('artifactRegistry.locations.repositories.patch'),
				prewarmArtifact: op(
					'artifactRegistry.locations.repositories.prewarmArtifact',
				),
				prewarmedArtifacts: {
					list: op(
						'artifactRegistry.locations.repositories.prewarmedArtifacts.list',
					),
				},
				pythonPackages: {
					get: op('artifactRegistry.locations.repositories.pythonPackages.get'),
					list: op(
						'artifactRegistry.locations.repositories.pythonPackages.list',
					),
				},
				removePrewarmedArtifact: op(
					'artifactRegistry.locations.repositories.removePrewarmedArtifact',
				),
				rules: {
					create: op('artifactRegistry.locations.repositories.rules.create'),
					delete: op('artifactRegistry.locations.repositories.rules.delete'),
					get: op('artifactRegistry.locations.repositories.rules.get'),
					list: op('artifactRegistry.locations.repositories.rules.list'),
					patch: op('artifactRegistry.locations.repositories.rules.patch'),
				},
				setIamPolicy: op(
					'artifactRegistry.locations.repositories.setIamPolicy',
				),
				testIamPermissions: op(
					'artifactRegistry.locations.repositories.testIamPermissions',
				),
				yumArtifacts: {
					import: op(
						'artifactRegistry.locations.repositories.yumArtifacts.import',
					),
					upload: op(
						'artifactRegistry.locations.repositories.yumArtifacts.upload',
					),
				},
			},
			updateProjectConfig: op('artifactRegistry.locations.updateProjectConfig'),
			updateVpcscConfig: op('artifactRegistry.locations.updateVpcscConfig'),
		},
		projects: {
			getProjectSettings: op('artifactRegistry.projects.getProjectSettings'),
			updateProjectSettings: op(
				'artifactRegistry.projects.updateProjectSettings',
			),
		},
	},
	billing: {
		billingAccounts: {
			create: op('billing.billingAccounts.create'),
			get: op('billing.billingAccounts.get'),
			getIamPolicy: op('billing.billingAccounts.getIamPolicy'),
			list: op('billing.billingAccounts.list'),
			move: op('billing.billingAccounts.move'),
			patch: op('billing.billingAccounts.patch'),
			projects: {
				list: op('billing.billingAccounts.projects.list'),
			},
			setIamPolicy: op('billing.billingAccounts.setIamPolicy'),
			subAccounts: {
				create: op('billing.billingAccounts.subAccounts.create'),
				list: op('billing.billingAccounts.subAccounts.list'),
			},
			testIamPermissions: op('billing.billingAccounts.testIamPermissions'),
		},
		organizations: {
			billingAccounts: {
				create: op('billing.organizations.billingAccounts.create'),
				list: op('billing.organizations.billingAccounts.list'),
				move: op('billing.organizations.billingAccounts.move'),
			},
		},
		projects: {
			getBillingInfo: op('billing.projects.getBillingInfo'),
			updateBillingInfo: op('billing.projects.updateBillingInfo'),
		},
		services: {
			list: op('billing.services.list'),
			skus: {
				list: op('billing.services.skus.list'),
			},
		},
	},
	budgets: {
		billingAccounts: {
			budgets: {
				create: op('budgets.billingAccounts.budgets.create'),
				delete: op('budgets.billingAccounts.budgets.delete'),
				get: op('budgets.billingAccounts.budgets.get'),
				list: op('budgets.billingAccounts.budgets.list'),
				patch: op('budgets.billingAccounts.budgets.patch'),
			},
		},
	},
	build: {
		builds: {
			approve: op('build.builds.approve'),
			cancel: op('build.builds.cancel'),
			create: op('build.builds.create'),
			get: op('build.builds.get'),
			list: op('build.builds.list'),
			retry: op('build.builds.retry'),
		},
		githubEnterpriseConfigs: {
			create: op('build.githubEnterpriseConfigs.create'),
			delete: op('build.githubEnterpriseConfigs.delete'),
			get: op('build.githubEnterpriseConfigs.get'),
			list: op('build.githubEnterpriseConfigs.list'),
			patch: op('build.githubEnterpriseConfigs.patch'),
		},
		locations: {
			bitbucketServerConfigs: {
				connectedRepositories: {
					batchCreate: op(
						'build.locations.bitbucketServerConfigs.connectedRepositories.batchCreate',
					),
				},
				create: op('build.locations.bitbucketServerConfigs.create'),
				delete: op('build.locations.bitbucketServerConfigs.delete'),
				get: op('build.locations.bitbucketServerConfigs.get'),
				list: op('build.locations.bitbucketServerConfigs.list'),
				patch: op('build.locations.bitbucketServerConfigs.patch'),
				removeBitbucketServerConnectedRepository: op(
					'build.locations.bitbucketServerConfigs.removeBitbucketServerConnectedRepository',
				),
				repos: {
					list: op('build.locations.bitbucketServerConfigs.repos.list'),
				},
			},
			builds: {
				approve: op('build.locations.builds.approve'),
				cancel: op('build.locations.builds.cancel'),
				create: op('build.locations.builds.create'),
				get: op('build.locations.builds.get'),
				list: op('build.locations.builds.list'),
				retry: op('build.locations.builds.retry'),
			},
			getDefaultServiceAccount: op('build.locations.getDefaultServiceAccount'),
			githubEnterpriseConfigs: {
				create: op('build.locations.githubEnterpriseConfigs.create'),
				delete: op('build.locations.githubEnterpriseConfigs.delete'),
				get: op('build.locations.githubEnterpriseConfigs.get'),
				list: op('build.locations.githubEnterpriseConfigs.list'),
				patch: op('build.locations.githubEnterpriseConfigs.patch'),
			},
			operations: {
				cancel: op('build.locations.operations.cancel'),
				get: op('build.locations.operations.get'),
			},
			triggers: {
				create: op('build.locations.triggers.create'),
				delete: op('build.locations.triggers.delete'),
				get: op('build.locations.triggers.get'),
				list: op('build.locations.triggers.list'),
				patch: op('build.locations.triggers.patch'),
				run: op('build.locations.triggers.run'),
			},
			workerPools: {
				create: op('build.locations.workerPools.create'),
				delete: op('build.locations.workerPools.delete'),
				get: op('build.locations.workerPools.get'),
				list: op('build.locations.workerPools.list'),
				patch: op('build.locations.workerPools.patch'),
			},
		},
		operations: {
			cancel: op('build.operations.cancel'),
			get: op('build.operations.get'),
		},
		triggers: {
			create: op('build.triggers.create'),
			delete: op('build.triggers.delete'),
			get: op('build.triggers.get'),
			list: op('build.triggers.list'),
			patch: op('build.triggers.patch'),
			run: op('build.triggers.run'),
		},
	},
	compute: {
		acceleratorTypes: {
			aggregatedList: op('compute.acceleratorTypes.aggregatedList'),
			get: op('compute.acceleratorTypes.get'),
			list: op('compute.acceleratorTypes.list'),
		},
		addresses: {
			aggregatedList: op('compute.addresses.aggregatedList'),
			delete: op('compute.addresses.delete'),
			get: op('compute.addresses.get'),
			insert: op('compute.addresses.insert'),
			list: op('compute.addresses.list'),
			move: op('compute.addresses.move'),
			setLabels: op('compute.addresses.setLabels'),
			testIamPermissions: op('compute.addresses.testIamPermissions'),
		},
		diskTypes: {
			aggregatedList: op('compute.diskTypes.aggregatedList'),
			get: op('compute.diskTypes.get'),
			list: op('compute.diskTypes.list'),
		},
		disks: {
			addResourcePolicies: op('compute.disks.addResourcePolicies'),
			aggregatedList: op('compute.disks.aggregatedList'),
			bulkInsert: op('compute.disks.bulkInsert'),
			bulkSetLabels: op('compute.disks.bulkSetLabels'),
			createSnapshot: op('compute.disks.createSnapshot'),
			delete: op('compute.disks.delete'),
			get: op('compute.disks.get'),
			getIamPolicy: op('compute.disks.getIamPolicy'),
			insert: op('compute.disks.insert'),
			list: op('compute.disks.list'),
			removeResourcePolicies: op('compute.disks.removeResourcePolicies'),
			resize: op('compute.disks.resize'),
			setIamPolicy: op('compute.disks.setIamPolicy'),
			setLabels: op('compute.disks.setLabels'),
			startAsyncReplication: op('compute.disks.startAsyncReplication'),
			stopAsyncReplication: op('compute.disks.stopAsyncReplication'),
			stopGroupAsyncReplication: op('compute.disks.stopGroupAsyncReplication'),
			testIamPermissions: op('compute.disks.testIamPermissions'),
			update: op('compute.disks.update'),
			updateKmsKey: op('compute.disks.updateKmsKey'),
		},
		firewalls: {
			delete: op('compute.firewalls.delete'),
			get: op('compute.firewalls.get'),
			insert: op('compute.firewalls.insert'),
			list: op('compute.firewalls.list'),
			patch: op('compute.firewalls.patch'),
			testIamPermissions: op('compute.firewalls.testIamPermissions'),
			update: op('compute.firewalls.update'),
		},
		globalAddresses: {
			delete: op('compute.globalAddresses.delete'),
			get: op('compute.globalAddresses.get'),
			insert: op('compute.globalAddresses.insert'),
			list: op('compute.globalAddresses.list'),
			move: op('compute.globalAddresses.move'),
			setLabels: op('compute.globalAddresses.setLabels'),
			testIamPermissions: op('compute.globalAddresses.testIamPermissions'),
		},
		globalOperations: {
			aggregatedList: op('compute.globalOperations.aggregatedList'),
			delete: op('compute.globalOperations.delete'),
			get: op('compute.globalOperations.get'),
			list: op('compute.globalOperations.list'),
			wait: op('compute.globalOperations.wait'),
		},
		imageFamilyViews: {
			get: op('compute.imageFamilyViews.get'),
		},
		images: {
			delete: op('compute.images.delete'),
			deprecate: op('compute.images.deprecate'),
			get: op('compute.images.get'),
			getFromFamily: op('compute.images.getFromFamily'),
			getIamPolicy: op('compute.images.getIamPolicy'),
			insert: op('compute.images.insert'),
			list: op('compute.images.list'),
			patch: op('compute.images.patch'),
			setIamPolicy: op('compute.images.setIamPolicy'),
			setLabels: op('compute.images.setLabels'),
			testIamPermissions: op('compute.images.testIamPermissions'),
		},
		instanceGroupManagers: {
			abandonInstances: op('compute.instanceGroupManagers.abandonInstances'),
			aggregatedList: op('compute.instanceGroupManagers.aggregatedList'),
			applyUpdatesToInstances: op(
				'compute.instanceGroupManagers.applyUpdatesToInstances',
			),
			createInstances: op('compute.instanceGroupManagers.createInstances'),
			delete: op('compute.instanceGroupManagers.delete'),
			deleteInstances: op('compute.instanceGroupManagers.deleteInstances'),
			deletePerInstanceConfigs: op(
				'compute.instanceGroupManagers.deletePerInstanceConfigs',
			),
			get: op('compute.instanceGroupManagers.get'),
			insert: op('compute.instanceGroupManagers.insert'),
			list: op('compute.instanceGroupManagers.list'),
			listErrors: op('compute.instanceGroupManagers.listErrors'),
			listManagedInstances: op(
				'compute.instanceGroupManagers.listManagedInstances',
			),
			listPerInstanceConfigs: op(
				'compute.instanceGroupManagers.listPerInstanceConfigs',
			),
			patch: op('compute.instanceGroupManagers.patch'),
			patchPerInstanceConfigs: op(
				'compute.instanceGroupManagers.patchPerInstanceConfigs',
			),
			recreateInstances: op('compute.instanceGroupManagers.recreateInstances'),
			resize: op('compute.instanceGroupManagers.resize'),
			resumeInstances: op('compute.instanceGroupManagers.resumeInstances'),
			setInstanceTemplate: op(
				'compute.instanceGroupManagers.setInstanceTemplate',
			),
			setTargetPools: op('compute.instanceGroupManagers.setTargetPools'),
			startInstances: op('compute.instanceGroupManagers.startInstances'),
			stopInstances: op('compute.instanceGroupManagers.stopInstances'),
			suspendInstances: op('compute.instanceGroupManagers.suspendInstances'),
			updatePerInstanceConfigs: op(
				'compute.instanceGroupManagers.updatePerInstanceConfigs',
			),
		},
		instanceGroups: {
			addInstances: op('compute.instanceGroups.addInstances'),
			aggregatedList: op('compute.instanceGroups.aggregatedList'),
			delete: op('compute.instanceGroups.delete'),
			get: op('compute.instanceGroups.get'),
			insert: op('compute.instanceGroups.insert'),
			list: op('compute.instanceGroups.list'),
			listInstances: op('compute.instanceGroups.listInstances'),
			removeInstances: op('compute.instanceGroups.removeInstances'),
			setNamedPorts: op('compute.instanceGroups.setNamedPorts'),
			testIamPermissions: op('compute.instanceGroups.testIamPermissions'),
		},
		instanceTemplates: {
			aggregatedList: op('compute.instanceTemplates.aggregatedList'),
			delete: op('compute.instanceTemplates.delete'),
			get: op('compute.instanceTemplates.get'),
			getIamPolicy: op('compute.instanceTemplates.getIamPolicy'),
			insert: op('compute.instanceTemplates.insert'),
			list: op('compute.instanceTemplates.list'),
			setIamPolicy: op('compute.instanceTemplates.setIamPolicy'),
			testIamPermissions: op('compute.instanceTemplates.testIamPermissions'),
		},
		instances: {
			addAccessConfig: op('compute.instances.addAccessConfig'),
			addNetworkInterface: op('compute.instances.addNetworkInterface'),
			addResourcePolicies: op('compute.instances.addResourcePolicies'),
			aggregatedList: op('compute.instances.aggregatedList'),
			attachDisk: op('compute.instances.attachDisk'),
			bulkInsert: op('compute.instances.bulkInsert'),
			delete: op('compute.instances.delete'),
			deleteAccessConfig: op('compute.instances.deleteAccessConfig'),
			deleteNetworkInterface: op('compute.instances.deleteNetworkInterface'),
			detachDisk: op('compute.instances.detachDisk'),
			get: op('compute.instances.get'),
			getEffectiveFirewalls: op('compute.instances.getEffectiveFirewalls'),
			getGuestAttributes: op('compute.instances.getGuestAttributes'),
			getIamPolicy: op('compute.instances.getIamPolicy'),
			getScreenshot: op('compute.instances.getScreenshot'),
			getSerialPortOutput: op('compute.instances.getSerialPortOutput'),
			getShieldedInstanceIdentity: op(
				'compute.instances.getShieldedInstanceIdentity',
			),
			insert: op('compute.instances.insert'),
			list: op('compute.instances.list'),
			listReferrers: op('compute.instances.listReferrers'),
			performMaintenance: op('compute.instances.performMaintenance'),
			removeResourcePolicies: op('compute.instances.removeResourcePolicies'),
			reportHostAsFaulty: op('compute.instances.reportHostAsFaulty'),
			reset: op('compute.instances.reset'),
			resume: op('compute.instances.resume'),
			sendDiagnosticInterrupt: op('compute.instances.sendDiagnosticInterrupt'),
			setDeletionProtection: op('compute.instances.setDeletionProtection'),
			setDiskAutoDelete: op('compute.instances.setDiskAutoDelete'),
			setIamPolicy: op('compute.instances.setIamPolicy'),
			setLabels: op('compute.instances.setLabels'),
			setMachineResources: op('compute.instances.setMachineResources'),
			setMachineType: op('compute.instances.setMachineType'),
			setMetadata: op('compute.instances.setMetadata'),
			setMinCpuPlatform: op('compute.instances.setMinCpuPlatform'),
			setName: op('compute.instances.setName'),
			setScheduling: op('compute.instances.setScheduling'),
			setSecurityPolicy: op('compute.instances.setSecurityPolicy'),
			setServiceAccount: op('compute.instances.setServiceAccount'),
			setShieldedInstanceIntegrityPolicy: op(
				'compute.instances.setShieldedInstanceIntegrityPolicy',
			),
			setTags: op('compute.instances.setTags'),
			simulateMaintenanceEvent: op(
				'compute.instances.simulateMaintenanceEvent',
			),
			start: op('compute.instances.start'),
			startWithEncryptionKey: op('compute.instances.startWithEncryptionKey'),
			stop: op('compute.instances.stop'),
			suspend: op('compute.instances.suspend'),
			testIamPermissions: op('compute.instances.testIamPermissions'),
			update: op('compute.instances.update'),
			updateAccessConfig: op('compute.instances.updateAccessConfig'),
			updateDisplayDevice: op('compute.instances.updateDisplayDevice'),
			updateNetworkInterface: op('compute.instances.updateNetworkInterface'),
			updateShieldedInstanceConfig: op(
				'compute.instances.updateShieldedInstanceConfig',
			),
		},
		machineImages: {
			delete: op('compute.machineImages.delete'),
			get: op('compute.machineImages.get'),
			getIamPolicy: op('compute.machineImages.getIamPolicy'),
			insert: op('compute.machineImages.insert'),
			list: op('compute.machineImages.list'),
			setIamPolicy: op('compute.machineImages.setIamPolicy'),
			setLabels: op('compute.machineImages.setLabels'),
			testIamPermissions: op('compute.machineImages.testIamPermissions'),
		},
		machineTypes: {
			aggregatedList: op('compute.machineTypes.aggregatedList'),
			get: op('compute.machineTypes.get'),
			list: op('compute.machineTypes.list'),
		},
		networks: {
			addPeering: op('compute.networks.addPeering'),
			cancelRequestRemovePeering: op(
				'compute.networks.cancelRequestRemovePeering',
			),
			delete: op('compute.networks.delete'),
			get: op('compute.networks.get'),
			getEffectiveFirewalls: op('compute.networks.getEffectiveFirewalls'),
			insert: op('compute.networks.insert'),
			list: op('compute.networks.list'),
			listPeeringRoutes: op('compute.networks.listPeeringRoutes'),
			patch: op('compute.networks.patch'),
			removePeering: op('compute.networks.removePeering'),
			requestRemovePeering: op('compute.networks.requestRemovePeering'),
			switchToCustomMode: op('compute.networks.switchToCustomMode'),
			updatePeering: op('compute.networks.updatePeering'),
		},
		projects: {
			disableXpnHost: op('compute.projects.disableXpnHost'),
			disableXpnResource: op('compute.projects.disableXpnResource'),
			enableXpnHost: op('compute.projects.enableXpnHost'),
			enableXpnResource: op('compute.projects.enableXpnResource'),
			get: op('compute.projects.get'),
			getXpnHost: op('compute.projects.getXpnHost'),
			getXpnResources: op('compute.projects.getXpnResources'),
			listXpnHosts: op('compute.projects.listXpnHosts'),
			moveDisk: op('compute.projects.moveDisk'),
			moveInstance: op('compute.projects.moveInstance'),
			setCloudArmorTier: op('compute.projects.setCloudArmorTier'),
			setCommonInstanceMetadata: op(
				'compute.projects.setCommonInstanceMetadata',
			),
			setDefaultNetworkTier: op('compute.projects.setDefaultNetworkTier'),
			setUsageExportBucket: op('compute.projects.setUsageExportBucket'),
		},
		regionOperations: {
			delete: op('compute.regionOperations.delete'),
			get: op('compute.regionOperations.get'),
			list: op('compute.regionOperations.list'),
			wait: op('compute.regionOperations.wait'),
		},
		regions: {
			get: op('compute.regions.get'),
			list: op('compute.regions.list'),
		},
		resourcePolicies: {
			aggregatedList: op('compute.resourcePolicies.aggregatedList'),
			delete: op('compute.resourcePolicies.delete'),
			get: op('compute.resourcePolicies.get'),
			getIamPolicy: op('compute.resourcePolicies.getIamPolicy'),
			insert: op('compute.resourcePolicies.insert'),
			list: op('compute.resourcePolicies.list'),
			patch: op('compute.resourcePolicies.patch'),
			setIamPolicy: op('compute.resourcePolicies.setIamPolicy'),
			testIamPermissions: op('compute.resourcePolicies.testIamPermissions'),
		},
		routes: {
			delete: op('compute.routes.delete'),
			get: op('compute.routes.get'),
			insert: op('compute.routes.insert'),
			list: op('compute.routes.list'),
			testIamPermissions: op('compute.routes.testIamPermissions'),
		},
		snapshots: {
			delete: op('compute.snapshots.delete'),
			get: op('compute.snapshots.get'),
			getIamPolicy: op('compute.snapshots.getIamPolicy'),
			insert: op('compute.snapshots.insert'),
			list: op('compute.snapshots.list'),
			setIamPolicy: op('compute.snapshots.setIamPolicy'),
			setLabels: op('compute.snapshots.setLabels'),
			testIamPermissions: op('compute.snapshots.testIamPermissions'),
			updateKmsKey: op('compute.snapshots.updateKmsKey'),
		},
		subnetworks: {
			aggregatedList: op('compute.subnetworks.aggregatedList'),
			delete: op('compute.subnetworks.delete'),
			expandIpCidrRange: op('compute.subnetworks.expandIpCidrRange'),
			get: op('compute.subnetworks.get'),
			getIamPolicy: op('compute.subnetworks.getIamPolicy'),
			insert: op('compute.subnetworks.insert'),
			list: op('compute.subnetworks.list'),
			listUsable: op('compute.subnetworks.listUsable'),
			patch: op('compute.subnetworks.patch'),
			setIamPolicy: op('compute.subnetworks.setIamPolicy'),
			setPrivateIpGoogleAccess: op(
				'compute.subnetworks.setPrivateIpGoogleAccess',
			),
			testIamPermissions: op('compute.subnetworks.testIamPermissions'),
		},
		zoneOperations: {
			delete: op('compute.zoneOperations.delete'),
			get: op('compute.zoneOperations.get'),
			list: op('compute.zoneOperations.list'),
			wait: op('compute.zoneOperations.wait'),
		},
		zones: {
			get: op('compute.zones.get'),
			list: op('compute.zones.list'),
		},
	},
	functions: {
		locations: {
			functions: {
				abortFunctionUpgrade: op(
					'functions.locations.functions.abortFunctionUpgrade',
				),
				commitFunctionUpgrade: op(
					'functions.locations.functions.commitFunctionUpgrade',
				),
				commitFunctionUpgradeAsGen2: op(
					'functions.locations.functions.commitFunctionUpgradeAsGen2',
				),
				create: op('functions.locations.functions.create'),
				delete: op('functions.locations.functions.delete'),
				detachFunction: op('functions.locations.functions.detachFunction'),
				generateDownloadUrl: op(
					'functions.locations.functions.generateDownloadUrl',
				),
				generateUploadUrl: op(
					'functions.locations.functions.generateUploadUrl',
				),
				get: op('functions.locations.functions.get'),
				getIamPolicy: op('functions.locations.functions.getIamPolicy'),
				list: op('functions.locations.functions.list'),
				patch: op('functions.locations.functions.patch'),
				redirectFunctionUpgradeTraffic: op(
					'functions.locations.functions.redirectFunctionUpgradeTraffic',
				),
				rollbackFunctionUpgradeTraffic: op(
					'functions.locations.functions.rollbackFunctionUpgradeTraffic',
				),
				setIamPolicy: op('functions.locations.functions.setIamPolicy'),
				setupFunctionUpgradeConfig: op(
					'functions.locations.functions.setupFunctionUpgradeConfig',
				),
				testIamPermissions: op(
					'functions.locations.functions.testIamPermissions',
				),
			},
			list: op('functions.locations.list'),
			operations: {
				get: op('functions.locations.operations.get'),
				list: op('functions.locations.operations.list'),
			},
			runtimes: {
				list: op('functions.locations.runtimes.list'),
			},
		},
	},
	iam: {
		iamPolicies: {
			lintPolicy: op('iam.iamPolicies.lintPolicy'),
			queryAuditableServices: op('iam.iamPolicies.queryAuditableServices'),
		},
		locations: {
			workloadIdentityPools: {
				addAttestationRule: op(
					'iam.locations.workloadIdentityPools.addAttestationRule',
				),
				create: op('iam.locations.workloadIdentityPools.create'),
				delete: op('iam.locations.workloadIdentityPools.delete'),
				get: op('iam.locations.workloadIdentityPools.get'),
				getIamPolicy: op('iam.locations.workloadIdentityPools.getIamPolicy'),
				list: op('iam.locations.workloadIdentityPools.list'),
				listAttestationRules: op(
					'iam.locations.workloadIdentityPools.listAttestationRules',
				),
				namespaces: {
					create: op('iam.locations.workloadIdentityPools.namespaces.create'),
					delete: op('iam.locations.workloadIdentityPools.namespaces.delete'),
					get: op('iam.locations.workloadIdentityPools.namespaces.get'),
					list: op('iam.locations.workloadIdentityPools.namespaces.list'),
					managedIdentities: {
						addAttestationRule: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.addAttestationRule',
						),
						create: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.create',
						),
						delete: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.delete',
						),
						get: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.get',
						),
						list: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.list',
						),
						listAttestationRules: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.listAttestationRules',
						),
						operations: {
							get: op(
								'iam.locations.workloadIdentityPools.namespaces.managedIdentities.operations.get',
							),
						},
						patch: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.patch',
						),
						removeAttestationRule: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.removeAttestationRule',
						),
						setAttestationRules: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.setAttestationRules',
						),
						undelete: op(
							'iam.locations.workloadIdentityPools.namespaces.managedIdentities.undelete',
						),
						workloadSources: {
							operations: {
								get: op(
									'iam.locations.workloadIdentityPools.namespaces.managedIdentities.workloadSources.operations.get',
								),
							},
						},
					},
					operations: {
						get: op(
							'iam.locations.workloadIdentityPools.namespaces.operations.get',
						),
					},
					patch: op('iam.locations.workloadIdentityPools.namespaces.patch'),
					undelete: op(
						'iam.locations.workloadIdentityPools.namespaces.undelete',
					),
				},
				operations: {
					get: op('iam.locations.workloadIdentityPools.operations.get'),
				},
				patch: op('iam.locations.workloadIdentityPools.patch'),
				providers: {
					create: op('iam.locations.workloadIdentityPools.providers.create'),
					delete: op('iam.locations.workloadIdentityPools.providers.delete'),
					get: op('iam.locations.workloadIdentityPools.providers.get'),
					keys: {
						create: op(
							'iam.locations.workloadIdentityPools.providers.keys.create',
						),
						delete: op(
							'iam.locations.workloadIdentityPools.providers.keys.delete',
						),
						get: op('iam.locations.workloadIdentityPools.providers.keys.get'),
						list: op('iam.locations.workloadIdentityPools.providers.keys.list'),
						operations: {
							get: op(
								'iam.locations.workloadIdentityPools.providers.keys.operations.get',
							),
						},
						undelete: op(
							'iam.locations.workloadIdentityPools.providers.keys.undelete',
						),
					},
					list: op('iam.locations.workloadIdentityPools.providers.list'),
					operations: {
						get: op(
							'iam.locations.workloadIdentityPools.providers.operations.get',
						),
					},
					patch: op('iam.locations.workloadIdentityPools.providers.patch'),
					undelete: op(
						'iam.locations.workloadIdentityPools.providers.undelete',
					),
				},
				removeAttestationRule: op(
					'iam.locations.workloadIdentityPools.removeAttestationRule',
				),
				setAttestationRules: op(
					'iam.locations.workloadIdentityPools.setAttestationRules',
				),
				setIamPolicy: op('iam.locations.workloadIdentityPools.setIamPolicy'),
				testIamPermissions: op(
					'iam.locations.workloadIdentityPools.testIamPermissions',
				),
				undelete: op('iam.locations.workloadIdentityPools.undelete'),
			},
		},
		organizations: {
			roles: {
				create: op('iam.organizations.roles.create'),
				delete: op('iam.organizations.roles.delete'),
				get: op('iam.organizations.roles.get'),
				list: op('iam.organizations.roles.list'),
				patch: op('iam.organizations.roles.patch'),
				undelete: op('iam.organizations.roles.undelete'),
			},
		},
		permissions: {
			queryTestablePermissions: op('iam.permissions.queryTestablePermissions'),
		},
		projects: {
			roles: {
				create: op('iam.projects.roles.create'),
				delete: op('iam.projects.roles.delete'),
				get: op('iam.projects.roles.get'),
				list: op('iam.projects.roles.list'),
				patch: op('iam.projects.roles.patch'),
				undelete: op('iam.projects.roles.undelete'),
			},
		},
		roles: {
			get: op('iam.roles.get'),
			list: op('iam.roles.list'),
			queryGrantableRoles: op('iam.roles.queryGrantableRoles'),
		},
		serviceAccounts: {
			create: op('iam.serviceAccounts.create'),
			delete: op('iam.serviceAccounts.delete'),
			disable: op('iam.serviceAccounts.disable'),
			enable: op('iam.serviceAccounts.enable'),
			get: op('iam.serviceAccounts.get'),
			getIamPolicy: op('iam.serviceAccounts.getIamPolicy'),
			keys: {
				create: op('iam.serviceAccounts.keys.create'),
				delete: op('iam.serviceAccounts.keys.delete'),
				disable: op('iam.serviceAccounts.keys.disable'),
				enable: op('iam.serviceAccounts.keys.enable'),
				get: op('iam.serviceAccounts.keys.get'),
				list: op('iam.serviceAccounts.keys.list'),
				upload: op('iam.serviceAccounts.keys.upload'),
			},
			list: op('iam.serviceAccounts.list'),
			patch: op('iam.serviceAccounts.patch'),
			setIamPolicy: op('iam.serviceAccounts.setIamPolicy'),
			signBlob: op('iam.serviceAccounts.signBlob'),
			signJwt: op('iam.serviceAccounts.signJwt'),
			testIamPermissions: op('iam.serviceAccounts.testIamPermissions'),
			undelete: op('iam.serviceAccounts.undelete'),
			update: op('iam.serviceAccounts.update'),
		},
	},
	iamCredentials: {
		locations: {
			workforcePools: {
				getAllowedLocations: op(
					'iamCredentials.locations.workforcePools.getAllowedLocations',
				),
			},
			workloadIdentityPools: {
				getAllowedLocations: op(
					'iamCredentials.locations.workloadIdentityPools.getAllowedLocations',
				),
			},
		},
		serviceAccounts: {
			generateAccessToken: op(
				'iamCredentials.serviceAccounts.generateAccessToken',
			),
			generateIdToken: op('iamCredentials.serviceAccounts.generateIdToken'),
			getAllowedLocations: op(
				'iamCredentials.serviceAccounts.getAllowedLocations',
			),
			signBlob: op('iamCredentials.serviceAccounts.signBlob'),
			signJwt: op('iamCredentials.serviceAccounts.signJwt'),
		},
	},
	logging: {
		entries: {
			copy: op('logging.entries.copy'),
			list: op('logging.entries.list'),
			write: op('logging.entries.write'),
		},
		exclusions: {
			create: op('logging.exclusions.create'),
			delete: op('logging.exclusions.delete'),
			get: op('logging.exclusions.get'),
			list: op('logging.exclusions.list'),
			patch: op('logging.exclusions.patch'),
		},
		getCmekSettings: op('logging.getCmekSettings'),
		getSettings: op('logging.getSettings'),
		locations: {
			buckets: {
				create: op('logging.locations.buckets.create'),
				createAsync: op('logging.locations.buckets.createAsync'),
				delete: op('logging.locations.buckets.delete'),
				get: op('logging.locations.buckets.get'),
				links: {
					create: op('logging.locations.buckets.links.create'),
					delete: op('logging.locations.buckets.links.delete'),
					get: op('logging.locations.buckets.links.get'),
					list: op('logging.locations.buckets.links.list'),
				},
				list: op('logging.locations.buckets.list'),
				patch: op('logging.locations.buckets.patch'),
				undelete: op('logging.locations.buckets.undelete'),
				updateAsync: op('logging.locations.buckets.updateAsync'),
				views: {
					create: op('logging.locations.buckets.views.create'),
					delete: op('logging.locations.buckets.views.delete'),
					get: op('logging.locations.buckets.views.get'),
					getIamPolicy: op('logging.locations.buckets.views.getIamPolicy'),
					list: op('logging.locations.buckets.views.list'),
					patch: op('logging.locations.buckets.views.patch'),
					setIamPolicy: op('logging.locations.buckets.views.setIamPolicy'),
					testIamPermissions: op(
						'logging.locations.buckets.views.testIamPermissions',
					),
				},
			},
			get: op('logging.locations.get'),
			list: op('logging.locations.list'),
			operations: {
				cancel: op('logging.locations.operations.cancel'),
				get: op('logging.locations.operations.get'),
				list: op('logging.locations.operations.list'),
			},
		},
		logs: {
			delete: op('logging.logs.delete'),
			list: op('logging.logs.list'),
		},
		metrics: {
			create: op('logging.metrics.create'),
			delete: op('logging.metrics.delete'),
			get: op('logging.metrics.get'),
			list: op('logging.metrics.list'),
			update: op('logging.metrics.update'),
		},
		monitoredResourceDescriptors: {
			list: op('logging.monitoredResourceDescriptors.list'),
		},
		sinks: {
			create: op('logging.sinks.create'),
			delete: op('logging.sinks.delete'),
			get: op('logging.sinks.get'),
			list: op('logging.sinks.list'),
			update: op('logging.sinks.update'),
		},
		updateCmekSettings: op('logging.updateCmekSettings'),
		updateSettings: op('logging.updateSettings'),
	},
	monitoring: {
		alertPolicies: {
			create: op('monitoring.alertPolicies.create'),
			delete: op('monitoring.alertPolicies.delete'),
			get: op('monitoring.alertPolicies.get'),
			list: op('monitoring.alertPolicies.list'),
			patch: op('monitoring.alertPolicies.patch'),
		},
		alerts: {
			get: op('monitoring.alerts.get'),
			list: op('monitoring.alerts.list'),
		},
		groups: {
			create: op('monitoring.groups.create'),
			delete: op('monitoring.groups.delete'),
			get: op('monitoring.groups.get'),
			list: op('monitoring.groups.list'),
			members: {
				list: op('monitoring.groups.members.list'),
			},
			update: op('monitoring.groups.update'),
		},
		metricDescriptors: {
			create: op('monitoring.metricDescriptors.create'),
			delete: op('monitoring.metricDescriptors.delete'),
			get: op('monitoring.metricDescriptors.get'),
			list: op('monitoring.metricDescriptors.list'),
		},
		monitoredResourceDescriptors: {
			get: op('monitoring.monitoredResourceDescriptors.get'),
			list: op('monitoring.monitoredResourceDescriptors.list'),
		},
		notificationChannelDescriptors: {
			get: op('monitoring.notificationChannelDescriptors.get'),
			list: op('monitoring.notificationChannelDescriptors.list'),
		},
		notificationChannels: {
			create: op('monitoring.notificationChannels.create'),
			delete: op('monitoring.notificationChannels.delete'),
			get: op('monitoring.notificationChannels.get'),
			getVerificationCode: op(
				'monitoring.notificationChannels.getVerificationCode',
			),
			list: op('monitoring.notificationChannels.list'),
			patch: op('monitoring.notificationChannels.patch'),
			sendVerificationCode: op(
				'monitoring.notificationChannels.sendVerificationCode',
			),
			verify: op('monitoring.notificationChannels.verify'),
		},
		services: {
			create: op('monitoring.services.create'),
			delete: op('monitoring.services.delete'),
			get: op('monitoring.services.get'),
			list: op('monitoring.services.list'),
			patch: op('monitoring.services.patch'),
			serviceLevelObjectives: {
				create: op('monitoring.services.serviceLevelObjectives.create'),
				delete: op('monitoring.services.serviceLevelObjectives.delete'),
				get: op('monitoring.services.serviceLevelObjectives.get'),
				list: op('monitoring.services.serviceLevelObjectives.list'),
				patch: op('monitoring.services.serviceLevelObjectives.patch'),
			},
		},
		snoozes: {
			create: op('monitoring.snoozes.create'),
			get: op('monitoring.snoozes.get'),
			list: op('monitoring.snoozes.list'),
			patch: op('monitoring.snoozes.patch'),
		},
		timeSeries: {
			create: op('monitoring.timeSeries.create'),
			createService: op('monitoring.timeSeries.createService'),
			list: op('monitoring.timeSeries.list'),
			query: op('monitoring.timeSeries.query'),
		},
		uptimeCheckConfigs: {
			create: op('monitoring.uptimeCheckConfigs.create'),
			delete: op('monitoring.uptimeCheckConfigs.delete'),
			get: op('monitoring.uptimeCheckConfigs.get'),
			list: op('monitoring.uptimeCheckConfigs.list'),
			patch: op('monitoring.uptimeCheckConfigs.patch'),
		},
		uptimeCheckIps: {
			list: op('monitoring.uptimeCheckIps.list'),
		},
	},
	pubsub: {
		schemas: {
			commit: op('pubsub.schemas.commit'),
			create: op('pubsub.schemas.create'),
			delete: op('pubsub.schemas.delete'),
			deleteRevision: op('pubsub.schemas.deleteRevision'),
			get: op('pubsub.schemas.get'),
			getIamPolicy: op('pubsub.schemas.getIamPolicy'),
			list: op('pubsub.schemas.list'),
			listRevisions: op('pubsub.schemas.listRevisions'),
			rollback: op('pubsub.schemas.rollback'),
			setIamPolicy: op('pubsub.schemas.setIamPolicy'),
			testIamPermissions: op('pubsub.schemas.testIamPermissions'),
			validate: op('pubsub.schemas.validate'),
			validateMessage: op('pubsub.schemas.validateMessage'),
		},
		snapshots: {
			create: op('pubsub.snapshots.create'),
			delete: op('pubsub.snapshots.delete'),
			get: op('pubsub.snapshots.get'),
			getIamPolicy: op('pubsub.snapshots.getIamPolicy'),
			list: op('pubsub.snapshots.list'),
			patch: op('pubsub.snapshots.patch'),
			setIamPolicy: op('pubsub.snapshots.setIamPolicy'),
			testIamPermissions: op('pubsub.snapshots.testIamPermissions'),
		},
		subscriptions: {
			acknowledge: op('pubsub.subscriptions.acknowledge'),
			create: op('pubsub.subscriptions.create'),
			delete: op('pubsub.subscriptions.delete'),
			detach: op('pubsub.subscriptions.detach'),
			get: op('pubsub.subscriptions.get'),
			getIamPolicy: op('pubsub.subscriptions.getIamPolicy'),
			list: op('pubsub.subscriptions.list'),
			modifyAckDeadline: op('pubsub.subscriptions.modifyAckDeadline'),
			modifyPushConfig: op('pubsub.subscriptions.modifyPushConfig'),
			patch: op('pubsub.subscriptions.patch'),
			pull: op('pubsub.subscriptions.pull'),
			seek: op('pubsub.subscriptions.seek'),
			setIamPolicy: op('pubsub.subscriptions.setIamPolicy'),
			testIamPermissions: op('pubsub.subscriptions.testIamPermissions'),
		},
		topics: {
			create: op('pubsub.topics.create'),
			delete: op('pubsub.topics.delete'),
			get: op('pubsub.topics.get'),
			getIamPolicy: op('pubsub.topics.getIamPolicy'),
			list: op('pubsub.topics.list'),
			patch: op('pubsub.topics.patch'),
			publish: op('pubsub.topics.publish'),
			setIamPolicy: op('pubsub.topics.setIamPolicy'),
			snapshots: {
				list: op('pubsub.topics.snapshots.list'),
			},
			subscriptions: {
				list: op('pubsub.topics.subscriptions.list'),
			},
			testIamPermissions: op('pubsub.topics.testIamPermissions'),
		},
	},
	resourceManager: {
		capabilityConfigs: {
			create: op('resourceManager.capabilityConfigs.create'),
			delete: op('resourceManager.capabilityConfigs.delete'),
			get: op('resourceManager.capabilityConfigs.get'),
			list: op('resourceManager.capabilityConfigs.list'),
			patch: op('resourceManager.capabilityConfigs.patch'),
		},
		effectiveTags: {
			list: op('resourceManager.effectiveTags.list'),
		},
		fetchResourceSemantics: op('resourceManager.fetchResourceSemantics'),
		folders: {
			boundaries: {
				create: op('resourceManager.folders.boundaries.create'),
				delete: op('resourceManager.folders.boundaries.delete'),
				get: op('resourceManager.folders.boundaries.get'),
				list: op('resourceManager.folders.boundaries.list'),
				patch: op('resourceManager.folders.boundaries.patch'),
			},
			capabilities: {
				get: op('resourceManager.folders.capabilities.get'),
				patch: op('resourceManager.folders.capabilities.patch'),
			},
			capabilityConfigs: {
				create: op('resourceManager.folders.capabilityConfigs.create'),
				delete: op('resourceManager.folders.capabilityConfigs.delete'),
				get: op('resourceManager.folders.capabilityConfigs.get'),
				list: op('resourceManager.folders.capabilityConfigs.list'),
				patch: op('resourceManager.folders.capabilityConfigs.patch'),
			},
			create: op('resourceManager.folders.create'),
			delete: op('resourceManager.folders.delete'),
			get: op('resourceManager.folders.get'),
			getBoundaryConfig: op('resourceManager.folders.getBoundaryConfig'),
			getIamPolicy: op('resourceManager.folders.getIamPolicy'),
			list: op('resourceManager.folders.list'),
			move: op('resourceManager.folders.move'),
			patch: op('resourceManager.folders.patch'),
			search: op('resourceManager.folders.search'),
			setIamPolicy: op('resourceManager.folders.setIamPolicy'),
			testIamPermissions: op('resourceManager.folders.testIamPermissions'),
			undelete: op('resourceManager.folders.undelete'),
			updateBoundaryConfig: op('resourceManager.folders.updateBoundaryConfig'),
		},
		liens: {
			create: op('resourceManager.liens.create'),
			delete: op('resourceManager.liens.delete'),
			get: op('resourceManager.liens.get'),
			list: op('resourceManager.liens.list'),
		},
		locations: {
			effectiveTagBindingCollections: {
				get: op('resourceManager.locations.effectiveTagBindingCollections.get'),
			},
			tagBindingCollections: {
				get: op('resourceManager.locations.tagBindingCollections.get'),
				patch: op('resourceManager.locations.tagBindingCollections.patch'),
			},
		},
		operations: {
			get: op('resourceManager.operations.get'),
		},
		organizations: {
			boundaries: {
				create: op('resourceManager.organizations.boundaries.create'),
				delete: op('resourceManager.organizations.boundaries.delete'),
				get: op('resourceManager.organizations.boundaries.get'),
				list: op('resourceManager.organizations.boundaries.list'),
				patch: op('resourceManager.organizations.boundaries.patch'),
			},
			capabilityConfigs: {
				create: op('resourceManager.organizations.capabilityConfigs.create'),
				delete: op('resourceManager.organizations.capabilityConfigs.delete'),
				get: op('resourceManager.organizations.capabilityConfigs.get'),
				list: op('resourceManager.organizations.capabilityConfigs.list'),
				patch: op('resourceManager.organizations.capabilityConfigs.patch'),
			},
			get: op('resourceManager.organizations.get'),
			getBoundaryConfig: op('resourceManager.organizations.getBoundaryConfig'),
			getIamPolicy: op('resourceManager.organizations.getIamPolicy'),
			search: op('resourceManager.organizations.search'),
			setIamPolicy: op('resourceManager.organizations.setIamPolicy'),
			testIamPermissions: op(
				'resourceManager.organizations.testIamPermissions',
			),
			updateBoundaryConfig: op(
				'resourceManager.organizations.updateBoundaryConfig',
			),
		},
		projects: {
			create: op('resourceManager.projects.create'),
			delete: op('resourceManager.projects.delete'),
			get: op('resourceManager.projects.get'),
			getIamPolicy: op('resourceManager.projects.getIamPolicy'),
			list: op('resourceManager.projects.list'),
			move: op('resourceManager.projects.move'),
			patch: op('resourceManager.projects.patch'),
			search: op('resourceManager.projects.search'),
			setIamPolicy: op('resourceManager.projects.setIamPolicy'),
			testIamPermissions: op('resourceManager.projects.testIamPermissions'),
			undelete: op('resourceManager.projects.undelete'),
		},
		tagBindings: {
			create: op('resourceManager.tagBindings.create'),
			delete: op('resourceManager.tagBindings.delete'),
			list: op('resourceManager.tagBindings.list'),
		},
		tagKeys: {
			create: op('resourceManager.tagKeys.create'),
			delete: op('resourceManager.tagKeys.delete'),
			get: op('resourceManager.tagKeys.get'),
			getIamPolicy: op('resourceManager.tagKeys.getIamPolicy'),
			getNamespaced: op('resourceManager.tagKeys.getNamespaced'),
			list: op('resourceManager.tagKeys.list'),
			patch: op('resourceManager.tagKeys.patch'),
			setIamPolicy: op('resourceManager.tagKeys.setIamPolicy'),
			testIamPermissions: op('resourceManager.tagKeys.testIamPermissions'),
		},
		tagValues: {
			create: op('resourceManager.tagValues.create'),
			delete: op('resourceManager.tagValues.delete'),
			get: op('resourceManager.tagValues.get'),
			getIamPolicy: op('resourceManager.tagValues.getIamPolicy'),
			getNamespaced: op('resourceManager.tagValues.getNamespaced'),
			list: op('resourceManager.tagValues.list'),
			patch: op('resourceManager.tagValues.patch'),
			setIamPolicy: op('resourceManager.tagValues.setIamPolicy'),
			tagHolds: {
				create: op('resourceManager.tagValues.tagHolds.create'),
				delete: op('resourceManager.tagValues.tagHolds.delete'),
				list: op('resourceManager.tagValues.tagHolds.list'),
			},
			testIamPermissions: op('resourceManager.tagValues.testIamPermissions'),
		},
	},
	run: {
		locations: {
			builds: {
				submit: op('run.locations.builds.submit'),
			},
			exportImage: op('run.locations.exportImage'),
			exportImageMetadata: op('run.locations.exportImageMetadata'),
			exportMetadata: op('run.locations.exportMetadata'),
			exportProjectMetadata: op('run.locations.exportProjectMetadata'),
			instances: {
				create: op('run.locations.instances.create'),
				delete: op('run.locations.instances.delete'),
				get: op('run.locations.instances.get'),
				getIamPolicy: op('run.locations.instances.getIamPolicy'),
				list: op('run.locations.instances.list'),
				patch: op('run.locations.instances.patch'),
				setIamPolicy: op('run.locations.instances.setIamPolicy'),
				start: op('run.locations.instances.start'),
				stop: op('run.locations.instances.stop'),
				testIamPermissions: op('run.locations.instances.testIamPermissions'),
			},
			jobs: {
				create: op('run.locations.jobs.create'),
				delete: op('run.locations.jobs.delete'),
				executions: {
					cancel: op('run.locations.jobs.executions.cancel'),
					delete: op('run.locations.jobs.executions.delete'),
					exportStatus: op('run.locations.jobs.executions.exportStatus'),
					get: op('run.locations.jobs.executions.get'),
					list: op('run.locations.jobs.executions.list'),
					tasks: {
						get: op('run.locations.jobs.executions.tasks.get'),
						list: op('run.locations.jobs.executions.tasks.list'),
					},
				},
				get: op('run.locations.jobs.get'),
				getIamPolicy: op('run.locations.jobs.getIamPolicy'),
				list: op('run.locations.jobs.list'),
				patch: op('run.locations.jobs.patch'),
				run: op('run.locations.jobs.run'),
				setIamPolicy: op('run.locations.jobs.setIamPolicy'),
				testIamPermissions: op('run.locations.jobs.testIamPermissions'),
			},
			operations: {
				delete: op('run.locations.operations.delete'),
				get: op('run.locations.operations.get'),
				list: op('run.locations.operations.list'),
				wait: op('run.locations.operations.wait'),
			},
			services: {
				create: op('run.locations.services.create'),
				delete: op('run.locations.services.delete'),
				get: op('run.locations.services.get'),
				getIamPolicy: op('run.locations.services.getIamPolicy'),
				list: op('run.locations.services.list'),
				patch: op('run.locations.services.patch'),
				revisions: {
					delete: op('run.locations.services.revisions.delete'),
					exportStatus: op('run.locations.services.revisions.exportStatus'),
					get: op('run.locations.services.revisions.get'),
					list: op('run.locations.services.revisions.list'),
				},
				setIamPolicy: op('run.locations.services.setIamPolicy'),
				testIamPermissions: op('run.locations.services.testIamPermissions'),
			},
			sourceUploads: {
				upload: op('run.locations.sourceUploads.upload'),
			},
			workerPools: {
				create: op('run.locations.workerPools.create'),
				delete: op('run.locations.workerPools.delete'),
				get: op('run.locations.workerPools.get'),
				getIamPolicy: op('run.locations.workerPools.getIamPolicy'),
				list: op('run.locations.workerPools.list'),
				patch: op('run.locations.workerPools.patch'),
				revisions: {
					delete: op('run.locations.workerPools.revisions.delete'),
					get: op('run.locations.workerPools.revisions.get'),
					list: op('run.locations.workerPools.revisions.list'),
				},
				setIamPolicy: op('run.locations.workerPools.setIamPolicy'),
				testIamPermissions: op('run.locations.workerPools.testIamPermissions'),
			},
		},
	},
	scheduler: {
		locations: {
			get: op('scheduler.locations.get'),
			getCmekConfig: op('scheduler.locations.getCmekConfig'),
			jobs: {
				create: op('scheduler.locations.jobs.create'),
				delete: op('scheduler.locations.jobs.delete'),
				get: op('scheduler.locations.jobs.get'),
				list: op('scheduler.locations.jobs.list'),
				patch: op('scheduler.locations.jobs.patch'),
				pause: op('scheduler.locations.jobs.pause'),
				resume: op('scheduler.locations.jobs.resume'),
				run: op('scheduler.locations.jobs.run'),
			},
			list: op('scheduler.locations.list'),
			operations: {
				cancel: op('scheduler.locations.operations.cancel'),
				delete: op('scheduler.locations.operations.delete'),
				get: op('scheduler.locations.operations.get'),
				list: op('scheduler.locations.operations.list'),
			},
			updateCmekConfig: op('scheduler.locations.updateCmekConfig'),
		},
	},
	secretManager: {
		locations: {
			get: op('secretManager.locations.get'),
			list: op('secretManager.locations.list'),
			secrets: {
				addVersion: op('secretManager.locations.secrets.addVersion'),
				create: op('secretManager.locations.secrets.create'),
				delete: op('secretManager.locations.secrets.delete'),
				enableManagedRotation: op(
					'secretManager.locations.secrets.enableManagedRotation',
				),
				get: op('secretManager.locations.secrets.get'),
				getIamPolicy: op('secretManager.locations.secrets.getIamPolicy'),
				list: op('secretManager.locations.secrets.list'),
				patch: op('secretManager.locations.secrets.patch'),
				rotateSecret: op('secretManager.locations.secrets.rotateSecret'),
				setIamPolicy: op('secretManager.locations.secrets.setIamPolicy'),
				testIamPermissions: op(
					'secretManager.locations.secrets.testIamPermissions',
				),
				versions: {
					access: op('secretManager.locations.secrets.versions.access'),
					destroy: op('secretManager.locations.secrets.versions.destroy'),
					disable: op('secretManager.locations.secrets.versions.disable'),
					enable: op('secretManager.locations.secrets.versions.enable'),
					get: op('secretManager.locations.secrets.versions.get'),
					list: op('secretManager.locations.secrets.versions.list'),
				},
			},
		},
		secrets: {
			addVersion: op('secretManager.secrets.addVersion'),
			create: op('secretManager.secrets.create'),
			delete: op('secretManager.secrets.delete'),
			enableManagedRotation: op('secretManager.secrets.enableManagedRotation'),
			get: op('secretManager.secrets.get'),
			getIamPolicy: op('secretManager.secrets.getIamPolicy'),
			list: op('secretManager.secrets.list'),
			patch: op('secretManager.secrets.patch'),
			rotateSecret: op('secretManager.secrets.rotateSecret'),
			setIamPolicy: op('secretManager.secrets.setIamPolicy'),
			testIamPermissions: op('secretManager.secrets.testIamPermissions'),
			versions: {
				access: op('secretManager.secrets.versions.access'),
				destroy: op('secretManager.secrets.versions.destroy'),
				disable: op('secretManager.secrets.versions.disable'),
				enable: op('secretManager.secrets.versions.enable'),
				get: op('secretManager.secrets.versions.get'),
				list: op('secretManager.secrets.versions.list'),
			},
		},
	},
	serviceUsage: {
		operations: {
			cancel: op('serviceUsage.operations.cancel'),
			delete: op('serviceUsage.operations.delete'),
			get: op('serviceUsage.operations.get'),
			list: op('serviceUsage.operations.list'),
		},
		services: {
			batchEnable: op('serviceUsage.services.batchEnable'),
			batchGet: op('serviceUsage.services.batchGet'),
			disable: op('serviceUsage.services.disable'),
			enable: op('serviceUsage.services.enable'),
			get: op('serviceUsage.services.get'),
			list: op('serviceUsage.services.list'),
		},
	},
	sql: {
		backupRuns: {
			delete: op('sql.backupRuns.delete'),
			get: op('sql.backupRuns.get'),
			insert: op('sql.backupRuns.insert'),
			list: op('sql.backupRuns.list'),
		},
		backups: {
			createBackup: op('sql.backups.createBackup'),
			deleteBackup: op('sql.backups.deleteBackup'),
			getBackup: op('sql.backups.getBackup'),
			listBackups: op('sql.backups.listBackups'),
			updateBackup: op('sql.backups.updateBackup'),
		},
		blueGreenDeployments: {
			create: op('sql.blueGreenDeployments.create'),
			delete: op('sql.blueGreenDeployments.delete'),
			get: op('sql.blueGreenDeployments.get'),
			list: op('sql.blueGreenDeployments.list'),
			switchover: op('sql.blueGreenDeployments.switchover'),
		},
		connect: {
			generateEphemeral: op('sql.connect.generateEphemeral'),
			get: op('sql.connect.get'),
			resolve: op('sql.connect.resolve'),
		},
		databases: {
			delete: op('sql.databases.delete'),
			get: op('sql.databases.get'),
			insert: op('sql.databases.insert'),
			list: op('sql.databases.list'),
			patch: op('sql.databases.patch'),
			update: op('sql.databases.update'),
		},
		flags: {
			list: op('sql.flags.list'),
		},
		instances: {
			acquireSsrsLease: op('sql.instances.acquireSsrsLease'),
			addEntraIdCertificate: op('sql.instances.addEntraIdCertificate'),
			addServerCa: op('sql.instances.addServerCa'),
			addServerCertificate: op('sql.instances.addServerCertificate'),
			clone: op('sql.instances.clone'),
			delete: op('sql.instances.delete'),
			demote: op('sql.instances.demote'),
			demoteMaster: op('sql.instances.demoteMaster'),
			executeSql: op('sql.instances.executeSql'),
			export: op('sql.instances.export'),
			failover: op('sql.instances.failover'),
			get: op('sql.instances.get'),
			getDiskShrinkConfig: op('sql.instances.getDiskShrinkConfig'),
			getLatestRecoveryTime: op('sql.instances.getLatestRecoveryTime'),
			import: op('sql.instances.import'),
			insert: op('sql.instances.insert'),
			list: op('sql.instances.list'),
			listEntraIdCertificates: op('sql.instances.listEntraIdCertificates'),
			listServerCas: op('sql.instances.listServerCas'),
			listServerCertificates: op('sql.instances.listServerCertificates'),
			patch: op('sql.instances.patch'),
			performDiskShrink: op('sql.instances.performDiskShrink'),
			pointInTimeRestore: op('sql.instances.pointInTimeRestore'),
			preCheckMajorVersionUpgrade: op(
				'sql.instances.preCheckMajorVersionUpgrade',
			),
			promoteReplica: op('sql.instances.promoteReplica'),
			reencrypt: op('sql.instances.reencrypt'),
			releaseSsrsLease: op('sql.instances.releaseSsrsLease'),
			rescheduleMaintenance: op('sql.instances.rescheduleMaintenance'),
			resetReplicaSize: op('sql.instances.resetReplicaSize'),
			resetSslConfig: op('sql.instances.resetSslConfig'),
			restart: op('sql.instances.restart'),
			restoreBackup: op('sql.instances.restoreBackup'),
			rotateEntraIdCertificate: op('sql.instances.rotateEntraIdCertificate'),
			rotateServerCa: op('sql.instances.rotateServerCa'),
			rotateServerCertificate: op('sql.instances.rotateServerCertificate'),
			startExternalSync: op('sql.instances.startExternalSync'),
			startReplica: op('sql.instances.startReplica'),
			stopReplica: op('sql.instances.stopReplica'),
			switchover: op('sql.instances.switchover'),
			truncateLog: op('sql.instances.truncateLog'),
			update: op('sql.instances.update'),
			verifyExternalSyncSettings: op(
				'sql.instances.verifyExternalSyncSettings',
			),
		},
		operations: {
			cancel: op('sql.operations.cancel'),
			get: op('sql.operations.get'),
			list: op('sql.operations.list'),
		},
		sslCerts: {
			createEphemeral: op('sql.sslCerts.createEphemeral'),
			delete: op('sql.sslCerts.delete'),
			get: op('sql.sslCerts.get'),
			insert: op('sql.sslCerts.insert'),
			list: op('sql.sslCerts.list'),
		},
		tiers: {
			list: op('sql.tiers.list'),
		},
		users: {
			delete: op('sql.users.delete'),
			get: op('sql.users.get'),
			insert: op('sql.users.insert'),
			list: op('sql.users.list'),
			update: op('sql.users.update'),
		},
		workloadCaptures: {
			list: op('sql.workloadCaptures.list'),
			start: op('sql.workloadCaptures.start'),
			startReplay: op('sql.workloadCaptures.startReplay'),
			stop: op('sql.workloadCaptures.stop'),
			stopReplay: op('sql.workloadCaptures.stopReplay'),
		},
	},
	storage: {
		anywhereCaches: {
			disable: op('storage.anywhereCaches.disable'),
			get: op('storage.anywhereCaches.get'),
			insert: op('storage.anywhereCaches.insert'),
			list: op('storage.anywhereCaches.list'),
			resume: op('storage.anywhereCaches.resume'),
			update: op('storage.anywhereCaches.update'),
		},
		bucketAccessControls: {
			delete: op('storage.bucketAccessControls.delete'),
			get: op('storage.bucketAccessControls.get'),
			insert: op('storage.bucketAccessControls.insert'),
			list: op('storage.bucketAccessControls.list'),
			patch: op('storage.bucketAccessControls.patch'),
			update: op('storage.bucketAccessControls.update'),
		},
		buckets: {
			delete: op('storage.buckets.delete'),
			get: op('storage.buckets.get'),
			getIamPolicy: op('storage.buckets.getIamPolicy'),
			getStorageLayout: op('storage.buckets.getStorageLayout'),
			insert: op('storage.buckets.insert'),
			list: op('storage.buckets.list'),
			lockRetentionPolicy: op('storage.buckets.lockRetentionPolicy'),
			operations: {
				advanceRelocateBucket: op(
					'storage.buckets.operations.advanceRelocateBucket',
				),
				cancel: op('storage.buckets.operations.cancel'),
				get: op('storage.buckets.operations.get'),
				list: op('storage.buckets.operations.list'),
			},
			patch: op('storage.buckets.patch'),
			relocate: op('storage.buckets.relocate'),
			restore: op('storage.buckets.restore'),
			setIamPolicy: op('storage.buckets.setIamPolicy'),
			testIamPermissions: op('storage.buckets.testIamPermissions'),
			update: op('storage.buckets.update'),
		},
		defaultObjectAccessControls: {
			delete: op('storage.defaultObjectAccessControls.delete'),
			get: op('storage.defaultObjectAccessControls.get'),
			insert: op('storage.defaultObjectAccessControls.insert'),
			list: op('storage.defaultObjectAccessControls.list'),
			patch: op('storage.defaultObjectAccessControls.patch'),
			update: op('storage.defaultObjectAccessControls.update'),
		},
		folders: {
			delete: op('storage.folders.delete'),
			deleteRecursive: op('storage.folders.deleteRecursive'),
			get: op('storage.folders.get'),
			insert: op('storage.folders.insert'),
			list: op('storage.folders.list'),
			rename: op('storage.folders.rename'),
		},
		hmacKeys: {
			create: op('storage.hmacKeys.create'),
			delete: op('storage.hmacKeys.delete'),
			get: op('storage.hmacKeys.get'),
			list: op('storage.hmacKeys.list'),
			update: op('storage.hmacKeys.update'),
		},
		managedFolders: {
			delete: op('storage.managedFolders.delete'),
			get: op('storage.managedFolders.get'),
			getIamPolicy: op('storage.managedFolders.getIamPolicy'),
			insert: op('storage.managedFolders.insert'),
			list: op('storage.managedFolders.list'),
			setIamPolicy: op('storage.managedFolders.setIamPolicy'),
			testIamPermissions: op('storage.managedFolders.testIamPermissions'),
			update: op('storage.managedFolders.update'),
		},
		notifications: {
			delete: op('storage.notifications.delete'),
			get: op('storage.notifications.get'),
			insert: op('storage.notifications.insert'),
			list: op('storage.notifications.list'),
		},
		objectAccessControls: {
			delete: op('storage.objectAccessControls.delete'),
			get: op('storage.objectAccessControls.get'),
			insert: op('storage.objectAccessControls.insert'),
			list: op('storage.objectAccessControls.list'),
			patch: op('storage.objectAccessControls.patch'),
			update: op('storage.objectAccessControls.update'),
		},
		objects: {
			bulkRestore: op('storage.objects.bulkRestore'),
			compose: op('storage.objects.compose'),
			copy: op('storage.objects.copy'),
			delete: op('storage.objects.delete'),
			download: op('storage.objects.download'),
			get: op('storage.objects.get'),
			getIamPolicy: op('storage.objects.getIamPolicy'),
			insert: op('storage.objects.insert'),
			list: op('storage.objects.list'),
			move: op('storage.objects.move'),
			patch: op('storage.objects.patch'),
			restore: op('storage.objects.restore'),
			rewrite: op('storage.objects.rewrite'),
			setIamPolicy: op('storage.objects.setIamPolicy'),
			testIamPermissions: op('storage.objects.testIamPermissions'),
			update: op('storage.objects.update'),
			viewFullContext: op('storage.objects.viewFullContext'),
		},
		rapidCaches: {
			disable: op('storage.rapidCaches.disable'),
			get: op('storage.rapidCaches.get'),
			insert: op('storage.rapidCaches.insert'),
			list: op('storage.rapidCaches.list'),
			update: op('storage.rapidCaches.update'),
		},
		serviceAccount: {
			get: op('storage.serviceAccount.get'),
		},
	},
	tasks: {
		locations: {
			get: op('tasks.locations.get'),
			getCmekConfig: op('tasks.locations.getCmekConfig'),
			list: op('tasks.locations.list'),
			operations: {
				get: op('tasks.locations.operations.get'),
			},
			queues: {
				create: op('tasks.locations.queues.create'),
				delete: op('tasks.locations.queues.delete'),
				get: op('tasks.locations.queues.get'),
				getIamPolicy: op('tasks.locations.queues.getIamPolicy'),
				list: op('tasks.locations.queues.list'),
				patch: op('tasks.locations.queues.patch'),
				pause: op('tasks.locations.queues.pause'),
				purge: op('tasks.locations.queues.purge'),
				resume: op('tasks.locations.queues.resume'),
				setIamPolicy: op('tasks.locations.queues.setIamPolicy'),
				tasks: {
					batchCreate: op('tasks.locations.queues.tasks.batchCreate'),
					batchDelete: op('tasks.locations.queues.tasks.batchDelete'),
					buffer: op('tasks.locations.queues.tasks.buffer'),
					create: op('tasks.locations.queues.tasks.create'),
					delete: op('tasks.locations.queues.tasks.delete'),
					get: op('tasks.locations.queues.tasks.get'),
					list: op('tasks.locations.queues.tasks.list'),
					run: op('tasks.locations.queues.tasks.run'),
				},
				testIamPermissions: op('tasks.locations.queues.testIamPermissions'),
			},
			updateCmekConfig: op('tasks.locations.updateCmekConfig'),
		},
	},
} as const;

export const googlecloudEndpointSchemas = {
	'artifactRegistry.locations.get': googlecloudSchemaEntry(
		'artifactRegistry.locations.get',
	),
	'artifactRegistry.locations.getProjectConfig': googlecloudSchemaEntry(
		'artifactRegistry.locations.getProjectConfig',
	),
	'artifactRegistry.locations.getVpcscConfig': googlecloudSchemaEntry(
		'artifactRegistry.locations.getVpcscConfig',
	),
	'artifactRegistry.locations.list': googlecloudSchemaEntry(
		'artifactRegistry.locations.list',
	),
	'artifactRegistry.locations.operations.cancel': googlecloudSchemaEntry(
		'artifactRegistry.locations.operations.cancel',
	),
	'artifactRegistry.locations.operations.get': googlecloudSchemaEntry(
		'artifactRegistry.locations.operations.get',
	),
	'artifactRegistry.locations.repositories.aptArtifacts.import':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.aptArtifacts.import',
		),
	'artifactRegistry.locations.repositories.aptArtifacts.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.aptArtifacts.upload',
		),
	'artifactRegistry.locations.repositories.attachments.create':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.attachments.create',
		),
	'artifactRegistry.locations.repositories.attachments.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.attachments.delete',
		),
	'artifactRegistry.locations.repositories.attachments.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.attachments.get',
		),
	'artifactRegistry.locations.repositories.attachments.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.attachments.list',
		),
	'artifactRegistry.locations.repositories.checkPrewarmedArtifact':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.checkPrewarmedArtifact',
		),
	'artifactRegistry.locations.repositories.create': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.create',
	),
	'artifactRegistry.locations.repositories.delete': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.delete',
	),
	'artifactRegistry.locations.repositories.dockerImages.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.dockerImages.get',
		),
	'artifactRegistry.locations.repositories.dockerImages.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.dockerImages.list',
		),
	'artifactRegistry.locations.repositories.exportArtifact':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.exportArtifact',
		),
	'artifactRegistry.locations.repositories.files.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.files.delete',
		),
	'artifactRegistry.locations.repositories.files.download':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.files.download',
		),
	'artifactRegistry.locations.repositories.files.get': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.files.get',
	),
	'artifactRegistry.locations.repositories.files.list': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.files.list',
	),
	'artifactRegistry.locations.repositories.files.patch': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.files.patch',
	),
	'artifactRegistry.locations.repositories.files.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.files.upload',
		),
	'artifactRegistry.locations.repositories.genericArtifacts.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.genericArtifacts.upload',
		),
	'artifactRegistry.locations.repositories.get': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.get',
	),
	'artifactRegistry.locations.repositories.getIamPolicy':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.getIamPolicy',
		),
	'artifactRegistry.locations.repositories.goModules.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.goModules.upload',
		),
	'artifactRegistry.locations.repositories.googetArtifacts.import':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.googetArtifacts.import',
		),
	'artifactRegistry.locations.repositories.googetArtifacts.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.googetArtifacts.upload',
		),
	'artifactRegistry.locations.repositories.kfpArtifacts.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.kfpArtifacts.upload',
		),
	'artifactRegistry.locations.repositories.list': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.list',
	),
	'artifactRegistry.locations.repositories.mavenArtifacts.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.mavenArtifacts.get',
		),
	'artifactRegistry.locations.repositories.mavenArtifacts.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.mavenArtifacts.list',
		),
	'artifactRegistry.locations.repositories.npmPackages.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.npmPackages.get',
		),
	'artifactRegistry.locations.repositories.npmPackages.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.npmPackages.list',
		),
	'artifactRegistry.locations.repositories.packages.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.delete',
		),
	'artifactRegistry.locations.repositories.packages.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.get',
		),
	'artifactRegistry.locations.repositories.packages.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.list',
		),
	'artifactRegistry.locations.repositories.packages.patch':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.patch',
		),
	'artifactRegistry.locations.repositories.packages.tags.create':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.tags.create',
		),
	'artifactRegistry.locations.repositories.packages.tags.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.tags.delete',
		),
	'artifactRegistry.locations.repositories.packages.tags.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.tags.get',
		),
	'artifactRegistry.locations.repositories.packages.tags.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.tags.list',
		),
	'artifactRegistry.locations.repositories.packages.tags.patch':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.tags.patch',
		),
	'artifactRegistry.locations.repositories.packages.versions.batchDelete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.versions.batchDelete',
		),
	'artifactRegistry.locations.repositories.packages.versions.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.versions.delete',
		),
	'artifactRegistry.locations.repositories.packages.versions.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.versions.get',
		),
	'artifactRegistry.locations.repositories.packages.versions.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.versions.list',
		),
	'artifactRegistry.locations.repositories.packages.versions.patch':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.packages.versions.patch',
		),
	'artifactRegistry.locations.repositories.patch': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.patch',
	),
	'artifactRegistry.locations.repositories.prewarmArtifact':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.prewarmArtifact',
		),
	'artifactRegistry.locations.repositories.prewarmedArtifacts.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.prewarmedArtifacts.list',
		),
	'artifactRegistry.locations.repositories.pythonPackages.get':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.pythonPackages.get',
		),
	'artifactRegistry.locations.repositories.pythonPackages.list':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.pythonPackages.list',
		),
	'artifactRegistry.locations.repositories.removePrewarmedArtifact':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.removePrewarmedArtifact',
		),
	'artifactRegistry.locations.repositories.rules.create':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.rules.create',
		),
	'artifactRegistry.locations.repositories.rules.delete':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.rules.delete',
		),
	'artifactRegistry.locations.repositories.rules.get': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.rules.get',
	),
	'artifactRegistry.locations.repositories.rules.list': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.rules.list',
	),
	'artifactRegistry.locations.repositories.rules.patch': googlecloudSchemaEntry(
		'artifactRegistry.locations.repositories.rules.patch',
	),
	'artifactRegistry.locations.repositories.setIamPolicy':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.setIamPolicy',
		),
	'artifactRegistry.locations.repositories.testIamPermissions':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.testIamPermissions',
		),
	'artifactRegistry.locations.repositories.yumArtifacts.import':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.yumArtifacts.import',
		),
	'artifactRegistry.locations.repositories.yumArtifacts.upload':
		googlecloudSchemaEntry(
			'artifactRegistry.locations.repositories.yumArtifacts.upload',
		),
	'artifactRegistry.locations.updateProjectConfig': googlecloudSchemaEntry(
		'artifactRegistry.locations.updateProjectConfig',
	),
	'artifactRegistry.locations.updateVpcscConfig': googlecloudSchemaEntry(
		'artifactRegistry.locations.updateVpcscConfig',
	),
	'artifactRegistry.projects.getProjectSettings': googlecloudSchemaEntry(
		'artifactRegistry.projects.getProjectSettings',
	),
	'artifactRegistry.projects.updateProjectSettings': googlecloudSchemaEntry(
		'artifactRegistry.projects.updateProjectSettings',
	),
	'billing.billingAccounts.create': googlecloudSchemaEntry(
		'billing.billingAccounts.create',
	),
	'billing.billingAccounts.get': googlecloudSchemaEntry(
		'billing.billingAccounts.get',
	),
	'billing.billingAccounts.getIamPolicy': googlecloudSchemaEntry(
		'billing.billingAccounts.getIamPolicy',
	),
	'billing.billingAccounts.list': googlecloudSchemaEntry(
		'billing.billingAccounts.list',
	),
	'billing.billingAccounts.move': googlecloudSchemaEntry(
		'billing.billingAccounts.move',
	),
	'billing.billingAccounts.patch': googlecloudSchemaEntry(
		'billing.billingAccounts.patch',
	),
	'billing.billingAccounts.projects.list': googlecloudSchemaEntry(
		'billing.billingAccounts.projects.list',
	),
	'billing.billingAccounts.setIamPolicy': googlecloudSchemaEntry(
		'billing.billingAccounts.setIamPolicy',
	),
	'billing.billingAccounts.subAccounts.create': googlecloudSchemaEntry(
		'billing.billingAccounts.subAccounts.create',
	),
	'billing.billingAccounts.subAccounts.list': googlecloudSchemaEntry(
		'billing.billingAccounts.subAccounts.list',
	),
	'billing.billingAccounts.testIamPermissions': googlecloudSchemaEntry(
		'billing.billingAccounts.testIamPermissions',
	),
	'billing.organizations.billingAccounts.create': googlecloudSchemaEntry(
		'billing.organizations.billingAccounts.create',
	),
	'billing.organizations.billingAccounts.list': googlecloudSchemaEntry(
		'billing.organizations.billingAccounts.list',
	),
	'billing.organizations.billingAccounts.move': googlecloudSchemaEntry(
		'billing.organizations.billingAccounts.move',
	),
	'billing.projects.getBillingInfo': googlecloudSchemaEntry(
		'billing.projects.getBillingInfo',
	),
	'billing.projects.updateBillingInfo': googlecloudSchemaEntry(
		'billing.projects.updateBillingInfo',
	),
	'billing.services.list': googlecloudSchemaEntry('billing.services.list'),
	'billing.services.skus.list': googlecloudSchemaEntry(
		'billing.services.skus.list',
	),
	'budgets.billingAccounts.budgets.create': googlecloudSchemaEntry(
		'budgets.billingAccounts.budgets.create',
	),
	'budgets.billingAccounts.budgets.delete': googlecloudSchemaEntry(
		'budgets.billingAccounts.budgets.delete',
	),
	'budgets.billingAccounts.budgets.get': googlecloudSchemaEntry(
		'budgets.billingAccounts.budgets.get',
	),
	'budgets.billingAccounts.budgets.list': googlecloudSchemaEntry(
		'budgets.billingAccounts.budgets.list',
	),
	'budgets.billingAccounts.budgets.patch': googlecloudSchemaEntry(
		'budgets.billingAccounts.budgets.patch',
	),
	'build.builds.approve': googlecloudSchemaEntry('build.builds.approve'),
	'build.builds.cancel': googlecloudSchemaEntry('build.builds.cancel'),
	'build.builds.create': googlecloudSchemaEntry('build.builds.create'),
	'build.builds.get': googlecloudSchemaEntry('build.builds.get'),
	'build.builds.list': googlecloudSchemaEntry('build.builds.list'),
	'build.builds.retry': googlecloudSchemaEntry('build.builds.retry'),
	'build.githubEnterpriseConfigs.create': googlecloudSchemaEntry(
		'build.githubEnterpriseConfigs.create',
	),
	'build.githubEnterpriseConfigs.delete': googlecloudSchemaEntry(
		'build.githubEnterpriseConfigs.delete',
	),
	'build.githubEnterpriseConfigs.get': googlecloudSchemaEntry(
		'build.githubEnterpriseConfigs.get',
	),
	'build.githubEnterpriseConfigs.list': googlecloudSchemaEntry(
		'build.githubEnterpriseConfigs.list',
	),
	'build.githubEnterpriseConfigs.patch': googlecloudSchemaEntry(
		'build.githubEnterpriseConfigs.patch',
	),
	'build.locations.bitbucketServerConfigs.connectedRepositories.batchCreate':
		googlecloudSchemaEntry(
			'build.locations.bitbucketServerConfigs.connectedRepositories.batchCreate',
		),
	'build.locations.bitbucketServerConfigs.create': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.create',
	),
	'build.locations.bitbucketServerConfigs.delete': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.delete',
	),
	'build.locations.bitbucketServerConfigs.get': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.get',
	),
	'build.locations.bitbucketServerConfigs.list': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.list',
	),
	'build.locations.bitbucketServerConfigs.patch': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.patch',
	),
	'build.locations.bitbucketServerConfigs.removeBitbucketServerConnectedRepository':
		googlecloudSchemaEntry(
			'build.locations.bitbucketServerConfigs.removeBitbucketServerConnectedRepository',
		),
	'build.locations.bitbucketServerConfigs.repos.list': googlecloudSchemaEntry(
		'build.locations.bitbucketServerConfigs.repos.list',
	),
	'build.locations.builds.approve': googlecloudSchemaEntry(
		'build.locations.builds.approve',
	),
	'build.locations.builds.cancel': googlecloudSchemaEntry(
		'build.locations.builds.cancel',
	),
	'build.locations.builds.create': googlecloudSchemaEntry(
		'build.locations.builds.create',
	),
	'build.locations.builds.get': googlecloudSchemaEntry(
		'build.locations.builds.get',
	),
	'build.locations.builds.list': googlecloudSchemaEntry(
		'build.locations.builds.list',
	),
	'build.locations.builds.retry': googlecloudSchemaEntry(
		'build.locations.builds.retry',
	),
	'build.locations.getDefaultServiceAccount': googlecloudSchemaEntry(
		'build.locations.getDefaultServiceAccount',
	),
	'build.locations.githubEnterpriseConfigs.create': googlecloudSchemaEntry(
		'build.locations.githubEnterpriseConfigs.create',
	),
	'build.locations.githubEnterpriseConfigs.delete': googlecloudSchemaEntry(
		'build.locations.githubEnterpriseConfigs.delete',
	),
	'build.locations.githubEnterpriseConfigs.get': googlecloudSchemaEntry(
		'build.locations.githubEnterpriseConfigs.get',
	),
	'build.locations.githubEnterpriseConfigs.list': googlecloudSchemaEntry(
		'build.locations.githubEnterpriseConfigs.list',
	),
	'build.locations.githubEnterpriseConfigs.patch': googlecloudSchemaEntry(
		'build.locations.githubEnterpriseConfigs.patch',
	),
	'build.locations.operations.cancel': googlecloudSchemaEntry(
		'build.locations.operations.cancel',
	),
	'build.locations.operations.get': googlecloudSchemaEntry(
		'build.locations.operations.get',
	),
	'build.locations.triggers.create': googlecloudSchemaEntry(
		'build.locations.triggers.create',
	),
	'build.locations.triggers.delete': googlecloudSchemaEntry(
		'build.locations.triggers.delete',
	),
	'build.locations.triggers.get': googlecloudSchemaEntry(
		'build.locations.triggers.get',
	),
	'build.locations.triggers.list': googlecloudSchemaEntry(
		'build.locations.triggers.list',
	),
	'build.locations.triggers.patch': googlecloudSchemaEntry(
		'build.locations.triggers.patch',
	),
	'build.locations.triggers.run': googlecloudSchemaEntry(
		'build.locations.triggers.run',
	),
	'build.locations.workerPools.create': googlecloudSchemaEntry(
		'build.locations.workerPools.create',
	),
	'build.locations.workerPools.delete': googlecloudSchemaEntry(
		'build.locations.workerPools.delete',
	),
	'build.locations.workerPools.get': googlecloudSchemaEntry(
		'build.locations.workerPools.get',
	),
	'build.locations.workerPools.list': googlecloudSchemaEntry(
		'build.locations.workerPools.list',
	),
	'build.locations.workerPools.patch': googlecloudSchemaEntry(
		'build.locations.workerPools.patch',
	),
	'build.operations.cancel': googlecloudSchemaEntry('build.operations.cancel'),
	'build.operations.get': googlecloudSchemaEntry('build.operations.get'),
	'build.triggers.create': googlecloudSchemaEntry('build.triggers.create'),
	'build.triggers.delete': googlecloudSchemaEntry('build.triggers.delete'),
	'build.triggers.get': googlecloudSchemaEntry('build.triggers.get'),
	'build.triggers.list': googlecloudSchemaEntry('build.triggers.list'),
	'build.triggers.patch': googlecloudSchemaEntry('build.triggers.patch'),
	'build.triggers.run': googlecloudSchemaEntry('build.triggers.run'),
	'compute.acceleratorTypes.aggregatedList': googlecloudSchemaEntry(
		'compute.acceleratorTypes.aggregatedList',
	),
	'compute.acceleratorTypes.get': googlecloudSchemaEntry(
		'compute.acceleratorTypes.get',
	),
	'compute.acceleratorTypes.list': googlecloudSchemaEntry(
		'compute.acceleratorTypes.list',
	),
	'compute.addresses.aggregatedList': googlecloudSchemaEntry(
		'compute.addresses.aggregatedList',
	),
	'compute.addresses.delete': googlecloudSchemaEntry(
		'compute.addresses.delete',
	),
	'compute.addresses.get': googlecloudSchemaEntry('compute.addresses.get'),
	'compute.addresses.insert': googlecloudSchemaEntry(
		'compute.addresses.insert',
	),
	'compute.addresses.list': googlecloudSchemaEntry('compute.addresses.list'),
	'compute.addresses.move': googlecloudSchemaEntry('compute.addresses.move'),
	'compute.addresses.setLabels': googlecloudSchemaEntry(
		'compute.addresses.setLabels',
	),
	'compute.addresses.testIamPermissions': googlecloudSchemaEntry(
		'compute.addresses.testIamPermissions',
	),
	'compute.diskTypes.aggregatedList': googlecloudSchemaEntry(
		'compute.diskTypes.aggregatedList',
	),
	'compute.diskTypes.get': googlecloudSchemaEntry('compute.diskTypes.get'),
	'compute.diskTypes.list': googlecloudSchemaEntry('compute.diskTypes.list'),
	'compute.disks.addResourcePolicies': googlecloudSchemaEntry(
		'compute.disks.addResourcePolicies',
	),
	'compute.disks.aggregatedList': googlecloudSchemaEntry(
		'compute.disks.aggregatedList',
	),
	'compute.disks.bulkInsert': googlecloudSchemaEntry(
		'compute.disks.bulkInsert',
	),
	'compute.disks.bulkSetLabels': googlecloudSchemaEntry(
		'compute.disks.bulkSetLabels',
	),
	'compute.disks.createSnapshot': googlecloudSchemaEntry(
		'compute.disks.createSnapshot',
	),
	'compute.disks.delete': googlecloudSchemaEntry('compute.disks.delete'),
	'compute.disks.get': googlecloudSchemaEntry('compute.disks.get'),
	'compute.disks.getIamPolicy': googlecloudSchemaEntry(
		'compute.disks.getIamPolicy',
	),
	'compute.disks.insert': googlecloudSchemaEntry('compute.disks.insert'),
	'compute.disks.list': googlecloudSchemaEntry('compute.disks.list'),
	'compute.disks.removeResourcePolicies': googlecloudSchemaEntry(
		'compute.disks.removeResourcePolicies',
	),
	'compute.disks.resize': googlecloudSchemaEntry('compute.disks.resize'),
	'compute.disks.setIamPolicy': googlecloudSchemaEntry(
		'compute.disks.setIamPolicy',
	),
	'compute.disks.setLabels': googlecloudSchemaEntry('compute.disks.setLabels'),
	'compute.disks.startAsyncReplication': googlecloudSchemaEntry(
		'compute.disks.startAsyncReplication',
	),
	'compute.disks.stopAsyncReplication': googlecloudSchemaEntry(
		'compute.disks.stopAsyncReplication',
	),
	'compute.disks.stopGroupAsyncReplication': googlecloudSchemaEntry(
		'compute.disks.stopGroupAsyncReplication',
	),
	'compute.disks.testIamPermissions': googlecloudSchemaEntry(
		'compute.disks.testIamPermissions',
	),
	'compute.disks.update': googlecloudSchemaEntry('compute.disks.update'),
	'compute.disks.updateKmsKey': googlecloudSchemaEntry(
		'compute.disks.updateKmsKey',
	),
	'compute.firewalls.delete': googlecloudSchemaEntry(
		'compute.firewalls.delete',
	),
	'compute.firewalls.get': googlecloudSchemaEntry('compute.firewalls.get'),
	'compute.firewalls.insert': googlecloudSchemaEntry(
		'compute.firewalls.insert',
	),
	'compute.firewalls.list': googlecloudSchemaEntry('compute.firewalls.list'),
	'compute.firewalls.patch': googlecloudSchemaEntry('compute.firewalls.patch'),
	'compute.firewalls.testIamPermissions': googlecloudSchemaEntry(
		'compute.firewalls.testIamPermissions',
	),
	'compute.firewalls.update': googlecloudSchemaEntry(
		'compute.firewalls.update',
	),
	'compute.globalAddresses.delete': googlecloudSchemaEntry(
		'compute.globalAddresses.delete',
	),
	'compute.globalAddresses.get': googlecloudSchemaEntry(
		'compute.globalAddresses.get',
	),
	'compute.globalAddresses.insert': googlecloudSchemaEntry(
		'compute.globalAddresses.insert',
	),
	'compute.globalAddresses.list': googlecloudSchemaEntry(
		'compute.globalAddresses.list',
	),
	'compute.globalAddresses.move': googlecloudSchemaEntry(
		'compute.globalAddresses.move',
	),
	'compute.globalAddresses.setLabels': googlecloudSchemaEntry(
		'compute.globalAddresses.setLabels',
	),
	'compute.globalAddresses.testIamPermissions': googlecloudSchemaEntry(
		'compute.globalAddresses.testIamPermissions',
	),
	'compute.globalOperations.aggregatedList': googlecloudSchemaEntry(
		'compute.globalOperations.aggregatedList',
	),
	'compute.globalOperations.delete': googlecloudSchemaEntry(
		'compute.globalOperations.delete',
	),
	'compute.globalOperations.get': googlecloudSchemaEntry(
		'compute.globalOperations.get',
	),
	'compute.globalOperations.list': googlecloudSchemaEntry(
		'compute.globalOperations.list',
	),
	'compute.globalOperations.wait': googlecloudSchemaEntry(
		'compute.globalOperations.wait',
	),
	'compute.imageFamilyViews.get': googlecloudSchemaEntry(
		'compute.imageFamilyViews.get',
	),
	'compute.images.delete': googlecloudSchemaEntry('compute.images.delete'),
	'compute.images.deprecate': googlecloudSchemaEntry(
		'compute.images.deprecate',
	),
	'compute.images.get': googlecloudSchemaEntry('compute.images.get'),
	'compute.images.getFromFamily': googlecloudSchemaEntry(
		'compute.images.getFromFamily',
	),
	'compute.images.getIamPolicy': googlecloudSchemaEntry(
		'compute.images.getIamPolicy',
	),
	'compute.images.insert': googlecloudSchemaEntry('compute.images.insert'),
	'compute.images.list': googlecloudSchemaEntry('compute.images.list'),
	'compute.images.patch': googlecloudSchemaEntry('compute.images.patch'),
	'compute.images.setIamPolicy': googlecloudSchemaEntry(
		'compute.images.setIamPolicy',
	),
	'compute.images.setLabels': googlecloudSchemaEntry(
		'compute.images.setLabels',
	),
	'compute.images.testIamPermissions': googlecloudSchemaEntry(
		'compute.images.testIamPermissions',
	),
	'compute.instanceGroupManagers.abandonInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.abandonInstances',
	),
	'compute.instanceGroupManagers.aggregatedList': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.aggregatedList',
	),
	'compute.instanceGroupManagers.applyUpdatesToInstances':
		googlecloudSchemaEntry(
			'compute.instanceGroupManagers.applyUpdatesToInstances',
		),
	'compute.instanceGroupManagers.createInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.createInstances',
	),
	'compute.instanceGroupManagers.delete': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.delete',
	),
	'compute.instanceGroupManagers.deleteInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.deleteInstances',
	),
	'compute.instanceGroupManagers.deletePerInstanceConfigs':
		googlecloudSchemaEntry(
			'compute.instanceGroupManagers.deletePerInstanceConfigs',
		),
	'compute.instanceGroupManagers.get': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.get',
	),
	'compute.instanceGroupManagers.insert': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.insert',
	),
	'compute.instanceGroupManagers.list': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.list',
	),
	'compute.instanceGroupManagers.listErrors': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.listErrors',
	),
	'compute.instanceGroupManagers.listManagedInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.listManagedInstances',
	),
	'compute.instanceGroupManagers.listPerInstanceConfigs':
		googlecloudSchemaEntry(
			'compute.instanceGroupManagers.listPerInstanceConfigs',
		),
	'compute.instanceGroupManagers.patch': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.patch',
	),
	'compute.instanceGroupManagers.patchPerInstanceConfigs':
		googlecloudSchemaEntry(
			'compute.instanceGroupManagers.patchPerInstanceConfigs',
		),
	'compute.instanceGroupManagers.recreateInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.recreateInstances',
	),
	'compute.instanceGroupManagers.resize': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.resize',
	),
	'compute.instanceGroupManagers.resumeInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.resumeInstances',
	),
	'compute.instanceGroupManagers.setInstanceTemplate': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.setInstanceTemplate',
	),
	'compute.instanceGroupManagers.setTargetPools': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.setTargetPools',
	),
	'compute.instanceGroupManagers.startInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.startInstances',
	),
	'compute.instanceGroupManagers.stopInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.stopInstances',
	),
	'compute.instanceGroupManagers.suspendInstances': googlecloudSchemaEntry(
		'compute.instanceGroupManagers.suspendInstances',
	),
	'compute.instanceGroupManagers.updatePerInstanceConfigs':
		googlecloudSchemaEntry(
			'compute.instanceGroupManagers.updatePerInstanceConfigs',
		),
	'compute.instanceGroups.addInstances': googlecloudSchemaEntry(
		'compute.instanceGroups.addInstances',
	),
	'compute.instanceGroups.aggregatedList': googlecloudSchemaEntry(
		'compute.instanceGroups.aggregatedList',
	),
	'compute.instanceGroups.delete': googlecloudSchemaEntry(
		'compute.instanceGroups.delete',
	),
	'compute.instanceGroups.get': googlecloudSchemaEntry(
		'compute.instanceGroups.get',
	),
	'compute.instanceGroups.insert': googlecloudSchemaEntry(
		'compute.instanceGroups.insert',
	),
	'compute.instanceGroups.list': googlecloudSchemaEntry(
		'compute.instanceGroups.list',
	),
	'compute.instanceGroups.listInstances': googlecloudSchemaEntry(
		'compute.instanceGroups.listInstances',
	),
	'compute.instanceGroups.removeInstances': googlecloudSchemaEntry(
		'compute.instanceGroups.removeInstances',
	),
	'compute.instanceGroups.setNamedPorts': googlecloudSchemaEntry(
		'compute.instanceGroups.setNamedPorts',
	),
	'compute.instanceGroups.testIamPermissions': googlecloudSchemaEntry(
		'compute.instanceGroups.testIamPermissions',
	),
	'compute.instanceTemplates.aggregatedList': googlecloudSchemaEntry(
		'compute.instanceTemplates.aggregatedList',
	),
	'compute.instanceTemplates.delete': googlecloudSchemaEntry(
		'compute.instanceTemplates.delete',
	),
	'compute.instanceTemplates.get': googlecloudSchemaEntry(
		'compute.instanceTemplates.get',
	),
	'compute.instanceTemplates.getIamPolicy': googlecloudSchemaEntry(
		'compute.instanceTemplates.getIamPolicy',
	),
	'compute.instanceTemplates.insert': googlecloudSchemaEntry(
		'compute.instanceTemplates.insert',
	),
	'compute.instanceTemplates.list': googlecloudSchemaEntry(
		'compute.instanceTemplates.list',
	),
	'compute.instanceTemplates.setIamPolicy': googlecloudSchemaEntry(
		'compute.instanceTemplates.setIamPolicy',
	),
	'compute.instanceTemplates.testIamPermissions': googlecloudSchemaEntry(
		'compute.instanceTemplates.testIamPermissions',
	),
	'compute.instances.addAccessConfig': googlecloudSchemaEntry(
		'compute.instances.addAccessConfig',
	),
	'compute.instances.addNetworkInterface': googlecloudSchemaEntry(
		'compute.instances.addNetworkInterface',
	),
	'compute.instances.addResourcePolicies': googlecloudSchemaEntry(
		'compute.instances.addResourcePolicies',
	),
	'compute.instances.aggregatedList': googlecloudSchemaEntry(
		'compute.instances.aggregatedList',
	),
	'compute.instances.attachDisk': googlecloudSchemaEntry(
		'compute.instances.attachDisk',
	),
	'compute.instances.bulkInsert': googlecloudSchemaEntry(
		'compute.instances.bulkInsert',
	),
	'compute.instances.delete': googlecloudSchemaEntry(
		'compute.instances.delete',
	),
	'compute.instances.deleteAccessConfig': googlecloudSchemaEntry(
		'compute.instances.deleteAccessConfig',
	),
	'compute.instances.deleteNetworkInterface': googlecloudSchemaEntry(
		'compute.instances.deleteNetworkInterface',
	),
	'compute.instances.detachDisk': googlecloudSchemaEntry(
		'compute.instances.detachDisk',
	),
	'compute.instances.get': googlecloudSchemaEntry('compute.instances.get'),
	'compute.instances.getEffectiveFirewalls': googlecloudSchemaEntry(
		'compute.instances.getEffectiveFirewalls',
	),
	'compute.instances.getGuestAttributes': googlecloudSchemaEntry(
		'compute.instances.getGuestAttributes',
	),
	'compute.instances.getIamPolicy': googlecloudSchemaEntry(
		'compute.instances.getIamPolicy',
	),
	'compute.instances.getScreenshot': googlecloudSchemaEntry(
		'compute.instances.getScreenshot',
	),
	'compute.instances.getSerialPortOutput': googlecloudSchemaEntry(
		'compute.instances.getSerialPortOutput',
	),
	'compute.instances.getShieldedInstanceIdentity': googlecloudSchemaEntry(
		'compute.instances.getShieldedInstanceIdentity',
	),
	'compute.instances.insert': googlecloudSchemaEntry(
		'compute.instances.insert',
	),
	'compute.instances.list': googlecloudSchemaEntry('compute.instances.list'),
	'compute.instances.listReferrers': googlecloudSchemaEntry(
		'compute.instances.listReferrers',
	),
	'compute.instances.performMaintenance': googlecloudSchemaEntry(
		'compute.instances.performMaintenance',
	),
	'compute.instances.removeResourcePolicies': googlecloudSchemaEntry(
		'compute.instances.removeResourcePolicies',
	),
	'compute.instances.reportHostAsFaulty': googlecloudSchemaEntry(
		'compute.instances.reportHostAsFaulty',
	),
	'compute.instances.reset': googlecloudSchemaEntry('compute.instances.reset'),
	'compute.instances.resume': googlecloudSchemaEntry(
		'compute.instances.resume',
	),
	'compute.instances.sendDiagnosticInterrupt': googlecloudSchemaEntry(
		'compute.instances.sendDiagnosticInterrupt',
	),
	'compute.instances.setDeletionProtection': googlecloudSchemaEntry(
		'compute.instances.setDeletionProtection',
	),
	'compute.instances.setDiskAutoDelete': googlecloudSchemaEntry(
		'compute.instances.setDiskAutoDelete',
	),
	'compute.instances.setIamPolicy': googlecloudSchemaEntry(
		'compute.instances.setIamPolicy',
	),
	'compute.instances.setLabels': googlecloudSchemaEntry(
		'compute.instances.setLabels',
	),
	'compute.instances.setMachineResources': googlecloudSchemaEntry(
		'compute.instances.setMachineResources',
	),
	'compute.instances.setMachineType': googlecloudSchemaEntry(
		'compute.instances.setMachineType',
	),
	'compute.instances.setMetadata': googlecloudSchemaEntry(
		'compute.instances.setMetadata',
	),
	'compute.instances.setMinCpuPlatform': googlecloudSchemaEntry(
		'compute.instances.setMinCpuPlatform',
	),
	'compute.instances.setName': googlecloudSchemaEntry(
		'compute.instances.setName',
	),
	'compute.instances.setScheduling': googlecloudSchemaEntry(
		'compute.instances.setScheduling',
	),
	'compute.instances.setSecurityPolicy': googlecloudSchemaEntry(
		'compute.instances.setSecurityPolicy',
	),
	'compute.instances.setServiceAccount': googlecloudSchemaEntry(
		'compute.instances.setServiceAccount',
	),
	'compute.instances.setShieldedInstanceIntegrityPolicy':
		googlecloudSchemaEntry(
			'compute.instances.setShieldedInstanceIntegrityPolicy',
		),
	'compute.instances.setTags': googlecloudSchemaEntry(
		'compute.instances.setTags',
	),
	'compute.instances.simulateMaintenanceEvent': googlecloudSchemaEntry(
		'compute.instances.simulateMaintenanceEvent',
	),
	'compute.instances.start': googlecloudSchemaEntry('compute.instances.start'),
	'compute.instances.startWithEncryptionKey': googlecloudSchemaEntry(
		'compute.instances.startWithEncryptionKey',
	),
	'compute.instances.stop': googlecloudSchemaEntry('compute.instances.stop'),
	'compute.instances.suspend': googlecloudSchemaEntry(
		'compute.instances.suspend',
	),
	'compute.instances.testIamPermissions': googlecloudSchemaEntry(
		'compute.instances.testIamPermissions',
	),
	'compute.instances.update': googlecloudSchemaEntry(
		'compute.instances.update',
	),
	'compute.instances.updateAccessConfig': googlecloudSchemaEntry(
		'compute.instances.updateAccessConfig',
	),
	'compute.instances.updateDisplayDevice': googlecloudSchemaEntry(
		'compute.instances.updateDisplayDevice',
	),
	'compute.instances.updateNetworkInterface': googlecloudSchemaEntry(
		'compute.instances.updateNetworkInterface',
	),
	'compute.instances.updateShieldedInstanceConfig': googlecloudSchemaEntry(
		'compute.instances.updateShieldedInstanceConfig',
	),
	'compute.machineImages.delete': googlecloudSchemaEntry(
		'compute.machineImages.delete',
	),
	'compute.machineImages.get': googlecloudSchemaEntry(
		'compute.machineImages.get',
	),
	'compute.machineImages.getIamPolicy': googlecloudSchemaEntry(
		'compute.machineImages.getIamPolicy',
	),
	'compute.machineImages.insert': googlecloudSchemaEntry(
		'compute.machineImages.insert',
	),
	'compute.machineImages.list': googlecloudSchemaEntry(
		'compute.machineImages.list',
	),
	'compute.machineImages.setIamPolicy': googlecloudSchemaEntry(
		'compute.machineImages.setIamPolicy',
	),
	'compute.machineImages.setLabels': googlecloudSchemaEntry(
		'compute.machineImages.setLabels',
	),
	'compute.machineImages.testIamPermissions': googlecloudSchemaEntry(
		'compute.machineImages.testIamPermissions',
	),
	'compute.machineTypes.aggregatedList': googlecloudSchemaEntry(
		'compute.machineTypes.aggregatedList',
	),
	'compute.machineTypes.get': googlecloudSchemaEntry(
		'compute.machineTypes.get',
	),
	'compute.machineTypes.list': googlecloudSchemaEntry(
		'compute.machineTypes.list',
	),
	'compute.networks.addPeering': googlecloudSchemaEntry(
		'compute.networks.addPeering',
	),
	'compute.networks.cancelRequestRemovePeering': googlecloudSchemaEntry(
		'compute.networks.cancelRequestRemovePeering',
	),
	'compute.networks.delete': googlecloudSchemaEntry('compute.networks.delete'),
	'compute.networks.get': googlecloudSchemaEntry('compute.networks.get'),
	'compute.networks.getEffectiveFirewalls': googlecloudSchemaEntry(
		'compute.networks.getEffectiveFirewalls',
	),
	'compute.networks.insert': googlecloudSchemaEntry('compute.networks.insert'),
	'compute.networks.list': googlecloudSchemaEntry('compute.networks.list'),
	'compute.networks.listPeeringRoutes': googlecloudSchemaEntry(
		'compute.networks.listPeeringRoutes',
	),
	'compute.networks.patch': googlecloudSchemaEntry('compute.networks.patch'),
	'compute.networks.removePeering': googlecloudSchemaEntry(
		'compute.networks.removePeering',
	),
	'compute.networks.requestRemovePeering': googlecloudSchemaEntry(
		'compute.networks.requestRemovePeering',
	),
	'compute.networks.switchToCustomMode': googlecloudSchemaEntry(
		'compute.networks.switchToCustomMode',
	),
	'compute.networks.updatePeering': googlecloudSchemaEntry(
		'compute.networks.updatePeering',
	),
	'compute.projects.disableXpnHost': googlecloudSchemaEntry(
		'compute.projects.disableXpnHost',
	),
	'compute.projects.disableXpnResource': googlecloudSchemaEntry(
		'compute.projects.disableXpnResource',
	),
	'compute.projects.enableXpnHost': googlecloudSchemaEntry(
		'compute.projects.enableXpnHost',
	),
	'compute.projects.enableXpnResource': googlecloudSchemaEntry(
		'compute.projects.enableXpnResource',
	),
	'compute.projects.get': googlecloudSchemaEntry('compute.projects.get'),
	'compute.projects.getXpnHost': googlecloudSchemaEntry(
		'compute.projects.getXpnHost',
	),
	'compute.projects.getXpnResources': googlecloudSchemaEntry(
		'compute.projects.getXpnResources',
	),
	'compute.projects.listXpnHosts': googlecloudSchemaEntry(
		'compute.projects.listXpnHosts',
	),
	'compute.projects.moveDisk': googlecloudSchemaEntry(
		'compute.projects.moveDisk',
	),
	'compute.projects.moveInstance': googlecloudSchemaEntry(
		'compute.projects.moveInstance',
	),
	'compute.projects.setCloudArmorTier': googlecloudSchemaEntry(
		'compute.projects.setCloudArmorTier',
	),
	'compute.projects.setCommonInstanceMetadata': googlecloudSchemaEntry(
		'compute.projects.setCommonInstanceMetadata',
	),
	'compute.projects.setDefaultNetworkTier': googlecloudSchemaEntry(
		'compute.projects.setDefaultNetworkTier',
	),
	'compute.projects.setUsageExportBucket': googlecloudSchemaEntry(
		'compute.projects.setUsageExportBucket',
	),
	'compute.regionOperations.delete': googlecloudSchemaEntry(
		'compute.regionOperations.delete',
	),
	'compute.regionOperations.get': googlecloudSchemaEntry(
		'compute.regionOperations.get',
	),
	'compute.regionOperations.list': googlecloudSchemaEntry(
		'compute.regionOperations.list',
	),
	'compute.regionOperations.wait': googlecloudSchemaEntry(
		'compute.regionOperations.wait',
	),
	'compute.regions.get': googlecloudSchemaEntry('compute.regions.get'),
	'compute.regions.list': googlecloudSchemaEntry('compute.regions.list'),
	'compute.resourcePolicies.aggregatedList': googlecloudSchemaEntry(
		'compute.resourcePolicies.aggregatedList',
	),
	'compute.resourcePolicies.delete': googlecloudSchemaEntry(
		'compute.resourcePolicies.delete',
	),
	'compute.resourcePolicies.get': googlecloudSchemaEntry(
		'compute.resourcePolicies.get',
	),
	'compute.resourcePolicies.getIamPolicy': googlecloudSchemaEntry(
		'compute.resourcePolicies.getIamPolicy',
	),
	'compute.resourcePolicies.insert': googlecloudSchemaEntry(
		'compute.resourcePolicies.insert',
	),
	'compute.resourcePolicies.list': googlecloudSchemaEntry(
		'compute.resourcePolicies.list',
	),
	'compute.resourcePolicies.patch': googlecloudSchemaEntry(
		'compute.resourcePolicies.patch',
	),
	'compute.resourcePolicies.setIamPolicy': googlecloudSchemaEntry(
		'compute.resourcePolicies.setIamPolicy',
	),
	'compute.resourcePolicies.testIamPermissions': googlecloudSchemaEntry(
		'compute.resourcePolicies.testIamPermissions',
	),
	'compute.routes.delete': googlecloudSchemaEntry('compute.routes.delete'),
	'compute.routes.get': googlecloudSchemaEntry('compute.routes.get'),
	'compute.routes.insert': googlecloudSchemaEntry('compute.routes.insert'),
	'compute.routes.list': googlecloudSchemaEntry('compute.routes.list'),
	'compute.routes.testIamPermissions': googlecloudSchemaEntry(
		'compute.routes.testIamPermissions',
	),
	'compute.snapshots.delete': googlecloudSchemaEntry(
		'compute.snapshots.delete',
	),
	'compute.snapshots.get': googlecloudSchemaEntry('compute.snapshots.get'),
	'compute.snapshots.getIamPolicy': googlecloudSchemaEntry(
		'compute.snapshots.getIamPolicy',
	),
	'compute.snapshots.insert': googlecloudSchemaEntry(
		'compute.snapshots.insert',
	),
	'compute.snapshots.list': googlecloudSchemaEntry('compute.snapshots.list'),
	'compute.snapshots.setIamPolicy': googlecloudSchemaEntry(
		'compute.snapshots.setIamPolicy',
	),
	'compute.snapshots.setLabels': googlecloudSchemaEntry(
		'compute.snapshots.setLabels',
	),
	'compute.snapshots.testIamPermissions': googlecloudSchemaEntry(
		'compute.snapshots.testIamPermissions',
	),
	'compute.snapshots.updateKmsKey': googlecloudSchemaEntry(
		'compute.snapshots.updateKmsKey',
	),
	'compute.subnetworks.aggregatedList': googlecloudSchemaEntry(
		'compute.subnetworks.aggregatedList',
	),
	'compute.subnetworks.delete': googlecloudSchemaEntry(
		'compute.subnetworks.delete',
	),
	'compute.subnetworks.expandIpCidrRange': googlecloudSchemaEntry(
		'compute.subnetworks.expandIpCidrRange',
	),
	'compute.subnetworks.get': googlecloudSchemaEntry('compute.subnetworks.get'),
	'compute.subnetworks.getIamPolicy': googlecloudSchemaEntry(
		'compute.subnetworks.getIamPolicy',
	),
	'compute.subnetworks.insert': googlecloudSchemaEntry(
		'compute.subnetworks.insert',
	),
	'compute.subnetworks.list': googlecloudSchemaEntry(
		'compute.subnetworks.list',
	),
	'compute.subnetworks.listUsable': googlecloudSchemaEntry(
		'compute.subnetworks.listUsable',
	),
	'compute.subnetworks.patch': googlecloudSchemaEntry(
		'compute.subnetworks.patch',
	),
	'compute.subnetworks.setIamPolicy': googlecloudSchemaEntry(
		'compute.subnetworks.setIamPolicy',
	),
	'compute.subnetworks.setPrivateIpGoogleAccess': googlecloudSchemaEntry(
		'compute.subnetworks.setPrivateIpGoogleAccess',
	),
	'compute.subnetworks.testIamPermissions': googlecloudSchemaEntry(
		'compute.subnetworks.testIamPermissions',
	),
	'compute.zoneOperations.delete': googlecloudSchemaEntry(
		'compute.zoneOperations.delete',
	),
	'compute.zoneOperations.get': googlecloudSchemaEntry(
		'compute.zoneOperations.get',
	),
	'compute.zoneOperations.list': googlecloudSchemaEntry(
		'compute.zoneOperations.list',
	),
	'compute.zoneOperations.wait': googlecloudSchemaEntry(
		'compute.zoneOperations.wait',
	),
	'compute.zones.get': googlecloudSchemaEntry('compute.zones.get'),
	'compute.zones.list': googlecloudSchemaEntry('compute.zones.list'),
	'functions.locations.functions.abortFunctionUpgrade': googlecloudSchemaEntry(
		'functions.locations.functions.abortFunctionUpgrade',
	),
	'functions.locations.functions.commitFunctionUpgrade': googlecloudSchemaEntry(
		'functions.locations.functions.commitFunctionUpgrade',
	),
	'functions.locations.functions.commitFunctionUpgradeAsGen2':
		googlecloudSchemaEntry(
			'functions.locations.functions.commitFunctionUpgradeAsGen2',
		),
	'functions.locations.functions.create': googlecloudSchemaEntry(
		'functions.locations.functions.create',
	),
	'functions.locations.functions.delete': googlecloudSchemaEntry(
		'functions.locations.functions.delete',
	),
	'functions.locations.functions.detachFunction': googlecloudSchemaEntry(
		'functions.locations.functions.detachFunction',
	),
	'functions.locations.functions.generateDownloadUrl': googlecloudSchemaEntry(
		'functions.locations.functions.generateDownloadUrl',
	),
	'functions.locations.functions.generateUploadUrl': googlecloudSchemaEntry(
		'functions.locations.functions.generateUploadUrl',
	),
	'functions.locations.functions.get': googlecloudSchemaEntry(
		'functions.locations.functions.get',
	),
	'functions.locations.functions.getIamPolicy': googlecloudSchemaEntry(
		'functions.locations.functions.getIamPolicy',
	),
	'functions.locations.functions.list': googlecloudSchemaEntry(
		'functions.locations.functions.list',
	),
	'functions.locations.functions.patch': googlecloudSchemaEntry(
		'functions.locations.functions.patch',
	),
	'functions.locations.functions.redirectFunctionUpgradeTraffic':
		googlecloudSchemaEntry(
			'functions.locations.functions.redirectFunctionUpgradeTraffic',
		),
	'functions.locations.functions.rollbackFunctionUpgradeTraffic':
		googlecloudSchemaEntry(
			'functions.locations.functions.rollbackFunctionUpgradeTraffic',
		),
	'functions.locations.functions.setIamPolicy': googlecloudSchemaEntry(
		'functions.locations.functions.setIamPolicy',
	),
	'functions.locations.functions.setupFunctionUpgradeConfig':
		googlecloudSchemaEntry(
			'functions.locations.functions.setupFunctionUpgradeConfig',
		),
	'functions.locations.functions.testIamPermissions': googlecloudSchemaEntry(
		'functions.locations.functions.testIamPermissions',
	),
	'functions.locations.list': googlecloudSchemaEntry(
		'functions.locations.list',
	),
	'functions.locations.operations.get': googlecloudSchemaEntry(
		'functions.locations.operations.get',
	),
	'functions.locations.operations.list': googlecloudSchemaEntry(
		'functions.locations.operations.list',
	),
	'functions.locations.runtimes.list': googlecloudSchemaEntry(
		'functions.locations.runtimes.list',
	),
	'iam.iamPolicies.lintPolicy': googlecloudSchemaEntry(
		'iam.iamPolicies.lintPolicy',
	),
	'iam.iamPolicies.queryAuditableServices': googlecloudSchemaEntry(
		'iam.iamPolicies.queryAuditableServices',
	),
	'iam.locations.workloadIdentityPools.addAttestationRule':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.addAttestationRule',
		),
	'iam.locations.workloadIdentityPools.create': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.create',
	),
	'iam.locations.workloadIdentityPools.delete': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.delete',
	),
	'iam.locations.workloadIdentityPools.get': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.get',
	),
	'iam.locations.workloadIdentityPools.getIamPolicy': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.getIamPolicy',
	),
	'iam.locations.workloadIdentityPools.list': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.list',
	),
	'iam.locations.workloadIdentityPools.listAttestationRules':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.listAttestationRules',
		),
	'iam.locations.workloadIdentityPools.namespaces.create':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.create',
		),
	'iam.locations.workloadIdentityPools.namespaces.delete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.delete',
		),
	'iam.locations.workloadIdentityPools.namespaces.get': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.namespaces.get',
	),
	'iam.locations.workloadIdentityPools.namespaces.list': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.namespaces.list',
	),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.addAttestationRule':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.addAttestationRule',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.create':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.create',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.delete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.delete',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.get',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.list':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.list',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.listAttestationRules':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.listAttestationRules',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.operations.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.operations.get',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.patch':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.patch',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.removeAttestationRule':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.removeAttestationRule',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.setAttestationRules':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.setAttestationRules',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.undelete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.undelete',
		),
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.workloadSources.operations.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.managedIdentities.workloadSources.operations.get',
		),
	'iam.locations.workloadIdentityPools.namespaces.operations.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.operations.get',
		),
	'iam.locations.workloadIdentityPools.namespaces.patch':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.patch',
		),
	'iam.locations.workloadIdentityPools.namespaces.undelete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.namespaces.undelete',
		),
	'iam.locations.workloadIdentityPools.operations.get': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.operations.get',
	),
	'iam.locations.workloadIdentityPools.patch': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.patch',
	),
	'iam.locations.workloadIdentityPools.providers.create':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.create',
		),
	'iam.locations.workloadIdentityPools.providers.delete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.delete',
		),
	'iam.locations.workloadIdentityPools.providers.get': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.providers.get',
	),
	'iam.locations.workloadIdentityPools.providers.keys.create':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.create',
		),
	'iam.locations.workloadIdentityPools.providers.keys.delete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.delete',
		),
	'iam.locations.workloadIdentityPools.providers.keys.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.get',
		),
	'iam.locations.workloadIdentityPools.providers.keys.list':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.list',
		),
	'iam.locations.workloadIdentityPools.providers.keys.operations.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.operations.get',
		),
	'iam.locations.workloadIdentityPools.providers.keys.undelete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.keys.undelete',
		),
	'iam.locations.workloadIdentityPools.providers.list': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.providers.list',
	),
	'iam.locations.workloadIdentityPools.providers.operations.get':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.operations.get',
		),
	'iam.locations.workloadIdentityPools.providers.patch': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.providers.patch',
	),
	'iam.locations.workloadIdentityPools.providers.undelete':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.providers.undelete',
		),
	'iam.locations.workloadIdentityPools.removeAttestationRule':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.removeAttestationRule',
		),
	'iam.locations.workloadIdentityPools.setAttestationRules':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.setAttestationRules',
		),
	'iam.locations.workloadIdentityPools.setIamPolicy': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.setIamPolicy',
	),
	'iam.locations.workloadIdentityPools.testIamPermissions':
		googlecloudSchemaEntry(
			'iam.locations.workloadIdentityPools.testIamPermissions',
		),
	'iam.locations.workloadIdentityPools.undelete': googlecloudSchemaEntry(
		'iam.locations.workloadIdentityPools.undelete',
	),
	'iam.organizations.roles.create': googlecloudSchemaEntry(
		'iam.organizations.roles.create',
	),
	'iam.organizations.roles.delete': googlecloudSchemaEntry(
		'iam.organizations.roles.delete',
	),
	'iam.organizations.roles.get': googlecloudSchemaEntry(
		'iam.organizations.roles.get',
	),
	'iam.organizations.roles.list': googlecloudSchemaEntry(
		'iam.organizations.roles.list',
	),
	'iam.organizations.roles.patch': googlecloudSchemaEntry(
		'iam.organizations.roles.patch',
	),
	'iam.organizations.roles.undelete': googlecloudSchemaEntry(
		'iam.organizations.roles.undelete',
	),
	'iam.permissions.queryTestablePermissions': googlecloudSchemaEntry(
		'iam.permissions.queryTestablePermissions',
	),
	'iam.projects.roles.create': googlecloudSchemaEntry(
		'iam.projects.roles.create',
	),
	'iam.projects.roles.delete': googlecloudSchemaEntry(
		'iam.projects.roles.delete',
	),
	'iam.projects.roles.get': googlecloudSchemaEntry('iam.projects.roles.get'),
	'iam.projects.roles.list': googlecloudSchemaEntry('iam.projects.roles.list'),
	'iam.projects.roles.patch': googlecloudSchemaEntry(
		'iam.projects.roles.patch',
	),
	'iam.projects.roles.undelete': googlecloudSchemaEntry(
		'iam.projects.roles.undelete',
	),
	'iam.roles.get': googlecloudSchemaEntry('iam.roles.get'),
	'iam.roles.list': googlecloudSchemaEntry('iam.roles.list'),
	'iam.roles.queryGrantableRoles': googlecloudSchemaEntry(
		'iam.roles.queryGrantableRoles',
	),
	'iam.serviceAccounts.create': googlecloudSchemaEntry(
		'iam.serviceAccounts.create',
	),
	'iam.serviceAccounts.delete': googlecloudSchemaEntry(
		'iam.serviceAccounts.delete',
	),
	'iam.serviceAccounts.disable': googlecloudSchemaEntry(
		'iam.serviceAccounts.disable',
	),
	'iam.serviceAccounts.enable': googlecloudSchemaEntry(
		'iam.serviceAccounts.enable',
	),
	'iam.serviceAccounts.get': googlecloudSchemaEntry('iam.serviceAccounts.get'),
	'iam.serviceAccounts.getIamPolicy': googlecloudSchemaEntry(
		'iam.serviceAccounts.getIamPolicy',
	),
	'iam.serviceAccounts.keys.create': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.create',
	),
	'iam.serviceAccounts.keys.delete': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.delete',
	),
	'iam.serviceAccounts.keys.disable': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.disable',
	),
	'iam.serviceAccounts.keys.enable': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.enable',
	),
	'iam.serviceAccounts.keys.get': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.get',
	),
	'iam.serviceAccounts.keys.list': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.list',
	),
	'iam.serviceAccounts.keys.upload': googlecloudSchemaEntry(
		'iam.serviceAccounts.keys.upload',
	),
	'iam.serviceAccounts.list': googlecloudSchemaEntry(
		'iam.serviceAccounts.list',
	),
	'iam.serviceAccounts.patch': googlecloudSchemaEntry(
		'iam.serviceAccounts.patch',
	),
	'iam.serviceAccounts.setIamPolicy': googlecloudSchemaEntry(
		'iam.serviceAccounts.setIamPolicy',
	),
	'iam.serviceAccounts.signBlob': googlecloudSchemaEntry(
		'iam.serviceAccounts.signBlob',
	),
	'iam.serviceAccounts.signJwt': googlecloudSchemaEntry(
		'iam.serviceAccounts.signJwt',
	),
	'iam.serviceAccounts.testIamPermissions': googlecloudSchemaEntry(
		'iam.serviceAccounts.testIamPermissions',
	),
	'iam.serviceAccounts.undelete': googlecloudSchemaEntry(
		'iam.serviceAccounts.undelete',
	),
	'iam.serviceAccounts.update': googlecloudSchemaEntry(
		'iam.serviceAccounts.update',
	),
	'iamCredentials.locations.workforcePools.getAllowedLocations':
		googlecloudSchemaEntry(
			'iamCredentials.locations.workforcePools.getAllowedLocations',
		),
	'iamCredentials.locations.workloadIdentityPools.getAllowedLocations':
		googlecloudSchemaEntry(
			'iamCredentials.locations.workloadIdentityPools.getAllowedLocations',
		),
	'iamCredentials.serviceAccounts.generateAccessToken': googlecloudSchemaEntry(
		'iamCredentials.serviceAccounts.generateAccessToken',
	),
	'iamCredentials.serviceAccounts.generateIdToken': googlecloudSchemaEntry(
		'iamCredentials.serviceAccounts.generateIdToken',
	),
	'iamCredentials.serviceAccounts.getAllowedLocations': googlecloudSchemaEntry(
		'iamCredentials.serviceAccounts.getAllowedLocations',
	),
	'iamCredentials.serviceAccounts.signBlob': googlecloudSchemaEntry(
		'iamCredentials.serviceAccounts.signBlob',
	),
	'iamCredentials.serviceAccounts.signJwt': googlecloudSchemaEntry(
		'iamCredentials.serviceAccounts.signJwt',
	),
	'logging.entries.copy': googlecloudSchemaEntry('logging.entries.copy'),
	'logging.entries.list': googlecloudSchemaEntry('logging.entries.list'),
	'logging.entries.write': googlecloudSchemaEntry('logging.entries.write'),
	'logging.exclusions.create': googlecloudSchemaEntry(
		'logging.exclusions.create',
	),
	'logging.exclusions.delete': googlecloudSchemaEntry(
		'logging.exclusions.delete',
	),
	'logging.exclusions.get': googlecloudSchemaEntry('logging.exclusions.get'),
	'logging.exclusions.list': googlecloudSchemaEntry('logging.exclusions.list'),
	'logging.exclusions.patch': googlecloudSchemaEntry(
		'logging.exclusions.patch',
	),
	'logging.getCmekSettings': googlecloudSchemaEntry('logging.getCmekSettings'),
	'logging.getSettings': googlecloudSchemaEntry('logging.getSettings'),
	'logging.locations.buckets.create': googlecloudSchemaEntry(
		'logging.locations.buckets.create',
	),
	'logging.locations.buckets.createAsync': googlecloudSchemaEntry(
		'logging.locations.buckets.createAsync',
	),
	'logging.locations.buckets.delete': googlecloudSchemaEntry(
		'logging.locations.buckets.delete',
	),
	'logging.locations.buckets.get': googlecloudSchemaEntry(
		'logging.locations.buckets.get',
	),
	'logging.locations.buckets.links.create': googlecloudSchemaEntry(
		'logging.locations.buckets.links.create',
	),
	'logging.locations.buckets.links.delete': googlecloudSchemaEntry(
		'logging.locations.buckets.links.delete',
	),
	'logging.locations.buckets.links.get': googlecloudSchemaEntry(
		'logging.locations.buckets.links.get',
	),
	'logging.locations.buckets.links.list': googlecloudSchemaEntry(
		'logging.locations.buckets.links.list',
	),
	'logging.locations.buckets.list': googlecloudSchemaEntry(
		'logging.locations.buckets.list',
	),
	'logging.locations.buckets.patch': googlecloudSchemaEntry(
		'logging.locations.buckets.patch',
	),
	'logging.locations.buckets.undelete': googlecloudSchemaEntry(
		'logging.locations.buckets.undelete',
	),
	'logging.locations.buckets.updateAsync': googlecloudSchemaEntry(
		'logging.locations.buckets.updateAsync',
	),
	'logging.locations.buckets.views.create': googlecloudSchemaEntry(
		'logging.locations.buckets.views.create',
	),
	'logging.locations.buckets.views.delete': googlecloudSchemaEntry(
		'logging.locations.buckets.views.delete',
	),
	'logging.locations.buckets.views.get': googlecloudSchemaEntry(
		'logging.locations.buckets.views.get',
	),
	'logging.locations.buckets.views.getIamPolicy': googlecloudSchemaEntry(
		'logging.locations.buckets.views.getIamPolicy',
	),
	'logging.locations.buckets.views.list': googlecloudSchemaEntry(
		'logging.locations.buckets.views.list',
	),
	'logging.locations.buckets.views.patch': googlecloudSchemaEntry(
		'logging.locations.buckets.views.patch',
	),
	'logging.locations.buckets.views.setIamPolicy': googlecloudSchemaEntry(
		'logging.locations.buckets.views.setIamPolicy',
	),
	'logging.locations.buckets.views.testIamPermissions': googlecloudSchemaEntry(
		'logging.locations.buckets.views.testIamPermissions',
	),
	'logging.locations.get': googlecloudSchemaEntry('logging.locations.get'),
	'logging.locations.list': googlecloudSchemaEntry('logging.locations.list'),
	'logging.locations.operations.cancel': googlecloudSchemaEntry(
		'logging.locations.operations.cancel',
	),
	'logging.locations.operations.get': googlecloudSchemaEntry(
		'logging.locations.operations.get',
	),
	'logging.locations.operations.list': googlecloudSchemaEntry(
		'logging.locations.operations.list',
	),
	'logging.logs.delete': googlecloudSchemaEntry('logging.logs.delete'),
	'logging.logs.list': googlecloudSchemaEntry('logging.logs.list'),
	'logging.metrics.create': googlecloudSchemaEntry('logging.metrics.create'),
	'logging.metrics.delete': googlecloudSchemaEntry('logging.metrics.delete'),
	'logging.metrics.get': googlecloudSchemaEntry('logging.metrics.get'),
	'logging.metrics.list': googlecloudSchemaEntry('logging.metrics.list'),
	'logging.metrics.update': googlecloudSchemaEntry('logging.metrics.update'),
	'logging.monitoredResourceDescriptors.list': googlecloudSchemaEntry(
		'logging.monitoredResourceDescriptors.list',
	),
	'logging.sinks.create': googlecloudSchemaEntry('logging.sinks.create'),
	'logging.sinks.delete': googlecloudSchemaEntry('logging.sinks.delete'),
	'logging.sinks.get': googlecloudSchemaEntry('logging.sinks.get'),
	'logging.sinks.list': googlecloudSchemaEntry('logging.sinks.list'),
	'logging.sinks.update': googlecloudSchemaEntry('logging.sinks.update'),
	'logging.updateCmekSettings': googlecloudSchemaEntry(
		'logging.updateCmekSettings',
	),
	'logging.updateSettings': googlecloudSchemaEntry('logging.updateSettings'),
	'monitoring.alertPolicies.create': googlecloudSchemaEntry(
		'monitoring.alertPolicies.create',
	),
	'monitoring.alertPolicies.delete': googlecloudSchemaEntry(
		'monitoring.alertPolicies.delete',
	),
	'monitoring.alertPolicies.get': googlecloudSchemaEntry(
		'monitoring.alertPolicies.get',
	),
	'monitoring.alertPolicies.list': googlecloudSchemaEntry(
		'monitoring.alertPolicies.list',
	),
	'monitoring.alertPolicies.patch': googlecloudSchemaEntry(
		'monitoring.alertPolicies.patch',
	),
	'monitoring.alerts.get': googlecloudSchemaEntry('monitoring.alerts.get'),
	'monitoring.alerts.list': googlecloudSchemaEntry('monitoring.alerts.list'),
	'monitoring.groups.create': googlecloudSchemaEntry(
		'monitoring.groups.create',
	),
	'monitoring.groups.delete': googlecloudSchemaEntry(
		'monitoring.groups.delete',
	),
	'monitoring.groups.get': googlecloudSchemaEntry('monitoring.groups.get'),
	'monitoring.groups.list': googlecloudSchemaEntry('monitoring.groups.list'),
	'monitoring.groups.members.list': googlecloudSchemaEntry(
		'monitoring.groups.members.list',
	),
	'monitoring.groups.update': googlecloudSchemaEntry(
		'monitoring.groups.update',
	),
	'monitoring.metricDescriptors.create': googlecloudSchemaEntry(
		'monitoring.metricDescriptors.create',
	),
	'monitoring.metricDescriptors.delete': googlecloudSchemaEntry(
		'monitoring.metricDescriptors.delete',
	),
	'monitoring.metricDescriptors.get': googlecloudSchemaEntry(
		'monitoring.metricDescriptors.get',
	),
	'monitoring.metricDescriptors.list': googlecloudSchemaEntry(
		'monitoring.metricDescriptors.list',
	),
	'monitoring.monitoredResourceDescriptors.get': googlecloudSchemaEntry(
		'monitoring.monitoredResourceDescriptors.get',
	),
	'monitoring.monitoredResourceDescriptors.list': googlecloudSchemaEntry(
		'monitoring.monitoredResourceDescriptors.list',
	),
	'monitoring.notificationChannelDescriptors.get': googlecloudSchemaEntry(
		'monitoring.notificationChannelDescriptors.get',
	),
	'monitoring.notificationChannelDescriptors.list': googlecloudSchemaEntry(
		'monitoring.notificationChannelDescriptors.list',
	),
	'monitoring.notificationChannels.create': googlecloudSchemaEntry(
		'monitoring.notificationChannels.create',
	),
	'monitoring.notificationChannels.delete': googlecloudSchemaEntry(
		'monitoring.notificationChannels.delete',
	),
	'monitoring.notificationChannels.get': googlecloudSchemaEntry(
		'monitoring.notificationChannels.get',
	),
	'monitoring.notificationChannels.getVerificationCode': googlecloudSchemaEntry(
		'monitoring.notificationChannels.getVerificationCode',
	),
	'monitoring.notificationChannels.list': googlecloudSchemaEntry(
		'monitoring.notificationChannels.list',
	),
	'monitoring.notificationChannels.patch': googlecloudSchemaEntry(
		'monitoring.notificationChannels.patch',
	),
	'monitoring.notificationChannels.sendVerificationCode':
		googlecloudSchemaEntry(
			'monitoring.notificationChannels.sendVerificationCode',
		),
	'monitoring.notificationChannels.verify': googlecloudSchemaEntry(
		'monitoring.notificationChannels.verify',
	),
	'monitoring.services.create': googlecloudSchemaEntry(
		'monitoring.services.create',
	),
	'monitoring.services.delete': googlecloudSchemaEntry(
		'monitoring.services.delete',
	),
	'monitoring.services.get': googlecloudSchemaEntry('monitoring.services.get'),
	'monitoring.services.list': googlecloudSchemaEntry(
		'monitoring.services.list',
	),
	'monitoring.services.patch': googlecloudSchemaEntry(
		'monitoring.services.patch',
	),
	'monitoring.services.serviceLevelObjectives.create': googlecloudSchemaEntry(
		'monitoring.services.serviceLevelObjectives.create',
	),
	'monitoring.services.serviceLevelObjectives.delete': googlecloudSchemaEntry(
		'monitoring.services.serviceLevelObjectives.delete',
	),
	'monitoring.services.serviceLevelObjectives.get': googlecloudSchemaEntry(
		'monitoring.services.serviceLevelObjectives.get',
	),
	'monitoring.services.serviceLevelObjectives.list': googlecloudSchemaEntry(
		'monitoring.services.serviceLevelObjectives.list',
	),
	'monitoring.services.serviceLevelObjectives.patch': googlecloudSchemaEntry(
		'monitoring.services.serviceLevelObjectives.patch',
	),
	'monitoring.snoozes.create': googlecloudSchemaEntry(
		'monitoring.snoozes.create',
	),
	'monitoring.snoozes.get': googlecloudSchemaEntry('monitoring.snoozes.get'),
	'monitoring.snoozes.list': googlecloudSchemaEntry('monitoring.snoozes.list'),
	'monitoring.snoozes.patch': googlecloudSchemaEntry(
		'monitoring.snoozes.patch',
	),
	'monitoring.timeSeries.create': googlecloudSchemaEntry(
		'monitoring.timeSeries.create',
	),
	'monitoring.timeSeries.createService': googlecloudSchemaEntry(
		'monitoring.timeSeries.createService',
	),
	'monitoring.timeSeries.list': googlecloudSchemaEntry(
		'monitoring.timeSeries.list',
	),
	'monitoring.timeSeries.query': googlecloudSchemaEntry(
		'monitoring.timeSeries.query',
	),
	'monitoring.uptimeCheckConfigs.create': googlecloudSchemaEntry(
		'monitoring.uptimeCheckConfigs.create',
	),
	'monitoring.uptimeCheckConfigs.delete': googlecloudSchemaEntry(
		'monitoring.uptimeCheckConfigs.delete',
	),
	'monitoring.uptimeCheckConfigs.get': googlecloudSchemaEntry(
		'monitoring.uptimeCheckConfigs.get',
	),
	'monitoring.uptimeCheckConfigs.list': googlecloudSchemaEntry(
		'monitoring.uptimeCheckConfigs.list',
	),
	'monitoring.uptimeCheckConfigs.patch': googlecloudSchemaEntry(
		'monitoring.uptimeCheckConfigs.patch',
	),
	'monitoring.uptimeCheckIps.list': googlecloudSchemaEntry(
		'monitoring.uptimeCheckIps.list',
	),
	'pubsub.schemas.commit': googlecloudSchemaEntry('pubsub.schemas.commit'),
	'pubsub.schemas.create': googlecloudSchemaEntry('pubsub.schemas.create'),
	'pubsub.schemas.delete': googlecloudSchemaEntry('pubsub.schemas.delete'),
	'pubsub.schemas.deleteRevision': googlecloudSchemaEntry(
		'pubsub.schemas.deleteRevision',
	),
	'pubsub.schemas.get': googlecloudSchemaEntry('pubsub.schemas.get'),
	'pubsub.schemas.getIamPolicy': googlecloudSchemaEntry(
		'pubsub.schemas.getIamPolicy',
	),
	'pubsub.schemas.list': googlecloudSchemaEntry('pubsub.schemas.list'),
	'pubsub.schemas.listRevisions': googlecloudSchemaEntry(
		'pubsub.schemas.listRevisions',
	),
	'pubsub.schemas.rollback': googlecloudSchemaEntry('pubsub.schemas.rollback'),
	'pubsub.schemas.setIamPolicy': googlecloudSchemaEntry(
		'pubsub.schemas.setIamPolicy',
	),
	'pubsub.schemas.testIamPermissions': googlecloudSchemaEntry(
		'pubsub.schemas.testIamPermissions',
	),
	'pubsub.schemas.validate': googlecloudSchemaEntry('pubsub.schemas.validate'),
	'pubsub.schemas.validateMessage': googlecloudSchemaEntry(
		'pubsub.schemas.validateMessage',
	),
	'pubsub.snapshots.create': googlecloudSchemaEntry('pubsub.snapshots.create'),
	'pubsub.snapshots.delete': googlecloudSchemaEntry('pubsub.snapshots.delete'),
	'pubsub.snapshots.get': googlecloudSchemaEntry('pubsub.snapshots.get'),
	'pubsub.snapshots.getIamPolicy': googlecloudSchemaEntry(
		'pubsub.snapshots.getIamPolicy',
	),
	'pubsub.snapshots.list': googlecloudSchemaEntry('pubsub.snapshots.list'),
	'pubsub.snapshots.patch': googlecloudSchemaEntry('pubsub.snapshots.patch'),
	'pubsub.snapshots.setIamPolicy': googlecloudSchemaEntry(
		'pubsub.snapshots.setIamPolicy',
	),
	'pubsub.snapshots.testIamPermissions': googlecloudSchemaEntry(
		'pubsub.snapshots.testIamPermissions',
	),
	'pubsub.subscriptions.acknowledge': googlecloudSchemaEntry(
		'pubsub.subscriptions.acknowledge',
	),
	'pubsub.subscriptions.create': googlecloudSchemaEntry(
		'pubsub.subscriptions.create',
	),
	'pubsub.subscriptions.delete': googlecloudSchemaEntry(
		'pubsub.subscriptions.delete',
	),
	'pubsub.subscriptions.detach': googlecloudSchemaEntry(
		'pubsub.subscriptions.detach',
	),
	'pubsub.subscriptions.get': googlecloudSchemaEntry(
		'pubsub.subscriptions.get',
	),
	'pubsub.subscriptions.getIamPolicy': googlecloudSchemaEntry(
		'pubsub.subscriptions.getIamPolicy',
	),
	'pubsub.subscriptions.list': googlecloudSchemaEntry(
		'pubsub.subscriptions.list',
	),
	'pubsub.subscriptions.modifyAckDeadline': googlecloudSchemaEntry(
		'pubsub.subscriptions.modifyAckDeadline',
	),
	'pubsub.subscriptions.modifyPushConfig': googlecloudSchemaEntry(
		'pubsub.subscriptions.modifyPushConfig',
	),
	'pubsub.subscriptions.patch': googlecloudSchemaEntry(
		'pubsub.subscriptions.patch',
	),
	'pubsub.subscriptions.pull': googlecloudSchemaEntry(
		'pubsub.subscriptions.pull',
	),
	'pubsub.subscriptions.seek': googlecloudSchemaEntry(
		'pubsub.subscriptions.seek',
	),
	'pubsub.subscriptions.setIamPolicy': googlecloudSchemaEntry(
		'pubsub.subscriptions.setIamPolicy',
	),
	'pubsub.subscriptions.testIamPermissions': googlecloudSchemaEntry(
		'pubsub.subscriptions.testIamPermissions',
	),
	'pubsub.topics.create': googlecloudSchemaEntry('pubsub.topics.create'),
	'pubsub.topics.delete': googlecloudSchemaEntry('pubsub.topics.delete'),
	'pubsub.topics.get': googlecloudSchemaEntry('pubsub.topics.get'),
	'pubsub.topics.getIamPolicy': googlecloudSchemaEntry(
		'pubsub.topics.getIamPolicy',
	),
	'pubsub.topics.list': googlecloudSchemaEntry('pubsub.topics.list'),
	'pubsub.topics.patch': googlecloudSchemaEntry('pubsub.topics.patch'),
	'pubsub.topics.publish': googlecloudSchemaEntry('pubsub.topics.publish'),
	'pubsub.topics.setIamPolicy': googlecloudSchemaEntry(
		'pubsub.topics.setIamPolicy',
	),
	'pubsub.topics.snapshots.list': googlecloudSchemaEntry(
		'pubsub.topics.snapshots.list',
	),
	'pubsub.topics.subscriptions.list': googlecloudSchemaEntry(
		'pubsub.topics.subscriptions.list',
	),
	'pubsub.topics.testIamPermissions': googlecloudSchemaEntry(
		'pubsub.topics.testIamPermissions',
	),
	'resourceManager.capabilityConfigs.create': googlecloudSchemaEntry(
		'resourceManager.capabilityConfigs.create',
	),
	'resourceManager.capabilityConfigs.delete': googlecloudSchemaEntry(
		'resourceManager.capabilityConfigs.delete',
	),
	'resourceManager.capabilityConfigs.get': googlecloudSchemaEntry(
		'resourceManager.capabilityConfigs.get',
	),
	'resourceManager.capabilityConfigs.list': googlecloudSchemaEntry(
		'resourceManager.capabilityConfigs.list',
	),
	'resourceManager.capabilityConfigs.patch': googlecloudSchemaEntry(
		'resourceManager.capabilityConfigs.patch',
	),
	'resourceManager.effectiveTags.list': googlecloudSchemaEntry(
		'resourceManager.effectiveTags.list',
	),
	'resourceManager.fetchResourceSemantics': googlecloudSchemaEntry(
		'resourceManager.fetchResourceSemantics',
	),
	'resourceManager.folders.boundaries.create': googlecloudSchemaEntry(
		'resourceManager.folders.boundaries.create',
	),
	'resourceManager.folders.boundaries.delete': googlecloudSchemaEntry(
		'resourceManager.folders.boundaries.delete',
	),
	'resourceManager.folders.boundaries.get': googlecloudSchemaEntry(
		'resourceManager.folders.boundaries.get',
	),
	'resourceManager.folders.boundaries.list': googlecloudSchemaEntry(
		'resourceManager.folders.boundaries.list',
	),
	'resourceManager.folders.boundaries.patch': googlecloudSchemaEntry(
		'resourceManager.folders.boundaries.patch',
	),
	'resourceManager.folders.capabilities.get': googlecloudSchemaEntry(
		'resourceManager.folders.capabilities.get',
	),
	'resourceManager.folders.capabilities.patch': googlecloudSchemaEntry(
		'resourceManager.folders.capabilities.patch',
	),
	'resourceManager.folders.capabilityConfigs.create': googlecloudSchemaEntry(
		'resourceManager.folders.capabilityConfigs.create',
	),
	'resourceManager.folders.capabilityConfigs.delete': googlecloudSchemaEntry(
		'resourceManager.folders.capabilityConfigs.delete',
	),
	'resourceManager.folders.capabilityConfigs.get': googlecloudSchemaEntry(
		'resourceManager.folders.capabilityConfigs.get',
	),
	'resourceManager.folders.capabilityConfigs.list': googlecloudSchemaEntry(
		'resourceManager.folders.capabilityConfigs.list',
	),
	'resourceManager.folders.capabilityConfigs.patch': googlecloudSchemaEntry(
		'resourceManager.folders.capabilityConfigs.patch',
	),
	'resourceManager.folders.create': googlecloudSchemaEntry(
		'resourceManager.folders.create',
	),
	'resourceManager.folders.delete': googlecloudSchemaEntry(
		'resourceManager.folders.delete',
	),
	'resourceManager.folders.get': googlecloudSchemaEntry(
		'resourceManager.folders.get',
	),
	'resourceManager.folders.getBoundaryConfig': googlecloudSchemaEntry(
		'resourceManager.folders.getBoundaryConfig',
	),
	'resourceManager.folders.getIamPolicy': googlecloudSchemaEntry(
		'resourceManager.folders.getIamPolicy',
	),
	'resourceManager.folders.list': googlecloudSchemaEntry(
		'resourceManager.folders.list',
	),
	'resourceManager.folders.move': googlecloudSchemaEntry(
		'resourceManager.folders.move',
	),
	'resourceManager.folders.patch': googlecloudSchemaEntry(
		'resourceManager.folders.patch',
	),
	'resourceManager.folders.search': googlecloudSchemaEntry(
		'resourceManager.folders.search',
	),
	'resourceManager.folders.setIamPolicy': googlecloudSchemaEntry(
		'resourceManager.folders.setIamPolicy',
	),
	'resourceManager.folders.testIamPermissions': googlecloudSchemaEntry(
		'resourceManager.folders.testIamPermissions',
	),
	'resourceManager.folders.undelete': googlecloudSchemaEntry(
		'resourceManager.folders.undelete',
	),
	'resourceManager.folders.updateBoundaryConfig': googlecloudSchemaEntry(
		'resourceManager.folders.updateBoundaryConfig',
	),
	'resourceManager.liens.create': googlecloudSchemaEntry(
		'resourceManager.liens.create',
	),
	'resourceManager.liens.delete': googlecloudSchemaEntry(
		'resourceManager.liens.delete',
	),
	'resourceManager.liens.get': googlecloudSchemaEntry(
		'resourceManager.liens.get',
	),
	'resourceManager.liens.list': googlecloudSchemaEntry(
		'resourceManager.liens.list',
	),
	'resourceManager.locations.effectiveTagBindingCollections.get':
		googlecloudSchemaEntry(
			'resourceManager.locations.effectiveTagBindingCollections.get',
		),
	'resourceManager.locations.tagBindingCollections.get': googlecloudSchemaEntry(
		'resourceManager.locations.tagBindingCollections.get',
	),
	'resourceManager.locations.tagBindingCollections.patch':
		googlecloudSchemaEntry(
			'resourceManager.locations.tagBindingCollections.patch',
		),
	'resourceManager.operations.get': googlecloudSchemaEntry(
		'resourceManager.operations.get',
	),
	'resourceManager.organizations.boundaries.create': googlecloudSchemaEntry(
		'resourceManager.organizations.boundaries.create',
	),
	'resourceManager.organizations.boundaries.delete': googlecloudSchemaEntry(
		'resourceManager.organizations.boundaries.delete',
	),
	'resourceManager.organizations.boundaries.get': googlecloudSchemaEntry(
		'resourceManager.organizations.boundaries.get',
	),
	'resourceManager.organizations.boundaries.list': googlecloudSchemaEntry(
		'resourceManager.organizations.boundaries.list',
	),
	'resourceManager.organizations.boundaries.patch': googlecloudSchemaEntry(
		'resourceManager.organizations.boundaries.patch',
	),
	'resourceManager.organizations.capabilityConfigs.create':
		googlecloudSchemaEntry(
			'resourceManager.organizations.capabilityConfigs.create',
		),
	'resourceManager.organizations.capabilityConfigs.delete':
		googlecloudSchemaEntry(
			'resourceManager.organizations.capabilityConfigs.delete',
		),
	'resourceManager.organizations.capabilityConfigs.get': googlecloudSchemaEntry(
		'resourceManager.organizations.capabilityConfigs.get',
	),
	'resourceManager.organizations.capabilityConfigs.list':
		googlecloudSchemaEntry(
			'resourceManager.organizations.capabilityConfigs.list',
		),
	'resourceManager.organizations.capabilityConfigs.patch':
		googlecloudSchemaEntry(
			'resourceManager.organizations.capabilityConfigs.patch',
		),
	'resourceManager.organizations.get': googlecloudSchemaEntry(
		'resourceManager.organizations.get',
	),
	'resourceManager.organizations.getBoundaryConfig': googlecloudSchemaEntry(
		'resourceManager.organizations.getBoundaryConfig',
	),
	'resourceManager.organizations.getIamPolicy': googlecloudSchemaEntry(
		'resourceManager.organizations.getIamPolicy',
	),
	'resourceManager.organizations.search': googlecloudSchemaEntry(
		'resourceManager.organizations.search',
	),
	'resourceManager.organizations.setIamPolicy': googlecloudSchemaEntry(
		'resourceManager.organizations.setIamPolicy',
	),
	'resourceManager.organizations.testIamPermissions': googlecloudSchemaEntry(
		'resourceManager.organizations.testIamPermissions',
	),
	'resourceManager.organizations.updateBoundaryConfig': googlecloudSchemaEntry(
		'resourceManager.organizations.updateBoundaryConfig',
	),
	'resourceManager.projects.create': googlecloudSchemaEntry(
		'resourceManager.projects.create',
	),
	'resourceManager.projects.delete': googlecloudSchemaEntry(
		'resourceManager.projects.delete',
	),
	'resourceManager.projects.get': googlecloudSchemaEntry(
		'resourceManager.projects.get',
	),
	'resourceManager.projects.getIamPolicy': googlecloudSchemaEntry(
		'resourceManager.projects.getIamPolicy',
	),
	'resourceManager.projects.list': googlecloudSchemaEntry(
		'resourceManager.projects.list',
	),
	'resourceManager.projects.move': googlecloudSchemaEntry(
		'resourceManager.projects.move',
	),
	'resourceManager.projects.patch': googlecloudSchemaEntry(
		'resourceManager.projects.patch',
	),
	'resourceManager.projects.search': googlecloudSchemaEntry(
		'resourceManager.projects.search',
	),
	'resourceManager.projects.setIamPolicy': googlecloudSchemaEntry(
		'resourceManager.projects.setIamPolicy',
	),
	'resourceManager.projects.testIamPermissions': googlecloudSchemaEntry(
		'resourceManager.projects.testIamPermissions',
	),
	'resourceManager.projects.undelete': googlecloudSchemaEntry(
		'resourceManager.projects.undelete',
	),
	'resourceManager.tagBindings.create': googlecloudSchemaEntry(
		'resourceManager.tagBindings.create',
	),
	'resourceManager.tagBindings.delete': googlecloudSchemaEntry(
		'resourceManager.tagBindings.delete',
	),
	'resourceManager.tagBindings.list': googlecloudSchemaEntry(
		'resourceManager.tagBindings.list',
	),
	'resourceManager.tagKeys.create': googlecloudSchemaEntry(
		'resourceManager.tagKeys.create',
	),
	'resourceManager.tagKeys.delete': googlecloudSchemaEntry(
		'resourceManager.tagKeys.delete',
	),
	'resourceManager.tagKeys.get': googlecloudSchemaEntry(
		'resourceManager.tagKeys.get',
	),
	'resourceManager.tagKeys.getIamPolicy': googlecloudSchemaEntry(
		'resourceManager.tagKeys.getIamPolicy',
	),
	'resourceManager.tagKeys.getNamespaced': googlecloudSchemaEntry(
		'resourceManager.tagKeys.getNamespaced',
	),
	'resourceManager.tagKeys.list': googlecloudSchemaEntry(
		'resourceManager.tagKeys.list',
	),
	'resourceManager.tagKeys.patch': googlecloudSchemaEntry(
		'resourceManager.tagKeys.patch',
	),
	'resourceManager.tagKeys.setIamPolicy': googlecloudSchemaEntry(
		'resourceManager.tagKeys.setIamPolicy',
	),
	'resourceManager.tagKeys.testIamPermissions': googlecloudSchemaEntry(
		'resourceManager.tagKeys.testIamPermissions',
	),
	'resourceManager.tagValues.create': googlecloudSchemaEntry(
		'resourceManager.tagValues.create',
	),
	'resourceManager.tagValues.delete': googlecloudSchemaEntry(
		'resourceManager.tagValues.delete',
	),
	'resourceManager.tagValues.get': googlecloudSchemaEntry(
		'resourceManager.tagValues.get',
	),
	'resourceManager.tagValues.getIamPolicy': googlecloudSchemaEntry(
		'resourceManager.tagValues.getIamPolicy',
	),
	'resourceManager.tagValues.getNamespaced': googlecloudSchemaEntry(
		'resourceManager.tagValues.getNamespaced',
	),
	'resourceManager.tagValues.list': googlecloudSchemaEntry(
		'resourceManager.tagValues.list',
	),
	'resourceManager.tagValues.patch': googlecloudSchemaEntry(
		'resourceManager.tagValues.patch',
	),
	'resourceManager.tagValues.setIamPolicy': googlecloudSchemaEntry(
		'resourceManager.tagValues.setIamPolicy',
	),
	'resourceManager.tagValues.tagHolds.create': googlecloudSchemaEntry(
		'resourceManager.tagValues.tagHolds.create',
	),
	'resourceManager.tagValues.tagHolds.delete': googlecloudSchemaEntry(
		'resourceManager.tagValues.tagHolds.delete',
	),
	'resourceManager.tagValues.tagHolds.list': googlecloudSchemaEntry(
		'resourceManager.tagValues.tagHolds.list',
	),
	'resourceManager.tagValues.testIamPermissions': googlecloudSchemaEntry(
		'resourceManager.tagValues.testIamPermissions',
	),
	'run.locations.builds.submit': googlecloudSchemaEntry(
		'run.locations.builds.submit',
	),
	'run.locations.exportImage': googlecloudSchemaEntry(
		'run.locations.exportImage',
	),
	'run.locations.exportImageMetadata': googlecloudSchemaEntry(
		'run.locations.exportImageMetadata',
	),
	'run.locations.exportMetadata': googlecloudSchemaEntry(
		'run.locations.exportMetadata',
	),
	'run.locations.exportProjectMetadata': googlecloudSchemaEntry(
		'run.locations.exportProjectMetadata',
	),
	'run.locations.instances.create': googlecloudSchemaEntry(
		'run.locations.instances.create',
	),
	'run.locations.instances.delete': googlecloudSchemaEntry(
		'run.locations.instances.delete',
	),
	'run.locations.instances.get': googlecloudSchemaEntry(
		'run.locations.instances.get',
	),
	'run.locations.instances.getIamPolicy': googlecloudSchemaEntry(
		'run.locations.instances.getIamPolicy',
	),
	'run.locations.instances.list': googlecloudSchemaEntry(
		'run.locations.instances.list',
	),
	'run.locations.instances.patch': googlecloudSchemaEntry(
		'run.locations.instances.patch',
	),
	'run.locations.instances.setIamPolicy': googlecloudSchemaEntry(
		'run.locations.instances.setIamPolicy',
	),
	'run.locations.instances.start': googlecloudSchemaEntry(
		'run.locations.instances.start',
	),
	'run.locations.instances.stop': googlecloudSchemaEntry(
		'run.locations.instances.stop',
	),
	'run.locations.instances.testIamPermissions': googlecloudSchemaEntry(
		'run.locations.instances.testIamPermissions',
	),
	'run.locations.jobs.create': googlecloudSchemaEntry(
		'run.locations.jobs.create',
	),
	'run.locations.jobs.delete': googlecloudSchemaEntry(
		'run.locations.jobs.delete',
	),
	'run.locations.jobs.executions.cancel': googlecloudSchemaEntry(
		'run.locations.jobs.executions.cancel',
	),
	'run.locations.jobs.executions.delete': googlecloudSchemaEntry(
		'run.locations.jobs.executions.delete',
	),
	'run.locations.jobs.executions.exportStatus': googlecloudSchemaEntry(
		'run.locations.jobs.executions.exportStatus',
	),
	'run.locations.jobs.executions.get': googlecloudSchemaEntry(
		'run.locations.jobs.executions.get',
	),
	'run.locations.jobs.executions.list': googlecloudSchemaEntry(
		'run.locations.jobs.executions.list',
	),
	'run.locations.jobs.executions.tasks.get': googlecloudSchemaEntry(
		'run.locations.jobs.executions.tasks.get',
	),
	'run.locations.jobs.executions.tasks.list': googlecloudSchemaEntry(
		'run.locations.jobs.executions.tasks.list',
	),
	'run.locations.jobs.get': googlecloudSchemaEntry('run.locations.jobs.get'),
	'run.locations.jobs.getIamPolicy': googlecloudSchemaEntry(
		'run.locations.jobs.getIamPolicy',
	),
	'run.locations.jobs.list': googlecloudSchemaEntry('run.locations.jobs.list'),
	'run.locations.jobs.patch': googlecloudSchemaEntry(
		'run.locations.jobs.patch',
	),
	'run.locations.jobs.run': googlecloudSchemaEntry('run.locations.jobs.run'),
	'run.locations.jobs.setIamPolicy': googlecloudSchemaEntry(
		'run.locations.jobs.setIamPolicy',
	),
	'run.locations.jobs.testIamPermissions': googlecloudSchemaEntry(
		'run.locations.jobs.testIamPermissions',
	),
	'run.locations.operations.delete': googlecloudSchemaEntry(
		'run.locations.operations.delete',
	),
	'run.locations.operations.get': googlecloudSchemaEntry(
		'run.locations.operations.get',
	),
	'run.locations.operations.list': googlecloudSchemaEntry(
		'run.locations.operations.list',
	),
	'run.locations.operations.wait': googlecloudSchemaEntry(
		'run.locations.operations.wait',
	),
	'run.locations.services.create': googlecloudSchemaEntry(
		'run.locations.services.create',
	),
	'run.locations.services.delete': googlecloudSchemaEntry(
		'run.locations.services.delete',
	),
	'run.locations.services.get': googlecloudSchemaEntry(
		'run.locations.services.get',
	),
	'run.locations.services.getIamPolicy': googlecloudSchemaEntry(
		'run.locations.services.getIamPolicy',
	),
	'run.locations.services.list': googlecloudSchemaEntry(
		'run.locations.services.list',
	),
	'run.locations.services.patch': googlecloudSchemaEntry(
		'run.locations.services.patch',
	),
	'run.locations.services.revisions.delete': googlecloudSchemaEntry(
		'run.locations.services.revisions.delete',
	),
	'run.locations.services.revisions.exportStatus': googlecloudSchemaEntry(
		'run.locations.services.revisions.exportStatus',
	),
	'run.locations.services.revisions.get': googlecloudSchemaEntry(
		'run.locations.services.revisions.get',
	),
	'run.locations.services.revisions.list': googlecloudSchemaEntry(
		'run.locations.services.revisions.list',
	),
	'run.locations.services.setIamPolicy': googlecloudSchemaEntry(
		'run.locations.services.setIamPolicy',
	),
	'run.locations.services.testIamPermissions': googlecloudSchemaEntry(
		'run.locations.services.testIamPermissions',
	),
	'run.locations.sourceUploads.upload': googlecloudSchemaEntry(
		'run.locations.sourceUploads.upload',
	),
	'run.locations.workerPools.create': googlecloudSchemaEntry(
		'run.locations.workerPools.create',
	),
	'run.locations.workerPools.delete': googlecloudSchemaEntry(
		'run.locations.workerPools.delete',
	),
	'run.locations.workerPools.get': googlecloudSchemaEntry(
		'run.locations.workerPools.get',
	),
	'run.locations.workerPools.getIamPolicy': googlecloudSchemaEntry(
		'run.locations.workerPools.getIamPolicy',
	),
	'run.locations.workerPools.list': googlecloudSchemaEntry(
		'run.locations.workerPools.list',
	),
	'run.locations.workerPools.patch': googlecloudSchemaEntry(
		'run.locations.workerPools.patch',
	),
	'run.locations.workerPools.revisions.delete': googlecloudSchemaEntry(
		'run.locations.workerPools.revisions.delete',
	),
	'run.locations.workerPools.revisions.get': googlecloudSchemaEntry(
		'run.locations.workerPools.revisions.get',
	),
	'run.locations.workerPools.revisions.list': googlecloudSchemaEntry(
		'run.locations.workerPools.revisions.list',
	),
	'run.locations.workerPools.setIamPolicy': googlecloudSchemaEntry(
		'run.locations.workerPools.setIamPolicy',
	),
	'run.locations.workerPools.testIamPermissions': googlecloudSchemaEntry(
		'run.locations.workerPools.testIamPermissions',
	),
	'scheduler.locations.get': googlecloudSchemaEntry('scheduler.locations.get'),
	'scheduler.locations.getCmekConfig': googlecloudSchemaEntry(
		'scheduler.locations.getCmekConfig',
	),
	'scheduler.locations.jobs.create': googlecloudSchemaEntry(
		'scheduler.locations.jobs.create',
	),
	'scheduler.locations.jobs.delete': googlecloudSchemaEntry(
		'scheduler.locations.jobs.delete',
	),
	'scheduler.locations.jobs.get': googlecloudSchemaEntry(
		'scheduler.locations.jobs.get',
	),
	'scheduler.locations.jobs.list': googlecloudSchemaEntry(
		'scheduler.locations.jobs.list',
	),
	'scheduler.locations.jobs.patch': googlecloudSchemaEntry(
		'scheduler.locations.jobs.patch',
	),
	'scheduler.locations.jobs.pause': googlecloudSchemaEntry(
		'scheduler.locations.jobs.pause',
	),
	'scheduler.locations.jobs.resume': googlecloudSchemaEntry(
		'scheduler.locations.jobs.resume',
	),
	'scheduler.locations.jobs.run': googlecloudSchemaEntry(
		'scheduler.locations.jobs.run',
	),
	'scheduler.locations.list': googlecloudSchemaEntry(
		'scheduler.locations.list',
	),
	'scheduler.locations.operations.cancel': googlecloudSchemaEntry(
		'scheduler.locations.operations.cancel',
	),
	'scheduler.locations.operations.delete': googlecloudSchemaEntry(
		'scheduler.locations.operations.delete',
	),
	'scheduler.locations.operations.get': googlecloudSchemaEntry(
		'scheduler.locations.operations.get',
	),
	'scheduler.locations.operations.list': googlecloudSchemaEntry(
		'scheduler.locations.operations.list',
	),
	'scheduler.locations.updateCmekConfig': googlecloudSchemaEntry(
		'scheduler.locations.updateCmekConfig',
	),
	'secretManager.locations.get': googlecloudSchemaEntry(
		'secretManager.locations.get',
	),
	'secretManager.locations.list': googlecloudSchemaEntry(
		'secretManager.locations.list',
	),
	'secretManager.locations.secrets.addVersion': googlecloudSchemaEntry(
		'secretManager.locations.secrets.addVersion',
	),
	'secretManager.locations.secrets.create': googlecloudSchemaEntry(
		'secretManager.locations.secrets.create',
	),
	'secretManager.locations.secrets.delete': googlecloudSchemaEntry(
		'secretManager.locations.secrets.delete',
	),
	'secretManager.locations.secrets.enableManagedRotation':
		googlecloudSchemaEntry(
			'secretManager.locations.secrets.enableManagedRotation',
		),
	'secretManager.locations.secrets.get': googlecloudSchemaEntry(
		'secretManager.locations.secrets.get',
	),
	'secretManager.locations.secrets.getIamPolicy': googlecloudSchemaEntry(
		'secretManager.locations.secrets.getIamPolicy',
	),
	'secretManager.locations.secrets.list': googlecloudSchemaEntry(
		'secretManager.locations.secrets.list',
	),
	'secretManager.locations.secrets.patch': googlecloudSchemaEntry(
		'secretManager.locations.secrets.patch',
	),
	'secretManager.locations.secrets.rotateSecret': googlecloudSchemaEntry(
		'secretManager.locations.secrets.rotateSecret',
	),
	'secretManager.locations.secrets.setIamPolicy': googlecloudSchemaEntry(
		'secretManager.locations.secrets.setIamPolicy',
	),
	'secretManager.locations.secrets.testIamPermissions': googlecloudSchemaEntry(
		'secretManager.locations.secrets.testIamPermissions',
	),
	'secretManager.locations.secrets.versions.access': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.access',
	),
	'secretManager.locations.secrets.versions.destroy': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.destroy',
	),
	'secretManager.locations.secrets.versions.disable': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.disable',
	),
	'secretManager.locations.secrets.versions.enable': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.enable',
	),
	'secretManager.locations.secrets.versions.get': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.get',
	),
	'secretManager.locations.secrets.versions.list': googlecloudSchemaEntry(
		'secretManager.locations.secrets.versions.list',
	),
	'secretManager.secrets.addVersion': googlecloudSchemaEntry(
		'secretManager.secrets.addVersion',
	),
	'secretManager.secrets.create': googlecloudSchemaEntry(
		'secretManager.secrets.create',
	),
	'secretManager.secrets.delete': googlecloudSchemaEntry(
		'secretManager.secrets.delete',
	),
	'secretManager.secrets.enableManagedRotation': googlecloudSchemaEntry(
		'secretManager.secrets.enableManagedRotation',
	),
	'secretManager.secrets.get': googlecloudSchemaEntry(
		'secretManager.secrets.get',
	),
	'secretManager.secrets.getIamPolicy': googlecloudSchemaEntry(
		'secretManager.secrets.getIamPolicy',
	),
	'secretManager.secrets.list': googlecloudSchemaEntry(
		'secretManager.secrets.list',
	),
	'secretManager.secrets.patch': googlecloudSchemaEntry(
		'secretManager.secrets.patch',
	),
	'secretManager.secrets.rotateSecret': googlecloudSchemaEntry(
		'secretManager.secrets.rotateSecret',
	),
	'secretManager.secrets.setIamPolicy': googlecloudSchemaEntry(
		'secretManager.secrets.setIamPolicy',
	),
	'secretManager.secrets.testIamPermissions': googlecloudSchemaEntry(
		'secretManager.secrets.testIamPermissions',
	),
	'secretManager.secrets.versions.access': googlecloudSchemaEntry(
		'secretManager.secrets.versions.access',
	),
	'secretManager.secrets.versions.destroy': googlecloudSchemaEntry(
		'secretManager.secrets.versions.destroy',
	),
	'secretManager.secrets.versions.disable': googlecloudSchemaEntry(
		'secretManager.secrets.versions.disable',
	),
	'secretManager.secrets.versions.enable': googlecloudSchemaEntry(
		'secretManager.secrets.versions.enable',
	),
	'secretManager.secrets.versions.get': googlecloudSchemaEntry(
		'secretManager.secrets.versions.get',
	),
	'secretManager.secrets.versions.list': googlecloudSchemaEntry(
		'secretManager.secrets.versions.list',
	),
	'serviceUsage.operations.cancel': googlecloudSchemaEntry(
		'serviceUsage.operations.cancel',
	),
	'serviceUsage.operations.delete': googlecloudSchemaEntry(
		'serviceUsage.operations.delete',
	),
	'serviceUsage.operations.get': googlecloudSchemaEntry(
		'serviceUsage.operations.get',
	),
	'serviceUsage.operations.list': googlecloudSchemaEntry(
		'serviceUsage.operations.list',
	),
	'serviceUsage.services.batchEnable': googlecloudSchemaEntry(
		'serviceUsage.services.batchEnable',
	),
	'serviceUsage.services.batchGet': googlecloudSchemaEntry(
		'serviceUsage.services.batchGet',
	),
	'serviceUsage.services.disable': googlecloudSchemaEntry(
		'serviceUsage.services.disable',
	),
	'serviceUsage.services.enable': googlecloudSchemaEntry(
		'serviceUsage.services.enable',
	),
	'serviceUsage.services.get': googlecloudSchemaEntry(
		'serviceUsage.services.get',
	),
	'serviceUsage.services.list': googlecloudSchemaEntry(
		'serviceUsage.services.list',
	),
	'sql.backupRuns.delete': googlecloudSchemaEntry('sql.backupRuns.delete'),
	'sql.backupRuns.get': googlecloudSchemaEntry('sql.backupRuns.get'),
	'sql.backupRuns.insert': googlecloudSchemaEntry('sql.backupRuns.insert'),
	'sql.backupRuns.list': googlecloudSchemaEntry('sql.backupRuns.list'),
	'sql.backups.createBackup': googlecloudSchemaEntry(
		'sql.backups.createBackup',
	),
	'sql.backups.deleteBackup': googlecloudSchemaEntry(
		'sql.backups.deleteBackup',
	),
	'sql.backups.getBackup': googlecloudSchemaEntry('sql.backups.getBackup'),
	'sql.backups.listBackups': googlecloudSchemaEntry('sql.backups.listBackups'),
	'sql.backups.updateBackup': googlecloudSchemaEntry(
		'sql.backups.updateBackup',
	),
	'sql.blueGreenDeployments.create': googlecloudSchemaEntry(
		'sql.blueGreenDeployments.create',
	),
	'sql.blueGreenDeployments.delete': googlecloudSchemaEntry(
		'sql.blueGreenDeployments.delete',
	),
	'sql.blueGreenDeployments.get': googlecloudSchemaEntry(
		'sql.blueGreenDeployments.get',
	),
	'sql.blueGreenDeployments.list': googlecloudSchemaEntry(
		'sql.blueGreenDeployments.list',
	),
	'sql.blueGreenDeployments.switchover': googlecloudSchemaEntry(
		'sql.blueGreenDeployments.switchover',
	),
	'sql.connect.generateEphemeral': googlecloudSchemaEntry(
		'sql.connect.generateEphemeral',
	),
	'sql.connect.get': googlecloudSchemaEntry('sql.connect.get'),
	'sql.connect.resolve': googlecloudSchemaEntry('sql.connect.resolve'),
	'sql.databases.delete': googlecloudSchemaEntry('sql.databases.delete'),
	'sql.databases.get': googlecloudSchemaEntry('sql.databases.get'),
	'sql.databases.insert': googlecloudSchemaEntry('sql.databases.insert'),
	'sql.databases.list': googlecloudSchemaEntry('sql.databases.list'),
	'sql.databases.patch': googlecloudSchemaEntry('sql.databases.patch'),
	'sql.databases.update': googlecloudSchemaEntry('sql.databases.update'),
	'sql.flags.list': googlecloudSchemaEntry('sql.flags.list'),
	'sql.instances.acquireSsrsLease': googlecloudSchemaEntry(
		'sql.instances.acquireSsrsLease',
	),
	'sql.instances.addEntraIdCertificate': googlecloudSchemaEntry(
		'sql.instances.addEntraIdCertificate',
	),
	'sql.instances.addServerCa': googlecloudSchemaEntry(
		'sql.instances.addServerCa',
	),
	'sql.instances.addServerCertificate': googlecloudSchemaEntry(
		'sql.instances.addServerCertificate',
	),
	'sql.instances.clone': googlecloudSchemaEntry('sql.instances.clone'),
	'sql.instances.delete': googlecloudSchemaEntry('sql.instances.delete'),
	'sql.instances.demote': googlecloudSchemaEntry('sql.instances.demote'),
	'sql.instances.demoteMaster': googlecloudSchemaEntry(
		'sql.instances.demoteMaster',
	),
	'sql.instances.executeSql': googlecloudSchemaEntry(
		'sql.instances.executeSql',
	),
	'sql.instances.export': googlecloudSchemaEntry('sql.instances.export'),
	'sql.instances.failover': googlecloudSchemaEntry('sql.instances.failover'),
	'sql.instances.get': googlecloudSchemaEntry('sql.instances.get'),
	'sql.instances.getDiskShrinkConfig': googlecloudSchemaEntry(
		'sql.instances.getDiskShrinkConfig',
	),
	'sql.instances.getLatestRecoveryTime': googlecloudSchemaEntry(
		'sql.instances.getLatestRecoveryTime',
	),
	'sql.instances.import': googlecloudSchemaEntry('sql.instances.import'),
	'sql.instances.insert': googlecloudSchemaEntry('sql.instances.insert'),
	'sql.instances.list': googlecloudSchemaEntry('sql.instances.list'),
	'sql.instances.listEntraIdCertificates': googlecloudSchemaEntry(
		'sql.instances.listEntraIdCertificates',
	),
	'sql.instances.listServerCas': googlecloudSchemaEntry(
		'sql.instances.listServerCas',
	),
	'sql.instances.listServerCertificates': googlecloudSchemaEntry(
		'sql.instances.listServerCertificates',
	),
	'sql.instances.patch': googlecloudSchemaEntry('sql.instances.patch'),
	'sql.instances.performDiskShrink': googlecloudSchemaEntry(
		'sql.instances.performDiskShrink',
	),
	'sql.instances.pointInTimeRestore': googlecloudSchemaEntry(
		'sql.instances.pointInTimeRestore',
	),
	'sql.instances.preCheckMajorVersionUpgrade': googlecloudSchemaEntry(
		'sql.instances.preCheckMajorVersionUpgrade',
	),
	'sql.instances.promoteReplica': googlecloudSchemaEntry(
		'sql.instances.promoteReplica',
	),
	'sql.instances.reencrypt': googlecloudSchemaEntry('sql.instances.reencrypt'),
	'sql.instances.releaseSsrsLease': googlecloudSchemaEntry(
		'sql.instances.releaseSsrsLease',
	),
	'sql.instances.rescheduleMaintenance': googlecloudSchemaEntry(
		'sql.instances.rescheduleMaintenance',
	),
	'sql.instances.resetReplicaSize': googlecloudSchemaEntry(
		'sql.instances.resetReplicaSize',
	),
	'sql.instances.resetSslConfig': googlecloudSchemaEntry(
		'sql.instances.resetSslConfig',
	),
	'sql.instances.restart': googlecloudSchemaEntry('sql.instances.restart'),
	'sql.instances.restoreBackup': googlecloudSchemaEntry(
		'sql.instances.restoreBackup',
	),
	'sql.instances.rotateEntraIdCertificate': googlecloudSchemaEntry(
		'sql.instances.rotateEntraIdCertificate',
	),
	'sql.instances.rotateServerCa': googlecloudSchemaEntry(
		'sql.instances.rotateServerCa',
	),
	'sql.instances.rotateServerCertificate': googlecloudSchemaEntry(
		'sql.instances.rotateServerCertificate',
	),
	'sql.instances.startExternalSync': googlecloudSchemaEntry(
		'sql.instances.startExternalSync',
	),
	'sql.instances.startReplica': googlecloudSchemaEntry(
		'sql.instances.startReplica',
	),
	'sql.instances.stopReplica': googlecloudSchemaEntry(
		'sql.instances.stopReplica',
	),
	'sql.instances.switchover': googlecloudSchemaEntry(
		'sql.instances.switchover',
	),
	'sql.instances.truncateLog': googlecloudSchemaEntry(
		'sql.instances.truncateLog',
	),
	'sql.instances.update': googlecloudSchemaEntry('sql.instances.update'),
	'sql.instances.verifyExternalSyncSettings': googlecloudSchemaEntry(
		'sql.instances.verifyExternalSyncSettings',
	),
	'sql.operations.cancel': googlecloudSchemaEntry('sql.operations.cancel'),
	'sql.operations.get': googlecloudSchemaEntry('sql.operations.get'),
	'sql.operations.list': googlecloudSchemaEntry('sql.operations.list'),
	'sql.sslCerts.createEphemeral': googlecloudSchemaEntry(
		'sql.sslCerts.createEphemeral',
	),
	'sql.sslCerts.delete': googlecloudSchemaEntry('sql.sslCerts.delete'),
	'sql.sslCerts.get': googlecloudSchemaEntry('sql.sslCerts.get'),
	'sql.sslCerts.insert': googlecloudSchemaEntry('sql.sslCerts.insert'),
	'sql.sslCerts.list': googlecloudSchemaEntry('sql.sslCerts.list'),
	'sql.tiers.list': googlecloudSchemaEntry('sql.tiers.list'),
	'sql.users.delete': googlecloudSchemaEntry('sql.users.delete'),
	'sql.users.get': googlecloudSchemaEntry('sql.users.get'),
	'sql.users.insert': googlecloudSchemaEntry('sql.users.insert'),
	'sql.users.list': googlecloudSchemaEntry('sql.users.list'),
	'sql.users.update': googlecloudSchemaEntry('sql.users.update'),
	'sql.workloadCaptures.list': googlecloudSchemaEntry(
		'sql.workloadCaptures.list',
	),
	'sql.workloadCaptures.start': googlecloudSchemaEntry(
		'sql.workloadCaptures.start',
	),
	'sql.workloadCaptures.startReplay': googlecloudSchemaEntry(
		'sql.workloadCaptures.startReplay',
	),
	'sql.workloadCaptures.stop': googlecloudSchemaEntry(
		'sql.workloadCaptures.stop',
	),
	'sql.workloadCaptures.stopReplay': googlecloudSchemaEntry(
		'sql.workloadCaptures.stopReplay',
	),
	'storage.anywhereCaches.disable': googlecloudSchemaEntry(
		'storage.anywhereCaches.disable',
	),
	'storage.anywhereCaches.get': googlecloudSchemaEntry(
		'storage.anywhereCaches.get',
	),
	'storage.anywhereCaches.insert': googlecloudSchemaEntry(
		'storage.anywhereCaches.insert',
	),
	'storage.anywhereCaches.list': googlecloudSchemaEntry(
		'storage.anywhereCaches.list',
	),
	'storage.anywhereCaches.resume': googlecloudSchemaEntry(
		'storage.anywhereCaches.resume',
	),
	'storage.anywhereCaches.update': googlecloudSchemaEntry(
		'storage.anywhereCaches.update',
	),
	'storage.bucketAccessControls.delete': googlecloudSchemaEntry(
		'storage.bucketAccessControls.delete',
	),
	'storage.bucketAccessControls.get': googlecloudSchemaEntry(
		'storage.bucketAccessControls.get',
	),
	'storage.bucketAccessControls.insert': googlecloudSchemaEntry(
		'storage.bucketAccessControls.insert',
	),
	'storage.bucketAccessControls.list': googlecloudSchemaEntry(
		'storage.bucketAccessControls.list',
	),
	'storage.bucketAccessControls.patch': googlecloudSchemaEntry(
		'storage.bucketAccessControls.patch',
	),
	'storage.bucketAccessControls.update': googlecloudSchemaEntry(
		'storage.bucketAccessControls.update',
	),
	'storage.buckets.delete': googlecloudSchemaEntry('storage.buckets.delete'),
	'storage.buckets.get': googlecloudSchemaEntry('storage.buckets.get'),
	'storage.buckets.getIamPolicy': googlecloudSchemaEntry(
		'storage.buckets.getIamPolicy',
	),
	'storage.buckets.getStorageLayout': googlecloudSchemaEntry(
		'storage.buckets.getStorageLayout',
	),
	'storage.buckets.insert': googlecloudSchemaEntry('storage.buckets.insert'),
	'storage.buckets.list': googlecloudSchemaEntry('storage.buckets.list'),
	'storage.buckets.lockRetentionPolicy': googlecloudSchemaEntry(
		'storage.buckets.lockRetentionPolicy',
	),
	'storage.buckets.operations.advanceRelocateBucket': googlecloudSchemaEntry(
		'storage.buckets.operations.advanceRelocateBucket',
	),
	'storage.buckets.operations.cancel': googlecloudSchemaEntry(
		'storage.buckets.operations.cancel',
	),
	'storage.buckets.operations.get': googlecloudSchemaEntry(
		'storage.buckets.operations.get',
	),
	'storage.buckets.operations.list': googlecloudSchemaEntry(
		'storage.buckets.operations.list',
	),
	'storage.buckets.patch': googlecloudSchemaEntry('storage.buckets.patch'),
	'storage.buckets.relocate': googlecloudSchemaEntry(
		'storage.buckets.relocate',
	),
	'storage.buckets.restore': googlecloudSchemaEntry('storage.buckets.restore'),
	'storage.buckets.setIamPolicy': googlecloudSchemaEntry(
		'storage.buckets.setIamPolicy',
	),
	'storage.buckets.testIamPermissions': googlecloudSchemaEntry(
		'storage.buckets.testIamPermissions',
	),
	'storage.buckets.update': googlecloudSchemaEntry('storage.buckets.update'),
	'storage.defaultObjectAccessControls.delete': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.delete',
	),
	'storage.defaultObjectAccessControls.get': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.get',
	),
	'storage.defaultObjectAccessControls.insert': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.insert',
	),
	'storage.defaultObjectAccessControls.list': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.list',
	),
	'storage.defaultObjectAccessControls.patch': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.patch',
	),
	'storage.defaultObjectAccessControls.update': googlecloudSchemaEntry(
		'storage.defaultObjectAccessControls.update',
	),
	'storage.folders.delete': googlecloudSchemaEntry('storage.folders.delete'),
	'storage.folders.deleteRecursive': googlecloudSchemaEntry(
		'storage.folders.deleteRecursive',
	),
	'storage.folders.get': googlecloudSchemaEntry('storage.folders.get'),
	'storage.folders.insert': googlecloudSchemaEntry('storage.folders.insert'),
	'storage.folders.list': googlecloudSchemaEntry('storage.folders.list'),
	'storage.folders.rename': googlecloudSchemaEntry('storage.folders.rename'),
	'storage.hmacKeys.create': googlecloudSchemaEntry('storage.hmacKeys.create'),
	'storage.hmacKeys.delete': googlecloudSchemaEntry('storage.hmacKeys.delete'),
	'storage.hmacKeys.get': googlecloudSchemaEntry('storage.hmacKeys.get'),
	'storage.hmacKeys.list': googlecloudSchemaEntry('storage.hmacKeys.list'),
	'storage.hmacKeys.update': googlecloudSchemaEntry('storage.hmacKeys.update'),
	'storage.managedFolders.delete': googlecloudSchemaEntry(
		'storage.managedFolders.delete',
	),
	'storage.managedFolders.get': googlecloudSchemaEntry(
		'storage.managedFolders.get',
	),
	'storage.managedFolders.getIamPolicy': googlecloudSchemaEntry(
		'storage.managedFolders.getIamPolicy',
	),
	'storage.managedFolders.insert': googlecloudSchemaEntry(
		'storage.managedFolders.insert',
	),
	'storage.managedFolders.list': googlecloudSchemaEntry(
		'storage.managedFolders.list',
	),
	'storage.managedFolders.setIamPolicy': googlecloudSchemaEntry(
		'storage.managedFolders.setIamPolicy',
	),
	'storage.managedFolders.testIamPermissions': googlecloudSchemaEntry(
		'storage.managedFolders.testIamPermissions',
	),
	'storage.managedFolders.update': googlecloudSchemaEntry(
		'storage.managedFolders.update',
	),
	'storage.notifications.delete': googlecloudSchemaEntry(
		'storage.notifications.delete',
	),
	'storage.notifications.get': googlecloudSchemaEntry(
		'storage.notifications.get',
	),
	'storage.notifications.insert': googlecloudSchemaEntry(
		'storage.notifications.insert',
	),
	'storage.notifications.list': googlecloudSchemaEntry(
		'storage.notifications.list',
	),
	'storage.objectAccessControls.delete': googlecloudSchemaEntry(
		'storage.objectAccessControls.delete',
	),
	'storage.objectAccessControls.get': googlecloudSchemaEntry(
		'storage.objectAccessControls.get',
	),
	'storage.objectAccessControls.insert': googlecloudSchemaEntry(
		'storage.objectAccessControls.insert',
	),
	'storage.objectAccessControls.list': googlecloudSchemaEntry(
		'storage.objectAccessControls.list',
	),
	'storage.objectAccessControls.patch': googlecloudSchemaEntry(
		'storage.objectAccessControls.patch',
	),
	'storage.objectAccessControls.update': googlecloudSchemaEntry(
		'storage.objectAccessControls.update',
	),
	'storage.objects.bulkRestore': googlecloudSchemaEntry(
		'storage.objects.bulkRestore',
	),
	'storage.objects.compose': googlecloudSchemaEntry('storage.objects.compose'),
	'storage.objects.copy': googlecloudSchemaEntry('storage.objects.copy'),
	'storage.objects.delete': googlecloudSchemaEntry('storage.objects.delete'),
	'storage.objects.download': googlecloudSchemaEntry(
		'storage.objects.download',
	),
	'storage.objects.get': googlecloudSchemaEntry('storage.objects.get'),
	'storage.objects.getIamPolicy': googlecloudSchemaEntry(
		'storage.objects.getIamPolicy',
	),
	'storage.objects.insert': googlecloudSchemaEntry('storage.objects.insert'),
	'storage.objects.list': googlecloudSchemaEntry('storage.objects.list'),
	'storage.objects.move': googlecloudSchemaEntry('storage.objects.move'),
	'storage.objects.patch': googlecloudSchemaEntry('storage.objects.patch'),
	'storage.objects.restore': googlecloudSchemaEntry('storage.objects.restore'),
	'storage.objects.rewrite': googlecloudSchemaEntry('storage.objects.rewrite'),
	'storage.objects.setIamPolicy': googlecloudSchemaEntry(
		'storage.objects.setIamPolicy',
	),
	'storage.objects.testIamPermissions': googlecloudSchemaEntry(
		'storage.objects.testIamPermissions',
	),
	'storage.objects.update': googlecloudSchemaEntry('storage.objects.update'),
	'storage.objects.viewFullContext': googlecloudSchemaEntry(
		'storage.objects.viewFullContext',
	),
	'storage.rapidCaches.disable': googlecloudSchemaEntry(
		'storage.rapidCaches.disable',
	),
	'storage.rapidCaches.get': googlecloudSchemaEntry('storage.rapidCaches.get'),
	'storage.rapidCaches.insert': googlecloudSchemaEntry(
		'storage.rapidCaches.insert',
	),
	'storage.rapidCaches.list': googlecloudSchemaEntry(
		'storage.rapidCaches.list',
	),
	'storage.rapidCaches.update': googlecloudSchemaEntry(
		'storage.rapidCaches.update',
	),
	'storage.serviceAccount.get': googlecloudSchemaEntry(
		'storage.serviceAccount.get',
	),
	'tasks.locations.get': googlecloudSchemaEntry('tasks.locations.get'),
	'tasks.locations.getCmekConfig': googlecloudSchemaEntry(
		'tasks.locations.getCmekConfig',
	),
	'tasks.locations.list': googlecloudSchemaEntry('tasks.locations.list'),
	'tasks.locations.operations.get': googlecloudSchemaEntry(
		'tasks.locations.operations.get',
	),
	'tasks.locations.queues.create': googlecloudSchemaEntry(
		'tasks.locations.queues.create',
	),
	'tasks.locations.queues.delete': googlecloudSchemaEntry(
		'tasks.locations.queues.delete',
	),
	'tasks.locations.queues.get': googlecloudSchemaEntry(
		'tasks.locations.queues.get',
	),
	'tasks.locations.queues.getIamPolicy': googlecloudSchemaEntry(
		'tasks.locations.queues.getIamPolicy',
	),
	'tasks.locations.queues.list': googlecloudSchemaEntry(
		'tasks.locations.queues.list',
	),
	'tasks.locations.queues.patch': googlecloudSchemaEntry(
		'tasks.locations.queues.patch',
	),
	'tasks.locations.queues.pause': googlecloudSchemaEntry(
		'tasks.locations.queues.pause',
	),
	'tasks.locations.queues.purge': googlecloudSchemaEntry(
		'tasks.locations.queues.purge',
	),
	'tasks.locations.queues.resume': googlecloudSchemaEntry(
		'tasks.locations.queues.resume',
	),
	'tasks.locations.queues.setIamPolicy': googlecloudSchemaEntry(
		'tasks.locations.queues.setIamPolicy',
	),
	'tasks.locations.queues.tasks.batchCreate': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.batchCreate',
	),
	'tasks.locations.queues.tasks.batchDelete': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.batchDelete',
	),
	'tasks.locations.queues.tasks.buffer': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.buffer',
	),
	'tasks.locations.queues.tasks.create': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.create',
	),
	'tasks.locations.queues.tasks.delete': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.delete',
	),
	'tasks.locations.queues.tasks.get': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.get',
	),
	'tasks.locations.queues.tasks.list': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.list',
	),
	'tasks.locations.queues.tasks.run': googlecloudSchemaEntry(
		'tasks.locations.queues.tasks.run',
	),
	'tasks.locations.queues.testIamPermissions': googlecloudSchemaEntry(
		'tasks.locations.queues.testIamPermissions',
	),
	'tasks.locations.updateCmekConfig': googlecloudSchemaEntry(
		'tasks.locations.updateCmekConfig',
	),
} satisfies RequiredPluginEndpointSchemas<typeof googlecloudEndpointsNested>;

export const googlecloudEndpointMeta = {
	'artifactRegistry.locations.get': {
		riskLevel: 'read',
		description: 'Gets information about a location',
	},
	'artifactRegistry.locations.getProjectConfig': {
		riskLevel: 'read',
		description: 'Retrieves the project configuration',
	},
	'artifactRegistry.locations.getVpcscConfig': {
		riskLevel: 'read',
		description: 'Retrieves the VPCSC Config for the Project',
	},
	'artifactRegistry.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations... (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'artifactRegistry.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'artifactRegistry.locations.repositories.aptArtifacts.import': {
		riskLevel: 'write',
		description:
			'Imports Apt artifacts. The returned Operation will complete once the resources are imported',
	},
	'artifactRegistry.locations.repositories.aptArtifacts.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads an Apt artifact. The returned Operation will complete once the resources are uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.attachments.create': {
		riskLevel: 'write',
		description:
			'Creates an attachment. The returned Operation will finish once the attachment has been created',
	},
	'artifactRegistry.locations.repositories.attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an attachment. The returned Operation will finish once the attachments has been deleted',
	},
	'artifactRegistry.locations.repositories.attachments.get': {
		riskLevel: 'read',
		description: 'Gets an attachment',
	},
	'artifactRegistry.locations.repositories.attachments.list': {
		riskLevel: 'read',
		description: 'Lists attachments (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.checkPrewarmedArtifact': {
		riskLevel: 'write',
		description: 'Checks an artifact streaming',
	},
	'artifactRegistry.locations.repositories.create': {
		riskLevel: 'write',
		description:
			'Creates a repository. The returned Operation will finish once the repository has been created',
	},
	'artifactRegistry.locations.repositories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a repository and all of its contents. The returned Operation will finish once the repository has been deleted',
	},
	'artifactRegistry.locations.repositories.dockerImages.get': {
		riskLevel: 'read',
		description: 'Gets a docker image',
	},
	'artifactRegistry.locations.repositories.dockerImages.list': {
		riskLevel: 'read',
		description: 'Lists docker images (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.exportArtifact': {
		riskLevel: 'write',
		description: 'Exports an artifact to a Cloud Storage bucket',
	},
	'artifactRegistry.locations.repositories.files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a file and all of its content. It is only allowed on generic repositories',
	},
	'artifactRegistry.locations.repositories.files.download': {
		riskLevel: 'read',
		description: "Download a repository file's bytes (returned as a file)",
	},
	'artifactRegistry.locations.repositories.files.get': {
		riskLevel: 'read',
		description: 'Gets a file',
	},
	'artifactRegistry.locations.repositories.files.list': {
		riskLevel: 'read',
		description: 'Lists files (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.files.patch': {
		riskLevel: 'write',
		description: 'Updates a file',
	},
	'artifactRegistry.locations.repositories.files.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a file to a repository. The returned Operation will complete once the resources are uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.genericArtifacts.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a Generic artifact. The returned operation will complete once the resources are uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.get': {
		riskLevel: 'read',
		description: 'Gets a repository',
	},
	'artifactRegistry.locations.repositories.getIamPolicy': {
		riskLevel: 'read',
		description: 'Gets the IAM policy for a given resource',
	},
	'artifactRegistry.locations.repositories.goModules.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a Go module. The returned Operation will complete once the Go module is uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.googetArtifacts.import': {
		riskLevel: 'write',
		description:
			'Imports GooGet artifacts. The returned Operation will complete once the resources are imported',
	},
	'artifactRegistry.locations.repositories.googetArtifacts.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a GooGet artifact. The returned Operation will complete once the resources are uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.kfpArtifacts.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a KFP artifact. The returned Operation will complete once the resource is uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.repositories.list': {
		riskLevel: 'read',
		description: 'Lists repositories (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.mavenArtifacts.get': {
		riskLevel: 'read',
		description: 'Gets a maven artifact',
	},
	'artifactRegistry.locations.repositories.mavenArtifacts.list': {
		riskLevel: 'read',
		description: 'Lists maven artifacts (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.npmPackages.get': {
		riskLevel: 'read',
		description: 'Gets a npm package',
	},
	'artifactRegistry.locations.repositories.npmPackages.list': {
		riskLevel: 'read',
		description: 'Lists npm packages (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.packages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a package and all of its versions and tags. The returned operation will complete once the package has been deleted',
	},
	'artifactRegistry.locations.repositories.packages.get': {
		riskLevel: 'read',
		description: 'Gets a package',
	},
	'artifactRegistry.locations.repositories.packages.list': {
		riskLevel: 'read',
		description: 'Lists packages (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.packages.patch': {
		riskLevel: 'write',
		description: 'Updates a package',
	},
	'artifactRegistry.locations.repositories.packages.tags.create': {
		riskLevel: 'write',
		description: 'Creates a tag',
	},
	'artifactRegistry.locations.repositories.packages.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a tag',
	},
	'artifactRegistry.locations.repositories.packages.tags.get': {
		riskLevel: 'read',
		description: 'Gets a tag',
	},
	'artifactRegistry.locations.repositories.packages.tags.list': {
		riskLevel: 'read',
		description: 'Lists tags (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.packages.tags.patch': {
		riskLevel: 'write',
		description: 'Updates a tag',
	},
	'artifactRegistry.locations.repositories.packages.versions.batchDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes multiple versions across a repository. The returned operation will complete once the versions have been deleted',
	},
	'artifactRegistry.locations.repositories.packages.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a version and all of its content. The returned operation will complete once the version has been deleted',
	},
	'artifactRegistry.locations.repositories.packages.versions.get': {
		riskLevel: 'read',
		description: 'Gets a version',
	},
	'artifactRegistry.locations.repositories.packages.versions.list': {
		riskLevel: 'read',
		description: 'Lists versions (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.packages.versions.patch': {
		riskLevel: 'write',
		description: 'Updates a version',
	},
	'artifactRegistry.locations.repositories.patch': {
		riskLevel: 'write',
		description: 'Updates a repository',
	},
	'artifactRegistry.locations.repositories.prewarmArtifact': {
		riskLevel: 'write',
		description: 'Prewarms an artifact for streaming',
	},
	'artifactRegistry.locations.repositories.prewarmedArtifacts.list': {
		riskLevel: 'read',
		description:
			'Lists all streamed artifacts in a repository (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.pythonPackages.get': {
		riskLevel: 'read',
		description: 'Gets a python package',
	},
	'artifactRegistry.locations.repositories.pythonPackages.list': {
		riskLevel: 'read',
		description: 'Lists python packages (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.removePrewarmedArtifact': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes an artifact from streaming',
	},
	'artifactRegistry.locations.repositories.rules.create': {
		riskLevel: 'write',
		description: 'Creates a rule',
	},
	'artifactRegistry.locations.repositories.rules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a rule',
	},
	'artifactRegistry.locations.repositories.rules.get': {
		riskLevel: 'read',
		description: 'Gets a rule',
	},
	'artifactRegistry.locations.repositories.rules.list': {
		riskLevel: 'read',
		description: 'Lists rules (paged with pageToken / nextPageToken)',
	},
	'artifactRegistry.locations.repositories.rules.patch': {
		riskLevel: 'write',
		description: 'Updates a rule',
	},
	'artifactRegistry.locations.repositories.setIamPolicy': {
		riskLevel: 'destructive',
		description: 'Updates the IAM policy for a given resource',
	},
	'artifactRegistry.locations.repositories.testIamPermissions': {
		riskLevel: 'read',
		description: 'Tests if the caller has a list of permissions on a resource',
	},
	'artifactRegistry.locations.repositories.yumArtifacts.import': {
		riskLevel: 'write',
		description:
			'Imports Yum (RPM) artifacts. The returned Operation will complete once the resources are imported',
	},
	'artifactRegistry.locations.repositories.yumArtifacts.upload': {
		riskLevel: 'write',
		description:
			'Directly uploads a Yum artifact. The returned Operation will complete once the resources are uploaded; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'artifactRegistry.locations.updateProjectConfig': {
		riskLevel: 'write',
		description: 'Updates the project configuration',
	},
	'artifactRegistry.locations.updateVpcscConfig': {
		riskLevel: 'write',
		description: 'Updates the VPCSC Config for the Project',
	},
	'artifactRegistry.projects.getProjectSettings': {
		riskLevel: 'read',
		description: 'Retrieves the Settings for the Project',
	},
	'artifactRegistry.projects.updateProjectSettings': {
		riskLevel: 'write',
		description: 'Updates the Settings for the Project',
	},
	'billing.billingAccounts.create': {
		riskLevel: 'write',
		description:
			'This method creates [billing subaccounts](https://cloud.google.com/billing/docs/concepts#subaccounts). Google Cloud resellers should use the Channel Services APIs, [accounts.customers.create](https://cloud.google.com/channel/docs/reference/rest/v1/accounts.customers/create) and...',
	},
	'billing.billingAccounts.get': {
		riskLevel: 'read',
		description:
			'Gets information about a billing account. The current authenticated user must be a [viewer of the billing account](https://cloud.google.com/billing/docs/how-to/billing-access)',
	},
	'billing.billingAccounts.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a billing account. The caller must have the `billing.accounts.getIamPolicy` permission on the account, which is often given to billing account [viewers](https://cloud.google.com/billing/docs/how-to/billing-access)',
	},
	'billing.billingAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists the billing accounts that the current authenticated user has permission to [view](https://cloud.google.com/billing/docs/how-to/billing-access) (paged with pageToken / nextPageToken)',
	},
	'billing.billingAccounts.move': {
		riskLevel: 'destructive',
		description:
			'Changes which parent organization a billing account belongs to',
	},
	'billing.billingAccounts.patch': {
		riskLevel: 'write',
		description:
			"Updates a billing account's fields. Currently the only field that can be edited is `display_name`",
	},
	'billing.billingAccounts.projects.list': {
		riskLevel: 'read',
		description:
			'Lists the projects associated with a billing account. The current authenticated user must have the `billing.resourceAssociations.list` IAM permission, which is often given to billing account [viewers](https://cloud.google.com/billing/docs/how-to/billing-access) (paged with pageToken / nextPageToken)',
	},
	'billing.billingAccounts.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy for a billing account. Replaces any existing policy',
	},
	'billing.billingAccounts.subAccounts.create': {
		riskLevel: 'write',
		description:
			'This method creates [billing subaccounts](https://cloud.google.com/billing/docs/concepts#subaccounts). Google Cloud resellers should use the Channel Services APIs, [accounts.customers.create](https://cloud.google.com/channel/docs/reference/rest/v1/accounts.customers/create) and...',
	},
	'billing.billingAccounts.subAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists the billing accounts that the current authenticated user has permission to [view](https://cloud.google.com/billing/docs/how-to/billing-access) (paged with pageToken / nextPageToken)',
	},
	'billing.billingAccounts.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Tests the access control policy for a billing account. This method takes the resource and a set of permissions as input and returns the subset of the input permissions that the caller is allowed for that resource',
	},
	'billing.organizations.billingAccounts.create': {
		riskLevel: 'write',
		description:
			'This method creates [billing subaccounts](https://cloud.google.com/billing/docs/concepts#subaccounts). Google Cloud resellers should use the Channel Services APIs, [accounts.customers.create](https://cloud.google.com/channel/docs/reference/rest/v1/accounts.customers/create) and...',
	},
	'billing.organizations.billingAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists the billing accounts that the current authenticated user has permission to [view](https://cloud.google.com/billing/docs/how-to/billing-access) (paged with pageToken / nextPageToken)',
	},
	'billing.organizations.billingAccounts.move': {
		riskLevel: 'destructive',
		description:
			'Changes which parent organization a billing account belongs to',
	},
	'billing.projects.getBillingInfo': {
		riskLevel: 'read',
		description:
			'Gets the billing information for a project. The current authenticated user must have the `resourcemanager.projects.get` permission for the project, which can be granted by assigning the [Project Viewer](https://cloud.google.com/iam/docs/understanding-roles#predefined_roles) role',
	},
	'billing.projects.updateBillingInfo': {
		riskLevel: 'destructive',
		description:
			'Sets or updates the billing account associated with a project. You specify the new billing account by setting the `billing_account_name` in the `ProjectBillingInfo` resource to the resource name of a billing account',
	},
	'billing.services.list': {
		riskLevel: 'read',
		description:
			'Lists all public cloud services (paged with pageToken / nextPageToken)',
	},
	'billing.services.skus.list': {
		riskLevel: 'read',
		description:
			'Lists all publicly available SKUs for a given cloud service (paged with pageToken / nextPageToken)',
	},
	'budgets.billingAccounts.budgets.create': {
		riskLevel: 'write',
		description:
			'Creates a new budget. See [Quotas and limits](https://cloud.google.com/billing/quotas) for more information on the limits of the number of budgets you can create',
	},
	'budgets.billingAccounts.budgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a budget. Returns successfully if already deleted',
	},
	'budgets.billingAccounts.budgets.get': {
		riskLevel: 'read',
		description:
			"Returns a budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API",
	},
	'budgets.billingAccounts.budgets.list': {
		riskLevel: 'read',
		description:
			"Returns a list of budgets for a billing account. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API (paged with pageToken / nextPageToken)",
	},
	'budgets.billingAccounts.budgets.patch': {
		riskLevel: 'write',
		description:
			"Updates a budget and returns the updated budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API",
	},
	'build.builds.approve': {
		riskLevel: 'write',
		description:
			'Approves or rejects a pending build. If approved, the returned long-running operation (LRO) will be analogous to the LRO returned from a CreateBuild call',
	},
	'build.builds.cancel': {
		riskLevel: 'write',
		description:
			'Cancels a build in progress. Note: This method only cancels builds in the "global" region when using the legacy resource path projects/{project_id}/builds/{id}:cancel',
	},
	'build.builds.create': {
		riskLevel: 'destructive',
		description:
			'Starts a build with the specified configuration. This method returns a long-running `Operation`, which includes the build ID',
	},
	'build.builds.get': {
		riskLevel: 'read',
		description:
			'Returns information about a previously requested build. The `Build` that is returned includes its status (such as `SUCCESS`, `FAILURE`, or `WORKING`), and timing information',
	},
	'build.builds.list': {
		riskLevel: 'read',
		description:
			'Lists previously requested builds. Previously requested builds may still be in-progress, or may have finished successfully or unsuccessfully (paged with pageToken / nextPageToken)',
	},
	'build.builds.retry': {
		riskLevel: 'destructive',
		description:
			'Creates a new build based on the specified build. Note: This method only creates builds in the "global" region when using the legacy resource path projects/{project_id}/builds/{id}:retry',
	},
	'build.githubEnterpriseConfigs.create': {
		riskLevel: 'write',
		description:
			'Create an association between a GCP project and a GitHub Enterprise server',
	},
	'build.githubEnterpriseConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an association between a GCP project and a GitHub Enterprise server',
	},
	'build.githubEnterpriseConfigs.get': {
		riskLevel: 'read',
		description: 'Retrieve a GitHubEnterpriseConfig',
	},
	'build.githubEnterpriseConfigs.list': {
		riskLevel: 'read',
		description: 'List all GitHubEnterpriseConfigs for a given project',
	},
	'build.githubEnterpriseConfigs.patch': {
		riskLevel: 'write',
		description:
			'Update an association between a GCP project and a GitHub Enterprise server',
	},
	'build.locations.bitbucketServerConfigs.connectedRepositories.batchCreate': {
		riskLevel: 'write',
		description:
			'Batch connecting Bitbucket Server repositories to Cloud Build',
	},
	'build.locations.bitbucketServerConfigs.create': {
		riskLevel: 'write',
		description:
			'Creates a new `BitbucketServerConfig`. This API is experimental',
	},
	'build.locations.bitbucketServerConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a `BitbucketServerConfig`. This API is experimental',
	},
	'build.locations.bitbucketServerConfigs.get': {
		riskLevel: 'read',
		description: 'Retrieve a `BitbucketServerConfig`. This API is experimental',
	},
	'build.locations.bitbucketServerConfigs.list': {
		riskLevel: 'read',
		description:
			'List all `BitbucketServerConfigs` for a given project. This API is experimental (paged with pageToken / nextPageToken)',
	},
	'build.locations.bitbucketServerConfigs.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing `BitbucketServerConfig`. This API is experimental',
	},
	'build.locations.bitbucketServerConfigs.removeBitbucketServerConnectedRepository':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description:
				"Remove a Bitbucket Server repository from a given BitbucketServerConfig's connected repositories. This API is experimental",
		},
	'build.locations.bitbucketServerConfigs.repos.list': {
		riskLevel: 'read',
		description:
			'List all repositories for a given `BitbucketServerConfig`. This API is experimental (paged with pageToken / nextPageToken)',
	},
	'build.locations.builds.approve': {
		riskLevel: 'write',
		description:
			'Approves or rejects a pending build. If approved, the returned long-running operation (LRO) will be analogous to the LRO returned from a CreateBuild call',
	},
	'build.locations.builds.cancel': {
		riskLevel: 'write',
		description:
			'Cancels a build in progress. Note: This method only cancels builds in the "global" region when using the legacy resource path projects/{project_id}/builds/{id}:cancel',
	},
	'build.locations.builds.create': {
		riskLevel: 'destructive',
		description:
			'Starts a build with the specified configuration. This method returns a long-running `Operation`, which includes the build ID',
	},
	'build.locations.builds.get': {
		riskLevel: 'read',
		description:
			'Returns information about a previously requested build. The `Build` that is returned includes its status (such as `SUCCESS`, `FAILURE`, or `WORKING`), and timing information',
	},
	'build.locations.builds.list': {
		riskLevel: 'read',
		description:
			'Lists previously requested builds. Previously requested builds may still be in-progress, or may have finished successfully or unsuccessfully (paged with pageToken / nextPageToken)',
	},
	'build.locations.builds.retry': {
		riskLevel: 'destructive',
		description:
			'Creates a new build based on the specified build. Note: This method only creates builds in the "global" region when using the legacy resource path projects/{project_id}/builds/{id}:retry',
	},
	'build.locations.getDefaultServiceAccount': {
		riskLevel: 'read',
		description: 'Returns the `DefaultServiceAccount` used by the project',
	},
	'build.locations.githubEnterpriseConfigs.create': {
		riskLevel: 'write',
		description:
			'Create an association between a GCP project and a GitHub Enterprise server',
	},
	'build.locations.githubEnterpriseConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an association between a GCP project and a GitHub Enterprise server',
	},
	'build.locations.githubEnterpriseConfigs.get': {
		riskLevel: 'read',
		description: 'Retrieve a GitHubEnterpriseConfig',
	},
	'build.locations.githubEnterpriseConfigs.list': {
		riskLevel: 'read',
		description: 'List all GitHubEnterpriseConfigs for a given project',
	},
	'build.locations.githubEnterpriseConfigs.patch': {
		riskLevel: 'write',
		description:
			'Update an association between a GCP project and a GitHub Enterprise server',
	},
	'build.locations.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'build.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'build.locations.triggers.create': {
		riskLevel: 'write',
		description:
			'Creates a new `BuildTrigger`. Note: This method only creates triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers',
	},
	'build.locations.triggers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a `BuildTrigger` by its project ID and trigger ID. Note: This method only deletes triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.locations.triggers.get': {
		riskLevel: 'read',
		description:
			'Returns information about a `BuildTrigger`. Note: This method only gets triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.locations.triggers.list': {
		riskLevel: 'read',
		description:
			'Lists existing `BuildTrigger`s. Note: This method only lists triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers (paged with pageToken / nextPageToken)',
	},
	'build.locations.triggers.patch': {
		riskLevel: 'write',
		description:
			'Updates a `BuildTrigger` by its project ID and trigger ID. Note: This method only updates triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.locations.triggers.run': {
		riskLevel: 'destructive',
		description:
			'Runs a `BuildTrigger` at a particular source revision. To run a regional or global trigger, use the POST request that includes the location endpoint in the path (ex. v1/projects/{projectId}/locations/{region}/triggers/{triggerId}:run)',
	},
	'build.locations.workerPools.create': {
		riskLevel: 'write',
		description: 'Creates a `WorkerPool`',
	},
	'build.locations.workerPools.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a `WorkerPool`',
	},
	'build.locations.workerPools.get': {
		riskLevel: 'read',
		description: 'Returns details of a `WorkerPool`',
	},
	'build.locations.workerPools.list': {
		riskLevel: 'read',
		description: 'Lists `WorkerPool`s (paged with pageToken / nextPageToken)',
	},
	'build.locations.workerPools.patch': {
		riskLevel: 'write',
		description: 'Updates a `WorkerPool`',
	},
	'build.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'build.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'build.triggers.create': {
		riskLevel: 'write',
		description:
			'Creates a new `BuildTrigger`. Note: This method only creates triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers',
	},
	'build.triggers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a `BuildTrigger` by its project ID and trigger ID. Note: This method only deletes triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.triggers.get': {
		riskLevel: 'read',
		description:
			'Returns information about a `BuildTrigger`. Note: This method only gets triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.triggers.list': {
		riskLevel: 'read',
		description:
			'Lists existing `BuildTrigger`s. Note: This method only lists triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers (paged with pageToken / nextPageToken)',
	},
	'build.triggers.patch': {
		riskLevel: 'write',
		description:
			'Updates a `BuildTrigger` by its project ID and trigger ID. Note: This method only updates triggers in the "global" region when using the legacy resource path projects/{project_id}/triggers/{trigger_id}',
	},
	'build.triggers.run': {
		riskLevel: 'destructive',
		description:
			'Runs a `BuildTrigger` at a particular source revision. To run a regional or global trigger, use the POST request that includes the location endpoint in the path (ex. v1/projects/{projectId}/locations/{region}/triggers/{triggerId}:run)',
	},
	'compute.acceleratorTypes.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of accelerator types. To prevent failure, it is recommended that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.acceleratorTypes.get': {
		riskLevel: 'read',
		description: 'Returns the specified accelerator type',
	},
	'compute.acceleratorTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of accelerator types that are available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.addresses.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of addresses. To prevent failure, it is recommended that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.addresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified address resource',
	},
	'compute.addresses.get': {
		riskLevel: 'read',
		description: 'Returns the specified address resource',
	},
	'compute.addresses.insert': {
		riskLevel: 'write',
		description:
			'Creates an address resource in the specified project by using the data included in the request',
	},
	'compute.addresses.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of addresses contained within the specified region (paged with pageToken / nextPageToken)',
	},
	'compute.addresses.move': {
		riskLevel: 'destructive',
		description: 'Moves the specified address resource',
	},
	'compute.addresses.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on an Address. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.addresses.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.diskTypes.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of disk types. To prevent failure, it is recommended that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.diskTypes.get': {
		riskLevel: 'read',
		description: 'Returns the specified disk type',
	},
	'compute.diskTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of disk types available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.disks.addResourcePolicies': {
		riskLevel: 'write',
		description:
			'Adds existing resource policies to a disk. You can only add one policy which will be applied to this disk for scheduling snapshot creation',
	},
	'compute.disks.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of persistent disks. To prevent failure, it is recommended that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.disks.bulkInsert': {
		riskLevel: 'write',
		description: 'Bulk create a set of disks',
	},
	'compute.disks.bulkSetLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on many disks at once. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.disks.createSnapshot': {
		riskLevel: 'write',
		description:
			'Creates a snapshot of a specified persistent disk. For regular snapshot creation, consider using snapshots.insert instead, as that method supports more features, such as creating snapshots in a project different from the source disk project',
	},
	'compute.disks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified persistent disk. Deleting a disk removes its data permanently and is irreversible',
	},
	'compute.disks.get': {
		riskLevel: 'read',
		description: 'Returns the specified persistent disk',
	},
	'compute.disks.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.disks.insert': {
		riskLevel: 'write',
		description:
			'Creates a persistent disk in the specified project using the data in the request. You can create a disk from a source (sourceImage, sourceSnapshot, orsourceDisk) or create an empty 500 GB data disk by omitting all properties',
	},
	'compute.disks.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of persistent disks contained within the specified zone (paged with pageToken / nextPageToken)',
	},
	'compute.disks.removeResourcePolicies': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes resource policies from a disk',
	},
	'compute.disks.resize': {
		riskLevel: 'write',
		description:
			'Resizes the specified persistent disk. You can only increase the size of the disk',
	},
	'compute.disks.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.disks.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on a disk. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.disks.startAsyncReplication': {
		riskLevel: 'write',
		description:
			'Starts asynchronous replication. Must be invoked on the primary disk',
	},
	'compute.disks.stopAsyncReplication': {
		riskLevel: 'write',
		description:
			'Stops asynchronous replication. Can be invoked either on the primary or on the secondary disk',
	},
	'compute.disks.stopGroupAsyncReplication': {
		riskLevel: 'write',
		description:
			'Stops asynchronous replication for a consistency group of disks. Can be invoked either in the primary or secondary scope',
	},
	'compute.disks.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.disks.update': {
		riskLevel: 'write',
		description:
			'Updates the specified disk with the data included in the request. The update is performed only on selected fields included as part of update-mask',
	},
	'compute.disks.updateKmsKey': {
		riskLevel: 'write',
		description:
			'Rotates the customer-managed encryption key to the latest version for the specified persistent disk',
	},
	'compute.firewalls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified firewall',
	},
	'compute.firewalls.get': {
		riskLevel: 'read',
		description: 'Returns the specified firewall',
	},
	'compute.firewalls.insert': {
		riskLevel: 'write',
		description:
			'Creates a firewall rule in the specified project using the data included in the request',
	},
	'compute.firewalls.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of firewall rules available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.firewalls.patch': {
		riskLevel: 'write',
		description:
			'Updates the specified firewall rule with the data included in the request. This method supportsPATCH semantics and uses theJSON merge patch format and processing rules',
	},
	'compute.firewalls.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.firewalls.update': {
		riskLevel: 'write',
		description:
			'Updates the specified firewall rule with the data included in the request. Note that all fields will be updated if using PUT, even fields that are not specified',
	},
	'compute.globalAddresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified address resource',
	},
	'compute.globalAddresses.get': {
		riskLevel: 'read',
		description: 'Returns the specified address resource',
	},
	'compute.globalAddresses.insert': {
		riskLevel: 'write',
		description:
			'Creates an address resource in the specified project by using the data included in the request',
	},
	'compute.globalAddresses.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of global addresses (paged with pageToken / nextPageToken)',
	},
	'compute.globalAddresses.move': {
		riskLevel: 'destructive',
		description:
			'Moves the specified address resource from one project to another project',
	},
	'compute.globalAddresses.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on a GlobalAddress. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.globalAddresses.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.globalOperations.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of all operations. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.globalOperations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Operations resource',
	},
	'compute.globalOperations.get': {
		riskLevel: 'read',
		description: 'Retrieves the specified Operations resource',
	},
	'compute.globalOperations.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Operation resources contained within the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.globalOperations.wait': {
		riskLevel: 'write',
		description:
			'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method differs from the `GET` method in that it waits for no more than the default deadline (2 minutes) and then returns the current state of the operation, which might be `DONE` or still in progress',
	},
	'compute.imageFamilyViews.get': {
		riskLevel: 'read',
		description:
			'Returns the latest image that is part of an image family, is not deprecated and is rolled out in the specified zone',
	},
	'compute.images.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified image',
	},
	'compute.images.deprecate': {
		riskLevel: 'write',
		description:
			'Sets the deprecation status of an image. If an empty request body is given, clears the deprecation status instead',
	},
	'compute.images.get': {
		riskLevel: 'read',
		description: 'Returns the specified image',
	},
	'compute.images.getFromFamily': {
		riskLevel: 'read',
		description:
			'Returns the latest image that is part of an image family and is not deprecated. For more information on image families, seePublic image families documentation',
	},
	'compute.images.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.images.insert': {
		riskLevel: 'write',
		description:
			'Creates an image in the specified project using the data included in the request',
	},
	'compute.images.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of custom images available to the specified project. Custom images are images you create that belong to your project (paged with pageToken / nextPageToken)',
	},
	'compute.images.patch': {
		riskLevel: 'write',
		description:
			'Patches the specified image with the data included in the request. Only the following fields can be modified: family, description, deprecation status',
	},
	'compute.images.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.images.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on an image. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.images.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.instanceGroupManagers.abandonInstances': {
		riskLevel: 'write',
		description:
			'Flags the specified instances to be removed from the managed instance group. Abandoning an instance does not delete the instance, but it does remove the instance from any target pools that are applied by the managed instance group',
	},
	'compute.instanceGroupManagers.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves the list of managed instance groups and groups them by zone. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.instanceGroupManagers.applyUpdatesToInstances': {
		riskLevel: 'write',
		description:
			'Applies changes to selected instances on the managed instance group. This method can be used to apply new overrides and/or new versions',
	},
	'compute.instanceGroupManagers.createInstances': {
		riskLevel: 'write',
		description:
			'Creates instances with per-instance configurations in this managed instance group. Instances are created using the current instance template',
	},
	'compute.instanceGroupManagers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified managed instance group and all of the instances in that group. Note that the instance group must not belong to a backend service',
	},
	'compute.instanceGroupManagers.deleteInstances': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Flags the specified instances in the managed instance group for immediate deletion. The instances are also removed from any target pools of which they were a member',
	},
	'compute.instanceGroupManagers.deletePerInstanceConfigs': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes selected per-instance configurations for the managed instance group',
	},
	'compute.instanceGroupManagers.get': {
		riskLevel: 'read',
		description:
			'Returns all of the details about the specified managed instance group',
	},
	'compute.instanceGroupManagers.insert': {
		riskLevel: 'write',
		description:
			'Creates a managed instance group using the information that you specify in the request. After the group is created, instances in the group are created using the specified instance template',
	},
	'compute.instanceGroupManagers.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of managed instance groups that are contained within the specified project and zone (paged with pageToken / nextPageToken)',
	},
	'compute.instanceGroupManagers.listErrors': {
		riskLevel: 'read',
		description:
			'Lists all errors thrown by actions on instances for a given managed instance group. The filter and orderBy query parameters are not supported (paged with pageToken / nextPageToken)',
	},
	'compute.instanceGroupManagers.listManagedInstances': {
		riskLevel: 'read',
		description:
			'Lists all of the instances in the managed instance group. Each instance in the list has a currentAction, which indicates the action that the managed instance group is performing on the instance',
	},
	'compute.instanceGroupManagers.listPerInstanceConfigs': {
		riskLevel: 'read',
		description:
			'Lists all of the per-instance configurations defined for the managed instance group. The orderBy query parameter is not supported',
	},
	'compute.instanceGroupManagers.patch': {
		riskLevel: 'write',
		description:
			'Updates a managed instance group using the information that you specify in the request. This operation is marked as DONE when the group is patched even if the instances in the group are still in the process of being patched',
	},
	'compute.instanceGroupManagers.patchPerInstanceConfigs': {
		riskLevel: 'write',
		description:
			'Inserts or patches per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch',
	},
	'compute.instanceGroupManagers.recreateInstances': {
		riskLevel: 'write',
		description:
			"Flags the specified VM instances in the managed instance group to be immediately recreated. Each instance is recreated using the group's current configuration",
	},
	'compute.instanceGroupManagers.resize': {
		riskLevel: 'write',
		description:
			'Resizes the managed instance group. If you increase the size, the group creates new instances using the current instance template',
	},
	'compute.instanceGroupManagers.resumeInstances': {
		riskLevel: 'write',
		description:
			'Flags the specified instances in the managed instance group to be resumed. This method increases thetargetSize and decreases the targetSuspendedSize of the managed instance group by the number of instances that you resume',
	},
	'compute.instanceGroupManagers.setInstanceTemplate': {
		riskLevel: 'write',
		description:
			"Specifies the instance template to use when creating new instances in this group. The templates for existing instances in the group do not change unless you run recreateInstances, runapplyUpdatesToInstances, or set the group'supdatePolicy.type to PROACTIVE",
	},
	'compute.instanceGroupManagers.setTargetPools': {
		riskLevel: 'write',
		description:
			'Modifies the target pools to which all instances in this managed instance group are assigned. The target pools automatically apply to all of the instances in the managed instance group',
	},
	'compute.instanceGroupManagers.startInstances': {
		riskLevel: 'write',
		description:
			'Flags the specified instances in the managed instance group to be started. This method increases thetargetSize and decreases the targetStoppedSize of the managed instance group by the number of instances that you start',
	},
	'compute.instanceGroupManagers.stopInstances': {
		riskLevel: 'destructive',
		description:
			'Flags the specified instances in the managed instance group to be immediately stopped. You can only specify instances that are running in this request',
	},
	'compute.instanceGroupManagers.suspendInstances': {
		riskLevel: 'write',
		description:
			'Flags the specified instances in the managed instance group to be immediately suspended. You can only specify instances that are running in this request',
	},
	'compute.instanceGroupManagers.updatePerInstanceConfigs': {
		riskLevel: 'write',
		description:
			'Inserts or updates per-instance configurations for the managed instance group. perInstanceConfig.name serves as a key used to distinguish whether to perform insert or patch',
	},
	'compute.instanceGroups.addInstances': {
		riskLevel: 'write',
		description:
			'Adds a list of instances to the specified instance group. All of the instances in the instance group must be in the same network/subnetwork',
	},
	'compute.instanceGroups.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves the list of instance groups and sorts them by zone. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.instanceGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified instance group. The instances in the group are not deleted',
	},
	'compute.instanceGroups.get': {
		riskLevel: 'read',
		description:
			'Returns the specified zonal instance group. Get a list of available zonal instance groups by making a list() request',
	},
	'compute.instanceGroups.insert': {
		riskLevel: 'write',
		description:
			'Creates an instance group in the specified project using the parameters that are included in the request',
	},
	'compute.instanceGroups.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of zonal instance group resources contained within the specified zone. For managed instance groups, use theinstanceGroupManagers or regionInstanceGroupManagers methods instead (paged with pageToken / nextPageToken)',
	},
	'compute.instanceGroups.listInstances': {
		riskLevel: 'read',
		description:
			'Lists the instances in the specified instance group. The orderBy query parameter is not supported',
	},
	'compute.instanceGroups.removeInstances': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one or more instances from the specified instance group, but does not delete those instances. If the group is part of a backend service that has enabled connection draining, it can take up to 60 seconds after the connection draining duration before the VM instance is removed or deleted',
	},
	'compute.instanceGroups.setNamedPorts': {
		riskLevel: 'write',
		description: 'Sets the named ports for the specified instance group',
	},
	'compute.instanceGroups.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.instanceTemplates.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves the list of all InstanceTemplates resources, regional and global, available to the specified project. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.instanceTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified instance template. Deleting an instance template is permanent and cannot be undone',
	},
	'compute.instanceTemplates.get': {
		riskLevel: 'read',
		description: 'Returns the specified instance template',
	},
	'compute.instanceTemplates.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.instanceTemplates.insert': {
		riskLevel: 'write',
		description:
			'Creates an instance template in the specified project using the data that is included in the request. If you are creating a new template to update an existing instance group, your new instance template must use the same network or, if applicable, the same subnetwork as the original template',
	},
	'compute.instanceTemplates.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of instance templates that are contained within the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.instanceTemplates.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.instanceTemplates.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.instances.addAccessConfig': {
		riskLevel: 'write',
		description: "Adds an access config to an instance's network interface",
	},
	'compute.instances.addNetworkInterface': {
		riskLevel: 'write',
		description: 'Adds one dynamic network interface to an active instance',
	},
	'compute.instances.addResourcePolicies': {
		riskLevel: 'write',
		description:
			'Adds existing resource policies to an instance. You can only add one policy right now which will be applied to this instance for scheduling live migrations',
	},
	'compute.instances.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of all of the instances in your project across all regions and zones. The performance of this method degrades when a filter is specified on a project that has a very large number of instances (paged with pageToken / nextPageToken)',
	},
	'compute.instances.attachDisk': {
		riskLevel: 'write',
		description:
			'Attaches an existing Disk resource to an instance. You must first create the disk before you can attach it',
	},
	'compute.instances.bulkInsert': {
		riskLevel: 'write',
		description:
			'Creates multiple instances. Count specifies the number of instances to create',
	},
	'compute.instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified Instance resource. For more information, seeDeleting an instance',
	},
	'compute.instances.deleteAccessConfig': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an access config from an instance's network interface",
	},
	'compute.instances.deleteNetworkInterface': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one dynamic network interface from an active instance. InstancesDeleteNetworkInterfaceRequest indicates: - instance from which to delete, using project+zone+resource_id fields; - dynamic network interface to be deleted, using network_interface_name field;',
	},
	'compute.instances.detachDisk': {
		riskLevel: 'write',
		description: 'Detaches a disk from an instance',
	},
	'compute.instances.get': {
		riskLevel: 'read',
		description: 'Returns the specified Instance resource',
	},
	'compute.instances.getEffectiveFirewalls': {
		riskLevel: 'read',
		description:
			'Returns effective firewalls applied to an interface of the instance',
	},
	'compute.instances.getGuestAttributes': {
		riskLevel: 'read',
		description: 'Returns the specified guest attributes entry',
	},
	'compute.instances.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.instances.getScreenshot': {
		riskLevel: 'read',
		description: 'Returns the screenshot from the specified instance',
	},
	'compute.instances.getSerialPortOutput': {
		riskLevel: 'read',
		description:
			'Returns the last 1 MB of serial port output from the specified instance',
	},
	'compute.instances.getShieldedInstanceIdentity': {
		riskLevel: 'read',
		description: 'Returns the Shielded Instance Identity of an instance',
	},
	'compute.instances.insert': {
		riskLevel: 'write',
		description:
			'Creates an instance resource in the specified project using the data included in the request',
	},
	'compute.instances.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of instances contained within the specified zone (paged with pageToken / nextPageToken)',
	},
	'compute.instances.listReferrers': {
		riskLevel: 'read',
		description:
			'Retrieves a list of resources that refer to the VM instance specified in the request. For example, if the VM instance is part of a managed or unmanaged instance group, the referrers list includes the instance group (paged with pageToken / nextPageToken)',
	},
	'compute.instances.performMaintenance': {
		riskLevel: 'destructive',
		description: 'Perform a manual maintenance on the instance',
	},
	'compute.instances.removeResourcePolicies': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes resource policies from an instance',
	},
	'compute.instances.reportHostAsFaulty': {
		riskLevel: 'write',
		description:
			'Mark the host as faulty and try to restart the instance on a new host',
	},
	'compute.instances.reset': {
		riskLevel: 'destructive',
		description: 'Performs a reset on the instance. This is a hard reset',
	},
	'compute.instances.resume': {
		riskLevel: 'write',
		description:
			'Resumes an instance that was suspended using theinstances().suspend method',
	},
	'compute.instances.sendDiagnosticInterrupt': {
		riskLevel: 'destructive',
		description: 'Sends diagnostic interrupt to the instance',
	},
	'compute.instances.setDeletionProtection': {
		riskLevel: 'write',
		description: 'Sets deletion protection on the instance',
	},
	'compute.instances.setDiskAutoDelete': {
		riskLevel: 'write',
		description: 'Sets the auto-delete flag for a disk attached to an instance',
	},
	'compute.instances.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.instances.setLabels': {
		riskLevel: 'write',
		description:
			'Sets labels on an instance. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.instances.setMachineResources': {
		riskLevel: 'write',
		description:
			'Changes the number and/or type of accelerator for a stopped instance to the values specified in the request',
	},
	'compute.instances.setMachineType': {
		riskLevel: 'write',
		description:
			'Changes the machine type for a stopped instance to the machine type specified in the request',
	},
	'compute.instances.setMetadata': {
		riskLevel: 'destructive',
		description:
			'Sets metadata for the specified instance to the data included in the request',
	},
	'compute.instances.setMinCpuPlatform': {
		riskLevel: 'write',
		description:
			'Changes the minimum CPU platform that this instance should use. This method can only be called on a stopped instance',
	},
	'compute.instances.setName': {
		riskLevel: 'write',
		description: 'Sets name of an instance',
	},
	'compute.instances.setScheduling': {
		riskLevel: 'write',
		description:
			"Sets an instance's scheduling options. You can only call this method on astopped instance, that is, a VM instance that is in a `TERMINATED` state",
	},
	'compute.instances.setSecurityPolicy': {
		riskLevel: 'write',
		description:
			'Sets the Google Cloud Armor security policy for the specified instance. For more information, seeGoogle Cloud Armor Overview',
	},
	'compute.instances.setServiceAccount': {
		riskLevel: 'write',
		description:
			'Sets the service account on the instance. For more information, readChanging the service account and access scopes for an instance',
	},
	'compute.instances.setShieldedInstanceIntegrityPolicy': {
		riskLevel: 'write',
		description:
			'Sets the Shielded Instance integrity policy for an instance. You can only use this method on a running instance',
	},
	'compute.instances.setTags': {
		riskLevel: 'write',
		description:
			'Sets network tags for the specified instance to the data included in the request',
	},
	'compute.instances.simulateMaintenanceEvent': {
		riskLevel: 'destructive',
		description:
			'Simulates a host maintenance event on a VM. For more information, see Simulate a host maintenance event',
	},
	'compute.instances.start': {
		riskLevel: 'write',
		description:
			'Starts an instance that was stopped using theinstances().stop method. For more information, seeRestart an instance',
	},
	'compute.instances.startWithEncryptionKey': {
		riskLevel: 'write',
		description:
			'Starts an instance that was stopped using theinstances().stop method. For more information, seeRestart an instance',
	},
	'compute.instances.stop': {
		riskLevel: 'destructive',
		description:
			'Stops a running instance, shutting it down cleanly, and allows you to restart the instance at a later time. Stopped instances do not incur VM usage charges while they are stopped',
	},
	'compute.instances.suspend': {
		riskLevel: 'destructive',
		description:
			'This method suspends a running instance, saving its state to persistent storage, and allows you to resume the instance at a later time. Suspended instances have no compute costs (cores or RAM), and incur only storage charges for the saved VM memory and localSSD data',
	},
	'compute.instances.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.instances.update': {
		riskLevel: 'write',
		description:
			'Updates an instance only if the necessary resources are available. This method can update only a specific set of instance properties',
	},
	'compute.instances.updateAccessConfig': {
		riskLevel: 'write',
		description:
			"Updates the specified access config from an instance's network interface with the data included in the request. This method supportsPATCH semantics and uses theJSON merge patch format and processing rules",
	},
	'compute.instances.updateDisplayDevice': {
		riskLevel: 'write',
		description:
			'Updates the Display config for a VM instance. You can only use this method on a stopped VM instance',
	},
	'compute.instances.updateNetworkInterface': {
		riskLevel: 'write',
		description:
			"Updates an instance's network interface. This method can only update an interface's alias IP range and attached network",
	},
	'compute.instances.updateShieldedInstanceConfig': {
		riskLevel: 'write',
		description:
			'Updates the Shielded Instance config for an instance. You can only use this method on a stopped instance',
	},
	'compute.machineImages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified machine image. Deleting a machine image is permanent and cannot be undone',
	},
	'compute.machineImages.get': {
		riskLevel: 'read',
		description: 'Returns the specified machine image',
	},
	'compute.machineImages.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.machineImages.insert': {
		riskLevel: 'write',
		description:
			'Creates a machine image in the specified project using the data that is included in the request. If you are creating a new machine image to update an existing instance, your new machine image should use the same network or, if applicable, the same subnetwork as the original instance',
	},
	'compute.machineImages.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of machine images that are contained within the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.machineImages.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.machineImages.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on a machine image. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.machineImages.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.machineTypes.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of machine types. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.machineTypes.get': {
		riskLevel: 'read',
		description: 'Returns the specified machine type',
	},
	'compute.machineTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of machine types available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.networks.addPeering': {
		riskLevel: 'write',
		description: 'Adds a peering to the specified network',
	},
	'compute.networks.cancelRequestRemovePeering': {
		riskLevel: 'write',
		description:
			'Cancel requests to remove a peering from the specified network. Applicable only for PeeringConnection with update_strategy=CONSENSUS',
	},
	'compute.networks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified network',
	},
	'compute.networks.get': {
		riskLevel: 'read',
		description: 'Returns the specified network',
	},
	'compute.networks.getEffectiveFirewalls': {
		riskLevel: 'read',
		description: 'Returns the effective firewalls on a given network',
	},
	'compute.networks.insert': {
		riskLevel: 'write',
		description:
			'Creates a network in the specified project using the data included in the request',
	},
	'compute.networks.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of networks available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.networks.listPeeringRoutes': {
		riskLevel: 'read',
		description:
			'Lists the peering routes exchanged over peering connection (paged with pageToken / nextPageToken)',
	},
	'compute.networks.patch': {
		riskLevel: 'write',
		description:
			'Patches the specified network with the data included in the request. Only routingConfig can be modified',
	},
	'compute.networks.removePeering': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a peering from the specified network',
	},
	'compute.networks.requestRemovePeering': {
		riskLevel: 'write',
		description:
			'Requests to remove a peering from the specified network. Applicable only for PeeringConnection with update_strategy=CONSENSUS',
	},
	'compute.networks.switchToCustomMode': {
		riskLevel: 'write',
		description:
			'Switches the network mode from auto subnet mode to custom subnet mode',
	},
	'compute.networks.updatePeering': {
		riskLevel: 'write',
		description:
			'Updates the specified network peering with the data included in the request. You can only modify the NetworkPeering.export_custom_routes field and the NetworkPeering.import_custom_routes field',
	},
	'compute.projects.disableXpnHost': {
		riskLevel: 'write',
		description: 'Disable this project as a shared VPC host project',
	},
	'compute.projects.disableXpnResource': {
		riskLevel: 'write',
		description:
			'Disable a service resource (also known as service project) associated with this host project',
	},
	'compute.projects.enableXpnHost': {
		riskLevel: 'write',
		description: 'Enable this project as a shared VPC host project',
	},
	'compute.projects.enableXpnResource': {
		riskLevel: 'write',
		description:
			'Enable service resource (a.k.a service project) for a host project, so that subnets in the host project can be used by instances in the service project',
	},
	'compute.projects.get': {
		riskLevel: 'read',
		description:
			'Returns the specified Project resource: its common instance metadata, quotas and default service account',
	},
	'compute.projects.getXpnHost': {
		riskLevel: 'read',
		description:
			'Gets the shared VPC host project that this project links to. May be empty if no link exists',
	},
	'compute.projects.getXpnResources': {
		riskLevel: 'read',
		description:
			'Gets service resources (a.k.a service project) associated with this host project (paged with pageToken / nextPageToken)',
	},
	'compute.projects.listXpnHosts': {
		riskLevel: 'read',
		description:
			'Lists all shared VPC host projects visible to the user in an organization',
	},
	'compute.projects.moveDisk': {
		riskLevel: 'write',
		description:
			"Moves a persistent disk from one zone to another. *Note*: The moveDisk API will be deprecated on September 29, 2026. Starting September 29, 2025, you can't use the moveDisk API on new projects",
	},
	'compute.projects.moveInstance': {
		riskLevel: 'write',
		description:
			'Moves an instance and its attached persistent disks from one zone to another. *Note*: Moving VMs or disks by using this method might cause unexpected behavior. For more information, see the known issue. [Deprecated] This method is deprecated',
	},
	'compute.projects.setCloudArmorTier': {
		riskLevel: 'write',
		description:
			'Sets the Cloud Armor tier of the project. To set ENTERPRISE or above the billing account of the project must be subscribed to Cloud Armor Enterprise',
	},
	'compute.projects.setCommonInstanceMetadata': {
		riskLevel: 'destructive',
		description:
			'Sets metadata common to all instances within the specified project using the data included in the request',
	},
	'compute.projects.setDefaultNetworkTier': {
		riskLevel: 'write',
		description:
			'Sets the default network tier of the project. The default network tier is used when an address/forwardingRule/instance is created without specifying the network tier field',
	},
	'compute.projects.setUsageExportBucket': {
		riskLevel: 'write',
		description:
			'Enables the usage export feature and sets theusage export bucket where reports are stored. If you provide an empty request body using this method, the usage export feature will be disabled',
	},
	'compute.regionOperations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified region-specific Operations resource',
	},
	'compute.regionOperations.get': {
		riskLevel: 'read',
		description: 'Retrieves the specified region-specific Operations resource',
	},
	'compute.regionOperations.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Operation resources contained within the specified region (paged with pageToken / nextPageToken)',
	},
	'compute.regionOperations.wait': {
		riskLevel: 'write',
		description:
			'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method differs from the `GET` method in that it waits for no more than the default deadline (2 minutes) and then returns the current state of the operation, which might be `DONE` or still in progress',
	},
	'compute.regions.get': {
		riskLevel: 'read',
		description:
			'Returns the specified Region resource: its zones, quotas and status',
	},
	'compute.regions.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of region resources available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.resourcePolicies.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of resource policies. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.resourcePolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified resource policy',
	},
	'compute.resourcePolicies.get': {
		riskLevel: 'read',
		description: 'Retrieves all information of the specified resource policy',
	},
	'compute.resourcePolicies.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.resourcePolicies.insert': {
		riskLevel: 'write',
		description: 'Creates a new resource policy',
	},
	'compute.resourcePolicies.list': {
		riskLevel: 'read',
		description:
			'A list all the resource policies that have been configured for the specified project in specified region (paged with pageToken / nextPageToken)',
	},
	'compute.resourcePolicies.patch': {
		riskLevel: 'write',
		description: 'Modify the specified resource policy',
	},
	'compute.resourcePolicies.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.resourcePolicies.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.routes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified Route resource',
	},
	'compute.routes.get': {
		riskLevel: 'read',
		description: 'Returns the specified Route resource',
	},
	'compute.routes.insert': {
		riskLevel: 'write',
		description:
			'Creates a Route resource in the specified project using the data included in the request',
	},
	'compute.routes.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of Route resources available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.routes.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.snapshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified Snapshot resource. Keep in mind that deleting a single snapshot might not necessarily delete all the data on that snapshot',
	},
	'compute.snapshots.get': {
		riskLevel: 'read',
		description: 'Returns the specified Snapshot resource',
	},
	'compute.snapshots.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.snapshots.insert': {
		riskLevel: 'write',
		description:
			'Creates a snapshot in the specified project using the data included in the request. For regular snapshot creation, consider using this method instead of disks.createSnapshot, as this method supports more features, such as creating snapshots in a project different from the source disk project',
	},
	'compute.snapshots.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of Snapshot resources contained within the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.snapshots.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.snapshots.setLabels': {
		riskLevel: 'write',
		description:
			'Sets the labels on a snapshot. To learn more about labels, read theLabeling Resources documentation',
	},
	'compute.snapshots.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.snapshots.updateKmsKey': {
		riskLevel: 'write',
		description:
			'Rotates the customer-managed encryption key to the latest version for the specified snapshot',
	},
	'compute.subnetworks.aggregatedList': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of subnetworks. To prevent failure, Google recommends that you set the `returnPartialSuccess` parameter to `true` (paged with pageToken / nextPageToken)',
	},
	'compute.subnetworks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified subnetwork',
	},
	'compute.subnetworks.expandIpCidrRange': {
		riskLevel: 'write',
		description:
			'Expands the IP CIDR range of the subnetwork to a specified value',
	},
	'compute.subnetworks.get': {
		riskLevel: 'read',
		description: 'Returns the specified subnetwork',
	},
	'compute.subnetworks.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. May be empty if no such policy or resource exists',
	},
	'compute.subnetworks.insert': {
		riskLevel: 'write',
		description:
			'Creates a subnetwork in the specified project using the data included in the request',
	},
	'compute.subnetworks.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of subnetworks available to the specified project (paged with pageToken / nextPageToken)',
	},
	'compute.subnetworks.listUsable': {
		riskLevel: 'read',
		description:
			'Retrieves an aggregated list of all usable subnetworks in the project (paged with pageToken / nextPageToken)',
	},
	'compute.subnetworks.patch': {
		riskLevel: 'write',
		description:
			'Patches the specified subnetwork with the data included in the request. Only certain fields can be updated with a patch request as indicated in the field descriptions',
	},
	'compute.subnetworks.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'compute.subnetworks.setPrivateIpGoogleAccess': {
		riskLevel: 'write',
		description:
			'Set whether VMs in this subnet can access Google services without assigning external IP addresses through Private Google Access',
	},
	'compute.subnetworks.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource',
	},
	'compute.zoneOperations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified zone-specific Operations resource',
	},
	'compute.zoneOperations.get': {
		riskLevel: 'read',
		description: 'Retrieves the specified zone-specific Operations resource',
	},
	'compute.zoneOperations.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of Operation resources contained within the specified zone (paged with pageToken / nextPageToken)',
	},
	'compute.zoneOperations.wait': {
		riskLevel: 'write',
		description:
			'Waits for the specified Operation resource to return as `DONE` or for the request to approach the 2 minute deadline, and retrieves the specified Operation resource. This method waits for no more than the 2 minutes and then returns the current state of the operation, which might be `DONE` or still in progress',
	},
	'compute.zones.get': {
		riskLevel: 'read',
		description: 'Returns the specified Zone resource',
	},
	'compute.zones.list': {
		riskLevel: 'read',
		description:
			'Retrieves the list of Zone resources available to the specified project (paged with pageToken / nextPageToken)',
	},
	'functions.locations.functions.abortFunctionUpgrade': {
		riskLevel: 'write',
		description:
			'Aborts generation upgrade process for a function with the given name from the specified project. Deletes all 2nd Gen copy related configuration and resources which were created during the upgrade process',
	},
	'functions.locations.functions.commitFunctionUpgrade': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Finalizes the upgrade after which function upgrade can not be rolled back. This is the last step of the multi step process to upgrade 1st Gen functions to 2nd Gen',
	},
	'functions.locations.functions.commitFunctionUpgradeAsGen2': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Commits a function upgrade from GCF Gen1 to GCF Gen2. This action deletes the Gen1 function, leaving the Gen2 function active and manageable by the GCFv2 API',
	},
	'functions.locations.functions.create': {
		riskLevel: 'write',
		description:
			'Creates a new function. If a function with the given name already exists in the specified project, the long running operation will return `ALREADY_EXISTS` error',
	},
	'functions.locations.functions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a function with the given name from the specified project. If the given function is used by some trigger, the trigger will be updated to remove this function',
	},
	'functions.locations.functions.detachFunction': {
		riskLevel: 'write',
		description: 'Detaches 2nd Gen function to Cloud Run function',
	},
	'functions.locations.functions.generateDownloadUrl': {
		riskLevel: 'write',
		description:
			'Returns a signed URL for downloading deployed function source code. The URL is only valid for a limited period and should be used within 30 minutes of generation',
	},
	'functions.locations.functions.generateUploadUrl': {
		riskLevel: 'write',
		description:
			'Returns a signed URL for uploading a function source code. For more information about the signed URL usage see: https://cloud.google.com/storage/docs/access-control/signed-urls',
	},
	'functions.locations.functions.get': {
		riskLevel: 'read',
		description:
			'Returns a function with the given name from the requested project',
	},
	'functions.locations.functions.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'functions.locations.functions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of functions that belong to the requested project (paged with pageToken / nextPageToken)',
	},
	'functions.locations.functions.patch': {
		riskLevel: 'write',
		description: 'Updates existing function',
	},
	'functions.locations.functions.redirectFunctionUpgradeTraffic': {
		riskLevel: 'write',
		description:
			'Changes the traffic target of a function from the original 1st Gen function to the 2nd Gen copy. This is the second step of the multi step process to upgrade 1st Gen functions to 2nd Gen',
	},
	'functions.locations.functions.rollbackFunctionUpgradeTraffic': {
		riskLevel: 'write',
		description:
			'Reverts the traffic target of a function from the 2nd Gen copy to the original 1st Gen function. After this operation, all new traffic would be served by the 1st Gen',
	},
	'functions.locations.functions.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'functions.locations.functions.setupFunctionUpgradeConfig': {
		riskLevel: 'write',
		description:
			'Creates a 2nd Gen copy of the function configuration based on the 1st Gen function with the given name. This is the first step of the multi step process to upgrade 1st Gen functions to 2nd Gen',
	},
	'functions.locations.functions.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error',
	},
	'functions.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations... (paged with pageToken / nextPageToken)',
	},
	'functions.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'functions.locations.operations.list': {
		riskLevel: 'read',
		description:
			"Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED` (paged with pageToken / nextPageToken)",
	},
	'functions.locations.runtimes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of runtimes that are supported for the requested project',
	},
	'iam.iamPolicies.lintPolicy': {
		riskLevel: 'read',
		description:
			'Lints, or validates, an IAM policy. Currently checks the google.iam.v1.Binding.condition field, which contains a condition expression for a role binding',
	},
	'iam.iamPolicies.queryAuditableServices': {
		riskLevel: 'read',
		description:
			'Returns a list of services that allow you to opt into audit logs that are not generated by default. To learn more about audit logs, see the [Logging documentation](https://cloud.google.com/logging/docs/audit)',
	},
	'iam.locations.workloadIdentityPools.addAttestationRule': {
		riskLevel: 'write',
		description:
			'Add an AttestationRule on a WorkloadIdentityPoolManagedIdentity. The total attestation rules after addition must not exceed 50',
	},
	'iam.locations.workloadIdentityPools.create': {
		riskLevel: 'write',
		description:
			'Creates a new WorkloadIdentityPool. You cannot reuse the name of a deleted pool until 30 days after deletion',
	},
	'iam.locations.workloadIdentityPools.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a WorkloadIdentityPool. You cannot use a deleted pool to exchange external credentials for Google Cloud credentials',
	},
	'iam.locations.workloadIdentityPools.get': {
		riskLevel: 'read',
		description: 'Gets an individual WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.getIamPolicy': {
		riskLevel: 'read',
		description: 'Gets the IAM policy of a WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.list': {
		riskLevel: 'read',
		description:
			'Lists all non-deleted WorkloadIdentityPools in a project. If `show_deleted` is set to `true`, then deleted pools are also listed (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.listAttestationRules': {
		riskLevel: 'read',
		description:
			'List all AttestationRule on a WorkloadIdentityPoolManagedIdentity (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.namespaces.create': {
		riskLevel: 'write',
		description:
			'Creates a new WorkloadIdentityPoolNamespace in a WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.namespaces.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a WorkloadIdentityPoolNamespace. You can undelete a namespace for 30 days',
	},
	'iam.locations.workloadIdentityPools.namespaces.get': {
		riskLevel: 'read',
		description: 'Gets an individual WorkloadIdentityPoolNamespace',
	},
	'iam.locations.workloadIdentityPools.namespaces.list': {
		riskLevel: 'read',
		description:
			'Lists all non-deleted WorkloadIdentityPoolNamespaces in a workload identity pool. If `show_deleted` is set to `true`, then deleted namespaces are also listed (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.addAttestationRule':
		{
			riskLevel: 'write',
			description:
				'Add an AttestationRule on a WorkloadIdentityPoolManagedIdentity. The total attestation rules after addition must not exceed 50',
		},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.create': {
		riskLevel: 'write',
		description:
			'Creates a new WorkloadIdentityPoolManagedIdentity in a WorkloadIdentityPoolNamespace',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a WorkloadIdentityPoolManagedIdentity. You can undelete a managed identity for 30 days',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.get': {
		riskLevel: 'read',
		description: 'Gets an individual WorkloadIdentityPoolManagedIdentity',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.list': {
		riskLevel: 'read',
		description:
			'Lists all non-deleted WorkloadIdentityPoolManagedIdentitys in a namespace. If `show_deleted` is set to `true`, then deleted managed identities are also listed (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.listAttestationRules':
		{
			riskLevel: 'read',
			description:
				'List all AttestationRule on a WorkloadIdentityPoolManagedIdentity (paged with pageToken / nextPageToken)',
		},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.operations.get':
		{
			riskLevel: 'read',
			description:
				'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
		},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing WorkloadIdentityPoolManagedIdentity in a WorkloadIdentityPoolNamespace',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.removeAttestationRule':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description:
				'Remove an AttestationRule on a WorkloadIdentityPoolManagedIdentity',
		},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.setAttestationRules':
		{
			riskLevel: 'write',
			description:
				'Set all AttestationRule on a WorkloadIdentityPoolManagedIdentity. A maximum of 50 AttestationRules can be set',
		},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes a WorkloadIdentityPoolManagedIdentity, as long as it was deleted fewer than 30 days ago',
	},
	'iam.locations.workloadIdentityPools.namespaces.managedIdentities.workloadSources.operations.get':
		{
			riskLevel: 'read',
			description:
				'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
		},
	'iam.locations.workloadIdentityPools.namespaces.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'iam.locations.workloadIdentityPools.namespaces.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing WorkloadIdentityPoolNamespace in a WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.namespaces.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes a WorkloadIdentityPoolNamespace, as long as it was deleted fewer than 30 days ago',
	},
	'iam.locations.workloadIdentityPools.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'iam.locations.workloadIdentityPools.patch': {
		riskLevel: 'write',
		description: 'Updates an existing WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.providers.create': {
		riskLevel: 'write',
		description:
			'Creates a new WorkloadIdentityPoolProvider in a WorkloadIdentityPool. You cannot reuse the name of a deleted provider until 30 days after deletion',
	},
	'iam.locations.workloadIdentityPools.providers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a WorkloadIdentityPoolProvider. Deleting a provider does not revoke credentials that have already been issued; they continue to grant access',
	},
	'iam.locations.workloadIdentityPools.providers.get': {
		riskLevel: 'read',
		description: 'Gets an individual WorkloadIdentityPoolProvider',
	},
	'iam.locations.workloadIdentityPools.providers.keys.create': {
		riskLevel: 'write',
		description:
			'Create a new WorkloadIdentityPoolProviderKey in a WorkloadIdentityPoolProvider',
	},
	'iam.locations.workloadIdentityPools.providers.keys.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an WorkloadIdentityPoolProviderKey. You can undelete a key for 30 days',
	},
	'iam.locations.workloadIdentityPools.providers.keys.get': {
		riskLevel: 'read',
		description: 'Gets an individual WorkloadIdentityPoolProviderKey',
	},
	'iam.locations.workloadIdentityPools.providers.keys.list': {
		riskLevel: 'read',
		description:
			'Lists all non-deleted WorkloadIdentityPoolProviderKeys in a project. If show_deleted is set to `true`, then deleted pools are also listed (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.providers.keys.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'iam.locations.workloadIdentityPools.providers.keys.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes an WorkloadIdentityPoolProviderKey, as long as it was deleted fewer than 30 days ago',
	},
	'iam.locations.workloadIdentityPools.providers.list': {
		riskLevel: 'read',
		description:
			'Lists all non-deleted WorkloadIdentityPoolProviders in a WorkloadIdentityPool. If `show_deleted` is set to `true`, then deleted providers are also listed (paged with pageToken / nextPageToken)',
	},
	'iam.locations.workloadIdentityPools.providers.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'iam.locations.workloadIdentityPools.providers.patch': {
		riskLevel: 'write',
		description: 'Updates an existing WorkloadIdentityPoolProvider',
	},
	'iam.locations.workloadIdentityPools.providers.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes a WorkloadIdentityPoolProvider, as long as it was deleted fewer than 30 days ago',
	},
	'iam.locations.workloadIdentityPools.removeAttestationRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an AttestationRule on a WorkloadIdentityPoolManagedIdentity',
	},
	'iam.locations.workloadIdentityPools.setAttestationRules': {
		riskLevel: 'write',
		description:
			'Set all AttestationRule on a WorkloadIdentityPoolManagedIdentity. A maximum of 50 AttestationRules can be set',
	},
	'iam.locations.workloadIdentityPools.setIamPolicy': {
		riskLevel: 'destructive',
		description: 'Sets the IAM policies on a WorkloadIdentityPool',
	},
	'iam.locations.workloadIdentityPools.testIamPermissions': {
		riskLevel: 'read',
		description: "Returns the caller's permissions on a WorkloadIdentityPool",
	},
	'iam.locations.workloadIdentityPools.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes a WorkloadIdentityPool, as long as it was deleted fewer than 30 days ago',
	},
	'iam.organizations.roles.create': {
		riskLevel: 'write',
		description: 'Creates a new custom Role',
	},
	'iam.organizations.roles.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a custom Role. When you delete a custom role, the following changes occur immediately: * You cannot bind a principal to the custom role in an IAM Policy. * Existing bindings to the custom role are not changed, but they have no effect. * By default, the response from ListRoles does not include the custom role',
	},
	'iam.organizations.roles.get': {
		riskLevel: 'read',
		description: 'Gets the definition of a Role',
	},
	'iam.organizations.roles.list': {
		riskLevel: 'read',
		description:
			'Lists every predefined Role that IAM supports, or every custom role that is defined for an organization or project (paged with pageToken / nextPageToken)',
	},
	'iam.organizations.roles.patch': {
		riskLevel: 'write',
		description: 'Updates the definition of a custom Role',
	},
	'iam.organizations.roles.undelete': {
		riskLevel: 'write',
		description: 'Undeletes a custom Role',
	},
	'iam.permissions.queryTestablePermissions': {
		riskLevel: 'read',
		description:
			'Lists every permission that you can test on a resource. A permission is testable if you can check whether a principal has that permission on the resource',
	},
	'iam.projects.roles.create': {
		riskLevel: 'write',
		description: 'Creates a new custom Role',
	},
	'iam.projects.roles.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a custom Role. When you delete a custom role, the following changes occur immediately: * You cannot bind a principal to the custom role in an IAM Policy. * Existing bindings to the custom role are not changed, but they have no effect. * By default, the response from ListRoles does not include the custom role',
	},
	'iam.projects.roles.get': {
		riskLevel: 'read',
		description: 'Gets the definition of a Role',
	},
	'iam.projects.roles.list': {
		riskLevel: 'read',
		description:
			'Lists every predefined Role that IAM supports, or every custom role that is defined for an organization or project (paged with pageToken / nextPageToken)',
	},
	'iam.projects.roles.patch': {
		riskLevel: 'write',
		description: 'Updates the definition of a custom Role',
	},
	'iam.projects.roles.undelete': {
		riskLevel: 'write',
		description: 'Undeletes a custom Role',
	},
	'iam.roles.get': {
		riskLevel: 'read',
		description: 'Gets the definition of a Role',
	},
	'iam.roles.list': {
		riskLevel: 'read',
		description:
			'Lists every predefined Role that IAM supports, or every custom role that is defined for an organization or project (paged with pageToken / nextPageToken)',
	},
	'iam.roles.queryGrantableRoles': {
		riskLevel: 'read',
		description:
			'Lists roles that can be granted on a Google Cloud resource. A role is grantable if the IAM policy for the resource can contain bindings to the role',
	},
	'iam.serviceAccounts.create': {
		riskLevel: 'write',
		description: 'Creates a ServiceAccount',
	},
	'iam.serviceAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a ServiceAccount. **Warning:** After you delete a service account, you might not be able to undelete it. If you know that you need to re-enable the service account in the future, use DisableServiceAccount instead',
	},
	'iam.serviceAccounts.disable': {
		riskLevel: 'destructive',
		description:
			'Disables a ServiceAccount immediately. If an application uses the service account to authenticate, that application can no longer call Google APIs or access Google Cloud resources',
	},
	'iam.serviceAccounts.enable': {
		riskLevel: 'write',
		description:
			'Enables a ServiceAccount that was disabled by DisableServiceAccount. If the service account is already enabled, then this method has no effect',
	},
	'iam.serviceAccounts.get': {
		riskLevel: 'read',
		description: 'Gets a ServiceAccount',
	},
	'iam.serviceAccounts.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the IAM policy that is attached to a ServiceAccount. This IAM policy specifies which principals have access to the service account',
	},
	'iam.serviceAccounts.keys.create': {
		riskLevel: 'destructive',
		description: 'Creates a ServiceAccountKey',
	},
	'iam.serviceAccounts.keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a ServiceAccountKey. Deleting a service account key does not revoke short-lived credentials that have been issued based on the service account key',
	},
	'iam.serviceAccounts.keys.disable': {
		riskLevel: 'destructive',
		description:
			'Disable a ServiceAccountKey. A disabled service account key can be re-enabled with EnableServiceAccountKey',
	},
	'iam.serviceAccounts.keys.enable': {
		riskLevel: 'write',
		description: 'Enable a ServiceAccountKey',
	},
	'iam.serviceAccounts.keys.get': {
		riskLevel: 'read',
		description: 'Gets a ServiceAccountKey',
	},
	'iam.serviceAccounts.keys.list': {
		riskLevel: 'read',
		description: 'Lists every ServiceAccountKey for a service account',
	},
	'iam.serviceAccounts.keys.upload': {
		riskLevel: 'destructive',
		description:
			'Uploads the public key portion of a key pair that you manage, and associates the public key with a ServiceAccount. After you upload the public key, you can use the private key from the key pair as a service account key',
	},
	'iam.serviceAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists every ServiceAccount that belongs to a specific project (paged with pageToken / nextPageToken)',
	},
	'iam.serviceAccounts.patch': {
		riskLevel: 'write',
		description: 'Patches a ServiceAccount',
	},
	'iam.serviceAccounts.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the IAM policy that is attached to a ServiceAccount. Use this method to grant or revoke access to the service account',
	},
	'iam.serviceAccounts.signBlob': {
		riskLevel: 'destructive',
		description:
			'Signs a blob using the system-managed private key for a ServiceAccount',
	},
	'iam.serviceAccounts.signJwt': {
		riskLevel: 'destructive',
		description:
			'Signs a JSON Web Token (JWT) using the system-managed private key for a ServiceAccount',
	},
	'iam.serviceAccounts.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Tests whether the caller has the specified permissions on a ServiceAccount',
	},
	'iam.serviceAccounts.undelete': {
		riskLevel: 'write',
		description:
			'Restores a deleted ServiceAccount. **Important:** It is not always possible to restore a deleted service account. Use this method only as a last resort',
	},
	'iam.serviceAccounts.update': {
		riskLevel: 'write',
		description:
			'**Note:** We are in the process of deprecating this method. Use PatchServiceAccount instead',
	},
	'iamCredentials.locations.workforcePools.getAllowedLocations': {
		riskLevel: 'read',
		description: 'Returns the trust boundary info for a given workforce pool',
	},
	'iamCredentials.locations.workloadIdentityPools.getAllowedLocations': {
		riskLevel: 'read',
		description:
			'Returns the trust boundary info for a given workload identity pool',
	},
	'iamCredentials.serviceAccounts.generateAccessToken': {
		riskLevel: 'destructive',
		description: 'Generates an OAuth 2.0 access token for a service account',
	},
	'iamCredentials.serviceAccounts.generateIdToken': {
		riskLevel: 'destructive',
		description: 'Generates an OpenID Connect ID token for a service account',
	},
	'iamCredentials.serviceAccounts.getAllowedLocations': {
		riskLevel: 'read',
		description: 'Returns the trust boundary info for a given service account',
	},
	'iamCredentials.serviceAccounts.signBlob': {
		riskLevel: 'destructive',
		description:
			"Signs a blob using a service account's system-managed private key",
	},
	'iamCredentials.serviceAccounts.signJwt': {
		riskLevel: 'destructive',
		description:
			"Signs a JWT using a service account's system-managed private key",
	},
	'logging.entries.copy': {
		riskLevel: 'write',
		description:
			'Copies a set of log entries from a log bucket to a Cloud Storage bucket',
	},
	'logging.entries.list': {
		riskLevel: 'read',
		description:
			'List log entries from projects, folders or organizations (resourceNames), filtered with the Logging query language. Add a `timestamp>="<RFC 3339>"` filter and orderBy "timestamp desc" for recent entries; without them a page can come back empty with a nextPageToken, which means keep paging',
	},
	'logging.entries.write': {
		riskLevel: 'write',
		description:
			'Writes log entries to Logging. This API method is the only way to send log entries to Logging',
	},
	'logging.exclusions.create': {
		riskLevel: 'write',
		description:
			'Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded',
	},
	'logging.exclusions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an exclusion in the _Default sink',
	},
	'logging.exclusions.get': {
		riskLevel: 'read',
		description: 'Gets the description of an exclusion in the _Default sink',
	},
	'logging.exclusions.list': {
		riskLevel: 'read',
		description:
			'Lists all the exclusions on the _Default sink in a parent resource (paged with pageToken / nextPageToken)',
	},
	'logging.exclusions.patch': {
		riskLevel: 'write',
		description:
			'Changes one or more properties of an existing exclusion in the _Default sink',
	},
	'logging.getCmekSettings': {
		riskLevel: 'read',
		description:
			'Gets the Logging CMEK settings for the given resource.Note: CMEK for the Log Router can be configured for Google Cloud projects, folders, organizations, and billing accounts. Once configured for an organization, it applies to all projects and folders in the Google Cloud organization.See Configure CMEK for Cloud Logging (https://docs.cloud.google.com/logging/docs/routing/managed-encryption) for...',
	},
	'logging.getSettings': {
		riskLevel: 'read',
		description:
			'Gets the settings for the given resource.Note: Settings can be retrieved for Google Cloud projects, folders, organizations, and billing accounts.See View default resource settings for Logging (https://docs.cloud.google.com/logging/docs/default-settings#view-org-settings) for more information',
	},
	'logging.locations.buckets.create': {
		riskLevel: 'write',
		description:
			"Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed",
	},
	'logging.locations.buckets.createAsync': {
		riskLevel: 'write',
		description:
			"Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed",
	},
	'logging.locations.buckets.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted",
	},
	'logging.locations.buckets.get': {
		riskLevel: 'read',
		description: 'Gets a log bucket',
	},
	'logging.locations.buckets.links.create': {
		riskLevel: 'write',
		description:
			'Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link',
	},
	'logging.locations.buckets.links.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a link. This will also delete the corresponding BigQuery linked dataset',
	},
	'logging.locations.buckets.links.get': {
		riskLevel: 'read',
		description: 'Gets a link',
	},
	'logging.locations.buckets.links.list': {
		riskLevel: 'read',
		description: 'Lists links (paged with pageToken / nextPageToken)',
	},
	'logging.locations.buckets.list': {
		riskLevel: 'read',
		description: 'Lists log buckets (paged with pageToken / nextPageToken)',
	},
	'logging.locations.buckets.patch': {
		riskLevel: 'write',
		description:
			"Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed",
	},
	'logging.locations.buckets.undelete': {
		riskLevel: 'write',
		description:
			'Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days',
	},
	'logging.locations.buckets.updateAsync': {
		riskLevel: 'write',
		description:
			"Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed",
	},
	'logging.locations.buckets.views.create': {
		riskLevel: 'write',
		description:
			'Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views',
	},
	'logging.locations.buckets.views.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view',
	},
	'logging.locations.buckets.views.get': {
		riskLevel: 'read',
		description: 'Gets a view on a log bucket',
	},
	'logging.locations.buckets.views.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'logging.locations.buckets.views.list': {
		riskLevel: 'read',
		description:
			'Lists views on a log bucket (paged with pageToken / nextPageToken)',
	},
	'logging.locations.buckets.views.patch': {
		riskLevel: 'write',
		description:
			'Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view',
	},
	'logging.locations.buckets.views.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors',
	},
	'logging.locations.buckets.views.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking',
	},
	'logging.locations.get': {
		riskLevel: 'read',
		description: 'Gets information about a location',
	},
	'logging.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service.This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: Global locations: If name is empty, the method lists the public locations available to all projects. Project-specific locations: If name follows the format projects/{project}, the method lists locations visible to that... (paged with pageToken / nextPageToken)',
	},
	'logging.locations.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'logging.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'logging.locations.operations.list': {
		riskLevel: 'read',
		description:
			"Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED (paged with pageToken / nextPageToken)",
	},
	'logging.logs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries',
	},
	'logging.logs.list': {
		riskLevel: 'read',
		description:
			'Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed (paged with pageToken / nextPageToken)',
	},
	'logging.metrics.create': {
		riskLevel: 'write',
		description: 'Creates a logs-based metric',
	},
	'logging.metrics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a logs-based metric',
	},
	'logging.metrics.get': {
		riskLevel: 'read',
		description: 'Gets a logs-based metric',
	},
	'logging.metrics.list': {
		riskLevel: 'read',
		description:
			'Lists logs-based metrics (paged with pageToken / nextPageToken)',
	},
	'logging.metrics.update': {
		riskLevel: 'write',
		description: 'Creates or updates a logs-based metric',
	},
	'logging.monitoredResourceDescriptors.list': {
		riskLevel: 'read',
		description:
			'Lists the descriptors for monitored resource types used by Logging (paged with pageToken / nextPageToken)',
	},
	'logging.sinks.create': {
		riskLevel: 'write',
		description:
			"Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination",
	},
	'logging.sinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted',
	},
	'logging.sinks.get': {
		riskLevel: 'read',
		description: 'Gets a sink',
	},
	'logging.sinks.list': {
		riskLevel: 'read',
		description: 'Lists sinks (paged with pageToken / nextPageToken)',
	},
	'logging.sinks.update': {
		riskLevel: 'write',
		description:
			'Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field',
	},
	'logging.updateCmekSettings': {
		riskLevel: 'write',
		description:
			'Updates the Log Router CMEK settings for the given resource.Note: CMEK for the Log Router can currently only be configured for Google Cloud organizations. Once configured, it applies to all projects and folders in the Google Cloud organization.UpdateCmekSettings fails when any of the following are true: The value of kms_key_name is invalid',
	},
	'logging.updateSettings': {
		riskLevel: 'write',
		description:
			"Updates the settings for the given resource. This method applies to all feature configurations for organization and folders.UpdateSettings fails when any of the following are true: The value of storage_location either isn't supported by Logging or violates the location OrgPolicy",
	},
	'monitoring.alertPolicies.create': {
		riskLevel: 'write',
		description:
			'Creates a new alerting policy.Design your application to single-thread API calls that modify the state of alerting policies in a single project. This includes calls to CreateAlertPolicy, DeleteAlertPolicy and UpdateAlertPolicy',
	},
	'monitoring.alertPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an alerting policy.Design your application to single-thread API calls that modify the state of alerting policies in a single project. This includes calls to CreateAlertPolicy, DeleteAlertPolicy and UpdateAlertPolicy',
	},
	'monitoring.alertPolicies.get': {
		riskLevel: 'read',
		description: 'Gets a single alerting policy',
	},
	'monitoring.alertPolicies.list': {
		riskLevel: 'read',
		description:
			'Lists the existing alerting policies for the workspace (paged with pageToken / nextPageToken)',
	},
	'monitoring.alertPolicies.patch': {
		riskLevel: 'write',
		description:
			'Updates an alerting policy. You can either replace the entire policy with a new one or replace only certain fields in the current alerting policy by specifying the fields to be updated via updateMask',
	},
	'monitoring.alerts.get': {
		riskLevel: 'read',
		description: 'Gets a single alert',
	},
	'monitoring.alerts.list': {
		riskLevel: 'read',
		description:
			'Lists the existing alerts for the metrics scope of the project (paged with pageToken / nextPageToken)',
	},
	'monitoring.groups.create': {
		riskLevel: 'write',
		description: 'Creates a new group',
	},
	'monitoring.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an existing group',
	},
	'monitoring.groups.get': {
		riskLevel: 'read',
		description: 'Gets a single group',
	},
	'monitoring.groups.list': {
		riskLevel: 'read',
		description:
			'Lists the existing groups (paged with pageToken / nextPageToken)',
	},
	'monitoring.groups.members.list': {
		riskLevel: 'read',
		description:
			'Lists the monitored resources that are members of a group (paged with pageToken / nextPageToken)',
	},
	'monitoring.groups.update': {
		riskLevel: 'write',
		description:
			'Updates an existing group. You can change any group attributes except name',
	},
	'monitoring.metricDescriptors.create': {
		riskLevel: 'write',
		description:
			'Creates a new metric descriptor. The creation is executed asynchronously',
	},
	'monitoring.metricDescriptors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a metric descriptor. Only user-created custom metrics (https://cloud.google.com/monitoring/custom-metrics) can be deleted',
	},
	'monitoring.metricDescriptors.get': {
		riskLevel: 'read',
		description: 'Gets a single metric descriptor',
	},
	'monitoring.metricDescriptors.list': {
		riskLevel: 'read',
		description:
			'Lists metric descriptors that match a filter (paged with pageToken / nextPageToken)',
	},
	'monitoring.monitoredResourceDescriptors.get': {
		riskLevel: 'read',
		description: 'Gets a single monitored resource descriptor',
	},
	'monitoring.monitoredResourceDescriptors.list': {
		riskLevel: 'read',
		description:
			'Lists monitored resource descriptors that match a filter (paged with pageToken / nextPageToken)',
	},
	'monitoring.notificationChannelDescriptors.get': {
		riskLevel: 'read',
		description:
			'Gets a single channel descriptor. The descriptor indicates which fields are expected / permitted for a notification channel of the given type',
	},
	'monitoring.notificationChannelDescriptors.list': {
		riskLevel: 'read',
		description:
			'Lists the descriptors for supported channel types. The use of descriptors makes it possible for new channel types to be dynamically added (paged with pageToken / nextPageToken)',
	},
	'monitoring.notificationChannels.create': {
		riskLevel: 'write',
		description:
			'Creates a new notification channel, representing a single notification endpoint such as an email address, SMS number, or PagerDuty service.Design your application to single-thread API calls that modify the state of notification channels in a single project. This includes calls to CreateNotificationChannel, DeleteNotificationChannel and UpdateNotificationChannel',
	},
	'monitoring.notificationChannels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a notification channel.Design your application to single-thread API calls that modify the state of notification channels in a single project. This includes calls to CreateNotificationChannel, DeleteNotificationChannel and UpdateNotificationChannel',
	},
	'monitoring.notificationChannels.get': {
		riskLevel: 'read',
		description:
			'Gets a single notification channel. The channel includes the relevant configuration details with which the channel was created',
	},
	'monitoring.notificationChannels.getVerificationCode': {
		riskLevel: 'write',
		description:
			'Requests a verification code for an already verified channel that can then be used in a call to VerifyNotificationChannel() on a different channel with an equivalent identity in the same or in a different project. This makes it possible to copy a channel between projects without requiring manual reverification of the channel',
	},
	'monitoring.notificationChannels.list': {
		riskLevel: 'read',
		description:
			'Lists the notification channels that have been created for the project. To list the types of notification channels that are supported, use the ListNotificationChannelDescriptors method (paged with pageToken / nextPageToken)',
	},
	'monitoring.notificationChannels.patch': {
		riskLevel: 'write',
		description:
			'Updates a notification channel. Fields not specified in the field mask remain unchanged.Design your application to single-thread API calls that modify the state of notification channels in a single project',
	},
	'monitoring.notificationChannels.sendVerificationCode': {
		riskLevel: 'destructive',
		description:
			'Causes a verification code to be delivered to the channel. The code can then be supplied in VerifyNotificationChannel to verify the channel',
	},
	'monitoring.notificationChannels.verify': {
		riskLevel: 'write',
		description:
			'Verifies a NotificationChannel by proving receipt of the code delivered to the channel as a result of calling SendNotificationChannelVerificationCode',
	},
	'monitoring.services.create': {
		riskLevel: 'write',
		description: 'Create a Service',
	},
	'monitoring.services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Soft delete this Service',
	},
	'monitoring.services.get': {
		riskLevel: 'read',
		description: 'Get the named Service',
	},
	'monitoring.services.list': {
		riskLevel: 'read',
		description:
			'List Services for this Metrics Scope (paged with pageToken / nextPageToken)',
	},
	'monitoring.services.patch': {
		riskLevel: 'write',
		description: 'Update this Service',
	},
	'monitoring.services.serviceLevelObjectives.create': {
		riskLevel: 'write',
		description: 'Create a ServiceLevelObjective for the given Service',
	},
	'monitoring.services.serviceLevelObjectives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the given ServiceLevelObjective',
	},
	'monitoring.services.serviceLevelObjectives.get': {
		riskLevel: 'read',
		description: 'Get a ServiceLevelObjective by name',
	},
	'monitoring.services.serviceLevelObjectives.list': {
		riskLevel: 'read',
		description:
			'List the ServiceLevelObjectives for the given Service (paged with pageToken / nextPageToken)',
	},
	'monitoring.services.serviceLevelObjectives.patch': {
		riskLevel: 'write',
		description: 'Update the given ServiceLevelObjective',
	},
	'monitoring.snoozes.create': {
		riskLevel: 'write',
		description:
			'Creates a Snooze that will prevent alerts, which match the provided criteria, from being opened. The Snooze applies for a specific time interval',
	},
	'monitoring.snoozes.get': {
		riskLevel: 'read',
		description: 'Retrieves a Snooze by name',
	},
	'monitoring.snoozes.list': {
		riskLevel: 'read',
		description:
			'Lists the Snoozes associated with a project. Can optionally pass in filter, which specifies predicates to match Snoozes (paged with pageToken / nextPageToken)',
	},
	'monitoring.snoozes.patch': {
		riskLevel: 'write',
		description:
			'Updates a Snooze, identified by its name, with the parameters in the given Snooze object',
	},
	'monitoring.timeSeries.create': {
		riskLevel: 'write',
		description:
			'Creates or adds data to one or more time series. The response is empty if all time series in the request were written',
	},
	'monitoring.timeSeries.createService': {
		riskLevel: 'write',
		description:
			'Creates or adds data to one or more service time series. A service time series is a time series for a metric from a Google Cloud service',
	},
	'monitoring.timeSeries.list': {
		riskLevel: 'read',
		description:
			'Lists time series that match a filter (paged with pageToken / nextPageToken)',
	},
	'monitoring.timeSeries.query': {
		riskLevel: 'read',
		description:
			'Queries time series by using Monitoring Query Language (MQL). We recommend using PromQL instead of MQL',
	},
	'monitoring.uptimeCheckConfigs.create': {
		riskLevel: 'write',
		description: 'Creates a new Uptime check configuration',
	},
	'monitoring.uptimeCheckConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an Uptime check configuration. Note that this method will fail if the Uptime check configuration is referenced by an alert policy or other dependent configs that would be rendered invalid by the deletion',
	},
	'monitoring.uptimeCheckConfigs.get': {
		riskLevel: 'read',
		description: 'Gets a single Uptime check configuration',
	},
	'monitoring.uptimeCheckConfigs.list': {
		riskLevel: 'read',
		description:
			'Lists the existing valid Uptime check configurations for the project (leaving out any invalid configurations) (paged with pageToken / nextPageToken)',
	},
	'monitoring.uptimeCheckConfigs.patch': {
		riskLevel: 'write',
		description:
			'Updates an Uptime check configuration. You can either replace the entire configuration with a new one or replace only certain fields in the current configuration by specifying the fields to be updated via updateMask',
	},
	'monitoring.uptimeCheckIps.list': {
		riskLevel: 'read',
		description:
			'Returns the list of IP addresses that checkers run from (paged with pageToken / nextPageToken)',
	},
	'pubsub.schemas.commit': {
		riskLevel: 'write',
		description: 'Commits a new schema revision to an existing schema',
	},
	'pubsub.schemas.create': {
		riskLevel: 'write',
		description: 'Creates a schema',
	},
	'pubsub.schemas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a schema',
	},
	'pubsub.schemas.deleteRevision': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a specific schema revision',
	},
	'pubsub.schemas.get': {
		riskLevel: 'read',
		description: 'Gets a schema',
	},
	'pubsub.schemas.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'pubsub.schemas.list': {
		riskLevel: 'read',
		description:
			'Lists schemas in a project (paged with pageToken / nextPageToken)',
	},
	'pubsub.schemas.listRevisions': {
		riskLevel: 'read',
		description:
			'Lists all schema revisions for the named schema (paged with pageToken / nextPageToken)',
	},
	'pubsub.schemas.rollback': {
		riskLevel: 'destructive',
		description:
			'Creates a new schema revision that is a copy of the provided revision_id',
	},
	'pubsub.schemas.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'pubsub.schemas.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error',
	},
	'pubsub.schemas.validate': {
		riskLevel: 'write',
		description: 'Validates a schema',
	},
	'pubsub.schemas.validateMessage': {
		riskLevel: 'write',
		description: 'Validates a message against a schema',
	},
	'pubsub.snapshots.create': {
		riskLevel: 'write',
		description:
			'Creates a snapshot from the requested subscription. Snapshots are used in [Seek](https://cloud.google.com/pubsub/docs/replay-overview) operations, which allow you to manage message acknowledgments in bulk',
	},
	'pubsub.snapshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an existing snapshot. Snapshots are used in Seek operations, which allow you to manage message acknowledgments in bulk',
	},
	'pubsub.snapshots.get': {
		riskLevel: 'read',
		description:
			'Gets the configuration details of a snapshot. Snapshots are used in [Seek](https://cloud.google.com/pubsub/docs/replay-overview) operations, which allow you to manage message acknowledgments in bulk',
	},
	'pubsub.snapshots.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'pubsub.snapshots.list': {
		riskLevel: 'read',
		description:
			'Lists the existing snapshots. Snapshots are used in Seek operations, which allow you to manage message acknowledgments in bulk (paged with pageToken / nextPageToken)',
	},
	'pubsub.snapshots.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing snapshot by updating the fields specified in the update mask. Snapshots are used in [Seek](https://cloud.google.com/pubsub/docs/replay-overview) operations, which allow you to manage message acknowledgments in bulk',
	},
	'pubsub.snapshots.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'pubsub.snapshots.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error',
	},
	'pubsub.subscriptions.acknowledge': {
		riskLevel: 'write',
		description:
			'Acknowledges the messages associated with the `ack_ids` in the `AcknowledgeRequest`. The Pub/Sub system can remove the relevant messages from the subscription',
	},
	'pubsub.subscriptions.create': {
		riskLevel: 'write',
		description:
			'Creates a subscription to a given topic. See the resource name rules',
	},
	'pubsub.subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an existing subscription. All messages retained in the subscription are immediately dropped',
	},
	'pubsub.subscriptions.detach': {
		riskLevel: 'destructive',
		description:
			'Detaches a subscription from this topic. All messages retained in the subscription are dropped',
	},
	'pubsub.subscriptions.get': {
		riskLevel: 'read',
		description: 'Gets the configuration details of a subscription',
	},
	'pubsub.subscriptions.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'pubsub.subscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists matching subscriptions (paged with pageToken / nextPageToken)',
	},
	'pubsub.subscriptions.modifyAckDeadline': {
		riskLevel: 'write',
		description:
			'Modifies the ack deadline for a specific message. This method is useful to indicate that more time is needed to process a message by the subscriber, or to make the message available for redelivery if the processing was interrupted',
	},
	'pubsub.subscriptions.modifyPushConfig': {
		riskLevel: 'write',
		description:
			'Modifies the `PushConfig` for a specified subscription. This may be used to change a push subscription to a pull one (signified by an empty `PushConfig`) or vice versa, or change the endpoint URL and other attributes of a push subscription',
	},
	'pubsub.subscriptions.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing subscription by updating the fields specified in the update mask. Note that certain properties of a subscription, such as its topic, are not modifiable',
	},
	'pubsub.subscriptions.pull': {
		riskLevel: 'write',
		description:
			'Pull messages from a subscription (ack them afterwards with pubsub.subscriptions.acknowledge, or they come back)',
	},
	'pubsub.subscriptions.seek': {
		riskLevel: 'destructive',
		description:
			'Seeks an existing subscription to a point in time or to a given snapshot, whichever is provided in the request. Snapshots are used in Seek operations, which allow you to manage message acknowledgments in bulk',
	},
	'pubsub.subscriptions.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'pubsub.subscriptions.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error',
	},
	'pubsub.topics.create': {
		riskLevel: 'write',
		description:
			'Creates the given topic with the given name. See the resource name rules',
	},
	'pubsub.topics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the topic with the given name. Returns `NOT_FOUND` if the topic does not exist',
	},
	'pubsub.topics.get': {
		riskLevel: 'read',
		description: 'Gets the configuration of a topic',
	},
	'pubsub.topics.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'pubsub.topics.list': {
		riskLevel: 'read',
		description: 'Lists matching topics (paged with pageToken / nextPageToken)',
	},
	'pubsub.topics.patch': {
		riskLevel: 'write',
		description:
			'Updates an existing topic by updating the fields specified in the update mask. Note that certain properties of a topic are not modifiable',
	},
	'pubsub.topics.publish': {
		riskLevel: 'destructive',
		description:
			'Publish messages to a topic: each message has `data` (base64) and optional `attributes`',
	},
	'pubsub.topics.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified resource. Replaces any existing policy',
	},
	'pubsub.topics.snapshots.list': {
		riskLevel: 'read',
		description:
			'Lists the names of the snapshots on this topic. Snapshots are used in [Seek](https://cloud.google.com/pubsub/docs/replay-overview) operations, which allow you to manage message acknowledgments in bulk (paged with pageToken / nextPageToken)',
	},
	'pubsub.topics.subscriptions.list': {
		riskLevel: 'read',
		description:
			'Lists the names of the attached subscriptions on this topic (paged with pageToken / nextPageToken)',
	},
	'pubsub.topics.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error',
	},
	'resourceManager.capabilityConfigs.create': {
		riskLevel: 'write',
		description:
			'Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied',
	},
	'resourceManager.capabilityConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.capabilityConfigs.get': {
		riskLevel: 'read',
		description:
			'Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.capabilityConfigs.list': {
		riskLevel: 'read',
		description:
			'Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.capabilityConfigs.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.effectiveTags.list': {
		riskLevel: 'read',
		description:
			'Return a list of effective tags for the given Google Cloud resource, as specified in `parent` (paged with pageToken / nextPageToken)',
	},
	'resourceManager.fetchResourceSemantics': {
		riskLevel: 'read',
		description: 'Returns the semantics associated with the specified resource',
	},
	'resourceManager.folders.boundaries.create': {
		riskLevel: 'write',
		description:
			'Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied',
	},
	'resourceManager.folders.boundaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.folders.boundaries.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.folders.boundaries.list': {
		riskLevel: 'read',
		description:
			'Lists Boundaries that are direct children of the specified organization or folder resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.folders.boundaries.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.folders.capabilities.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Capability identified by the supplied resource name',
	},
	'resourceManager.folders.capabilities.patch': {
		riskLevel: 'write',
		description: 'Updates the Capability',
	},
	'resourceManager.folders.capabilityConfigs.create': {
		riskLevel: 'write',
		description:
			'Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied',
	},
	'resourceManager.folders.capabilityConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.folders.capabilityConfigs.get': {
		riskLevel: 'read',
		description:
			'Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.folders.capabilityConfigs.list': {
		riskLevel: 'read',
		description:
			'Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.folders.capabilityConfigs.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.folders.create': {
		riskLevel: 'write',
		description:
			'Creates a folder in the resource hierarchy. Returns an `Operation` which can be used to track the progress of the folder creation workflow',
	},
	'resourceManager.folders.delete': {
		riskLevel: 'destructive',
		description:
			'Requests deletion of a folder. The folder is moved into the DELETE_REQUESTED state immediately, and is deleted approximately 30 days later',
	},
	'resourceManager.folders.get': {
		riskLevel: 'read',
		description:
			'Retrieves a folder identified by the supplied resource name. Valid folder resource names have the format `folders/{folder_id}` (for example, `folders/1234`)',
	},
	'resourceManager.folders.getBoundaryConfig': {
		riskLevel: 'read',
		description:
			'Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`)',
	},
	'resourceManager.folders.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a folder. The returned policy may be empty if no such policy or resource exists',
	},
	'resourceManager.folders.list': {
		riskLevel: 'read',
		description:
			'Lists the folders that are direct descendants of supplied parent resource. `list()` provides a strongly consistent view of the folders underneath the specified parent resource. `list()` returns folders sorted based upon the (ascending) lexical ordering of their display_name. The caller must have `resourcemanager.folders.list` permission on the identified parent (paged with pageToken / nextPageToken)',
	},
	'resourceManager.folders.move': {
		riskLevel: 'destructive',
		description:
			'Moves a folder under a new resource parent. Returns an `Operation` which can be used to track the progress of the folder move workflow',
	},
	'resourceManager.folders.patch': {
		riskLevel: 'write',
		description:
			'Updates a folder, changing its `display_name`. Changes to the folder `display_name` will be rejected if they violate either the `display_name` formatting rules or the naming constraints described in the CreateFolder documentation',
	},
	'resourceManager.folders.search': {
		riskLevel: 'read',
		description:
			'Searches for folders that match specific filter criteria. `search()` provides an eventually consistent view of the folders a user has access to which meet the specified filter criteria. This will only return folders on which the caller has the permission `resourcemanager.folders.get` (paged with pageToken / nextPageToken)',
	},
	'resourceManager.folders.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on a folder, replacing any existing policy. The `resource` field should be the folder\'s resource name, for example: "folders/1234"',
	},
	'resourceManager.folders.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified folder. The `resource` field should be the folder\'s resource name, for example: "folders/1234"',
	},
	'resourceManager.folders.undelete': {
		riskLevel: 'write',
		description:
			'Cancels the deletion request for a folder. This method may be called on a folder in any state',
	},
	'resourceManager.folders.updateBoundaryConfig': {
		riskLevel: 'write',
		description:
			'Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`)',
	},
	'resourceManager.liens.create': {
		riskLevel: 'write',
		description:
			'Creates a Lien which applies to the resource denoted by the `parent` field. Callers of this method will require permission on the `parent` resource',
	},
	'resourceManager.liens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Lien by `name`. Callers of this method will require permission on the `parent` resource',
	},
	'resourceManager.liens.get': {
		riskLevel: 'read',
		description:
			'Retrieves a Lien by `name`. Callers of this method will require permission on the `parent` resource',
	},
	'resourceManager.liens.list': {
		riskLevel: 'read',
		description:
			'Lists all Liens applied to the `parent` resource. Callers of this method will require permission on the `parent` resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.locations.effectiveTagBindingCollections.get': {
		riskLevel: 'read',
		description: 'Returns effective tag bindings on a GCP resource',
	},
	'resourceManager.locations.tagBindingCollections.get': {
		riskLevel: 'read',
		description: 'Returns tag bindings directly attached to a GCP resource',
	},
	'resourceManager.locations.tagBindingCollections.patch': {
		riskLevel: 'write',
		description:
			'Updates tag bindings directly attached to a GCP resource. Update_mask can be kept empty or "*"',
	},
	'resourceManager.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'resourceManager.organizations.boundaries.create': {
		riskLevel: 'write',
		description:
			'Creates a Boundary under a parent Folder or Organization. Creating a Boundary triggers the creation of a Management Project if one is not supplied',
	},
	'resourceManager.organizations.boundaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.organizations.boundaries.get': {
		riskLevel: 'read',
		description:
			'Retrieves the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.organizations.boundaries.list': {
		riskLevel: 'read',
		description:
			'Lists Boundaries that are direct children of the specified organization or folder resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.organizations.boundaries.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name` and `resource_filter.tag_filter.tag_value` of the Boundary identified by the specified `name` (for example, `folders/123456789/boundaries/my-boundary`)',
	},
	'resourceManager.organizations.capabilityConfigs.create': {
		riskLevel: 'write',
		description:
			'Creates a CapabilityConfig under a parent Organization, Folder or Project. Creating a CapabilityConfig triggers the creation of a Management Project if one is not supplied',
	},
	'resourceManager.organizations.capabilityConfigs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.organizations.capabilityConfigs.get': {
		riskLevel: 'read',
		description:
			'Retrieves the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.organizations.capabilityConfigs.list': {
		riskLevel: 'read',
		description:
			'Lists CapabilityConfigs that are direct children of the specified organization, folder or project resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.organizations.capabilityConfigs.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name`, `types` and `boundaries` of the CapabilityConfig identified by the specified `name` (for example, `folders/123456789/capabilityConfigs/my-capability-config`)',
	},
	'resourceManager.organizations.get': {
		riskLevel: 'read',
		description:
			'Fetches an organization resource identified by the specified resource name',
	},
	'resourceManager.organizations.getBoundaryConfig': {
		riskLevel: 'read',
		description:
			'Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`)',
	},
	'resourceManager.organizations.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for an organization resource. The policy may be empty if no such policy or resource exists',
	},
	'resourceManager.organizations.search': {
		riskLevel: 'read',
		description:
			'Searches organization resources that are visible to the user and satisfy the specified filter. This method returns organizations in an unspecified order (paged with pageToken / nextPageToken)',
	},
	'resourceManager.organizations.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on an organization resource. Replaces any existing policy',
	},
	'resourceManager.organizations.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns the permissions that a caller has on the specified organization. The `resource` field should be the organization\'s resource name, for example: "organizations/123"',
	},
	'resourceManager.organizations.updateBoundaryConfig': {
		riskLevel: 'write',
		description:
			'Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`)',
	},
	'resourceManager.projects.create': {
		riskLevel: 'write',
		description:
			'Requests that a new project be created. The result is an `Operation` which can be used to track the creation process',
	},
	'resourceManager.projects.delete': {
		riskLevel: 'destructive',
		description:
			'Marks the project identified by the specified `name` (for example, `projects/415104041262`) for deletion. This method will only affect the project if it has a lifecycle state of ACTIVE',
	},
	'resourceManager.projects.get': {
		riskLevel: 'read',
		description:
			'Retrieves the project identified by the specified `name` (for example, `projects/415104041262`). The caller must have `resourcemanager.projects.get` permission for this project',
	},
	'resourceManager.projects.getIamPolicy': {
		riskLevel: 'read',
		description: "Read a project's IAM policy: who has which role",
	},
	'resourceManager.projects.list': {
		riskLevel: 'read',
		description:
			'Lists projects that are direct children of the specified folder or organization resource. `list()` provides a strongly consistent view of the projects underneath the specified parent resource. `list()` returns projects sorted based upon the (ascending) lexical ordering of their `display_name`. The caller must have `resourcemanager.projects.list` permission on the identified parent (paged with pageToken / nextPageToken)',
	},
	'resourceManager.projects.move': {
		riskLevel: 'destructive',
		description:
			'Moves a project to another place in your resource hierarchy, under a new resource parent. Returns an operation which can be used to track the process of the project move workflow',
	},
	'resourceManager.projects.patch': {
		riskLevel: 'write',
		description:
			'Updates the `display_name` and labels of the project identified by the specified `name` (for example, `projects/415104041262`). Deleting all labels requires an update mask for labels field',
	},
	'resourceManager.projects.search': {
		riskLevel: 'read',
		description:
			'Searches for projects on which the caller has the `resourcemanager.projects.get` permission and that match the specified query. This method returns projects in an unspecified order (paged with pageToken / nextPageToken)',
	},
	'resourceManager.projects.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			"Replace a project's IAM policy (read it first and send it back with its etag, or you may drop other people's roles)",
	},
	'resourceManager.projects.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified project, in the format `projects/{ProjectIdOrNumber}`, for example, `projects/123`',
	},
	'resourceManager.projects.undelete': {
		riskLevel: 'write',
		description:
			'Restores the project identified by the specified `name` (for example, `projects/415104041262`). You can only use this method for a project that has a lifecycle state of DELETE_REQUESTED',
	},
	'resourceManager.tagBindings.create': {
		riskLevel: 'write',
		description:
			'Creates a TagBinding between a TagValue and a Google Cloud resource',
	},
	'resourceManager.tagBindings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a TagBinding',
	},
	'resourceManager.tagBindings.list': {
		riskLevel: 'read',
		description:
			'Lists the TagBindings for the given Google Cloud resource, as specified with `parent`. NOTE: The `parent` field is expected to be a full resource name: https://cloud.google.com/apis/design/resource_names#full_resource_name (paged with pageToken / nextPageToken)',
	},
	'resourceManager.tagKeys.create': {
		riskLevel: 'write',
		description:
			'Creates a new TagKey. If another request with the same parameters is sent while the original request is in process, the second request will receive an error',
	},
	'resourceManager.tagKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a TagKey. The TagKey cannot be deleted if it has any child TagValues',
	},
	'resourceManager.tagKeys.get': {
		riskLevel: 'read',
		description:
			'Retrieves a TagKey. This method will return `PERMISSION_DENIED` if the key does not exist or the user does not have permission to view it',
	},
	'resourceManager.tagKeys.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a TagKey. The returned policy may be empty if no such policy or resource exists',
	},
	'resourceManager.tagKeys.getNamespaced': {
		riskLevel: 'read',
		description:
			'Retrieves a TagKey by its namespaced name. This method will return `PERMISSION_DENIED` if the key does not exist or the user does not have permission to view it',
	},
	'resourceManager.tagKeys.list': {
		riskLevel: 'read',
		description:
			'Lists all TagKeys for a parent resource (paged with pageToken / nextPageToken)',
	},
	'resourceManager.tagKeys.patch': {
		riskLevel: 'write',
		description: 'Updates the attributes of the TagKey resource',
	},
	'resourceManager.tagKeys.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			"Sets the access control policy on a TagKey, replacing any existing policy. The `resource` field should be the TagKey's resource name",
	},
	'resourceManager.tagKeys.testIamPermissions': {
		riskLevel: 'read',
		description:
			"Returns permissions that a caller has on the specified TagKey. The `resource` field should be the TagKey's resource name",
	},
	'resourceManager.tagValues.create': {
		riskLevel: 'write',
		description:
			'Creates a TagValue as a child of the specified TagKey. If a another request with the same parameters is sent while the original request is in process the second request will receive an error',
	},
	'resourceManager.tagValues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a TagValue. The TagValue cannot have any bindings when it is deleted',
	},
	'resourceManager.tagValues.get': {
		riskLevel: 'read',
		description:
			'Retrieves a TagValue. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it',
	},
	'resourceManager.tagValues.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a TagValue. The returned policy may be empty if no such policy or resource exists',
	},
	'resourceManager.tagValues.getNamespaced': {
		riskLevel: 'read',
		description:
			'Retrieves a TagValue by its namespaced name. This method will return `PERMISSION_DENIED` if the value does not exist or the user does not have permission to view it',
	},
	'resourceManager.tagValues.list': {
		riskLevel: 'read',
		description:
			'Lists all TagValues for a specific TagKey (paged with pageToken / nextPageToken)',
	},
	'resourceManager.tagValues.patch': {
		riskLevel: 'write',
		description: 'Updates the attributes of the TagValue resource',
	},
	'resourceManager.tagValues.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			"Sets the access control policy on a TagValue, replacing any existing policy. The `resource` field should be the TagValue's resource name",
	},
	'resourceManager.tagValues.tagHolds.create': {
		riskLevel: 'write',
		description:
			'Creates a TagHold. Returns ALREADY_EXISTS if a TagHold with the same resource and origin exists under the same TagValue',
	},
	'resourceManager.tagValues.tagHolds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a TagHold',
	},
	'resourceManager.tagValues.tagHolds.list': {
		riskLevel: 'read',
		description:
			'Lists TagHolds under a TagValue (paged with pageToken / nextPageToken)',
	},
	'resourceManager.tagValues.testIamPermissions': {
		riskLevel: 'read',
		description:
			"Returns permissions that a caller has on the specified TagValue. The `resource` field should be the TagValue's resource name",
	},
	'run.locations.builds.submit': {
		riskLevel: 'write',
		description: 'Submits a build in a given project',
	},
	'run.locations.exportImage': {
		riskLevel: 'write',
		description: 'Export image for a given resource',
	},
	'run.locations.exportImageMetadata': {
		riskLevel: 'read',
		description: 'Export image metadata for a given resource',
	},
	'run.locations.exportMetadata': {
		riskLevel: 'read',
		description: 'Export generated customer metadata for a given resource',
	},
	'run.locations.exportProjectMetadata': {
		riskLevel: 'read',
		description: 'Export generated customer metadata for a given project',
	},
	'run.locations.instances.create': {
		riskLevel: 'write',
		description: 'Creates an Instance',
	},
	'run.locations.instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Instance',
	},
	'run.locations.instances.get': {
		riskLevel: 'read',
		description: 'Gets an Instance',
	},
	'run.locations.instances.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the IAM Access Control policy currently in effect for the given Instance. This result does not include any inherited policies',
	},
	'run.locations.instances.list': {
		riskLevel: 'read',
		description:
			'Lists Instances. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.instances.patch': {
		riskLevel: 'write',
		description: 'Updates an Instance',
	},
	'run.locations.instances.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the IAM Access control policy for the specified Instance. Overwrites any existing policy',
	},
	'run.locations.instances.start': {
		riskLevel: 'write',
		description: 'Starts an Instance',
	},
	'run.locations.instances.stop': {
		riskLevel: 'destructive',
		description: 'Stops an Instance',
	},
	'run.locations.instances.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified Instance. There are no permissions required for making this API call',
	},
	'run.locations.jobs.create': {
		riskLevel: 'write',
		description: 'Creates a Job',
	},
	'run.locations.jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Job',
	},
	'run.locations.jobs.executions.cancel': {
		riskLevel: 'write',
		description: 'Cancels an Execution',
	},
	'run.locations.jobs.executions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an Execution',
	},
	'run.locations.jobs.executions.exportStatus': {
		riskLevel: 'read',
		description: 'Read the status of an image export operation',
	},
	'run.locations.jobs.executions.get': {
		riskLevel: 'read',
		description: 'Gets information about an Execution',
	},
	'run.locations.jobs.executions.list': {
		riskLevel: 'read',
		description:
			'Lists Executions from a Job. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.jobs.executions.tasks.get': {
		riskLevel: 'read',
		description: 'Gets information about a Task',
	},
	'run.locations.jobs.executions.tasks.list': {
		riskLevel: 'read',
		description:
			'Lists Tasks from an Execution of a Job (paged with pageToken / nextPageToken)',
	},
	'run.locations.jobs.get': {
		riskLevel: 'read',
		description: 'Gets information about a Job',
	},
	'run.locations.jobs.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the IAM Access Control policy currently in effect for the given Job. This result does not include any inherited policies',
	},
	'run.locations.jobs.list': {
		riskLevel: 'read',
		description:
			'Lists Jobs. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.jobs.patch': {
		riskLevel: 'write',
		description: 'Updates a Job',
	},
	'run.locations.jobs.run': {
		riskLevel: 'destructive',
		description: 'Triggers creation of a new Execution of this Job',
	},
	'run.locations.jobs.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the IAM Access control policy for the specified Job. Overwrites any existing policy',
	},
	'run.locations.jobs.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified Project. There are no permissions required for making this API call',
	},
	'run.locations.operations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result',
	},
	'run.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'run.locations.operations.list': {
		riskLevel: 'read',
		description:
			"Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED` (paged with pageToken / nextPageToken)",
	},
	'run.locations.operations.wait': {
		riskLevel: 'write',
		description:
			'Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned',
	},
	'run.locations.services.create': {
		riskLevel: 'write',
		description: 'Creates a new Service in a given project and location',
	},
	'run.locations.services.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Service. This will cause the Service to stop serving traffic and will delete all revisions',
	},
	'run.locations.services.get': {
		riskLevel: 'read',
		description: 'Gets information about a Service',
	},
	'run.locations.services.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the IAM Access Control policy currently in effect for the given Cloud Run Service. This result does not include any inherited policies',
	},
	'run.locations.services.list': {
		riskLevel: 'read',
		description:
			'Lists Services. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.services.patch': {
		riskLevel: 'write',
		description: 'Updates a Service',
	},
	'run.locations.services.revisions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Revision',
	},
	'run.locations.services.revisions.exportStatus': {
		riskLevel: 'read',
		description: 'Read the status of an image export operation',
	},
	'run.locations.services.revisions.get': {
		riskLevel: 'read',
		description: 'Gets information about a Revision',
	},
	'run.locations.services.revisions.list': {
		riskLevel: 'read',
		description:
			'Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.services.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the IAM Access control policy for the specified Service. Overwrites any existing policy',
	},
	'run.locations.services.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified Project. There are no permissions required for making this API call',
	},
	'run.locations.sourceUploads.upload': {
		riskLevel: 'write',
		description:
			'Uploads a source archive to a Google Cloud Storage bucket through Cloud Run. The uploaded source object should be used for Cloud Run resource deployments; pass the bytes in `file` (body fields go up with them in one multipart request)',
	},
	'run.locations.workerPools.create': {
		riskLevel: 'write',
		description: 'Creates a new WorkerPool in a given project and location',
	},
	'run.locations.workerPools.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a WorkerPool',
	},
	'run.locations.workerPools.get': {
		riskLevel: 'read',
		description: 'Gets information about a WorkerPool',
	},
	'run.locations.workerPools.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the IAM Access Control policy currently in effect for the given Cloud Run WorkerPool. This result does not include any inherited policies',
	},
	'run.locations.workerPools.list': {
		riskLevel: 'read',
		description:
			'Lists WorkerPools. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.workerPools.patch': {
		riskLevel: 'write',
		description: 'Updates a WorkerPool',
	},
	'run.locations.workerPools.revisions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Revision',
	},
	'run.locations.workerPools.revisions.get': {
		riskLevel: 'read',
		description: 'Gets information about a Revision',
	},
	'run.locations.workerPools.revisions.list': {
		riskLevel: 'read',
		description:
			'Lists Revisions from a given Service, or from a given location. Results are sorted by creation time, descending (paged with pageToken / nextPageToken)',
	},
	'run.locations.workerPools.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the IAM Access control policy for the specified WorkerPool. Overwrites any existing policy',
	},
	'run.locations.workerPools.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on the specified Project. There are no permissions required for making this API call',
	},
	'scheduler.locations.get': {
		riskLevel: 'read',
		description: 'Gets information about a location',
	},
	'scheduler.locations.getCmekConfig': {
		riskLevel: 'read',
		description: 'Gets the Scheduler config in the project/region',
	},
	'scheduler.locations.jobs.create': {
		riskLevel: 'write',
		description: 'Creates a job',
	},
	'scheduler.locations.jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a job',
	},
	'scheduler.locations.jobs.get': {
		riskLevel: 'read',
		description: 'Gets a job',
	},
	'scheduler.locations.jobs.list': {
		riskLevel: 'read',
		description: 'Lists jobs (paged with pageToken / nextPageToken)',
	},
	'scheduler.locations.jobs.patch': {
		riskLevel: 'write',
		description: 'Updates a job. If successful, the updated Job is returned',
	},
	'scheduler.locations.jobs.pause': {
		riskLevel: 'write',
		description:
			'Pauses a job. If a job is paused then the system will stop executing the job until it is re-enabled via ResumeJob',
	},
	'scheduler.locations.jobs.resume': {
		riskLevel: 'write',
		description:
			'Resume a job. This method reenables a job after it has been Job.State.PAUSED',
	},
	'scheduler.locations.jobs.run': {
		riskLevel: 'destructive',
		description:
			'Forces a job to run now. When this method is called, Cloud Scheduler will dispatch the job, even if the job is already running',
	},
	'scheduler.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations... (paged with pageToken / nextPageToken)',
	},
	'scheduler.locations.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'scheduler.locations.operations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result',
	},
	'scheduler.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'scheduler.locations.operations.list': {
		riskLevel: 'read',
		description:
			"Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED` (paged with pageToken / nextPageToken)",
	},
	'scheduler.locations.updateCmekConfig': {
		riskLevel: 'write',
		description: 'Initializes or Updates the a scheduler config',
	},
	'secretManager.locations.get': {
		riskLevel: 'read',
		description: 'Gets information about a location',
	},
	'secretManager.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations... (paged with pageToken / nextPageToken)',
	},
	'secretManager.locations.secrets.addVersion': {
		riskLevel: 'write',
		description:
			'Creates a new SecretVersion containing secret data and attaches it to an existing Secret',
	},
	'secretManager.locations.secrets.create': {
		riskLevel: 'write',
		description: 'Creates a new Secret containing no SecretVersions',
	},
	'secretManager.locations.secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Secret',
	},
	'secretManager.locations.secrets.enableManagedRotation': {
		riskLevel: 'write',
		description:
			'Enables the managed rotation feature for a Secret. This method can only be triggered once for a secret',
	},
	'secretManager.locations.secrets.get': {
		riskLevel: 'read',
		description: 'Gets metadata for a given Secret',
	},
	'secretManager.locations.secrets.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a secret. Returns empty policy if the secret exists and does not have a policy set',
	},
	'secretManager.locations.secrets.list': {
		riskLevel: 'read',
		description: 'Lists Secrets (paged with pageToken / nextPageToken)',
	},
	'secretManager.locations.secrets.patch': {
		riskLevel: 'write',
		description: 'Updates metadata of an existing Secret',
	},
	'secretManager.locations.secrets.rotateSecret': {
		riskLevel: 'write',
		description:
			'Do a managed rotation for a Secret. This can only be triggered after Managed rotation has been enabled',
	},
	'secretManager.locations.secrets.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified secret. Replaces any existing policy',
	},
	'secretManager.locations.secrets.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has for the specified secret. If the secret does not exist, this call returns an empty set of permissions, not a NOT_FOUND error',
	},
	'secretManager.locations.secrets.versions.access': {
		riskLevel: 'read',
		description:
			'Accesses a SecretVersion. This call returns the secret data. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion',
	},
	'secretManager.locations.secrets.versions.destroy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data',
	},
	'secretManager.locations.secrets.versions.disable': {
		riskLevel: 'destructive',
		description:
			'Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED',
	},
	'secretManager.locations.secrets.versions.enable': {
		riskLevel: 'write',
		description:
			'Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED',
	},
	'secretManager.locations.secrets.versions.get': {
		riskLevel: 'read',
		description:
			'Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion',
	},
	'secretManager.locations.secrets.versions.list': {
		riskLevel: 'read',
		description:
			'Lists SecretVersions. This call does not return secret data (paged with pageToken / nextPageToken)',
	},
	'secretManager.secrets.addVersion': {
		riskLevel: 'write',
		description:
			'Creates a new SecretVersion containing secret data and attaches it to an existing Secret',
	},
	'secretManager.secrets.create': {
		riskLevel: 'write',
		description: 'Creates a new Secret containing no SecretVersions',
	},
	'secretManager.secrets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Secret',
	},
	'secretManager.secrets.enableManagedRotation': {
		riskLevel: 'write',
		description:
			'Enables the managed rotation feature for a Secret. This method can only be triggered once for a secret',
	},
	'secretManager.secrets.get': {
		riskLevel: 'read',
		description: 'Gets metadata for a given Secret',
	},
	'secretManager.secrets.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a secret. Returns empty policy if the secret exists and does not have a policy set',
	},
	'secretManager.secrets.list': {
		riskLevel: 'read',
		description: 'Lists Secrets (paged with pageToken / nextPageToken)',
	},
	'secretManager.secrets.patch': {
		riskLevel: 'write',
		description: 'Updates metadata of an existing Secret',
	},
	'secretManager.secrets.rotateSecret': {
		riskLevel: 'write',
		description:
			'Do a managed rotation for a Secret. This can only be triggered after Managed rotation has been enabled',
	},
	'secretManager.secrets.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy on the specified secret. Replaces any existing policy',
	},
	'secretManager.secrets.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has for the specified secret. If the secret does not exist, this call returns an empty set of permissions, not a NOT_FOUND error',
	},
	'secretManager.secrets.versions.access': {
		riskLevel: 'read',
		description:
			"Read a secret version's value (payload.data is base64); `latest` reads the most recently created version, and fails if that one is disabled or destroyed",
	},
	'secretManager.secrets.versions.destroy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Destroys a SecretVersion. Sets the state of the SecretVersion to DESTROYED and irrevocably destroys the secret data',
	},
	'secretManager.secrets.versions.disable': {
		riskLevel: 'destructive',
		description:
			'Disables a SecretVersion. Sets the state of the SecretVersion to DISABLED',
	},
	'secretManager.secrets.versions.enable': {
		riskLevel: 'write',
		description:
			'Enables a SecretVersion. Sets the state of the SecretVersion to ENABLED',
	},
	'secretManager.secrets.versions.get': {
		riskLevel: 'read',
		description:
			'Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the most recently created SecretVersion',
	},
	'secretManager.secrets.versions.list': {
		riskLevel: 'read',
		description:
			'Lists SecretVersions. This call does not return secret data (paged with pageToken / nextPageToken)',
	},
	'serviceUsage.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'serviceUsage.operations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result',
	},
	'serviceUsage.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'serviceUsage.operations.list': {
		riskLevel: 'read',
		description:
			"Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED` (paged with pageToken / nextPageToken)",
	},
	'serviceUsage.services.batchEnable': {
		riskLevel: 'write',
		description:
			'Turn up to 20 APIs on for a project in one call (serviceIds like pubsub.googleapis.com); returns a long-running operation; if one fails, none turn on. Calls to them can still answer 403 "has not been used in project ... or it is disabled" for a minute or two after the operation is done; wait and retry',
	},
	'serviceUsage.services.batchGet': {
		riskLevel: 'read',
		description:
			'Returns the service configurations and enabled states for a given list of services',
	},
	'serviceUsage.services.disable': {
		riskLevel: 'destructive',
		description: 'Turn an API off for a project; calls to it start failing',
	},
	'serviceUsage.services.enable': {
		riskLevel: 'write',
		description:
			'Turn an API on for a project (name = projects/<project>/services/<api>.googleapis.com); returns a long-running operation. Calls to the API can still answer 403 "has not been used in project ... or it is disabled" for a minute or two after the operation is done; wait and retry',
	},
	'serviceUsage.services.get': {
		riskLevel: 'read',
		description:
			'Returns the service configuration and enabled state for a given service',
	},
	'serviceUsage.services.list': {
		riskLevel: 'read',
		description:
			'List all services available to the specified project, and the current state of those services with respect to the project. The list includes all public services, all services for which the calling user has the `servicemanagement.services.bind` permission, and all services that have already been enabled on the project (paged with pageToken / nextPageToken)',
	},
	'sql.backupRuns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the backup taken by a backup run',
	},
	'sql.backupRuns.get': {
		riskLevel: 'read',
		description:
			'Retrieves a resource containing information about a backup run',
	},
	'sql.backupRuns.insert': {
		riskLevel: 'write',
		description: 'Creates a new backup run on demand',
	},
	'sql.backupRuns.list': {
		riskLevel: 'read',
		description:
			'Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time (paged with pageToken / nextPageToken)',
	},
	'sql.backups.createBackup': {
		riskLevel: 'write',
		description:
			'Creates a backup for a Cloud SQL instance. This API can be used only to create on-demand backups',
	},
	'sql.backups.deleteBackup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the backup',
	},
	'sql.backups.getBackup': {
		riskLevel: 'read',
		description: 'Retrieves a resource containing information about a backup',
	},
	'sql.backups.listBackups': {
		riskLevel: 'read',
		description:
			'Lists all backups associated with the project (paged with pageToken / nextPageToken)',
	},
	'sql.backups.updateBackup': {
		riskLevel: 'write',
		description:
			'Updates the retention period and description of the backup. You can use this API to update final backups only',
	},
	'sql.blueGreenDeployments.create': {
		riskLevel: 'write',
		description:
			'Creates a blue-green deployment under a given project and location',
	},
	'sql.blueGreenDeployments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a blue-green deployment',
	},
	'sql.blueGreenDeployments.get': {
		riskLevel: 'read',
		description:
			'Retrieves a blue-green deployment resource under a given project and location',
	},
	'sql.blueGreenDeployments.list': {
		riskLevel: 'read',
		description:
			'Lists blue-green deployments under a given project (paged with pageToken / nextPageToken)',
	},
	'sql.blueGreenDeployments.switchover': {
		riskLevel: 'destructive',
		description: 'Switches over to green instance for a blue-green deployment',
	},
	'sql.connect.generateEphemeral': {
		riskLevel: 'write',
		description:
			'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database',
	},
	'sql.connect.get': {
		riskLevel: 'read',
		description: 'Retrieves connect settings about a Cloud SQL instance',
	},
	'sql.connect.resolve': {
		riskLevel: 'read',
		description:
			'Retrieves connect settings about a Cloud SQL instance using the instance DNS name',
	},
	'sql.databases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a database from a Cloud SQL instance',
	},
	'sql.databases.get': {
		riskLevel: 'read',
		description:
			'Retrieves a resource containing information about a database inside a Cloud SQL instance',
	},
	'sql.databases.insert': {
		riskLevel: 'write',
		description:
			"Inserts a resource containing information about a database inside a Cloud SQL instance. **Note:** You can't modify the default character set and collation",
	},
	'sql.databases.list': {
		riskLevel: 'read',
		description: 'Lists databases in the specified Cloud SQL instance',
	},
	'sql.databases.patch': {
		riskLevel: 'write',
		description:
			'Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics',
	},
	'sql.databases.update': {
		riskLevel: 'write',
		description:
			'Updates a resource containing information about a database inside a Cloud SQL instance',
	},
	'sql.flags.list': {
		riskLevel: 'read',
		description: 'Lists all available database flags for Cloud SQL instances',
	},
	'sql.instances.acquireSsrsLease': {
		riskLevel: 'write',
		description:
			'Acquire a lease for the setup of SQL Server Reporting Services (SSRS)',
	},
	'sql.instances.addEntraIdCertificate': {
		riskLevel: 'write',
		description:
			'Adds a new Entra ID certificate for the specified instance. If an Entra ID certificate was previously added but never used in a certificate rotation, this operation replaces that version',
	},
	'sql.instances.addServerCa': {
		riskLevel: 'write',
		description:
			'Adds a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation',
	},
	'sql.instances.addServerCertificate': {
		riskLevel: 'write',
		description:
			'Add a new trusted server certificate version for the specified instance using Certificate Authority Service (CAS) server CA. Required to prepare for a certificate rotation',
	},
	'sql.instances.clone': {
		riskLevel: 'write',
		description:
			'Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart',
	},
	'sql.instances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Cloud SQL instance',
	},
	'sql.instances.demote': {
		riskLevel: 'destructive',
		description:
			'Demotes an existing standalone instance to be a Cloud SQL read replica for an external database server',
	},
	'sql.instances.demoteMaster': {
		riskLevel: 'destructive',
		description:
			'Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server',
	},
	'sql.instances.executeSql': {
		riskLevel: 'destructive',
		description: 'Execute SQL statements',
	},
	'sql.instances.export': {
		riskLevel: 'write',
		description:
			'Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file',
	},
	'sql.instances.failover': {
		riskLevel: 'destructive',
		description:
			'Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary',
	},
	'sql.instances.get': {
		riskLevel: 'read',
		description:
			'Retrieves a resource containing information about a Cloud SQL instance',
	},
	'sql.instances.getDiskShrinkConfig': {
		riskLevel: 'read',
		description: 'Get Disk Shrink Config for a given instance',
	},
	'sql.instances.getLatestRecoveryTime': {
		riskLevel: 'read',
		description: 'Get Latest Recovery Time for a given instance',
	},
	'sql.instances.import': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage',
	},
	'sql.instances.insert': {
		riskLevel: 'write',
		description: 'Creates a new Cloud SQL instance',
	},
	'sql.instances.list': {
		riskLevel: 'read',
		description:
			'Lists instances under a given project (paged with pageToken / nextPageToken)',
	},
	'sql.instances.listEntraIdCertificates': {
		riskLevel: 'read',
		description:
			'Lists all versions of EntraID certificates for the specified instance. There can be up to three sets of certificates listed: the certificate that is currently in use, a future that has been added but not yet used to sign a certificate, and a certificate that has been rotated out',
	},
	'sql.instances.listServerCas': {
		riskLevel: 'read',
		description:
			'Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out',
	},
	'sql.instances.listServerCertificates': {
		riskLevel: 'read',
		description:
			'Lists all versions of server certificates and certificate authorities (CAs) for the specified instance. There can be up to three sets of certs listed: the certificate that is currently in use, a future that has been added but not yet used to sign a certificate, and a certificate that has been rotated out',
	},
	'sql.instances.patch': {
		riskLevel: 'write',
		description:
			'Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics',
	},
	'sql.instances.performDiskShrink': {
		riskLevel: 'destructive',
		description: 'Perform Disk Shrink on primary instance',
	},
	'sql.instances.pointInTimeRestore': {
		riskLevel: 'write',
		description:
			'Point in time restore for an instance managed by Google Cloud Backup and Disaster Recovery',
	},
	'sql.instances.preCheckMajorVersionUpgrade': {
		riskLevel: 'write',
		description: 'Execute MVU Pre-checks',
	},
	'sql.instances.promoteReplica': {
		riskLevel: 'destructive',
		description:
			'Promotes the read replica instance to be an independent Cloud SQL primary instance. Using this operation might cause your instance to restart',
	},
	'sql.instances.reencrypt': {
		riskLevel: 'write',
		description: 'Reencrypt CMEK instance with latest key version',
	},
	'sql.instances.releaseSsrsLease': {
		riskLevel: 'write',
		description:
			'Release a lease for the setup of SQL Server Reporting Services (SSRS)',
	},
	'sql.instances.rescheduleMaintenance': {
		riskLevel: 'write',
		description: 'Reschedules the maintenance on the given instance',
	},
	'sql.instances.resetReplicaSize': {
		riskLevel: 'write',
		description: 'Reset Replica Size to primary instance disk size',
	},
	'sql.instances.resetSslConfig': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all client certificates and generates a new server SSL certificate for the instance',
	},
	'sql.instances.restart': {
		riskLevel: 'destructive',
		description: 'Restarts a Cloud SQL instance',
	},
	'sql.instances.restoreBackup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart',
	},
	'sql.instances.rotateEntraIdCertificate': {
		riskLevel: 'write',
		description:
			'Rotates the server certificate version to one previously added with the addEntraIdCertificate method',
	},
	'sql.instances.rotateServerCa': {
		riskLevel: 'write',
		description:
			'Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method. For instances that have enabled Certificate Authority Service (CAS) based server CA, use RotateServerCertificate to rotate the server certificate',
	},
	'sql.instances.rotateServerCertificate': {
		riskLevel: 'write',
		description:
			'Rotates the server certificate version to one previously added with the addServerCertificate method. For instances not using Certificate Authority Service (CAS) server CA, use RotateServerCa instead',
	},
	'sql.instances.startExternalSync': {
		riskLevel: 'write',
		description: 'Start External primary instance migration',
	},
	'sql.instances.startReplica': {
		riskLevel: 'write',
		description: 'Starts the replication in the read replica instance',
	},
	'sql.instances.stopReplica': {
		riskLevel: 'write',
		description: 'Stops the replication in the read replica instance',
	},
	'sql.instances.switchover': {
		riskLevel: 'destructive',
		description:
			'Switches over from the primary instance to the DR replica instance',
	},
	'sql.instances.truncateLog': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Truncate MySQL general and slow query log tables MySQL only',
	},
	'sql.instances.update': {
		riskLevel: 'write',
		description:
			'Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart',
	},
	'sql.instances.verifyExternalSyncSettings': {
		riskLevel: 'write',
		description: 'Verify External primary instance external sync settings',
	},
	'sql.operations.cancel': {
		riskLevel: 'write',
		description:
			'Cancels an instance operation that has been performed on an instance',
	},
	'sql.operations.get': {
		riskLevel: 'read',
		description:
			'Retrieves an instance operation that has been performed on an instance',
	},
	'sql.operations.list': {
		riskLevel: 'read',
		description:
			'Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time (paged with pageToken / nextPageToken)',
	},
	'sql.sslCerts.createEphemeral': {
		riskLevel: 'write',
		description:
			'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database',
	},
	'sql.sslCerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted',
	},
	'sql.sslCerts.get': {
		riskLevel: 'read',
		description:
			'Retrieves a particular SSL certificate. Does not include the private key (required for usage)',
	},
	'sql.sslCerts.insert': {
		riskLevel: 'write',
		description:
			'Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted',
	},
	'sql.sslCerts.list': {
		riskLevel: 'read',
		description: 'Lists all of the current SSL certificates for the instance',
	},
	'sql.tiers.list': {
		riskLevel: 'read',
		description:
			'Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For more information, see https://cloud.google.com/sql/pricing',
	},
	'sql.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a user from a Cloud SQL instance',
	},
	'sql.users.get': {
		riskLevel: 'read',
		description: 'Retrieves a resource containing information about a user',
	},
	'sql.users.insert': {
		riskLevel: 'write',
		description: 'Creates a new user in a Cloud SQL instance',
	},
	'sql.users.list': {
		riskLevel: 'read',
		description: 'Lists users in the specified Cloud SQL instance',
	},
	'sql.users.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing user in a Cloud SQL instance',
	},
	'sql.workloadCaptures.list': {
		riskLevel: 'read',
		description: 'Lists all captured workloads associated with the instance',
	},
	'sql.workloadCaptures.start': {
		riskLevel: 'write',
		description:
			'Starts capturing the SQL queries, transactions, and other operations executed on the primary instance. This traffic is securely stored and forms a "captured workload"',
	},
	'sql.workloadCaptures.startReplay': {
		riskLevel: 'write',
		description:
			'Starts executing a captured workload on a separate Cloud SQL instance provisioned for workload replay. This target instance simulates the production environment without affecting the primary instance',
	},
	'sql.workloadCaptures.stop': {
		riskLevel: 'destructive',
		description:
			'Stops capturing the query traffic and related operations executed on the primary instance',
	},
	'sql.workloadCaptures.stopReplay': {
		riskLevel: 'write',
		description:
			'Stops an active workload replay on the target Cloud SQL replay instance',
	},
	'storage.anywhereCaches.disable': {
		riskLevel: 'destructive',
		description: 'Disables an Anywhere Cache instance',
	},
	'storage.anywhereCaches.get': {
		riskLevel: 'read',
		description: 'Returns the metadata of an Anywhere Cache instance',
	},
	'storage.anywhereCaches.insert': {
		riskLevel: 'write',
		description: 'Creates an Anywhere Cache instance',
	},
	'storage.anywhereCaches.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Anywhere Cache instances of the bucket matching the criteria (paged with pageToken / nextPageToken)',
	},
	'storage.anywhereCaches.resume': {
		riskLevel: 'write',
		description: 'Resumes a disabled Anywhere Cache instance',
	},
	'storage.anywhereCaches.update': {
		riskLevel: 'write',
		description: 'Updates the config of an Anywhere Cache instance',
	},
	'storage.bucketAccessControls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the ACL entry for the specified entity on the specified bucket',
	},
	'storage.bucketAccessControls.get': {
		riskLevel: 'read',
		description:
			'Returns the ACL entry for the specified entity on the specified bucket',
	},
	'storage.bucketAccessControls.insert': {
		riskLevel: 'write',
		description: 'Creates a new ACL entry on the specified bucket',
	},
	'storage.bucketAccessControls.list': {
		riskLevel: 'read',
		description: 'Retrieves ACL entries on the specified bucket',
	},
	'storage.bucketAccessControls.patch': {
		riskLevel: 'write',
		description: 'Patches an ACL entry on the specified bucket',
	},
	'storage.bucketAccessControls.update': {
		riskLevel: 'write',
		description: 'Updates an ACL entry on the specified bucket',
	},
	'storage.buckets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an empty bucket. Deletions are permanent unless soft delete is enabled on the bucket',
	},
	'storage.buckets.get': {
		riskLevel: 'read',
		description: 'Returns metadata for the specified bucket',
	},
	'storage.buckets.getIamPolicy': {
		riskLevel: 'read',
		description: 'Returns an IAM policy for the specified bucket',
	},
	'storage.buckets.getStorageLayout': {
		riskLevel: 'read',
		description:
			'Returns the storage layout configuration for the specified bucket. Note that this operation requires storage.objects.list permission',
	},
	'storage.buckets.insert': {
		riskLevel: 'write',
		description: 'Creates a new bucket',
	},
	'storage.buckets.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of buckets for a given project (paged with pageToken / nextPageToken)',
	},
	'storage.buckets.lockRetentionPolicy': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Locks retention policy on a bucket',
	},
	'storage.buckets.operations.advanceRelocateBucket': {
		riskLevel: 'write',
		description:
			'Starts asynchronous advancement of the relocate bucket operation in the case of required write downtime, to allow it to lock the bucket at the source location, and proceed with the bucket location swap. The server makes a best effort to advance the relocate bucket operation, but success is not guaranteed',
	},
	'storage.buckets.operations.cancel': {
		riskLevel: 'write',
		description:
			'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed',
	},
	'storage.buckets.operations.get': {
		riskLevel: 'read',
		description: 'Gets the latest state of a long-running operation',
	},
	'storage.buckets.operations.list': {
		riskLevel: 'read',
		description:
			'Lists operations that match the specified filter in the request (paged with pageToken / nextPageToken)',
	},
	'storage.buckets.patch': {
		riskLevel: 'write',
		description:
			'Patches a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate',
	},
	'storage.buckets.relocate': {
		riskLevel: 'write',
		description:
			'Initiates a long-running Relocate Bucket operation on the specified bucket',
	},
	'storage.buckets.restore': {
		riskLevel: 'write',
		description: 'Restores a soft-deleted bucket',
	},
	'storage.buckets.setIamPolicy': {
		riskLevel: 'destructive',
		description: 'Updates an IAM policy for the specified bucket',
	},
	'storage.buckets.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Tests a set of permissions on the given bucket to see which, if any, are held by the caller',
	},
	'storage.buckets.update': {
		riskLevel: 'write',
		description:
			'Updates a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate',
	},
	'storage.defaultObjectAccessControls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the default object ACL entry for the specified entity on the specified bucket',
	},
	'storage.defaultObjectAccessControls.get': {
		riskLevel: 'read',
		description:
			'Returns the default object ACL entry for the specified entity on the specified bucket',
	},
	'storage.defaultObjectAccessControls.insert': {
		riskLevel: 'write',
		description:
			'Creates a new default object ACL entry on the specified bucket',
	},
	'storage.defaultObjectAccessControls.list': {
		riskLevel: 'read',
		description: 'Retrieves default object ACL entries on the specified bucket',
	},
	'storage.defaultObjectAccessControls.patch': {
		riskLevel: 'write',
		description: 'Patches a default object ACL entry on the specified bucket',
	},
	'storage.defaultObjectAccessControls.update': {
		riskLevel: 'write',
		description: 'Updates a default object ACL entry on the specified bucket',
	},
	'storage.folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a folder. Only applicable to buckets with hierarchical namespace enabled',
	},
	'storage.folders.deleteRecursive': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a folder recursively. Only applicable to buckets with hierarchical namespace enabled',
	},
	'storage.folders.get': {
		riskLevel: 'read',
		description:
			'Returns metadata for the specified folder. Only applicable to buckets with hierarchical namespace enabled',
	},
	'storage.folders.insert': {
		riskLevel: 'write',
		description:
			'Creates a new folder. Only applicable to buckets with hierarchical namespace enabled',
	},
	'storage.folders.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of folders matching the criteria. Only applicable to buckets with hierarchical namespace enabled (paged with pageToken / nextPageToken)',
	},
	'storage.folders.rename': {
		riskLevel: 'write',
		description:
			'Renames a source folder to a destination folder. Only applicable to buckets with hierarchical namespace enabled',
	},
	'storage.hmacKeys.create': {
		riskLevel: 'write',
		description: 'Creates a new HMAC key for the specified service account',
	},
	'storage.hmacKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an HMAC key',
	},
	'storage.hmacKeys.get': {
		riskLevel: 'read',
		description: "Retrieves an HMAC key's metadata",
	},
	'storage.hmacKeys.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of HMAC keys matching the criteria (paged with pageToken / nextPageToken)',
	},
	'storage.hmacKeys.update': {
		riskLevel: 'write',
		description:
			'Updates the state of an HMAC key. See the [HMAC Key resource descriptor](https://cloud.google.com/storage/docs/json_api/v1/projects/hmacKeys/update#request-body) for valid states',
	},
	'storage.managedFolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes a managed folder',
	},
	'storage.managedFolders.get': {
		riskLevel: 'read',
		description: 'Returns metadata of the specified managed folder',
	},
	'storage.managedFolders.getIamPolicy': {
		riskLevel: 'read',
		description: 'Returns an IAM policy for the specified managed folder',
	},
	'storage.managedFolders.insert': {
		riskLevel: 'write',
		description: 'Creates a new managed folder',
	},
	'storage.managedFolders.list': {
		riskLevel: 'read',
		description:
			'Lists managed folders in the given bucket (paged with pageToken / nextPageToken)',
	},
	'storage.managedFolders.setIamPolicy': {
		riskLevel: 'destructive',
		description: 'Updates an IAM policy for the specified managed folder',
	},
	'storage.managedFolders.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Tests a set of permissions on the given managed folder to see which, if any, are held by the caller',
	},
	'storage.managedFolders.update': {
		riskLevel: 'write',
		description: 'Updates a managed folder using patch semantics',
	},
	'storage.notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently deletes a notification subscription',
	},
	'storage.notifications.get': {
		riskLevel: 'read',
		description: 'View a notification configuration',
	},
	'storage.notifications.insert': {
		riskLevel: 'write',
		description: 'Creates a notification subscription for a given bucket',
	},
	'storage.notifications.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of notification subscriptions for a given bucket',
	},
	'storage.objectAccessControls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes the ACL entry for the specified entity on the specified object',
	},
	'storage.objectAccessControls.get': {
		riskLevel: 'read',
		description:
			'Returns the ACL entry for the specified entity on the specified object',
	},
	'storage.objectAccessControls.insert': {
		riskLevel: 'write',
		description: 'Creates a new ACL entry on the specified object',
	},
	'storage.objectAccessControls.list': {
		riskLevel: 'read',
		description: 'Retrieves ACL entries on the specified object',
	},
	'storage.objectAccessControls.patch': {
		riskLevel: 'write',
		description: 'Patches an ACL entry on the specified object',
	},
	'storage.objectAccessControls.update': {
		riskLevel: 'write',
		description: 'Updates an ACL entry on the specified object',
	},
	'storage.objects.bulkRestore': {
		riskLevel: 'write',
		description:
			'Initiates a long-running bulk restore operation on the specified bucket',
	},
	'storage.objects.compose': {
		riskLevel: 'write',
		description:
			'Concatenates a list of existing objects into a new object in the same bucket',
	},
	'storage.objects.copy': {
		riskLevel: 'write',
		description:
			'Copies a source object to a destination object. Optionally overrides metadata',
	},
	'storage.objects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an object and its metadata. Deletions are permanent if versioning is not enabled for the bucket, or if the generation parameter is used',
	},
	'storage.objects.download': {
		riskLevel: 'read',
		description: "Download an object's bytes (returned as a file)",
	},
	'storage.objects.get': {
		riskLevel: 'read',
		description: 'Retrieves an object or its metadata',
	},
	'storage.objects.getIamPolicy': {
		riskLevel: 'read',
		description: 'Returns an IAM policy for the specified object',
	},
	'storage.objects.insert': {
		riskLevel: 'write',
		description:
			"Upload an object to a bucket: `file` with the bytes and `name`. Object fields sent next to `file` (contentType, metadata, cacheControl) go up with it in one multipart request; for an empty object pass `data:,` as `file`; change an existing object's metadata with storage.objects.patch",
	},
	'storage.objects.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of objects matching the criteria (paged with pageToken / nextPageToken)',
	},
	'storage.objects.move': {
		riskLevel: 'destructive',
		description:
			'Moves the source object to the destination object in the same bucket',
	},
	'storage.objects.patch': {
		riskLevel: 'write',
		description: "Patches an object's metadata",
	},
	'storage.objects.restore': {
		riskLevel: 'write',
		description: 'Restores a soft-deleted object',
	},
	'storage.objects.rewrite': {
		riskLevel: 'write',
		description:
			'Rewrites a source object to a destination object. Optionally overrides metadata',
	},
	'storage.objects.setIamPolicy': {
		riskLevel: 'destructive',
		description: 'Updates an IAM policy for the specified object',
	},
	'storage.objects.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Tests a set of permissions on the given object to see which, if any, are held by the caller',
	},
	'storage.objects.update': {
		riskLevel: 'write',
		description: "Updates an object's metadata",
	},
	'storage.objects.viewFullContext': {
		riskLevel: 'read',
		description:
			'Retrieves a specific object context with its extended data for a given object',
	},
	'storage.rapidCaches.disable': {
		riskLevel: 'destructive',
		description: 'Disables a Rapid Cache instance',
	},
	'storage.rapidCaches.get': {
		riskLevel: 'read',
		description: 'Returns the metadata of a Rapid Cache instance',
	},
	'storage.rapidCaches.insert': {
		riskLevel: 'write',
		description: 'Creates a Rapid Cache instance',
	},
	'storage.rapidCaches.list': {
		riskLevel: 'read',
		description:
			'Returns a list of Rapid Cache instances of the bucket (paged with pageToken / nextPageToken)',
	},
	'storage.rapidCaches.update': {
		riskLevel: 'write',
		description: 'Updates the configuration of a Rapid Cache instance',
	},
	'storage.serviceAccount.get': {
		riskLevel: 'read',
		description:
			"Get the email address of this project's Google Cloud Storage service account",
	},
	'tasks.locations.get': {
		riskLevel: 'read',
		description: 'Gets information about a location',
	},
	'tasks.locations.getCmekConfig': {
		riskLevel: 'read',
		description:
			'Gets the CMEK config. Gets the Customer Managed Encryption Key configured with the Cloud Tasks location',
	},
	'tasks.locations.list': {
		riskLevel: 'read',
		description:
			'Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/{project}`, the method lists locations... (paged with pageToken / nextPageToken)',
	},
	'tasks.locations.operations.get': {
		riskLevel: 'read',
		description:
			'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service',
	},
	'tasks.locations.queues.create': {
		riskLevel: 'write',
		description:
			'Creates a queue. Queues created with this method allow tasks to live for a maximum of 31 days',
	},
	'tasks.locations.queues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a queue. This command will delete the queue even if it has tasks in it',
	},
	'tasks.locations.queues.get': {
		riskLevel: 'read',
		description: 'Gets a queue',
	},
	'tasks.locations.queues.getIamPolicy': {
		riskLevel: 'read',
		description:
			'Gets the access control policy for a Queue. Returns an empty policy if the resource exists and does not have a policy set',
	},
	'tasks.locations.queues.list': {
		riskLevel: 'read',
		description:
			'Lists queues. Queues are returned in lexicographical order (paged with pageToken / nextPageToken)',
	},
	'tasks.locations.queues.patch': {
		riskLevel: 'write',
		description:
			'Updates a queue. This method creates the queue if it does not exist and updates the queue if it does exist',
	},
	'tasks.locations.queues.pause': {
		riskLevel: 'write',
		description:
			'Pauses the queue. If a queue is paused then the system will stop dispatching tasks until the queue is resumed via ResumeQueue',
	},
	'tasks.locations.queues.purge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Purges a queue by deleting all of its tasks. All tasks created before this method is called are permanently deleted',
	},
	'tasks.locations.queues.resume': {
		riskLevel: 'write',
		description:
			'Resume a queue. This method resumes a queue after it has been PAUSED or DISABLED',
	},
	'tasks.locations.queues.setIamPolicy': {
		riskLevel: 'destructive',
		description:
			'Sets the access control policy for a Queue. Replaces any existing policy',
	},
	'tasks.locations.queues.tasks.batchCreate': {
		riskLevel: 'write',
		description:
			'Creates a batch of tasks and adds them to a queue. All tasks must be for the same queue',
	},
	'tasks.locations.queues.tasks.batchDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a batch of tasks. This is a non-atomic operation: if deletion fails for some tasks, it can still succeed for others',
	},
	'tasks.locations.queues.tasks.buffer': {
		riskLevel: 'write',
		description:
			'Creates and buffers a new task without the need to explicitly define a Task message. The queue must have HTTP target',
	},
	'tasks.locations.queues.tasks.create': {
		riskLevel: 'write',
		description:
			'Creates a task and adds it to a queue. Tasks cannot be updated after creation; there is no UpdateTask command. * The maximum task size is 100KB',
	},
	'tasks.locations.queues.tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a task. A task can be deleted if it is scheduled or dispatched',
	},
	'tasks.locations.queues.tasks.get': {
		riskLevel: 'read',
		description:
			'Gets a task. After a task is successfully executed or has exhausted its retry attempts, the task is deleted',
	},
	'tasks.locations.queues.tasks.list': {
		riskLevel: 'read',
		description:
			'Lists the tasks in a queue. By default, only the BASIC view is retrieved due to performance considerations; response_view controls the subset of information which is returned (paged with pageToken / nextPageToken)',
	},
	'tasks.locations.queues.tasks.run': {
		riskLevel: 'destructive',
		description:
			'Forces a task to run now. When this method is called, Cloud Tasks will dispatch the task, even if the task is already running, the queue has reached its RateLimits or is PAUSED',
	},
	'tasks.locations.queues.testIamPermissions': {
		riskLevel: 'read',
		description:
			'Returns permissions that a caller has on a Queue. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error',
	},
	'tasks.locations.updateCmekConfig': {
		riskLevel: 'write',
		description:
			'Creates or Updates a CMEK config. Updates the Customer Managed Encryption Key associated with the Cloud Tasks location (Creates if the key does not already exist)',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof googlecloudEndpointsNested
>;
