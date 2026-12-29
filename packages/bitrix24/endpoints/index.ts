import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { Bitrix24Context } from '../index';
import { routes } from './routes';
import {
	bitrix24EndpointInputSchemas as inputs,
	bitrix24EndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Corsair renews a refused sign-in for reads. A 401 means nothing ran, so a change is sent once more here.
async function authorized(
	ctx: Bitrix24Context & { _refreshAuth?: () => Promise<string> },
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
): CorsairEndpoint<Bitrix24Context, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bitrix24 ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Bitrix24 ' + id + ' response.'
					: 'Bitrix24 ' +
							id +
							': Bitrix24 accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	users: {
		profile: operation('users.profile'),
		checkAccess: operation('users.checkAccess'),
		isAdmin: operation('users.isAdmin'),
		invite: operation('users.invite'),
		current: operation('users.current'),
		listFields: operation('users.listFields'),
		list: operation('users.list'),
		search: operation('users.search'),
		update: operation('users.update'),
	},
	activityBindings: {
		bind: operation('activityBindings.bind'),
		list: operation('activityBindings.list'),
		move: operation('activityBindings.move'),
		unbind: operation('activityBindings.unbind'),
	},
	activities: {
		complete: operation('activities.complete'),
		delete: operation('activities.delete'),
		get: operation('activities.get'),
		list: operation('activities.list'),
		reopen: operation('activities.reopen'),
	},
	emails: {
		get: operation('emails.get'),
		getThread: operation('emails.getThread'),
		reply: operation('emails.reply'),
		list: operation('emails.list'),
		send: operation('emails.send'),
	},
	activityCalls: {
		get: operation('activityCalls.get'),
		list: operation('activityCalls.list'),
	},
	activityCounters: { list: operation('activityCounters.list') },
	itemActivities: { list: operation('itemActivities.list') },
	openChannelChats: {
		get: operation('openChannelChats.get'),
		list: operation('openChannelChats.list'),
	},
	smsMessages: {
		create: operation('smsMessages.create'),
		get: operation('smsMessages.get'),
		list: operation('smsMessages.list'),
		getSendConfig: operation('smsMessages.getSendConfig'),
		send: operation('smsMessages.send'),
	},
	smsFields: { list: operation('smsFields.list') },
	todos: {
		create: operation('todos.create'),
		get: operation('todos.get'),
		list: operation('todos.list'),
		update: operation('todos.update'),
	},
	addresses: {
		list: operation('addresses.list'),
		create: operation('addresses.create'),
		delete: operation('addresses.delete'),
		get: operation('addresses.get'),
		update: operation('addresses.update'),
	},
	leadAddresses: { set: operation('leadAddresses.set') },
	exceptions: {
		create: operation('exceptions.create'),
		delete: operation('exceptions.delete'),
		excludeEntity: operation('exceptions.excludeEntity'),
		list: operation('exceptions.list'),
	},
	exceptionFields: { list: operation('exceptionFields.list') },
	pipelines: {
		create: operation('pipelines.create'),
		delete: operation('pipelines.delete'),
		get: operation('pipelines.get'),
		list: operation('pipelines.list'),
		update: operation('pipelines.update'),
	},
	stages: {
		create: operation('stages.create'),
		delete: operation('stages.delete'),
		get: operation('stages.get'),
		list: operation('stages.list'),
		replace: operation('stages.replace'),
		update: operation('stages.update'),
	},
	estimateStages: {
		create: operation('estimateStages.create'),
		delete: operation('estimateStages.delete'),
		get: operation('estimateStages.get'),
		list: operation('estimateStages.list'),
		replace: operation('estimateStages.replace'),
		update: operation('estimateStages.update'),
	},
	emailTemplateFields: { list: operation('emailTemplateFields.list') },
	emailTemplates: {
		get: operation('emailTemplates.get'),
		list: operation('emailTemplates.list'),
	},
	customFields: {
		create: operation('customFields.create'),
		delete: operation('customFields.delete'),
		get: operation('customFields.get'),
		list: operation('customFields.list'),
		update: operation('customFields.update'),
	},
	customFieldOptions: {
		create: operation('customFieldOptions.create'),
		delete: operation('customFieldOptions.delete'),
		get: operation('customFieldOptions.get'),
		list: operation('customFieldOptions.list'),
		update: operation('customFieldOptions.update'),
	},
	fields: { list: operation('fields.list') },
	requiredFields: {
		clear: operation('requiredFields.clear'),
		get: operation('requiredFields.get'),
		set: operation('requiredFields.set'),
	},
	history: { list: operation('history.list') },
	stageHistory: { list: operation('stageHistory.list') },
	contacts: { setPrimaryCompany: operation('contacts.setPrimaryCompany') },
	deals: { convert: operation('deals.convert') },
	items: {
		addFieldValue: operation('items.addFieldValue'),
		create: operation('items.create'),
		count: operation('items.count'),
		copy: operation('items.copy'),
		deleteFieldValue: operation('items.deleteFieldValue'),
		delete: operation('items.delete'),
		get: operation('items.get'),
		list: operation('items.list'),
		setPrimaryContact: operation('items.setPrimaryContact'),
		update: operation('items.update'),
		share: operation('items.share'),
	},
	duplicates: { merge: operation('duplicates.merge') },
	permissionFields: { list: operation('permissionFields.list') },
	permissions: { get: operation('permissions.get') },
	leads: {
		convert: operation('leads.convert'),
		disable: operation('leads.disable'),
		enable: operation('leads.enable'),
		isEnabled: operation('leads.isEnabled'),
	},
	myCompanies: {
		getBasics: operation('myCompanies.getBasics'),
		listBasics: operation('myCompanies.listBasics'),
		getDefault: operation('myCompanies.getDefault'),
		setDefault: operation('myCompanies.setDefault'),
	},
	estimates: { convert: operation('estimates.convert') },
	products: {
		create: operation('products.create'),
		delete: operation('products.delete'),
		getAvailableForPayment: operation('products.getAvailableForPayment'),
		get: operation('products.get'),
		list: operation('products.list'),
		replace: operation('products.replace'),
		update: operation('products.update'),
	},
	recurringItems: {
		create: operation('recurringItems.create'),
		delete: operation('recurringItems.delete'),
		expose: operation('recurringItems.expose'),
		get: operation('recurringItems.get'),
		list: operation('recurringItems.list'),
		update: operation('recurringItems.update'),
	},
	recycleBinFields: { list: operation('recycleBinFields.list') },
	recycleBin: {
		list: operation('recycleBin.list'),
		restore: operation('recycleBin.restore'),
	},
	repeatSaleSegmentFields: { list: operation('repeatSaleSegmentFields.list') },
	repeatSaleSegments: { list: operation('repeatSaleSegments.list') },
	bankDetails: { list: operation('bankDetails.list') },
	clientDetails: {
		get: operation('clientDetails.get'),
		set: operation('clientDetails.set'),
	},
	myCompanyDetails: {
		get: operation('myCompanyDetails.get'),
		set: operation('myCompanyDetails.set'),
	},
	requisites: {
		create: operation('requisites.create'),
		delete: operation('requisites.delete'),
		get: operation('requisites.get'),
		list: operation('requisites.list'),
		update: operation('requisites.update'),
	},
	requisiteAddresses: {
		create: operation('requisiteAddresses.create'),
		delete: operation('requisiteAddresses.delete'),
		get: operation('requisiteAddresses.get'),
		list: operation('requisiteAddresses.list'),
		update: operation('requisiteAddresses.update'),
	},
	requisiteBankDetails: {
		create: operation('requisiteBankDetails.create'),
		delete: operation('requisiteBankDetails.delete'),
		get: operation('requisiteBankDetails.get'),
		list: operation('requisiteBankDetails.list'),
		update: operation('requisiteBankDetails.update'),
	},
	requisiteTemplates: {
		get: operation('requisiteTemplates.get'),
		list: operation('requisiteTemplates.list'),
	},
	settingFields: { list: operation('settingFields.list') },
	settings: {
		get: operation('settings.get'),
		list: operation('settings.list'),
		set: operation('settings.set'),
	},
	smartProcesses: {
		create: operation('smartProcesses.create'),
		delete: operation('smartProcesses.delete'),
		get: operation('smartProcesses.get'),
		list: operation('smartProcesses.list'),
		update: operation('smartProcesses.update'),
	},
	smartProcessFields: { list: operation('smartProcessFields.list') },
	timelineComments: {
		create: operation('timelineComments.create'),
		get: operation('timelineComments.get'),
		list: operation('timelineComments.list'),
	},
	checklistItems: {
		create: operation('checklistItems.create'),
		complete: operation('checklistItems.complete'),
		deleteAll: operation('checklistItems.deleteAll'),
		delete: operation('checklistItems.delete'),
		list: operation('checklistItems.list'),
		get: operation('checklistItems.get'),
		isActionAllowed: operation('checklistItems.isActionAllowed'),
		moveAfter: operation('checklistItems.moveAfter'),
		renew: operation('checklistItems.renew'),
		update: operation('checklistItems.update'),
	},
	timeEntries: {
		create: operation('timeEntries.create'),
		delete: operation('timeEntries.delete'),
		list: operation('timeEntries.list'),
		get: operation('timeEntries.get'),
		isActionAllowed: operation('timeEntries.isActionAllowed'),
		update: operation('timeEntries.update'),
	},
	taskFlows: {
		activate: operation('taskFlows.activate'),
		create: operation('taskFlows.create'),
		delete: operation('taskFlows.delete'),
		get: operation('taskFlows.get'),
		nameExists: operation('taskFlows.nameExists'),
		pin: operation('taskFlows.pin'),
		update: operation('taskFlows.update'),
	},
	taskFlowMembers: { list: operation('taskFlowMembers.list') },
	dailyPlan: { list: operation('dailyPlan.list') },
	taskResults: {
		addFromComment: operation('taskResults.addFromComment'),
		create: operation('taskResults.create'),
		addFromChatMessage: operation('taskResults.addFromChatMessage'),
		deleteFromComment: operation('taskResults.deleteFromComment'),
		delete: operation('taskResults.delete'),
		list: operation('taskResults.list'),
		update: operation('taskResults.update'),
	},
	taskStages: {
		create: operation('taskStages.create'),
		canMoveTask: operation('taskStages.canMoveTask'),
		delete: operation('taskStages.delete'),
		list: operation('taskStages.list'),
		moveTask: operation('taskStages.moveTask'),
		update: operation('taskStages.update'),
	},
	tasks: {
		complete: operation('tasks.complete'),
		defer: operation('tasks.defer'),
		pause: operation('tasks.pause'),
		renew: operation('tasks.renew'),
		start: operation('tasks.start'),
		getPermissions: operation('tasks.getPermissions'),
		create: operation('tasks.create'),
		approve: operation('tasks.approve'),
		getCounts: operation('tasks.getCounts'),
		delegate: operation('tasks.delegate'),
		delete: operation('tasks.delete'),
		disapprove: operation('tasks.disapprove'),
		attachFiles: operation('tasks.attachFiles'),
		getPermissionsForUsers: operation('tasks.getPermissionsForUsers'),
		get: operation('tasks.get'),
		list: operation('tasks.list'),
		update: operation('tasks.update'),
		mute: operation('tasks.mute'),
		pin: operation('tasks.pin'),
		startWatch: operation('tasks.startWatch'),
		stopWatch: operation('tasks.stopWatch'),
		unmute: operation('tasks.unmute'),
		unpin: operation('tasks.unpin'),
	},
	taskDependencies: {
		create: operation('taskDependencies.create'),
		delete: operation('taskDependencies.delete'),
	},
	taskMessageFields: { list: operation('taskMessageFields.list') },
	taskMessages: { send: operation('taskMessages.send') },
	taskFields: {
		get: operation('taskFields.get'),
		list: operation('taskFields.list'),
	},
	taskGanttLinks: { list: operation('taskGanttLinks.list') },
	taskHistory: { list: operation('taskHistory.list') },
	taskTemplateChecklists: {
		complete: operation('taskTemplateChecklists.complete'),
		get: operation('taskTemplateChecklists.get'),
		renew: operation('taskTemplateChecklists.renew'),
		save: operation('taskTemplateChecklists.save'),
	},
	taskTemplateChecklistItems: {
		create: operation('taskTemplateChecklistItems.create'),
		collapse: operation('taskTemplateChecklistItems.collapse'),
		complete: operation('taskTemplateChecklistItems.complete'),
		delete: operation('taskTemplateChecklistItems.delete'),
		expand: operation('taskTemplateChecklistItems.expand'),
		move: operation('taskTemplateChecklistItems.move'),
		renew: operation('taskTemplateChecklistItems.renew'),
		update: operation('taskTemplateChecklistItems.update'),
	},
	taskTemplateChecklistFiles: {
		attach: operation('taskTemplateChecklistFiles.attach'),
		detach: operation('taskTemplateChecklistFiles.detach'),
	},
	childTemplates: {
		create: operation('childTemplates.create'),
		delete: operation('childTemplates.delete'),
		getIds: operation('childTemplates.getIds'),
		listByIds: operation('childTemplates.listByIds'),
		list: operation('childTemplates.list'),
	},
	templateRelatedTasks: {
		create: operation('templateRelatedTasks.create'),
		delete: operation('templateRelatedTasks.delete'),
		listByIds: operation('templateRelatedTasks.listByIds'),
		list: operation('templateRelatedTasks.list'),
	},
	taskTemplates: {
		getPermissions: operation('taskTemplates.getPermissions'),
		create: operation('taskTemplates.create'),
		copy: operation('taskTemplates.copy'),
		listCrmItems: operation('taskTemplates.listCrmItems'),
		delete: operation('taskTemplates.delete'),
		get: operation('taskTemplates.get'),
		list: operation('taskTemplates.list'),
		setRecurrence: operation('taskTemplates.setRecurrence'),
		saveFormDefaults: operation('taskTemplates.saveFormDefaults'),
		update: operation('taskTemplates.update'),
	},
	taskTemplateFiles: {
		attach: operation('taskTemplateFiles.attach'),
		detach: operation('taskTemplateFiles.detach'),
		list: operation('taskTemplateFiles.list'),
	},
	taskTemplateHistory: {
		count: operation('taskTemplateHistory.count'),
		list: operation('taskTemplateHistory.list'),
	},
	taskTemplateTasks: {
		create: operation('taskTemplateTasks.create'),
		get: operation('taskTemplateTasks.get'),
	},
	favoriteTasks: {
		create: operation('favoriteTasks.create'),
		remove: operation('favoriteTasks.remove'),
	},
	attachedFiles: { get: operation('attachedFiles.get') },
	files: {
		copyTo: operation('files.copyTo'),
		delete: operation('files.delete'),
		listVersions: operation('files.listVersions'),
		get: operation('files.get'),
		trash: operation('files.trash'),
		moveTo: operation('files.moveTo'),
		rename: operation('files.rename'),
		restoreFromVersion: operation('files.restoreFromVersion'),
		restore: operation('files.restore'),
		search: operation('files.search'),
		upload: operation('files.upload'),
		uploadToStorage: operation('files.uploadToStorage'),
		uploadVersion: operation('files.uploadVersion'),
		download: operation('files.download'),
	},
	folders: {
		create: operation('folders.create'),
		copyTo: operation('folders.copyTo'),
		delete: operation('folders.delete'),
		listChildren: operation('folders.listChildren'),
		get: operation('folders.get'),
		trash: operation('folders.trash'),
		moveTo: operation('folders.moveTo'),
		rename: operation('folders.rename'),
		restore: operation('folders.restore'),
		shareToUser: operation('folders.shareToUser'),
		listAccessLevels: operation('folders.listAccessLevels'),
		createInStorage: operation('folders.createInStorage'),
	},
	storage: {
		listChildren: operation('storage.listChildren'),
		list: operation('storage.list'),
		listTypes: operation('storage.listTypes'),
		get: operation('storage.get'),
	},
	fileVersions: { get: operation('fileVersions.get') },
	callFollowupFields: { list: operation('callFollowupFields.list') },
	callFollowups: {
		list: operation('callFollowups.list'),
		get: operation('callFollowups.get'),
	},
	syncCallFollowupFields: { list: operation('syncCallFollowupFields.list') },
	syncCallFollowups: {
		list: operation('syncCallFollowups.list'),
		get: operation('syncCallFollowups.get'),
	},
	calls: {
		attachTranscription: operation('calls.attachTranscription'),
		finish: operation('calls.finish'),
		hide: operation('calls.hide'),
		register: operation('calls.register'),
		findCustomer: operation('calls.findCustomer'),
		show: operation('calls.show'),
	},
	lines: {
		create: operation('lines.create'),
		delete: operation('lines.delete'),
		list: operation('lines.list'),
		update: operation('lines.update'),
		listOutgoing: operation('lines.listOutgoing'),
		getDefaultOutgoing: operation('lines.getDefaultOutgoing'),
		setDefaultOutgoing: operation('lines.setDefaultOutgoing'),
	},
	phoneUsers: {
		activate: operation('phoneUsers.activate'),
		deactivate: operation('phoneUsers.deactivate'),
	},
	callbacks: { start: operation('callbacks.start') },
	automatedCalls: {
		startWithSound: operation('automatedCalls.startWithSound'),
		startWithText: operation('automatedCalls.startWithText'),
		listVoices: operation('automatedCalls.listVoices'),
	},
	callHistory: { list: operation('callHistory.list') },
	availability: { get: operation('availability.get') },
	events: {
		create: operation('events.create'),
		delete: operation('events.delete'),
		get: operation('events.get'),
		listUpcoming: operation('events.listUpcoming'),
		list: operation('events.list'),
		update: operation('events.update'),
		createWithAttendees: operation('events.createWithAttendees'),
	},
	meetingStatus: {
		get: operation('meetingStatus.get'),
		set: operation('meetingStatus.set'),
	},
	calendars: {
		create: operation('calendars.create'),
		delete: operation('calendars.delete'),
		list: operation('calendars.list'),
		update: operation('calendars.update'),
	},
	calendarSettings: {
		get: operation('calendarSettings.get'),
		getForUser: operation('calendarSettings.getForUser'),
		setForUser: operation('calendarSettings.setForUser'),
	},
	calendarResources: {
		create: operation('calendarResources.create'),
		delete: operation('calendarResources.delete'),
		list: operation('calendarResources.list'),
		update: operation('calendarResources.update'),
	},
	resourceBookings: { list: operation('resourceBookings.list') },
	chats: {
		setOwner: operation('chats.setOwner'),
		updateColor: operation('chats.updateColor'),
		updateTitle: operation('chats.updateTitle'),
		leave: operation('chats.leave'),
		create: operation('chats.create'),
		get: operation('chats.get'),
		getUnreadCounts: operation('chats.getUnreadCounts'),
		search: operation('chats.search'),
		listSearchHistory: operation('chats.listSearchHistory'),
		mute: operation('chats.mute'),
	},
	chatUsers: {
		create: operation('chatUsers.create'),
		delete: operation('chatUsers.delete'),
		list: operation('chatUsers.list'),
	},
	dialogUsers: { list: operation('dialogUsers.list') },
	chatDepartments: {
		listColleagues: operation('chatDepartments.listColleagues'),
		listEmployees: operation('chatDepartments.listEmployees'),
		get: operation('chatDepartments.get'),
		listManagers: operation('chatDepartments.listManagers'),
		search: operation('chatDepartments.search'),
	},
	dialogs: {
		get: operation('dialogs.get'),
		read: operation('dialogs.read'),
		unread: operation('dialogs.unread'),
		showTyping: operation('dialogs.showTyping'),
		readAll: operation('dialogs.readAll'),
	},
	recentChats: {
		listRecent: operation('recentChats.listRecent'),
		list: operation('recentChats.list'),
		hide: operation('recentChats.hide'),
		pin: operation('recentChats.pin'),
		unread: operation('recentChats.unread'),
	},
	dialogMessages: {
		list: operation('dialogMessages.list'),
		search: operation('dialogMessages.search'),
	},
	messages: {
		send: operation('messages.send'),
		runBotCommand: operation('messages.runBotCommand'),
		delete: operation('messages.delete'),
		like: operation('messages.like'),
		share: operation('messages.share'),
		update: operation('messages.update'),
	},
	notifications: {
		answer: operation('notifications.answer'),
		confirm: operation('notifications.confirm'),
		delete: operation('notifications.delete'),
		list: operation('notifications.list'),
		search: operation('notifications.search'),
		sendPersonal: operation('notifications.sendPersonal'),
		markAllRead: operation('notifications.markAllRead'),
		markListRead: operation('notifications.markListRead'),
		setRead: operation('notifications.setRead'),
		listTypes: operation('notifications.listTypes'),
		sendSystem: operation('notifications.sendSystem'),
	},
	chatProfiles: {
		search: operation('chatProfiles.search'),
		get: operation('chatProfiles.get'),
		list: operation('chatProfiles.list'),
	},
	presence: {
		get: operation('presence.get'),
		endAway: operation('presence.endAway'),
		startAway: operation('presence.startAway'),
		set: operation('presence.set'),
	},
} as const;
