import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { VideoaskContext } from '../index';
import { routes } from './routes';
import {
	videoaskEndpointInputSchemas as inputs,
	videoaskEndpointOutputSchemas as outputs,
} from './types';
import {
	createFromFile,
	replaceMedia,
	uploadImage,
	uploadMeta,
	uploadSchemas,
} from './uploads';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VideoaskContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid VideoAsk ' +
					id +
					' input at ' +
					place(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty VideoAsk ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'VideoAsk accepted ' + id + ', but its reply was unexpected at ') +
					place(output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...uploadMeta };
export const endpointSchemas = { ...routeSchemas, ...uploadSchemas };

export const endpoints = {
	account: { get: operation('account.get') },
	organizations: {
		list: operation('organizations.list'),
		inviteMember: operation('organizations.inviteMember'),
		updateDefaults: operation('organizations.updateDefaults'),
		setWorkingHours: operation('organizations.setWorkingHours'),
		updateNotifications: operation('organizations.updateNotifications'),
	},
	forms: {
		list: operation('forms.list'),
		search: operation('forms.search'),
		get: operation('forms.get'),
		getMetrics: operation('forms.getMetrics'),
		create: operation('forms.create'),
		duplicate: operation('forms.duplicate'),
		move: operation('forms.move'),
		restore: operation('forms.restore'),
		update: operation('forms.update'),
		setVariables: operation('forms.setVariables'),
		setNotifications: operation('forms.setNotifications'),
		setSharing: operation('forms.setSharing'),
		setPassword: operation('forms.setPassword'),
		scheduleClose: operation('forms.scheduleClose'),
		delete: operation('forms.delete'),
	},
	questions: {
		get: operation('questions.get'),
		create: operation('questions.create'),
		duplicate: operation('questions.duplicate'),
		trim: operation('questions.trim'),
		update: operation('questions.update'),
		setPollOptions: operation('questions.setPollOptions'),
		setLogic: operation('questions.setLogic'),
		setPayment: operation('questions.setPayment'),
		listAnswers: operation('questions.listAnswers'),
		getInsights: operation('questions.getInsights'),
		delete: operation('questions.delete'),
		createFromFile: createFromFile,
		replaceMedia: replaceMedia,
	},
	responses: {
		list: operation('responses.list'),
		get: operation('responses.get'),
		setRead: operation('responses.setRead'),
		delete: operation('responses.delete'),
	},
	contacts: {
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
	},
	media: {
		get: operation('media.get'),
		updateCaptions: operation('media.updateCaptions'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
		addToResponse: operation('tags.addToResponse'),
		removeFromResponse: operation('tags.removeFromResponse'),
	},
	folders: {
		create: operation('folders.create'),
		update: operation('folders.update'),
		delete: operation('folders.delete'),
	},
	languages: { create: operation('languages.create') },
	brands: {
		list: operation('brands.list'),
		get: operation('brands.get'),
		create: operation('brands.create'),
		update: operation('brands.update'),
		setDomain: operation('brands.setDomain'),
		uploadImage: uploadImage,
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		save: operation('webhooks.save'),
		delete: operation('webhooks.delete'),
	},
};
