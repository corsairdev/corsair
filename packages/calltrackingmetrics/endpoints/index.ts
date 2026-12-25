import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CallTrackingMetricsContext } from '../index';
import { routes } from './routes';
import {
	calltrackingmetricsEndpointInputSchemas as inputs,
	calltrackingmetricsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return place([...(issue?.path ?? []), ...extra])
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['custom_fields', 'fields']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return end < 0 ? path : path.slice(0, end + 1);
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CallTrackingMetricsContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid CallTrackingMetrics ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty CallTrackingMetrics ' + id + ' response.'
					: 'CallTrackingMetrics accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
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
	accounts: {
		list: operation('accounts.list'),
		listNames: operation('accounts.listNames'),
		get: operation('accounts.get'),
		getStatus: operation('accounts.getStatus'),
		create: operation('accounts.create'),
		cancel: operation('accounts.cancel'),
		update: operation('accounts.update'),
		start: operation('accounts.start'),
		stop: operation('accounts.stop'),
		pause: operation('accounts.pause'),
		resume: operation('accounts.resume'),
		enableAutoRedaction: operation('accounts.enableAutoRedaction'),
		disableAutoRedaction: operation('accounts.disableAutoRedaction'),
	},
	agency: { get: operation('agency.get') },
	trackingScript: {
		get: operation('trackingScript.get'),
		getSettings: operation('trackingScript.getSettings'),
		updateSettings: operation('trackingScript.updateSettings'),
	},
	accessGroups: {
		list: operation('accessGroups.list'),
		get: operation('accessGroups.get'),
		create: operation('accessGroups.create'),
		update: operation('accessGroups.update'),
		remove: operation('accessGroups.remove'),
	},
	agents: {
		list: operation('agents.list'),
		getStatus: operation('agents.getStatus'),
		listByStatus: operation('agents.listByStatus'),
		setStatus: operation('agents.setStatus'),
		getUtilization: operation('agents.getUtilization'),
		listEvents: operation('agents.listEvents'),
		assignCall: operation('agents.assignCall'),
		unassignCall: operation('agents.unassignCall'),
	},
	callSettings: {
		list: operation('callSettings.list'),
		get: operation('callSettings.get'),
		getDefault: operation('callSettings.getDefault'),
		listNumbers: operation('callSettings.listNumbers'),
		create: operation('callSettings.create'),
		update: operation('callSettings.update'),
		setDefault: operation('callSettings.setDefault'),
		remove: operation('callSettings.remove'),
	},
	calls: {
		list: operation('calls.list'),
		search: operation('calls.search'),
		get: operation('calls.get'),
		getTranscript: operation('calls.getTranscript'),
		getMapping: operation('calls.getMapping'),
		getSchema: operation('calls.getSchema'),
		update: operation('calls.update'),
		addComment: operation('calls.addComment'),
		updateComment: operation('calls.updateComment'),
		removeComment: operation('calls.removeComment'),
		addTag: operation('calls.addTag'),
		removeTag: operation('calls.removeTag'),
		getSale: operation('calls.getSale'),
		setSale: operation('calls.setSale'),
		removeSale: operation('calls.removeSale'),
		markSpam: operation('calls.markSpam'),
		unmarkSpam: operation('calls.unmarkSpam'),
		redact: operation('calls.redact'),
		removeRecording: operation('calls.removeRecording'),
		removeTranscript: operation('calls.removeTranscript'),
		start: operation('calls.start'),
		end: operation('calls.end'),
		startRecording: operation('calls.startRecording'),
		stopRecording: operation('calls.stopRecording'),
		transferToNumber: operation('calls.transferToNumber'),
		transferToAgent: operation('calls.transferToAgent'),
		blockCaller: operation('calls.blockCaller'),
		unblockCaller: operation('calls.unblockCaller'),
	},
	blockedNumbers: {
		list: operation('blockedNumbers.list'),
		add: operation('blockedNumbers.add'),
		remove: operation('blockedNumbers.remove'),
	},
	doNotCall: {
		list: operation('doNotCall.list'),
		add: operation('doNotCall.add'),
		remove: operation('doNotCall.remove'),
	},
	contactLists: {
		list: operation('contactLists.list'),
		get: operation('contactLists.get'),
		create: operation('contactLists.create'),
		update: operation('contactLists.update'),
		remove: operation('contactLists.remove'),
		listContacts: operation('contactLists.listContacts'),
		contains: operation('contactLists.contains'),
		addContact: operation('contactLists.addContact'),
		removeContacts: operation('contactLists.removeContacts'),
		clear: operation('contactLists.clear'),
	},
	customFields: {
		list: operation('customFields.list'),
		listByType: operation('customFields.listByType'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		setOptions: operation('customFields.setOptions'),
		remove: operation('customFields.remove'),
	},
	customPanels: {
		list: operation('customPanels.list'),
		get: operation('customPanels.get'),
		save: operation('customPanels.save'),
	},
	dialers: {
		list: operation('dialers.list'),
		get: operation('dialers.get'),
		getStatus: operation('dialers.getStatus'),
		listNumbers: operation('dialers.listNumbers'),
		create: operation('dialers.create'),
		update: operation('dialers.update'),
		start: operation('dialers.start'),
		stop: operation('dialers.stop'),
		addNumbers: operation('dialers.addNumbers'),
		importContactList: operation('dialers.importContactList'),
		removeNumbers: operation('dialers.removeNumbers'),
		clear: operation('dialers.clear'),
		removeFromAll: operation('dialers.removeFromAll'),
	},
	divisions: {
		list: operation('divisions.list'),
		listAccounts: operation('divisions.listAccounts'),
		listUsers: operation('divisions.listUsers'),
		listAdmins: operation('divisions.listAdmins'),
	},
	formReactors: {
		list: operation('formReactors.list'),
		get: operation('formReactors.get'),
		submit: operation('formReactors.submit'),
		lookup: operation('formReactors.lookup'),
		grantConsent: operation('formReactors.grantConsent'),
	},
	geoRouters: {
		list: operation('geoRouters.list'),
		get: operation('geoRouters.get'),
		create: operation('geoRouters.create'),
		update: operation('geoRouters.update'),
		runCommands: operation('geoRouters.runCommands'),
		pauseNumber: operation('geoRouters.pauseNumber'),
		resumeNumber: operation('geoRouters.resumeNumber'),
	},
	googleAnalytics: {
		getLink: operation('googleAnalytics.getLink'),
		listLinks: operation('googleAnalytics.listLinks'),
		sendEvent: operation('googleAnalytics.sendEvent'),
	},
	numbers: {
		list: operation('numbers.list'),
		get: operation('numbers.get'),
		getRoutes: operation('numbers.getRoutes'),
		search: operation('numbers.search'),
		buy: operation('numbers.buy'),
		buyByAreaCode: operation('numbers.buyByAreaCode'),
		update: operation('numbers.update'),
		setRoute: operation('numbers.setRoute'),
		setMenuOrAgentRoute: operation('numbers.setMenuOrAgentRoute'),
		setStatus: operation('numbers.setStatus'),
		addReceivingNumber: operation('numbers.addReceivingNumber'),
		removeReceivingNumber: operation('numbers.removeReceivingNumber'),
		enableSms: operation('numbers.enableSms'),
		disableSms: operation('numbers.disableSms'),
		release: operation('numbers.release'),
		getAddress: operation('numbers.getAddress'),
		setAddress: operation('numbers.setAddress'),
		addTargetNumber: operation('numbers.addTargetNumber'),
		removeTargetNumber: operation('numbers.removeTargetNumber'),
	},
	addresses: {
		list: operation('addresses.list'),
		create: operation('addresses.create'),
		remove: operation('addresses.remove'),
	},
	receivingNumbers: {
		list: operation('receivingNumbers.list'),
		get: operation('receivingNumbers.get'),
		create: operation('receivingNumbers.create'),
		update: operation('receivingNumbers.update'),
		remove: operation('receivingNumbers.remove'),
	},
	targetNumbers: {
		list: operation('targetNumbers.list'),
		get: operation('targetNumbers.get'),
		create: operation('targetNumbers.create'),
		remove: operation('targetNumbers.remove'),
	},
	lookup: { find: operation('lookup.find') },
	paymentMethods: {
		list: operation('paymentMethods.list'),
		get: operation('paymentMethods.get'),
		setPrimary: operation('paymentMethods.setPrimary'),
		toggleBackup: operation('paymentMethods.toggleBackup'),
		remove: operation('paymentMethods.remove'),
	},
	priceSchedules: {
		list: operation('priceSchedules.list'),
		get: operation('priceSchedules.get'),
		create: operation('priceSchedules.create'),
		update: operation('priceSchedules.update'),
		remove: operation('priceSchedules.remove'),
		addAccount: operation('priceSchedules.addAccount'),
		removeAccount: operation('priceSchedules.removeAccount'),
	},
	priceSettings: {
		list: operation('priceSettings.list'),
		get: operation('priceSettings.get'),
		create: operation('priceSettings.create'),
		update: operation('priceSettings.update'),
		remove: operation('priceSettings.remove'),
	},
	queues: {
		list: operation('queues.list'),
		create: operation('queues.create'),
		addAgent: operation('queues.addAgent'),
		removeAgent: operation('queues.removeAgent'),
	},
	reports: {
		getSeries: operation('reports.getSeries'),
		getUsage: operation('reports.getUsage'),
	},
	sms: {
		list: operation('sms.list'),
		get: operation('sms.get'),
		send: operation('sms.send'),
	},
	smsOptOuts: {
		list: operation('smsOptOuts.list'),
		get: operation('smsOptOuts.get'),
		add: operation('smsOptOuts.add'),
		remove: operation('smsOptOuts.remove'),
	},
	schedules: {
		list: operation('schedules.list'),
		get: operation('schedules.get'),
		create: operation('schedules.create'),
		remove: operation('schedules.remove'),
	},
	smartRouters: {
		list: operation('smartRouters.list'),
		get: operation('smartRouters.get'),
		create: operation('smartRouters.create'),
		update: operation('smartRouters.update'),
		remove: operation('smartRouters.remove'),
	},
	sources: {
		list: operation('sources.list'),
		get: operation('sources.get'),
		create: operation('sources.create'),
		update: operation('sources.update'),
		pause: operation('sources.pause'),
		unpause: operation('sources.unpause'),
		addNumber: operation('sources.addNumber'),
		removeNumber: operation('sources.removeNumber'),
		remove: operation('sources.remove'),
	},
	triggers: {
		list: operation('triggers.list'),
		get: operation('triggers.get'),
		create: operation('triggers.create'),
		update: operation('triggers.update'),
		remove: operation('triggers.remove'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		setRole: operation('users.setRole'),
		setOutboundNumber: operation('users.setOutboundNumber'),
		setReceivingNumber: operation('users.setReceivingNumber'),
		remove: operation('users.remove'),
	},
	userGroups: {
		list: operation('userGroups.list'),
		create: operation('userGroups.create'),
		update: operation('userGroups.update'),
		remove: operation('userGroups.remove'),
	},
	voiceMenus: {
		list: operation('voiceMenus.list'),
		get: operation('voiceMenus.get'),
		create: operation('voiceMenus.create'),
		update: operation('voiceMenus.update'),
		remove: operation('voiceMenus.remove'),
	},
	voiceMenuItems: {
		list: operation('voiceMenuItems.list'),
		get: operation('voiceMenuItems.get'),
		create: operation('voiceMenuItems.create'),
		update: operation('voiceMenuItems.update'),
		remove: operation('voiceMenuItems.remove'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		remove: operation('webhooks.remove'),
	},
	changeNotifications: {
		list: operation('changeNotifications.list'),
		create: operation('changeNotifications.create'),
		remove: operation('changeNotifications.remove'),
	},
	trustCenter: {
		list: operation('trustCenter.list'),
		listCampaigns: operation('trustCenter.listCampaigns'),
		listCampaignsOf: operation('trustCenter.listCampaignsOf'),
		listTollFree: operation('trustCenter.listTollFree'),
	},
	leadReactors: {
		create: operation('leadReactors.create'),
		update: operation('leadReactors.update'),
		remove: operation('leadReactors.remove'),
		addTask: operation('leadReactors.addTask'),
		updateTask: operation('leadReactors.updateTask'),
		removeTask: operation('leadReactors.removeTask'),
	},
};
