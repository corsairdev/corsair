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
		if (!input.success)
			throw new Error(
				'Invalid Hetzner ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		list: operation('actions.list'),
		get: operation('actions.get'),
	},
	certificates: {
		createManaged: operation('certificates.createManaged'),
		list: operation('certificates.list'),
		listActions: operation('certificates.listActions'),
		getAction: operation('certificates.getAction'),
		get: operation('certificates.get'),
		update: operation('certificates.update'),
		delete: operation('certificates.delete'),
		listActionsForCertificate: operation(
			'certificates.listActionsForCertificate',
		),
		retry: operation('certificates.retry'),
	},
	firewalls: {
		list: operation('firewalls.list'),
		create: operation('firewalls.create'),
		listActions: operation('firewalls.listActions'),
		getAction: operation('firewalls.getAction'),
		get: operation('firewalls.get'),
		update: operation('firewalls.update'),
		delete: operation('firewalls.delete'),
		listActionsForFirewall: operation('firewalls.listActionsForFirewall'),
		applyToResources: operation('firewalls.applyToResources'),
		removeFromResources: operation('firewalls.removeFromResources'),
		setRules: operation('firewalls.setRules'),
	},
	floatingIps: {
		list: operation('floatingIps.list'),
		create: operation('floatingIps.create'),
		listActions: operation('floatingIps.listActions'),
		getAction: operation('floatingIps.getAction'),
		get: operation('floatingIps.get'),
		update: operation('floatingIps.update'),
		delete: operation('floatingIps.delete'),
		listActionsForIp: operation('floatingIps.listActionsForIp'),
		assign: operation('floatingIps.assign'),
		changeDnsPtr: operation('floatingIps.changeDnsPtr'),
		changeProtection: operation('floatingIps.changeProtection'),
		unassign: operation('floatingIps.unassign'),
	},
	images: {
		list: operation('images.list'),
		listActions: operation('images.listActions'),
		getAction: operation('images.getAction'),
		get: operation('images.get'),
		update: operation('images.update'),
		delete: operation('images.delete'),
		listActionsForImage: operation('images.listActionsForImage'),
		changeProtection: operation('images.changeProtection'),
	},
	isos: {
		list: operation('isos.list'),
		get: operation('isos.get'),
	},
	loadBalancerTypes: {
		list: operation('loadBalancerTypes.list'),
		get: operation('loadBalancerTypes.get'),
	},
	loadBalancers: {
		list: operation('loadBalancers.list'),
		create: operation('loadBalancers.create'),
		listActions: operation('loadBalancers.listActions'),
		getAction: operation('loadBalancers.getAction'),
		get: operation('loadBalancers.get'),
		update: operation('loadBalancers.update'),
		delete: operation('loadBalancers.delete'),
		listActionsForBalancer: operation('loadBalancers.listActionsForBalancer'),
		addService: operation('loadBalancers.addService'),
		addTarget: operation('loadBalancers.addTarget'),
		attachToNetwork: operation('loadBalancers.attachToNetwork'),
		changeAlgorithm: operation('loadBalancers.changeAlgorithm'),
		changeDnsPtr: operation('loadBalancers.changeDnsPtr'),
		changeProtection: operation('loadBalancers.changeProtection'),
		changeType: operation('loadBalancers.changeType'),
		deleteService: operation('loadBalancers.deleteService'),
		detachFromNetwork: operation('loadBalancers.detachFromNetwork'),
		disablePublicInterface: operation('loadBalancers.disablePublicInterface'),
		enablePublicInterface: operation('loadBalancers.enablePublicInterface'),
		removeTarget: operation('loadBalancers.removeTarget'),
		updateService: operation('loadBalancers.updateService'),
		getMetrics: operation('loadBalancers.getMetrics'),
	},
	locations: {
		list: operation('locations.list'),
		get: operation('locations.get'),
	},
	networks: {
		list: operation('networks.list'),
		create: operation('networks.create'),
		listActions: operation('networks.listActions'),
		getAction: operation('networks.getAction'),
		get: operation('networks.get'),
		update: operation('networks.update'),
		delete: operation('networks.delete'),
		listActionsForNetwork: operation('networks.listActionsForNetwork'),
		addRoute: operation('networks.addRoute'),
		addSubnet: operation('networks.addSubnet'),
		changeIpRange: operation('networks.changeIpRange'),
		changeProtection: operation('networks.changeProtection'),
		deleteRoute: operation('networks.deleteRoute'),
		deleteSubnet: operation('networks.deleteSubnet'),
		listMembers: operation('networks.listMembers'),
		createWithRoutes: operation('networks.createWithRoutes'),
	},
	placementGroups: {
		list: operation('placementGroups.list'),
		create: operation('placementGroups.create'),
		get: operation('placementGroups.get'),
		update: operation('placementGroups.update'),
		delete: operation('placementGroups.delete'),
	},
	pricing: {
		get: operation('pricing.get'),
	},
	primaryIps: {
		list: operation('primaryIps.list'),
		create: operation('primaryIps.create'),
		listActions: operation('primaryIps.listActions'),
		getAction: operation('primaryIps.getAction'),
		listActionsForIp: operation('primaryIps.listActionsForIp'),
		get: operation('primaryIps.get'),
		update: operation('primaryIps.update'),
		delete: operation('primaryIps.delete'),
		assign: operation('primaryIps.assign'),
		changeDnsPtr: operation('primaryIps.changeDnsPtr'),
		changeProtection: operation('primaryIps.changeProtection'),
		unassign: operation('primaryIps.unassign'),
	},
	serverTypes: {
		list: operation('serverTypes.list'),
		get: operation('serverTypes.get'),
	},
	servers: {
		list: operation('servers.list'),
		create: operation('servers.create'),
		listActions: operation('servers.listActions'),
		getAction: operation('servers.getAction'),
		get: operation('servers.get'),
		update: operation('servers.update'),
		delete: operation('servers.delete'),
		listActionsForServer: operation('servers.listActionsForServer'),
		addToPlacementGroup: operation('servers.addToPlacementGroup'),
		attachIso: operation('servers.attachIso'),
		attachToNetwork: operation('servers.attachToNetwork'),
		changeAliasIps: operation('servers.changeAliasIps'),
		changeDnsPtr: operation('servers.changeDnsPtr'),
		changeProtection: operation('servers.changeProtection'),
		changeType: operation('servers.changeType'),
		createImage: operation('servers.createImage'),
		detachFromNetwork: operation('servers.detachFromNetwork'),
		detachIso: operation('servers.detachIso'),
		disableBackup: operation('servers.disableBackup'),
		disableRescue: operation('servers.disableRescue'),
		enableBackup: operation('servers.enableBackup'),
		powerOff: operation('servers.powerOff'),
		powerOn: operation('servers.powerOn'),
		reboot: operation('servers.reboot'),
		rebuild: operation('servers.rebuild'),
		removeFromPlacementGroup: operation('servers.removeFromPlacementGroup'),
		reset: operation('servers.reset'),
		shutDown: operation('servers.shutDown'),
		getMetrics: operation('servers.getMetrics'),
	},
	sshKeys: {
		list: operation('sshKeys.list'),
		create: operation('sshKeys.create'),
		get: operation('sshKeys.get'),
		update: operation('sshKeys.update'),
		delete: operation('sshKeys.delete'),
	},
	volumes: {
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		listActions: operation('volumes.listActions'),
		getAction: operation('volumes.getAction'),
		get: operation('volumes.get'),
		update: operation('volumes.update'),
		delete: operation('volumes.delete'),
		listActionsForVolume: operation('volumes.listActionsForVolume'),
		attach: operation('volumes.attach'),
		changeProtection: operation('volumes.changeProtection'),
		detach: operation('volumes.detach'),
		resize: operation('volumes.resize'),
	},
	zones: {
		list: operation('zones.list'),
		create: operation('zones.create'),
		get: operation('zones.get'),
		update: operation('zones.update'),
		delete: operation('zones.delete'),
		getZoneFile: operation('zones.getZoneFile'),
		listActions: operation('zones.listActions'),
		getAction: operation('zones.getAction'),
		listActionsForZone: operation('zones.listActionsForZone'),
		changePrimaryNameservers: operation('zones.changePrimaryNameservers'),
		changeProtection: operation('zones.changeProtection'),
		changeTtl: operation('zones.changeTtl'),
		importZoneFile: operation('zones.importZoneFile'),
		listRrsets: operation('zones.listRrsets'),
		createRrset: operation('zones.createRrset'),
		getRrset: operation('zones.getRrset'),
		updateRrset: operation('zones.updateRrset'),
		deleteRrset: operation('zones.deleteRrset'),
		changeRrsetProtection: operation('zones.changeRrsetProtection'),
		changeRrsetTtl: operation('zones.changeRrsetTtl'),
		setRrsetRecords: operation('zones.setRrsetRecords'),
		addRrsetRecords: operation('zones.addRrsetRecords'),
		removeRrsetRecords: operation('zones.removeRrsetRecords'),
		updateRrsetRecords: operation('zones.updateRrsetRecords'),
	},
};
