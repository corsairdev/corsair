import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PropertyRadarContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	propertyradarEndpointInputSchemas as inputs,
	propertyradarEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PropertyRadarContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid PropertyRadar ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `PropertyRadar ${id} answered in a shape this operation does not know, at ${where}.`
					: `PropertyRadar accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	documents: { get: operation('documents.get') },
	properties: {
		listEvictions: operation('properties.listEvictions'),
		listOwners: operation('properties.listOwners'),
		get: operation('properties.get'),
		findIds: operation('properties.findIds'),
		previewSearch: operation('properties.previewSearch'),
		search: operation('properties.search'),
		listComparableSales: operation('properties.listComparableSales'),
		getParcels: operation('properties.getParcels'),
		listTransactions: operation('properties.listTransactions'),
	},
	automations: {
		get: operation('automations.get'),
		replace: operation('automations.replace'),
	},
	lists: {
		list: operation('lists.list'),
		create: operation('lists.create'),
		get: operation('lists.get'),
		update: operation('lists.update'),
		setMonitoring: operation('lists.setMonitoring'),
		setImportOptions: operation('lists.setImportOptions'),
		delete: operation('lists.delete'),
		listImportedItems: operation('lists.listImportedItems'),
		importItems: operation('lists.importItems'),
		updateImportMatch: operation('lists.updateImportMatch'),
		removeImportMatch: operation('lists.removeImportMatch'),
		listProperties: operation('lists.listProperties'),
		addProperties: operation('lists.addProperties'),
		removeProperty: operation('lists.removeProperty'),
	},
	persons: {
		listBankruptcies: operation('persons.listBankruptcies'),
		listDivorces: operation('persons.listDivorces'),
		listLiens: operation('persons.listLiens'),
		listProbates: operation('persons.listProbates'),
		buyPhones: operation('persons.buyPhones'),
		buyEmails: operation('persons.buyEmails'),
		listRelatives: operation('persons.listRelatives'),
	},
	fields: {
		listCriteria: operation('fields.listCriteria'),
		listPropertyFields: operation('fields.listPropertyFields'),
		listPersonFields: operation('fields.listPersonFields'),
	},
	account: {
		listMembers: operation('account.listMembers'),
		listStatusLevels: operation('account.listStatusLevels'),
	},
	suggestions: {
		findAddress: operation('suggestions.findAddress'),
		findCounty: operation('suggestions.findCounty'),
		findCity: operation('suggestions.findCity'),
		findSubdivision: operation('suggestions.findSubdivision'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
};
