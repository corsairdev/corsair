import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { StreakContext } from '../index';
import { routes } from './routes';
import {
	streakEndpointInputSchemas as inputs,
	streakEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<StreakContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Streak input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Streak response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	boxes: {
		getBox: operation('boxes.getBox'),
		updateBox: operation('boxes.updateBox'),
		deleteBox: operation('boxes.deleteBox'),
		listBoxFields: operation('boxes.listBoxFields'),
		updateFields: operation('boxes.updateFields'),
		getBoxField: operation('boxes.getBoxField'),
		updateField: operation('boxes.updateField'),
		getBoxMarkdown: operation('boxes.getBoxMarkdown'),
		getRecentBoxes: operation('boxes.getRecentBoxes'),
		getTrendingBoxes: operation('boxes.getTrendingBoxes'),
		getTimeline: operation('boxes.getTimeline'),
		listContactBoxes: operation('boxes.listContactBoxes'),
		listOrganizationBoxes: operation('boxes.listOrganizationBoxes'),
		listBoxes: operation('boxes.listBoxes'),
		createBox: operation('boxes.createBox'),
		batchDeleteBoxes: operation('boxes.batchDeleteBoxes'),
		batchGetBoxes: operation('boxes.batchGetBoxes'),
		batchUpdateBoxes: operation('boxes.batchUpdateBoxes'),
	},
	pipelines: {
		listPipelines: operation('pipelines.listPipelines'),
		createPipeline: operation('pipelines.createPipeline'),
		getPipeline: operation('pipelines.getPipeline'),
		updatePipeline: operation('pipelines.updatePipeline'),
		deletePipeline: operation('pipelines.deletePipeline'),
	},
	fields: {
		list: operation('fields.list'),
		get: operation('fields.get'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
		create: operation('fields.create'),
	},
	stages: {
		list: operation('stages.list'),
		create: operation('stages.create'),
		get: operation('stages.get'),
		update: operation('stages.update'),
		delete: operation('stages.delete'),
	},
	tasks: {
		getTasksForBox: operation('tasks.getTasksForBox'),
		createTask: operation('tasks.createTask'),
		getAssignedTasks: operation('tasks.getAssignedTasks'),
		getTask: operation('tasks.getTask'),
		updateTask: operation('tasks.updateTask'),
		deleteTask: operation('tasks.deleteTask'),
	},
	search: { query: operation('search.query') },
	users: {
		getCurrentUser: operation('users.getCurrentUser'),
		getUser: operation('users.getUser'),
		updateUser: operation('users.updateUser'),
		getUsersOnTeam: operation('users.getUsersOnTeam'),
		getUserSettings: operation('users.getUserSettings'),
		updateUserSettings: operation('users.updateUserSettings'),
	},
	comments: {
		getComments: operation('comments.getComments'),
		createComment: operation('comments.createComment'),
		getComment: operation('comments.getComment'),
		updateComment: operation('comments.updateComment'),
		deleteComment: operation('comments.deleteComment'),
		reactToComment: operation('comments.reactToComment'),
		unreactToComment: operation('comments.unreactToComment'),
	},
	meetings: {
		getMeetings: operation('meetings.getMeetings'),
		createMeeting: operation('meetings.createMeeting'),
		getMeeting: operation('meetings.getMeeting'),
		updateMeeting: operation('meetings.updateMeeting'),
		deleteMeeting: operation('meetings.deleteMeeting'),
	},
	contacts: {
		getContacts: operation('contacts.getContacts'),
		getContact: operation('contacts.getContact'),
		updateContact: operation('contacts.updateContact'),
		deleteContact: operation('contacts.deleteContact'),
		listContacts: operation('contacts.listContacts'),
		createContact: operation('contacts.createContact'),
		listContactFields: operation('contacts.listContactFields'),
		createContactField: operation('contacts.createContactField'),
		getContactField: operation('contacts.getContactField'),
		updateContactField: operation('contacts.updateContactField'),
		deleteContactField: operation('contacts.deleteContactField'),
		updateContactFieldValue: operation('contacts.updateContactFieldValue'),
	},
	organizations: {
		getOrganizations: operation('organizations.getOrganizations'),
		getOrganization: operation('organizations.getOrganization'),
		updateOrganization: operation('organizations.updateOrganization'),
		deleteOrganization: operation('organizations.deleteOrganization'),
		listOrganizations: operation('organizations.listOrganizations'),
		createOrganization: operation('organizations.createOrganization'),
		listOrganizationFields: operation('organizations.listOrganizationFields'),
		createOrganizationField: operation('organizations.createOrganizationField'),
		getOrganizationField: operation('organizations.getOrganizationField'),
		updateOrganizationField: operation('organizations.updateOrganizationField'),
		deleteOrganizationField: operation('organizations.deleteOrganizationField'),
		updateOrganizationFieldValue: operation(
			'organizations.updateOrganizationFieldValue',
		),
	},
	snippets: {
		listPipelineSnippets: operation('snippets.listPipelineSnippets'),
		listSnippets: operation('snippets.listSnippets'),
		createSnippet: operation('snippets.createSnippet'),
		getSnippet: operation('snippets.getSnippet'),
		updateSnippet: operation('snippets.updateSnippet'),
		deleteSnippet: operation('snippets.deleteSnippet'),
	},
	webhooks: {
		getWebHooksForPipeline: operation('webhooks.getWebHooksForPipeline'),
		createWebHookForPipeline: operation('webhooks.createWebHookForPipeline'),
		getWebHooksForTeam: operation('webhooks.getWebHooksForTeam'),
		createWebHookForTeam: operation('webhooks.createWebHookForTeam'),
		createWebHook: operation('webhooks.createWebHook'),
		getWebHook: operation('webhooks.getWebHook'),
		updateWebHook: operation('webhooks.updateWebHook'),
		deleteWebHook: operation('webhooks.deleteWebHook'),
	},
	teams: {
		createTeam: operation('teams.createTeam'),
		getTeam: operation('teams.getTeam'),
		updateTeam: operation('teams.updateTeam'),
		getCurrentUserTeams: operation('teams.getCurrentUserTeams'),
	},
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
