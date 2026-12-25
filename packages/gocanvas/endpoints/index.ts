import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GocanvasContext } from '../index';
import {
	downloadImage,
	downloadPdf,
	downloadReport,
	downloadStandardPdf,
	downloadValue,
	fileMeta,
	fileSchemas,
	uploadFile,
} from './files';
import { routes } from './routes';
import {
	gocanvasEndpointInputSchemas as inputs,
	gocanvasEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GocanvasContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid GoCanvas ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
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
					? 'Invalid or empty GoCanvas ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'GoCanvas accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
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

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	account: {
		get: operation('account.get'),
		getCapabilities: operation('account.getCapabilities'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
	},
	departments: {
		list: operation('departments.list'),
		create: operation('departments.create'),
		listUsers: operation('departments.listUsers'),
		addUser: operation('departments.addUser'),
	},
	dispatches: {
		list: operation('dispatches.list'),
		get: operation('dispatches.get'),
		create: operation('dispatches.create'),
		markReceived: operation('dispatches.markReceived'),
		delete: operation('dispatches.delete'),
	},
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		getBasicPdf: operation('forms.getBasicPdf'),
		create: operation('forms.create'),
		update: operation('forms.update'),
		delete: operation('forms.delete'),
		listAssignedUsers: operation('forms.listAssignedUsers'),
		assignUser: operation('forms.assignUser'),
		unassignUser: operation('forms.unassignUser'),
		listSharedDepartments: operation('forms.listSharedDepartments'),
		shareWithDepartments: operation('forms.shareWithDepartments'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		updateDetails: operation('groups.updateDetails'),
		replaceAssignments: operation('groups.replaceAssignments'),
		delete: operation('groups.delete'),
		assignForm: operation('groups.assignForm'),
		removeForm: operation('groups.removeForm'),
		addUser: operation('groups.addUser'),
		removeUser: operation('groups.removeUser'),
	},
	locations: { list: operation('locations.list') },
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
	},
	referenceData: {
		list: operation('referenceData.list'),
		get: operation('referenceData.get'),
		create: operation('referenceData.create'),
		updateRows: operation('referenceData.updateRows'),
		deleteRows: operation('referenceData.deleteRows'),
	},
	referenceImages: {
		list: operation('referenceImages.list'),
		download: downloadImage,
	},
	reports: { list: operation('reports.list'), get: operation('reports.get') },
	sites: {
		list: operation('sites.list'),
		get: operation('sites.get'),
		create: operation('sites.create'),
		update: operation('sites.update'),
		delete: operation('sites.delete'),
	},
	submissions: {
		list: operation('submissions.list'),
		get: operation('submissions.get'),
		listRevisions: operation('submissions.listRevisions'),
		listDrafts: operation('submissions.listDrafts'),
		listUploads: operation('submissions.listUploads'),
		saveNewDraft: operation('submissions.saveNewDraft'),
		create: operation('submissions.create'),
		saveDraft: operation('submissions.saveDraft'),
		update: operation('submissions.update'),
		replace: operation('submissions.replace'),
		assign: operation('submissions.assign'),
		advanceWorkflow: operation('submissions.advanceWorkflow'),
		delete: operation('submissions.delete'),
		deleteValue: operation('submissions.deleteValue'),
		downloadPdf: downloadPdf,
		downloadStandardPdf: downloadStandardPdf,
		downloadReport: downloadReport,
		downloadValue: downloadValue,
		uploadFile: uploadFile,
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		setEnabled: operation('users.setEnabled'),
		changePassword: operation('users.changePassword'),
	},
	formWebhooks: {
		list: operation('formWebhooks.list'),
		get: operation('formWebhooks.get'),
		create: operation('formWebhooks.create'),
		update: operation('formWebhooks.update'),
		delete: operation('formWebhooks.delete'),
		sendTest: operation('formWebhooks.sendTest'),
	},
	companyWebhooks: {
		list: operation('companyWebhooks.list'),
		get: operation('companyWebhooks.get'),
		create: operation('companyWebhooks.create'),
		update: operation('companyWebhooks.update'),
		delete: operation('companyWebhooks.delete'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		listSubmissions: operation('workflows.listSubmissions'),
		listAvailableTasks: operation('workflows.listAvailableTasks'),
		listHistory: operation('workflows.listHistory'),
	},
};
