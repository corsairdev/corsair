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
		if (!input.success) throw new Error('Invalid Knock ' + id + ' input');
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
		listUsers: operation('users.listUsers'),
		markUserGuideAsInteractedBatch: operation(
			'users.markUserGuideAsInteractedBatch',
		),
		listSubscriptionsForUser: operation('users.listSubscriptionsForUser'),
		markUserGuideAsUnarchived: operation('users.markUserGuideAsUnarchived'),
		markUserGuideAsArchivedBatch: operation(
			'users.markUserGuideAsArchivedBatch',
		),
		listMessagesForUser: operation('users.listMessagesForUser'),
		listUserGuides: operation('users.listUserGuides'),
		listUserSchedules: operation('users.listUserSchedules'),
		getUserInAppFeedSettings: operation('users.getUserInAppFeedSettings'),
		resetUserGuideEngagement: operation('users.resetUserGuideEngagement'),
		listUserInAppFeedItems: operation('users.listUserInAppFeedItems'),
		mergeUser: operation('users.mergeUser'),
		bulkDeleteUsers: operation('users.bulkDeleteUsers'),
		bulkIdentifyUsers: operation('users.bulkIdentifyUsers'),
		markUserGuideAsArchived: operation('users.markUserGuideAsArchived'),
		deleteUser: operation('users.deleteUser'),
		getUser: operation('users.getUser'),
		identifyUser: operation('users.identifyUser'),
		markUserGuideAsSeenBatch: operation('users.markUserGuideAsSeenBatch'),
		getPreferenceCenterConfig: operation('users.getPreferenceCenterConfig'),
		markUserGuideAsSeen: operation('users.markUserGuideAsSeen'),
		bulkSetUserPreferences: operation('users.bulkSetUserPreferences'),
		markUserGuideAsInteracted: operation('users.markUserGuideAsInteracted'),
		listUserPreferenceSets: operation('users.listUserPreferenceSets'),
		deleteUserPreferenceSet: operation('users.deleteUserPreferenceSet'),
		getUserPreferenceSet: operation('users.getUserPreferenceSet'),
		updateUserPreferenceSet: operation('users.updateUserPreferenceSet'),
	},
	objects: {
		deleteObject: operation('objects.deleteObject'),
		getObject: operation('objects.getObject'),
		setObject: operation('objects.setObject'),
		bulkDeleteObjects: operation('objects.bulkDeleteObjects'),
		listObjectPreferenceSets: operation('objects.listObjectPreferenceSets'),
		listMessagesForObject: operation('objects.listMessagesForObject'),
		bulkDeleteSubscriptions: operation('objects.bulkDeleteSubscriptions'),
		listObjects: operation('objects.listObjects'),
		deleteSubscriptionsForObject: operation(
			'objects.deleteSubscriptionsForObject',
		),
		listSubscriptionsForObject: operation('objects.listSubscriptionsForObject'),
		addSubscriptionsForObject: operation('objects.addSubscriptionsForObject'),
		deleteObjectPreferenceSet: operation('objects.deleteObjectPreferenceSet'),
		getObjectPreferenceSet: operation('objects.getObjectPreferenceSet'),
		updateObjectPreferenceSet: operation('objects.updateObjectPreferenceSet'),
		bulkSetObjects: operation('objects.bulkSetObjects'),
		listObjectSchedules: operation('objects.listObjectSchedules'),
		bulkAddSubscriptions: operation('objects.bulkAddSubscriptions'),
	},
	workflows: {
		cancelWorkflowBatch: operation('workflows.cancelWorkflowBatch'),
		triggerWorkflow: operation('workflows.triggerWorkflow'),
	},
	messages: {
		listMessages: operation('messages.listMessages'),
		markMessageInteracted: operation('messages.markMessageInteracted'),
		listMessageEvents: operation('messages.listMessageEvents'),
		getMessageContents: operation('messages.getMessageContents'),
		listMessageActivities: operation('messages.listMessageActivities'),
		batchMarkMessagesAsArchived: operation(
			'messages.batchMarkMessagesAsArchived',
		),
		batchMarkMessagesAsUnarchived: operation(
			'messages.batchMarkMessagesAsUnarchived',
		),
		markMessageUnseenBatch: operation('messages.markMessageUnseenBatch'),
		markMessageSeen: operation('messages.markMessageSeen'),
		unarchiveMessageBatch: operation('messages.unarchiveMessageBatch'),
		archiveMessage: operation('messages.archiveMessage'),
		markMessageUnreadBatch: operation('messages.markMessageUnreadBatch'),
		batchMarkMessagesAsInteracted: operation(
			'messages.batchMarkMessagesAsInteracted',
		),
		markMessageUnseen: operation('messages.markMessageUnseen'),
		markMessageUnread: operation('messages.markMessageUnread'),
		markMessageRead: operation('messages.markMessageRead'),
		batchMarkMessagesAsUnseen: operation('messages.batchMarkMessagesAsUnseen'),
		batchMarkMessagesAsUnread: operation('messages.batchMarkMessagesAsUnread'),
		batchMarkMessagesAsSeen: operation('messages.batchMarkMessagesAsSeen'),
		batchMarkMessagesAsRead: operation('messages.batchMarkMessagesAsRead'),
		batchGetMessageContents: operation('messages.batchGetMessageContents'),
		getMessage: operation('messages.getMessage'),
		unarchiveMessage: operation('messages.unarchiveMessage'),
	},
	tenants: {
		listTenants: operation('tenants.listTenants'),
		bulkSetTenants: operation('tenants.bulkSetTenants'),
		bulkDeleteTenants: operation('tenants.bulkDeleteTenants'),
		deleteTenant: operation('tenants.deleteTenant'),
		getTenant: operation('tenants.getTenant'),
		setTenant: operation('tenants.setTenant'),
	},
	workflowRecipientRuns: {
		getWorkflowRecipientRun: operation(
			'workflowRecipientRuns.getWorkflowRecipientRun',
		),
		listWorkflowRecipientRuns: operation(
			'workflowRecipientRuns.listWorkflowRecipientRuns',
		),
	},
	audiences: {
		removeAudienceMembers: operation('audiences.removeAudienceMembers'),
		listAudienceMembers: operation('audiences.listAudienceMembers'),
		addAudienceMembers: operation('audiences.addAudienceMembers'),
	},
	schedules: {
		deleteSchedules: operation('schedules.deleteSchedules'),
		listSchedules: operation('schedules.listSchedules'),
		createSchedules: operation('schedules.createSchedules'),
		updateSchedules: operation('schedules.updateSchedules'),
		bulkCreateSchedules: operation('schedules.bulkCreateSchedules'),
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
