import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HetznerContext } from '../index';
import { routes } from './routes';
import {
	hetznerEndpointInputSchemas as inputs,
	hetznerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HetznerContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Hetzner ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Hetzner ' +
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
	actions: {
		getActions: operation('actions.getActions'),
		getAction: operation('actions.getAction'),
	},
	certificates: {
		listCertificates: operation('certificates.listCertificates'),
		listCertificatesActions: operation('certificates.listCertificatesActions'),
		getCertificatesAction: operation('certificates.getCertificatesAction'),
		getCertificate: operation('certificates.getCertificate'),
		updateCertificate: operation('certificates.updateCertificate'),
		deleteCertificate: operation('certificates.deleteCertificate'),
		listCertificateActions: operation('certificates.listCertificateActions'),
		retryCertificate: operation('certificates.retryCertificate'),
	},
	firewalls: {
		listFirewalls: operation('firewalls.listFirewalls'),
		createFirewall: operation('firewalls.createFirewall'),
		listFirewallsActions: operation('firewalls.listFirewallsActions'),
		getFirewallsAction: operation('firewalls.getFirewallsAction'),
		getFirewall: operation('firewalls.getFirewall'),
		updateFirewall: operation('firewalls.updateFirewall'),
		deleteFirewall: operation('firewalls.deleteFirewall'),
		listFirewallActions: operation('firewalls.listFirewallActions'),
		applyFirewallToResources: operation('firewalls.applyFirewallToResources'),
		removeFirewallFromResources: operation(
			'firewalls.removeFirewallFromResources',
		),
		setFirewallRules: operation('firewalls.setFirewallRules'),
	},
	floatingIps: {
		listFloatingIps: operation('floatingIps.listFloatingIps'),
		createFloatingIp: operation('floatingIps.createFloatingIp'),
		listFloatingIpsActions: operation('floatingIps.listFloatingIpsActions'),
		getFloatingIpsAction: operation('floatingIps.getFloatingIpsAction'),
		getFloatingIp: operation('floatingIps.getFloatingIp'),
		updateFloatingIp: operation('floatingIps.updateFloatingIp'),
		deleteFloatingIp: operation('floatingIps.deleteFloatingIp'),
		listFloatingIpActions: operation('floatingIps.listFloatingIpActions'),
		assignFloatingIp: operation('floatingIps.assignFloatingIp'),
		changeFloatingIpDnsPtr: operation('floatingIps.changeFloatingIpDnsPtr'),
		changeFloatingIpProtection: operation(
			'floatingIps.changeFloatingIpProtection',
		),
		unassignFloatingIp: operation('floatingIps.unassignFloatingIp'),
	},
	images: {
		listImages: operation('images.listImages'),
		listImagesActions: operation('images.listImagesActions'),
		getImagesAction: operation('images.getImagesAction'),
		getImage: operation('images.getImage'),
		updateImage: operation('images.updateImage'),
		deleteImage: operation('images.deleteImage'),
		listImageActions: operation('images.listImageActions'),
		changeImageProtection: operation('images.changeImageProtection'),
	},
	isos: {
		listIsos: operation('isos.listIsos'),
		getIso: operation('isos.getIso'),
	},
	loadBalancerTypes: {
		listLoadBalancerTypes: operation('loadBalancerTypes.listLoadBalancerTypes'),
		getLoadBalancerType: operation('loadBalancerTypes.getLoadBalancerType'),
	},
	loadBalancers: {
		listLoadBalancers: operation('loadBalancers.listLoadBalancers'),
		createLoadBalancer: operation('loadBalancers.createLoadBalancer'),
		listLoadBalancersActions: operation(
			'loadBalancers.listLoadBalancersActions',
		),
		getLoadBalancersAction: operation('loadBalancers.getLoadBalancersAction'),
		getLoadBalancer: operation('loadBalancers.getLoadBalancer'),
		updateLoadBalancer: operation('loadBalancers.updateLoadBalancer'),
		deleteLoadBalancer: operation('loadBalancers.deleteLoadBalancer'),
		listLoadBalancerActions: operation('loadBalancers.listLoadBalancerActions'),
		addLoadBalancerService: operation('loadBalancers.addLoadBalancerService'),
		addLoadBalancerTarget: operation('loadBalancers.addLoadBalancerTarget'),
		attachLoadBalancerToNetwork: operation(
			'loadBalancers.attachLoadBalancerToNetwork',
		),
		changeLoadBalancerAlgorithm: operation(
			'loadBalancers.changeLoadBalancerAlgorithm',
		),
		changeLoadBalancerDnsPtr: operation(
			'loadBalancers.changeLoadBalancerDnsPtr',
		),
		changeLoadBalancerProtection: operation(
			'loadBalancers.changeLoadBalancerProtection',
		),
		changeLoadBalancerType: operation('loadBalancers.changeLoadBalancerType'),
		deleteLoadBalancerService: operation(
			'loadBalancers.deleteLoadBalancerService',
		),
		detachLoadBalancerFromNetwork: operation(
			'loadBalancers.detachLoadBalancerFromNetwork',
		),
		disableLoadBalancerPublicInterface: operation(
			'loadBalancers.disableLoadBalancerPublicInterface',
		),
		enableLoadBalancerPublicInterface: operation(
			'loadBalancers.enableLoadBalancerPublicInterface',
		),
		removeLoadBalancerTarget: operation(
			'loadBalancers.removeLoadBalancerTarget',
		),
		updateLoadBalancerService: operation(
			'loadBalancers.updateLoadBalancerService',
		),
		getLoadBalancerMetrics: operation('loadBalancers.getLoadBalancerMetrics'),
	},
	locations: {
		listLocations: operation('locations.listLocations'),
		getLocation: operation('locations.getLocation'),
	},
	networks: {
		listNetworks: operation('networks.listNetworks'),
		createNetwork: operation('networks.createNetwork'),
		listNetworksActions: operation('networks.listNetworksActions'),
		getNetworksAction: operation('networks.getNetworksAction'),
		getNetwork: operation('networks.getNetwork'),
		updateNetwork: operation('networks.updateNetwork'),
		deleteNetwork: operation('networks.deleteNetwork'),
		listNetworkActions: operation('networks.listNetworkActions'),
		addNetworkRoute: operation('networks.addNetworkRoute'),
		addNetworkSubnet: operation('networks.addNetworkSubnet'),
		changeNetworkIpRange: operation('networks.changeNetworkIpRange'),
		changeNetworkProtection: operation('networks.changeNetworkProtection'),
		deleteNetworkRoute: operation('networks.deleteNetworkRoute'),
		deleteNetworkSubnet: operation('networks.deleteNetworkSubnet'),
		listNetworkMembers: operation('networks.listNetworkMembers'),
	},
	placementGroups: {
		listPlacementGroups: operation('placementGroups.listPlacementGroups'),
		createPlacementGroup: operation('placementGroups.createPlacementGroup'),
		getPlacementGroup: operation('placementGroups.getPlacementGroup'),
		updatePlacementGroup: operation('placementGroups.updatePlacementGroup'),
		deletePlacementGroup: operation('placementGroups.deletePlacementGroup'),
	},
	pricing: { getPricing: operation('pricing.getPricing') },
	primaryIps: {
		listPrimaryIps: operation('primaryIps.listPrimaryIps'),
		createPrimaryIp: operation('primaryIps.createPrimaryIp'),
		listPrimaryIpsActions: operation('primaryIps.listPrimaryIpsActions'),
		getPrimaryIpsAction: operation('primaryIps.getPrimaryIpsAction'),
		listPrimaryIpActions: operation('primaryIps.listPrimaryIpActions'),
		getPrimaryIp: operation('primaryIps.getPrimaryIp'),
		updatePrimaryIp: operation('primaryIps.updatePrimaryIp'),
		deletePrimaryIp: operation('primaryIps.deletePrimaryIp'),
		assignPrimaryIp: operation('primaryIps.assignPrimaryIp'),
		changePrimaryIpDnsPtr: operation('primaryIps.changePrimaryIpDnsPtr'),
		changePrimaryIpProtection: operation(
			'primaryIps.changePrimaryIpProtection',
		),
		unassignPrimaryIp: operation('primaryIps.unassignPrimaryIp'),
	},
	serverTypes: {
		listServerTypes: operation('serverTypes.listServerTypes'),
		getServerType: operation('serverTypes.getServerType'),
	},
	servers: {
		list: operation('servers.list'),
		create: operation('servers.create'),
		listServersActions: operation('servers.listServersActions'),
		getServersAction: operation('servers.getServersAction'),
		get: operation('servers.get'),
		updateServer: operation('servers.updateServer'),
		deleteServer: operation('servers.deleteServer'),
		listServerActions: operation('servers.listServerActions'),
		addServerToPlacementGroup: operation('servers.addServerToPlacementGroup'),
		attachServerIso: operation('servers.attachServerIso'),
		attachServerToNetwork: operation('servers.attachServerToNetwork'),
		changeServerAliasIps: operation('servers.changeServerAliasIps'),
		changeServerDnsPtr: operation('servers.changeServerDnsPtr'),
		changeServerProtection: operation('servers.changeServerProtection'),
		changeServerType: operation('servers.changeServerType'),
		createServerImage: operation('servers.createServerImage'),
		detachServerFromNetwork: operation('servers.detachServerFromNetwork'),
		detachServerIso: operation('servers.detachServerIso'),
		disableServerBackup: operation('servers.disableServerBackup'),
		disableServerRescue: operation('servers.disableServerRescue'),
		enableServerBackup: operation('servers.enableServerBackup'),
		poweroffServer: operation('servers.poweroffServer'),
		poweronServer: operation('servers.poweronServer'),
		rebootServer: operation('servers.rebootServer'),
		rebuildServer: operation('servers.rebuildServer'),
		removeServerFromPlacementGroup: operation(
			'servers.removeServerFromPlacementGroup',
		),
		resetServer: operation('servers.resetServer'),
		shutdownServer: operation('servers.shutdownServer'),
		getServerMetrics: operation('servers.getServerMetrics'),
	},
	sshKeys: {
		listSshKeys: operation('sshKeys.listSshKeys'),
		createSshKey: operation('sshKeys.createSshKey'),
		getSshKey: operation('sshKeys.getSshKey'),
		updateSshKey: operation('sshKeys.updateSshKey'),
		deleteSshKey: operation('sshKeys.deleteSshKey'),
	},
	volumes: {
		listVolumes: operation('volumes.listVolumes'),
		createVolume: operation('volumes.createVolume'),
		listVolumesActions: operation('volumes.listVolumesActions'),
		getVolumesAction: operation('volumes.getVolumesAction'),
		getVolume: operation('volumes.getVolume'),
		updateVolume: operation('volumes.updateVolume'),
		deleteVolume: operation('volumes.deleteVolume'),
		listVolumeActions: operation('volumes.listVolumeActions'),
		attachVolume: operation('volumes.attachVolume'),
		changeVolumeProtection: operation('volumes.changeVolumeProtection'),
		detachVolume: operation('volumes.detachVolume'),
		resizeVolume: operation('volumes.resizeVolume'),
	},
	zones: {
		listZones: operation('zones.listZones'),
		createZone: operation('zones.createZone'),
		getZone: operation('zones.getZone'),
		updateZone: operation('zones.updateZone'),
		deleteZone: operation('zones.deleteZone'),
		getZoneZonefile: operation('zones.getZoneZonefile'),
		listZonesActions: operation('zones.listZonesActions'),
		getZonesAction: operation('zones.getZonesAction'),
		listZoneActions: operation('zones.listZoneActions'),
		changeZonePrimaryNameservers: operation(
			'zones.changeZonePrimaryNameservers',
		),
		changeZoneProtection: operation('zones.changeZoneProtection'),
		changeZoneTtl: operation('zones.changeZoneTtl'),
		importZoneZonefile: operation('zones.importZoneZonefile'),
		listZoneRrsets: operation('zones.listZoneRrsets'),
		createZoneRrset: operation('zones.createZoneRrset'),
		getZoneRrset: operation('zones.getZoneRrset'),
		updateZoneRrset: operation('zones.updateZoneRrset'),
		deleteZoneRrset: operation('zones.deleteZoneRrset'),
		changeZoneRrsetProtection: operation('zones.changeZoneRrsetProtection'),
		changeZoneRrsetTtl: operation('zones.changeZoneRrsetTtl'),
		setZoneRrsetRecords: operation('zones.setZoneRrsetRecords'),
		addZoneRrsetRecords: operation('zones.addZoneRrsetRecords'),
		removeZoneRrsetRecords: operation('zones.removeZoneRrsetRecords'),
		updateZoneRrsetRecords: operation('zones.updateZoneRrsetRecords'),
	},
};
