import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HostingerContext } from '../index';
import { routes } from './routes';
import {
	hostingerEndpointInputSchemas as inputs,
	hostingerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only visit callback fields on the operations that own them. Other URLs are customer content.
function callbackAddress(data: unknown, path: string, writing = false): void {
	if (Array.isArray(data)) {
		for (const item of data) callbackAddress(item, path, writing);
		return;
	}
	if (!data || typeof data !== 'object') return;
	const [key, ...rest] = path.split('.');
	if (!key || !Object.hasOwn(data, key)) return;
	const field: unknown = Reflect.get(data, key);
	if (rest.length) {
		callbackAddress(field, rest.join('.'), writing);
		return;
	}
	if (typeof field !== 'string') return;
	const match = /^(https?:\/\/[^:/@?#]*:)([^/@?#]+)(@.*)$/i.exec(field);
	if (!match) return;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(match[2]!))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(data, key, match[1] + '***' + match[3]);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HostingerContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Hostinger ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		if (
			(id.startsWith('ecommerce.') && id.endsWith('Webhook')) ||
			id === 'ecommerce.listWebhooks'
		)
			for (const path of ['body.url']) callbackAddress(input.data, path, true);
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (
			(id.startsWith('ecommerce.') && id.endsWith('Webhook')) ||
			id === 'ecommerce.listWebhooks'
		)
			for (const path of ['endpoint.url', 'endpoints.url', 'data.url'])
				callbackAddress(raw, path);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Hostinger ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	billing: {
		listCatalogItems: operation('billing.listCatalogItems'),
		createPurchaseOrder: operation('billing.createPurchaseOrder'),
		claimPromotion: operation('billing.claimPromotion'),
		listPromotions: operation('billing.listPromotions'),
		listSubscriptions: operation('billing.listSubscriptions'),
		disableAutoRenewal: operation('billing.disableAutoRenewal'),
		enableAutoRenewal: operation('billing.enableAutoRenewal'),
		renewSubscription: operation('billing.renewSubscription'),
		estimateUpgrade: operation('billing.estimateUpgrade'),
		upgradeSubscription: operation('billing.upgradeSubscription'),
	},
	dns: {
		checkPropagation: operation('dns.checkPropagation'),
		getSnapshot: operation('dns.getSnapshot'),
		listSnapshots: operation('dns.listSnapshots'),
		restoreSnapshot: operation('dns.restoreSnapshot'),
		listRecords: operation('dns.listRecords'),
		deleteRecords: operation('dns.deleteRecords'),
		addRecord: operation('dns.addRecord'),
		updateRecord: operation('dns.updateRecord'),
		resetRecords: operation('dns.resetRecords'),
		validateRecords: operation('dns.validateRecords'),
	},
	domains: {
		suggestNamesFromDescription: operation(
			'domains.suggestNamesFromDescription',
		),
		suggestNamesFromDomain: operation('domains.suggestNamesFromDomain'),
		checkAvailability: operation('domains.checkAvailability'),
		deleteFolder: operation('domains.deleteFolder'),
		updateFolder: operation('domains.updateFolder'),
		addToFolder: operation('domains.addToFolder'),
		removeFromFolder: operation('domains.removeFromFolder'),
		listFolders: operation('domains.listFolders'),
		createFolder: operation('domains.createFolder'),
		getForwarding: operation('domains.getForwarding'),
		updateForwarding: operation('domains.updateForwarding'),
		deleteForwarding: operation('domains.deleteForwarding'),
		createForwarding: operation('domains.createForwarding'),
		getPendingVerification: operation('domains.getPendingVerification'),
		cancelVerification: operation('domains.cancelVerification'),
		getIncomingMove: operation('domains.getIncomingMove'),
		acceptMove: operation('domains.acceptMove'),
		rejectMove: operation('domains.rejectMove'),
		listIncomingMoves: operation('domains.listIncomingMoves'),
		getOutgoingMove: operation('domains.getOutgoingMove'),
		startMove: operation('domains.startMove'),
		cancelMove: operation('domains.cancelMove'),
		listOutgoingMoves: operation('domains.listOutgoingMoves'),
		claimFreeDomain: operation('domains.claimFreeDomain'),
		enableLock: operation('domains.enableLock'),
		disableLock: operation('domains.disableLock'),
		get: operation('domains.get'),
		list: operation('domains.list'),
		purchase: operation('domains.purchase'),
		enablePrivacy: operation('domains.enablePrivacy'),
		disablePrivacy: operation('domains.disablePrivacy'),
		getRenewalInfo: operation('domains.getRenewalInfo'),
		completeSetup: operation('domains.completeSetup'),
		updateNameservers: operation('domains.updateNameservers'),
		claimFreeTransfer: operation('domains.claimFreeTransfer'),
		getTransfer: operation('domains.getTransfer'),
		listTransfers: operation('domains.listTransfers'),
		startTransfer: operation('domains.startTransfer'),
		changeWhoisProfile: operation('domains.changeWhoisProfile'),
		setDefaultWhoisProfile: operation('domains.setDefaultWhoisProfile'),
		clearDefaultWhoisProfile: operation('domains.clearDefaultWhoisProfile'),
		getWhoisProfile: operation('domains.getWhoisProfile'),
		deleteWhoisProfile: operation('domains.deleteWhoisProfile'),
		listWhoisProfiles: operation('domains.listWhoisProfiles'),
		createWhoisProfile: operation('domains.createWhoisProfile'),
		getWhoisProfileUsage: operation('domains.getWhoisProfileUsage'),
	},
	ecommerce: {
		listDiscounts: operation('ecommerce.listDiscounts'),
		createDiscount: operation('ecommerce.createDiscount'),
		emailInvoiceArchive: operation('ecommerce.emailInvoiceArchive'),
		getStorefrontInstructions: operation('ecommerce.getStorefrontInstructions'),
		cancelOrder: operation('ecommerce.cancelOrder'),
		fulfillOrder: operation('ecommerce.fulfillOrder'),
		listOrderInvoices: operation('ecommerce.listOrderInvoices'),
		listOrders: operation('ecommerce.listOrders'),
		markOrderRefunded: operation('ecommerce.markOrderRefunded'),
		resendOrderEmail: operation('ecommerce.resendOrderEmail'),
		getOrder: operation('ecommerce.getOrder'),
		updateOrderTracking: operation('ecommerce.updateOrderTracking'),
		removePaymentMethod: operation('ecommerce.removePaymentMethod'),
		updatePaymentMethod: operation('ecommerce.updatePaymentMethod'),
		listPaymentProviders: operation('ecommerce.listPaymentProviders'),
		getPrintfulConnection: operation('ecommerce.getPrintfulConnection'),
		disconnectPrintful: operation('ecommerce.disconnectPrintful'),
		listPrintfulSuggestions: operation('ecommerce.listPrintfulSuggestions'),
		syncPrintfulProducts: operation('ecommerce.syncPrintfulProducts'),
		changeProductType: operation('ecommerce.changeProductType'),
		deleteProduct: operation('ecommerce.deleteProduct'),
		updateProduct: operation('ecommerce.updateProduct'),
		createDigitalProduct: operation('ecommerce.createDigitalProduct'),
		listProducts: operation('ecommerce.listProducts'),
		createPhysicalProduct: operation('ecommerce.createPhysicalProduct'),
		previewProductTypeChange: operation('ecommerce.previewProductTypeChange'),
		sortProducts: operation('ecommerce.sortProducts'),
		attachProductImage: operation('ecommerce.attachProductImage'),
		listSalesChannels: operation('ecommerce.listSalesChannels'),
		createSalesChannel: operation('ecommerce.createSalesChannel'),
		updateSalesChannel: operation('ecommerce.updateSalesChannel'),
		listShippingProviders: operation('ecommerce.listShippingProviders'),
		deleteShippingRate: operation('ecommerce.deleteShippingRate'),
		updateShippingRate: operation('ecommerce.updateShippingRate'),
		createShippingRate: operation('ecommerce.createShippingRate'),
		setShipping: operation('ecommerce.setShipping'),
		deleteShippingZone: operation('ecommerce.deleteShippingZone'),
		updateShippingZone: operation('ecommerce.updateShippingZone'),
		listShippingZones: operation('ecommerce.listShippingZones'),
		createShippingZone: operation('ecommerce.createShippingZone'),
		deleteStore: operation('ecommerce.deleteStore'),
		renameStore: operation('ecommerce.renameStore'),
		setOrderNotificationEmail: operation('ecommerce.setOrderNotificationEmail'),
		updateStoreSettings: operation('ecommerce.updateStoreSettings'),
		listStores: operation('ecommerce.listStores'),
		createStore: operation('ecommerce.createStore'),
		getStoreMetadata: operation('ecommerce.getStoreMetadata'),
		getSocialProfiles: operation('ecommerce.getSocialProfiles'),
		updateSocialProfiles: operation('ecommerce.updateSocialProfiles'),
		setTaxModel: operation('ecommerce.setTaxModel'),
		listTaxRegionCountries: operation('ecommerce.listTaxRegionCountries'),
		deleteTaxRegion: operation('ecommerce.deleteTaxRegion'),
		updateTaxRegion: operation('ecommerce.updateTaxRegion'),
		listTaxRegions: operation('ecommerce.listTaxRegions'),
		createTaxRegion: operation('ecommerce.createTaxRegion'),
		setTaxRate: operation('ecommerce.setTaxRate'),
		updateVariants: operation('ecommerce.updateVariants'),
		deleteVariant: operation('ecommerce.deleteVariant'),
		listVariants: operation('ecommerce.listVariants'),
		createVariant: operation('ecommerce.createVariant'),
		getWebhook: operation('ecommerce.getWebhook'),
		deleteWebhook: operation('ecommerce.deleteWebhook'),
		updateWebhook: operation('ecommerce.updateWebhook'),
		listWebhooks: operation('ecommerce.listWebhooks'),
		createWebhook: operation('ecommerce.createWebhook'),
		listWebhookSamples: operation('ecommerce.listWebhookSamples'),
		sendWebhookTest: operation('ecommerce.sendWebhookTest'),
		setProductStatus: operation('ecommerce.setProductStatus'),
		setChannelUrl: operation('ecommerce.setChannelUrl'),
		replaceVariantPrices: operation('ecommerce.replaceVariantPrices'),
		uploadProductImage: operation('ecommerce.uploadProductImage'),
		exportProducts: operation('ecommerce.exportProducts'),
	},
	gpu: {
		getInstance: operation('gpu.getInstance'),
		deleteInstance: operation('gpu.deleteInstance'),
		deleteExposedService: operation('gpu.deleteExposedService'),
		listExposedServices: operation('gpu.listExposedServices'),
		exposeService: operation('gpu.exposeService'),
		listInstances: operation('gpu.listInstances'),
		createInstance: operation('gpu.createInstance'),
		getMetrics: operation('gpu.getMetrics'),
		listInstanceTypes: operation('gpu.listInstanceTypes'),
		listOsTemplates: operation('gpu.listOsTemplates'),
		listPools: operation('gpu.listPools'),
	},
	horizons: {
		cloneWebsite: operation('horizons.cloneWebsite'),
		listWebsites: operation('horizons.listWebsites'),
		createWebsite: operation('horizons.createWebsite'),
		editWebsite: operation('horizons.editWebsite'),
		listBackups: operation('horizons.listBackups'),
		publishWebsite: operation('horizons.publishWebsite'),
		getWebsite: operation('horizons.getWebsite'),
		getBuildTask: operation('horizons.getBuildTask'),
	},
	hosting: {
		createBackup: operation('hosting.createBackup'),
		listBackupRequests: operation('hosting.listBackupRequests'),
		listRestores: operation('hosting.listRestores'),
		listBackupSnapshots: operation('hosting.listBackupSnapshots'),
		restoreDatabase: operation('hosting.restoreDatabase'),
		restoreFiles: operation('hosting.restoreFiles'),
		clearCache: operation('hosting.clearCache'),
		getCacheStatus: operation('hosting.getCacheStatus'),
		toggleCachelessMode: operation('hosting.toggleCachelessMode'),
		toggleCache: operation('hosting.toggleCache'),
		disableCdn: operation('hosting.disableCdn'),
		enableCdn: operation('hosting.enableCdn'),
		purgeCdnCache: operation('hosting.purgeCdnCache'),
		getCdnStatus: operation('hosting.getCdnStatus'),
		generateWebsiteImages: operation('hosting.generateWebsiteImages'),
		getWebsiteImages: operation('hosting.getWebsiteImages'),
		listCronJobs: operation('hosting.listCronJobs'),
		createCronJob: operation('hosting.createCronJob'),
		deleteCronJob: operation('hosting.deleteCronJob'),
		getCronJobOutput: operation('hosting.getCronJobOutput'),
		listDatabases: operation('hosting.listDatabases'),
		createDatabase: operation('hosting.createDatabase'),
		deleteDatabase: operation('hosting.deleteDatabase'),
		createRemoteConnection: operation('hosting.createRemoteConnection'),
		deleteRemoteConnection: operation('hosting.deleteRemoteConnection'),
		listRemoteConnections: operation('hosting.listRemoteConnections'),
		repairDatabase: operation('hosting.repairDatabase'),
		setUpDatabase: operation('hosting.setUpDatabase'),
		listDataCenters: operation('hosting.listDataCenters'),
		generateFreeSubdomain: operation('hosting.generateFreeSubdomain'),
		listParkedDomains: operation('hosting.listParkedDomains'),
		parkDomain: operation('hosting.parkDomain'),
		removeParkedDomain: operation('hosting.removeParkedDomain'),
		listSubdomains: operation('hosting.listSubdomains'),
		createSubdomain: operation('hosting.createSubdomain'),
		verifyDomainOwnership: operation('hosting.verifyDomainOwnership'),
		listFiles: operation('hosting.listFiles'),
		getFileContent: operation('hosting.getFileContent'),
		listGitDeployments: operation('hosting.listGitDeployments'),
		getGitDeploymentSettings: operation('hosting.getGitDeploymentSettings'),
		updateGitDeploymentSettings: operation(
			'hosting.updateGitDeploymentSettings',
		),
		deleteGitDeploymentSettings: operation(
			'hosting.deleteGitDeploymentSettings',
		),
		getGitDeploymentLogs: operation('hosting.getGitDeploymentLogs'),
		listGitInstallations: operation('hosting.listGitInstallations'),
		listInstallationRepositories: operation(
			'hosting.listInstallationRepositories',
		),
		deployGitRepository: operation('hosting.deployGitRepository'),
		listGitRepositories: operation('hosting.listGitRepositories'),
		getGitPublicKey: operation('hosting.getGitPublicKey'),
		generateGitKey: operation('hosting.generateGitKey'),
		submitBuildReport: operation('hosting.submitBuildReport'),
		getJob: operation('hosting.getJob'),
		listNodeBuilds: operation('hosting.listNodeBuilds'),
		startNodeBuild: operation('hosting.startNodeBuild'),
		getNodeBuildSettings: operation('hosting.getNodeBuildSettings'),
		replaceNodeBuildSettings: operation('hosting.replaceNodeBuildSettings'),
		getArchiveBuildSettings: operation('hosting.getArchiveBuildSettings'),
		getRepositoryBuildSettings: operation('hosting.getRepositoryBuildSettings'),
		analyzeBuildFailure: operation('hosting.analyzeBuildFailure'),
		getNodeBuild: operation('hosting.getNodeBuild'),
		getNodeBuildLogs: operation('hosting.getNodeBuildLogs'),
		getNodeRuntimeLogs: operation('hosting.getNodeRuntimeLogs'),
		clearRuntimeLogs: operation('hosting.clearRuntimeLogs'),
		restartNodeApp: operation('hosting.restartNodeApp'),
		listNodeVulnerabilities: operation('hosting.listNodeVulnerabilities'),
		patchNodeVulnerabilities: operation('hosting.patchNodeVulnerabilities'),
		listWebsiteSetups: operation('hosting.listWebsiteSetups'),
		startWebsiteSetup: operation('hosting.startWebsiteSetup'),
		listOrders: operation('hosting.listOrders'),
		resetPhpExtensions: operation('hosting.resetPhpExtensions'),
		getPhpDetails: operation('hosting.getPhpDetails'),
		updatePhpExtensions: operation('hosting.updatePhpExtensions'),
		updatePhpOptions: operation('hosting.updatePhpOptions'),
		getPocketBase: operation('hosting.getPocketBase'),
		createPocketBase: operation('hosting.createPocketBase'),
		deletePocketBase: operation('hosting.deletePocketBase'),
		listPocketBaseBackends: operation('hosting.listPocketBaseBackends'),
		setPocketBaseSuperuser: operation('hosting.setPocketBaseSuperuser'),
		listRedirects: operation('hosting.listRedirects'),
		createRedirect: operation('hosting.createRedirect'),
		deleteRedirect: operation('hosting.deleteRedirect'),
		listNotices: operation('hosting.listNotices'),
		disableSsh: operation('hosting.disableSsh'),
		enableSsh: operation('hosting.enableSsh'),
		listSshKeys: operation('hosting.listSshKeys'),
		addSshKey: operation('hosting.addSshKey'),
		deleteSshKey: operation('hosting.deleteSshKey'),
		getSshStatus: operation('hosting.getSshStatus'),
		installSsl: operation('hosting.installSsl'),
		getSslStatus: operation('hosting.getSslStatus'),
		toggleHttpsRedirect: operation('hosting.toggleHttpsRedirect'),
		uninstallSsl: operation('hosting.uninstallSsl'),
		listWebsites: operation('hosting.listWebsites'),
		deleteWebsite: operation('hosting.deleteWebsite'),
		getErrorLogs: operation('hosting.getErrorLogs'),
		deleteSubdomain: operation('hosting.deleteSubdomain'),
		updatePhpVersion: operation('hosting.updatePhpVersion'),
		deployStaticArchive: operation('hosting.deployStaticArchive'),
		uploadFile: operation('hosting.uploadFile'),
	},
	managedApps: {
		getAction: operation('managedApps.getAction'),
		listActions: operation('managedApps.listActions'),
		listContainers: operation('managedApps.listContainers'),
		delete: operation('managedApps.delete'),
		deploy: operation('managedApps.deploy'),
		list: operation('managedApps.list'),
		getLogs: operation('managedApps.getLogs'),
		restart: operation('managedApps.restart'),
		runAction: operation('managedApps.runAction'),
		saveSettings: operation('managedApps.saveSettings'),
		start: operation('managedApps.start'),
		stop: operation('managedApps.stop'),
		update: operation('managedApps.update'),
		listBackups: operation('managedApps.listBackups'),
		restoreBackup: operation('managedApps.restoreBackup'),
		getCatalogItem: operation('managedApps.getCatalogItem'),
		listCatalogItems: operation('managedApps.listCatalogItems'),
		listDataCenters: operation('managedApps.listDataCenters'),
		renameFirewall: operation('managedApps.renameFirewall'),
		removeFirewall: operation('managedApps.removeFirewall'),
		deactivateFirewall: operation('managedApps.deactivateFirewall'),
		activateFirewall: operation('managedApps.activateFirewall'),
		listFirewalls: operation('managedApps.listFirewalls'),
		createFirewall: operation('managedApps.createFirewall'),
		editFirewallRule: operation('managedApps.editFirewallRule'),
		removeFirewallRule: operation('managedApps.removeFirewallRule'),
		addFirewallRule: operation('managedApps.addFirewallRule'),
		syncFirewalls: operation('managedApps.syncFirewalls'),
		getSnapshot: operation('managedApps.getSnapshot'),
		takeSnapshot: operation('managedApps.takeSnapshot'),
		deleteSnapshot: operation('managedApps.deleteSnapshot'),
		restoreSnapshot: operation('managedApps.restoreSnapshot'),
		getVirtualMachine: operation('managedApps.getVirtualMachine'),
		listVirtualMachines: operation('managedApps.listVirtualMachines'),
		getMetrics: operation('managedApps.getMetrics'),
		recreateWithApp: operation('managedApps.recreateWithApp'),
		moveToDataCenter: operation('managedApps.moveToDataCenter'),
		forceRestart: operation('managedApps.forceRestart'),
		setUpVirtualMachine: operation('managedApps.setUpVirtualMachine'),
		powerOn: operation('managedApps.powerOn'),
	},
	vps: {
		listDataCenters: operation('vps.listDataCenters'),
		activateFirewall: operation('vps.activateFirewall'),
		deactivateFirewall: operation('vps.deactivateFirewall'),
		getFirewall: operation('vps.getFirewall'),
		deleteFirewall: operation('vps.deleteFirewall'),
		listFirewalls: operation('vps.listFirewalls'),
		createFirewall: operation('vps.createFirewall'),
		updateFirewallRule: operation('vps.updateFirewallRule'),
		deleteFirewallRule: operation('vps.deleteFirewallRule'),
		replaceFirewallRules: operation('vps.replaceFirewallRules'),
		createFirewallRule: operation('vps.createFirewallRule'),
		syncFirewall: operation('vps.syncFirewall'),
		getTemplate: operation('vps.getTemplate'),
		listTemplates: operation('vps.listTemplates'),
		getAction: operation('vps.getAction'),
		listActions: operation('vps.listActions'),
		getOngoingAction: operation('vps.getOngoingAction'),
		deleteBackup: operation('vps.deleteBackup'),
		listBackups: operation('vps.listBackups'),
		restoreBackup: operation('vps.restoreBackup'),
		removeCpuLimit: operation('vps.removeCpuLimit'),
		listCpuSnapshots: operation('vps.listCpuSnapshots'),
		setHostname: operation('vps.setHostname'),
		resetHostname: operation('vps.resetHostname'),
		get: operation('vps.get'),
		list: operation('vps.list'),
		purchase: operation('vps.purchase'),
		getScanMetrics: operation('vps.getScanMetrics'),
		installMonarx: operation('vps.installMonarx'),
		uninstallMonarx: operation('vps.uninstallMonarx'),
		setNameservers: operation('vps.setNameservers'),
		createPtrRecord: operation('vps.createPtrRecord'),
		deletePtrRecord: operation('vps.deletePtrRecord'),
		recreate: operation('vps.recreate'),
		restart: operation('vps.restart'),
		setUp: operation('vps.setUp'),
		getSnapshot: operation('vps.getSnapshot'),
		createSnapshot: operation('vps.createSnapshot'),
		deleteSnapshot: operation('vps.deleteSnapshot'),
		restoreSnapshot: operation('vps.restoreSnapshot'),
		start: operation('vps.start'),
		stop: operation('vps.stop'),
		getMetrics: operation('vps.getMetrics'),
	},
	wordpress: {
		generateImages: operation('wordpress.generateImages'),
		getGenerationResult: operation('wordpress.getGenerationResult'),
		getAiStatus: operation('wordpress.getAiStatus'),
		setAiStatus: operation('wordpress.setAiStatus'),
		validateInstallations: operation('wordpress.validateInstallations'),
		detectInstallations: operation('wordpress.detectInstallations'),
		importWebsite: operation('wordpress.importWebsite'),
		install: operation('wordpress.install'),
		listInstallations: operation('wordpress.listInstallations'),
		listCoreUpdates: operation('wordpress.listCoreUpdates'),
		resetSiteUrl: operation('wordpress.resetSiteUrl'),
		getSiteUrl: operation('wordpress.getSiteUrl'),
		getCoreVersion: operation('wordpress.getCoreVersion'),
		updateCore: operation('wordpress.updateCore'),
		purgeLiteSpeedCache: operation('wordpress.purgeLiteSpeedCache'),
		getLiteSpeedStatus: operation('wordpress.getLiteSpeedStatus'),
		getMaintenanceStatus: operation('wordpress.getMaintenanceStatus'),
		toggleMaintenance: operation('wordpress.toggleMaintenance'),
		getMemcachedStatus: operation('wordpress.getMemcachedStatus'),
		deactivatePlugin: operation('wordpress.deactivatePlugin'),
		listAvailablePlugins: operation('wordpress.listAvailablePlugins'),
		listInstalledPlugins: operation('wordpress.listInstalledPlugins'),
		searchPlugins: operation('wordpress.searchPlugins'),
		listSuggestedPlugins: operation('wordpress.listSuggestedPlugins'),
		checkWooCommerce: operation('wordpress.checkWooCommerce'),
		updatePlugins: operation('wordpress.updatePlugins'),
		activateTheme: operation('wordpress.activateTheme'),
		installTheme: operation('wordpress.installTheme'),
		listInstalledThemes: operation('wordpress.listInstalledThemes'),
		listThemes: operation('wordpress.listThemes'),
		updateThemes: operation('wordpress.updateThemes'),
		deleteInstallation: operation('wordpress.deleteInstallation'),
		toggleMemcached: operation('wordpress.toggleMemcached'),
		activatePlugin: operation('wordpress.activatePlugin'),
		deployPlugin: operation('wordpress.deployPlugin'),
		installPlugins: operation('wordpress.installPlugins'),
		uninstallPlugins: operation('wordpress.uninstallPlugins'),
		updateHostingerPlugin: operation('wordpress.updateHostingerPlugin'),
		deployTheme: operation('wordpress.deployTheme'),
		uninstallThemes: operation('wordpress.uninstallThemes'),
	},
};
