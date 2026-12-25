import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { WebinargeekContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	webinargeekEndpointInputSchemas as inputs,
	webinargeekEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WebinargeekContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid WebinarGeek ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `WebinarGeek ${id} answered in a shape this operation does not know, at ${place}.`
					: `WebinarGeek accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	broadcasts: {
		create: operation('broadcasts.create'),
		list: operation('broadcasts.list'),
		listChapters: operation('broadcasts.listChapters'),
		reschedule: operation('broadcasts.reschedule'),
		get: operation('broadcasts.get'),
		getStatistics: operation('broadcasts.getStatistics'),
		subscribe: operation('broadcasts.subscribe'),
	},
	webinarEmails: {
		get: operation('webinarEmails.get'),
		delete: operation('webinarEmails.delete'),
		listSendings: operation('webinarEmails.listSendings'),
		list: operation('webinarEmails.list'),
		previewRecipients: operation('webinarEmails.previewRecipients'),
	},
	interactions: {
		get: operation('interactions.get'),
		delete: operation('interactions.delete'),
		list: operation('interactions.list'),
		getResults: operation('interactions.getResults'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
	},
	departments: { list: operation('departments.list') },
	messages: { list: operation('messages.list') },
	questionRequests: { list: operation('questionRequests.list') },
	questions: { list: operation('questions.list') },
	payments: { list: operation('payments.list') },
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		unsubscribe: operation('subscriptions.unsubscribe'),
	},
	videos: {
		list: operation('videos.list'),
		listTranscriptions: operation('videos.listTranscriptions'),
		getTranscription: operation('videos.getTranscription'),
	},
	webinars: {
		list: operation('webinars.list'),
		get: operation('webinars.get'),
		getStatistics: operation('webinars.getStatistics'),
		subscribe: operation('webinars.subscribe'),
	},
	episodes: { listChapters: operation('episodes.listChapters') },
	account: { get: operation('account.get') },
};
