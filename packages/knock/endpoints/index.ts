import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KnockContext } from '../index';
import { routes } from './routes';
import {
	knockEndpointInputSchemas as inputs,
	knockEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KnockContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (
				issue?.code === 'custom' &&
				/^Use [A-Za-z0-9.]+ for /.test(issue.message)
			)
				throw new Error(issue.message);
			const path =
				issue?.path.map(String).join('.') ||
				(issue?.code === 'invalid_union'
					? issue.errors[0]?.[0]?.path.map(String).join('.')
					: undefined) ||
				'request';
			throw new Error('Invalid Knock ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Knock ' +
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
	users: {
		list: operation('users.list'),
		markGuideInteractedBatch: operation('users.markGuideInteractedBatch'),
		listSubscriptions: operation('users.listSubscriptions'),
		markGuideUnarchived: operation('users.markGuideUnarchived'),
		markGuideArchivedBatch: operation('users.markGuideArchivedBatch'),
		listMessages: operation('users.listMessages'),
		listGuides: operation('users.listGuides'),
		listSchedules: operation('users.listSchedules'),
		getInAppFeedSettings: operation('users.getInAppFeedSettings'),
		resetGuideEngagement: operation('users.resetGuideEngagement'),
		listInAppFeedItems: operation('users.listInAppFeedItems'),
		merge: operation('users.merge'),
		bulkDelete: operation('users.bulkDelete'),
		bulkIdentify: operation('users.bulkIdentify'),
		markGuideArchived: operation('users.markGuideArchived'),
		delete: operation('users.delete'),
		get: operation('users.get'),
		identify: operation('users.identify'),
		markGuideSeenBatch: operation('users.markGuideSeenBatch'),
		getPreferenceCenterConfig: operation('users.getPreferenceCenterConfig'),
		markGuideSeen: operation('users.markGuideSeen'),
		bulkSetPreferences: operation('users.bulkSetPreferences'),
		markGuideInteracted: operation('users.markGuideInteracted'),
		listPreferenceSets: operation('users.listPreferenceSets'),
		deletePreferenceSet: operation('users.deletePreferenceSet'),
		getPreferenceSet: operation('users.getPreferenceSet'),
		updatePreferenceSet: operation('users.updatePreferenceSet'),
	},
	objects: {
		delete: operation('objects.delete'),
		get: operation('objects.get'),
		set: operation('objects.set'),
		bulkDelete: operation('objects.bulkDelete'),
		listPreferenceSets: operation('objects.listPreferenceSets'),
		listMessages: operation('objects.listMessages'),
		bulkDeleteSubscriptions: operation('objects.bulkDeleteSubscriptions'),
		list: operation('objects.list'),
		deleteSubscriptions: operation('objects.deleteSubscriptions'),
		listSubscriptions: operation('objects.listSubscriptions'),
		addSubscriptions: operation('objects.addSubscriptions'),
		deletePreferenceSet: operation('objects.deletePreferenceSet'),
		getPreferenceSet: operation('objects.getPreferenceSet'),
		updatePreferenceSet: operation('objects.updatePreferenceSet'),
		bulkSet: operation('objects.bulkSet'),
		listSchedules: operation('objects.listSchedules'),
		bulkAddSubscriptions: operation('objects.bulkAddSubscriptions'),
	},
	workflows: {
		cancel: operation('workflows.cancel'),
		trigger: operation('workflows.trigger'),
	},
	messages: {
		list: operation('messages.list'),
		markInteracted: operation('messages.markInteracted'),
		listEvents: operation('messages.listEvents'),
		getContents: operation('messages.getContents'),
		listActivities: operation('messages.listActivities'),
		markArchivedBatch: operation('messages.markArchivedBatch'),
		markUnarchivedBatch: operation('messages.markUnarchivedBatch'),
		markSeen: operation('messages.markSeen'),
		archive: operation('messages.archive'),
		markInteractedBatch: operation('messages.markInteractedBatch'),
		markUnseen: operation('messages.markUnseen'),
		markUnread: operation('messages.markUnread'),
		markRead: operation('messages.markRead'),
		markUnseenBatch: operation('messages.markUnseenBatch'),
		markUnreadBatch: operation('messages.markUnreadBatch'),
		markSeenBatch: operation('messages.markSeenBatch'),
		markReadBatch: operation('messages.markReadBatch'),
		batchGetContents: operation('messages.batchGetContents'),
		get: operation('messages.get'),
		unarchive: operation('messages.unarchive'),
	},
	tenants: {
		list: operation('tenants.list'),
		bulkSet: operation('tenants.bulkSet'),
		bulkDelete: operation('tenants.bulkDelete'),
		delete: operation('tenants.delete'),
		get: operation('tenants.get'),
		set: operation('tenants.set'),
	},
	workflowRecipientRuns: {
		get: operation('workflowRecipientRuns.get'),
		list: operation('workflowRecipientRuns.list'),
	},
	audiences: {
		removeMembers: operation('audiences.removeMembers'),
		listMembers: operation('audiences.listMembers'),
		addMembers: operation('audiences.addMembers'),
	},
	schedules: {
		delete: operation('schedules.delete'),
		list: operation('schedules.list'),
		create: operation('schedules.create'),
		update: operation('schedules.update'),
		bulkCreate: operation('schedules.bulkCreate'),
	},
	channels: {
		bulkUpdateMessagesForChannel: operation(
			'channels.bulkUpdateMessagesForChannel',
		),
	},
	bulkOperations: {
		getBulkOperation: operation('bulkOperations.getBulkOperation'),
	},
};
