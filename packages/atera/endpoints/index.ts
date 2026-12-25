import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AteraContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	ateraEndpointInputSchemas as inputs,
	ateraEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<AteraContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Atera ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([, value]) => value !== undefined,
			),
		);
		const raw = await send(ctx.key, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. A blank answer, true, or an object that reports no error means that it is done.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Atera ${id} answered in a shape this operation does not know, at ${where}.`
					: `Atera accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	agents: {
		list: operation('agents.list'),
		listForCustomer: operation('agents.listForCustomer'),
		get: operation('agents.get'),
		delete: operation('agents.delete'),
		listForMachine: operation('agents.listForMachine'),
		setRelations: operation('agents.setRelations'),
		listInstalledPatches: operation('agents.listInstalledPatches'),
		listAvailablePatches: operation('agents.listAvailablePatches'),
		listInstalledSoftware: operation('agents.listInstalledSoftware'),
	},
	alerts: {
		list: operation('alerts.list'),
		create: operation('alerts.create'),
		get: operation('alerts.get'),
		resolve: operation('alerts.resolve'),
		delete: operation('alerts.delete'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setAccess: operation('contacts.setAccess'),
		delete: operation('contacts.delete'),
	},
	contracts: {
		list: operation('contracts.list'),
		create: operation('contracts.create'),
		get: operation('contracts.get'),
		update: operation('contracts.update'),
		listForCustomer: operation('contracts.listForCustomer'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		createFolder: operation('customers.createFolder'),
		addAttachment: operation('customers.addAttachment'),
	},
	customValues: {
		get: operation('customValues.get'),
		getForTicket: operation('customValues.getForTicket'),
		setForTicket: operation('customValues.setForTicket'),
		listForTicket: operation('customValues.listForTicket'),
		getForCustomer: operation('customValues.getForCustomer'),
		setForCustomer: operation('customValues.setForCustomer'),
		listForCustomer: operation('customValues.listForCustomer'),
		getForContact: operation('customValues.getForContact'),
		setForContact: operation('customValues.setForContact'),
		listForContact: operation('customValues.listForContact'),
		getForContract: operation('customValues.getForContract'),
		setForContract: operation('customValues.setForContract'),
		listForContract: operation('customValues.listForContract'),
		getForSla: operation('customValues.getForSla'),
		setForSla: operation('customValues.setForSla'),
		listForSla: operation('customValues.listForSla'),
		getForAgent: operation('customValues.getForAgent'),
		setForAgent: operation('customValues.setForAgent'),
		listForAgent: operation('customValues.listForAgent'),
		getForSnmpDevice: operation('customValues.getForSnmpDevice'),
		setForSnmpDevice: operation('customValues.setForSnmpDevice'),
		listForSnmpDevice: operation('customValues.listForSnmpDevice'),
		getForTcpDevice: operation('customValues.getForTcpDevice'),
		setForTcpDevice: operation('customValues.setForTcpDevice'),
		listForTcpDevice: operation('customValues.listForTcpDevice'),
		getForHttpDevice: operation('customValues.getForHttpDevice'),
		setForHttpDevice: operation('customValues.setForHttpDevice'),
		listForHttpDevice: operation('customValues.listForHttpDevice'),
		getForGenericDevice: operation('customValues.getForGenericDevice'),
		setForGenericDevice: operation('customValues.setForGenericDevice'),
		listForGenericDevice: operation('customValues.listForGenericDevice'),
		listFields: operation('customValues.listFields'),
	},
	departments: {
		list: operation('departments.list'),
		create: operation('departments.create'),
		get: operation('departments.get'),
		update: operation('departments.update'),
		delete: operation('departments.delete'),
	},
	devices: {
		listGeneric: operation('devices.listGeneric'),
		getGeneric: operation('devices.getGeneric'),
		deleteGeneric: operation('devices.deleteGeneric'),
		createGeneric: operation('devices.createGeneric'),
		listTcp: operation('devices.listTcp'),
		getTcp: operation('devices.getTcp'),
		deleteTcp: operation('devices.deleteTcp'),
		createTcp: operation('devices.createTcp'),
		listHttp: operation('devices.listHttp'),
		getHttp: operation('devices.getHttp'),
		deleteHttp: operation('devices.deleteHttp'),
		createHttp: operation('devices.createHttp'),
		listSnmp: operation('devices.listSnmp'),
		getSnmp: operation('devices.getSnmp'),
		deleteSnmp: operation('devices.deleteSnmp'),
		getSnmpByGuid: operation('devices.getSnmpByGuid'),
		createSnmp: operation('devices.createSnmp'),
		createSnmpV3: operation('devices.createSnmpV3'),
	},
	knowledgeBase: { list: operation('knowledgeBase.list') },
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		get: operation('products.get'),
		update: operation('products.update'),
		delete: operation('products.delete'),
	},
	expenses: {
		list: operation('expenses.list'),
		create: operation('expenses.create'),
		get: operation('expenses.get'),
		update: operation('expenses.update'),
		delete: operation('expenses.delete'),
	},
	robin: { getConfiguration: operation('robin.getConfiguration') },
	tickets: {
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		listWithoutComments: operation('tickets.listWithoutComments'),
		listResolved: operation('tickets.listResolved'),
		listModified: operation('tickets.listModified'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
		setStatus: operation('tickets.setStatus'),
		delete: operation('tickets.delete'),
		listComments: operation('tickets.listComments'),
		reply: operation('tickets.reply'),
		addInternalNote: operation('tickets.addInternalNote'),
		addContactComment: operation('tickets.addContactComment'),
		listTags: operation('tickets.listTags'),
		listAttachments: operation('tickets.listAttachments'),
		getBillableDuration: operation('tickets.getBillableDuration'),
		listBillableDurations: operation('tickets.listBillableDurations'),
		getNonBillableDuration: operation('tickets.getNonBillableDuration'),
		getWorkHours: operation('tickets.getWorkHours'),
		addWorkHours: operation('tickets.addWorkHours'),
		summarizeSiteDurations: operation('tickets.summarizeSiteDurations'),
		listWorkHours: operation('tickets.listWorkHours'),
		addRelation: operation('tickets.addRelation'),
		removeRelation: operation('tickets.removeRelation'),
		listStatuses: operation('tickets.listStatuses'),
		listStatusBehaviors: operation('tickets.listStatusBehaviors'),
	},
	workHours: { list: operation('workHours.list') },
};
