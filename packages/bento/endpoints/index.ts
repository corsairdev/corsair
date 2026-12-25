import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BentoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	bentoEndpointInputSchemas as inputs,
	bentoEndpointOutputSchemas as outputs,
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

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BentoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Bento ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Bento ${id} answered in a shape this operation does not know, at ${where}.`
					: `Bento accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	subscribers: {
		import: operation('subscribers.import'),
		search: operation('subscribers.search'),
		find: operation('subscribers.find'),
		create: operation('subscribers.create'),
		addTag: operation('subscribers.addTag'),
		addTagWithEvent: operation('subscribers.addTagWithEvent'),
		removeTag: operation('subscribers.removeTag'),
		setField: operation('subscribers.setField'),
		removeField: operation('subscribers.removeField'),
		subscribe: operation('subscribers.subscribe'),
		unsubscribe: operation('subscribers.unsubscribe'),
		changeEmail: operation('subscribers.changeEmail'),
		requestDeletion: operation('subscribers.requestDeletion'),
		getActivity: operation('subscribers.getActivity'),
		export: operation('subscribers.export'),
	},
	emails: {
		send: operation('emails.send'),
		render: operation('emails.render'),
		sendTest: operation('emails.sendTest'),
	},
	events: {
		track: operation('events.track'),
		export: operation('events.export'),
	},
	broadcasts: {
		createDrafts: operation('broadcasts.createDrafts'),
		schedule: operation('broadcasts.schedule'),
		list: operation('broadcasts.list'),
		get: operation('broadcasts.get'),
		updateContent: operation('broadcasts.updateContent'),
		update: operation('broadcasts.update'),
	},
	fields: {
		list: operation('fields.list'),
		create: operation('fields.create'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		toggleDiscard: operation('tags.toggleDiscard'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		updateDetails: operation('segments.updateDetails'),
		replaceRules: operation('segments.replaceRules'),
		match: operation('segments.match'),
	},
	sequences: {
		list: operation('sequences.list'),
		addEmail: operation('sequences.addEmail'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		getStats: operation('workflows.getStats'),
		listProposals: operation('workflows.listProposals'),
		propose: operation('workflows.propose'),
		getProposal: operation('workflows.getProposal'),
	},
	templates: {
		get: operation('templates.get'),
		update: operation('templates.update'),
	},
	stats: {
		getSite: operation('stats.getSite'),
		getSegment: operation('stats.getSegment'),
		getAds: operation('stats.getAds'),
	},
	checks: {
		searchBlacklists: operation('checks.searchBlacklists'),
		validateEmail: operation('checks.validateEmail'),
		moderateContent: operation('checks.moderateContent'),
		guessGender: operation('checks.guessGender'),
		validateEmailStrictly: operation('checks.validateEmailStrictly'),
	},
	delivery: {
		getReport: operation('delivery.getReport'),
		listEvents: operation('delivery.listEvents'),
	},
	chat: {
		listConversations: operation('chat.listConversations'),
		listConversationsByEmail: operation('chat.listConversationsByEmail'),
		getConversation: operation('chat.getConversation'),
		listInboxes: operation('chat.listInboxes'),
		startConversation: operation('chat.startConversation'),
		sendReply: operation('chat.sendReply'),
		addNote: operation('chat.addNote'),
		setStatus: operation('chat.setStatus'),
		getOverview: operation('chat.getOverview'),
	},
	account: { getUser: operation('account.getUser') },
	teams: {
		listMembers: operation('teams.listMembers'),
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
	},
	sites: {
		list: operation('sites.list'),
		create: operation('sites.create'),
		get: operation('sites.get'),
		update: operation('sites.update'),
	},
	layouts: { save: operation('layouts.save') },
	authors: { list: operation('authors.list') },
	images: { upload: operation('images.upload') },
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		update: operation('agents.update'),
		simulateReply: operation('agents.simulateReply'),
		listTools: operation('agents.listTools'),
		updateTool: operation('agents.updateTool'),
		listToolCalls: operation('agents.listToolCalls'),
	},
	procedures: {
		list: operation('procedures.list'),
		create: operation('procedures.create'),
		listTemplates: operation('procedures.listTemplates'),
		get: operation('procedures.get'),
		update: operation('procedures.update'),
		delete: operation('procedures.delete'),
		listRuns: operation('procedures.listRuns'),
	},
	push: { send: operation('push.send') },
};
