import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MerakiContext } from '../index';
import { routes } from './routes';
import {
	merakiEndpointInputSchemas as inputs,
	merakiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MerakiContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Meraki ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// The validated input varies by route. The serializer enumerates its fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Meraki ' +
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
	organizations: {
		list: operation('organizations.list'),
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		listAdmins: operation('organizations.listAdmins'),
		createAdmin: operation('organizations.createAdmin'),
		listDevices: operation('organizations.listDevices'),
		listNetworks: operation('organizations.listNetworks'),
		createNetwork: operation('organizations.createNetwork'),
		listConfigTemplates: operation('organizations.listConfigTemplates'),
		listPolicyObjects: operation('organizations.listPolicyObjects'),
		createPolicyObject: operation('organizations.createPolicyObject'),
		getClientsSearch: operation('organizations.getClientsSearch'),
		createNetworkMove: operation('organizations.createNetworkMove'),
		getNetworkMoves: operation('organizations.getNetworkMoves'),
		listAlertsProfiles: operation('organizations.listAlertsProfiles'),
		createAlertsProfile: operation('organizations.createAlertsProfile'),
		claimIntoOrganizationInventory: operation(
			'organizations.claimIntoOrganizationInventory',
		),
		listNetworksGroups: operation('organizations.listNetworksGroups'),
		createNetworksGroup: operation('organizations.createNetworksGroup'),
		updateAdmin: operation('organizations.updateAdmin'),
		deleteAdmin: operation('organizations.deleteAdmin'),
		getClientsOverview: operation('organizations.getClientsOverview'),
		combineNetworks: operation('organizations.combineNetworks'),
		listUplinksStatuses: operation('organizations.listUplinksStatuses'),
		getFirmwareUpgrades: operation('organizations.getFirmwareUpgrades'),
		getInventoryDevices: operation('organizations.getInventoryDevices'),
		releaseFromOrganizationInventory: operation(
			'organizations.releaseFromOrganizationInventory',
		),
		listEarlyAccessFeatures: operation('organizations.listEarlyAccessFeatures'),
		listPolicyObjectsGroups: operation('organizations.listPolicyObjectsGroups'),
		createPolicyObjectsGroup: operation(
			'organizations.createPolicyObjectsGroup',
		),
		listDevicesAvailabilities: operation(
			'organizations.listDevicesAvailabilities',
		),
		getClientsBandwidthUsageHistory: operation(
			'organizations.getClientsBandwidthUsageHistory',
		),
		getDevicesUplinksLossAndLatency: operation(
			'organizations.getDevicesUplinksLossAndLatency',
		),
		getPolicyObject: operation('organizations.getPolicyObject'),
		updatePolicyObject: operation('organizations.updatePolicyObject'),
		deletePolicyObject: operation('organizations.deletePolicyObject'),
		getConfigTemplate: operation('organizations.getConfigTemplate'),
		updateConfigTemplate: operation('organizations.updateConfigTemplate'),
		deleteConfigTemplate: operation('organizations.deleteConfigTemplate'),
		getDevicesStatusesOverview: operation(
			'organizations.getDevicesStatusesOverview',
		),
		getIntegrationsXdrNetworks: operation(
			'organizations.getIntegrationsXdrNetworks',
		),
		updateNetworksGroup: operation('organizations.updateNetworksGroup'),
		deleteNetworksGroup: operation('organizations.deleteNetworksGroup'),
		getFirmwareUpgradesByDevice: operation(
			'organizations.getFirmwareUpgradesByDevice',
		),
		getInventoryDevice: operation('organizations.getInventoryDevice'),
		listEarlyAccessFeaturesOptIns: operation(
			'organizations.listEarlyAccessFeaturesOptIns',
		),
		createEarlyAccessFeaturesOptIn: operation(
			'organizations.createEarlyAccessFeaturesOptIn',
		),
		listDevicesProvisioningStatuses: operation(
			'organizations.listDevicesProvisioningStatuses',
		),
		updateAlertsProfile: operation('organizations.updateAlertsProfile'),
		deleteAlertsProfile: operation('organizations.deleteAlertsProfile'),
		listDevicesAvailabilitiesChangeHistory: operation(
			'organizations.listDevicesAvailabilitiesChangeHistory',
		),
		getPolicyObjectsGroup: operation('organizations.getPolicyObjectsGroup'),
		updatePolicyObjectsGroup: operation(
			'organizations.updatePolicyObjectsGroup',
		),
		deletePolicyObjectsGroup: operation(
			'organizations.deletePolicyObjectsGroup',
		),
		getSummaryTopSsidsByUsage: operation(
			'organizations.getSummaryTopSsidsByUsage',
		),
		getSummaryTopClientsByUsage: operation(
			'organizations.getSummaryTopClientsByUsage',
		),
		getSummaryTopDevicesByUsage: operation(
			'organizations.getSummaryTopDevicesByUsage',
		),
		createInventoryDevicesSwapsBulk: operation(
			'organizations.createInventoryDevicesSwapsBulk',
		),
		listSummaryTopNetworksByStatus: operation(
			'organizations.listSummaryTopNetworksByStatus',
		),
		listDevicesCellularDataProfiles: operation(
			'organizations.listDevicesCellularDataProfiles',
		),
		getInventoryDevicesEoxOverview: operation(
			'organizations.getInventoryDevicesEoxOverview',
		),
		enableIntegrationsXdrNetworks: operation(
			'organizations.enableIntegrationsXdrNetworks',
		),
		listNetworksGroupsOverviewByGroup: operation(
			'organizations.listNetworksGroupsOverviewByGroup',
		),
		getSummaryTopApplicationsByUsage: operation(
			'organizations.getSummaryTopApplicationsByUsage',
		),
		disableIntegrationsXdrNetworks: operation(
			'organizations.disableIntegrationsXdrNetworks',
		),
		listDevicesUplinksAddressesByDevice: operation(
			'organizations.listDevicesUplinksAddressesByDevice',
		),
		getSummaryTopSwitchesByEnergyUsage: operation(
			'organizations.getSummaryTopSwitchesByEnergyUsage',
		),
		bulkNetworksGroupAssign: operation('organizations.bulkNetworksGroupAssign'),
		getSummaryTopAppliancesByUtilization: operation(
			'organizations.getSummaryTopAppliancesByUtilization',
		),
		copyConfigTemplate: operation('organizations.copyConfigTemplate'),
		createConfigTemplate: operation('organizations.createConfigTemplate'),
	},
	devices: {
		get: operation('devices.get'),
		update: operation('devices.update'),
		reboot: operation('devices.reboot'),
		listClients: operation('devices.listClients'),
		listLldpCdp: operation('devices.listLldpCdp'),
		getManagementInterface: operation('devices.getManagementInterface'),
		updateManagementInterface: operation('devices.updateManagementInterface'),
		getLossAndLatencyHistory: operation('devices.getLossAndLatencyHistory'),
		getCellularSims: operation('devices.getCellularSims'),
		updateCellularSims: operation('devices.updateCellularSims'),
		revokeCertificate: operation('devices.revokeCertificate'),
		editDetails: operation('devices.editDetails'),
	},
	networks: {
		get: operation('networks.get'),
		update: operation('networks.update'),
		delete: operation('networks.delete'),
		bind: operation('networks.bind'),
		split: operation('networks.split'),
		listEvents: operation('networks.listEvents'),
		unbind: operation('networks.unbind'),
		listClients: operation('networks.listClients'),
		getNetflow: operation('networks.getNetflow'),
		updateNetflow: operation('networks.updateNetflow'),
		getTraffic: operation('networks.getTraffic'),
		getSettings: operation('networks.getSettings'),
		updateSettings: operation('networks.updateSettings'),
		listVlanProfiles: operation('networks.listVlanProfiles'),
		createVlanProfile: operation('networks.createVlanProfile'),
		listGroupPolicies: operation('networks.listGroupPolicies'),
		createGroupPolicy: operation('networks.createGroupPolicy'),
		getTrafficAnalysis: operation('networks.getTrafficAnalysis'),
		updateTrafficAnalysis: operation('networks.updateTrafficAnalysis'),
		listBluetoothClients: operation('networks.listBluetoothClients'),
		getFirmwareUpgrades: operation('networks.getFirmwareUpgrades'),
		updateFirmwareUpgrades: operation('networks.updateFirmwareUpgrades'),
		claimDevices: operation('networks.claimDevices'),
		getAlertsHistory: operation('networks.getAlertsHistory'),
		removeDevices: operation('networks.removeDevices'),
		getAlertsSettings: operation('networks.getAlertsSettings'),
		updateAlertsSettings: operation('networks.updateAlertsSettings'),
		getClientsOverview: operation('networks.getClientsOverview'),
		provisionClients: operation('networks.provisionClients'),
		listEventsEventTypes: operation('networks.listEventsEventTypes'),
		getClient: operation('networks.getClient'),
		listTopologyLinkLayer: operation('networks.listTopologyLinkLayer'),
		getVlanProfile: operation('networks.getVlanProfile'),
		updateVlanProfile: operation('networks.updateVlanProfile'),
		deleteVlanProfile: operation('networks.deleteVlanProfile'),
		getClientsUsageHistories: operation('networks.getClientsUsageHistories'),
		getClientsApplicationUsage: operation(
			'networks.getClientsApplicationUsage',
		),
		createFirmwareUpgradesRollback: operation(
			'networks.createFirmwareUpgradesRollback',
		),
		getClientsBandwidthUsageHistory: operation(
			'networks.getClientsBandwidthUsageHistory',
		),
		getGroupPolicy: operation('networks.getGroupPolicy'),
		updateGroupPolicy: operation('networks.updateGroupPolicy'),
		deleteGroupPolicy: operation('networks.deleteGroupPolicy'),
		getNetworkHealthChannelUtilization: operation(
			'networks.getNetworkHealthChannelUtilization',
		),
		getTrafficShapingDscpTaggingOptions: operation(
			'networks.getTrafficShapingDscpTaggingOptions',
		),
		getBluetoothClient: operation('networks.getBluetoothClient'),
		getTrafficShapingApplicationCategories: operation(
			'networks.getTrafficShapingApplicationCategories',
		),
		vmxDevicesClaim: operation('networks.vmxDevicesClaim'),
		getClientPolicy: operation('networks.getClientPolicy'),
		updateClientPolicy: operation('networks.updateClientPolicy'),
		getFirmwareUpgradesStagedEvents: operation(
			'networks.getFirmwareUpgradesStagedEvents',
		),
		createFirmwareUpgradesStagedEvent: operation(
			'networks.createFirmwareUpgradesStagedEvent',
		),
		updateFirmwareUpgradesStagedEvents: operation(
			'networks.updateFirmwareUpgradesStagedEvents',
		),
		listFirmwareUpgradesStagedGroups: operation(
			'networks.listFirmwareUpgradesStagedGroups',
		),
		createFirmwareUpgradesStagedGroup: operation(
			'networks.createFirmwareUpgradesStagedGroup',
		),
		getFirmwareUpgradesStagedStages: operation(
			'networks.getFirmwareUpgradesStagedStages',
		),
		updateFirmwareUpgradesStagedStages: operation(
			'networks.updateFirmwareUpgradesStagedStages',
		),
		getClientUsageHistory: operation('networks.getClientUsageHistory'),
		getClientTrafficHistory: operation('networks.getClientTrafficHistory'),
		getVlanProfilesAssignmentsByDevice: operation(
			'networks.getVlanProfilesAssignmentsByDevice',
		),
		reassignVlanProfilesAssignments: operation(
			'networks.reassignVlanProfilesAssignments',
		),
		deferFirmwareUpgradesStagedEvents: operation(
			'networks.deferFirmwareUpgradesStagedEvents',
		),
		rollbacksFirmwareUpgradesStagedEvents: operation(
			'networks.rollbacksFirmwareUpgradesStagedEvents',
		),
		getFirmwareUpgradesStagedGroup: operation(
			'networks.getFirmwareUpgradesStagedGroup',
		),
		updateFirmwareUpgradesStagedGroup: operation(
			'networks.updateFirmwareUpgradesStagedGroup',
		),
		deleteFirmwareUpgradesStagedGroup: operation(
			'networks.deleteFirmwareUpgradesStagedGroup',
		),
		editDetails: operation('networks.editDetails'),
	},
	switch: {
		listDevicePorts: operation('switch.listDevicePorts'),
		getNetworkMtu: operation('switch.getNetworkMtu'),
		updateNetworkMtu: operation('switch.updateNetworkMtu'),
		getNetworkStp: operation('switch.getNetworkStp'),
		updateNetworkStp: operation('switch.updateNetworkStp'),
		getDeviceWarmSpare: operation('switch.getDeviceWarmSpare'),
		updateDeviceWarmSpare: operation('switch.updateDeviceWarmSpare'),
		listNetworkStacks: operation('switch.listNetworkStacks'),
		createNetworkStack: operation('switch.createNetworkStack'),
		listNetworkQosRules: operation('switch.listNetworkQosRules'),
		createNetworkQosRule: operation('switch.createNetworkQosRule'),
		getNetworkSettings: operation('switch.getNetworkSettings'),
		updateNetworkSettings: operation('switch.updateNetworkSettings'),
		getNetworkStormControl: operation('switch.getNetworkStormControl'),
		updateNetworkStormControl: operation('switch.updateNetworkStormControl'),
		listNetworkPortSchedules: operation('switch.listNetworkPortSchedules'),
		createNetworkPortSchedule: operation('switch.createNetworkPortSchedule'),
		listNetworkAccessPolicies: operation('switch.listNetworkAccessPolicies'),
		createNetworkAccessPolicy: operation('switch.createNetworkAccessPolicy'),
		getNetworkDhcpServerPolicy: operation('switch.getNetworkDhcpServerPolicy'),
		updateNetworkDhcpServerPolicy: operation(
			'switch.updateNetworkDhcpServerPolicy',
		),
		listNetworkLinkAggregations: operation(
			'switch.listNetworkLinkAggregations',
		),
		createNetworkLinkAggregation: operation(
			'switch.createNetworkLinkAggregation',
		),
		getNetworkDscpToCosMappings: operation(
			'switch.getNetworkDscpToCosMappings',
		),
		updateNetworkDscpToCosMappings: operation(
			'switch.updateNetworkDscpToCosMappings',
		),
		getNetworkAccessControlLists: operation(
			'switch.getNetworkAccessControlLists',
		),
		updateNetworkAccessControlLists: operation(
			'switch.updateNetworkAccessControlLists',
		),
		getNetworkAlternateManagementInterface: operation(
			'switch.getNetworkAlternateManagementInterface',
		),
		updateNetworkAlternateManagementInterface: operation(
			'switch.updateNetworkAlternateManagementInterface',
		),
		getDevicePortsStatuses: operation('switch.getDevicePortsStatuses'),
		getDevicePort: operation('switch.getDevicePort'),
		updateDevicePort: operation('switch.updateDevicePort'),
		getNetworkRoutingOspf: operation('switch.getNetworkRoutingOspf'),
		updateNetworkRoutingOspf: operation('switch.updateNetworkRoutingOspf'),
		listDeviceRoutingInterfaces: operation(
			'switch.listDeviceRoutingInterfaces',
		),
		createDeviceRoutingInterface: operation(
			'switch.createDeviceRoutingInterface',
		),
		getNetworkQosRulesOrder: operation('switch.getNetworkQosRulesOrder'),
		updateNetworkQosRulesOrder: operation('switch.updateNetworkQosRulesOrder'),
		listDeviceRoutingStaticRoutes: operation(
			'switch.listDeviceRoutingStaticRoutes',
		),
		createDeviceRoutingStaticRoute: operation(
			'switch.createDeviceRoutingStaticRoute',
		),
		getNetworkRoutingMulticast: operation('switch.getNetworkRoutingMulticast'),
		updateNetworkRoutingMulticast: operation(
			'switch.updateNetworkRoutingMulticast',
		),
		getNetworkQosRule: operation('switch.getNetworkQosRule'),
		deleteNetworkQosRule: operation('switch.deleteNetworkQosRule'),
		updateNetworkQosRule: operation('switch.updateNetworkQosRule'),
		updateNetworkStack: operation('switch.updateNetworkStack'),
		getNetworkStack: operation('switch.getNetworkStack'),
		deleteNetworkStack: operation('switch.deleteNetworkStack'),
		cloneOrganizationDevices: operation('switch.cloneOrganizationDevices'),
		listOrganizationPortsBy: operation('switch.listOrganizationPortsBy'),
		getOrganizationPortsOverview: operation(
			'switch.getOrganizationPortsOverview',
		),
		deleteNetworkPortSchedule: operation('switch.deleteNetworkPortSchedule'),
		updateNetworkPortSchedule: operation('switch.updateNetworkPortSchedule'),
		listOrganizationRoutingStaticRoutes: operation(
			'switch.listOrganizationRoutingStaticRoutes',
		),
		getNetworkAccessPolicy: operation('switch.getNetworkAccessPolicy'),
		updateNetworkAccessPolicy: operation('switch.updateNetworkAccessPolicy'),
		deleteNetworkAccessPolicy: operation('switch.deleteNetworkAccessPolicy'),
		updateNetworkLinkAggregation: operation(
			'switch.updateNetworkLinkAggregation',
		),
		deleteNetworkLinkAggregation: operation(
			'switch.deleteNetworkLinkAggregation',
		),
		getDevicePortsStatusesPackets: operation(
			'switch.getDevicePortsStatusesPackets',
		),
		addNetworkStack: operation('switch.addNetworkStack'),
		getDeviceRoutingInterface: operation('switch.getDeviceRoutingInterface'),
		updateDeviceRoutingInterface: operation(
			'switch.updateDeviceRoutingInterface',
		),
		deleteDeviceRoutingInterface: operation(
			'switch.deleteDeviceRoutingInterface',
		),
		removeNetworkStack: operation('switch.removeNetworkStack'),
		getOrganizationSummaryPowerHistory: operation(
			'switch.getOrganizationSummaryPowerHistory',
		),
		getDeviceRoutingStaticRoute: operation(
			'switch.getDeviceRoutingStaticRoute',
		),
		updateDeviceRoutingStaticRoute: operation(
			'switch.updateDeviceRoutingStaticRoute',
		),
		deleteDeviceRoutingStaticRoute: operation(
			'switch.deleteDeviceRoutingStaticRoute',
		),
		listOrganizationPortsStatusesBy: operation(
			'switch.listOrganizationPortsStatusesBy',
		),
		listNetworkRoutingMulticastRendezvousPoints: operation(
			'switch.listNetworkRoutingMulticastRendezvousPoints',
		),
		createNetworkRoutingMulticastRendezvousPoint: operation(
			'switch.createNetworkRoutingMulticastRendezvousPoint',
		),
	},
	wireless: {
		getDeviceStatus: operation('wireless.getDeviceStatus'),
		listNetworkSsids: operation('wireless.listNetworkSsids'),
		getNetworkBilling: operation('wireless.getNetworkBilling'),
		updateNetworkBilling: operation('wireless.updateNetworkBilling'),
		getDeviceLatencyStats: operation('wireless.getDeviceLatencyStats'),
		getNetworkSettings: operation('wireless.getNetworkSettings'),
		updateNetworkSettings: operation('wireless.updateNetworkSettings'),
		listNetworkAirMarshal: operation('wireless.listNetworkAirMarshal'),
		listNetworkRfProfiles: operation('wireless.listNetworkRfProfiles'),
		createNetworkRfProfile: operation('wireless.createNetworkRfProfile'),
		getDeviceConnectionStats: operation('wireless.getDeviceConnectionStats'),
		getNetworkLatencyStats: operation('wireless.getNetworkLatencyStats'),
		listNetworkMeshStatuses: operation('wireless.listNetworkMeshStatuses'),
		getNetworkUsageHistory: operation('wireless.getNetworkUsageHistory'),
		getNetworkLatencyHistory: operation('wireless.getNetworkLatencyHistory'),
		getNetworkConnectionStats: operation('wireless.getNetworkConnectionStats'),
		getNetworkDataRateHistory: operation('wireless.getNetworkDataRateHistory'),
		getDeviceElectronicShelfLabel: operation(
			'wireless.getDeviceElectronicShelfLabel',
		),
		updateDeviceElectronicShelfLabel: operation(
			'wireless.updateDeviceElectronicShelfLabel',
		),
		listNetworkFailedConnections: operation(
			'wireless.listNetworkFailedConnections',
		),
		getNetworkClientCountHistory: operation(
			'wireless.getNetworkClientCountHistory',
		),
		getNetworkElectronicShelfLabel: operation(
			'wireless.getNetworkElectronicShelfLabel',
		),
		updateNetworkElectronicShelfLabel: operation(
			'wireless.updateNetworkElectronicShelfLabel',
		),
		getNetworkSignalQualityHistory: operation(
			'wireless.getNetworkSignalQualityHistory',
		),
		getNetworkChannelUtilizationHistory: operation(
			'wireless.getNetworkChannelUtilizationHistory',
		),
		getNetworkAlternateManagementInterface: operation(
			'wireless.getNetworkAlternateManagementInterface',
		),
		updateNetworkAlternateManagementInterface: operation(
			'wireless.updateNetworkAlternateManagementInterface',
		),
		updateNetworkSsidsOwe: operation('wireless.updateNetworkSsidsOwe'),
		getDeviceRadioSettings: operation('wireless.getDeviceRadioSettings'),
		updateDeviceRadioSettings: operation('wireless.updateDeviceRadioSettings'),
		getDeviceBluetoothSettings: operation(
			'wireless.getDeviceBluetoothSettings',
		),
		updateDeviceBluetoothSettings: operation(
			'wireless.updateDeviceBluetoothSettings',
		),
		getNetworkSsid: operation('wireless.getNetworkSsid'),
		updateNetworkSsid: operation('wireless.updateNetworkSsid'),
		getNetworkBluetoothSettings: operation(
			'wireless.getNetworkBluetoothSettings',
		),
		updateNetworkBluetoothSettings: operation(
			'wireless.updateNetworkBluetoothSettings',
		),
		updateNetworkAirMarshalSettings: operation(
			'wireless.updateNetworkAirMarshalSettings',
		),
		getNetworkClientsLatencyStats: operation(
			'wireless.getNetworkClientsLatencyStats',
		),
		getNetworkDevicesLatencyStats: operation(
			'wireless.getNetworkDevicesLatencyStats',
		),
		getNetworkClientsConnectionStats: operation(
			'wireless.getNetworkClientsConnectionStats',
		),
		getNetworkDevicesConnectionStats: operation(
			'wireless.getNetworkDevicesConnectionStats',
		),
		updateNetworkRfProfile: operation('wireless.updateNetworkRfProfile'),
		deleteNetworkRfProfile: operation('wireless.deleteNetworkRfProfile'),
		getNetworkRfProfile: operation('wireless.getNetworkRfProfile'),
		getOrganizationSsidsProfiles: operation(
			'wireless.getOrganizationSsidsProfiles',
		),
		listOrganizationZigbeeDevices: operation(
			'wireless.listOrganizationZigbeeDevices',
		),
		getOrganizationAirMarshalRules: operation(
			'wireless.getOrganizationAirMarshalRules',
		),
		getOrganizationZigbeeByNetwork: operation(
			'wireless.getOrganizationZigbeeByNetwork',
		),
		getOrganizationZigbeeDoorLocks: operation(
			'wireless.getOrganizationZigbeeDoorLocks',
		),
		updateDeviceAlternateManagementInterfaceIpv6: operation(
			'wireless.updateDeviceAlternateManagementInterfaceIpv6',
		),
		getNetworkElectronicShelfLabelConfiguredDevices: operation(
			'wireless.getNetworkElectronicShelfLabelConfiguredDevices',
		),
		listNetworkEthernetPortsProfiles: operation(
			'wireless.listNetworkEthernetPortsProfiles',
		),
		createNetworkEthernetPortsProfile: operation(
			'wireless.createNetworkEthernetPortsProfile',
		),
		getNetworkSsidHotspot20: operation('wireless.getNetworkSsidHotspot20'),
		updateNetworkSsidHotspot20: operation(
			'wireless.updateNetworkSsidHotspot20',
		),
		getNetworkSsidOverrides: operation('wireless.getNetworkSsidOverrides'),
		updateNetworkSsidOverrides: operation(
			'wireless.updateNetworkSsidOverrides',
		),
		listNetworkSsidSchedules: operation('wireless.listNetworkSsidSchedules'),
		updateNetworkSsidSchedules: operation(
			'wireless.updateNetworkSsidSchedules',
		),
		getNetworkSsidEapOverride: operation('wireless.getNetworkSsidEapOverride'),
		updateNetworkSsidEapOverride: operation(
			'wireless.updateNetworkSsidEapOverride',
		),
		updateNetworkSsidOpenRoaming: operation(
			'wireless.updateNetworkSsidOpenRoaming',
		),
		listOrganizationRadioRrmByNetwork: operation(
			'wireless.listOrganizationRadioRrmByNetwork',
		),
		getOrganizationSsidsOweByNetwork: operation(
			'wireless.getOrganizationSsidsOweByNetwork',
		),
		updateOrganizationSsidsProfile: operation(
			'wireless.updateOrganizationSsidsProfile',
		),
		getOrganizationClientsUsageBySsid: operation(
			'wireless.getOrganizationClientsUsageBySsid',
		),
		getNetworkClientLatencyStats: operation(
			'wireless.getNetworkClientLatencyStats',
		),
		listNetworkSsidBonjourForwarding: operation(
			'wireless.listNetworkSsidBonjourForwarding',
		),
		updateNetworkSsidBonjourForwarding: operation(
			'wireless.updateNetworkSsidBonjourForwarding',
		),
		getNetworkClientLatencyHistory: operation(
			'wireless.getNetworkClientLatencyHistory',
		),
		getOrganizationClientsUsageByNetwork: operation(
			'wireless.getOrganizationClientsUsageByNetwork',
		),
		listOrganizationSsidsStatusesByDevice: operation(
			'wireless.listOrganizationSsidsStatusesByDevice',
		),
		getNetworkClientConnectionStats: operation(
			'wireless.getNetworkClientConnectionStats',
		),
		listOrganizationClientsOverviewByDevice: operation(
			'wireless.listOrganizationClientsOverviewByDevice',
		),
		listOrganizationDevicesEthernetStatuses: operation(
			'wireless.listOrganizationDevicesEthernetStatuses',
		),
		listOrganizationSsidsProfilesAssignments: operation(
			'wireless.listOrganizationSsidsProfilesAssignments',
		),
		createOrganizationSsidsProfilesAssignment: operation(
			'wireless.createOrganizationSsidsProfilesAssignment',
		),
		deleteOrganizationSsidsProfilesAssignments: operation(
			'wireless.deleteOrganizationSsidsProfilesAssignments',
		),
		listNetworkClientConnectivityEvents: operation(
			'wireless.listNetworkClientConnectivityEvents',
		),
		getOrganizationDevicesPacketLossByDevice: operation(
			'wireless.getOrganizationDevicesPacketLossByDevice',
		),
	},
	appliance: {
		listNetworkPorts: operation('appliance.listNetworkPorts'),
		listNetworkSsids: operation('appliance.listNetworkSsids'),
		listNetworkVlans: operation('appliance.listNetworkVlans'),
		createNetworkVlan: operation('appliance.createNetworkVlan'),
		getDevicePerformance: operation('appliance.getDevicePerformance'),
		getNetworkSettings: operation('appliance.getNetworkSettings'),
		updateNetworkSettings: operation('appliance.updateNetworkSettings'),
		getNetworkSingleLan: operation('appliance.getNetworkSingleLan'),
		updateNetworkSingleLan: operation('appliance.updateNetworkSingleLan'),
		getNetworkWarmSpare: operation('appliance.getNetworkWarmSpare'),
		updateNetworkWarmSpare: operation('appliance.updateNetworkWarmSpare'),
		listNetworkRfProfiles: operation('appliance.listNetworkRfProfiles'),
		createNetworkRfProfile: operation('appliance.createNetworkRfProfile'),
		listNetworkStaticRoutes: operation('appliance.listNetworkStaticRoutes'),
		createNetworkStaticRoute: operation('appliance.createNetworkStaticRoute'),
		getNetworkTrafficShaping: operation('appliance.getNetworkTrafficShaping'),
		updateNetworkTrafficShaping: operation(
			'appliance.updateNetworkTrafficShaping',
		),
		getNetworkContentFiltering: operation(
			'appliance.getNetworkContentFiltering',
		),
		updateNetworkContentFiltering: operation(
			'appliance.updateNetworkContentFiltering',
		),
		getNetworkConnectivityMonitoringDestinations: operation(
			'appliance.getNetworkConnectivityMonitoringDestinations',
		),
		updateNetworkConnectivityMonitoringDestinations: operation(
			'appliance.updateNetworkConnectivityMonitoringDestinations',
		),
		getDeviceDhcpSubnets: operation('appliance.getDeviceDhcpSubnets'),
		getDeviceRadioSettings: operation('appliance.getDeviceRadioSettings'),
		updateDeviceRadioSettings: operation('appliance.updateDeviceRadioSettings'),
		getDeviceUplinksSettings: operation('appliance.getDeviceUplinksSettings'),
		updateDeviceUplinksSettings: operation(
			'appliance.updateDeviceUplinksSettings',
		),
		getDevicePrefixesDelegated: operation(
			'appliance.getDevicePrefixesDelegated',
		),
		getNetworkPort: operation('appliance.getNetworkPort'),
		updateNetworkPort: operation('appliance.updateNetworkPort'),
		getNetworkSsid: operation('appliance.getNetworkSsid'),
		updateNetworkSsid: operation('appliance.updateNetworkSsid'),
		getNetworkVlansSettings: operation('appliance.getNetworkVlansSettings'),
		updateNetworkVlansSettings: operation(
			'appliance.updateNetworkVlansSettings',
		),
		getNetworkVlan: operation('appliance.getNetworkVlan'),
		updateNetworkVlan: operation('appliance.updateNetworkVlan'),
		deleteNetworkVlan: operation('appliance.deleteNetworkVlan'),
		swapNetworkWarmSpare: operation('appliance.swapNetworkWarmSpare'),
		listNetworkSecurityEvents: operation('appliance.listNetworkSecurityEvents'),
		listNetworkSecurityMalware: operation(
			'appliance.listNetworkSecurityMalware',
		),
		updateNetworkSecurityMalware: operation(
			'appliance.updateNetworkSecurityMalware',
		),
		getNetworkFirewallSettings: operation(
			'appliance.getNetworkFirewallSettings',
		),
		updateNetworkFirewallSettings: operation(
			'appliance.updateNetworkFirewallSettings',
		),
		updateNetworkDevicesRedundancy: operation(
			'appliance.updateNetworkDevicesRedundancy',
		),
		listNetworkSecurityIntrusion: operation(
			'appliance.listNetworkSecurityIntrusion',
		),
		updateNetworkSecurityIntrusion: operation(
			'appliance.updateNetworkSecurityIntrusion',
		),
		updateNetworkTrafficShapingRules: operation(
			'appliance.updateNetworkTrafficShapingRules',
		),
		getNetworkTrafficShapingRules: operation(
			'appliance.getNetworkTrafficShapingRules',
		),
		getNetworkUplinksUsageHistory: operation(
			'appliance.getNetworkUplinksUsageHistory',
		),
		updateNetworkSdwanInternetPolicies: operation(
			'appliance.updateNetworkSdwanInternetPolicies',
		),
		getNetworkFirewallL3FirewallRules: operation(
			'appliance.getNetworkFirewallL3FirewallRules',
		),
		updateNetworkFirewallL3FirewallRules: operation(
			'appliance.updateNetworkFirewallL3FirewallRules',
		),
		listNetworkFirewallL7FirewallRules: operation(
			'appliance.listNetworkFirewallL7FirewallRules',
		),
		updateNetworkFirewallL7FirewallRules: operation(
			'appliance.updateNetworkFirewallL7FirewallRules',
		),
		updateNetworkRfProfile: operation('appliance.updateNetworkRfProfile'),
		deleteNetworkRfProfile: operation('appliance.deleteNetworkRfProfile'),
		getNetworkRfProfile: operation('appliance.getNetworkRfProfile'),
		updateNetworkSecurityHttpsInspection: operation(
			'appliance.updateNetworkSecurityHttpsInspection',
		),
		getNetworkFirewallOneToOneNatRules: operation(
			'appliance.getNetworkFirewallOneToOneNatRules',
		),
		updateNetworkFirewallOneToOneNatRules: operation(
			'appliance.updateNetworkFirewallOneToOneNatRules',
		),
		listOrganizationSecurityEvents: operation(
			'appliance.listOrganizationSecurityEvents',
		),
		httpsiOrganizationSecurity: operation(
			'appliance.httpsiOrganizationSecurity',
		),
		listOrganizationUplinkStatuses: operation(
			'appliance.listOrganizationUplinkStatuses',
		),
		getNetworkFirewallOneToManyNatRules: operation(
			'appliance.getNetworkFirewallOneToManyNatRules',
		),
		updateNetworkFirewallOneToManyNatRules: operation(
			'appliance.updateNetworkFirewallOneToManyNatRules',
		),
		listNetworkContentFilteringCategories: operation(
			'appliance.listNetworkContentFilteringCategories',
		),
		listNetworkFirewallFirewalledServices: operation(
			'appliance.listNetworkFirewallFirewalledServices',
		),
		updateNetworkFirewallMulticastForwarding: operation(
			'appliance.updateNetworkFirewallMulticastForwarding',
		),
		getNetworkFirewallPortForwardingRules: operation(
			'appliance.getNetworkFirewallPortForwardingRules',
		),
		updateNetworkFirewallPortForwardingRules: operation(
			'appliance.updateNetworkFirewallPortForwardingRules',
		),
		getNetworkStaticRoute: operation('appliance.getNetworkStaticRoute'),
		updateNetworkStaticRoute: operation('appliance.updateNetworkStaticRoute'),
		deleteNetworkStaticRoute: operation('appliance.deleteNetworkStaticRoute'),
		listOrganizationSecurityIntrusion: operation(
			'appliance.listOrganizationSecurityIntrusion',
		),
		updateOrganizationSecurityIntrusion: operation(
			'appliance.updateOrganizationSecurityIntrusion',
		),
		getNetworkFirewallInboundFirewallRules: operation(
			'appliance.getNetworkFirewallInboundFirewallRules',
		),
		getNetworkFirewallCellularFirewallRules: operation(
			'appliance.getNetworkFirewallCellularFirewallRules',
		),
		updateNetworkFirewallCellularFirewallRules: operation(
			'appliance.updateNetworkFirewallCellularFirewallRules',
		),
		getNetworkTrafficShapingUplinkBandwidth: operation(
			'appliance.getNetworkTrafficShapingUplinkBandwidth',
		),
		updateNetworkTrafficShapingUplinkBandwidth: operation(
			'appliance.updateNetworkTrafficShapingUplinkBandwidth',
		),
		getNetworkTrafficShapingUplinkSelection: operation(
			'appliance.getNetworkTrafficShapingUplinkSelection',
		),
		updateNetworkTrafficShapingUplinkSelection: operation(
			'appliance.updateNetworkTrafficShapingUplinkSelection',
		),
		getNetworkFirewallInboundCellularFirewallRules: operation(
			'appliance.getNetworkFirewallInboundCellularFirewallRules',
		),
		updateNetworkFirewallInboundCellularFirewallRules: operation(
			'appliance.updateNetworkFirewallInboundCellularFirewallRules',
		),
		listNetworkTrafficShapingCustomPerformanceClasses: operation(
			'appliance.listNetworkTrafficShapingCustomPerformanceClasses',
		),
		createNetworkTrafficShapingCustomPerformanceClass: operation(
			'appliance.createNetworkTrafficShapingCustomPerformanceClass',
		),
		createNetworkDevicesRedundancySwap: operation(
			'appliance.createNetworkDevicesRedundancySwap',
		),
		listNetworkPrefixesDelegatedStatics: operation(
			'appliance.listNetworkPrefixesDelegatedStatics',
		),
		createNetworkPrefixesDelegatedStatic: operation(
			'appliance.createNetworkPrefixesDelegatedStatic',
		),
		getOrganizationDnsLocalRecords: operation(
			'appliance.getOrganizationDnsLocalRecords',
		),
		createOrganizationDnsLocalRecord: operation(
			'appliance.createOrganizationDnsLocalRecord',
		),
		getOrganizationDnsLocalProfiles: operation(
			'appliance.getOrganizationDnsLocalProfiles',
		),
		createOrganizationDnsLocalProfile: operation(
			'appliance.createOrganizationDnsLocalProfile',
		),
		getOrganizationDnsSplitProfiles: operation(
			'appliance.getOrganizationDnsSplitProfiles',
		),
		createOrganizationDnsSplitProfile: operation(
			'appliance.createOrganizationDnsSplitProfile',
		),
		getDevicePrefixesDelegatedVlanAssignments: operation(
			'appliance.getDevicePrefixesDelegatedVlanAssignments',
		),
		getOrganizationRoutingVrfsSettings: operation(
			'appliance.getOrganizationRoutingVrfsSettings',
		),
		updateOrganizationRoutingVrfsSettings: operation(
			'appliance.updateOrganizationRoutingVrfsSettings',
		),
		getOrganizationUplinksNatByNetwork: operation(
			'appliance.getOrganizationUplinksNatByNetwork',
		),
		getOrganizationUplinksUsageByNetwork: operation(
			'appliance.getOrganizationUplinksUsageByNetwork',
		),
		listOrganizationSecurityIntrusionRules: operation(
			'appliance.listOrganizationSecurityIntrusionRules',
		),
		getOrganizationUplinksStatusesOverview: operation(
			'appliance.getOrganizationUplinksStatusesOverview',
		),
	},
};
