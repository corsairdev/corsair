import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { RunsignupContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	runsignupEndpointInputSchemas as inputs,
	runsignupEndpointOutputSchemas as outputs,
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
	ctx: RunsignupContext & { _refreshAuth?: () => Promise<string> },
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
): CorsairEndpoint<RunsignupContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid RunSignup ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
		// Nothing has to come back from this change, so any readable answer that reports no error means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `RunSignup ${id} answered in a shape this operation does not know, at ${where}.`
					: `RunSignup accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	clubs: {
		get: operation('clubs.get'),
		listMembers: operation('clubs.listMembers'),
		listMyMembershipsIn: operation('clubs.listMyMembershipsIn'),
		listMyMemberships: operation('clubs.listMyMemberships'),
	},
	countries: { list: operation('countries.list') },
	races: {
		get: operation('races.get'),
		setDescription: operation('races.setDescription'),
		setUrls: operation('races.setUrls'),
		getUserPurchases: operation('races.getUserPurchases'),
		setSafeSync: operation('races.setSafeSync'),
		list: operation('races.list'),
		listStorePurchases: operation('races.listStorePurchases'),
		getTheme: operation('races.getTheme'),
	},
	participants: {
		assignBibs: operation('participants.assignBibs'),
		delete: operation('participants.delete'),
		listBibs: operation('participants.listBibs'),
		listBibRanges: operation('participants.listBibRanges'),
		findCurrentRegistrations: operation(
			'participants.findCurrentRegistrations',
		),
		count: operation('participants.count'),
		list: operation('participants.list'),
		save: operation('participants.save'),
		listRemoved: operation('participants.listRemoved'),
		switchEvents: operation('participants.switchEvents'),
		listCheckins: operation('participants.listCheckins'),
	},
	teams: {
		assignBibs: operation('teams.assignBibs'),
		listCorporate: operation('teams.listCorporate'),
		list: operation('teams.list'),
		listTypes: operation('teams.listTypes'),
		replaceTypes: operation('teams.replaceTypes'),
		listRemoved: operation('teams.listRemoved'),
		save: operation('teams.save'),
	},
	corrals: {
		list: operation('corrals.list'),
		delete: operation('corrals.delete'),
		save: operation('corrals.save'),
	},
	coupons: { list: operation('coupons.list'), save: operation('coupons.save') },
	customResults: {
		list: operation('customResults.list'),
		save: operation('customResults.save'),
		delete: operation('customResults.delete'),
	},
	divisions: {
		replaceAssignments: operation('divisions.replaceAssignments'),
		listGroupings: operation('divisions.listGroupings'),
		replaceGroupings: operation('divisions.replaceGroupings'),
		list: operation('divisions.list'),
		delete: operation('divisions.delete'),
		save: operation('divisions.save'),
	},
	donations: {
		list: operation('donations.list'),
		listPeriods: operation('donations.listPeriods'),
		getSummary: operation('donations.getSummary'),
	},
	giveaways: {
		replace: operation('giveaways.replace'),
		listInventory: operation('giveaways.listInventory'),
	},
	registration: {
		replaceAgePricing: operation('registration.replaceAgePricing'),
		saveQuestions: operation('registration.saveQuestions'),
		replacePeriods: operation('registration.replacePeriods'),
	},
	resultSets: {
		allowOtherEdits: operation('resultSets.allowOtherEdits'),
		listFields: operation('resultSets.listFields'),
		saveFields: operation('resultSets.saveFields'),
		deleteField: operation('resultSets.deleteField'),
		listColumns: operation('resultSets.listColumns'),
		replaceColumns: operation('resultSets.replaceColumns'),
		delete: operation('resultSets.delete'),
		update: operation('resultSets.update'),
		list: operation('resultSets.list'),
		exist: operation('resultSets.exist'),
		hide: operation('resultSets.hide'),
		create: operation('resultSets.create'),
		preventOtherEdits: operation('resultSets.preventOtherEdits'),
		listSplits: operation('resultSets.listSplits'),
		replaceSplits: operation('resultSets.replaceSplits'),
		show: operation('resultSets.show'),
		listUpdated: operation('resultSets.listUpdated'),
	},
	results: {
		clearPlacements: operation('results.clearPlacements'),
		clearAllExcept: operation('results.clearAllExcept'),
		clearFor: operation('results.clearFor'),
		clear: operation('results.clear'),
		importCsv: operation('results.importCsv'),
		disablePlacements: operation('results.disablePlacements'),
		enablePlacements: operation('results.enablePlacements'),
		save: operation('results.save'),
		listDeleted: operation('results.listDeleted'),
		list: operation('results.list'),
		savePlacements: operation('results.savePlacements'),
		recalculatePlacements: operation('results.recalculatePlacements'),
		getSettings: operation('results.getSettings'),
		setSettings: operation('results.setSettings'),
		getStartTime: operation('results.getStartTime'),
		setStartTime: operation('results.setStartTime'),
		saveVirtual: operation('results.saveVirtual'),
	},
	notifications: {
		getStats: operation('notifications.getStats'),
		getSetting: operation('notifications.getSetting'),
		setSetting: operation('notifications.setSetting'),
		getSplitSetting: operation('notifications.getSplitSetting'),
		setSplitSetting: operation('notifications.setSplitSetting'),
	},
	users: {
		listMyRaces: operation('users.listMyRaces'),
		listTimers: operation('users.listTimers'),
		getMe: operation('users.getMe'),
	},
	fundraisers: { list: operation('fundraisers.list') },
	volunteers: {
		listCheckins: operation('volunteers.listCheckins'),
		saveCheckins: operation('volunteers.saveCheckins'),
		update: operation('volunteers.update'),
		listQuestions: operation('volunteers.listQuestions'),
		listTasks: operation('volunteers.listTasks'),
		list: operation('volunteers.list'),
		listRemoved: operation('volunteers.listRemoved'),
	},
	virtualRaces: {
		listActivities: operation('virtualRaces.listActivities'),
		addActivities: operation('virtualRaces.addActivities'),
		deleteActivity: operation('virtualRaces.deleteActivity'),
		listActivityTypes: operation('virtualRaces.listActivityTypes'),
		getSettings: operation('virtualRaces.getSettings'),
	},
};
