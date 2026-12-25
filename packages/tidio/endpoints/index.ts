import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { TidioContext } from '../index';
import { routes } from './routes';
import {
	tidioEndpointInputSchemas as inputs,
	tidioEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<TidioContext, Input<K>, Output<K>> {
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
				'Invalid Tidio ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Tidio ' + id + ' answered in an unexpected form at '
					: 'Tidio accepted ' +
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
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		setDistinctId: operation('contacts.setDistinctId'),
		remove: operation('contacts.remove'),
		createMany: operation('contacts.createMany'),
		updateMany: operation('contacts.updateMany'),
		listMessages: operation('contacts.listMessages'),
		sendMessage: operation('contacts.sendMessage'),
		listViewedPages: operation('contacts.listViewedPages'),
		listProperties: operation('contacts.listProperties'),
	},
	tickets: {
		list: operation('tickets.list'),
		get: operation('tickets.get'),
		create: operation('tickets.create'),
		update: operation('tickets.update'),
		setTags: operation('tickets.setTags'),
		reply: operation('tickets.reply'),
		addNote: operation('tickets.addNote'),
		remove: operation('tickets.remove'),
		listTags: operation('tickets.listTags'),
		listCustomFields: operation('tickets.listCustomFields'),
	},
	sites: {
		list: operation('sites.list'),
		get: operation('sites.get'),
		create: operation('sites.create'),
		update: operation('sites.update'),
		remove: operation('sites.remove'),
		setLanguage: operation('sites.setLanguage'),
		disableLanguage: operation('sites.disableLanguage'),
		setPrimaryLanguage: operation('sites.setPrimaryLanguage'),
	},
	articles: {
		list: operation('articles.list'),
		get: operation('articles.get'),
		create: operation('articles.create'),
		move: operation('articles.move'),
		remove: operation('articles.remove'),
		addTranslation: operation('articles.addTranslation'),
		updateTranslation: operation('articles.updateTranslation'),
		saveDraft: operation('articles.saveDraft'),
		removeTranslation: operation('articles.removeTranslation'),
	},
	categories: {
		list: operation('categories.list'),
		create: operation('categories.create'),
		move: operation('categories.move'),
		setTranslation: operation('categories.setTranslation'),
		remove: operation('categories.remove'),
	},
	lyro: {
		listAudiences: operation('lyro.listAudiences'),
		listDataSources: operation('lyro.listDataSources'),
		createAnswer: operation('lyro.createAnswer'),
		updateAnswer: operation('lyro.updateAnswer'),
		saveWebsite: operation('lyro.saveWebsite'),
		scrapeWebsite: operation('lyro.scrapeWebsite'),
		listGuidances: operation('lyro.listGuidances'),
		getGuidance: operation('lyro.getGuidance'),
		createGuidance: operation('lyro.createGuidance'),
		updateGuidance: operation('lyro.updateGuidance'),
		removeGuidance: operation('lyro.removeGuidance'),
		getGuidanceSettings: operation('lyro.getGuidanceSettings'),
		updateGuidanceSettings: operation('lyro.updateGuidanceSettings'),
		getTone: operation('lyro.getTone'),
		updateTone: operation('lyro.updateTone'),
		getHandoff: operation('lyro.getHandoff'),
		updateHandoff: operation('lyro.updateHandoff'),
		listHandoffActions: operation('lyro.listHandoffActions'),
		getHandoffMessages: operation('lyro.getHandoffMessages'),
		updateHandoffMessages: operation('lyro.updateHandoffMessages'),
		listExcludedAudiences: operation('lyro.listExcludedAudiences'),
		updateExcludedAudiences: operation('lyro.updateExcludedAudiences'),
		draftTicketAnswer: operation('lyro.draftTicketAnswer'),
	},
	products: {
		saveMany: operation('products.saveMany'),
		remove: operation('products.remove'),
	},
	team: {
		listOperators: operation('team.listOperators'),
		listDepartments: operation('team.listDepartments'),
	},
	project: {
		get: operation('project.get'),
	},
	analytics: {
		listAgents: operation('analytics.listAgents'),
		listAgentStatistics: operation('analytics.listAgentStatistics'),
		listAgentThreads: operation('analytics.listAgentThreads'),
		listAgentThreadIntents: operation('analytics.listAgentThreadIntents'),
		listFlowStatistics: operation('analytics.listFlowStatistics'),
		listChatMessages: operation('analytics.listChatMessages'),
		listChatRatings: operation('analytics.listChatRatings'),
		listLyroDataSources: operation('analytics.listLyroDataSources'),
		listLyroIntents: operation('analytics.listLyroIntents'),
		listLyroSuggestions: operation('analytics.listLyroSuggestions'),
		listLyroThreads: operation('analytics.listLyroThreads'),
		listProductRecommendations: operation(
			'analytics.listProductRecommendations',
		),
		listProjectStatistics: operation('analytics.listProjectStatistics'),
		listAssistedSales: operation('analytics.listAssistedSales'),
		listSmartActions: operation('analytics.listSmartActions'),
		listTickets: operation('analytics.listTickets'),
		listTicketMessages: operation('analytics.listTicketMessages'),
		listTicketRatings: operation('analytics.listTicketRatings'),
		listVisitors: operation('analytics.listVisitors'),
	},
};
