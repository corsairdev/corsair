import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { FergusContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	fergusEndpointInputSchemas as inputs,
	fergusEndpointOutputSchemas as outputs,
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

/** Core renews a refused token for reads. A 401 means that nothing ran, so a change is sent once more here. */
async function authorized(
	ctx: FergusContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FergusContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Fergus ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so an object that reports no error means that it is done. false, 0 or a word does not.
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
					? `Fergus ${id} answered in a shape this operation does not know, at ${where}.`
					: `Fergus accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	favourites: {
		list: operation('favourites.list'),
		get: operation('favourites.get'),
	},
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		get: operation('jobs.get'),
		updateDraft: operation('jobs.updateDraft'),
		archive: operation('jobs.archive'),
		finalise: operation('jobs.finalise'),
		getFinancialSummary: operation('jobs.getFinancialSummary'),
		hold: operation('jobs.hold'),
		resume: operation('jobs.resume'),
	},
	phases: {
		list: operation('phases.list'),
		create: operation('phases.create'),
		get: operation('phases.get'),
		update: operation('phases.update'),
		void: operation('phases.void'),
		markReadyForInvoice: operation('phases.markReadyForInvoice'),
		reopen: operation('phases.reopen'),
		getFinancialSummary: operation('phases.getFinancialSummary'),
	},
	quotes: {
		listForJob: operation('quotes.listForJob'),
		create: operation('quotes.create'),
		updateDraft: operation('quotes.updateDraft'),
		list: operation('quotes.list'),
		get: operation('quotes.get'),
		publish: operation('quotes.publish'),
		markAsSent: operation('quotes.markAsSent'),
		accept: operation('quotes.accept'),
		decline: operation('quotes.decline'),
		void: operation('quotes.void'),
		getTotals: operation('quotes.getTotals'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		replace: operation('customers.replace'),
		delete: operation('customers.delete'),
	},
	sites: {
		list: operation('sites.list'),
		create: operation('sites.create'),
		get: operation('sites.get'),
		update: operation('sites.update'),
		archive: operation('sites.archive'),
		restore: operation('sites.restore'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		replace: operation('contacts.replace'),
	},
	enquiries: {
		list: operation('enquiries.list'),
		create: operation('enquiries.create'),
		get: operation('enquiries.get'),
	},
	stock: {
		listForPhase: operation('stock.listForPhase'),
		add: operation('stock.add'),
		list: operation('stock.list'),
		update: operation('stock.update'),
		remove: operation('stock.remove'),
		listUsed: operation('stock.listUsed'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		update: operation('users.update'),
		setRates: operation('users.setRates'),
		setContactItems: operation('users.setContactItems'),
	},
	account: {
		get: operation('account.get'),
		getCompany: operation('account.getCompany'),
	},
	timeEntries: { list: operation('timeEntries.list') },
	calendarEvents: {
		list: operation('calendarEvents.list'),
		create: operation('calendarEvents.create'),
		get: operation('calendarEvents.get'),
		update: operation('calendarEvents.update'),
		delete: operation('calendarEvents.delete'),
	},
	pricingTiers: {
		list: operation('pricingTiers.list'),
		get: operation('pricingTiers.get'),
	},
	pricebooks: {
		search: operation('pricebooks.search'),
		list: operation('pricebooks.list'),
		get: operation('pricebooks.get'),
		listItems: operation('pricebooks.listItems'),
		getItem: operation('pricebooks.getItem'),
	},
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		update: operation('notes.update'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		setAssignees: operation('tasks.setAssignees'),
		delete: operation('tasks.delete'),
		complete: operation('tasks.complete'),
		reopen: operation('tasks.reopen'),
	},
	attachments: {
		list: operation('attachments.list'),
		upload: operation('attachments.upload'),
		download: operation('attachments.download'),
		delete: operation('attachments.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		replace: operation('customFields.replace'),
		archive: operation('customFields.archive'),
		restore: operation('customFields.restore'),
	},
	customFieldValues: {
		get: operation('customFieldValues.get'),
		getMany: operation('customFieldValues.getMany'),
		setMany: operation('customFieldValues.setMany'),
		set: operation('customFieldValues.set'),
		remove: operation('customFieldValues.remove'),
	},
};
