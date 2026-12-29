import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AuthentikContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	authentikEndpointInputSchemas as inputs,
	authentikEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AuthentikContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid authentik ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `authentik ${id} answered in a shape this operation does not know, at ${place}.`
					: `authentik accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	server: {
		getVersion: operation('server.getVersion'),
		getLicense: operation('server.getLicense'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		disable: operation('users.disable'),
		enable: operation('users.enable'),
		delete: operation('users.delete'),
		setPassword: operation('users.setPassword'),
		sendRecoveryEmail: operation('users.sendRecoveryEmail'),
		listPaths: operation('users.listPaths'),
		createServiceAccount: operation('users.createServiceAccount'),
		listDevices: operation('users.listDevices'),
		deleteDevice: operation('users.deleteDevice'),
	},
	sessions: {
		list: operation('sessions.list'),
		end: operation('sessions.end'),
		endAll: operation('sessions.endAll'),
	},
	consents: {
		list: operation('consents.list'),
		revoke: operation('consents.revoke'),
	},
	grants: {
		list: operation('grants.list'),
		revoke: operation('grants.revoke'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		addMember: operation('groups.addMember'),
		removeMember: operation('groups.removeMember'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		get: operation('roles.get'),
		rename: operation('roles.rename'),
		delete: operation('roles.delete'),
		addMember: operation('roles.addMember'),
		removeMember: operation('roles.removeMember'),
		listPermissions: operation('roles.listPermissions'),
		addPermission: operation('roles.addPermission'),
		removePermission: operation('roles.removePermission'),
	},
	permissions: { list: operation('permissions.list') },
	applications: {
		list: operation('applications.list'),
		create: operation('applications.create'),
		get: operation('applications.get'),
		update: operation('applications.update'),
		delete: operation('applications.delete'),
		checkAccess: operation('applications.checkAccess'),
		listForUser: operation('applications.listForUser'),
		listAccess: operation('applications.listAccess'),
		addAccess: operation('applications.addAccess'),
		updateAccess: operation('applications.updateAccess'),
		removeAccess: operation('applications.removeAccess'),
	},
	providers: {
		list: operation('providers.list'),
		get: operation('providers.get'),
		delete: operation('providers.delete'),
		createOAuth2: operation('providers.createOAuth2'),
		updateOAuth2: operation('providers.updateOAuth2'),
		createSaml: operation('providers.createSaml'),
		updateSaml: operation('providers.updateSaml'),
		createProxy: operation('providers.createProxy'),
		updateProxy: operation('providers.updateProxy'),
		getSetupUrls: operation('providers.getSetupUrls'),
		previewClaims: operation('providers.previewClaims'),
		getSamlMetadata: operation('providers.getSamlMetadata'),
		getSyncStatus: operation('providers.getSyncStatus'),
		syncObject: operation('providers.syncObject'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		getVolume: operation('events.getVolume'),
		getTopApplications: operation('events.getTopApplications'),
	},
	notifications: {
		list: operation('notifications.list'),
		markAllRead: operation('notifications.markAllRead'),
	},
	notificationRules: {
		list: operation('notificationRules.list'),
		create: operation('notificationRules.create'),
		get: operation('notificationRules.get'),
		update: operation('notificationRules.update'),
		delete: operation('notificationRules.delete'),
	},
	notificationTransports: {
		list: operation('notificationTransports.list'),
		test: operation('notificationTransports.test'),
	},
	invitations: {
		list: operation('invitations.list'),
		getLink: operation('invitations.getLink'),
		create: operation('invitations.create'),
		sendEmail: operation('invitations.sendEmail'),
		delete: operation('invitations.delete'),
	},
	flows: {
		list: operation('flows.list'),
		get: operation('flows.get'),
		listStages: operation('flows.listStages'),
	},
	stages: { list: operation('stages.list') },
	policies: {
		list: operation('policies.list'),
		get: operation('policies.get'),
		test: operation('policies.test'),
	},
	reputation: {
		list: operation('reputation.list'),
		reset: operation('reputation.reset'),
	},
	mappings: {
		list: operation('mappings.list'),
		get: operation('mappings.get'),
		test: operation('mappings.test'),
	},
	sources: {
		list: operation('sources.list'),
		get: operation('sources.get'),
		getSyncStatus: operation('sources.getSyncStatus'),
	},
	certificates: {
		list: operation('certificates.list'),
		get: operation('certificates.get'),
		delete: operation('certificates.delete'),
		generate: operation('certificates.generate'),
	},
	brands: { list: operation('brands.list') },
	outposts: {
		list: operation('outposts.list'),
		getHealth: operation('outposts.getHealth'),
		addProvider: operation('outposts.addProvider'),
		removeProvider: operation('outposts.removeProvider'),
	},
	blueprints: {
		list: operation('blueprints.list'),
		apply: operation('blueprints.apply'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		getSummary: operation('tasks.getSummary'),
		retry: operation('tasks.retry'),
	},
	schedules: {
		list: operation('schedules.list'),
		run: operation('schedules.run'),
	},
	tokens: {
		list: operation('tokens.list'),
		create: operation('tokens.create'),
		delete: operation('tokens.delete'),
	},
};
