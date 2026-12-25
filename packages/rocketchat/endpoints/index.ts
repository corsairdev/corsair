import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { RocketchatContext } from '../index';
import { routes } from './routes';
import {
	rocketchatEndpointInputSchemas as inputs,
	rocketchatEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// A key that is data, such as a phone number or an email address, stays out of the message.
const where = (path: readonly PropertyKey[] = []) =>
	path
		.map((part) =>
			typeof part === 'number' || /^[a-z_][\w.-]{0,63}$/i.test(String(part))
				? String(part)
				: '(key)',
		)
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RocketchatContext, Input<K>, Output<K>> {
	const { riskLevel }: Route = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			const field =
				issue?.code === 'unrecognized_keys'
					? [...issue.path, ...issue.keys.slice(0, 1)]
					: issue?.path;
			throw new Error(
				'Invalid Rocket.Chat ' +
					id +
					' input at ' +
					(where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Rocket.Chat ' + id + ' answered in an unexpected form at '
					: 'Rocket.Chat accepted ' +
						id +
						', but its reply had an unexpected form at ') +
					(where(output.error.issues[0]?.path) || 'the top level') +
					'.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema picked by this id checked the value. Indexing widened its type.
		return output.data as Output<K>;
	};
}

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
	me: {
		get: operation('me.get'),
		update: operation('me.update'),
		getPreferences: operation('me.getPreferences'),
		setPreferences: operation('me.setPreferences'),
		setPhones: operation('me.setPhones'),
		setPreferenceLists: operation('me.setPreferenceLists'),
		setStatus: operation('me.setStatus'),
		setAvatar: operation('me.setAvatar'),
		resetAvatar: operation('me.resetAvatar'),
	},
	messages: {
		post: operation('messages.post'),
		send: operation('messages.send'),
		update: operation('messages.update'),
		remove: operation('messages.remove'),
		get: operation('messages.get'),
		getMany: operation('messages.getMany'),
		search: operation('messages.search'),
		getUrlPreview: operation('messages.getUrlPreview'),
		listMentions: operation('messages.listMentions'),
		listPinned: operation('messages.listPinned'),
		listStarred: operation('messages.listStarred'),
		listDeleted: operation('messages.listDeleted'),
		listReadReceipts: operation('messages.listReadReceipts'),
		sync: operation('messages.sync'),
		react: operation('messages.react'),
		pin: operation('messages.pin'),
		unpin: operation('messages.unpin'),
		star: operation('messages.star'),
		unstar: operation('messages.unstar'),
		follow: operation('messages.follow'),
		unfollow: operation('messages.unfollow'),
		report: operation('messages.report'),
		ignoreUser: operation('messages.ignoreUser'),
	},
	threads: {
		list: operation('threads.list'),
		listMessages: operation('threads.listMessages'),
		syncList: operation('threads.syncList'),
		syncMessages: operation('threads.syncMessages'),
		markRead: operation('threads.markRead'),
	},
	directMessages: {
		list: operation('directMessages.list'),
		listEveryone: operation('directMessages.listEveryone'),
		listMessages: operation('directMessages.listMessages'),
		listOthersMessages: operation('directMessages.listOthersMessages'),
		getHistory: operation('directMessages.getHistory'),
		listMembers: operation('directMessages.listMembers'),
		listFiles: operation('directMessages.listFiles'),
		getCounters: operation('directMessages.getCounters'),
		create: operation('directMessages.create'),
		open: operation('directMessages.open'),
		close: operation('directMessages.close'),
		setTopic: operation('directMessages.setTopic'),
		blockUser: operation('directMessages.blockUser'),
		remove: operation('directMessages.remove'),
	},
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
		getCounters: operation('channels.getCounters'),
		getHistory: operation('channels.getHistory'),
		listMessages: operation('channels.listMessages'),
		listFiles: operation('channels.listFiles'),
		listMembers: operation('channels.listMembers'),
		listIntegrations: operation('channels.listIntegrations'),
		create: operation('channels.create'),
		rename: operation('channels.rename'),
		setTopic: operation('channels.setTopic'),
		setDescription: operation('channels.setDescription'),
		setCustomFields: operation('channels.setCustomFields'),
		setAnnouncement: operation('channels.setAnnouncement'),
		setReadOnly: operation('channels.setReadOnly'),
		setType: operation('channels.setType'),
		invite: operation('channels.invite'),
		addEveryone: operation('channels.addEveryone'),
		removeMember: operation('channels.removeMember'),
		addOwner: operation('channels.addOwner'),
		removeOwner: operation('channels.removeOwner'),
		addModerator: operation('channels.addModerator'),
		removeModerator: operation('channels.removeModerator'),
		addLeader: operation('channels.addLeader'),
		removeLeader: operation('channels.removeLeader'),
		leave: operation('channels.leave'),
		archive: operation('channels.archive'),
		unarchive: operation('channels.unarchive'),
		convertToTeam: operation('channels.convertToTeam'),
		remove: operation('channels.remove'),
		listJoined: operation('channels.listJoined'),
		listMentions: operation('channels.listMentions'),
		join: operation('channels.join'),
		setDefault: operation('channels.setDefault'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		getCounters: operation('groups.getCounters'),
		getHistory: operation('groups.getHistory'),
		listMessages: operation('groups.listMessages'),
		listFiles: operation('groups.listFiles'),
		listMembers: operation('groups.listMembers'),
		listIntegrations: operation('groups.listIntegrations'),
		create: operation('groups.create'),
		rename: operation('groups.rename'),
		setTopic: operation('groups.setTopic'),
		setDescription: operation('groups.setDescription'),
		setCustomFields: operation('groups.setCustomFields'),
		setAnnouncement: operation('groups.setAnnouncement'),
		setReadOnly: operation('groups.setReadOnly'),
		setType: operation('groups.setType'),
		invite: operation('groups.invite'),
		addEveryone: operation('groups.addEveryone'),
		removeMember: operation('groups.removeMember'),
		addOwner: operation('groups.addOwner'),
		removeOwner: operation('groups.removeOwner'),
		addModerator: operation('groups.addModerator'),
		removeModerator: operation('groups.removeModerator'),
		addLeader: operation('groups.addLeader'),
		removeLeader: operation('groups.removeLeader'),
		leave: operation('groups.leave'),
		archive: operation('groups.archive'),
		unarchive: operation('groups.unarchive'),
		convertToTeam: operation('groups.convertToTeam'),
		remove: operation('groups.remove'),
		listAll: operation('groups.listAll'),
	},
	rooms: {
		list: operation('rooms.list'),
		get: operation('rooms.get'),
		getHistory: operation('rooms.getHistory'),
		listImages: operation('rooms.listImages'),
		listDiscussions: operation('rooms.listDiscussions'),
		listMembers: operation('rooms.listMembers'),
		listRoles: operation('rooms.listRoles'),
		isMember: operation('rooms.isMember'),
		nameExists: operation('rooms.nameExists'),
		listAll: operation('rooms.listAll'),
		getAsAdmin: operation('rooms.getAsAdmin'),
		createDiscussion: operation('rooms.createDiscussion'),
		join: operation('rooms.join'),
		open: operation('rooms.open'),
		hide: operation('rooms.hide'),
		setFavorite: operation('rooms.setFavorite'),
		setNotifications: operation('rooms.setNotifications'),
		saveDraft: operation('rooms.saveDraft'),
		updateSettings: operation('rooms.updateSettings'),
		muteUser: operation('rooms.muteUser'),
		unmuteUser: operation('rooms.unmuteUser'),
		exportToEmail: operation('rooms.exportToEmail'),
		exportToFile: operation('rooms.exportToFile'),
		clearHistory: operation('rooms.clearHistory'),
		remove: operation('rooms.remove'),
	},
	files: {
		upload: operation('files.upload'),
		send: operation('files.send'),
		remove: operation('files.remove'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		markRead: operation('subscriptions.markRead'),
		markUnread: operation('subscriptions.markUnread'),
	},
	teams: {
		list: operation('teams.list'),
		listAll: operation('teams.listAll'),
		get: operation('teams.get'),
		listMembers: operation('teams.listMembers'),
		listRooms: operation('teams.listRooms'),
		listRoomsOfUser: operation('teams.listRoomsOfUser'),
		listChildren: operation('teams.listChildren'),
		create: operation('teams.create'),
		update: operation('teams.update'),
		addMembers: operation('teams.addMembers'),
		updateMember: operation('teams.updateMember'),
		removeMember: operation('teams.removeMember'),
		addRooms: operation('teams.addRooms'),
		updateRoom: operation('teams.updateRoom'),
		removeRoom: operation('teams.removeRoom'),
		leave: operation('teams.leave'),
		convertToChannel: operation('teams.convertToChannel'),
		remove: operation('teams.remove'),
	},
	invites: {
		list: operation('invites.list'),
		create: operation('invites.create'),
		remove: operation('invites.remove'),
	},
	directory: {
		search: operation('directory.search'),
		lookup: operation('directory.lookup'),
	},
	users: {
		list: operation('users.list'),
		listByStatus: operation('users.listByStatus'),
		get: operation('users.get'),
		getStatus: operation('users.getStatus'),
		getPresence: operation('users.getPresence'),
		listPresence: operation('users.listPresence'),
		listTeams: operation('users.listTeams'),
		checkUsername: operation('users.checkUsername'),
		setStatus: operation('users.setStatus'),
		setAvatar: operation('users.setAvatar'),
		resetAvatar: operation('users.resetAvatar'),
		create: operation('users.create'),
		update: operation('users.update'),
		setActive: operation('users.setActive'),
		deactivateIdle: operation('users.deactivateIdle'),
		logOut: operation('users.logOut'),
		sendWelcomeEmail: operation('users.sendWelcomeEmail'),
		inviteByEmail: operation('users.inviteByEmail'),
		remove: operation('users.remove'),
	},
	roles: {
		list: operation('roles.list'),
		sync: operation('roles.sync'),
		listUsers: operation('roles.listUsers'),
		listPublic: operation('roles.listPublic'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		addUser: operation('roles.addUser'),
		removeUser: operation('roles.removeUser'),
		remove: operation('roles.remove'),
	},
	permissions: {
		list: operation('permissions.list'),
		update: operation('permissions.update'),
		addRole: operation('permissions.addRole'),
		removeRole: operation('permissions.removeRole'),
	},
	emoji: {
		list: operation('emoji.list'),
		create: operation('emoji.create'),
		update: operation('emoji.update'),
		remove: operation('emoji.remove'),
	},
	userStatuses: {
		list: operation('userStatuses.list'),
		create: operation('userStatuses.create'),
		update: operation('userStatuses.update'),
		remove: operation('userStatuses.remove'),
	},
	integrations: {
		list: operation('integrations.list'),
		get: operation('integrations.get'),
		listHistory: operation('integrations.listHistory'),
		createIncoming: operation('integrations.createIncoming'),
		createOutgoing: operation('integrations.createOutgoing'),
		updateIncoming: operation('integrations.updateIncoming'),
		replay: operation('integrations.replay'),
		clearHistory: operation('integrations.clearHistory'),
		remove: operation('integrations.remove'),
	},
	commands: {
		list: operation('commands.list'),
		get: operation('commands.get'),
		preview: operation('commands.preview'),
		run: operation('commands.run'),
		sendPreview: operation('commands.sendPreview'),
	},
	translation: {
		listLanguages: operation('translation.listLanguages'),
		setForRoom: operation('translation.setForRoom'),
		translateMessage: operation('translation.translateMessage'),
	},
	calendar: {
		list: operation('calendar.list'),
		get: operation('calendar.get'),
		create: operation('calendar.create'),
		import: operation('calendar.import'),
		update: operation('calendar.update'),
		remove: operation('calendar.remove'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		setFavorite: operation('contacts.setFavorite'),
		remove: operation('contacts.remove'),
	},
	calls: {
		list: operation('calls.list'),
		get: operation('calls.get'),
		listJoinable: operation('calls.listJoinable'),
		start: operation('calls.start'),
		getJoinUrl: operation('calls.getJoinUrl'),
		rename: operation('calls.rename'),
		leave: operation('calls.leave'),
		decline: operation('calls.decline'),
		ring: operation('calls.ring'),
		addParticipants: operation('calls.addParticipants'),
		shareChat: operation('calls.shareChat'),
		cancel: operation('calls.cancel'),
	},
	moderation: {
		listReportedUsers: operation('moderation.listReportedUsers'),
		listUserReports: operation('moderation.listUserReports'),
		listReportsOfUser: operation('moderation.listReportsOfUser'),
		listReportedMessages: operation('moderation.listReportedMessages'),
		listReportsOfMessage: operation('moderation.listReportsOfMessage'),
		getReport: operation('moderation.getReport'),
		reportUser: operation('moderation.reportUser'),
		dismissMessageReports: operation('moderation.dismissMessageReports'),
		dismissUserReports: operation('moderation.dismissUserReports'),
		removeReportedMessages: operation('moderation.removeReportedMessages'),
	},
	workspace: {
		listPublicSettings: operation('workspace.listPublicSettings'),
		getStatistics: operation('workspace.getStatistics'),
		listStatistics: operation('workspace.listStatistics'),
	},
	engagement: {
		getNewUsers: operation('engagement.getNewUsers'),
		getActiveUsers: operation('engagement.getActiveUsers'),
		getUsersByHour: operation('engagement.getUsersByHour'),
		getBusyHours: operation('engagement.getBusyHours'),
		getBusyDays: operation('engagement.getBusyDays'),
		getMessagesSent: operation('engagement.getMessagesSent'),
		getMessageOrigin: operation('engagement.getMessageOrigin'),
		getTopChannels: operation('engagement.getTopChannels'),
		listChannels: operation('engagement.listChannels'),
	},
	livechat: {
		listRooms: operation('livechat.listRooms'),
		listMessages: operation('livechat.listMessages'),
		listTransfers: operation('livechat.listTransfers'),
		join: operation('livechat.join'),
		update: operation('livechat.update'),
		setPriority: operation('livechat.setPriority'),
		clearPriority: operation('livechat.clearPriority'),
		hold: operation('livechat.hold'),
		resume: operation('livechat.resume'),
		forward: operation('livechat.forward'),
		close: operation('livechat.close'),
		requestTranscriptEmail: operation('livechat.requestTranscriptEmail'),
		cancelTranscriptEmail: operation('livechat.cancelTranscriptEmail'),
		requestTranscriptPdf: operation('livechat.requestTranscriptPdf'),
		remove: operation('livechat.remove'),
		removeAllClosed: operation('livechat.removeAllClosed'),
	},
	livechatVisitors: {
		get: operation('livechatVisitors.get'),
		search: operation('livechatVisitors.search'),
		listPages: operation('livechatVisitors.listPages'),
		listChats: operation('livechatVisitors.listChats'),
		searchChats: operation('livechatVisitors.searchChats'),
	},
	livechatInquiries: {
		list: operation('livechatInquiries.list'),
		listMine: operation('livechatInquiries.listMine'),
		get: operation('livechatInquiries.get'),
		listAgentLoad: operation('livechatInquiries.listAgentLoad'),
		take: operation('livechatInquiries.take'),
		setSla: operation('livechatInquiries.setSla'),
		putBack: operation('livechatInquiries.putBack'),
	},
	livechatContacts: {
		search: operation('livechatContacts.search'),
		get: operation('livechatContacts.get'),
		listChannels: operation('livechatContacts.listChannels'),
		listHistory: operation('livechatContacts.listHistory'),
		exists: operation('livechatContacts.exists'),
		create: operation('livechatContacts.create'),
		update: operation('livechatContacts.update'),
		resolveConflicts: operation('livechatContacts.resolveConflicts'),
		block: operation('livechatContacts.block'),
		unblock: operation('livechatContacts.unblock'),
	},
	livechatAgents: {
		list: operation('livechatAgents.list'),
		get: operation('livechatAgents.get'),
		add: operation('livechatAgents.add'),
		remove: operation('livechatAgents.remove'),
		update: operation('livechatAgents.update'),
		toggleAvailability: operation('livechatAgents.toggleAvailability'),
		listDepartments: operation('livechatAgents.listDepartments'),
	},
	livechatManagers: {
		list: operation('livechatManagers.list'),
		get: operation('livechatManagers.get'),
		add: operation('livechatManagers.add'),
		remove: operation('livechatManagers.remove'),
	},
	livechatMonitors: {
		list: operation('livechatMonitors.list'),
		get: operation('livechatMonitors.get'),
		add: operation('livechatMonitors.add'),
		remove: operation('livechatMonitors.remove'),
	},
	livechatDepartments: {
		list: operation('livechatDepartments.list'),
		get: operation('livechatDepartments.get'),
		getMany: operation('livechatDepartments.getMany'),
		listArchived: operation('livechatDepartments.listArchived'),
		listAgents: operation('livechatDepartments.listAgents'),
		create: operation('livechatDepartments.create'),
		update: operation('livechatDepartments.update'),
		updateAgents: operation('livechatDepartments.updateAgents'),
		archive: operation('livechatDepartments.archive'),
		unarchive: operation('livechatDepartments.unarchive'),
		remove: operation('livechatDepartments.remove'),
	},
	livechatUnits: {
		list: operation('livechatUnits.list'),
		get: operation('livechatUnits.get'),
		listMonitors: operation('livechatUnits.listMonitors'),
		listDepartments: operation('livechatUnits.listDepartments'),
		create: operation('livechatUnits.create'),
		update: operation('livechatUnits.update'),
		remove: operation('livechatUnits.remove'),
	},
	livechatTags: {
		list: operation('livechatTags.list'),
		get: operation('livechatTags.get'),
		save: operation('livechatTags.save'),
		remove: operation('livechatTags.remove'),
	},
	livechatPriorities: {
		list: operation('livechatPriorities.list'),
		get: operation('livechatPriorities.get'),
		rename: operation('livechatPriorities.rename'),
		reset: operation('livechatPriorities.reset'),
	},
	livechatSlas: {
		list: operation('livechatSlas.list'),
		get: operation('livechatSlas.get'),
		create: operation('livechatSlas.create'),
		update: operation('livechatSlas.update'),
		remove: operation('livechatSlas.remove'),
	},
	livechatCustomFields: {
		list: operation('livechatCustomFields.list'),
		get: operation('livechatCustomFields.get'),
		save: operation('livechatCustomFields.save'),
		remove: operation('livechatCustomFields.remove'),
	},
	cannedResponses: {
		list: operation('cannedResponses.list'),
		get: operation('cannedResponses.get'),
		save: operation('cannedResponses.save'),
		remove: operation('cannedResponses.remove'),
	},
	livechatBusinessHours: {
		list: operation('livechatBusinessHours.list'),
		getDefault: operation('livechatBusinessHours.getDefault'),
		save: operation('livechatBusinessHours.save'),
		remove: operation('livechatBusinessHours.remove'),
	},
	livechatTriggers: {
		list: operation('livechatTriggers.list'),
		get: operation('livechatTriggers.get'),
		save: operation('livechatTriggers.save'),
		remove: operation('livechatTriggers.remove'),
	},
	livechatSetup: {
		getAppearance: operation('livechatSetup.getAppearance'),
		setAppearance: operation('livechatSetup.setAppearance'),
		sendWhatsappTemplate: operation('livechatSetup.sendWhatsappTemplate'),
	},
	livechatAnalytics: {
		getOverview: operation('livechatAnalytics.getOverview'),
		getAgentOverview: operation('livechatAnalytics.getAgentOverview'),
		getChart: operation('livechatAnalytics.getChart'),
		listAgentAverageServiceTime: operation(
			'livechatAnalytics.listAgentAverageServiceTime',
		),
		listAgentTotalServiceTime: operation(
			'livechatAnalytics.listAgentTotalServiceTime',
		),
		listAgentAvailability: operation('livechatAnalytics.listAgentAvailability'),
		listDepartmentChats: operation('livechatAnalytics.listDepartmentChats'),
		listDepartmentAverageServiceTime: operation(
			'livechatAnalytics.listDepartmentAverageServiceTime',
		),
		listDepartmentAverageDuration: operation(
			'livechatAnalytics.listDepartmentAverageDuration',
		),
		listDepartmentTotalServiceTime: operation(
			'livechatAnalytics.listDepartmentTotalServiceTime',
		),
		listDepartmentAverageWaitingTime: operation(
			'livechatAnalytics.listDepartmentAverageWaitingTime',
		),
		listDepartmentTransferredChats: operation(
			'livechatAnalytics.listDepartmentTransferredChats',
		),
		listDepartmentAbandonedChats: operation(
			'livechatAnalytics.listDepartmentAbandonedChats',
		),
	},
	livechatDashboard: {
		getConversationTotals: operation('livechatDashboard.getConversationTotals'),
		getAgentTotals: operation('livechatDashboard.getAgentTotals'),
		getChatTotals: operation('livechatDashboard.getChatTotals'),
		getResponseTotals: operation('livechatDashboard.getResponseTotals'),
		getChatsByState: operation('livechatDashboard.getChatsByState'),
		getChatsPerAgent: operation('livechatDashboard.getChatsPerAgent'),
		getChatsPerDepartment: operation('livechatDashboard.getChatsPerDepartment'),
		getAgentStates: operation('livechatDashboard.getAgentStates'),
		getTimings: operation('livechatDashboard.getTimings'),
	},
	livechatReports: {
		getByStatus: operation('livechatReports.getByStatus'),
		getByDepartment: operation('livechatReports.getByDepartment'),
		getByTag: operation('livechatReports.getByTag'),
		getByAgent: operation('livechatReports.getByAgent'),
		getBySource: operation('livechatReports.getBySource'),
	},
};
