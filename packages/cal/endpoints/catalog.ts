// Generated from the Cal.com API v2 snapshot. Run the Cal generator to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from './openapi-schema';
import { createCalOperation } from './operations';
export const calEndpointsNested = {
	allowlists: {
		get: createCalOperation('allowlists.get'),
		list: createCalOperation('allowlists.list'),
	},
	bookingAttendees: {
		add: createCalOperation('bookingAttendees.add'),
		get: createCalOperation('bookingAttendees.get'),
		list: createCalOperation('bookingAttendees.list'),
	},
	bookingEmailVerification: {
		checkRequired: createCalOperation('bookingEmailVerification.checkRequired'),
		sendCode: createCalOperation('bookingEmailVerification.sendCode'),
		verifyCode: createCalOperation('bookingEmailVerification.verifyCode'),
	},
	bookings: {
		addGuests: createCalOperation('bookings.addGuests'),
		cancel: createCalOperation('bookings.cancel'),
		confirm: createCalOperation('bookings.confirm'),
		confirmSeats: createCalOperation('bookings.confirmSeats'),
		create: createCalOperation('bookings.create'),
		decline: createCalOperation('bookings.decline'),
		declineSeats: createCalOperation('bookings.declineSeats'),
		get: createCalOperation('bookings.get'),
		getBySeat: createCalOperation('bookings.getBySeat'),
		getCalendarLinks: createCalOperation('bookings.getCalendarLinks'),
		getRoutingTrace: createCalOperation('bookings.getRoutingTrace'),
		list: createCalOperation('bookings.list'),
		listConferencingSessions: createCalOperation(
			'bookings.listConferencingSessions',
		),
		listRecordings: createCalOperation('bookings.listRecordings'),
		listReferences: createCalOperation('bookings.listReferences'),
		listTranscripts: createCalOperation('bookings.listTranscripts'),
		markAbsent: createCalOperation('bookings.markAbsent'),
		reassign: createCalOperation('bookings.reassign'),
		reassignToHost: createCalOperation('bookings.reassignToHost'),
		requestReschedule: createCalOperation('bookings.requestReschedule'),
		reschedule: createCalOperation('bookings.reschedule'),
		updateLocation: createCalOperation('bookings.updateLocation'),
	},
	calendarEvents: {
		get: createCalOperation('calendarEvents.get'),
		update: createCalOperation('calendarEvents.update'),
	},
	calendars: {
		checkConnection: createCalOperation('calendars.checkConnection'),
		checkIcsFeed: createCalOperation('calendars.checkIcsFeed'),
		disconnect: createCalOperation('calendars.disconnect'),
		getConnectUrl: createCalOperation('calendars.getConnectUrl'),
		list: createCalOperation('calendars.list'),
		listBusyTimes: createCalOperation('calendars.listBusyTimes'),
		saveCredentials: createCalOperation('calendars.saveCredentials'),
		saveIcsFeed: createCalOperation('calendars.saveIcsFeed'),
	},
	conferencing: {
		connect: createCalOperation('conferencing.connect'),
		disconnect: createCalOperation('conferencing.disconnect'),
		getAuthUrl: createCalOperation('conferencing.getAuthUrl'),
		getDefault: createCalOperation('conferencing.getDefault'),
		list: createCalOperation('conferencing.list'),
		setDefault: createCalOperation('conferencing.setDefault'),
	},
	contacts: {
		addTag: createCalOperation('contacts.addTag'),
		create: createCalOperation('contacts.create'),
		createTag: createCalOperation('contacts.createTag'),
		delete: createCalOperation('contacts.delete'),
		dismissSuggestion: createCalOperation('contacts.dismissSuggestion'),
		getNote: createCalOperation('contacts.getNote'),
		list: createCalOperation('contacts.list'),
		listMeetings: createCalOperation('contacts.listMeetings'),
		listSuggestions: createCalOperation('contacts.listSuggestions'),
		listTags: createCalOperation('contacts.listTags'),
		removeTag: createCalOperation('contacts.removeTag'),
		update: createCalOperation('contacts.update'),
	},
	credits: {
		charge: createCalOperation('credits.charge'),
		getAvailable: createCalOperation('credits.getAvailable'),
	},
	destinationCalendars: {
		update: createCalOperation('destinationCalendars.update'),
	},
	discover: {
		bookBusiness: createCalOperation('discover.bookBusiness'),
		callBusiness: createCalOperation('discover.callBusiness'),
		getListings: createCalOperation('discover.getListings'),
		listFavorites: createCalOperation('discover.listFavorites'),
		requestService: createCalOperation('discover.requestService'),
		search: createCalOperation('discover.search'),
	},
	eventTypePrivateLinks: {
		create: createCalOperation('eventTypePrivateLinks.create'),
		delete: createCalOperation('eventTypePrivateLinks.delete'),
		list: createCalOperation('eventTypePrivateLinks.list'),
		update: createCalOperation('eventTypePrivateLinks.update'),
	},
	eventTypeSequences: {
		book: createCalOperation('eventTypeSequences.book'),
		get: createCalOperation('eventTypeSequences.get'),
		listSlots: createCalOperation('eventTypeSequences.listSlots'),
	},
	eventTypeWebhooks: {
		create: createCalOperation('eventTypeWebhooks.create'),
		delete: createCalOperation('eventTypeWebhooks.delete'),
		deleteAll: createCalOperation('eventTypeWebhooks.deleteAll'),
		get: createCalOperation('eventTypeWebhooks.get'),
		list: createCalOperation('eventTypeWebhooks.list'),
		update: createCalOperation('eventTypeWebhooks.update'),
	},
	eventTypes: {
		create: createCalOperation('eventTypes.create'),
		createBookingField: createCalOperation('eventTypes.createBookingField'),
		delete: createCalOperation('eventTypes.delete'),
		deleteBookingField: createCalOperation('eventTypes.deleteBookingField'),
		get: createCalOperation('eventTypes.get'),
		getCalendarInvites: createCalOperation('eventTypes.getCalendarInvites'),
		getCrmSyncErrors: createCalOperation('eventTypes.getCrmSyncErrors'),
		getHistory: createCalOperation('eventTypes.getHistory'),
		getSchedulingConfig: createCalOperation('eventTypes.getSchedulingConfig'),
		list: createCalOperation('eventTypes.list'),
		listBookingFields: createCalOperation('eventTypes.listBookingFields'),
		replaceBookingFields: createCalOperation('eventTypes.replaceBookingFields'),
		update: createCalOperation('eventTypes.update'),
		updateBookingFields: createCalOperation('eventTypes.updateBookingFields'),
		updateCalendarInvites: createCalOperation(
			'eventTypes.updateCalendarInvites',
		),
	},
	events: {
		approveAllRegistrations: createCalOperation(
			'events.approveAllRegistrations',
		),
		approveRegistration: createCalOperation('events.approveRegistration'),
		cancel: createCalOperation('events.cancel'),
		cancelMessage: createCalOperation('events.cancelMessage'),
		checkIn: createCalOperation('events.checkIn'),
		checkInByToken: createCalOperation('events.checkInByToken'),
		countRegistrations: createCalOperation('events.countRegistrations'),
		create: createCalOperation('events.create'),
		createLocation: createCalOperation('events.createLocation'),
		declineRegistration: createCalOperation('events.declineRegistration'),
		delete: createCalOperation('events.delete'),
		deleteCoverImage: createCalOperation('events.deleteCoverImage'),
		deleteLocation: createCalOperation('events.deleteLocation'),
		get: createCalOperation('events.get'),
		getCoordinates: createCalOperation('events.getCoordinates'),
		invite: createCalOperation('events.invite'),
		inviteCoHost: createCalOperation('events.inviteCoHost'),
		list: createCalOperation('events.list'),
		listCoHosts: createCalOperation('events.listCoHosts'),
		listHostCandidates: createCalOperation('events.listHostCandidates'),
		listLocations: createCalOperation('events.listLocations'),
		listMessages: createCalOperation('events.listMessages'),
		listRegistrations: createCalOperation('events.listRegistrations'),
		publish: createCalOperation('events.publish'),
		removeCoHost: createCalOperation('events.removeCoHost'),
		reorderCoHosts: createCalOperation('events.reorderCoHosts'),
		sendMessage: createCalOperation('events.sendMessage'),
		undoCheckIn: createCalOperation('events.undoCheckIn'),
		update: createCalOperation('events.update'),
		updateCoordinates: createCalOperation('events.updateCoordinates'),
		updateLocation: createCalOperation('events.updateLocation'),
		uploadCoverImage: createCalOperation('events.uploadCoverImage'),
		uploadPersonAvatar: createCalOperation('events.uploadPersonAvatar'),
	},
	feedback: {
		report: createCalOperation('feedback.report'),
	},
	insights: {
		getAverageBookingDuration: createCalOperation(
			'insights.getAverageBookingDuration',
		),
		getBookingKpis: createCalOperation('insights.getBookingKpis'),
		getBookingLimitUsage: createCalOperation('insights.getBookingLimitUsage'),
		getBookingTrends: createCalOperation('insights.getBookingTrends'),
		getRoutingTrends: createCalOperation('insights.getRoutingTrends'),
		listBookingMembers: createCalOperation('insights.listBookingMembers'),
		listFailedBookingsByField: createCalOperation(
			'insights.listFailedBookingsByField',
		),
		listFormFieldOptions: createCalOperation('insights.listFormFieldOptions'),
		listFormResponseHeaders: createCalOperation(
			'insights.listFormResponseHeaders',
		),
		listFormResponses: createCalOperation('insights.listFormResponses'),
		listFormsByStatus: createCalOperation('insights.listFormsByStatus'),
	},
	links: {
		delete: createCalOperation('links.delete'),
		get: createCalOperation('links.get'),
	},
	me: {
		clearBookingLimits: createCalOperation('me.clearBookingLimits'),
		get: createCalOperation('me.get'),
		getBookingLimits: createCalOperation('me.getBookingLimits'),
		getOnboarding: createCalOperation('me.getOnboarding'),
		update: createCalOperation('me.update'),
		updateBookingLimits: createCalOperation('me.updateBookingLimits'),
		updateOnboarding: createCalOperation('me.updateOnboarding'),
	},
	notifications: {
		disconnectIMessage: createCalOperation('notifications.disconnectIMessage'),
		disconnectSlack: createCalOperation('notifications.disconnectSlack'),
		disconnectTelegram: createCalOperation('notifications.disconnectTelegram'),
		getIMessageConnectLink: createCalOperation(
			'notifications.getIMessageConnectLink',
		),
		getSlackConnectLink: createCalOperation(
			'notifications.getSlackConnectLink',
		),
		getTelegramConnectLink: createCalOperation(
			'notifications.getTelegramConnectLink',
		),
		listAgentChannels: createCalOperation('notifications.listAgentChannels'),
		subscribeAppPush: createCalOperation('notifications.subscribeAppPush'),
		unsubscribeAppPush: createCalOperation('notifications.unsubscribeAppPush'),
		updateAgentChannel: createCalOperation('notifications.updateAgentChannel'),
	},
	orgAttributeOptions: {
		assign: createCalOperation('orgAttributeOptions.assign'),
		create: createCalOperation('orgAttributeOptions.create'),
		delete: createCalOperation('orgAttributeOptions.delete'),
		list: createCalOperation('orgAttributeOptions.list'),
		listAssigned: createCalOperation('orgAttributeOptions.listAssigned'),
		listAssignedBySlug: createCalOperation(
			'orgAttributeOptions.listAssignedBySlug',
		),
		listAssignmentHistory: createCalOperation(
			'orgAttributeOptions.listAssignmentHistory',
		),
		listForUser: createCalOperation('orgAttributeOptions.listForUser'),
		unassign: createCalOperation('orgAttributeOptions.unassign'),
		update: createCalOperation('orgAttributeOptions.update'),
		updateAssignment: createCalOperation(
			'orgAttributeOptions.updateAssignment',
		),
	},
	orgAttributeSyncHistory: {
		list: createCalOperation('orgAttributeSyncHistory.list'),
		listForUser: createCalOperation('orgAttributeSyncHistory.listForUser'),
	},
	orgAttributes: {
		create: createCalOperation('orgAttributes.create'),
		delete: createCalOperation('orgAttributes.delete'),
		get: createCalOperation('orgAttributes.get'),
		list: createCalOperation('orgAttributes.list'),
		update: createCalOperation('orgAttributes.update'),
	},
	orgBookings: {
		block: createCalOperation('orgBookings.block'),
		list: createCalOperation('orgBookings.list'),
		report: createCalOperation('orgBookings.report'),
	},
	orgCalendarInvites: {
		get: createCalOperation('orgCalendarInvites.get'),
		update: createCalOperation('orgCalendarInvites.update'),
	},
	orgConferencing: {
		disconnect: createCalOperation('orgConferencing.disconnect'),
		getAuthUrl: createCalOperation('orgConferencing.getAuthUrl'),
		list: createCalOperation('orgConferencing.list'),
	},
	orgDelegationCredentials: {
		create: createCalOperation('orgDelegationCredentials.create'),
		delete: createCalOperation('orgDelegationCredentials.delete'),
		get: createCalOperation('orgDelegationCredentials.get'),
		list: createCalOperation('orgDelegationCredentials.list'),
		resetRotation: createCalOperation('orgDelegationCredentials.resetRotation'),
		update: createCalOperation('orgDelegationCredentials.update'),
		verify: createCalOperation('orgDelegationCredentials.verify'),
	},
	orgMemberships: {
		create: createCalOperation('orgMemberships.create'),
		delete: createCalOperation('orgMemberships.delete'),
		get: createCalOperation('orgMemberships.get'),
		list: createCalOperation('orgMemberships.list'),
		update: createCalOperation('orgMemberships.update'),
	},
	orgRolePermissions: {
		add: createCalOperation('orgRolePermissions.add'),
		list: createCalOperation('orgRolePermissions.list'),
		remove: createCalOperation('orgRolePermissions.remove'),
		removeMany: createCalOperation('orgRolePermissions.removeMany'),
		replace: createCalOperation('orgRolePermissions.replace'),
	},
	orgRoles: {
		create: createCalOperation('orgRoles.create'),
		delete: createCalOperation('orgRoles.delete'),
		get: createCalOperation('orgRoles.get'),
		list: createCalOperation('orgRoles.list'),
		update: createCalOperation('orgRoles.update'),
	},
	orgRoutingFormResponses: {
		createAndListSlots: createCalOperation(
			'orgRoutingFormResponses.createAndListSlots',
		),
		list: createCalOperation('orgRoutingFormResponses.list'),
		update: createCalOperation('orgRoutingFormResponses.update'),
	},
	orgRoutingForms: {
		list: createCalOperation('orgRoutingForms.list'),
	},
	orgSchedules: {
		list: createCalOperation('orgSchedules.list'),
	},
	orgSecondaryDomains: {
		create: createCalOperation('orgSecondaryDomains.create'),
		delete: createCalOperation('orgSecondaryDomains.delete'),
		get: createCalOperation('orgSecondaryDomains.get'),
		list: createCalOperation('orgSecondaryDomains.list'),
		verify: createCalOperation('orgSecondaryDomains.verify'),
	},
	orgTeamBookings: {
		list: createCalOperation('orgTeamBookings.list'),
		listReferences: createCalOperation('orgTeamBookings.listReferences'),
	},
	orgTeamConferencing: {
		connect: createCalOperation('orgTeamConferencing.connect'),
		disconnect: createCalOperation('orgTeamConferencing.disconnect'),
		getAuthUrl: createCalOperation('orgTeamConferencing.getAuthUrl'),
		getDefault: createCalOperation('orgTeamConferencing.getDefault'),
		list: createCalOperation('orgTeamConferencing.list'),
		setDefault: createCalOperation('orgTeamConferencing.setDefault'),
	},
	orgTeamEventTypePrivateLinks: {
		create: createCalOperation('orgTeamEventTypePrivateLinks.create'),
		delete: createCalOperation('orgTeamEventTypePrivateLinks.delete'),
		list: createCalOperation('orgTeamEventTypePrivateLinks.list'),
		update: createCalOperation('orgTeamEventTypePrivateLinks.update'),
	},
	orgTeamEventTypeSequences: {
		create: createCalOperation('orgTeamEventTypeSequences.create'),
		delete: createCalOperation('orgTeamEventTypeSequences.delete'),
		get: createCalOperation('orgTeamEventTypeSequences.get'),
		list: createCalOperation('orgTeamEventTypeSequences.list'),
		update: createCalOperation('orgTeamEventTypeSequences.update'),
	},
	orgTeamEventTypes: {
		create: createCalOperation('orgTeamEventTypes.create'),
		createBookingField: createCalOperation(
			'orgTeamEventTypes.createBookingField',
		),
		createPhoneCall: createCalOperation('orgTeamEventTypes.createPhoneCall'),
		delete: createCalOperation('orgTeamEventTypes.delete'),
		deleteBookingField: createCalOperation(
			'orgTeamEventTypes.deleteBookingField',
		),
		duplicate: createCalOperation('orgTeamEventTypes.duplicate'),
		get: createCalOperation('orgTeamEventTypes.get'),
		getCalendarInvites: createCalOperation(
			'orgTeamEventTypes.getCalendarInvites',
		),
		list: createCalOperation('orgTeamEventTypes.list'),
		listAll: createCalOperation('orgTeamEventTypes.listAll'),
		listBookingFields: createCalOperation(
			'orgTeamEventTypes.listBookingFields',
		),
		replaceBookingFields: createCalOperation(
			'orgTeamEventTypes.replaceBookingFields',
		),
		update: createCalOperation('orgTeamEventTypes.update'),
		updateBookingFields: createCalOperation(
			'orgTeamEventTypes.updateBookingFields',
		),
		updateCalendarInvites: createCalOperation(
			'orgTeamEventTypes.updateCalendarInvites',
		),
	},
	orgTeamMemberships: {
		create: createCalOperation('orgTeamMemberships.create'),
		delete: createCalOperation('orgTeamMemberships.delete'),
		get: createCalOperation('orgTeamMemberships.get'),
		list: createCalOperation('orgTeamMemberships.list'),
		update: createCalOperation('orgTeamMemberships.update'),
	},
	orgTeamRolePermissions: {
		add: createCalOperation('orgTeamRolePermissions.add'),
		list: createCalOperation('orgTeamRolePermissions.list'),
		remove: createCalOperation('orgTeamRolePermissions.remove'),
		removeMany: createCalOperation('orgTeamRolePermissions.removeMany'),
		replace: createCalOperation('orgTeamRolePermissions.replace'),
	},
	orgTeamRoles: {
		create: createCalOperation('orgTeamRoles.create'),
		delete: createCalOperation('orgTeamRoles.delete'),
		get: createCalOperation('orgTeamRoles.get'),
		list: createCalOperation('orgTeamRoles.list'),
		update: createCalOperation('orgTeamRoles.update'),
	},
	orgTeamRoutingFormResponses: {
		createAndListSlots: createCalOperation(
			'orgTeamRoutingFormResponses.createAndListSlots',
		),
		list: createCalOperation('orgTeamRoutingFormResponses.list'),
		update: createCalOperation('orgTeamRoutingFormResponses.update'),
	},
	orgTeamRoutingForms: {
		create: createCalOperation('orgTeamRoutingForms.create'),
		get: createCalOperation('orgTeamRoutingForms.get'),
		getHistory: createCalOperation('orgTeamRoutingForms.getHistory'),
		list: createCalOperation('orgTeamRoutingForms.list'),
		updateFields: createCalOperation('orgTeamRoutingForms.updateFields'),
		updateRoutes: createCalOperation('orgTeamRoutingForms.updateRoutes'),
	},
	orgTeamSchedules: {
		list: createCalOperation('orgTeamSchedules.list'),
	},
	orgTeamStripe: {
		checkConnection: createCalOperation('orgTeamStripe.checkConnection'),
		getConnectUrl: createCalOperation('orgTeamStripe.getConnectUrl'),
	},
	orgTeamUserSchedules: {
		list: createCalOperation('orgTeamUserSchedules.list'),
	},
	orgTeamVerifiedResources: {
		getEmail: createCalOperation('orgTeamVerifiedResources.getEmail'),
		getPhone: createCalOperation('orgTeamVerifiedResources.getPhone'),
		listEmails: createCalOperation('orgTeamVerifiedResources.listEmails'),
		listPhones: createCalOperation('orgTeamVerifiedResources.listPhones'),
		requestEmailCode: createCalOperation(
			'orgTeamVerifiedResources.requestEmailCode',
		),
		requestPhoneCode: createCalOperation(
			'orgTeamVerifiedResources.requestPhoneCode',
		),
		verifyEmail: createCalOperation('orgTeamVerifiedResources.verifyEmail'),
		verifyPhone: createCalOperation('orgTeamVerifiedResources.verifyPhone'),
	},
	orgTeamWorkflows: {
		create: createCalOperation('orgTeamWorkflows.create'),
		createForRoutingForms: createCalOperation(
			'orgTeamWorkflows.createForRoutingForms',
		),
		delete: createCalOperation('orgTeamWorkflows.delete'),
		deleteForRoutingForms: createCalOperation(
			'orgTeamWorkflows.deleteForRoutingForms',
		),
		get: createCalOperation('orgTeamWorkflows.get'),
		getConditionFields: createCalOperation(
			'orgTeamWorkflows.getConditionFields',
		),
		getForRoutingForms: createCalOperation(
			'orgTeamWorkflows.getForRoutingForms',
		),
		list: createCalOperation('orgTeamWorkflows.list'),
		listForRoutingForms: createCalOperation(
			'orgTeamWorkflows.listForRoutingForms',
		),
		update: createCalOperation('orgTeamWorkflows.update'),
		updateForRoutingForms: createCalOperation(
			'orgTeamWorkflows.updateForRoutingForms',
		),
	},
	orgTeams: {
		create: createCalOperation('orgTeams.create'),
		createInviteLink: createCalOperation('orgTeams.createInviteLink'),
		delete: createCalOperation('orgTeams.delete'),
		get: createCalOperation('orgTeams.get'),
		list: createCalOperation('orgTeams.list'),
		listMine: createCalOperation('orgTeams.listMine'),
		update: createCalOperation('orgTeams.update'),
	},
	orgUserBookings: {
		list: createCalOperation('orgUserBookings.list'),
	},
	orgUserConferencing: {
		list: createCalOperation('orgUserConferencing.list'),
		setDefault: createCalOperation('orgUserConferencing.setDefault'),
	},
	orgUserOutOfOffice: {
		create: createCalOperation('orgUserOutOfOffice.create'),
		delete: createCalOperation('orgUserOutOfOffice.delete'),
		list: createCalOperation('orgUserOutOfOffice.list'),
		listAll: createCalOperation('orgUserOutOfOffice.listAll'),
		update: createCalOperation('orgUserOutOfOffice.update'),
	},
	orgUserSchedules: {
		create: createCalOperation('orgUserSchedules.create'),
		delete: createCalOperation('orgUserSchedules.delete'),
		get: createCalOperation('orgUserSchedules.get'),
		list: createCalOperation('orgUserSchedules.list'),
		update: createCalOperation('orgUserSchedules.update'),
	},
	orgUsers: {
		create: createCalOperation('orgUsers.create'),
		delete: createCalOperation('orgUsers.delete'),
		list: createCalOperation('orgUsers.list'),
		update: createCalOperation('orgUsers.update'),
	},
	orgWebhooks: {
		create: createCalOperation('orgWebhooks.create'),
		delete: createCalOperation('orgWebhooks.delete'),
		get: createCalOperation('orgWebhooks.get'),
		list: createCalOperation('orgWebhooks.list'),
		update: createCalOperation('orgWebhooks.update'),
	},
	outOfOffice: {
		create: createCalOperation('outOfOffice.create'),
		delete: createCalOperation('outOfOffice.delete'),
		list: createCalOperation('outOfOffice.list'),
		update: createCalOperation('outOfOffice.update'),
	},
	routingForms: {
		calculateSlots: createCalOperation('routingForms.calculateSlots'),
	},
	schedules: {
		create: createCalOperation('schedules.create'),
		delete: createCalOperation('schedules.delete'),
		get: createCalOperation('schedules.get'),
		getDefault: createCalOperation('schedules.getDefault'),
		list: createCalOperation('schedules.list'),
		update: createCalOperation('schedules.update'),
	},
	selectedCalendars: {
		create: createCalOperation('selectedCalendars.create'),
		delete: createCalOperation('selectedCalendars.delete'),
	},
	slots: {
		deleteReservation: createCalOperation('slots.deleteReservation'),
		getReservation: createCalOperation('slots.getReservation'),
		list: createCalOperation('slots.list'),
		reserve: createCalOperation('slots.reserve'),
		updateReservation: createCalOperation('slots.updateReservation'),
	},
	stripe: {
		checkConnection: createCalOperation('stripe.checkConnection'),
		getConnectUrl: createCalOperation('stripe.getConnectUrl'),
	},
	teamBookingLimitPools: {
		create: createCalOperation('teamBookingLimitPools.create'),
		delete: createCalOperation('teamBookingLimitPools.delete'),
		list: createCalOperation('teamBookingLimitPools.list'),
		listHosts: createCalOperation('teamBookingLimitPools.listHosts'),
		removeHost: createCalOperation('teamBookingLimitPools.removeHost'),
		replaceHost: createCalOperation('teamBookingLimitPools.replaceHost'),
		update: createCalOperation('teamBookingLimitPools.update'),
		updateHost: createCalOperation('teamBookingLimitPools.updateHost'),
	},
	teamBookings: {
		list: createCalOperation('teamBookings.list'),
	},
	teamEventTypeWebhooks: {
		create: createCalOperation('teamEventTypeWebhooks.create'),
		delete: createCalOperation('teamEventTypeWebhooks.delete'),
		deleteAll: createCalOperation('teamEventTypeWebhooks.deleteAll'),
		get: createCalOperation('teamEventTypeWebhooks.get'),
		list: createCalOperation('teamEventTypeWebhooks.list'),
		update: createCalOperation('teamEventTypeWebhooks.update'),
	},
	teamEventTypes: {
		create: createCalOperation('teamEventTypes.create'),
		createBookingField: createCalOperation('teamEventTypes.createBookingField'),
		createPhoneCall: createCalOperation('teamEventTypes.createPhoneCall'),
		delete: createCalOperation('teamEventTypes.delete'),
		deleteBookingField: createCalOperation('teamEventTypes.deleteBookingField'),
		get: createCalOperation('teamEventTypes.get'),
		getCalendarInvites: createCalOperation('teamEventTypes.getCalendarInvites'),
		list: createCalOperation('teamEventTypes.list'),
		listBookingFields: createCalOperation('teamEventTypes.listBookingFields'),
		replaceBookingFields: createCalOperation(
			'teamEventTypes.replaceBookingFields',
		),
		update: createCalOperation('teamEventTypes.update'),
		updateBookingFields: createCalOperation(
			'teamEventTypes.updateBookingFields',
		),
		updateCalendarInvites: createCalOperation(
			'teamEventTypes.updateCalendarInvites',
		),
	},
	teamEvents: {
		create: createCalOperation('teamEvents.create'),
		list: createCalOperation('teamEvents.list'),
	},
	teamMemberships: {
		create: createCalOperation('teamMemberships.create'),
		delete: createCalOperation('teamMemberships.delete'),
		get: createCalOperation('teamMemberships.get'),
		list: createCalOperation('teamMemberships.list'),
		update: createCalOperation('teamMemberships.update'),
	},
	teamRoutingFormResponses: {
		createAndListSlots: createCalOperation(
			'teamRoutingFormResponses.createAndListSlots',
		),
	},
	teamSchedules: {
		list: createCalOperation('teamSchedules.list'),
	},
	teamUserOutOfOffice: {
		create: createCalOperation('teamUserOutOfOffice.create'),
		delete: createCalOperation('teamUserOutOfOffice.delete'),
		list: createCalOperation('teamUserOutOfOffice.list'),
		update: createCalOperation('teamUserOutOfOffice.update'),
	},
	teamVerifiedResources: {
		getEmail: createCalOperation('teamVerifiedResources.getEmail'),
		getPhone: createCalOperation('teamVerifiedResources.getPhone'),
		listEmails: createCalOperation('teamVerifiedResources.listEmails'),
		listPhones: createCalOperation('teamVerifiedResources.listPhones'),
		requestEmailCode: createCalOperation(
			'teamVerifiedResources.requestEmailCode',
		),
		requestPhoneCode: createCalOperation(
			'teamVerifiedResources.requestPhoneCode',
		),
		verifyEmail: createCalOperation('teamVerifiedResources.verifyEmail'),
		verifyPhone: createCalOperation('teamVerifiedResources.verifyPhone'),
	},
	teams: {
		createInviteLink: createCalOperation('teams.createInviteLink'),
		delete: createCalOperation('teams.delete'),
		get: createCalOperation('teams.get'),
		list: createCalOperation('teams.list'),
		update: createCalOperation('teams.update'),
	},
	timezones: {
		list: createCalOperation('timezones.list'),
	},
	verifiedResources: {
		getEmail: createCalOperation('verifiedResources.getEmail'),
		getPhone: createCalOperation('verifiedResources.getPhone'),
		listEmails: createCalOperation('verifiedResources.listEmails'),
		listPhones: createCalOperation('verifiedResources.listPhones'),
		requestEmailCode: createCalOperation('verifiedResources.requestEmailCode'),
		requestPhoneCode: createCalOperation('verifiedResources.requestPhoneCode'),
		verifyEmail: createCalOperation('verifiedResources.verifyEmail'),
		verifyPhone: createCalOperation('verifiedResources.verifyPhone'),
	},
	webhooks: {
		create: createCalOperation('webhooks.create'),
		delete: createCalOperation('webhooks.delete'),
		get: createCalOperation('webhooks.get'),
		list: createCalOperation('webhooks.list'),
		update: createCalOperation('webhooks.update'),
	},
	workflows: {
		create: createCalOperation('workflows.create'),
		delete: createCalOperation('workflows.delete'),
		get: createCalOperation('workflows.get'),
		getConditionFields: createCalOperation('workflows.getConditionFields'),
		list: createCalOperation('workflows.list'),
		update: createCalOperation('workflows.update'),
	},
} as const;
export const calEndpointSchemas = {
	'allowlists.get': schemaEntry('allowlists.get'),
	'allowlists.list': schemaEntry('allowlists.list'),
	'bookingAttendees.add': schemaEntry('bookingAttendees.add'),
	'bookingAttendees.get': schemaEntry('bookingAttendees.get'),
	'bookingAttendees.list': schemaEntry('bookingAttendees.list'),
	'bookingEmailVerification.checkRequired': schemaEntry(
		'bookingEmailVerification.checkRequired',
	),
	'bookingEmailVerification.sendCode': schemaEntry(
		'bookingEmailVerification.sendCode',
	),
	'bookingEmailVerification.verifyCode': schemaEntry(
		'bookingEmailVerification.verifyCode',
	),
	'bookings.addGuests': schemaEntry('bookings.addGuests'),
	'bookings.cancel': schemaEntry('bookings.cancel'),
	'bookings.confirm': schemaEntry('bookings.confirm'),
	'bookings.confirmSeats': schemaEntry('bookings.confirmSeats'),
	'bookings.create': schemaEntry('bookings.create'),
	'bookings.decline': schemaEntry('bookings.decline'),
	'bookings.declineSeats': schemaEntry('bookings.declineSeats'),
	'bookings.get': schemaEntry('bookings.get'),
	'bookings.getBySeat': schemaEntry('bookings.getBySeat'),
	'bookings.getCalendarLinks': schemaEntry('bookings.getCalendarLinks'),
	'bookings.getRoutingTrace': schemaEntry('bookings.getRoutingTrace'),
	'bookings.list': schemaEntry('bookings.list'),
	'bookings.listConferencingSessions': schemaEntry(
		'bookings.listConferencingSessions',
	),
	'bookings.listRecordings': schemaEntry('bookings.listRecordings'),
	'bookings.listReferences': schemaEntry('bookings.listReferences'),
	'bookings.listTranscripts': schemaEntry('bookings.listTranscripts'),
	'bookings.markAbsent': schemaEntry('bookings.markAbsent'),
	'bookings.reassign': schemaEntry('bookings.reassign'),
	'bookings.reassignToHost': schemaEntry('bookings.reassignToHost'),
	'bookings.requestReschedule': schemaEntry('bookings.requestReschedule'),
	'bookings.reschedule': schemaEntry('bookings.reschedule'),
	'bookings.updateLocation': schemaEntry('bookings.updateLocation'),
	'calendarEvents.get': schemaEntry('calendarEvents.get'),
	'calendarEvents.update': schemaEntry('calendarEvents.update'),
	'calendars.checkConnection': schemaEntry('calendars.checkConnection'),
	'calendars.checkIcsFeed': schemaEntry('calendars.checkIcsFeed'),
	'calendars.disconnect': schemaEntry('calendars.disconnect'),
	'calendars.getConnectUrl': schemaEntry('calendars.getConnectUrl'),
	'calendars.list': schemaEntry('calendars.list'),
	'calendars.listBusyTimes': schemaEntry('calendars.listBusyTimes'),
	'calendars.saveCredentials': schemaEntry('calendars.saveCredentials'),
	'calendars.saveIcsFeed': schemaEntry('calendars.saveIcsFeed'),
	'conferencing.connect': schemaEntry('conferencing.connect'),
	'conferencing.disconnect': schemaEntry('conferencing.disconnect'),
	'conferencing.getAuthUrl': schemaEntry('conferencing.getAuthUrl'),
	'conferencing.getDefault': schemaEntry('conferencing.getDefault'),
	'conferencing.list': schemaEntry('conferencing.list'),
	'conferencing.setDefault': schemaEntry('conferencing.setDefault'),
	'contacts.addTag': schemaEntry('contacts.addTag'),
	'contacts.create': schemaEntry('contacts.create'),
	'contacts.createTag': schemaEntry('contacts.createTag'),
	'contacts.delete': schemaEntry('contacts.delete'),
	'contacts.dismissSuggestion': schemaEntry('contacts.dismissSuggestion'),
	'contacts.getNote': schemaEntry('contacts.getNote'),
	'contacts.list': schemaEntry('contacts.list'),
	'contacts.listMeetings': schemaEntry('contacts.listMeetings'),
	'contacts.listSuggestions': schemaEntry('contacts.listSuggestions'),
	'contacts.listTags': schemaEntry('contacts.listTags'),
	'contacts.removeTag': schemaEntry('contacts.removeTag'),
	'contacts.update': schemaEntry('contacts.update'),
	'credits.charge': schemaEntry('credits.charge'),
	'credits.getAvailable': schemaEntry('credits.getAvailable'),
	'destinationCalendars.update': schemaEntry('destinationCalendars.update'),
	'discover.bookBusiness': schemaEntry('discover.bookBusiness'),
	'discover.callBusiness': schemaEntry('discover.callBusiness'),
	'discover.getListings': schemaEntry('discover.getListings'),
	'discover.listFavorites': schemaEntry('discover.listFavorites'),
	'discover.requestService': schemaEntry('discover.requestService'),
	'discover.search': schemaEntry('discover.search'),
	'eventTypePrivateLinks.create': schemaEntry('eventTypePrivateLinks.create'),
	'eventTypePrivateLinks.delete': schemaEntry('eventTypePrivateLinks.delete'),
	'eventTypePrivateLinks.list': schemaEntry('eventTypePrivateLinks.list'),
	'eventTypePrivateLinks.update': schemaEntry('eventTypePrivateLinks.update'),
	'eventTypeSequences.book': schemaEntry('eventTypeSequences.book'),
	'eventTypeSequences.get': schemaEntry('eventTypeSequences.get'),
	'eventTypeSequences.listSlots': schemaEntry('eventTypeSequences.listSlots'),
	'eventTypeWebhooks.create': schemaEntry('eventTypeWebhooks.create'),
	'eventTypeWebhooks.delete': schemaEntry('eventTypeWebhooks.delete'),
	'eventTypeWebhooks.deleteAll': schemaEntry('eventTypeWebhooks.deleteAll'),
	'eventTypeWebhooks.get': schemaEntry('eventTypeWebhooks.get'),
	'eventTypeWebhooks.list': schemaEntry('eventTypeWebhooks.list'),
	'eventTypeWebhooks.update': schemaEntry('eventTypeWebhooks.update'),
	'eventTypes.create': schemaEntry('eventTypes.create'),
	'eventTypes.createBookingField': schemaEntry('eventTypes.createBookingField'),
	'eventTypes.delete': schemaEntry('eventTypes.delete'),
	'eventTypes.deleteBookingField': schemaEntry('eventTypes.deleteBookingField'),
	'eventTypes.get': schemaEntry('eventTypes.get'),
	'eventTypes.getCalendarInvites': schemaEntry('eventTypes.getCalendarInvites'),
	'eventTypes.getCrmSyncErrors': schemaEntry('eventTypes.getCrmSyncErrors'),
	'eventTypes.getHistory': schemaEntry('eventTypes.getHistory'),
	'eventTypes.getSchedulingConfig': schemaEntry(
		'eventTypes.getSchedulingConfig',
	),
	'eventTypes.list': schemaEntry('eventTypes.list'),
	'eventTypes.listBookingFields': schemaEntry('eventTypes.listBookingFields'),
	'eventTypes.replaceBookingFields': schemaEntry(
		'eventTypes.replaceBookingFields',
	),
	'eventTypes.update': schemaEntry('eventTypes.update'),
	'eventTypes.updateBookingFields': schemaEntry(
		'eventTypes.updateBookingFields',
	),
	'eventTypes.updateCalendarInvites': schemaEntry(
		'eventTypes.updateCalendarInvites',
	),
	'events.approveAllRegistrations': schemaEntry(
		'events.approveAllRegistrations',
	),
	'events.approveRegistration': schemaEntry('events.approveRegistration'),
	'events.cancel': schemaEntry('events.cancel'),
	'events.cancelMessage': schemaEntry('events.cancelMessage'),
	'events.checkIn': schemaEntry('events.checkIn'),
	'events.checkInByToken': schemaEntry('events.checkInByToken'),
	'events.countRegistrations': schemaEntry('events.countRegistrations'),
	'events.create': schemaEntry('events.create'),
	'events.createLocation': schemaEntry('events.createLocation'),
	'events.declineRegistration': schemaEntry('events.declineRegistration'),
	'events.delete': schemaEntry('events.delete'),
	'events.deleteCoverImage': schemaEntry('events.deleteCoverImage'),
	'events.deleteLocation': schemaEntry('events.deleteLocation'),
	'events.get': schemaEntry('events.get'),
	'events.getCoordinates': schemaEntry('events.getCoordinates'),
	'events.invite': schemaEntry('events.invite'),
	'events.inviteCoHost': schemaEntry('events.inviteCoHost'),
	'events.list': schemaEntry('events.list'),
	'events.listCoHosts': schemaEntry('events.listCoHosts'),
	'events.listHostCandidates': schemaEntry('events.listHostCandidates'),
	'events.listLocations': schemaEntry('events.listLocations'),
	'events.listMessages': schemaEntry('events.listMessages'),
	'events.listRegistrations': schemaEntry('events.listRegistrations'),
	'events.publish': schemaEntry('events.publish'),
	'events.removeCoHost': schemaEntry('events.removeCoHost'),
	'events.reorderCoHosts': schemaEntry('events.reorderCoHosts'),
	'events.sendMessage': schemaEntry('events.sendMessage'),
	'events.undoCheckIn': schemaEntry('events.undoCheckIn'),
	'events.update': schemaEntry('events.update'),
	'events.updateCoordinates': schemaEntry('events.updateCoordinates'),
	'events.updateLocation': schemaEntry('events.updateLocation'),
	'events.uploadCoverImage': schemaEntry('events.uploadCoverImage'),
	'events.uploadPersonAvatar': schemaEntry('events.uploadPersonAvatar'),
	'feedback.report': schemaEntry('feedback.report'),
	'insights.getAverageBookingDuration': schemaEntry(
		'insights.getAverageBookingDuration',
	),
	'insights.getBookingKpis': schemaEntry('insights.getBookingKpis'),
	'insights.getBookingLimitUsage': schemaEntry('insights.getBookingLimitUsage'),
	'insights.getBookingTrends': schemaEntry('insights.getBookingTrends'),
	'insights.getRoutingTrends': schemaEntry('insights.getRoutingTrends'),
	'insights.listBookingMembers': schemaEntry('insights.listBookingMembers'),
	'insights.listFailedBookingsByField': schemaEntry(
		'insights.listFailedBookingsByField',
	),
	'insights.listFormFieldOptions': schemaEntry('insights.listFormFieldOptions'),
	'insights.listFormResponseHeaders': schemaEntry(
		'insights.listFormResponseHeaders',
	),
	'insights.listFormResponses': schemaEntry('insights.listFormResponses'),
	'insights.listFormsByStatus': schemaEntry('insights.listFormsByStatus'),
	'links.delete': schemaEntry('links.delete'),
	'links.get': schemaEntry('links.get'),
	'me.clearBookingLimits': schemaEntry('me.clearBookingLimits'),
	'me.get': schemaEntry('me.get'),
	'me.getBookingLimits': schemaEntry('me.getBookingLimits'),
	'me.getOnboarding': schemaEntry('me.getOnboarding'),
	'me.update': schemaEntry('me.update'),
	'me.updateBookingLimits': schemaEntry('me.updateBookingLimits'),
	'me.updateOnboarding': schemaEntry('me.updateOnboarding'),
	'notifications.disconnectIMessage': schemaEntry(
		'notifications.disconnectIMessage',
	),
	'notifications.disconnectSlack': schemaEntry('notifications.disconnectSlack'),
	'notifications.disconnectTelegram': schemaEntry(
		'notifications.disconnectTelegram',
	),
	'notifications.getIMessageConnectLink': schemaEntry(
		'notifications.getIMessageConnectLink',
	),
	'notifications.getSlackConnectLink': schemaEntry(
		'notifications.getSlackConnectLink',
	),
	'notifications.getTelegramConnectLink': schemaEntry(
		'notifications.getTelegramConnectLink',
	),
	'notifications.listAgentChannels': schemaEntry(
		'notifications.listAgentChannels',
	),
	'notifications.subscribeAppPush': schemaEntry(
		'notifications.subscribeAppPush',
	),
	'notifications.unsubscribeAppPush': schemaEntry(
		'notifications.unsubscribeAppPush',
	),
	'notifications.updateAgentChannel': schemaEntry(
		'notifications.updateAgentChannel',
	),
	'orgAttributeOptions.assign': schemaEntry('orgAttributeOptions.assign'),
	'orgAttributeOptions.create': schemaEntry('orgAttributeOptions.create'),
	'orgAttributeOptions.delete': schemaEntry('orgAttributeOptions.delete'),
	'orgAttributeOptions.list': schemaEntry('orgAttributeOptions.list'),
	'orgAttributeOptions.listAssigned': schemaEntry(
		'orgAttributeOptions.listAssigned',
	),
	'orgAttributeOptions.listAssignedBySlug': schemaEntry(
		'orgAttributeOptions.listAssignedBySlug',
	),
	'orgAttributeOptions.listAssignmentHistory': schemaEntry(
		'orgAttributeOptions.listAssignmentHistory',
	),
	'orgAttributeOptions.listForUser': schemaEntry(
		'orgAttributeOptions.listForUser',
	),
	'orgAttributeOptions.unassign': schemaEntry('orgAttributeOptions.unassign'),
	'orgAttributeOptions.update': schemaEntry('orgAttributeOptions.update'),
	'orgAttributeOptions.updateAssignment': schemaEntry(
		'orgAttributeOptions.updateAssignment',
	),
	'orgAttributeSyncHistory.list': schemaEntry('orgAttributeSyncHistory.list'),
	'orgAttributeSyncHistory.listForUser': schemaEntry(
		'orgAttributeSyncHistory.listForUser',
	),
	'orgAttributes.create': schemaEntry('orgAttributes.create'),
	'orgAttributes.delete': schemaEntry('orgAttributes.delete'),
	'orgAttributes.get': schemaEntry('orgAttributes.get'),
	'orgAttributes.list': schemaEntry('orgAttributes.list'),
	'orgAttributes.update': schemaEntry('orgAttributes.update'),
	'orgBookings.block': schemaEntry('orgBookings.block'),
	'orgBookings.list': schemaEntry('orgBookings.list'),
	'orgBookings.report': schemaEntry('orgBookings.report'),
	'orgCalendarInvites.get': schemaEntry('orgCalendarInvites.get'),
	'orgCalendarInvites.update': schemaEntry('orgCalendarInvites.update'),
	'orgConferencing.disconnect': schemaEntry('orgConferencing.disconnect'),
	'orgConferencing.getAuthUrl': schemaEntry('orgConferencing.getAuthUrl'),
	'orgConferencing.list': schemaEntry('orgConferencing.list'),
	'orgDelegationCredentials.create': schemaEntry(
		'orgDelegationCredentials.create',
	),
	'orgDelegationCredentials.delete': schemaEntry(
		'orgDelegationCredentials.delete',
	),
	'orgDelegationCredentials.get': schemaEntry('orgDelegationCredentials.get'),
	'orgDelegationCredentials.list': schemaEntry('orgDelegationCredentials.list'),
	'orgDelegationCredentials.resetRotation': schemaEntry(
		'orgDelegationCredentials.resetRotation',
	),
	'orgDelegationCredentials.update': schemaEntry(
		'orgDelegationCredentials.update',
	),
	'orgDelegationCredentials.verify': schemaEntry(
		'orgDelegationCredentials.verify',
	),
	'orgMemberships.create': schemaEntry('orgMemberships.create'),
	'orgMemberships.delete': schemaEntry('orgMemberships.delete'),
	'orgMemberships.get': schemaEntry('orgMemberships.get'),
	'orgMemberships.list': schemaEntry('orgMemberships.list'),
	'orgMemberships.update': schemaEntry('orgMemberships.update'),
	'orgRolePermissions.add': schemaEntry('orgRolePermissions.add'),
	'orgRolePermissions.list': schemaEntry('orgRolePermissions.list'),
	'orgRolePermissions.remove': schemaEntry('orgRolePermissions.remove'),
	'orgRolePermissions.removeMany': schemaEntry('orgRolePermissions.removeMany'),
	'orgRolePermissions.replace': schemaEntry('orgRolePermissions.replace'),
	'orgRoles.create': schemaEntry('orgRoles.create'),
	'orgRoles.delete': schemaEntry('orgRoles.delete'),
	'orgRoles.get': schemaEntry('orgRoles.get'),
	'orgRoles.list': schemaEntry('orgRoles.list'),
	'orgRoles.update': schemaEntry('orgRoles.update'),
	'orgRoutingFormResponses.createAndListSlots': schemaEntry(
		'orgRoutingFormResponses.createAndListSlots',
	),
	'orgRoutingFormResponses.list': schemaEntry('orgRoutingFormResponses.list'),
	'orgRoutingFormResponses.update': schemaEntry(
		'orgRoutingFormResponses.update',
	),
	'orgRoutingForms.list': schemaEntry('orgRoutingForms.list'),
	'orgSchedules.list': schemaEntry('orgSchedules.list'),
	'orgSecondaryDomains.create': schemaEntry('orgSecondaryDomains.create'),
	'orgSecondaryDomains.delete': schemaEntry('orgSecondaryDomains.delete'),
	'orgSecondaryDomains.get': schemaEntry('orgSecondaryDomains.get'),
	'orgSecondaryDomains.list': schemaEntry('orgSecondaryDomains.list'),
	'orgSecondaryDomains.verify': schemaEntry('orgSecondaryDomains.verify'),
	'orgTeamBookings.list': schemaEntry('orgTeamBookings.list'),
	'orgTeamBookings.listReferences': schemaEntry(
		'orgTeamBookings.listReferences',
	),
	'orgTeamConferencing.connect': schemaEntry('orgTeamConferencing.connect'),
	'orgTeamConferencing.disconnect': schemaEntry(
		'orgTeamConferencing.disconnect',
	),
	'orgTeamConferencing.getAuthUrl': schemaEntry(
		'orgTeamConferencing.getAuthUrl',
	),
	'orgTeamConferencing.getDefault': schemaEntry(
		'orgTeamConferencing.getDefault',
	),
	'orgTeamConferencing.list': schemaEntry('orgTeamConferencing.list'),
	'orgTeamConferencing.setDefault': schemaEntry(
		'orgTeamConferencing.setDefault',
	),
	'orgTeamEventTypePrivateLinks.create': schemaEntry(
		'orgTeamEventTypePrivateLinks.create',
	),
	'orgTeamEventTypePrivateLinks.delete': schemaEntry(
		'orgTeamEventTypePrivateLinks.delete',
	),
	'orgTeamEventTypePrivateLinks.list': schemaEntry(
		'orgTeamEventTypePrivateLinks.list',
	),
	'orgTeamEventTypePrivateLinks.update': schemaEntry(
		'orgTeamEventTypePrivateLinks.update',
	),
	'orgTeamEventTypeSequences.create': schemaEntry(
		'orgTeamEventTypeSequences.create',
	),
	'orgTeamEventTypeSequences.delete': schemaEntry(
		'orgTeamEventTypeSequences.delete',
	),
	'orgTeamEventTypeSequences.get': schemaEntry('orgTeamEventTypeSequences.get'),
	'orgTeamEventTypeSequences.list': schemaEntry(
		'orgTeamEventTypeSequences.list',
	),
	'orgTeamEventTypeSequences.update': schemaEntry(
		'orgTeamEventTypeSequences.update',
	),
	'orgTeamEventTypes.create': schemaEntry('orgTeamEventTypes.create'),
	'orgTeamEventTypes.createBookingField': schemaEntry(
		'orgTeamEventTypes.createBookingField',
	),
	'orgTeamEventTypes.createPhoneCall': schemaEntry(
		'orgTeamEventTypes.createPhoneCall',
	),
	'orgTeamEventTypes.delete': schemaEntry('orgTeamEventTypes.delete'),
	'orgTeamEventTypes.deleteBookingField': schemaEntry(
		'orgTeamEventTypes.deleteBookingField',
	),
	'orgTeamEventTypes.duplicate': schemaEntry('orgTeamEventTypes.duplicate'),
	'orgTeamEventTypes.get': schemaEntry('orgTeamEventTypes.get'),
	'orgTeamEventTypes.getCalendarInvites': schemaEntry(
		'orgTeamEventTypes.getCalendarInvites',
	),
	'orgTeamEventTypes.list': schemaEntry('orgTeamEventTypes.list'),
	'orgTeamEventTypes.listAll': schemaEntry('orgTeamEventTypes.listAll'),
	'orgTeamEventTypes.listBookingFields': schemaEntry(
		'orgTeamEventTypes.listBookingFields',
	),
	'orgTeamEventTypes.replaceBookingFields': schemaEntry(
		'orgTeamEventTypes.replaceBookingFields',
	),
	'orgTeamEventTypes.update': schemaEntry('orgTeamEventTypes.update'),
	'orgTeamEventTypes.updateBookingFields': schemaEntry(
		'orgTeamEventTypes.updateBookingFields',
	),
	'orgTeamEventTypes.updateCalendarInvites': schemaEntry(
		'orgTeamEventTypes.updateCalendarInvites',
	),
	'orgTeamMemberships.create': schemaEntry('orgTeamMemberships.create'),
	'orgTeamMemberships.delete': schemaEntry('orgTeamMemberships.delete'),
	'orgTeamMemberships.get': schemaEntry('orgTeamMemberships.get'),
	'orgTeamMemberships.list': schemaEntry('orgTeamMemberships.list'),
	'orgTeamMemberships.update': schemaEntry('orgTeamMemberships.update'),
	'orgTeamRolePermissions.add': schemaEntry('orgTeamRolePermissions.add'),
	'orgTeamRolePermissions.list': schemaEntry('orgTeamRolePermissions.list'),
	'orgTeamRolePermissions.remove': schemaEntry('orgTeamRolePermissions.remove'),
	'orgTeamRolePermissions.removeMany': schemaEntry(
		'orgTeamRolePermissions.removeMany',
	),
	'orgTeamRolePermissions.replace': schemaEntry(
		'orgTeamRolePermissions.replace',
	),
	'orgTeamRoles.create': schemaEntry('orgTeamRoles.create'),
	'orgTeamRoles.delete': schemaEntry('orgTeamRoles.delete'),
	'orgTeamRoles.get': schemaEntry('orgTeamRoles.get'),
	'orgTeamRoles.list': schemaEntry('orgTeamRoles.list'),
	'orgTeamRoles.update': schemaEntry('orgTeamRoles.update'),
	'orgTeamRoutingFormResponses.createAndListSlots': schemaEntry(
		'orgTeamRoutingFormResponses.createAndListSlots',
	),
	'orgTeamRoutingFormResponses.list': schemaEntry(
		'orgTeamRoutingFormResponses.list',
	),
	'orgTeamRoutingFormResponses.update': schemaEntry(
		'orgTeamRoutingFormResponses.update',
	),
	'orgTeamRoutingForms.create': schemaEntry('orgTeamRoutingForms.create'),
	'orgTeamRoutingForms.get': schemaEntry('orgTeamRoutingForms.get'),
	'orgTeamRoutingForms.getHistory': schemaEntry(
		'orgTeamRoutingForms.getHistory',
	),
	'orgTeamRoutingForms.list': schemaEntry('orgTeamRoutingForms.list'),
	'orgTeamRoutingForms.updateFields': schemaEntry(
		'orgTeamRoutingForms.updateFields',
	),
	'orgTeamRoutingForms.updateRoutes': schemaEntry(
		'orgTeamRoutingForms.updateRoutes',
	),
	'orgTeamSchedules.list': schemaEntry('orgTeamSchedules.list'),
	'orgTeamStripe.checkConnection': schemaEntry('orgTeamStripe.checkConnection'),
	'orgTeamStripe.getConnectUrl': schemaEntry('orgTeamStripe.getConnectUrl'),
	'orgTeamUserSchedules.list': schemaEntry('orgTeamUserSchedules.list'),
	'orgTeamVerifiedResources.getEmail': schemaEntry(
		'orgTeamVerifiedResources.getEmail',
	),
	'orgTeamVerifiedResources.getPhone': schemaEntry(
		'orgTeamVerifiedResources.getPhone',
	),
	'orgTeamVerifiedResources.listEmails': schemaEntry(
		'orgTeamVerifiedResources.listEmails',
	),
	'orgTeamVerifiedResources.listPhones': schemaEntry(
		'orgTeamVerifiedResources.listPhones',
	),
	'orgTeamVerifiedResources.requestEmailCode': schemaEntry(
		'orgTeamVerifiedResources.requestEmailCode',
	),
	'orgTeamVerifiedResources.requestPhoneCode': schemaEntry(
		'orgTeamVerifiedResources.requestPhoneCode',
	),
	'orgTeamVerifiedResources.verifyEmail': schemaEntry(
		'orgTeamVerifiedResources.verifyEmail',
	),
	'orgTeamVerifiedResources.verifyPhone': schemaEntry(
		'orgTeamVerifiedResources.verifyPhone',
	),
	'orgTeamWorkflows.create': schemaEntry('orgTeamWorkflows.create'),
	'orgTeamWorkflows.createForRoutingForms': schemaEntry(
		'orgTeamWorkflows.createForRoutingForms',
	),
	'orgTeamWorkflows.delete': schemaEntry('orgTeamWorkflows.delete'),
	'orgTeamWorkflows.deleteForRoutingForms': schemaEntry(
		'orgTeamWorkflows.deleteForRoutingForms',
	),
	'orgTeamWorkflows.get': schemaEntry('orgTeamWorkflows.get'),
	'orgTeamWorkflows.getConditionFields': schemaEntry(
		'orgTeamWorkflows.getConditionFields',
	),
	'orgTeamWorkflows.getForRoutingForms': schemaEntry(
		'orgTeamWorkflows.getForRoutingForms',
	),
	'orgTeamWorkflows.list': schemaEntry('orgTeamWorkflows.list'),
	'orgTeamWorkflows.listForRoutingForms': schemaEntry(
		'orgTeamWorkflows.listForRoutingForms',
	),
	'orgTeamWorkflows.update': schemaEntry('orgTeamWorkflows.update'),
	'orgTeamWorkflows.updateForRoutingForms': schemaEntry(
		'orgTeamWorkflows.updateForRoutingForms',
	),
	'orgTeams.create': schemaEntry('orgTeams.create'),
	'orgTeams.createInviteLink': schemaEntry('orgTeams.createInviteLink'),
	'orgTeams.delete': schemaEntry('orgTeams.delete'),
	'orgTeams.get': schemaEntry('orgTeams.get'),
	'orgTeams.list': schemaEntry('orgTeams.list'),
	'orgTeams.listMine': schemaEntry('orgTeams.listMine'),
	'orgTeams.update': schemaEntry('orgTeams.update'),
	'orgUserBookings.list': schemaEntry('orgUserBookings.list'),
	'orgUserConferencing.list': schemaEntry('orgUserConferencing.list'),
	'orgUserConferencing.setDefault': schemaEntry(
		'orgUserConferencing.setDefault',
	),
	'orgUserOutOfOffice.create': schemaEntry('orgUserOutOfOffice.create'),
	'orgUserOutOfOffice.delete': schemaEntry('orgUserOutOfOffice.delete'),
	'orgUserOutOfOffice.list': schemaEntry('orgUserOutOfOffice.list'),
	'orgUserOutOfOffice.listAll': schemaEntry('orgUserOutOfOffice.listAll'),
	'orgUserOutOfOffice.update': schemaEntry('orgUserOutOfOffice.update'),
	'orgUserSchedules.create': schemaEntry('orgUserSchedules.create'),
	'orgUserSchedules.delete': schemaEntry('orgUserSchedules.delete'),
	'orgUserSchedules.get': schemaEntry('orgUserSchedules.get'),
	'orgUserSchedules.list': schemaEntry('orgUserSchedules.list'),
	'orgUserSchedules.update': schemaEntry('orgUserSchedules.update'),
	'orgUsers.create': schemaEntry('orgUsers.create'),
	'orgUsers.delete': schemaEntry('orgUsers.delete'),
	'orgUsers.list': schemaEntry('orgUsers.list'),
	'orgUsers.update': schemaEntry('orgUsers.update'),
	'orgWebhooks.create': schemaEntry('orgWebhooks.create'),
	'orgWebhooks.delete': schemaEntry('orgWebhooks.delete'),
	'orgWebhooks.get': schemaEntry('orgWebhooks.get'),
	'orgWebhooks.list': schemaEntry('orgWebhooks.list'),
	'orgWebhooks.update': schemaEntry('orgWebhooks.update'),
	'outOfOffice.create': schemaEntry('outOfOffice.create'),
	'outOfOffice.delete': schemaEntry('outOfOffice.delete'),
	'outOfOffice.list': schemaEntry('outOfOffice.list'),
	'outOfOffice.update': schemaEntry('outOfOffice.update'),
	'routingForms.calculateSlots': schemaEntry('routingForms.calculateSlots'),
	'schedules.create': schemaEntry('schedules.create'),
	'schedules.delete': schemaEntry('schedules.delete'),
	'schedules.get': schemaEntry('schedules.get'),
	'schedules.getDefault': schemaEntry('schedules.getDefault'),
	'schedules.list': schemaEntry('schedules.list'),
	'schedules.update': schemaEntry('schedules.update'),
	'selectedCalendars.create': schemaEntry('selectedCalendars.create'),
	'selectedCalendars.delete': schemaEntry('selectedCalendars.delete'),
	'slots.deleteReservation': schemaEntry('slots.deleteReservation'),
	'slots.getReservation': schemaEntry('slots.getReservation'),
	'slots.list': schemaEntry('slots.list'),
	'slots.reserve': schemaEntry('slots.reserve'),
	'slots.updateReservation': schemaEntry('slots.updateReservation'),
	'stripe.checkConnection': schemaEntry('stripe.checkConnection'),
	'stripe.getConnectUrl': schemaEntry('stripe.getConnectUrl'),
	'teamBookingLimitPools.create': schemaEntry('teamBookingLimitPools.create'),
	'teamBookingLimitPools.delete': schemaEntry('teamBookingLimitPools.delete'),
	'teamBookingLimitPools.list': schemaEntry('teamBookingLimitPools.list'),
	'teamBookingLimitPools.listHosts': schemaEntry(
		'teamBookingLimitPools.listHosts',
	),
	'teamBookingLimitPools.removeHost': schemaEntry(
		'teamBookingLimitPools.removeHost',
	),
	'teamBookingLimitPools.replaceHost': schemaEntry(
		'teamBookingLimitPools.replaceHost',
	),
	'teamBookingLimitPools.update': schemaEntry('teamBookingLimitPools.update'),
	'teamBookingLimitPools.updateHost': schemaEntry(
		'teamBookingLimitPools.updateHost',
	),
	'teamBookings.list': schemaEntry('teamBookings.list'),
	'teamEventTypeWebhooks.create': schemaEntry('teamEventTypeWebhooks.create'),
	'teamEventTypeWebhooks.delete': schemaEntry('teamEventTypeWebhooks.delete'),
	'teamEventTypeWebhooks.deleteAll': schemaEntry(
		'teamEventTypeWebhooks.deleteAll',
	),
	'teamEventTypeWebhooks.get': schemaEntry('teamEventTypeWebhooks.get'),
	'teamEventTypeWebhooks.list': schemaEntry('teamEventTypeWebhooks.list'),
	'teamEventTypeWebhooks.update': schemaEntry('teamEventTypeWebhooks.update'),
	'teamEventTypes.create': schemaEntry('teamEventTypes.create'),
	'teamEventTypes.createBookingField': schemaEntry(
		'teamEventTypes.createBookingField',
	),
	'teamEventTypes.createPhoneCall': schemaEntry(
		'teamEventTypes.createPhoneCall',
	),
	'teamEventTypes.delete': schemaEntry('teamEventTypes.delete'),
	'teamEventTypes.deleteBookingField': schemaEntry(
		'teamEventTypes.deleteBookingField',
	),
	'teamEventTypes.get': schemaEntry('teamEventTypes.get'),
	'teamEventTypes.getCalendarInvites': schemaEntry(
		'teamEventTypes.getCalendarInvites',
	),
	'teamEventTypes.list': schemaEntry('teamEventTypes.list'),
	'teamEventTypes.listBookingFields': schemaEntry(
		'teamEventTypes.listBookingFields',
	),
	'teamEventTypes.replaceBookingFields': schemaEntry(
		'teamEventTypes.replaceBookingFields',
	),
	'teamEventTypes.update': schemaEntry('teamEventTypes.update'),
	'teamEventTypes.updateBookingFields': schemaEntry(
		'teamEventTypes.updateBookingFields',
	),
	'teamEventTypes.updateCalendarInvites': schemaEntry(
		'teamEventTypes.updateCalendarInvites',
	),
	'teamEvents.create': schemaEntry('teamEvents.create'),
	'teamEvents.list': schemaEntry('teamEvents.list'),
	'teamMemberships.create': schemaEntry('teamMemberships.create'),
	'teamMemberships.delete': schemaEntry('teamMemberships.delete'),
	'teamMemberships.get': schemaEntry('teamMemberships.get'),
	'teamMemberships.list': schemaEntry('teamMemberships.list'),
	'teamMemberships.update': schemaEntry('teamMemberships.update'),
	'teamRoutingFormResponses.createAndListSlots': schemaEntry(
		'teamRoutingFormResponses.createAndListSlots',
	),
	'teamSchedules.list': schemaEntry('teamSchedules.list'),
	'teamUserOutOfOffice.create': schemaEntry('teamUserOutOfOffice.create'),
	'teamUserOutOfOffice.delete': schemaEntry('teamUserOutOfOffice.delete'),
	'teamUserOutOfOffice.list': schemaEntry('teamUserOutOfOffice.list'),
	'teamUserOutOfOffice.update': schemaEntry('teamUserOutOfOffice.update'),
	'teamVerifiedResources.getEmail': schemaEntry(
		'teamVerifiedResources.getEmail',
	),
	'teamVerifiedResources.getPhone': schemaEntry(
		'teamVerifiedResources.getPhone',
	),
	'teamVerifiedResources.listEmails': schemaEntry(
		'teamVerifiedResources.listEmails',
	),
	'teamVerifiedResources.listPhones': schemaEntry(
		'teamVerifiedResources.listPhones',
	),
	'teamVerifiedResources.requestEmailCode': schemaEntry(
		'teamVerifiedResources.requestEmailCode',
	),
	'teamVerifiedResources.requestPhoneCode': schemaEntry(
		'teamVerifiedResources.requestPhoneCode',
	),
	'teamVerifiedResources.verifyEmail': schemaEntry(
		'teamVerifiedResources.verifyEmail',
	),
	'teamVerifiedResources.verifyPhone': schemaEntry(
		'teamVerifiedResources.verifyPhone',
	),
	'teams.createInviteLink': schemaEntry('teams.createInviteLink'),
	'teams.delete': schemaEntry('teams.delete'),
	'teams.get': schemaEntry('teams.get'),
	'teams.list': schemaEntry('teams.list'),
	'teams.update': schemaEntry('teams.update'),
	'timezones.list': schemaEntry('timezones.list'),
	'verifiedResources.getEmail': schemaEntry('verifiedResources.getEmail'),
	'verifiedResources.getPhone': schemaEntry('verifiedResources.getPhone'),
	'verifiedResources.listEmails': schemaEntry('verifiedResources.listEmails'),
	'verifiedResources.listPhones': schemaEntry('verifiedResources.listPhones'),
	'verifiedResources.requestEmailCode': schemaEntry(
		'verifiedResources.requestEmailCode',
	),
	'verifiedResources.requestPhoneCode': schemaEntry(
		'verifiedResources.requestPhoneCode',
	),
	'verifiedResources.verifyEmail': schemaEntry('verifiedResources.verifyEmail'),
	'verifiedResources.verifyPhone': schemaEntry('verifiedResources.verifyPhone'),
	'webhooks.create': schemaEntry('webhooks.create'),
	'webhooks.delete': schemaEntry('webhooks.delete'),
	'webhooks.get': schemaEntry('webhooks.get'),
	'webhooks.list': schemaEntry('webhooks.list'),
	'webhooks.update': schemaEntry('webhooks.update'),
	'workflows.create': schemaEntry('workflows.create'),
	'workflows.delete': schemaEntry('workflows.delete'),
	'workflows.get': schemaEntry('workflows.get'),
	'workflows.getConditionFields': schemaEntry('workflows.getConditionFields'),
	'workflows.list': schemaEntry('workflows.list'),
	'workflows.update': schemaEntry('workflows.update'),
} satisfies RequiredPluginEndpointSchemas<typeof calEndpointsNested>;
export const calEndpointMeta = {
	'allowlists.get': {
		description: 'Get the Cal.com IP allowlist of one service.',
		riskLevel: 'read',
	},
	'allowlists.list': {
		description:
			'Get the Cal.com IP allowlists. Returns the IPv4 ranges Cal.com sends traffic from and receives traffic on, keyed by service. Poll this endpoint instead of hard-coding addresses, because they can change.',
		riskLevel: 'read',
	},
	'bookingAttendees.add': {
		description: 'Add an attendee and send their booking invitation.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookingAttendees.get': {
		description:
			'Get a specific attendee for a booking. Retrieve a specific attendee by their ID for a booking identified by its UID.',
		riskLevel: 'read',
	},
	'bookingAttendees.list': {
		description:
			'Get all attendees for a booking. Retrieve all attendees for a specific booking by its UID.',
		riskLevel: 'read',
	},
	'bookingEmailVerification.checkRequired': {
		description:
			'Check if email verification is required. Checks whether email verification is required for the given email. Returns true if verification is needed.',
		riskLevel: 'read',
	},
	'bookingEmailVerification.sendCode': {
		description:
			'Email a one-time verification code to the address making a booking.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookingEmailVerification.verifyCode': {
		description:
			'Verify email with code. Verifies an email address using the one-time code that was previously sent.',
		riskLevel: 'write',
	},
	'bookings.addGuests': {
		description: 'Add guests to a booking and send their invitations.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.cancel': {
		description: 'Cancel a booking or recurrence and notify its participants.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.confirm': {
		description:
			'Confirm a pending booking and send the confirmation to its attendees.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.confirmSeats': {
		description: 'Confirm waiting seats and email their attendees.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.create': {
		description:
			'Create a regular, recurring, seated or instant booking and notify participants as configured.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.decline': {
		description: 'Decline a booking request and notify the attendee.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.declineSeats': {
		description: 'Decline seats and email the affected attendees.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.get': { description: 'Get a booking.', riskLevel: 'read' },
	'bookings.getBySeat': {
		description:
			'Get a booking by seat UID. Get a seated booking by its seat reference UID. This is useful when you have a seatUid from a seated booking and want to retrieve the full booking details.',
		riskLevel: 'read',
	},
	'bookings.getCalendarLinks': {
		description:
			"Get 'Add to Calendar' links for a booking. Retrieve calendar links for a booking that can be used to add the event to various calendar services. Returns links for Google Calendar, Microsoft Office, Microsoft Outlook, and a downloadable ICS file.",
		riskLevel: 'read',
	},
	'bookings.getRoutingTrace': {
		description:
			'Get the routing trace for a booking. Retrieve the step-by-step routing trace for a booking identified by its UID. Shows how the booking was routed through routing forms, CRM lookups, and host selection logic.',
		riskLevel: 'read',
	},
	'bookings.list': {
		description:
			'List bookings using filters and cursor pagination, or use take and skip with the legacy API version.',
		riskLevel: 'read',
	},
	'bookings.listConferencingSessions': {
		description: 'List the video meeting sessions of a booking.',
		riskLevel: 'read',
	},
	'bookings.listRecordings': {
		description: 'Get all the recordings for the booking.',
		riskLevel: 'read',
	},
	'bookings.listReferences': {
		description: 'Get booking references.',
		riskLevel: 'read',
	},
	'bookings.listTranscripts': {
		description:
			'Get Cal Video real time transcript download links for the booking.',
		riskLevel: 'read',
	},
	'bookings.markAbsent': {
		description:
			'Mark the host or attendees as absent and trigger configured no-show workflows.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.reassign': {
		description: 'Reassign the booking and notify the affected hosts.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.reassignToHost': {
		description:
			'Assign the booking to a specified host and notify the affected hosts.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.requestReschedule': {
		description:
			'Cancel the booking and email the attendee a link to choose a new time.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.reschedule': {
		description:
			'Move a booking or seat to a new time and notify the participants.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'bookings.updateLocation': {
		description:
			'Change the booking location and send the updated calendar invitation.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'calendarEvents.get': {
		description:
			'Get meeting details from calendar. Returns detailed information about a meeting including attendance metrics.',
		riskLevel: 'read',
	},
	'calendarEvents.update': {
		description:
			'Update meeting details in calendar. Updates event information in the specified calendar provider.',
		riskLevel: 'write',
	},
	'calendars.checkConnection': {
		description: 'Check a calendar connection.',
		riskLevel: 'read',
	},
	'calendars.checkIcsFeed': {
		description: 'Check an ICS feed.',
		riskLevel: 'read',
	},
	'calendars.disconnect': {
		description: 'Disconnect a calendar.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'calendars.getConnectUrl': {
		description: 'Get OAuth connect URL.',
		riskLevel: 'read',
	},
	'calendars.list': { description: 'Get all calendars.', riskLevel: 'read' },
	'calendars.listBusyTimes': {
		description:
			'Get the busy times of one or more connected calendars between two dates.',
		riskLevel: 'read',
	},
	'calendars.saveCredentials': {
		description: 'Save Apple calendar credentials.',
		riskLevel: 'write',
	},
	'calendars.saveIcsFeed': {
		description: 'Save an ICS feed.',
		riskLevel: 'write',
	},
	'conferencing.connect': {
		description:
			'Connect your conferencing application. Only `google-meet` can be connected this way, and only for a user who already has a valid Google Calendar connection.',
		riskLevel: 'write',
	},
	'conferencing.disconnect': {
		description: 'Disconnect your conferencing application.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'conferencing.getAuthUrl': {
		description:
			'Get OAuth conferencing app auth URL. Returns the URL to send the user to so they can authorize Zoom or Microsoft Teams.',
		riskLevel: 'read',
	},
	'conferencing.getDefault': {
		description: 'Get your default conferencing application.',
		riskLevel: 'read',
	},
	'conferencing.list': {
		description: 'List your conferencing applications.',
		riskLevel: 'read',
	},
	'conferencing.setDefault': {
		description: 'Set your default conferencing application.',
		riskLevel: 'write',
	},
	'contacts.addTag': {
		description:
			"Add a tag to a contact. Puts one of the authenticated user's own tags on one of their contacts. The contact keeps every other tag, and a tag it already carries is left as it is. A team tag, another user's tag or an unknown id is refused.",
		riskLevel: 'write',
	},
	'contacts.create': {
		description:
			"Add a personal contact. Adds a personal contact to the authenticated user's Contacts page by email, with an optional name. The email is checked for its format and mail server first, and a user holds at most 5,000 contacts.",
		riskLevel: 'write',
	},
	'contacts.createTag': {
		description:
			"Create a contact tag. The tag is personal, never a team's, and it is also offered for the user's own links. It does not put the tag on any contact. A name the user already has is refused.",
		riskLevel: 'write',
	},
	'contacts.delete': {
		description:
			"Remove a personal contact. Removes one of the authenticated user's personal contacts, with its tags. It cannot be undone: adding the email again makes a new contact, without the old one's tags. A contact the user does not have is not found.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'contacts.dismissSuggestion': {
		description:
			"Dismiss a suggested contact. Stops suggesting an email to the authenticated user, for good. Dismissing an email that was already dismissed, or that isn't suggested, changes nothing.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'contacts.getNote': {
		description:
			"Get a personal contact's note. Returns the authenticated user's private note on one of their personal contacts, as the contact drawer on the Contacts page shows it, or null when there is none. A contact the user does not have is not found.",
		riskLevel: 'read',
	},
	'contacts.list': {
		description:
			"List personal contacts. Returns the authenticated user's personal contacts from their Contacts page, ordered by stored name (nulls last), email and id, with limit/cursor pagination.",
		riskLevel: 'read',
	},
	'contacts.listMeetings': {
		description: "Get a personal contact's meeting history.",
		riskLevel: 'read',
	},
	'contacts.listSuggestions': {
		description: 'List suggested contacts.',
		riskLevel: 'read',
	},
	'contacts.listTags': {
		description:
			"List contact tags. Returns the authenticated user's own tags, the ones they can put on their contacts, ordered by name and id, with limit/cursor pagination. Each tag has how many of the user's contacts carry it.",
		riskLevel: 'read',
	},
	'contacts.removeTag': {
		description:
			"Remove a tag from a contact. Takes one tag off one of the authenticated user's contacts. The contact keeps every other tag, and a tag it does not carry changes nothing. The tag itself is not deleted. A contact the user does not have is not found.",
		riskLevel: 'write',
	},
	'contacts.update': {
		description:
			"Update a personal contact. Updates one of the authenticated user's personal contacts, changing only the fields given in the body; a body with no fields changes nothing and returns the contact as it is.",
		riskLevel: 'write',
	},
	'credits.charge': {
		description:
			'Charge credits. Charge up to 10,000 credits with a covering balance. Team and organization charges require manageBilling permission. References are scoped to the caller; replays return charged: false and duplicate: true.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'credits.getAvailable': {
		description:
			'Check available credits. Check if the authenticated user (or their org/team) has available credits and return the current balance.',
		riskLevel: 'read',
	},
	'destinationCalendars.update': {
		description: 'Choose the calendar new bookings are written to.',
		riskLevel: 'write',
	},
	'discover.bookBusiness': {
		description:
			'Ask Cal to book on a business’s website using a result from Discover.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'discover.callBusiness': {
		description:
			'Ask Cal to call a business returned by Discover and book on the user’s behalf.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'discover.getListings': {
		description: 'Get Discover listings by id.',
		riskLevel: 'read',
	},
	'discover.listFavorites': {
		description: 'List your Discover favorites.',
		riskLevel: 'read',
	},
	'discover.requestService': {
		description:
			'Request an email when a matching service provider joins Discover.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'discover.search': {
		description:
			'Search Discover listings. Searches the published Discover listings the way Cal.ai does. In-person results stay within the area you name, else around your saved ZIP code; with neither, nothing is searched and `areaNeeded` is returned.',
		riskLevel: 'read',
	},
	'eventTypePrivateLinks.create': {
		description: 'Create a private link for an event type.',
		riskLevel: 'write',
	},
	'eventTypePrivateLinks.delete': {
		description: 'Delete a private link for an event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypePrivateLinks.list': {
		description: 'Get all private links for an event type.',
		riskLevel: 'read',
	},
	'eventTypePrivateLinks.update': {
		description: 'Update a private link for an event type.',
		riskLevel: 'write',
	},
	'eventTypeSequences.book': {
		description:
			'Book a sequence. Books every segment of the sequence back to back from `start`, all or nothing: either each segment gets its own booking with hosts free for its window, or nothing is written.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypeSequences.get': {
		description:
			"Get a sequence's booking page. What a booker sees before booking the sequence: its segments in order, who each collective segment is with, and the questions asked once for the whole sequence. A sequence that can't be booked right now is not found.",
		riskLevel: 'read',
	},
	'eventTypeSequences.listSlots': {
		description:
			"Get a sequence's available start times. The times at which the whole sequence can be booked: every segment fits its own hosts, notice and booking window, back to back. Each start time is when the first segment begins.",
		riskLevel: 'read',
	},
	'eventTypeWebhooks.create': {
		description: 'Create a webhook of an event type.',
		riskLevel: 'write',
	},
	'eventTypeWebhooks.delete': {
		description: 'Delete a webhook of an event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypeWebhooks.deleteAll': {
		description: 'Delete all webhooks of an event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypeWebhooks.get': {
		description: 'Get a webhook of an event type.',
		riskLevel: 'read',
	},
	'eventTypeWebhooks.list': {
		description: 'Get all webhooks of an event type.',
		riskLevel: 'read',
	},
	'eventTypeWebhooks.update': {
		description: 'Update a webhook of an event type.',
		riskLevel: 'write',
	},
	'eventTypes.create': {
		description:
			'Create an event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required.',
		riskLevel: 'write',
	},
	'eventTypes.createBookingField': {
		description:
			'Add custom booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint.',
		riskLevel: 'write',
	},
	'eventTypes.delete': {
		description: 'Delete an event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypes.deleteBookingField': {
		description:
			'Delete a custom booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypes.get': {
		description:
			'Get an event type. Returns hidden booking fields only to callers who are allowed to view them.',
		riskLevel: 'read',
	},
	'eventTypes.getCalendarInvites': {
		description:
			"Get event-type calendar-invite templates. Returns host and guest invite-description settings resolved from the event type, organization default when the mode is `inherit`, then Cal.com's standard description.",
		riskLevel: 'read',
	},
	'eventTypes.getCrmSyncErrors': {
		description:
			'List CRM sync errors for an event type. By default, only active CRM sync errors are returned; pass `includeDismissed=true` to include dismissed errors.',
		riskLevel: 'read',
	},
	'eventTypes.getHistory': {
		description:
			'Get event type history. Only the event type owner and applicable administrators can view its history. General event type read access does not include access to its history.',
		riskLevel: 'read',
	},
	'eventTypes.getSchedulingConfig': {
		description:
			"Get scheduling configuration. The response varies by the event type's scheduling type, and non-team event types are rejected.",
		riskLevel: 'read',
	},
	'eventTypes.list': {
		description:
			'List event types. Hidden event types and hidden booking fields are returned only when listing your own event types. Other callers see public event types and visible booking fields.',
		riskLevel: 'read',
	},
	'eventTypes.listBookingFields': {
		description:
			'Get booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields.',
		riskLevel: 'read',
	},
	'eventTypes.replaceBookingFields': {
		description:
			'Replace booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields. Workflow-added fields are read-only and ignored.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'eventTypes.update': {
		description:
			'Update an event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings.',
		riskLevel: 'write',
	},
	'eventTypes.updateBookingFields': {
		description:
			'Update booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only.',
		riskLevel: 'write',
	},
	'eventTypes.updateCalendarInvites': {
		description:
			'Update event-type calendar-invite templates. Updates host and/or guest settings without changing other event-type fields; omitted audiences remain unchanged.',
		riskLevel: 'write',
	},
	'events.approveAllRegistrations': {
		description:
			"Approve every pending guest. Approves the Event's guests waiting for approval, optionally only those matching `search` or registered for `locationId`, as the roster's Approve all does.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.approveRegistration': {
		description:
			"Approve a guest. Approves one guest waiting for approval, as the roster's Approve does. On a free Event the guest gets a seat and `kind` is `confirmed`; when the Event is full the guest stays pending and `kind` is `event_full_offer_waitlist`.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.cancel': {
		description: 'Cancel a Cal Event and notify registered guests.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.cancelMessage': {
		description:
			'Cancel a scheduled message. Cancels a message that is still waiting for its `scheduledAt`, so nothing is sent. Once that time has come, or for a message sent at once, the cancel is refused.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.checkIn': {
		description:
			"Check in a guest by registration id. Records a door check-in for one registration, the roster's manual tap (no QR involved). Same access as approving/declining guests — an external co-host may also work the door.",
		riskLevel: 'write',
	},
	'events.checkInByToken': {
		description: 'Check in a guest with the token from a scanned QR code.',
		riskLevel: 'write',
	},
	'events.countRegistrations': {
		description:
			"Count an Event's guests. Returns how many of the Event's guests are in each status, how many answered each RSVP, how many are checked in and how many seats each location holds, as the roster's tabs show them.",
		riskLevel: 'read',
	},
	'events.create': {
		description: 'Create a draft Cal Event for the authenticated user.',
		riskLevel: 'write',
	},
	'events.createLocation': {
		description:
			"Add a location to an Event. Adds one location after the Event's existing locations and returns it with its `id`. Every existing location is kept as it is, including one this API version can't represent.",
		riskLevel: 'write',
	},
	'events.declineRegistration': {
		description:
			"Decline a guest. Declines one guest waiting for approval or on the waitlist, as the roster's Decline does, and emails them. `kind` is `declined`. A guest can be declined even when the Event is cancelled.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.delete': {
		description:
			'Delete an Event. Removes an Event, its registrations and its occurrence booking. An upcoming published Event is cancelled first, notifying its guests, and disappears from listings immediately; it is permanently removed once those notices have gone out.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.deleteCoverImage': {
		description:
			"Remove an Event cover image. Removes the Event's cover image and any poster design. Idempotent for an Event without a cover. The authenticated user must be its owner, one of its hosts, an accepted co-host, or a member of the owning team.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.deleteLocation': {
		description:
			"Remove a location from an Event. Every other location is kept as it is, including one this API version can't represent. On a published paid Event, locations can't be removed. On a published Event, removing a location emails the guests.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.get': {
		description:
			'Get an Event. Returns one Event by UUID. `kind` says whether it is a single Event or a series; a series also carries `sessionSummary` and `askToConfirmHoursBefore`, and its `startTime` and `endTime` span its first session to its last.',
		riskLevel: 'read',
	},
	'events.getCoordinates': {
		description:
			"Get an Event's coordinates. Returns the `latitude` and `longitude` shown on the map of the Event's public page. The Event must have an address location.",
		riskLevel: 'read',
	},
	'events.invite': {
		description: 'Send invitations to a Cal Event.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.inviteCoHost': {
		description: 'Invite a co-host to manage a Cal Event.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.list': {
		description:
			'List Events. Returns the Events the authenticated user hosts: Events they own, plus Events they have accepted a co-host invitation to. Ordered by start time, newest first when `status` is omitted.',
		riskLevel: 'read',
	},
	'events.listCoHosts': {
		description:
			"List an Event's co-hosts. Returns the Event's co-hosts in their display order, with pending and declined invitations alongside accepted co-hosts. Co-hosts are people invited by email to help run the Event without joining the owning team.",
		riskLevel: 'read',
	},
	'events.listHostCandidates': {
		description:
			'Search the team members who can host an Event. Members whose invitation to the team is still pending are left out. `search` matches name or email, case-insensitive. The order of the members is unspecified; sort them on your side if you show them sorted.',
		riskLevel: 'read',
	},
	'events.listLocations': {
		description:
			'Get an Event\'s locations. A location this API version can\'t represent is returned as `type: "unknown"`. The authenticated user must be its owner, one of its hosts, an accepted co-host, or a member of the owning team.',
		riskLevel: 'read',
	},
	'events.listMessages': {
		description:
			"List the messages sent to an Event's guests. Returns the Event's messages, newest first, with their delivery status. The authenticated user must be the Event's owner, one of its hosts, or a member of the owning team. Co-hosts cannot message guests.",
		riskLevel: 'read',
	},
	'events.listRegistrations': {
		description:
			"List an Event's bookings. Returns the Event's guests in the statuses given by `status`, confirmed guests by default. The authenticated user must be the Event's owner, one of its hosts, an accepted co-host, or a member of the owning team.",
		riskLevel: 'read',
	},
	'events.publish': {
		description: 'Publish a Cal Event so guests can view it and register.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.removeCoHost': {
		description:
			'Remove a co-host from an Event. Removes an accepted co-host, or cancels a pending invitation so its link stops working.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.reorderCoHosts': {
		description:
			"Reorder an Event's co-hosts. Saves the display order of the Event's co-hosts.",
		riskLevel: 'write',
	},
	'events.sendMessage': {
		description: 'Send or schedule a message to the selected event guests.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.undoCheckIn': {
		description:
			"Undo a guest's check-in. Clears a mistaken door check-in. Idempotent: undoing an unchecked registration is a no-op report. Not gated by the event's check-in window — undo corrects the host's own record rather than recording attendance.",
		riskLevel: 'write',
	},
	'events.update': {
		description:
			'Update an Event. Updates the properties sent and leaves every other property as it is. `hosts`, `liveStreams`, `registrationFields`, `lineup` and `schedule` replace the whole stored list. `lineup: null` removes the lineup.',
		riskLevel: 'write',
	},
	'events.updateCoordinates': {
		description:
			"Update an Event's coordinates. Moves where the Event's address location sits on the map of its public page and re-renders the map. The Event must have an address location.",
		riskLevel: 'write',
	},
	'events.updateLocation': {
		description:
			"Edit an Event's location. Changes the fields sent and keeps the rest of the location, including its `id`. `type` is required and must match the stored location; to change it, delete the location and add a new one.",
		riskLevel: 'write',
	},
	'events.uploadCoverImage': {
		description:
			"Upload an Event cover image. Uploads a JPEG, PNG or WebP image of at most 10 MB as the Event's cover, replacing the current cover and any poster design. The response carries the image's public URL and its dimensions as displayed.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'events.uploadPersonAvatar': {
		description:
			"Upload an Event person avatar. Uploads a photo for a person in the Event's lineup or schedule and returns its public URL, which you then set as that person's `avatarUrl` when updating the Event. Uploading alone does not change the Event.",
		riskLevel: 'write',
	},
	'feedback.report': {
		description:
			'Send feedback about Cal.com tools to Cal.com. It must not contain personal information.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'insights.getAverageBookingDuration': {
		description:
			'Get average booking duration. Get average booking duration for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.getBookingKpis': {
		description:
			'Get booking KPI stats. Get booking KPI stats for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.getBookingLimitUsage': {
		description:
			'Get booking limits usage. How much of each booking limit is used in the day, week, month and year containing `date` (default today), per user in scope. Counts come from the same queries booking-limit enforcement uses.',
		riskLevel: 'read',
	},
	'insights.getBookingTrends': {
		description:
			'Get booking event trends. Get booking trend stats for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.getRoutingTrends': {
		description:
			'Get routed-to users per period. Get routed-to booking counts by user and period for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listBookingMembers': {
		description:
			'Get booking member stats. Get booking member stats for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listFailedBookingsByField': {
		description:
			'Get failed bookings by routing field. Get failed booking counts grouped by routing form field for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listFormFieldOptions': {
		description:
			'Get routing form field options. Get routing form fields and options for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listFormResponseHeaders': {
		description:
			'Get routing form response headers. Get routing form response headers for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listFormResponses': {
		description:
			'Get routing form responses. Get paginated routing form responses for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'insights.listFormsByStatus': {
		description:
			'Get routing forms by status. Get routing form response counts by booking status for user, team, or organization insights.',
		riskLevel: 'read',
	},
	'links.delete': {
		description: 'Delete a link.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'links.get': {
		description:
			'Get a link. Returns hidden booking fields only to callers who are allowed to view them.',
		riskLevel: 'read',
	},
	'me.clearBookingLimits': {
		description:
			"Clear my booking limits. Removes all of the authenticated user's global booking limits. Only available to organization members — non-org accounts receive a 403.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'me.get': { description: 'Get my profile.', riskLevel: 'read' },
	'me.getBookingLimits': {
		description:
			"Get my booking limits. Returns the authenticated user's global booking limits. Unset bounds are returned as null. Only available to organization members — non-org accounts receive a 403.",
		riskLevel: 'read',
	},
	'me.getOnboarding': {
		description:
			"Get my onboarding. Returns the authenticated user's onboarding state.",
		riskLevel: 'read',
	},
	'me.update': {
		description:
			'Update my profile. A new email address takes effect once it is verified.',
		riskLevel: 'write',
	},
	'me.updateBookingLimits': {
		description:
			"Update my booking limits. Partially updates the authenticated user's global booking limits. Only fields present in the request body are changed; omit a field to leave it untouched, or set it to null to remove that limit.",
		riskLevel: 'write',
	},
	'me.updateOnboarding': {
		description:
			"Update my onboarding. Updates the authenticated user's personal username and/or marks onboarding complete. At least one field is required. Does not perform organization invitation acceptance or billing changes.",
		riskLevel: 'write',
	},
	'notifications.disconnectIMessage': {
		description: 'Remove an iMessage push subscription.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'notifications.disconnectSlack': {
		description: 'Remove a Slack push subscription.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'notifications.disconnectTelegram': {
		description: 'Remove a Telegram push subscription.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'notifications.getIMessageConnectLink': {
		description: 'Create an iMessage push linking intent.',
		riskLevel: 'write',
	},
	'notifications.getSlackConnectLink': {
		description: 'Create a Slack push linking intent.',
		riskLevel: 'write',
	},
	'notifications.getTelegramConnectLink': {
		description: 'Create a Telegram push linking intent.',
		riskLevel: 'write',
	},
	'notifications.listAgentChannels': {
		description: 'Get the agent notification channel selection.',
		riskLevel: 'read',
	},
	'notifications.subscribeAppPush': {
		description: 'Register an app push subscription.',
		riskLevel: 'write',
	},
	'notifications.unsubscribeAppPush': {
		description: 'Remove an app push subscription.',
		riskLevel: 'write',
	},
	'notifications.updateAgentChannel': {
		description: 'Enable or disable an agent notification channel.',
		riskLevel: 'write',
	},
	'orgAttributeOptions.assign': {
		description: 'Assign an attribute to a user of an organization.',
		riskLevel: 'write',
	},
	'orgAttributeOptions.create': {
		description: 'Create an attribute option of an organization.',
		riskLevel: 'write',
	},
	'orgAttributeOptions.delete': {
		description: 'Delete an attribute option of an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgAttributeOptions.list': {
		description: 'Get all attribute options of an organization.',
		riskLevel: 'read',
	},
	'orgAttributeOptions.listAssigned': {
		description:
			'Get all assigned attribute options by attribute ID of an organization.',
		riskLevel: 'read',
	},
	'orgAttributeOptions.listAssignedBySlug': {
		description:
			'Get all assigned attribute options by attribute slug of an organization.',
		riskLevel: 'read',
	},
	'orgAttributeOptions.listAssignmentHistory': {
		description:
			'Get attribute assignment history for a user of an organization.',
		riskLevel: 'read',
	},
	'orgAttributeOptions.listForUser': {
		description: 'Get all attribute options for a user of an organization.',
		riskLevel: 'read',
	},
	'orgAttributeOptions.unassign': {
		description: 'Unassign an attribute from a user of an organization.',
		riskLevel: 'write',
	},
	'orgAttributeOptions.update': {
		description: 'Update an attribute option of an organization.',
		riskLevel: 'write',
	},
	'orgAttributeOptions.updateAssignment': {
		description:
			'Update an attribute assignment for a user of an organization.',
		riskLevel: 'write',
	},
	'orgAttributeSyncHistory.list': {
		description:
			'Get attribute sync history of an organization. Returns a paginated list of integration sync runs for the organization, including rule evaluations, applied field mappings, and team membership changes per run. Supports cursor-based pagination.',
		riskLevel: 'read',
	},
	'orgAttributeSyncHistory.listForUser': {
		description:
			'Get sync history for a specific user of an organization. Returns a paginated list of integration sync runs filtered by user within the organization, including rule evaluations, applied field mappings, and team membership changes per run.',
		riskLevel: 'read',
	},
	'orgAttributes.create': {
		description: 'Create an attribute of an organization.',
		riskLevel: 'write',
	},
	'orgAttributes.delete': {
		description: 'Delete an attribute of an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgAttributes.get': {
		description: 'Get an attribute of an organization.',
		riskLevel: 'read',
	},
	'orgAttributes.list': {
		description: 'Get all attributes of an organization.',
		riskLevel: 'read',
	},
	'orgAttributes.update': {
		description: 'Update an attribute of an organization.',
		riskLevel: 'write',
	},
	'orgBookings.block': {
		description:
			'Block an organization booking attendee. Add the email or domain of a booking attendee to the organization blocklist. All matching upcoming bookings in the organization are silently cancelled.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgBookings.list': {
		description:
			'Get organization bookings. Cursor-paginated org bookings listing. Pass the `pagination.nextCursor` from the previous response as the `cursor` query parameter to fetch the next page. Omit `cursor` to fetch the first page.',
		riskLevel: 'read',
	},
	'orgBookings.report': {
		description:
			'Report an organization booking. Report a booking within the organization. A booking report is created and the reported booking along with other matching upcoming bookings are silently cancelled.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgCalendarInvites.get': {
		description:
			'Get organization calendar-invite defaults. Returns the host and guest organization defaults used when an event type inherits its calendar-invite description. OAuth clients require `ORG_PROFILE_READ`. Custom templates are limited to 5,000 characters.',
		riskLevel: 'read',
	},
	'orgCalendarInvites.update': {
		description:
			'Update organization calendar-invite defaults. Updates one or both host and guest organization defaults; omitted audiences are unchanged. OAuth clients require `ORG_PROFILE_WRITE`.',
		riskLevel: 'write',
	},
	'orgConferencing.disconnect': {
		description: 'Disconnect organization conferencing application.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgConferencing.getAuthUrl': {
		description:
			"Get OAuth conferencing app's auth URL for an organization. Returns the URL to send an organization admin to so they can authorize Zoom or Microsoft Teams once for the whole organization.",
		riskLevel: 'read',
	},
	'orgConferencing.list': {
		description:
			'List organization conferencing applications. Lists the conferencing apps installed on the organization itself, not those installed on its teams or members.',
		riskLevel: 'read',
	},
	'orgDelegationCredentials.create': {
		description: 'Save delegation credentials for your organization.',
		riskLevel: 'write',
	},
	'orgDelegationCredentials.delete': {
		description: 'Delete delegation credentials of your organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgDelegationCredentials.get': {
		description: 'Get a delegation credential of your organization.',
		riskLevel: 'read',
	},
	'orgDelegationCredentials.list': {
		description:
			'Get all delegation credentials of your organization. Optionally filter by `domain` to look up the delegation credential configured for a specific domain.',
		riskLevel: 'read',
	},
	'orgDelegationCredentials.resetRotation': {
		description:
			"Reset a blocked delegation credential's secret rotation state of an organization. Clears the terminal secret-rotation failure state so managed secret rotation resumes normally.",
		riskLevel: 'write',
	},
	'orgDelegationCredentials.update': {
		description: 'Update delegation credentials of your organization.',
		riskLevel: 'write',
	},
	'orgDelegationCredentials.verify': {
		description:
			"Verify a delegation credential's workspace setup of an organization. Runs the same Google Workspace / Microsoft 365 check as enabling the credential, impersonating the authenticated user, without changing the credential.",
		riskLevel: 'write',
	},
	'orgMemberships.create': {
		description:
			'Create a membership of an organization. Use when the caller already knows the Cal.com user id and just needs the membership row created/updated. No notification email is sent. No organization profile is created until acceptance.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgMemberships.delete': {
		description: 'Delete a membership of an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgMemberships.get': {
		description: 'Get a membership of an organization.',
		riskLevel: 'read',
	},
	'orgMemberships.list': {
		description: 'Get all memberships of an organization.',
		riskLevel: 'read',
	},
	'orgMemberships.update': {
		description:
			'Update a membership of an organization. For anyone else the request returns `403` and the membership stays pending, because the user has to accept the invite themselves.',
		riskLevel: 'write',
	},
	'orgRolePermissions.add': {
		description: 'Add permissions to an organization role (single or batch).',
		riskLevel: 'write',
	},
	'orgRolePermissions.list': {
		description: 'List permissions for an organization role.',
		riskLevel: 'read',
	},
	'orgRolePermissions.remove': {
		description: 'Remove a permission from an organization role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgRolePermissions.removeMany': {
		description: 'Remove multiple permissions from an organization role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgRolePermissions.replace': {
		description: 'Replace all permissions for an organization role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgRoles.create': {
		description: 'Create a new organization role.',
		riskLevel: 'write',
	},
	'orgRoles.delete': {
		description: 'Delete an organization role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgRoles.get': {
		description: 'Get a specific organization role.',
		riskLevel: 'read',
	},
	'orgRoles.list': {
		description: 'Get all organization roles.',
		riskLevel: 'read',
	},
	'orgRoles.update': {
		description: 'Update an organization role.',
		riskLevel: 'write',
	},
	'orgRoutingFormResponses.createAndListSlots': {
		description:
			'Create routing form response and get available slots of an organization.',
		riskLevel: 'write',
	},
	'orgRoutingFormResponses.list': {
		description: 'Get routing form responses of an organization.',
		riskLevel: 'read',
	},
	'orgRoutingFormResponses.update': {
		description: 'Update routing form response of an organization.',
		riskLevel: 'write',
	},
	'orgRoutingForms.list': {
		description: 'Get organization routing forms.',
		riskLevel: 'read',
	},
	'orgSchedules.list': {
		description: 'Get all schedules of an organization.',
		riskLevel: 'read',
	},
	'orgSecondaryDomains.create': {
		description:
			'Add a secondary domain to an organization. Adds an unverified secondary domain. Publish the returned `verificationRecord` as a DNS TXT record and call the verify endpoint.',
		riskLevel: 'write',
	},
	'orgSecondaryDomains.delete': {
		description: 'Remove a secondary domain from an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgSecondaryDomains.get': {
		description: 'Get a secondary domain of an organization.',
		riskLevel: 'read',
	},
	'orgSecondaryDomains.list': {
		description: 'Get all secondary domains of an organization.',
		riskLevel: 'read',
	},
	'orgSecondaryDomains.verify': {
		description:
			'Verify a secondary domain of an organization. Checks the DNS TXT record returned in `verificationRecord` and marks the domain as verified.',
		riskLevel: 'write',
	},
	'orgTeamBookings.list': {
		description: 'Get organization team bookings.',
		riskLevel: 'read',
	},
	'orgTeamBookings.listReferences': {
		description: 'Get booking references of an organization team.',
		riskLevel: 'read',
	},
	'orgTeamConferencing.connect': {
		description:
			'Connect your conferencing application to a team. Only `google-meet` can be connected this way, and only for a team that already has a valid Google Calendar connection.',
		riskLevel: 'write',
	},
	'orgTeamConferencing.disconnect': {
		description: 'Disconnect team conferencing application.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamConferencing.getAuthUrl': {
		description:
			"Get OAuth conferencing app's auth URL for a team. Returns the URL to send a team admin to so they can authorize Zoom or Microsoft Teams for the team.",
		riskLevel: 'read',
	},
	'orgTeamConferencing.getDefault': {
		description: 'Get team default conferencing application.',
		riskLevel: 'read',
	},
	'orgTeamConferencing.list': {
		description: 'List team conferencing applications.',
		riskLevel: 'read',
	},
	'orgTeamConferencing.setDefault': {
		description: 'Set team default conferencing application.',
		riskLevel: 'write',
	},
	'orgTeamEventTypePrivateLinks.create': {
		description: 'Create a private link for a team event type.',
		riskLevel: 'write',
	},
	'orgTeamEventTypePrivateLinks.delete': {
		description: 'Delete a private link for a team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypePrivateLinks.list': {
		description: 'Get all private links for a team event type.',
		riskLevel: 'read',
	},
	'orgTeamEventTypePrivateLinks.update': {
		description: 'Update a private link for a team event type.',
		riskLevel: 'write',
	},
	'orgTeamEventTypeSequences.create': {
		description:
			"Create an event type sequence of an organization team. Lets a booker book the team's event types back to back, as one loop.",
		riskLevel: 'write',
	},
	'orgTeamEventTypeSequences.delete': {
		description:
			'Delete an event type sequence of an organization team. Loops already booked stay: each of their segments is a normal booking of its event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypeSequences.get': {
		description:
			"Get an event type sequence of an organization team. Includes whether the sequence can be booked right now and, for each segment that can't, why.",
		riskLevel: 'read',
	},
	'orgTeamEventTypeSequences.list': {
		description:
			"List event type sequences of an organization team. Returns the team's sequences in creation order, each checked against its segments' event types as they are now.",
		riskLevel: 'read',
	},
	'orgTeamEventTypeSequences.update': {
		description:
			'Update an event type sequence of an organization team. Changes only the fields sent; `segments` replaces every segment and is checked like a new sequence.',
		riskLevel: 'write',
	},
	'orgTeamEventTypes.create': {
		description:
			'Create an organization team event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required.',
		riskLevel: 'write',
	},
	'orgTeamEventTypes.createBookingField': {
		description:
			'Add custom organization team booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint.',
		riskLevel: 'write',
	},
	'orgTeamEventTypes.createPhoneCall': {
		description: 'Place an outbound call for an organization team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypes.delete': {
		description: 'Delete an organization team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypes.deleteBookingField': {
		description:
			'Delete a custom organization team booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypes.duplicate': {
		description:
			"Duplicate an organization team event type. Copies the event type into the target team, which is the source's team or another team of the same organization.",
		riskLevel: 'write',
	},
	'orgTeamEventTypes.get': {
		description:
			'Get an event type of an organization team. Returns hidden booking fields only to callers who are allowed to view them.',
		riskLevel: 'read',
	},
	'orgTeamEventTypes.getCalendarInvites': {
		description:
			"Get organization team event-type calendar-invite templates. Returns host and guest settings resolved from the event type, organization default, then Cal.com's standard description. OAuth clients require `TEAM_EVENT_TYPE_READ`.",
		riskLevel: 'read',
	},
	'orgTeamEventTypes.list': {
		description:
			'List organization team event types. Hidden event types and hidden booking fields are returned only to team administrators or owners, and parent-organization administrators or owners. Other callers see public event types and visible booking fields.',
		riskLevel: 'read',
	},
	'orgTeamEventTypes.listAll': {
		description:
			'Get all team event types. Use the optional `sortCreatedAt` query parameter to order results by creation date (by ID). Accepts "asc" (oldest first) or "desc" (newest first). When not provided, no explicit ordering is applied.',
		riskLevel: 'read',
	},
	'orgTeamEventTypes.listBookingFields': {
		description:
			'Get organization team booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields.',
		riskLevel: 'read',
	},
	'orgTeamEventTypes.replaceBookingFields': {
		description:
			'Replace organization team booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamEventTypes.update': {
		description:
			'Update an organization team event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings.',
		riskLevel: 'write',
	},
	'orgTeamEventTypes.updateBookingFields': {
		description:
			'Update organization team booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only.',
		riskLevel: 'write',
	},
	'orgTeamEventTypes.updateCalendarInvites': {
		description:
			'Update organization team event-type calendar-invite templates. Updates one or both audiences without changing other event-type fields; omitted audiences remain unchanged. OAuth clients require `TEAM_EVENT_TYPE_WRITE`.',
		riskLevel: 'write',
	},
	'orgTeamMemberships.create': {
		description: 'Create a membership of an organization team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamMemberships.delete': {
		description: 'Delete a membership of an organization team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamMemberships.get': {
		description: 'Get a membership of an organization team.',
		riskLevel: 'read',
	},
	'orgTeamMemberships.list': {
		description: 'Get all memberships of an organization team.',
		riskLevel: 'read',
	},
	'orgTeamMemberships.update': {
		description: 'Update a membership of an organization team.',
		riskLevel: 'write',
	},
	'orgTeamRolePermissions.add': {
		description:
			'Add permissions to an organization team role (single or batch).',
		riskLevel: 'write',
	},
	'orgTeamRolePermissions.list': {
		description: 'List permissions for an organization team role.',
		riskLevel: 'read',
	},
	'orgTeamRolePermissions.remove': {
		description: 'Remove a permission from an organization team role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamRolePermissions.removeMany': {
		description: 'Remove multiple permissions from an organization team role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamRolePermissions.replace': {
		description: 'Replace all permissions for an organization team role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamRoles.create': {
		description: 'Create a new organization team role.',
		riskLevel: 'write',
	},
	'orgTeamRoles.delete': {
		description: 'Delete an organization team role.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamRoles.get': {
		description: 'Get a specific organization team role.',
		riskLevel: 'read',
	},
	'orgTeamRoles.list': {
		description: 'Get all organization team roles.',
		riskLevel: 'read',
	},
	'orgTeamRoles.update': {
		description: 'Update an organization team role.',
		riskLevel: 'write',
	},
	'orgTeamRoutingFormResponses.createAndListSlots': {
		description:
			'Create routing form response and get available slots of an organization team.',
		riskLevel: 'write',
	},
	'orgTeamRoutingFormResponses.list': {
		description: 'Get organization team routing form responses.',
		riskLevel: 'read',
	},
	'orgTeamRoutingFormResponses.update': {
		description: 'Update routing form response of an organization team.',
		riskLevel: 'write',
	},
	'orgTeamRoutingForms.create': {
		description:
			'Create team routing form. The form is created with no questions and a fallback route.',
		riskLevel: 'write',
	},
	'orgTeamRoutingForms.get': {
		description: 'Get team routing form.',
		riskLevel: 'read',
	},
	'orgTeamRoutingForms.getHistory': {
		description:
			"Get team routing form history. Returns the form's change history, newest first.",
		riskLevel: 'read',
	},
	'orgTeamRoutingForms.list': {
		description: 'Get team routing forms.',
		riskLevel: 'read',
	},
	'orgTeamRoutingForms.updateFields': {
		description:
			'Edit team routing form fields. Previews by default (`dryRun` defaults to true); send `dryRun: false` with `expectedUpdatedAt` to save.',
		riskLevel: 'write',
	},
	'orgTeamRoutingForms.updateRoutes': {
		description:
			'Edit team routing form routes. Previews by default (`dryRun` defaults to true); send `dryRun: false` with `expectedUpdatedAt` to save.',
		riskLevel: 'write',
	},
	'orgTeamSchedules.list': {
		description: 'Get all team member schedules.',
		riskLevel: 'read',
	},
	'orgTeamStripe.checkConnection': {
		description: 'Check team Stripe connection.',
		riskLevel: 'read',
	},
	'orgTeamStripe.getConnectUrl': {
		description: 'Get Stripe connect URL for a team.',
		riskLevel: 'read',
	},
	'orgTeamUserSchedules.list': {
		description: 'Get schedules of a team member.',
		riskLevel: 'read',
	},
	'orgTeamVerifiedResources.getEmail': {
		description: 'Get verified email of an org team by id.',
		riskLevel: 'read',
	},
	'orgTeamVerifiedResources.getPhone': {
		description: 'Get verified phone number of an org team by id.',
		riskLevel: 'read',
	},
	'orgTeamVerifiedResources.listEmails': {
		description: 'Get list of verified emails of an org team.',
		riskLevel: 'read',
	},
	'orgTeamVerifiedResources.listPhones': {
		description: 'Get list of verified phone numbers of an org team.',
		riskLevel: 'read',
	},
	'orgTeamVerifiedResources.requestEmailCode': {
		description:
			'Request email verification code of an organization team. Sends a verification code to the email.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamVerifiedResources.requestPhoneCode': {
		description:
			'Request phone number verification code of an organization team. Sends a verification code to the phone number.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamVerifiedResources.verifyEmail': {
		description:
			'Verify an email for an org team. Use code to verify an email.',
		riskLevel: 'write',
	},
	'orgTeamVerifiedResources.verifyPhone': {
		description:
			'Verify a phone number for an org team. Use code to verify a phone number.',
		riskLevel: 'write',
	},
	'orgTeamWorkflows.create': {
		description: 'Create organization team workflow for event-types.',
		riskLevel: 'write',
	},
	'orgTeamWorkflows.createForRoutingForms': {
		description: 'Create organization team workflow for routing-forms.',
		riskLevel: 'write',
	},
	'orgTeamWorkflows.delete': {
		description: 'Delete organization team workflow.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamWorkflows.deleteForRoutingForms': {
		description: 'Delete organization team routing-form workflow.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeamWorkflows.get': {
		description: 'Get organization team workflow.',
		riskLevel: 'read',
	},
	'orgTeamWorkflows.getConditionFields': {
		description: 'Get organization team workflow condition fields.',
		riskLevel: 'read',
	},
	'orgTeamWorkflows.getForRoutingForms': {
		description: 'Get organization team routing form workflow.',
		riskLevel: 'read',
	},
	'orgTeamWorkflows.list': {
		description: 'Get organization team workflows.',
		riskLevel: 'read',
	},
	'orgTeamWorkflows.listForRoutingForms': {
		description: 'Get organization team routing form workflows.',
		riskLevel: 'read',
	},
	'orgTeamWorkflows.update': {
		description: 'Update organization team workflow.',
		riskLevel: 'write',
	},
	'orgTeamWorkflows.updateForRoutingForms': {
		description: 'Update organization routing form team workflow.',
		riskLevel: 'write',
	},
	'orgTeams.create': { description: 'Create a team.', riskLevel: 'write' },
	'orgTeams.createInviteLink': {
		description: 'Create team invite link.',
		riskLevel: 'write',
	},
	'orgTeams.delete': {
		description: 'Delete a team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgTeams.get': { description: 'Get a team.', riskLevel: 'read' },
	'orgTeams.list': { description: 'Get all teams.', riskLevel: 'read' },
	'orgTeams.listMine': {
		description: 'Get teams membership for user.',
		riskLevel: 'read',
	},
	'orgTeams.update': { description: 'Update a team.', riskLevel: 'write' },
	'orgUserBookings.list': {
		description: 'Get all bookings for an organization user.',
		riskLevel: 'read',
	},
	'orgUserConferencing.list': {
		description:
			'List conferencing apps of an organization user. Lists all connected conferencing apps for a specific user within the organization, including which one is set as default.',
		riskLevel: 'read',
	},
	'orgUserConferencing.setDefault': {
		description:
			'Set the default conferencing app for an organization user. Sets the default conferencing app for a specific user within the organization.',
		riskLevel: 'write',
	},
	'orgUserOutOfOffice.create': {
		description: 'Create an out-of-office entry for a user.',
		riskLevel: 'write',
	},
	'orgUserOutOfOffice.delete': {
		description: 'Delete an out-of-office entry for a user.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgUserOutOfOffice.list': {
		description: 'Get all out-of-office entries for a user.',
		riskLevel: 'read',
	},
	'orgUserOutOfOffice.listAll': {
		description: 'Get all out-of-office entries for organization users.',
		riskLevel: 'read',
	},
	'orgUserOutOfOffice.update': {
		description: 'Update an out-of-office entry for a user.',
		riskLevel: 'write',
	},
	'orgUserSchedules.create': {
		description: 'Create a schedule of an organization member.',
		riskLevel: 'write',
	},
	'orgUserSchedules.delete': {
		description: 'Delete a schedule of an organization member.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgUserSchedules.get': {
		description: 'Get a schedule of an organization member.',
		riskLevel: 'read',
	},
	'orgUserSchedules.list': {
		description: 'Get all schedules of an organization member.',
		riskLevel: 'read',
	},
	'orgUserSchedules.update': {
		description: 'Update a schedule of an organization member.',
		riskLevel: 'write',
	},
	'orgUsers.create': {
		description:
			'Add a user to the organization and email an invitation when approval is required.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgUsers.delete': {
		description: 'Delete a user of an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgUsers.list': {
		description: 'Get all users of an organization.',
		riskLevel: 'read',
	},
	'orgUsers.update': {
		description: 'Update a user of an organization.',
		riskLevel: 'write',
	},
	'orgWebhooks.create': {
		description: 'Create a webhook of an organization.',
		riskLevel: 'write',
	},
	'orgWebhooks.delete': {
		description: 'Delete a webhook of an organization.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'orgWebhooks.get': {
		description: 'Get a webhook of an organization.',
		riskLevel: 'read',
	},
	'orgWebhooks.list': {
		description: 'Get all webhooks of an organization.',
		riskLevel: 'read',
	},
	'orgWebhooks.update': {
		description: 'Update a webhook of an organization.',
		riskLevel: 'write',
	},
	'outOfOffice.create': {
		description: 'Create an out-of-office entry for the authenticated user.',
		riskLevel: 'write',
	},
	'outOfOffice.delete': {
		description: 'Delete an out-of-office entry for the authenticated user.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'outOfOffice.list': {
		description: 'Get all out-of-office entries for the authenticated user.',
		riskLevel: 'read',
	},
	'outOfOffice.update': {
		description: 'Update an out-of-office entry for the authenticated user.',
		riskLevel: 'write',
	},
	'routingForms.calculateSlots': {
		description:
			'Calculate slots based on routing form response. It will not actually save the response just return the routed event type and slots when it can be booked.',
		riskLevel: 'read',
	},
	'schedules.create': {
		description:
			'Create a schedule. Create a schedule for the authenticated user. The point of creating schedules is for event types to be available at specific times. The first goal of schedules is to have a default schedule.',
		riskLevel: 'write',
	},
	'schedules.delete': {
		description: 'Delete a schedule.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'schedules.get': { description: 'Get a schedule.', riskLevel: 'read' },
	'schedules.getDefault': {
		description:
			'Get default schedule. Get the default schedule of the authenticated user.',
		riskLevel: 'read',
	},
	'schedules.list': {
		description:
			'Get all schedules. Get all schedules of the authenticated user.',
		riskLevel: 'read',
	},
	'schedules.update': { description: 'Update a schedule.', riskLevel: 'write' },
	'selectedCalendars.create': {
		description: 'Add a selected calendar.',
		riskLevel: 'write',
	},
	'selectedCalendars.delete': {
		description: 'Delete a selected calendar.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'slots.deleteReservation': {
		description: 'Delete a reserved slot.',
		riskLevel: 'write',
	},
	'slots.getReservation': {
		description: 'Get reserved slot.',
		riskLevel: 'read',
	},
	'slots.list': {
		description:
			'Find available times for a scheduling link, event type or group of hosts.',
		riskLevel: 'read',
	},
	'slots.reserve': {
		description:
			'Reserve a slot. Make a slot not available for others to book for a certain period of time.',
		riskLevel: 'write',
	},
	'slots.updateReservation': {
		description: 'Update a reserved slot, or how long the reservation lasts.',
		riskLevel: 'write',
	},
	'stripe.checkConnection': {
		description: 'Check Stripe connection.',
		riskLevel: 'read',
	},
	'stripe.getConnectUrl': {
		description: 'Get Stripe connect URL.',
		riskLevel: 'read',
	},
	'teamBookingLimitPools.create': {
		description:
			"Create a booking limit pool of a team. Caps how many bookings each rotating host takes across the pool's round-robin event types. Set at least one interval. Requires permission to update the team's event types.",
		riskLevel: 'write',
	},
	'teamBookingLimitPools.delete': {
		description:
			"Delete a booking limit pool of a team. Deletes the pool and the hosts' own limits for it. Its event types go back to their own per-host settings.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamBookingLimitPools.list': {
		description:
			"List booking limit pools of a team. Returns the team's booking limit pools and its round-robin event types that can be in one. Requires an accepted membership of the team.",
		riskLevel: 'read',
	},
	'teamBookingLimitPools.listHosts': {
		description:
			"List a pool's hosts and their limits of a team. Returns the rotating hosts of the pool's event types in user id order, each with their own limit and the limit enforced for them.",
		riskLevel: 'read',
	},
	'teamBookingLimitPools.removeHost': {
		description:
			"Clear a host's limit for a pool of a team. Returns the host to the pool's limits.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamBookingLimitPools.replaceHost': {
		description:
			"Replace a host's limit for a pool of a team. Replaces the host's own limit with the intervals sent; an omitted interval returns to the pool's limit, so sending the same body again changes nothing.",
		riskLevel: 'write',
	},
	'teamBookingLimitPools.update': {
		description:
			"Update a booking limit pool of a team. Changes only the fields sent. An interval sent as null is removed. Changing the mode or event types keeps every host's own limit.",
		riskLevel: 'write',
	},
	'teamBookingLimitPools.updateHost': {
		description:
			"Set a host's limit for a pool of a team. Sets the host's own limit for the intervals sent; null returns that interval to the pool's limit. Only intervals the pool limits can be set, and each is capped at the host's overall booking limit.",
		riskLevel: 'write',
	},
	'teamBookings.list': { description: 'Get team bookings.', riskLevel: 'read' },
	'teamEventTypeWebhooks.create': {
		description: 'Create a webhook for a team event type.',
		riskLevel: 'write',
	},
	'teamEventTypeWebhooks.delete': {
		description: 'Delete a webhook for a team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypeWebhooks.deleteAll': {
		description: 'Delete all webhooks for a team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypeWebhooks.get': {
		description: 'Get a webhook for a team event type.',
		riskLevel: 'read',
	},
	'teamEventTypeWebhooks.list': {
		description: 'Get all webhooks for a team event type.',
		riskLevel: 'read',
	},
	'teamEventTypeWebhooks.update': {
		description: 'Update a webhook for a team event type.',
		riskLevel: 'write',
	},
	'teamEventTypes.create': {
		description:
			'Create a team event type. If `bookingFields` is omitted, the event type is created with its default booking fields. At least one contact field—`email` or `attendeePhoneNumber`—must remain visible and required.',
		riskLevel: 'write',
	},
	'teamEventTypes.createBookingField': {
		description:
			'Add custom team booking fields. Adds custom booking fields. Default and workflow-added fields cannot be added through this endpoint.',
		riskLevel: 'write',
	},
	'teamEventTypes.createPhoneCall': {
		description: 'Place an outbound call for a team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypes.delete': {
		description: 'Delete a team event type.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypes.deleteBookingField': {
		description:
			'Delete a custom team booking field. Deletes the custom booking field identified by `slug`. Default fields cannot be deleted, set hidden instead.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypes.get': {
		description:
			'Get a team event type. Returns hidden booking fields only to callers who are allowed to view them.',
		riskLevel: 'read',
	},
	'teamEventTypes.getCalendarInvites': {
		description:
			"Get team event-type calendar-invite templates. Returns host and guest settings resolved from the event type, an organization default when available, then Cal.com's standard description. OAuth clients require `TEAM_EVENT_TYPE_READ`.",
		riskLevel: 'read',
	},
	'teamEventTypes.list': {
		description:
			'List team event types. Hidden event types and hidden booking fields are returned only to team administrators or owners, and parent-organization administrators or owners. Other callers see public event types and visible booking fields.',
		riskLevel: 'read',
	},
	'teamEventTypes.listBookingFields': {
		description:
			'Get team booking fields. Returns default and custom booking fields, plus any read-only workflow-added fields.',
		riskLevel: 'read',
	},
	'teamEventTypes.replaceBookingFields': {
		description:
			'Replace team booking fields. Replaces all booking fields. Omitted custom fields are deleted, while omitted default fields are restored with their default settings. Use `PATCH` to update specific fields. Workflow-added fields are read-only and ignored.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamEventTypes.update': {
		description:
			'Update a team event type. Omit `bookingFields` to keep the existing booking fields. If provided, the array replaces them, and any omitted default fields are restored with their default settings.',
		riskLevel: 'write',
	},
	'teamEventTypes.updateBookingFields': {
		description:
			'Update team booking fields. Updates the booking fields identified by `slug`. Omitted properties keep their current values. Workflow-added fields are read-only.',
		riskLevel: 'write',
	},
	'teamEventTypes.updateCalendarInvites': {
		description:
			'Update team event-type calendar-invite templates. Updates one or both audiences without changing other event-type fields; omitted audiences remain unchanged. OAuth clients require `TEAM_EVENT_TYPE_WRITE`.',
		riskLevel: 'write',
	},
	'teamEvents.create': {
		description: 'Create a draft Cal Event owned by the team.',
		riskLevel: 'write',
	},
	'teamEvents.list': {
		description:
			"List a team's Events. Returns every Event the team owns, including ones the authenticated user neither hosts nor co-hosts. The user must be an accepted member of the team, or of its parent organization.",
		riskLevel: 'read',
	},
	'teamMemberships.create': {
		description: 'Create a membership of a team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamMemberships.delete': {
		description: 'Delete a membership of a team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamMemberships.get': {
		description: 'Get a membership of a team.',
		riskLevel: 'read',
	},
	'teamMemberships.list': {
		description:
			'Get all memberships of a team. Retrieve team memberships with optional filtering by email addresses. Supports pagination.',
		riskLevel: 'read',
	},
	'teamMemberships.update': {
		description: 'Update membership of a team.',
		riskLevel: 'write',
	},
	'teamRoutingFormResponses.createAndListSlots': {
		description:
			'Create routing form response and get available slots of a team. Only available for teams that are not part of an organization - for a team within an organization use the organization team endpoint instead.',
		riskLevel: 'write',
	},
	'teamSchedules.list': {
		description: 'Get all team member schedules.',
		riskLevel: 'read',
	},
	'teamUserOutOfOffice.create': {
		description: 'Create an out-of-office entry for a team member.',
		riskLevel: 'write',
	},
	'teamUserOutOfOffice.delete': {
		description: 'Delete an out-of-office entry for a team member.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamUserOutOfOffice.list': {
		description: 'Get all out-of-office entries for a team member.',
		riskLevel: 'read',
	},
	'teamUserOutOfOffice.update': {
		description: 'Update an out-of-office entry for a team member.',
		riskLevel: 'write',
	},
	'teamVerifiedResources.getEmail': {
		description: 'Get verified email of a team by id.',
		riskLevel: 'read',
	},
	'teamVerifiedResources.getPhone': {
		description: 'Get verified phone number of a team by id.',
		riskLevel: 'read',
	},
	'teamVerifiedResources.listEmails': {
		description: 'Get list of verified emails of a team.',
		riskLevel: 'read',
	},
	'teamVerifiedResources.listPhones': {
		description: 'Get list of verified phone numbers of a team.',
		riskLevel: 'read',
	},
	'teamVerifiedResources.requestEmailCode': {
		description:
			'Request email verification code of a team. Sends a verification code to the Email.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamVerifiedResources.requestPhoneCode': {
		description:
			'Request phone number verification code of a team. Sends a verification code to the phone number.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teamVerifiedResources.verifyEmail': {
		description: 'Verify an email for a team. Use code to verify an email.',
		riskLevel: 'write',
	},
	'teamVerifiedResources.verifyPhone': {
		description:
			'Verify a phone number for an org team. Use code to verify a phone number.',
		riskLevel: 'write',
	},
	'teams.createInviteLink': {
		description: 'Create team invite link.',
		riskLevel: 'write',
	},
	'teams.delete': {
		description: 'Delete a team.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'teams.get': { description: 'Get a team.', riskLevel: 'read' },
	'teams.list': { description: 'Get teams.', riskLevel: 'read' },
	'teams.update': { description: 'Update a team.', riskLevel: 'write' },
	'timezones.list': {
		description:
			'Get timezones. Returns the cities Cal.com knows a timezone for, as a `city` to show the user and the IANA `timezone` to store and to send back to Cal.com. Without `search` every city is returned, around 7000 of them.',
		riskLevel: 'read',
	},
	'verifiedResources.getEmail': {
		description: 'Get verified email by id.',
		riskLevel: 'read',
	},
	'verifiedResources.getPhone': {
		description: 'Get verified phone number by id.',
		riskLevel: 'read',
	},
	'verifiedResources.listEmails': {
		description: 'Get list of verified emails.',
		riskLevel: 'read',
	},
	'verifiedResources.listPhones': {
		description: 'Get list of verified phone numbers.',
		riskLevel: 'read',
	},
	'verifiedResources.requestEmailCode': {
		description:
			'Request email verification code. Sends a verification code to the email.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'verifiedResources.requestPhoneCode': {
		description:
			'Request phone number verification code. Sends a verification code to the phone number.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'verifiedResources.verifyEmail': {
		description: 'Verify an email. Use code to verify an email.',
		riskLevel: 'write',
	},
	'verifiedResources.verifyPhone': {
		description: 'Verify a phone number. Use code to verify a phone number.',
		riskLevel: 'write',
	},
	'webhooks.create': { description: 'Create a webhook.', riskLevel: 'write' },
	'webhooks.delete': {
		description: 'Delete a webhook.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.get': { description: 'Get a webhook.', riskLevel: 'read' },
	'webhooks.list': {
		description:
			'Get all webhooks. Gets a paginated list of webhooks for the authenticated user.',
		riskLevel: 'read',
	},
	'webhooks.update': { description: 'Update a webhook.', riskLevel: 'write' },
	'workflows.create': {
		description:
			'Create a workflow. Create an event-type workflow owned by the authenticated user.',
		riskLevel: 'write',
	},
	'workflows.delete': {
		description:
			'Delete your workflow. Delete an event-type workflow owned by the authenticated user.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'workflows.get': {
		description:
			'Get your workflow. Get an event-type workflow owned by the authenticated user. Routing form workflows are not addressable through this endpoint.',
		riskLevel: 'read',
	},
	'workflows.getConditionFields': {
		description:
			"Get the fields a workflow's conditions can read. List the fields a conditional path on this workflow can be written against, with the comparisons each one accepts and how both read in the Cal.com app.",
		riskLevel: 'read',
	},
	'workflows.list': {
		description:
			'Get your workflows. Get the event-type workflows owned by the authenticated user. Routing form workflows are not returned.',
		riskLevel: 'read',
	},
	'workflows.update': {
		description:
			'Update your workflow. Update an event-type workflow owned by the authenticated user.',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof calEndpointsNested>;
