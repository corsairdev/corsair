import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ScalewayContext } from '../index';
import { routes } from './routes';
import {
	scalewayEndpointInputSchemas as inputs,
	scalewayEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ScalewayContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Scaleway ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Scaleway ' +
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
	blockMigration: {
		checkBlockMigrationOrganizationQuotas: operation(
			'blockMigration.checkBlockMigrationOrganizationQuotas',
		),
	},
	dashboard: { getDashboard: operation('dashboard.getDashboard') },
	images: {
		listImages: operation('images.listImages'),
		createImage: operation('images.createImage'),
		setImage: operation('images.setImage'),
		getImage: operation('images.getImage'),
		updateImage: operation('images.updateImage'),
		deleteImage: operation('images.deleteImage'),
	},
	ips: {
		listIps: operation('ips.listIps'),
		createIp: operation('ips.createIp'),
		releaseIpToIpam: operation('ips.releaseIpToIpam'),
		getIp: operation('ips.getIp'),
		updateIp: operation('ips.updateIp'),
		deleteIp: operation('ips.deleteIp'),
	},
	placementGroups: {
		listPlacementGroups: operation('placementGroups.listPlacementGroups'),
		createPlacementGroup: operation('placementGroups.createPlacementGroup'),
		getPlacementGroup: operation('placementGroups.getPlacementGroup'),
		setPlacementGroup: operation('placementGroups.setPlacementGroup'),
		updatePlacementGroup: operation('placementGroups.updatePlacementGroup'),
		deletePlacementGroup: operation('placementGroups.deletePlacementGroup'),
		getPlacementGroupServers: operation(
			'placementGroups.getPlacementGroupServers',
		),
		setPlacementGroupServers: operation(
			'placementGroups.setPlacementGroupServers',
		),
		updatePlacementGroupServers: operation(
			'placementGroups.updatePlacementGroupServers',
		),
	},
	products: {
		listServersTypes: operation('products.listServersTypes'),
		getServerTypesAvailability: operation(
			'products.getServerTypesAvailability',
		),
		listVolumesTypes: operation('products.listVolumesTypes'),
	},
	securityGroups: {
		listSecurityGroups: operation('securityGroups.listSecurityGroups'),
		createSecurityGroup: operation('securityGroups.createSecurityGroup'),
		setSecurityGroup: operation('securityGroups.setSecurityGroup'),
		getSecurityGroup: operation('securityGroups.getSecurityGroup'),
		updateSecurityGroup: operation('securityGroups.updateSecurityGroup'),
		deleteSecurityGroup: operation('securityGroups.deleteSecurityGroup'),
		listSecurityGroupRules: operation('securityGroups.listSecurityGroupRules'),
		createSecurityGroupRule: operation(
			'securityGroups.createSecurityGroupRule',
		),
		setSecurityGroupRules: operation('securityGroups.setSecurityGroupRules'),
		getSecurityGroupRule: operation('securityGroups.getSecurityGroupRule'),
		setSecurityGroupRule: operation('securityGroups.setSecurityGroupRule'),
		updateSecurityGroupRule: operation(
			'securityGroups.updateSecurityGroupRule',
		),
		deleteSecurityGroupRule: operation(
			'securityGroups.deleteSecurityGroupRule',
		),
		listDefaultSecurityGroupRules: operation(
			'securityGroups.listDefaultSecurityGroupRules',
		),
	},
	servers: {
		list: operation('servers.list'),
		createServer: operation('servers.createServer'),
		getServer: operation('servers.getServer'),
		updateServer: operation('servers.updateServer'),
		deleteServer: operation('servers.deleteServer'),
		listServerActions: operation('servers.listServerActions'),
		serverAction: operation('servers.serverAction'),
		attachServerFileSystem: operation('servers.attachServerFileSystem'),
		attachServerVolume: operation('servers.attachServerVolume'),
		getServerCompatibleTypes: operation('servers.getServerCompatibleTypes'),
		detachServerFileSystem: operation('servers.detachServerFileSystem'),
		detachServerVolume: operation('servers.detachServerVolume'),
		listPrivateNICs: operation('servers.listPrivateNICs'),
		createPrivateNIC: operation('servers.createPrivateNIC'),
		getPrivateNIC: operation('servers.getPrivateNIC'),
		updatePrivateNIC: operation('servers.updatePrivateNIC'),
		deletePrivateNIC: operation('servers.deletePrivateNIC'),
	},
	snapshots: {
		listSnapshots: operation('snapshots.listSnapshots'),
		createSnapshot: operation('snapshots.createSnapshot'),
		getSnapshot: operation('snapshots.getSnapshot'),
		setSnapshot: operation('snapshots.setSnapshot'),
		updateSnapshot: operation('snapshots.updateSnapshot'),
		deleteSnapshot: operation('snapshots.deleteSnapshot'),
		exportSnapshot: operation('snapshots.exportSnapshot'),
	},
	volumes: {
		listVolumes: operation('volumes.listVolumes'),
		createVolume: operation('volumes.createVolume'),
		setVolume: operation('volumes.setVolume'),
		getVolume: operation('volumes.getVolume'),
		updateVolume: operation('volumes.updateVolume'),
		deleteVolume: operation('volumes.deleteVolume'),
	},
};
