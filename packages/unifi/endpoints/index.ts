import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { UnifiContext } from '../index';
import { routes } from './routes';
import {
	unifiEndpointInputSchemas as inputs,
	unifiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<UnifiContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Unifi ' +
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
				'Invalid or empty Unifi ' +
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
	site: {
		listDevices: operation('site.listDevices'),
		listHosts: operation('site.listHosts'),
		getHost: operation('site.getHost'),
		getIspMetrics: operation('site.getIspMetrics'),
		queryIspMetrics: operation('site.queryIspMetrics'),
		listSdWanConfigs: operation('site.listSdWanConfigs'),
		getSdWanConfig: operation('site.getSdWanConfig'),
		getSdWanConfigStatus: operation('site.getSdWanConfigStatus'),
		listSites: operation('site.listSites'),
		getAccess: operation('site.getAccess'),
	},
	network: {
		listCountries: operation('network.listCountries'),
		listDpiApplications: operation('network.listDpiApplications'),
		listDpiApplicationCategories: operation(
			'network.listDpiApplicationCategories',
		),
		getApplicationInfo: operation('network.getApplicationInfo'),
		listDevicesPendingAdoption: operation('network.listDevicesPendingAdoption'),
		listLocalSites: operation('network.listLocalSites'),
		listAclRules: operation('network.listAclRules'),
		createAclRule: operation('network.createAclRule'),
		getUserDefinedAclRuleOrdering: operation(
			'network.getUserDefinedAclRuleOrdering',
		),
		reorderUserDefinedAclRules: operation('network.reorderUserDefinedAclRules'),
		deleteAclRule: operation('network.deleteAclRule'),
		getAclRule: operation('network.getAclRule'),
		updateAclRule: operation('network.updateAclRule'),
		listConnectedClients: operation('network.listConnectedClients'),
		getConnectedClientDetails: operation('network.getConnectedClientDetails'),
		executeClientAction: operation('network.executeClientAction'),
		listDeviceTags: operation('network.listDeviceTags'),
		listAdoptedDevices: operation('network.listAdoptedDevices'),
		adoptDevices: operation('network.adoptDevices'),
		removeUnadoptDevice: operation('network.removeUnadoptDevice'),
		getAdoptedDeviceDetails: operation('network.getAdoptedDeviceDetails'),
		executeAdoptedDeviceAction: operation('network.executeAdoptedDeviceAction'),
		executePortAction: operation('network.executePortAction'),
		getLatestAdoptedDeviceStatistics: operation(
			'network.getLatestAdoptedDeviceStatistics',
		),
		listDnsPolicies: operation('network.listDnsPolicies'),
		createDnsPolicy: operation('network.createDnsPolicy'),
		deleteDnsPolicy: operation('network.deleteDnsPolicy'),
		getDnsPolicy: operation('network.getDnsPolicy'),
		updateDnsPolicy: operation('network.updateDnsPolicy'),
		listFirewallPolicies: operation('network.listFirewallPolicies'),
		createFirewallPolicy: operation('network.createFirewallPolicy'),
		getUserDefinedFirewallPolicyOrdering: operation(
			'network.getUserDefinedFirewallPolicyOrdering',
		),
		reorderUserDefinedFirewallPolicies: operation(
			'network.reorderUserDefinedFirewallPolicies',
		),
		deleteFirewallPolicy: operation('network.deleteFirewallPolicy'),
		getFirewallPolicy: operation('network.getFirewallPolicy'),
		patchFirewallPolicy: operation('network.patchFirewallPolicy'),
		listFirewallZones: operation('network.listFirewallZones'),
		createCustomFirewallZone: operation('network.createCustomFirewallZone'),
		deleteCustomFirewallZone: operation('network.deleteCustomFirewallZone'),
		getFirewallZone: operation('network.getFirewallZone'),
		updateFirewallZone: operation('network.updateFirewallZone'),
		endHotspotGuestAccessByFilter: operation(
			'network.endHotspotGuestAccessByFilter',
		),
		listHotspotGuests: operation('network.listHotspotGuests'),
		endHotspotGuestAccess: operation('network.endHotspotGuestAccess'),
		getHotspotGuestDetails: operation('network.getHotspotGuestDetails'),
		revokePersonalWiFiPassword: operation('network.revokePersonalWiFiPassword'),
		deleteVouchers: operation('network.deleteVouchers'),
		listVouchers: operation('network.listVouchers'),
		generateVouchers: operation('network.generateVouchers'),
		deleteVoucher: operation('network.deleteVoucher'),
		getVoucherDetails: operation('network.getVoucherDetails'),
		listNetworks: operation('network.listNetworks'),
		createNetwork: operation('network.createNetwork'),
		deleteNetwork: operation('network.deleteNetwork'),
		getNetworkDetails: operation('network.getNetworkDetails'),
		updateNetwork: operation('network.updateNetwork'),
		getNetworkReferences: operation('network.getNetworkReferences'),
		listRadiusProfiles: operation('network.listRadiusProfiles'),
		listLaGs: operation('network.listLaGs'),
		getLagDetails: operation('network.getLagDetails'),
		listMcLagDomains: operation('network.listMcLagDomains'),
		getMcLagDomain: operation('network.getMcLagDomain'),
		listSwitchStacks: operation('network.listSwitchStacks'),
		getSwitchStack: operation('network.getSwitchStack'),
		listTrafficMatchingLists: operation('network.listTrafficMatchingLists'),
		createTrafficMatchingList: operation('network.createTrafficMatchingList'),
		deleteTrafficMatchingList: operation('network.deleteTrafficMatchingList'),
		getTrafficMatchingList: operation('network.getTrafficMatchingList'),
		updateTrafficMatchingList: operation('network.updateTrafficMatchingList'),
		listVpnServers: operation('network.listVpnServers'),
		listSiteToSiteVpnTunnels: operation('network.listSiteToSiteVpnTunnels'),
		listWanInterfaces: operation('network.listWanInterfaces'),
		listWifiBroadcasts: operation('network.listWifiBroadcasts'),
		createWifiBroadcast: operation('network.createWifiBroadcast'),
		deleteWifiBroadcast: operation('network.deleteWifiBroadcast'),
		getWifiBroadcastDetails: operation('network.getWifiBroadcastDetails'),
		updateWifiBroadcast: operation('network.updateWifiBroadcast'),
	},
	protect: {
		getApplicationInformation: operation('protect.getApplicationInformation'),
		getViewerDetails: operation('protect.getViewerDetails'),
		patchViewerSettings: operation('protect.patchViewerSettings'),
		listViewers: operation('protect.listViewers'),
		getLiveViewDetails: operation('protect.getLiveViewDetails'),
		patchLiveViewConfiguration: operation('protect.patchLiveViewConfiguration'),
		listLiveViews: operation('protect.listLiveViews'),
		createLiveView: operation('protect.createLiveView'),
		startACameraPtzPatrol: operation('protect.startACameraPtzPatrol'),
		stopActiveCameraPtzPatrol: operation('protect.stopActiveCameraPtzPatrol'),
		movePtzCameraToPreset: operation('protect.movePtzCameraToPreset'),
		sendAWebhookToTheAlarmManager: operation(
			'protect.sendAWebhookToTheAlarmManager',
		),
		listArmProfiles: operation('protect.listArmProfiles'),
		createArmProfile: operation('protect.createArmProfile'),
		setCurrentArmProfile: operation('protect.setCurrentArmProfile'),
		updateArmProfile: operation('protect.updateArmProfile'),
		deleteArmProfile: operation('protect.deleteArmProfile'),
		enableArmAlarm: operation('protect.enableArmAlarm'),
		disableArmAlarm: operation('protect.disableArmAlarm'),
		getExternalArmProfiles: operation('protect.getExternalArmProfiles'),
		createAnExternalArmProfile: operation('protect.createAnExternalArmProfile'),
		getAnExternalArmProfile: operation('protect.getAnExternalArmProfile'),
		updateAnExternalArmProfile: operation('protect.updateAnExternalArmProfile'),
		deleteAnExternalArmProfile: operation('protect.deleteAnExternalArmProfile'),
		armAnExternalArmProfile: operation('protect.armAnExternalArmProfile'),
		disarmAnExternalArmProfile: operation('protect.disarmAnExternalArmProfile'),
		getLightDetails: operation('protect.getLightDetails'),
		patchLightSettings: operation('protect.patchLightSettings'),
		listLights: operation('protect.listLights'),
		getCameraDetails: operation('protect.getCameraDetails'),
		patchCameraSettings: operation('protect.patchCameraSettings'),
		listCameras: operation('protect.listCameras'),
		getCameraSnapshot: operation('protect.getCameraSnapshot'),
		permanentlyDisableCameraMicrophone: operation(
			'protect.permanentlyDisableCameraMicrophone',
		),
		getSensorDetails: operation('protect.getSensorDetails'),
		patchSensorSettings: operation('protect.patchSensorSettings'),
		listSensors: operation('protect.listSensors'),
		getSirenDetails: operation('protect.getSirenDetails'),
		patchSirenSettings: operation('protect.patchSirenSettings'),
		listSirens: operation('protect.listSirens'),
		playSiren: operation('protect.playSiren'),
		stopSiren: operation('protect.stopSiren'),
		testSirenSound: operation('protect.testSirenSound'),
		getFobDetails: operation('protect.getFobDetails'),
		patchFobSettings: operation('protect.patchFobSettings'),
		listFobs: operation('protect.listFobs'),
		getRelayDetails: operation('protect.getRelayDetails'),
		patchRelaySettings: operation('protect.patchRelaySettings'),
		listRelays: operation('protect.listRelays'),
		activateRelayOutput: operation('protect.activateRelayOutput'),
		getSpeakerDetails: operation('protect.getSpeakerDetails'),
		patchSpeakerSettings: operation('protect.patchSpeakerSettings'),
		listSpeakers: operation('protect.listSpeakers'),
		testSpeakerSound: operation('protect.testSpeakerSound'),
		stopSpeakerSiren: operation('protect.stopSpeakerSiren'),
		getBridgeDetails: operation('protect.getBridgeDetails'),
		patchBridgeSettings: operation('protect.patchBridgeSettings'),
		listBridges: operation('protect.listBridges'),
		getLinkStationDetails: operation('protect.getLinkStationDetails'),
		patchLinkStationSettings: operation('protect.patchLinkStationSettings'),
		listLinkStations: operation('protect.listLinkStations'),
		getAlarmHubDetails: operation('protect.getAlarmHubDetails'),
		patchAlarmHubSettings: operation('protect.patchAlarmHubSettings'),
		listAlarmHubs: operation('protect.listAlarmHubs'),
		triggerAlarmHubOutput: operation('protect.triggerAlarmHubOutput'),
		getNvrDetails: operation('protect.getNvrDetails'),
		uploadDeviceAssetFile: operation('protect.uploadDeviceAssetFile'),
		getDeviceAssetFiles: operation('protect.getDeviceAssetFiles'),
		getChimeDetails: operation('protect.getChimeDetails'),
		patchChimeSettings: operation('protect.patchChimeSettings'),
		listChimes: operation('protect.listChimes'),
		getUserDetails: operation('protect.getUserDetails'),
		listUsers: operation('protect.listUsers'),
		getIdentityUserDetails: operation('protect.getIdentityUserDetails'),
		listIdentityUsers: operation('protect.listIdentityUsers'),
		ingestAPosTransaction: operation('protect.ingestAPosTransaction'),
		createSharedLiveView: operation('protect.createSharedLiveView'),
		changeLiveViewVisibility: operation('protect.changeLiveViewVisibility'),
	},
	mobility: {
		listWorkspaces: operation('mobility.listWorkspaces'),
		listWorkspaceAdmins: operation('mobility.listWorkspaceAdmins'),
		listDevices: operation('mobility.listDevices'),
		getDeviceDetail: operation('mobility.getDeviceDetail'),
		updateDeviceName: operation('mobility.updateDeviceName'),
		listDeviceClients: operation('mobility.listDeviceClients'),
		updateLanDhcpSettings: operation('mobility.updateLanDhcpSettings'),
		updateWiFiSettings: operation('mobility.updateWiFiSettings'),
	},
	innerSpace: {
		getProjectDataForIntegration: operation(
			'innerSpace.getProjectDataForIntegration',
		),
		listFloorPlans: operation('innerSpace.listFloorPlans'),
		listAccessPoints: operation('innerSpace.listAccessPoints'),
		listSwitches: operation('innerSpace.listSwitches'),
		listUnplacedDeviceInventory: operation(
			'innerSpace.listUnplacedDeviceInventory',
		),
		downloadPlanAssetFile: operation('innerSpace.downloadPlanAssetFile'),
	},
};
