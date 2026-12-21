import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VultrContext } from '../index';
import { routes } from './routes';
import {
	vultrEndpointInputSchemas as inputs,
	vultrEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VultrContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Vultr ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Vultr ' +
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
	cdns: {
		listPullzones: operation('cdns.listPullzones'),
		createPullzone: operation('cdns.createPullzone'),
		getPullzone: operation('cdns.getPullzone'),
		updatePullzone: operation('cdns.updatePullzone'),
		deletePullzone: operation('cdns.deletePullzone'),
		purgePullzone: operation('cdns.purgePullzone'),
		getPullzoneMetadata: operation('cdns.getPullzoneMetadata'),
		listPushzones: operation('cdns.listPushzones'),
		createPushzone: operation('cdns.createPushzone'),
		getPushzone: operation('cdns.getPushzone'),
		updatePushzone: operation('cdns.updatePushzone'),
		deletePushzone: operation('cdns.deletePushzone'),
		getPushzoneMetadata: operation('cdns.getPushzoneMetadata'),
	},
	vpcs: {
		getVpc: operation('vpcs.getVpc'),
		deleteVpc: operation('vpcs.deleteVpc'),
		updateVpc: operation('vpcs.updateVpc'),
		listVpcs: operation('vpcs.listVpcs'),
		createVpc: operation('vpcs.createVpc'),
		listVpcAttachments: operation('vpcs.listVpcAttachments'),
		listNatGateways: operation('vpcs.listNatGateways'),
		createNatGateway: operation('vpcs.createNatGateway'),
		getNatGateway: operation('vpcs.getNatGateway'),
		updateNatGateway: operation('vpcs.updateNatGateway'),
		deleteNatGateway: operation('vpcs.deleteNatGateway'),
		listNatGatewayFirewallRules: operation('vpcs.listNatGatewayFirewallRules'),
		createNatGatewayFirewallRule: operation(
			'vpcs.createNatGatewayFirewallRule',
		),
		getNatGatewayFirewallRule: operation('vpcs.getNatGatewayFirewallRule'),
		updateNatGatewayFirewallRule: operation(
			'vpcs.updateNatGatewayFirewallRule',
		),
		deleteNatGatewayFirewallRule: operation(
			'vpcs.deleteNatGatewayFirewallRule',
		),
		listNatGatewayPortForwardingRules: operation(
			'vpcs.listNatGatewayPortForwardingRules',
		),
		createNatGatewayPortForwardingRule: operation(
			'vpcs.createNatGatewayPortForwardingRule',
		),
		getNatGatewayPortForwardingRule: operation(
			'vpcs.getNatGatewayPortForwardingRule',
		),
		updateNatGatewayPortForwardingRule: operation(
			'vpcs.updateNatGatewayPortForwardingRule',
		),
		deleteNatGatewayPortForwardingRule: operation(
			'vpcs.deleteNatGatewayPortForwardingRule',
		),
		listNatGatewayVirtualIps: operation('vpcs.listNatGatewayVirtualIps'),
		createNatGatewayVirtualIp: operation('vpcs.createNatGatewayVirtualIp'),
		getNatGatewayVirtualIp: operation('vpcs.getNatGatewayVirtualIp'),
		deleteNatGatewayVirtualIp: operation('vpcs.deleteNatGatewayVirtualIp'),
		createNatGatewayVipBackendIp: operation(
			'vpcs.createNatGatewayVipBackendIp',
		),
		getNatGatewayVipBackendIp: operation('vpcs.getNatGatewayVipBackendIp'),
		deleteNatGatewayVipBackendIp: operation(
			'vpcs.deleteNatGatewayVipBackendIp',
		),
		listNatGatewayDnsOverrides: operation('vpcs.listNatGatewayDnsOverrides'),
		createNatGatewayDnsOverride: operation('vpcs.createNatGatewayDnsOverride'),
		getNatGatewayDnsOverride: operation('vpcs.getNatGatewayDnsOverride'),
		deleteNatGatewayDnsOverride: operation('vpcs.deleteNatGatewayDnsOverride'),
		createNatGatewayDnsOverrideRecord: operation(
			'vpcs.createNatGatewayDnsOverrideRecord',
		),
		getNatGatewayDnsOverrideRecord: operation(
			'vpcs.getNatGatewayDnsOverrideRecord',
		),
		deleteNatGatewayDnsOverrideRecord: operation(
			'vpcs.deleteNatGatewayDnsOverrideRecord',
		),
	},
	users: {
		getUser: operation('users.getUser'),
		deleteUser: operation('users.deleteUser'),
		updateUser: operation('users.updateUser'),
		getUserIpWhitelistEntry: operation('users.getUserIpWhitelistEntry'),
		listUserIpWhitelist: operation('users.listUserIpWhitelist'),
		addUserIpWhitelist: operation('users.addUserIpWhitelist'),
		removeUserIpWhitelist: operation('users.removeUserIpWhitelist'),
		listUserApiKeys: operation('users.listUserApiKeys'),
		getUserApiKey: operation('users.getUserApiKey'),
		deleteUserApiKey: operation('users.deleteUserApiKey'),
		listUsers: operation('users.listUsers'),
		createUser: operation('users.createUser'),
		listIamCurrentUserGroups: operation('users.listIamCurrentUserGroups'),
		listIamCurrentUserRoles: operation('users.listIamCurrentUserRoles'),
		listIamCurrentUserPolicies: operation('users.listIamCurrentUserPolicies'),
		listIamUserGroups: operation('users.listIamUserGroups'),
	},
	sshKeys: {
		getSshKey: operation('sshKeys.getSshKey'),
		updateSshKey: operation('sshKeys.updateSshKey'),
		deleteSshKey: operation('sshKeys.deleteSshKey'),
		listSshKeys: operation('sshKeys.listSshKeys'),
		createSshKey: operation('sshKeys.createSshKey'),
	},
	snapshots: {
		deleteSnapshot: operation('snapshots.deleteSnapshot'),
		getSnapshot: operation('snapshots.getSnapshot'),
		putSnapshotsSnapshotId: operation('snapshots.putSnapshotsSnapshotId'),
		listSnapshots: operation('snapshots.listSnapshots'),
		createSnapshot: operation('snapshots.createSnapshot'),
		createSnapshotCreateFromUrl: operation(
			'snapshots.createSnapshotCreateFromUrl',
		),
	},
	reservedIps: {
		getReservedIp: operation('reservedIps.getReservedIp'),
		deleteReservedIp: operation('reservedIps.deleteReservedIp'),
		patchReservedIpsReservedIp: operation(
			'reservedIps.patchReservedIpsReservedIp',
		),
		listReservedIps: operation('reservedIps.listReservedIps'),
		createReservedIp: operation('reservedIps.createReservedIp'),
		attachReservedIp: operation('reservedIps.attachReservedIp'),
		detachReservedIp: operation('reservedIps.detachReservedIp'),
		convertReservedIp: operation('reservedIps.convertReservedIp'),
		getReservedIpReverseDns: operation('reservedIps.getReservedIpReverseDns'),
		createReservedIpReverseDnsIpv4: operation(
			'reservedIps.createReservedIpReverseDnsIpv4',
		),
		createReservedIpReverseDnsIpv6: operation(
			'reservedIps.createReservedIpReverseDnsIpv6',
		),
		deleteReservedIpv6ReverseDns: operation(
			'reservedIps.deleteReservedIpv6ReverseDns',
		),
	},
	os: { listOs: operation('os.listOs') },
	applications: {
		listApplications: operation('applications.listApplications'),
		listAppVariables: operation('applications.listAppVariables'),
	},
	account: {
		get: operation('account.get'),
		getAccountBgp: operation('account.getAccountBgp'),
		createAccountBgpSetup: operation('account.createAccountBgpSetup'),
		bgpPrefixList: operation('account.bgpPrefixList'),
		createAccountBgpPrefixes: operation('account.createAccountBgpPrefixes'),
		getAccountBandwidth: operation('account.getAccountBandwidth'),
		listCustomSubscriptions: operation('account.listCustomSubscriptions'),
		getCustomSubscription: operation('account.getCustomSubscription'),
	},
	backups: {
		listBackups: operation('backups.listBackups'),
		getBackup: operation('backups.getBackup'),
	},
	blocks: {
		listBlocks: operation('blocks.listBlocks'),
		createBlock: operation('blocks.createBlock'),
		getBlock: operation('blocks.getBlock'),
		updateBlock: operation('blocks.updateBlock'),
		deleteBlock: operation('blocks.deleteBlock'),
		attachBlock: operation('blocks.attachBlock'),
		detachBlock: operation('blocks.detachBlock'),
		listBlockSnapshots: operation('blocks.listBlockSnapshots'),
		createBlockSnapshot: operation('blocks.createBlockSnapshot'),
		getBlockSnapshot: operation('blocks.getBlockSnapshot'),
		updateBlockSnapshot: operation('blocks.updateBlockSnapshot'),
		deleteBlockSnapshot: operation('blocks.deleteBlockSnapshot'),
		getBlockStorageCloneStatus: operation('blocks.getBlockStorageCloneStatus'),
	},
	firewalls: {
		listFirewallGroups: operation('firewalls.listFirewallGroups'),
		createFirewallGroup: operation('firewalls.createFirewallGroup'),
		getFirewallGroup: operation('firewalls.getFirewallGroup'),
		updateFirewallGroup: operation('firewalls.updateFirewallGroup'),
		deleteFirewallGroup: operation('firewalls.deleteFirewallGroup'),
		listFirewallGroupRules: operation('firewalls.listFirewallGroupRules'),
		postFirewallsFirewallGroupIdRules: operation(
			'firewalls.postFirewallsFirewallGroupIdRules',
		),
		deleteFirewallGroupRule: operation('firewalls.deleteFirewallGroupRule'),
		getFirewallGroupRule: operation('firewalls.getFirewallGroupRule'),
	},
	iso: {
		listIsos: operation('iso.listIsos'),
		createIso: operation('iso.createIso'),
		isoGet: operation('iso.isoGet'),
		isoEdit: operation('iso.isoEdit'),
		deleteIso: operation('iso.deleteIso'),
	},
	isoPublic: { listPublicIsos: operation('isoPublic.listPublicIsos') },
	objectStorage: {
		listObjectStorages: operation('objectStorage.listObjectStorages'),
		createObjectStorage: operation('objectStorage.createObjectStorage'),
		getObjectStorage: operation('objectStorage.getObjectStorage'),
		deleteObjectStorage: operation('objectStorage.deleteObjectStorage'),
		updateObjectStorage: operation('objectStorage.updateObjectStorage'),
		deleteObjectStorageBucket: operation(
			'objectStorage.deleteObjectStorageBucket',
		),
		deleteObjectStorageBucketLifecyclePolicy: operation(
			'objectStorage.deleteObjectStorageBucketLifecyclePolicy',
		),
		listObjectStorageClusters: operation(
			'objectStorage.listObjectStorageClusters',
		),
		listObjectStorageTiers: operation('objectStorage.listObjectStorageTiers'),
		listObjectStorageClusterTiers: operation(
			'objectStorage.listObjectStorageClusterTiers',
		),
	},
	domains: {
		listDnsDomains: operation('domains.listDnsDomains'),
		createDnsDomain: operation('domains.createDnsDomain'),
		getDnsDomain: operation('domains.getDnsDomain'),
		deleteDnsDomain: operation('domains.deleteDnsDomain'),
		updateDnsDomain: operation('domains.updateDnsDomain'),
		getDnsDomainSoa: operation('domains.getDnsDomainSoa'),
		updateDnsDomainSoa: operation('domains.updateDnsDomainSoa'),
		getDnsDomainDnssec: operation('domains.getDnsDomainDnssec'),
		createDnsDomainRecord: operation('domains.createDnsDomainRecord'),
		listDnsDomainRecords: operation('domains.listDnsDomainRecords'),
		getDnsDomainRecord: operation('domains.getDnsDomainRecord'),
		updateDnsDomainRecord: operation('domains.updateDnsDomainRecord'),
		deleteDnsDomainRecord: operation('domains.deleteDnsDomainRecord'),
	},
	regions: {
		listRegions: operation('regions.listRegions'),
		listAvailablePlansRegion: operation('regions.listAvailablePlansRegion'),
	},
	loadBalancers: {
		listLoadBalancers: operation('loadBalancers.listLoadBalancers'),
		createLoadBalancer: operation('loadBalancers.createLoadBalancer'),
		getLoadBalancer: operation('loadBalancers.getLoadBalancer'),
		updateLoadBalancer: operation('loadBalancers.updateLoadBalancer'),
		deleteLoadBalancer: operation('loadBalancers.deleteLoadBalancer'),
		deleteLoadBalancerSsl: operation('loadBalancers.deleteLoadBalancerSsl'),
		deleteLoadBalancerAutoSsl: operation(
			'loadBalancers.deleteLoadBalancerAutoSsl',
		),
		listLoadBalancerForwardingRules: operation(
			'loadBalancers.listLoadBalancerForwardingRules',
		),
		createLoadBalancerForwardingRules: operation(
			'loadBalancers.createLoadBalancerForwardingRules',
		),
		getLoadBalancerForwardingRule: operation(
			'loadBalancers.getLoadBalancerForwardingRule',
		),
		deleteLoadBalancerForwardingRule: operation(
			'loadBalancers.deleteLoadBalancerForwardingRule',
		),
		getLoadBalancerReverseDns: operation(
			'loadBalancers.getLoadBalancerReverseDns',
		),
		createLoadBalancerReverseDnsIpv4: operation(
			'loadBalancers.createLoadBalancerReverseDnsIpv4',
		),
		createLoadBalancerReverseDnsIpv6: operation(
			'loadBalancers.createLoadBalancerReverseDnsIpv6',
		),
		deleteLoadBalancerReverseDns: operation(
			'loadBalancers.deleteLoadBalancerReverseDns',
		),
		listLoadBalancerGlobalRegions: operation(
			'loadBalancers.listLoadBalancerGlobalRegions',
		),
		createLoadBalancerGlobalRegion: operation(
			'loadBalancers.createLoadBalancerGlobalRegion',
		),
		deleteLoadBalancerGlobalRegion: operation(
			'loadBalancers.deleteLoadBalancerGlobalRegion',
		),
		listLoadbalancerFirewallRules: operation(
			'loadBalancers.listLoadbalancerFirewallRules',
		),
		createLoadbalancerFirewallRules: operation(
			'loadBalancers.createLoadbalancerFirewallRules',
		),
		getLoadbalancerFirewallRule: operation(
			'loadBalancers.getLoadbalancerFirewallRule',
		),
		deleteLoadbalancerFirewallRule: operation(
			'loadBalancers.deleteLoadbalancerFirewallRule',
		),
	},
	plans: { listPlans: operation('plans.listPlans') },
	plansMetal: { listMetalPlans: operation('plansMetal.listMetalPlans') },
	bareMetals: {
		listBaremetals: operation('bareMetals.listBaremetals'),
		createBaremetal: operation('bareMetals.createBaremetal'),
		getBaremetal: operation('bareMetals.getBaremetal'),
		updateBaremetal: operation('bareMetals.updateBaremetal'),
		deleteBaremetal: operation('bareMetals.deleteBaremetal'),
		getIpv4Baremetal: operation('bareMetals.getIpv4Baremetal'),
		getIpv6Baremetal: operation('bareMetals.getIpv6Baremetal'),
		createBaremetalReverseIpv4: operation(
			'bareMetals.createBaremetalReverseIpv4',
		),
		createBaremetalReverseIpv6: operation(
			'bareMetals.createBaremetalReverseIpv6',
		),
		postBaremetalInstanceIdIpv4ReverseDefault: operation(
			'bareMetals.postBaremetalInstanceIdIpv4ReverseDefault',
		),
		listBaremetalReverseIpv6: operation('bareMetals.listBaremetalReverseIpv6'),
		deleteBaremetalReverseIpv6: operation(
			'bareMetals.deleteBaremetalReverseIpv6',
		),
		startBaremetal: operation('bareMetals.startBaremetal'),
		rebootBaremetal: operation('bareMetals.rebootBaremetal'),
		reinstallBaremetal: operation('bareMetals.reinstallBaremetal'),
		haltBaremetal: operation('bareMetals.haltBaremetal'),
		getBandwidthBaremetal: operation('bareMetals.getBandwidthBaremetal'),
		haltBaremetals: operation('bareMetals.haltBaremetals'),
		rebootBareMetals: operation('bareMetals.rebootBareMetals'),
		startBareMetals: operation('bareMetals.startBareMetals'),
		getBareMetalsUpgrades: operation('bareMetals.getBareMetalsUpgrades'),
		attachBaremetalsVpcs: operation('bareMetals.attachBaremetalsVpcs'),
		detachBaremetalVpcs: operation('bareMetals.detachBaremetalVpcs'),
		listBaremetalVpcs: operation('bareMetals.listBaremetalVpcs'),
	},
	instances: {
		list: operation('instances.list'),
		create: operation('instances.create'),
		getInstance: operation('instances.getInstance'),
		updateInstance: operation('instances.updateInstance'),
		deleteInstance: operation('instances.deleteInstance'),
		haltInstances: operation('instances.haltInstances'),
		rebootInstances: operation('instances.rebootInstances'),
		startInstances: operation('instances.startInstances'),
		startInstance: operation('instances.startInstance'),
		rebootInstance: operation('instances.rebootInstance'),
		reinstallInstance: operation('instances.reinstallInstance'),
		getInstanceBandwidth: operation('instances.getInstanceBandwidth'),
		getInstanceNeighbors: operation('instances.getInstanceNeighbors'),
		listInstanceVpcs: operation('instances.listInstanceVpcs'),
		getInstanceIsoStatus: operation('instances.getInstanceIsoStatus'),
		attachInstanceIso: operation('instances.attachInstanceIso'),
		detachInstanceIso: operation('instances.detachInstanceIso'),
		attachInstanceVpc: operation('instances.attachInstanceVpc'),
		detachInstanceVpc: operation('instances.detachInstanceVpc'),
		getInstanceBackupSchedule: operation('instances.getInstanceBackupSchedule'),
		restoreInstance: operation('instances.restoreInstance'),
		getInstanceIpv4: operation('instances.getInstanceIpv4'),
		createInstanceIpv4: operation('instances.createInstanceIpv4'),
		getInstanceIpv6: operation('instances.getInstanceIpv6'),
		createInstanceReverseIpv6: operation('instances.createInstanceReverseIpv6'),
		listInstanceIpv6Reverse: operation('instances.listInstanceIpv6Reverse'),
		createInstanceReverseIpv4: operation('instances.createInstanceReverseIpv4'),
		haltInstance: operation('instances.haltInstance'),
		postInstancesInstanceIdIpv4ReverseDefault: operation(
			'instances.postInstancesInstanceIdIpv4ReverseDefault',
		),
		deleteInstanceIpv4: operation('instances.deleteInstanceIpv4'),
		deleteInstanceReverseIpv6: operation('instances.deleteInstanceReverseIpv6'),
		getInstanceUpgrades: operation('instances.getInstanceUpgrades'),
		getInstanceJob: operation('instances.getInstanceJob'),
	},
	kubernetes: {
		createKubernetesCluster: operation('kubernetes.createKubernetesCluster'),
		listKubernetesClusters: operation('kubernetes.listKubernetesClusters'),
		getKubernetesClusters: operation('kubernetes.getKubernetesClusters'),
		updateKubernetesCluster: operation('kubernetes.updateKubernetesCluster'),
		deleteKubernetesCluster: operation('kubernetes.deleteKubernetesCluster'),
		deleteKubernetesClusterVkeIdDeleteWithLinkedResources: operation(
			'kubernetes.deleteKubernetesClusterVkeIdDeleteWithLinkedResources',
		),
		getKubernetesResources: operation('kubernetes.getKubernetesResources'),
		listKubernetesNodes: operation('kubernetes.listKubernetesNodes'),
		getKubernetesAvailableUpgrades: operation(
			'kubernetes.getKubernetesAvailableUpgrades',
		),
		listKubernetesApplications: operation(
			'kubernetes.listKubernetesApplications',
		),
		createKubernetesClusterApplication: operation(
			'kubernetes.createKubernetesClusterApplication',
		),
		listKubernetesClusterApplications: operation(
			'kubernetes.listKubernetesClusterApplications',
		),
		getKubernetesClusterApplication: operation(
			'kubernetes.getKubernetesClusterApplication',
		),
		deleteKubernetesClusterApplication: operation(
			'kubernetes.deleteKubernetesClusterApplication',
		),
		upgradeKubernetesClusterApplication: operation(
			'kubernetes.upgradeKubernetesClusterApplication',
		),
		createNodepools: operation('kubernetes.createNodepools'),
		getNodepools: operation('kubernetes.getNodepools'),
		getNodepool: operation('kubernetes.getNodepool'),
		updateNodepool: operation('kubernetes.updateNodepool'),
		deleteNodepool: operation('kubernetes.deleteNodepool'),
		listNodepoolLabels: operation('kubernetes.listNodepoolLabels'),
		createNodepoolLabel: operation('kubernetes.createNodepoolLabel'),
		readNodepoolLabel: operation('kubernetes.readNodepoolLabel'),
		deleteNodepoolLabel: operation('kubernetes.deleteNodepoolLabel'),
		listNodepoolTaints: operation('kubernetes.listNodepoolTaints'),
		createNodepoolTaint: operation('kubernetes.createNodepoolTaint'),
		readNodepoolTaint: operation('kubernetes.readNodepoolTaint'),
		deleteNodepoolTaint: operation('kubernetes.deleteNodepoolTaint'),
		listNodepoolNodes: operation('kubernetes.listNodepoolNodes'),
		deleteNodepoolInstance: operation('kubernetes.deleteNodepoolInstance'),
		recycleNodepoolInstance: operation('kubernetes.recycleNodepoolInstance'),
		getKubernetesVersions: operation('kubernetes.getKubernetesVersions'),
	},
	billing: {
		listBillingHistory: operation('billing.listBillingHistory'),
		listInvoices: operation('billing.listInvoices'),
		getInvoice: operation('billing.getInvoice'),
		getInvoiceItems: operation('billing.getInvoiceItems'),
		pendingCharges: operation('billing.pendingCharges'),
	},
	databases: {
		listDatabasePlans: operation('databases.listDatabasePlans'),
		availableServices: operation('databases.availableServices'),
		listDatabases: operation('databases.listDatabases'),
		createDatabase: operation('databases.createDatabase'),
		getDatabase: operation('databases.getDatabase'),
		updateDatabase: operation('databases.updateDatabase'),
		deleteDatabase: operation('databases.deleteDatabase'),
		getDatabaseUsage: operation('databases.getDatabaseUsage'),
		listDatabaseUsers: operation('databases.listDatabaseUsers'),
		createDatabaseUser: operation('databases.createDatabaseUser'),
		getDatabaseUser: operation('databases.getDatabaseUser'),
		updateDatabaseUser: operation('databases.updateDatabaseUser'),
		deleteDatabaseUser: operation('databases.deleteDatabaseUser'),
		setDatabaseUserAcl: operation('databases.setDatabaseUserAcl'),
		listDatabaseDbs: operation('databases.listDatabaseDbs'),
		createDatabaseDb: operation('databases.createDatabaseDb'),
		getDatabaseDb: operation('databases.getDatabaseDb'),
		deleteDatabaseDb: operation('databases.deleteDatabaseDb'),
		listDatabaseTopics: operation('databases.listDatabaseTopics'),
		createDatabaseTopic: operation('databases.createDatabaseTopic'),
		getDatabaseTopic: operation('databases.getDatabaseTopic'),
		updateDatabaseTopic: operation('databases.updateDatabaseTopic'),
		deleteDatabaseTopic: operation('databases.deleteDatabaseTopic'),
		listDatabaseQuotas: operation('databases.listDatabaseQuotas'),
		createDatabaseQuota: operation('databases.createDatabaseQuota'),
		getDatabaseQuota: operation('databases.getDatabaseQuota'),
		updateDatabaseQuota: operation('databases.updateDatabaseQuota'),
		deleteDatabaseQuota: operation('databases.deleteDatabaseQuota'),
		listDatabaseAvailableConnectors: operation(
			'databases.listDatabaseAvailableConnectors',
		),
		getDatabaseConnectorConfigurationSchema: operation(
			'databases.getDatabaseConnectorConfigurationSchema',
		),
		listDatabaseConnectors: operation('databases.listDatabaseConnectors'),
		createDatabaseConnector: operation('databases.createDatabaseConnector'),
		getDatabaseConnector: operation('databases.getDatabaseConnector'),
		updateDatabaseConnector: operation('databases.updateDatabaseConnector'),
		deleteDatabaseConnector: operation('databases.deleteDatabaseConnector'),
		getDatabaseConnectorStatus: operation(
			'databases.getDatabaseConnectorStatus',
		),
		restartDatabaseConnector: operation('databases.restartDatabaseConnector'),
		pauseDatabaseConnector: operation('databases.pauseDatabaseConnector'),
		resumeDatabaseConnector: operation('databases.resumeDatabaseConnector'),
		restartDatabaseConnectorTask: operation(
			'databases.restartDatabaseConnectorTask',
		),
		listMaintenanceUpdates: operation('databases.listMaintenanceUpdates'),
		startMaintenanceUpdates: operation('databases.startMaintenanceUpdates'),
		listServiceAlerts: operation('databases.listServiceAlerts'),
		acknowledgeServiceAlert: operation('databases.acknowledgeServiceAlert'),
		viewMigrationStatus: operation('databases.viewMigrationStatus'),
		databaseStartMigration: operation('databases.databaseStartMigration'),
		databaseDetachMigration: operation('databases.databaseDetachMigration'),
		databaseAddReadReplica: operation('databases.databaseAddReadReplica'),
		databasePromoteReadReplica: operation(
			'databases.databasePromoteReadReplica',
		),
		getBackupInformation: operation('databases.getBackupInformation'),
		databaseRestoreFromBackup: operation('databases.databaseRestoreFromBackup'),
		databaseFork: operation('databases.databaseFork'),
		listConnectionPools: operation('databases.listConnectionPools'),
		createConnectionPool: operation('databases.createConnectionPool'),
		getConnectionPool: operation('databases.getConnectionPool'),
		updateConnectionPool: operation('databases.updateConnectionPool'),
		deleteConnectionPool: operation('databases.deleteConnectionPool'),
		listAdvancedOptions: operation('databases.listAdvancedOptions'),
		updateAdvancedOptions: operation('databases.updateAdvancedOptions'),
		listAdvancedOptionsPgbouncer: operation(
			'databases.listAdvancedOptionsPgbouncer',
		),
		updateAdvancedOptionsPgbouncer: operation(
			'databases.updateAdvancedOptionsPgbouncer',
		),
		listAdvancedOptionsKafkaRest: operation(
			'databases.listAdvancedOptionsKafkaRest',
		),
		updateAdvancedOptionsKafkaRest: operation(
			'databases.updateAdvancedOptionsKafkaRest',
		),
		listAdvancedOptionsSchemaRegistry: operation(
			'databases.listAdvancedOptionsSchemaRegistry',
		),
		updateAdvancedOptionsSchemaRegistry: operation(
			'databases.updateAdvancedOptionsSchemaRegistry',
		),
		listAdvancedOptionsKafkaConnect: operation(
			'databases.listAdvancedOptionsKafkaConnect',
		),
		updateAdvancedOptionsKafkaConnect: operation(
			'databases.updateAdvancedOptionsKafkaConnect',
		),
		listAvailableVersions: operation('databases.listAvailableVersions'),
		startVersionUpgrade: operation('databases.startVersionUpgrade'),
	},
	tickets: {
		listTickets: operation('tickets.listTickets'),
		createTicket: operation('tickets.createTicket'),
		requestSmtpPortUnblock: operation('tickets.requestSmtpPortUnblock'),
		getTicketsSeverityOptions: operation('tickets.getTicketsSeverityOptions'),
		getTicket: operation('tickets.getTicket'),
		closeTicket: operation('tickets.closeTicket'),
		resolveTicket: operation('tickets.resolveTicket'),
		createTaxExemptionRequest: operation('tickets.createTaxExemptionRequest'),
		listTicketReplies: operation('tickets.listTicketReplies'),
		reviewTicketReply: operation('tickets.reviewTicketReply'),
		getTicketReplyAttachment: operation('tickets.getTicketReplyAttachment'),
	},
	vfs: {
		listRegions: operation('vfs.listRegions'),
		listVFS: operation('vfs.listVFS'),
		createVFS: operation('vfs.createVFS'),
		getVFS: operation('vfs.getVFS'),
		updateVFS: operation('vfs.updateVFS'),
		deleteVFS: operation('vfs.deleteVFS'),
		listVFSAttachments: operation('vfs.listVFSAttachments'),
		createVFSAttachment: operation('vfs.createVFSAttachment'),
		getVFSAttachment: operation('vfs.getVFSAttachment'),
		deleteVFSAttachment: operation('vfs.deleteVFSAttachment'),
	},
	policies: {
		listIamPolicies: operation('policies.listIamPolicies'),
		createIamPolicy: operation('policies.createIamPolicy'),
		getIamPolicy: operation('policies.getIamPolicy'),
		updateIamPolicy: operation('policies.updateIamPolicy'),
		deleteIamPolicy: operation('policies.deleteIamPolicy'),
		restoreIamPolicy: operation('policies.restoreIamPolicy'),
		listIamPolicyGroups: operation('policies.listIamPolicyGroups'),
		attachIamGroupToPolicy: operation('policies.attachIamGroupToPolicy'),
		detachIamGroupFromPolicy: operation('policies.detachIamGroupFromPolicy'),
		listIamPolicyUsers: operation('policies.listIamPolicyUsers'),
		attachIamUserToPolicy: operation('policies.attachIamUserToPolicy'),
		detachIamUserFromPolicy: operation('policies.detachIamUserFromPolicy'),
	},
	roles: {
		listIamRoles: operation('roles.listIamRoles'),
		createIamRole: operation('roles.createIamRole'),
		getIamRole: operation('roles.getIamRole'),
		updateIamRole: operation('roles.updateIamRole'),
		deleteIamRole: operation('roles.deleteIamRole'),
		restoreIamRole: operation('roles.restoreIamRole'),
		listIamRoleGroups: operation('roles.listIamRoleGroups'),
		assignIamGroupToRole: operation('roles.assignIamGroupToRole'),
		removeIamGroupFromRole: operation('roles.removeIamGroupFromRole'),
		listIamRoleUsers: operation('roles.listIamRoleUsers'),
		assignIamUserToRole: operation('roles.assignIamUserToRole'),
		removeIamUserFromRole: operation('roles.removeIamUserFromRole'),
		listIamRolePolicies: operation('roles.listIamRolePolicies'),
		assignIamPolicyToRole: operation('roles.assignIamPolicyToRole'),
		removeIamPolicyFromRole: operation('roles.removeIamPolicyFromRole'),
	},
	groups: {
		listIamGroups: operation('groups.listIamGroups'),
		createIamGroup: operation('groups.createIamGroup'),
		getIamGroup: operation('groups.getIamGroup'),
		updateIamGroup: operation('groups.updateIamGroup'),
		deleteIamGroup: operation('groups.deleteIamGroup'),
		listIamGroupMembers: operation('groups.listIamGroupMembers'),
		addIamGroupMember: operation('groups.addIamGroupMember'),
		getIamGroupMember: operation('groups.getIamGroupMember'),
		removeIamGroupMember: operation('groups.removeIamGroupMember'),
		restoreIamGroupMember: operation('groups.restoreIamGroupMember'),
		listIamGroupRoles: operation('groups.listIamGroupRoles'),
		listIamGroupPolicies: operation('groups.listIamGroupPolicies'),
	},
};
