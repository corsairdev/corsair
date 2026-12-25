import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SeamContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	seamEndpointInputSchemas as inputs,
	seamEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SeamContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Seam ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so an object that reports no error means that it is done. false, 0 or a word does not.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Seam ${id} answered in a shape this operation does not know, at ${where}.`
					: `Seam accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	accessCodes: {
		create: operation('accessCodes.create'),
		createMultiple: operation('accessCodes.createMultiple'),
		delete: operation('accessCodes.delete'),
		suggest: operation('accessCodes.suggest'),
		get: operation('accessCodes.get'),
		list: operation('accessCodes.list'),
		pullBackup: operation('accessCodes.pullBackup'),
		update: operation('accessCodes.update'),
		updateMultiple: operation('accessCodes.updateMultiple'),
	},
	sandbox: {
		createCodeOutsideSeam: operation('sandbox.createCodeOutsideSeam'),
		disconnectAccount: operation('sandbox.disconnectAccount'),
		connectDevice: operation('sandbox.connectDevice'),
		disconnectDevice: operation('sandbox.disconnectDevice'),
		removeDevice: operation('sandbox.removeDevice'),
		enterCode: operation('sandbox.enterCode'),
		lockByKeypad: operation('sandbox.lockByKeypad'),
		triggerNoise: operation('sandbox.triggerNoise'),
		createPhone: operation('sandbox.createPhone'),
		adjustThermostat: operation('sandbox.adjustThermostat'),
		reachTemperature: operation('sandbox.reachTemperature'),
	},
	unmanagedAccessCodes: {
		takeOver: operation('unmanagedAccessCodes.takeOver'),
		delete: operation('unmanagedAccessCodes.delete'),
		get: operation('unmanagedAccessCodes.get'),
		list: operation('unmanagedAccessCodes.list'),
		update: operation('unmanagedAccessCodes.update'),
	},
	accessGrants: {
		create: operation('accessGrants.create'),
		delete: operation('accessGrants.delete'),
		get: operation('accessGrants.get'),
		getRelated: operation('accessGrants.getRelated'),
		list: operation('accessGrants.list'),
		addMethods: operation('accessGrants.addMethods'),
		update: operation('accessGrants.update'),
	},
	unmanagedAccessGrants: {
		get: operation('unmanagedAccessGrants.get'),
		list: operation('unmanagedAccessGrants.list'),
		update: operation('unmanagedAccessGrants.update'),
	},
	accessMethods: {
		assignCard: operation('accessMethods.assignCard'),
		delete: operation('accessMethods.delete'),
		encodeCard: operation('accessMethods.encodeCard'),
		get: operation('accessMethods.get'),
		getQrCode: operation('accessMethods.getQrCode'),
		getRelated: operation('accessMethods.getRelated'),
		list: operation('accessMethods.list'),
		unlock: operation('accessMethods.unlock'),
	},
	unmanagedAccessMethods: {
		get: operation('unmanagedAccessMethods.get'),
		list: operation('unmanagedAccessMethods.list'),
	},
	accessGroups: {
		delete: operation('accessGroups.delete'),
		get: operation('accessGroups.get'),
		list: operation('accessGroups.list'),
		listEntrances: operation('accessGroups.listEntrances'),
		listUsers: operation('accessGroups.listUsers'),
	},
	credentials: {
		assign: operation('credentials.assign'),
		create: operation('credentials.create'),
		delete: operation('credentials.delete'),
		get: operation('credentials.get'),
		list: operation('credentials.list'),
		listEntrances: operation('credentials.listEntrances'),
		unassign: operation('credentials.unassign'),
		update: operation('credentials.update'),
	},
	encoders: {
		encode: operation('encoders.encode'),
		get: operation('encoders.get'),
		list: operation('encoders.list'),
		scan: operation('encoders.scan'),
		scanToAssign: operation('encoders.scanToAssign'),
	},
	entrances: {
		get: operation('entrances.get'),
		grantAccess: operation('entrances.grantAccess'),
		list: operation('entrances.list'),
		listCredentials: operation('entrances.listCredentials'),
		unlock: operation('entrances.unlock'),
	},
	systems: {
		get: operation('systems.get'),
		list: operation('systems.list'),
		listCredentialManagers: operation('systems.listCredentialManagers'),
	},
	systemUsers: {
		addToGroup: operation('systemUsers.addToGroup'),
		create: operation('systemUsers.create'),
		delete: operation('systemUsers.delete'),
		get: operation('systemUsers.get'),
		list: operation('systemUsers.list'),
		listEntrances: operation('systemUsers.listEntrances'),
		removeFromGroup: operation('systemUsers.removeFromGroup'),
		revokeAll: operation('systemUsers.revokeAll'),
		suspend: operation('systemUsers.suspend'),
		unsuspend: operation('systemUsers.unsuspend'),
		update: operation('systemUsers.update'),
	},
	actionAttempts: {
		get: operation('actionAttempts.get'),
		list: operation('actionAttempts.list'),
	},
	cameras: {
		getClip: operation('cameras.getClip'),
		getImage: operation('cameras.getImage'),
	},
	clientSessions: {
		create: operation('clientSessions.create'),
		delete: operation('clientSessions.delete'),
		get: operation('clientSessions.get'),
		getOrCreate: operation('clientSessions.getOrCreate'),
		grantAccess: operation('clientSessions.grantAccess'),
		list: operation('clientSessions.list'),
		revoke: operation('clientSessions.revoke'),
	},
	connectWebviews: {
		create: operation('connectWebviews.create'),
		delete: operation('connectWebviews.delete'),
		get: operation('connectWebviews.get'),
		list: operation('connectWebviews.list'),
		reconnect: operation('connectWebviews.reconnect'),
	},
	connectedAccounts: {
		delete: operation('connectedAccounts.delete'),
		get: operation('connectedAccounts.get'),
		list: operation('connectedAccounts.list'),
		sync: operation('connectedAccounts.sync'),
		update: operation('connectedAccounts.update'),
	},
	devices: {
		get: operation('devices.get'),
		list: operation('devices.list'),
		listProviders: operation('devices.listProviders'),
		update: operation('devices.update'),
		setManaged: operation('devices.setManaged'),
	},
	unmanagedDevices: {
		get: operation('unmanagedDevices.get'),
		list: operation('unmanagedDevices.list'),
		update: operation('unmanagedDevices.update'),
	},
	events: { get: operation('events.get'), list: operation('events.list') },
	instantKeys: {
		delete: operation('instantKeys.delete'),
		get: operation('instantKeys.get'),
		list: operation('instantKeys.list'),
	},
	locks: {
		setAutoLock: operation('locks.setAutoLock'),
		list: operation('locks.list'),
		lock: operation('locks.lock'),
		unlock: operation('locks.unlock'),
	},
	noiseSensors: { list: operation('noiseSensors.list') },
	noiseThresholds: {
		create: operation('noiseThresholds.create'),
		delete: operation('noiseThresholds.delete'),
		get: operation('noiseThresholds.get'),
		list: operation('noiseThresholds.list'),
		update: operation('noiseThresholds.update'),
	},
	phones: {
		deactivate: operation('phones.deactivate'),
		get: operation('phones.get'),
		list: operation('phones.list'),
	},
	pools: {
		heat: operation('pools.heat'),
		list: operation('pools.list'),
		turnOff: operation('pools.turnOff'),
	},
	poolSchedules: {
		create: operation('poolSchedules.create'),
		delete: operation('poolSchedules.delete'),
		get: operation('poolSchedules.get'),
		list: operation('poolSchedules.list'),
		update: operation('poolSchedules.update'),
	},
	spaces: {
		addEntrances: operation('spaces.addEntrances'),
		addAccount: operation('spaces.addAccount'),
		addDevices: operation('spaces.addDevices'),
		create: operation('spaces.create'),
		delete: operation('spaces.delete'),
		get: operation('spaces.get'),
		getRelated: operation('spaces.getRelated'),
		list: operation('spaces.list'),
		removeEntrances: operation('spaces.removeEntrances'),
		removeAccount: operation('spaces.removeAccount'),
		removeDevices: operation('spaces.removeDevices'),
		update: operation('spaces.update'),
	},
	thermostats: {
		activatePreset: operation('thermostats.activatePreset'),
		activateWeeklyProgram: operation('thermostats.activateWeeklyProgram'),
		cool: operation('thermostats.cool'),
		createPreset: operation('thermostats.createPreset'),
		deletePreset: operation('thermostats.deletePreset'),
		heat: operation('thermostats.heat'),
		heatCool: operation('thermostats.heatCool'),
		list: operation('thermostats.list'),
		turnOff: operation('thermostats.turnOff'),
		setFallbackPreset: operation('thermostats.setFallbackPreset'),
		setFanMode: operation('thermostats.setFanMode'),
		setMode: operation('thermostats.setMode'),
		setAlertRange: operation('thermostats.setAlertRange'),
		updatePreset: operation('thermostats.updatePreset'),
		setWeeklyProgram: operation('thermostats.setWeeklyProgram'),
	},
	dailyPrograms: {
		create: operation('dailyPrograms.create'),
		delete: operation('dailyPrograms.delete'),
		update: operation('dailyPrograms.update'),
	},
	thermostatSchedules: {
		create: operation('thermostatSchedules.create'),
		delete: operation('thermostatSchedules.delete'),
		get: operation('thermostatSchedules.get'),
		list: operation('thermostatSchedules.list'),
		update: operation('thermostatSchedules.update'),
	},
	userIdentities: {
		addSystemUser: operation('userIdentities.addSystemUser'),
		create: operation('userIdentities.create'),
		delete: operation('userIdentities.delete'),
		generateInstantKey: operation('userIdentities.generateInstantKey'),
		get: operation('userIdentities.get'),
		grantDevice: operation('userIdentities.grantDevice'),
		list: operation('userIdentities.list'),
		listDevices: operation('userIdentities.listDevices'),
		listEntrances: operation('userIdentities.listEntrances'),
		listSystems: operation('userIdentities.listSystems'),
		listSystemUsers: operation('userIdentities.listSystemUsers'),
		merge: operation('userIdentities.merge'),
		removeSystemUser: operation('userIdentities.removeSystemUser'),
		revokeDevice: operation('userIdentities.revokeDevice'),
		update: operation('userIdentities.update'),
	},
	unmanagedUserIdentities: {
		get: operation('unmanagedUserIdentities.get'),
		list: operation('unmanagedUserIdentities.list'),
		update: operation('unmanagedUserIdentities.update'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		get: operation('webhooks.get'),
		list: operation('webhooks.list'),
		update: operation('webhooks.update'),
	},
	workspace: {
		get: operation('workspace.get'),
		list: operation('workspace.list'),
		resetSandbox: operation('workspace.resetSandbox'),
		update: operation('workspace.update'),
	},
};
