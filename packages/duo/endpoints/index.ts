import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DuoContext } from '../index';
import { routes } from './routes';
import {
	duoEndpointInputSchemas as inputs,
	duoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DuoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Duo ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Duo ' +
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
		getEdition: operation('billing.getEdition'),
		getTelephonyCredits: operation('billing.getTelephonyCredits'),
		getUserLimit: operation('billing.getUserLimit'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		listGroups: operation('users.listGroups'),
		listPhones: operation('users.listPhones'),
		create: operation('users.create'),
		restoreMany: operation('users.restoreMany'),
		trashMany: operation('users.trashMany'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		enroll: operation('users.enroll'),
		joinGroup: operation('users.joinGroup'),
		removeGroups: operation('users.removeGroups'),
		assignPhone: operation('users.assignPhone'),
		removePhones: operation('users.removePhones'),
		listTokens: operation('users.listTokens'),
		assignToken: operation('users.assignToken'),
		removeTokens: operation('users.removeTokens'),
		listWebAuthnCredentials: operation('users.listWebAuthnCredentials'),
		listDesktopAuthenticators: operation('users.listDesktopAuthenticators'),
		listDirectorySyncs: operation('users.listDirectorySyncs'),
		syncUser: operation('users.syncUser'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		listUsers: operation('groups.listUsers'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
	},
	phones: {
		list: operation('phones.list'),
		get: operation('phones.get'),
		create: operation('phones.create'),
		update: operation('phones.update'),
		setQuarantineStatus: operation('phones.setQuarantineStatus'),
		remove: operation('phones.remove'),
		sendSmsActivation: operation('phones.sendSmsActivation'),
		sendSmsInstallation: operation('phones.sendSmsInstallation'),
	},
	endpoints: {
		list: operation('endpoints.list'),
		get: operation('endpoints.get'),
	},
	registeredDevices: {
		list: operation('registeredDevices.list'),
		listBlocked: operation('registeredDevices.listBlocked'),
		getBlocked: operation('registeredDevices.getBlocked'),
		remove: operation('registeredDevices.remove'),
		get: operation('registeredDevices.get'),
		block: operation('registeredDevices.block'),
		updateBlock: operation('registeredDevices.updateBlock'),
		unblockMany: operation('registeredDevices.unblockMany'),
		unblock: operation('registeredDevices.unblock'),
	},
	admins: {
		list: operation('admins.list'),
		get: operation('admins.get'),
		getAllowedAuthMethods: operation('admins.getAllowedAuthMethods'),
		create: operation('admins.create'),
		update: operation('admins.update'),
		remove: operation('admins.remove'),
		reset: operation('admins.reset'),
		clearInactivity: operation('admins.clearInactivity'),
		sendActivationEmail: operation('admins.sendActivationEmail'),
		invite: operation('admins.invite'),
		listActivations: operation('admins.listActivations'),
		revokeInvitation: operation('admins.revokeInvitation'),
		syncAdmin: operation('admins.syncAdmin'),
		getPasswordPolicy: operation('admins.getPasswordPolicy'),
		getPasswordPolicyForAdmin: operation('admins.getPasswordPolicyForAdmin'),
		setPasswordPolicy: operation('admins.setPasswordPolicy'),
		setAllowedAuthMethods: operation('admins.setAllowedAuthMethods'),
	},
	administrativeUnits: {
		list: operation('administrativeUnits.list'),
		get: operation('administrativeUnits.get'),
		create: operation('administrativeUnits.create'),
		update: operation('administrativeUnits.update'),
		updateAdmin: operation('administrativeUnits.updateAdmin'),
		removeAdmin: operation('administrativeUnits.removeAdmin'),
		updateGroup: operation('administrativeUnits.updateGroup'),
		removeGroup: operation('administrativeUnits.removeGroup'),
		updateIntegration: operation('administrativeUnits.updateIntegration'),
		removeIntegration: operation('administrativeUnits.removeIntegration'),
		remove: operation('administrativeUnits.remove'),
	},
	info: {
		getSummary: operation('info.getSummary'),
		getDashboardSummary: operation('info.getDashboardSummary'),
		getTelephonyCreditsUsed: operation('info.getTelephonyCreditsUsed'),
		getAuthenticationAttempts: operation('info.getAuthenticationAttempts'),
		getUserAuthenticationAttempts: operation(
			'info.getUserAuthenticationAttempts',
		),
	},
	identityVerification: {
		getStatus: operation('identityVerification.getStatus'),
		cancel: operation('identityVerification.cancel'),
	},
	tokens: {
		list: operation('tokens.list'),
		create: operation('tokens.create'),
		get: operation('tokens.get'),
		remove: operation('tokens.remove'),
	},
	webauthncredentials: {
		list: operation('webauthncredentials.list'),
		get: operation('webauthncredentials.get'),
		remove: operation('webauthncredentials.remove'),
	},
	desktopAuthenticators: {
		list: operation('desktopAuthenticators.list'),
		get: operation('desktopAuthenticators.get'),
		remove: operation('desktopAuthenticators.remove'),
		listSharedDeviceAuth: operation(
			'desktopAuthenticators.listSharedDeviceAuth',
		),
		getSharedDeviceAuth: operation('desktopAuthenticators.getSharedDeviceAuth'),
		createSharedDeviceAuth: operation(
			'desktopAuthenticators.createSharedDeviceAuth',
		),
		updateSharedDeviceAuth: operation(
			'desktopAuthenticators.updateSharedDeviceAuth',
		),
		removeSharedDeviceAuth: operation(
			'desktopAuthenticators.removeSharedDeviceAuth',
		),
	},
	integrations: {
		list: operation('integrations.list'),
		create: operation('integrations.create'),
		get: operation('integrations.get'),
		update: operation('integrations.update'),
		remove: operation('integrations.remove'),
	},
	policies: {
		getSummary: operation('policies.getSummary'),
		list: operation('policies.list'),
		get: operation('policies.get'),
		getGlobal: operation('policies.getGlobal'),
		calculate: operation('policies.calculate'),
		copy: operation('policies.copy'),
		create: operation('policies.create'),
		updateMany: operation('policies.updateMany'),
		update: operation('policies.update'),
		remove: operation('policies.remove'),
	},
	agentClasses: {
		list: operation('agentClasses.list'),
		get: operation('agentClasses.get'),
		listAgentInstances: operation('agentClasses.listAgentInstances'),
		listAgentClientInstances: operation(
			'agentClasses.listAgentClientInstances',
		),
	},
	agentInstances: { list: operation('agentInstances.list') },
	agentClientInstances: {
		list: operation('agentClientInstances.list'),
		get: operation('agentClientInstances.get'),
	},
	nonHumanIdentities: {
		list: operation('nonHumanIdentities.list'),
		get: operation('nonHumanIdentities.get'),
	},
	passport: {
		getConfig: operation('passport.getConfig'),
		updateConfig: operation('passport.updateConfig'),
	},
	adminRoles: {
		list: operation('adminRoles.list'),
		get: operation('adminRoles.get'),
	},
	logs: {
		getAuthentication: operation('logs.getAuthentication'),
		getAuthorization: operation('logs.getAuthorization'),
		getActivity: operation('logs.getActivity'),
		getAdministrator: operation('logs.getAdministrator'),
		getTelephony: operation('logs.getTelephony'),
		getOfflineEnrollment: operation('logs.getOfflineEnrollment'),
	},
	trustMonitor: { listEvents: operation('trustMonitor.listEvents') },
	settings: {
		get: operation('settings.get'),
		update: operation('settings.update'),
	},
	branding: {
		get: operation('branding.get'),
		update: operation('branding.update'),
		getDraft: operation('branding.getDraft'),
		saveDraft: operation('branding.saveDraft'),
		updateUsers: operation('branding.updateUsers'),
		removeUsers: operation('branding.removeUsers'),
		publish: operation('branding.publish'),
		getCustomMessaging: operation('branding.getCustomMessaging'),
		setCustomMessaging: operation('branding.setCustomMessaging'),
	},
};
