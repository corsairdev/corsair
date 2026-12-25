import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VwoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	vwoEndpointInputSchemas as inputs,
	vwoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VwoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid VWO ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `VWO ${id} answered in a shape this operation does not know, at ${place}.`
					: `VWO accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	workspaces: {
		list: operation('workspaces.list'),
		create: operation('workspaces.create'),
		get: operation('workspaces.get'),
		update: operation('workspaces.update'),
		setEnabled: operation('workspaces.setEnabled'),
		listActivity: operation('workspaces.listActivity'),
		getCode: operation('workspaces.getCode'),
	},
	drafts: {
		list: operation('drafts.list'),
		get: operation('drafts.get'),
		update: operation('drafts.update'),
		delete: operation('drafts.delete'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		setStatus: operation('campaigns.setStatus'),
	},
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		get: operation('goals.get'),
		update: operation('goals.update'),
		delete: operation('goals.delete'),
	},
	variations: {
		list: operation('variations.list'),
		create: operation('variations.create'),
		get: operation('variations.get'),
		update: operation('variations.update'),
		delete: operation('variations.delete'),
	},
	sections: {
		list: operation('sections.list'),
		create: operation('sections.create'),
		get: operation('sections.get'),
		rename: operation('sections.rename'),
		delete: operation('sections.delete'),
	},
	labels: {
		list: operation('labels.list'),
		add: operation('labels.add'),
		remove: operation('labels.remove'),
	},
	metricReports: {
		list: operation('metricReports.list'),
		get: operation('metricReports.get'),
	},
	widgets: {
		list: operation('widgets.list'),
		create: operation('widgets.create'),
		get: operation('widgets.get'),
		update: operation('widgets.update'),
		delete: operation('widgets.delete'),
		listCampaigns: operation('widgets.listCampaigns'),
		createMany: operation('widgets.createMany'),
	},
	flags: {
		list: operation('flags.list'),
		create: operation('flags.create'),
		get: operation('flags.get'),
		update: operation('flags.update'),
		delete: operation('flags.delete'),
		setEnabled: operation('flags.setEnabled'),
	},
	projects: { list: operation('projects.list') },
	flagRules: {
		list: operation('flagRules.list'),
		create: operation('flagRules.create'),
		get: operation('flagRules.get'),
		update: operation('flagRules.update'),
		delete: operation('flagRules.delete'),
		setEnabled: operation('flagRules.setEnabled'),
	},
	websites: {
		list: operation('websites.list'),
		get: operation('websites.get'),
		getCode: operation('websites.getCode'),
		getCodeSettings: operation('websites.getCodeSettings'),
		updateCodeSettings: operation('websites.updateCodeSettings'),
	},
	pageInsights: { get: operation('pageInsights.get') },
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		update: operation('users.update'),
		setPermission: operation('users.setPermission'),
		delete: operation('users.delete'),
	},
	thresholds: {
		get: operation('thresholds.get'),
		update: operation('thresholds.update'),
	},
	integrations: {
		list: operation('integrations.list'),
		delete: operation('integrations.delete'),
	},
	billing: {
		get: operation('billing.get'),
		listCycles: operation('billing.listCycles'),
		getInvoice: operation('billing.getInvoice'),
	},
	partners: { get: operation('partners.get') },
	attributeLists: {
		create: operation('attributeLists.create'),
		replace: operation('attributeLists.replace'),
	},
};
