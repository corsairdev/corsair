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
		if (!input.success)
			throw new Error(
				'Invalid Scaleway ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		checkOrganizationQuotas: operation(
			'blockMigration.checkOrganizationQuotas',
		),
	},
	dashboard: {
		get: operation('dashboard.get'),
	},
	images: {
		list: operation('images.list'),
		create: operation('images.create'),
		set: operation('images.set'),
		get: operation('images.get'),
		update: operation('images.update'),
		delete: operation('images.delete'),
		createWithVisibility: operation('images.createWithVisibility'),
		changeVisibility: operation('images.changeVisibility'),
	},
	ips: {
		list: operation('ips.list'),
		create: operation('ips.create'),
		releaseToIpam: operation('ips.releaseToIpam'),
		get: operation('ips.get'),
		update: operation('ips.update'),
		delete: operation('ips.delete'),
	},
	placementGroups: {
		list: operation('placementGroups.list'),
		create: operation('placementGroups.create'),
		get: operation('placementGroups.get'),
		set: operation('placementGroups.set'),
		update: operation('placementGroups.update'),
		delete: operation('placementGroups.delete'),
		getServers: operation('placementGroups.getServers'),
		replaceServers: operation('placementGroups.replaceServers'),
		updateServers: operation('placementGroups.updateServers'),
	},
	products: {
		listServerTypes: operation('products.listServerTypes'),
		getServerTypeAvailability: operation('products.getServerTypeAvailability'),
		listVolumeTypes: operation('products.listVolumeTypes'),
	},
	securityGroups: {
		list: operation('securityGroups.list'),
		create: operation('securityGroups.create'),
		set: operation('securityGroups.set'),
		get: operation('securityGroups.get'),
		update: operation('securityGroups.update'),
		delete: operation('securityGroups.delete'),
		listRules: operation('securityGroups.listRules'),
		createRule: operation('securityGroups.createRule'),
		setRules: operation('securityGroups.setRules'),
		getRule: operation('securityGroups.getRule'),
		setRule: operation('securityGroups.setRule'),
		updateRule: operation('securityGroups.updateRule'),
		deleteRule: operation('securityGroups.deleteRule'),
		listDefaultRules: operation('securityGroups.listDefaultRules'),
	},
	servers: {
		list: operation('servers.list'),
		create: operation('servers.create'),
		get: operation('servers.get'),
		update: operation('servers.update'),
		delete: operation('servers.delete'),
		listActions: operation('servers.listActions'),
		runAction: operation('servers.runAction'),
		attachFileSystem: operation('servers.attachFileSystem'),
		attachVolume: operation('servers.attachVolume'),
		listCompatibleTypes: operation('servers.listCompatibleTypes'),
		detachFileSystem: operation('servers.detachFileSystem'),
		detachVolume: operation('servers.detachVolume'),
		listPrivateNics: operation('servers.listPrivateNics'),
		createPrivateNic: operation('servers.createPrivateNic'),
		getPrivateNic: operation('servers.getPrivateNic'),
		updatePrivateNic: operation('servers.updatePrivateNic'),
		deletePrivateNic: operation('servers.deletePrivateNic'),
	},
	snapshots: {
		list: operation('snapshots.list'),
		create: operation('snapshots.create'),
		get: operation('snapshots.get'),
		set: operation('snapshots.set'),
		update: operation('snapshots.update'),
		delete: operation('snapshots.delete'),
		export: operation('snapshots.export'),
	},
	volumes: {
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		set: operation('volumes.set'),
		get: operation('volumes.get'),
		update: operation('volumes.update'),
		delete: operation('volumes.delete'),
	},
	userData: {
		delete: operation('userData.delete'),
		set: operation('userData.set'),
		get: operation('userData.get'),
		list: operation('userData.list'),
	},
};
