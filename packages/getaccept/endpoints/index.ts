import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GetacceptContext } from '../index';
import {
	archiveSigned,
	download,
	fileMeta,
	fileSchemas,
	uploadAttachment,
	uploadFile,
	uploadToDocument,
	uploadVideo,
} from './files';
import { routes } from './routes';
import {
	getacceptEndpointInputSchemas as inputs,
	getacceptEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GetacceptContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid GetAccept ' +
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
					? 'Invalid or empty GetAccept ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'GetAccept accepted ' + id + ', but its reply was unexpected at ') +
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

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	account: {
		test: operation('account.test'),
		getSettings: operation('account.getSettings'),
		listFeatures: operation('account.listFeatures'),
		listNotifications: operation('account.listNotifications'),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
		getLatest: operation('documents.getLatest'),
		getByExternalId: operation('documents.getByExternalId'),
		getStatus: operation('documents.getStatus'),
		update: operation('documents.update'),
		recallOrDelete: operation('documents.recallOrDelete'),
		seal: operation('documents.seal'),
		send: operation('documents.send'),
		sendToRecipients: operation('documents.sendToRecipients'),
		forward: operation('documents.forward'),
		setExpiration: operation('documents.setExpiration'),
		markSigned: operation('documents.markSigned'),
		markLost: operation('documents.markLost'),
		publishRevision: operation('documents.publishRevision'),
		createVersion: operation('documents.createVersion'),
		preview: operation('documents.preview'),
		listEvents: operation('documents.listEvents'),
		listLog: operation('documents.listLog'),
		listPages: operation('documents.listPages'),
		listPageTimes: operation('documents.listPageTimes'),
		create: operation('documents.create'),
		createAndSend: operation('documents.createAndSend'),
		archiveSigned: archiveSigned,
		download: download,
	},
	recipients: {
		list: operation('recipients.list'),
		removeSigner: operation('recipients.removeSigner'),
	},
	reminders: {
		getOptions: operation('reminders.getOptions'),
		send: operation('reminders.send'),
	},
	fields: {
		list: operation('fields.list'),
		create: operation('fields.create'),
		fill: operation('fields.fill'),
		getValues: operation('fields.getValues'),
	},
	pricing: {
		get: operation('pricing.get'),
		update: operation('pricing.update'),
	},
	attachments: {
		listForDocument: operation('attachments.listForDocument'),
		list: operation('attachments.list'),
		upload: uploadAttachment,
		uploadToDocument: uploadToDocument,
	},
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
		listLatest: operation('comments.listLatest'),
	},
	documentData: {
		list: operation('documentData.list'),
		get: operation('documentData.get'),
		create: operation('documentData.create'),
		update: operation('documentData.update'),
		delete: operation('documentData.delete'),
	},
	dataProperties: {
		list: operation('dataProperties.list'),
		create: operation('dataProperties.create'),
		update: operation('dataProperties.update'),
		delete: operation('dataProperties.delete'),
	},
	tags: { list: operation('tags.list') },
	documentTypes: { list: operation('documentTypes.list') },
	envelopes: {
		list: operation('envelopes.list'),
		get: operation('envelopes.get'),
		update: operation('envelopes.update'),
		delete: operation('envelopes.delete'),
		seal: operation('envelopes.seal'),
		create: operation('envelopes.create'),
		createAndSend: operation('envelopes.createAndSend'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
		listRoles: operation('templates.listRoles'),
		listFields: operation('templates.listFields'),
		listFieldRoles: operation('templates.listFieldRoles'),
		getPricing: operation('templates.getPricing'),
		updatePricing: operation('templates.updatePricing'),
		listImages: operation('templates.listImages'),
		getEditorLink: operation('templates.getEditorLink'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		listEvents: operation('subscriptions.listEvents'),
		listErrors: operation('subscriptions.listErrors'),
		delete: operation('subscriptions.delete'),
		sendTest: operation('subscriptions.sendTest'),
		create: operation('subscriptions.create'),
		replace: operation('subscriptions.replace'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		delete: operation('contacts.delete'),
	},
	products: {
		list: operation('products.list'),
		listProperties: operation('products.listProperties'),
		create: operation('products.create'),
		update: operation('products.update'),
		delete: operation('products.delete'),
	},
	emailTemplates: {
		list: operation('emailTemplates.list'),
		get: operation('emailTemplates.get'),
		create: operation('emailTemplates.create'),
		update: operation('emailTemplates.update'),
	},
	messageTemplates: {
		list: operation('messageTemplates.list'),
		get: operation('messageTemplates.get'),
		create: operation('messageTemplates.create'),
		update: operation('messageTemplates.update'),
	},
	folders: { list: operation('folders.list'), get: operation('folders.get') },
	videos: {
		list: operation('videos.list'),
		get: operation('videos.get'),
		getJob: operation('videos.getJob'),
		upload: uploadVideo,
	},
	users: {
		list: operation('users.list'),
		getMe: operation('users.getMe'),
		get: operation('users.get'),
		getStatistics: operation('users.getStatistics'),
		getSession: operation('users.getSession'),
		updateMe: operation('users.updateMe'),
		create: operation('users.create'),
		delete: operation('users.delete'),
		deactivate: operation('users.deactivate'),
		getMyStatistics: operation('users.getMyStatistics'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
		listUsers: operation('teams.listUsers'),
		addUser: operation('teams.addUser'),
		removeUser: operation('teams.removeUser'),
	},
	salesforce: {
		list: operation('salesforce.list'),
		connect: operation('salesforce.connect'),
		test: operation('salesforce.test'),
		disconnect: operation('salesforce.disconnect'),
	},
	files: { upload: uploadFile },
};
