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
		edition: operation('billing.edition'),
		telephonyCredits: operation('billing.telephonyCredits'),
		userLimit: operation('billing.userLimit'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		groups: operation('users.groups'),
		phones: operation('users.phones'),
		create: operation('users.create'),
		createBulkRestore: operation('users.createBulkRestore'),
		createBulkSendToTrash: operation('users.createBulkSendToTrash'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		enroll: operation('users.enroll'),
		createGroups: operation('users.createGroups'),
		removeGroups: operation('users.removeGroups'),
		createPhones: operation('users.createPhones'),
		removePhones: operation('users.removePhones'),
		listTokens: operation('users.listTokens'),
		createTokens: operation('users.createTokens'),
		removeTokens: operation('users.removeTokens'),
		listWebauthncredentials: operation('users.listWebauthncredentials'),
		listDesktopauthenticators: operation('users.listDesktopauthenticators'),
		listDirectorysync: operation('users.listDirectorysync'),
		createSyncuser: operation('users.createSyncuser'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		users: operation('groups.users'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
	},
	phones: {
		list: operation('phones.list'),
		get: operation('phones.get'),
		create: operation('phones.create'),
		update: operation('phones.update'),
		createQuarantineStatus: operation('phones.createQuarantineStatus'),
		remove: operation('phones.remove'),
		createSendSmsActivation: operation('phones.createSendSmsActivation'),
		createSendSmsInstallation: operation('phones.createSendSmsInstallation'),
	},
	endpoints: {
		list: operation('endpoints.list'),
		get: operation('endpoints.get'),
	},
	registeredDevices: {
		list: operation('registeredDevices.list'),
		blocked: operation('registeredDevices.blocked'),
		getBlocked: operation('registeredDevices.getBlocked'),
		remove: operation('registeredDevices.remove'),
		get: operation('registeredDevices.get'),
		createBlocked: operation('registeredDevices.createBlocked'),
		updateBlocked: operation('registeredDevices.updateBlocked'),
		removeBlocked: operation('registeredDevices.removeBlocked'),
		removeBlocked6: operation('registeredDevices.removeBlocked6'),
	},
	admins: {
		list: operation('admins.list'),
		get: operation('admins.get'),
		allowedAuthMethods: operation('admins.allowedAuthMethods'),
		create: operation('admins.create'),
		update: operation('admins.update'),
		remove: operation('admins.remove'),
		createReset: operation('admins.createReset'),
		createClearInactivity: operation('admins.createClearInactivity'),
		createEmail: operation('admins.createEmail'),
		createActivations: operation('admins.createActivations'),
		listActivations: operation('admins.listActivations'),
		removeActivations: operation('admins.removeActivations'),
		createSyncadmin: operation('admins.createSyncadmin'),
		listPasswordMgmt: operation('admins.listPasswordMgmt'),
		listPasswordMgmt6: operation('admins.listPasswordMgmt6'),
		createPasswordMgmt: operation('admins.createPasswordMgmt'),
		createAllowedAuthMethods: operation('admins.createAllowedAuthMethods'),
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
		summary: operation('info.summary'),
		dashboardSummary: operation('info.dashboardSummary'),
		telephonyCreditsUsed: operation('info.telephonyCreditsUsed'),
		authenticationAttempts: operation('info.authenticationAttempts'),
		userAuthenticationAttempts: operation('info.userAuthenticationAttempts'),
	},
	identityVerification: {
		listStatus: operation('identityVerification.listStatus'),
		createCancel: operation('identityVerification.createCancel'),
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
		listSummary: operation('policies.listSummary'),
		list: operation('policies.list'),
		get: operation('policies.get'),
		listGlobal: operation('policies.listGlobal'),
		listCalculate: operation('policies.listCalculate'),
		createCopy: operation('policies.createCopy'),
		create: operation('policies.create'),
		updateUpdate: operation('policies.updateUpdate'),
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
		listConfig: operation('passport.listConfig'),
		createConfig: operation('passport.createConfig'),
	},
	adminRoles: {
		list: operation('adminRoles.list'),
		get: operation('adminRoles.get'),
	},
	logs: {
		authentication: operation('logs.authentication'),
		authorization: operation('logs.authorization'),
		activity: operation('logs.activity'),
		administrator: operation('logs.administrator'),
		telephony: operation('logs.telephony'),
		offlineEnrollment: operation('logs.offlineEnrollment'),
	},
	trustMonitor: { listEvents: operation('trustMonitor.listEvents') },
	settings: {
		list: operation('settings.list'),
		create: operation('settings.create'),
	},
	branding: {
		list: operation('branding.list'),
		create: operation('branding.create'),
		listDraft: operation('branding.listDraft'),
		createDraft: operation('branding.createDraft'),
		updateUsers: operation('branding.updateUsers'),
		removeUsers: operation('branding.removeUsers'),
		createPublish: operation('branding.createPublish'),
		listCustomMessaging: operation('branding.listCustomMessaging'),
		createCustomMessaging: operation('branding.createCustomMessaging'),
	},
};
