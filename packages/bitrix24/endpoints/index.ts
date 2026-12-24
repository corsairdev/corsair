import type { CorsairEndpoint } from 'corsair/core';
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
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bitrix24 ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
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
		access: operation('users.access'),
		admin: operation('users.admin'),
		invite: operation('users.invite'),
		current: operation('users.current'),
		fields: operation('users.fields'),
		list: operation('users.list'),
		search: operation('users.search'),
		update: operation('users.update'),
	},
	activityBinding: {
		bind: operation('activityBinding.bind'),
		list: operation('activityBinding.list'),
		move: operation('activityBinding.move'),
		unbind: operation('activityBinding.unbind'),
	},
	activities: {
		complete: operation('activities.complete'),
		delete: operation('activities.delete'),
		get: operation('activities.get'),
		list: operation('activities.list'),
		reopen: operation('activities.reopen'),
	},
	activityEmail: {
		get: operation('activityEmail.get'),
		getThread: operation('activityEmail.getThread'),
		list: operation('activityEmail.list'),
		send: operation('activityEmail.send'),
	},
	activityCall: {
		get: operation('activityCall.get'),
		list: operation('activityCall.list'),
	},
	itemActivities: {
		complete: operation('itemActivities.complete'),
		delete: operation('itemActivities.delete'),
		get: operation('itemActivities.get'),
		list: operation('itemActivities.list'),
		reopen: operation('itemActivities.reopen'),
	},
	activityCounter: { list: operation('activityCounter.list') },
	activityOpenLine: {
		get: operation('activityOpenLine.get'),
		list: operation('activityOpenLine.list'),
	},
	activitySms: {
		create: operation('activitySms.create'),
		get: operation('activitySms.get'),
		list: operation('activitySms.list'),
		getSendConfig: operation('activitySms.getSendConfig'),
		send: operation('activitySms.send'),
	},
	activitySmsField: {
		get: operation('activitySmsField.get'),
		list: operation('activitySmsField.list'),
	},
	todos: {
		create: operation('todos.create'),
		get: operation('todos.get'),
		list: operation('todos.list'),
		update: operation('todos.update'),
	},
	address: {
		list: operation('address.list'),
		create: operation('address.create'),
		delete: operation('address.delete'),
		get: operation('address.get'),
		update: operation('address.update'),
	},
	leadAddress: { set: operation('leadAddress.set') },
	exceptions: {
		create: operation('exceptions.create'),
		delete: operation('exceptions.delete'),
		excludeEntity: operation('exceptions.excludeEntity'),
		list: operation('exceptions.list'),
	},
	exceptionsField: {
		get: operation('exceptionsField.get'),
		list: operation('exceptionsField.list'),
	},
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
	quoteStage: {
		create: operation('quoteStage.create'),
		delete: operation('quoteStage.delete'),
		get: operation('quoteStage.get'),
		list: operation('quoteStage.list'),
		replace: operation('quoteStage.replace'),
		update: operation('quoteStage.update'),
	},
	emailTemplateField: {
		get: operation('emailTemplateField.get'),
		list: operation('emailTemplateField.list'),
	},
	emailTemplate: {
		get: operation('emailTemplate.get'),
		list: operation('emailTemplate.list'),
	},
	fieldCustom: {
		create: operation('fieldCustom.create'),
		delete: operation('fieldCustom.delete'),
		get: operation('fieldCustom.get'),
		list: operation('fieldCustom.list'),
		update: operation('fieldCustom.update'),
	},
	fieldCustomEnum: {
		create: operation('fieldCustomEnum.create'),
		delete: operation('fieldCustomEnum.delete'),
		get: operation('fieldCustomEnum.get'),
		list: operation('fieldCustomEnum.list'),
		update: operation('fieldCustomEnum.update'),
	},
	fields: { get: operation('fields.get'), list: operation('fields.list') },
	fieldRequired: {
		clear: operation('fieldRequired.clear'),
		get: operation('fieldRequired.get'),
		set: operation('fieldRequired.set'),
	},
	history: { list: operation('history.list') },
	stageHistory: { list: operation('stageHistory.list') },
	contact: { setPrimaryCompany: operation('contact.setPrimaryCompany') },
	deal: { convert: operation('deal.convert') },
	items: {
		addFieldValue: operation('items.addFieldValue'),
		create: operation('items.create'),
		createBasic: operation('items.createBasic'),
		aggregate: operation('items.aggregate'),
		copy: operation('items.copy'),
		deleteFieldValue: operation('items.deleteFieldValue'),
		delete: operation('items.delete'),
		get: operation('items.get'),
		list: operation('items.list'),
		setPrimaryContact: operation('items.setPrimaryContact'),
		update: operation('items.update'),
		editDetails: operation('items.editDetails'),
	},
	duplicate: { merge: operation('duplicate.merge') },
	permissionsField: {
		get: operation('permissionsField.get'),
		list: operation('permissionsField.list'),
	},
	permissions: { get: operation('permissions.get') },
	lead: {
		convert: operation('lead.convert'),
		disable: operation('lead.disable'),
		enable: operation('lead.enable'),
		isEnabled: operation('lead.isEnabled'),
	},
	myCompanyBasic: {
		get: operation('myCompanyBasic.get'),
		list: operation('myCompanyBasic.list'),
	},
	myCompany: {
		getDefault: operation('myCompany.getDefault'),
		setDefault: operation('myCompany.setDefault'),
	},
	quote: { convert: operation('quote.convert') },
	products: {
		create: operation('products.create'),
		delete: operation('products.delete'),
		getAvailableForPayment: operation('products.getAvailableForPayment'),
		get: operation('products.get'),
		list: operation('products.list'),
		replace: operation('products.replace'),
		update: operation('products.update'),
	},
	recurring: {
		create: operation('recurring.create'),
		delete: operation('recurring.delete'),
		expose: operation('recurring.expose'),
		get: operation('recurring.get'),
		list: operation('recurring.list'),
		update: operation('recurring.update'),
	},
	recycleBinField: {
		get: operation('recycleBinField.get'),
		list: operation('recycleBinField.list'),
	},
	recycleBin: {
		list: operation('recycleBin.list'),
		restore: operation('recycleBin.restore'),
	},
	repeatSaleSegmentField: {
		get: operation('repeatSaleSegmentField.get'),
		list: operation('repeatSaleSegmentField.list'),
	},
	repeatSaleSegment: { list: operation('repeatSaleSegment.list') },
	bankDetails: { list: operation('bankDetails.list') },
	clientDetails: {
		get: operation('clientDetails.get'),
		set: operation('clientDetails.set'),
	},
	myCompanyDetails: {
		get: operation('myCompanyDetails.get'),
		set: operation('myCompanyDetails.set'),
	},
	requisite: {
		create: operation('requisite.create'),
		delete: operation('requisite.delete'),
		get: operation('requisite.get'),
		list: operation('requisite.list'),
		update: operation('requisite.update'),
	},
	requisiteAddress: {
		create: operation('requisiteAddress.create'),
		delete: operation('requisiteAddress.delete'),
		get: operation('requisiteAddress.get'),
		list: operation('requisiteAddress.list'),
		update: operation('requisiteAddress.update'),
	},
	requisiteBankDetails: {
		create: operation('requisiteBankDetails.create'),
		delete: operation('requisiteBankDetails.delete'),
		get: operation('requisiteBankDetails.get'),
		list: operation('requisiteBankDetails.list'),
		update: operation('requisiteBankDetails.update'),
	},
	requisitePreset: {
		get: operation('requisitePreset.get'),
		list: operation('requisitePreset.list'),
	},
	settingsField: {
		get: operation('settingsField.get'),
		list: operation('settingsField.list'),
	},
	settings: {
		get: operation('settings.get'),
		list: operation('settings.list'),
		set: operation('settings.set'),
	},
	smartProcess: {
		create: operation('smartProcess.create'),
		delete: operation('smartProcess.delete'),
		get: operation('smartProcess.get'),
		list: operation('smartProcess.list'),
		update: operation('smartProcess.update'),
	},
	smartProcessField: {
		get: operation('smartProcessField.get'),
		list: operation('smartProcessField.list'),
	},
	timelineComments: {
		create: operation('timelineComments.create'),
		get: operation('timelineComments.get'),
		list: operation('timelineComments.list'),
	},
	taskPlanner: { list: operation('taskPlanner.list') },
	tasksTaskResult: {
		addFromComment: operation('tasksTaskResult.addFromComment'),
		addfromchatmessage: operation('tasksTaskResult.addfromchatmessage'),
		deleteFromComment: operation('tasksTaskResult.deleteFromComment'),
		delete: operation('tasksTaskResult.delete'),
		list: operation('tasksTaskResult.list'),
		update: operation('tasksTaskResult.update'),
	},
	taskStages: {
		create: operation('taskStages.create'),
		canmovetask: operation('taskStages.canmovetask'),
		delete: operation('taskStages.delete'),
		get: operation('taskStages.get'),
		movetask: operation('taskStages.movetask'),
		update: operation('taskStages.update'),
	},
	tasks: {
		complete: operation('tasks.complete'),
		defer: operation('tasks.defer'),
		pause: operation('tasks.pause'),
		renew: operation('tasks.renew'),
		start: operation('tasks.start'),
		create: operation('tasks.create'),
		approve: operation('tasks.approve'),
		delegate: operation('tasks.delegate'),
		delete: operation('tasks.delete'),
		disapprove: operation('tasks.disapprove'),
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
	taskDependence: {
		create: operation('taskDependence.create'),
		delete: operation('taskDependence.delete'),
	},
	tasksTaskAccess: { get: operation('tasksTaskAccess.get') },
	tasksTaskChatMessageField: {
		get: operation('tasksTaskChatMessageField.get'),
		list: operation('tasksTaskChatMessageField.list'),
	},
	taskMessages: { send: operation('taskMessages.send') },
	tasksTaskCounters: { get: operation('tasksTaskCounters.get') },
	taskFields: {
		get: operation('taskFields.get'),
		list: operation('taskFields.list'),
	},
	tasksTaskGanttLink: { list: operation('tasksTaskGanttLink.list') },
	tasksTaskHistory: { list: operation('tasksTaskHistory.list') },
	tasksTaskFavorite: {
		create: operation('tasksTaskFavorite.create'),
		remove: operation('tasksTaskFavorite.remove'),
	},
	diskAttachedObject: { get: operation('diskAttachedObject.get') },
	files: {
		copyTo: operation('files.copyTo'),
		delete: operation('files.delete'),
		getVersions: operation('files.getVersions'),
		get: operation('files.get'),
		markDeleted: operation('files.markDeleted'),
		moveTo: operation('files.moveTo'),
		rename: operation('files.rename'),
		restoreFromVersion: operation('files.restoreFromVersion'),
		restore: operation('files.restore'),
		search: operation('files.search'),
	},
	folders: {
		addSubFolder: operation('folders.addSubFolder'),
		copyTo: operation('folders.copyTo'),
		deleteTree: operation('folders.deleteTree'),
		getChildren: operation('folders.getChildren'),
		get: operation('folders.get'),
		markDeleted: operation('folders.markDeleted'),
		moveTo: operation('folders.moveTo'),
		rename: operation('folders.rename'),
		restore: operation('folders.restore'),
		shareToUser: operation('folders.shareToUser'),
	},
	diskRights: { getTasks: operation('diskRights.getTasks') },
	storage: {
		addFolder: operation('storage.addFolder'),
		getChildren: operation('storage.getChildren'),
		list: operation('storage.list'),
		getTypes: operation('storage.getTypes'),
		get: operation('storage.get'),
	},
	diskVersion: { get: operation('diskVersion.get') },
	callFollowupField: {
		get: operation('callFollowupField.get'),
		list: operation('callFollowupField.list'),
	},
	callFollowup: { list: operation('callFollowup.list') },
	syncconnectorFollowupField: {
		get: operation('syncconnectorFollowupField.get'),
		list: operation('syncconnectorFollowupField.list'),
	},
	syncconnectorFollowup: { list: operation('syncconnectorFollowup.list') },
	telephonyCall: {
		attachTranscription: operation('telephonyCall.attachTranscription'),
	},
	calls: {
		finish: operation('calls.finish'),
		hide: operation('calls.hide'),
		register: operation('calls.register'),
		searchCrmEntities: operation('calls.searchCrmEntities'),
		show: operation('calls.show'),
	},
	lines: {
		create: operation('lines.create'),
		delete: operation('lines.delete'),
		get: operation('lines.get'),
		update: operation('lines.update'),
	},
	voximplantLine: { get: operation('voximplantLine.get') },
	voximplantLineOutgoing: {
		get: operation('voximplantLineOutgoing.get'),
		set: operation('voximplantLineOutgoing.set'),
	},
	voximplantUser: {
		activatePhone: operation('voximplantUser.activatePhone'),
		deactivatePhone: operation('voximplantUser.deactivatePhone'),
	},
	voximplantCallback: { start: operation('voximplantCallback.start') },
	voximplantInfoCall: {
		startWithSound: operation('voximplantInfoCall.startWithSound'),
		startWithText: operation('voximplantInfoCall.startWithText'),
	},
	voximplantStatistic: { get: operation('voximplantStatistic.get') },
	voximplantTtsVoices: { get: operation('voximplantTtsVoices.get') },
	calendarAccessibility: { get: operation('calendarAccessibility.get') },
	events: {
		create: operation('events.create'),
		delete: operation('events.delete'),
		get: operation('events.get'),
		list: operation('events.list'),
		update: operation('events.update'),
	},
	calendarEventGet: { nearest: operation('calendarEventGet.nearest') },
	calendarMeetingStatus: {
		get: operation('calendarMeetingStatus.get'),
		set: operation('calendarMeetingStatus.set'),
	},
	calendars: {
		create: operation('calendars.create'),
		delete: operation('calendars.delete'),
		get: operation('calendars.get'),
		update: operation('calendars.update'),
	},
	calendarSettings: { get: operation('calendarSettings.get') },
	calendarUserSettings: {
		get: operation('calendarUserSettings.get'),
		set: operation('calendarUserSettings.set'),
	},
	calendarResource: {
		create: operation('calendarResource.create'),
		delete: operation('calendarResource.delete'),
		update: operation('calendarResource.update'),
	},
	calendarResourceBooking: { list: operation('calendarResourceBooking.list') },
	chats: {
		setOwner: operation('chats.setOwner'),
		updateColor: operation('chats.updateColor'),
		updateTitle: operation('chats.updateTitle'),
		leave: operation('chats.leave'),
		create: operation('chats.create'),
		get: operation('chats.get'),
		mute: operation('chats.mute'),
	},
	imChatUser: {
		create: operation('imChatUser.create'),
		delete: operation('imChatUser.delete'),
		list: operation('imChatUser.list'),
	},
	imDialogUsers: { list: operation('imDialogUsers.list') },
	imDepartmentColleagues: { list: operation('imDepartmentColleagues.list') },
	imDepartmentEmployees: { get: operation('imDepartmentEmployees.get') },
	imDepartment: { get: operation('imDepartment.get') },
	imDepartmentManagers: { get: operation('imDepartmentManagers.get') },
	imCounters: { get: operation('imCounters.get') },
	dialogs: {
		get: operation('dialogs.get'),
		read: operation('dialogs.read'),
		unread: operation('dialogs.unread'),
		writing: operation('dialogs.writing'),
	},
	recentChats: {
		get: operation('recentChats.get'),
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
		command: operation('messages.command'),
		delete: operation('messages.delete'),
		like: operation('messages.like'),
		share: operation('messages.share'),
		update: operation('messages.update'),
	},
	imNotify: {
		answer: operation('imNotify.answer'),
		confirm: operation('imNotify.confirm'),
		delete: operation('imNotify.delete'),
		get: operation('imNotify.get'),
		read: operation('imNotify.read'),
	},
	imNotifyHistory: { search: operation('imNotifyHistory.search') },
	imNotifyPersonal: { create: operation('imNotifyPersonal.create') },
	imNotifyRead: { list: operation('imNotifyRead.list') },
	imNotifySystem: { create: operation('imNotifySystem.create') },
	imSearchChat: { list: operation('imSearchChat.list') },
	imSearchDepartment: { list: operation('imSearchDepartment.list') },
	imSearchUser: { list: operation('imSearchUser.list') },
	imDialogRead: { all: operation('imDialogRead.all') },
	imUser: { get: operation('imUser.get') },
	imUserList: { get: operation('imUserList.get') },
	imUserStatusIdle: { start: operation('imUserStatusIdle.start') },
	imUserStatus: { set: operation('imUserStatus.set') },
} as const;
