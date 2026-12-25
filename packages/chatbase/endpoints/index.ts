import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { ChatbaseContext } from '../index';
import { routes } from './routes';
import {
	chatbaseEndpointInputSchemas as inputs,
	chatbaseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// A key that is data, such as a phone number or an email address, stays out of the message.
const where = (path: readonly PropertyKey[] = []) =>
	path
		.map((part) =>
			typeof part === 'number' || /^[a-z_][\w.-]{0,63}$/i.test(String(part))
				? String(part)
				: '(key)',
		)
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ChatbaseContext, Input<K>, Output<K>> {
	const { riskLevel }: Route = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			const field =
				issue?.code === 'unrecognized_keys'
					? [...issue.path, ...issue.keys.slice(0, 1)]
					: issue?.path;
			throw new Error(
				'Invalid Chatbase ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Chatbase ' + id + ' answered in an unexpected form at '
					: 'Chatbase accepted ' +
						id +
						', but its reply had an unexpected form at ') +
					(where(output.error.issues[0]?.path) || 'the top level') +
					'.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema picked by this id checked the value. Indexing widened its type.
		return output.data as Output<K>;
	};
}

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
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		create: operation('agents.create'),
		clone: operation('agents.clone'),
		update: operation('agents.update'),
		updateStyles: operation('agents.updateStyles'),
		setAutoRetrain: operation('agents.setAutoRetrain'),
		remove: operation('agents.remove'),
		getAnalytics: operation('agents.getAnalytics'),
		chat: operation('agents.chat'),
		setIcon: operation('agents.setIcon'),
		setProfilePicture: operation('agents.setProfilePicture'),
		removeIcon: operation('agents.removeIcon'),
		removeProfilePicture: operation('agents.removeProfilePicture'),
	},
	conversations: {
		retry: operation('conversations.retry'),
		submitToolResult: operation('conversations.submitToolResult'),
		list: operation('conversations.list'),
		search: operation('conversations.search'),
		export: operation('conversations.export'),
		get: operation('conversations.get'),
		listMessages: operation('conversations.listMessages'),
		listForUser: operation('conversations.listForUser'),
		setStatus: operation('conversations.setStatus'),
		setFeedback: operation('conversations.setFeedback'),
		remove: operation('conversations.remove'),
		removeForUser: operation('conversations.removeForUser'),
	},
	leads: {
		list: operation('leads.list'),
	},
	collectedData: {
		list: operation('collectedData.list'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		createMany: operation('contacts.createMany'),
		update: operation('contacts.update'),
		setIdentity: operation('contacts.setIdentity'),
		remove: operation('contacts.remove'),
	},
	contactAttributes: {
		list: operation('contactAttributes.list'),
		create: operation('contactAttributes.create'),
		update: operation('contactAttributes.update'),
	},
	sources: {
		list: operation('sources.list'),
		getSummary: operation('sources.getSummary'),
		get: operation('sources.get'),
		createText: operation('sources.createText'),
		createQuestions: operation('sources.createQuestions'),
		createLink: operation('sources.createLink'),
		createFile: operation('sources.createFile'),
		updateText: operation('sources.updateText'),
		updateQuestions: operation('sources.updateQuestions'),
		updateLink: operation('sources.updateLink'),
		updateFile: operation('sources.updateFile'),
		remove: operation('sources.remove'),
	},
	actions: {
		list: operation('actions.list'),
		get: operation('actions.get'),
		update: operation('actions.update'),
		remove: operation('actions.remove'),
	},
	procedures: {
		list: operation('procedures.list'),
		get: operation('procedures.get'),
		create: operation('procedures.create'),
		update: operation('procedures.update'),
		remove: operation('procedures.remove'),
	},
	tickets: {
		list: operation('tickets.list'),
		search: operation('tickets.search'),
		get: operation('tickets.get'),
		listMessages: operation('tickets.listMessages'),
		create: operation('tickets.create'),
		reply: operation('tickets.reply'),
		addNote: operation('tickets.addNote'),
		update: operation('tickets.update'),
		setStatus: operation('tickets.setStatus'),
		merge: operation('tickets.merge'),
	},
	helpdesk: {
		listStatuses: operation('helpdesk.listStatuses'),
		listFields: operation('helpdesk.listFields'),
		listTeams: operation('helpdesk.listTeams'),
		listAttendance: operation('helpdesk.listAttendance'),
		listActivity: operation('helpdesk.listActivity'),
	},
	whatsapp: {
		listTemplates: operation('whatsapp.listTemplates'),
		sendTemplate: operation('whatsapp.sendTemplate'),
	},
	missions: {
		sendEvent: operation('missions.sendEvent'),
	},
	analytics: {
		listConversations: operation('analytics.listConversations'),
		listBreakdowns: operation('analytics.listBreakdowns'),
		listTopics: operation('analytics.listTopics'),
		listActiveUsers: operation('analytics.listActiveUsers'),
		listWidgets: operation('analytics.listWidgets'),
		listCredits: operation('analytics.listCredits'),
		listHelpdesk: operation('analytics.listHelpdesk'),
		listHelpdeskChannels: operation('analytics.listHelpdeskChannels'),
		listHelpdeskOperators: operation('analytics.listHelpdeskOperators'),
	},
	auditLogs: {
		list: operation('auditLogs.list'),
	},
};
