import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NovuContext } from '../index';
import { routes } from './routes';
import {
	novuEndpointInputSchemas as inputs,
	novuEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'accessRule',
	'body',
	'channels',
	'chat',
	'condition',
	'configurations',
	'content',
	'context',
	'controlValues',
	'credentials',
	'custom',
	'data',
	'email',
	'env',
	'headers',
	'integrationOverrides',
	'masterJson',
	'overrides',
	'payload',
	'payloadSchema',
	'providerOverrides',
	'providers',
	'push',
	'query',
	'responseBodySchema',
	'rules',
	'skip',
	'sms',
	'steps',
	'tlsOptions',
]);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex(
		(part, i) => (i > 0 || part !== 'body') && ownKeys.has(part),
	);
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
// Only the plugin's own rules have a text of their own. It says what to give instead.
function reason(issue?: { code: string; message: string }) {
	return issue?.code === 'custom' && issue.message !== 'Invalid input'
		? '. ' + issue.message
		: '';
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<NovuContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Novu ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request') +
					reason(input.error.issues[0]),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Novu ' + id + ' response.'
					: 'Novu accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	events: {
		trigger: operation('events.trigger'),
		triggerMany: operation('events.triggerMany'),
		broadcast: operation('events.broadcast'),
		cancel: operation('events.cancel'),
	},
	activity: {
		list: operation('activity.list'),
		get: operation('activity.get'),
	},
	requestLogs: {
		list: operation('requestLogs.list'),
		get: operation('requestLogs.get'),
	},
	subscribers: {
		list: operation('subscribers.list'),
		get: operation('subscribers.get'),
		create: operation('subscribers.create'),
		createMany: operation('subscribers.createMany'),
		update: operation('subscribers.update'),
		remove: operation('subscribers.remove'),
		replaceCredentials: operation('subscribers.replaceCredentials'),
		addCredentials: operation('subscribers.addCredentials'),
		removeCredentials: operation('subscribers.removeCredentials'),
		setOnline: operation('subscribers.setOnline'),
		createToken: operation('subscribers.createToken'),
		listTopics: operation('subscribers.listTopics'),
	},
	preferences: {
		get: operation('preferences.get'),
		update: operation('preferences.update'),
		updateMany: operation('preferences.updateMany'),
	},
	inbox: {
		list: operation('inbox.list'),
		count: operation('inbox.count'),
		markRead: operation('inbox.markRead'),
		markUnread: operation('inbox.markUnread'),
		archive: operation('inbox.archive'),
		unarchive: operation('inbox.unarchive'),
		snooze: operation('inbox.snooze'),
		unsnooze: operation('inbox.unsnooze'),
		completeAction: operation('inbox.completeAction'),
		revertAction: operation('inbox.revertAction'),
		markSeen: operation('inbox.markSeen'),
		markAllRead: operation('inbox.markAllRead'),
		archiveAll: operation('inbox.archiveAll'),
		archiveRead: operation('inbox.archiveRead'),
		remove: operation('inbox.remove'),
		removeAll: operation('inbox.removeAll'),
	},
	messages: {
		list: operation('messages.list'),
		remove: operation('messages.remove'),
		removeByTransaction: operation('messages.removeByTransaction'),
	},
	topics: {
		list: operation('topics.list'),
		get: operation('topics.get'),
		create: operation('topics.create'),
		update: operation('topics.update'),
		remove: operation('topics.remove'),
		listSubscriptions: operation('topics.listSubscriptions'),
		getSubscription: operation('topics.getSubscription'),
		hasSubscriber: operation('topics.hasSubscriber'),
		subscribe: operation('topics.subscribe'),
		updateSubscription: operation('topics.updateSubscription'),
		unsubscribe: operation('topics.unsubscribe'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		getStep: operation('workflows.getStep'),
		previewStep: operation('workflows.previewStep'),
		create: operation('workflows.create'),
		update: operation('workflows.update'),
		updateDetails: operation('workflows.updateDetails'),
		replace: operation('workflows.replace'),
		sync: operation('workflows.sync'),
		remove: operation('workflows.remove'),
	},
	layouts: {
		list: operation('layouts.list'),
		get: operation('layouts.get'),
		getUsage: operation('layouts.getUsage'),
		preview: operation('layouts.preview'),
		create: operation('layouts.create'),
		duplicate: operation('layouts.duplicate'),
		replace: operation('layouts.replace'),
		remove: operation('layouts.remove'),
	},
	translations: {
		getGroup: operation('translations.getGroup'),
		get: operation('translations.get'),
		export: operation('translations.export'),
		save: operation('translations.save'),
		import: operation('translations.import'),
		remove: operation('translations.remove'),
		removeGroup: operation('translations.removeGroup'),
	},
	integrations: {
		list: operation('integrations.list'),
		listActive: operation('integrations.listActive'),
		create: operation('integrations.create'),
		update: operation('integrations.update'),
		setPrimary: operation('integrations.setPrimary'),
		autoConfigure: operation('integrations.autoConfigure'),
		remove: operation('integrations.remove'),
	},
	environments: {
		list: operation('environments.list'),
		listTags: operation('environments.listTags'),
		create: operation('environments.create'),
		update: operation('environments.update'),
		remove: operation('environments.remove'),
		compare: operation('environments.compare'),
		publish: operation('environments.publish'),
	},
	variables: {
		list: operation('variables.list'),
		get: operation('variables.get'),
		getUsage: operation('variables.getUsage'),
		create: operation('variables.create'),
		update: operation('variables.update'),
		remove: operation('variables.remove'),
	},
	contexts: {
		list: operation('contexts.list'),
		get: operation('contexts.get'),
		create: operation('contexts.create'),
		update: operation('contexts.update'),
		remove: operation('contexts.remove'),
	},
	connections: {
		list: operation('connections.list'),
		get: operation('connections.get'),
		create: operation('connections.create'),
		update: operation('connections.update'),
		remove: operation('connections.remove'),
	},
	channelEndpoints: {
		list: operation('channelEndpoints.list'),
		get: operation('channelEndpoints.get'),
		create: operation('channelEndpoints.create'),
		update: operation('channelEndpoints.update'),
		remove: operation('channelEndpoints.remove'),
	},
	domains: {
		list: operation('domains.list'),
		get: operation('domains.get'),
		checkAutoConfigure: operation('domains.checkAutoConfigure'),
		diagnose: operation('domains.diagnose'),
		verify: operation('domains.verify'),
		create: operation('domains.create'),
		update: operation('domains.update'),
		remove: operation('domains.remove'),
	},
	domainRoutes: {
		list: operation('domainRoutes.list'),
		get: operation('domainRoutes.get'),
		create: operation('domainRoutes.create'),
		update: operation('domainRoutes.update'),
		remove: operation('domainRoutes.remove'),
		test: operation('domainRoutes.test'),
	},
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		create: operation('agents.create'),
		update: operation('agents.update'),
		remove: operation('agents.remove'),
		listIntegrations: operation('agents.listIntegrations'),
		addIntegration: operation('agents.addIntegration'),
		updateIntegration: operation('agents.updateIntegration'),
		removeIntegration: operation('agents.removeIntegration'),
		callPlatform: operation('agents.callPlatform'),
	},
};
