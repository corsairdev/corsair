// Generated with endpoints/operation-types.ts from PushpayChms's OpenAPI spec:
// one entry per operation in pushpaychms-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pushpaychmsSchemaEntry } from './openapi-schema';
import { createPushpayChmsOperation as op } from './operations';

export const pushpaychmsEndpointsNested = {
	assignmentSwaps: {
		get: op('assignmentSwaps.get'),
		update: op('assignmentSwaps.update'),
	},
	assignments: {
		createSwap: op('assignments.createSwap'),
		delete: op('assignments.delete'),
		deleteMany: op('assignments.deleteMany'),
		get: op('assignments.get'),
		getAssociatedTimes: op('assignments.getAssociatedTimes'),
		getAvailableAssignmentSwaps: op('assignments.getAvailableAssignmentSwaps'),
		update: op('assignments.update'),
		updateAssociatedTimes: op('assignments.updateAssociatedTimes'),
	},
	autoSchedule: {
		autoScheduleAssignments: op('autoSchedule.autoScheduleAssignments'),
	},
	blockoutDates: {
		deleteIndividualBlockoutDate: op(
			'blockoutDates.deleteIndividualBlockoutDate',
		),
		deleteIndividualBlockoutDateOccurrence: op(
			'blockoutDates.deleteIndividualBlockoutDateOccurrence',
		),
		updateIndividualBlockoutDate: op(
			'blockoutDates.updateIndividualBlockoutDate',
		),
	},
	campuses: {
		list: op('campuses.list'),
		updateCampus: op('campuses.updateCampus'),
	},
	church: {
		addIndividualFavoriteCampus: op('church.addIndividualFavoriteCampus'),
		deleteIndividualFavoriteCampus: op('church.deleteIndividualFavoriteCampus'),
		get: op('church.get'),
		getPrivacyDefaults: op('church.getPrivacyDefaults'),
		listAreasOfTown: op('church.listAreasOfTown'),
		listAttendanceGroupings: op('church.listAttendanceGroupings'),
		listCampusServiceTimes: op('church.listCampusServiceTimes'),
		listCountries: op('church.listCountries'),
		listCustomFields: op('church.listCustomFields'),
		listEnvelopeUserOptions: op('church.listEnvelopeUserOptions'),
		listEthnicities: op('church.listEthnicities'),
		listHomeboundMinistryOptions: op('church.listHomeboundMinistryOptions'),
		listLeadershipRoles: op('church.listLeadershipRoles'),
		listMembershipTypes: op('church.listMembershipTypes'),
		listMobileCarriers: op('church.listMobileCarriers'),
		listPreferredLanguages: op('church.listPreferredLanguages'),
		listReasonsLeft: op('church.listReasonsLeft'),
		listReligions: op('church.listReligions'),
		listSchoolGrades: op('church.listSchoolGrades'),
		listSchools: op('church.listSchools'),
		listServices: op('church.listServices'),
		listSocialNetworks: op('church.listSocialNetworks'),
		updatePrivacyDefaults: op('church.updatePrivacyDefaults'),
	},
	departments: {
		list: op('departments.list'),
		listIndividualsDepartments: op('departments.listIndividualsDepartments'),
	},
	eventPositions: {
		copyEventPositionAssignments: op(
			'eventPositions.copyEventPositionAssignments',
		),
		createAssignment: op('eventPositions.createAssignment'),
		listCandidates: op('eventPositions.listCandidates'),
		update: op('eventPositions.update'),
		updateAssociatedTimes: op('eventPositions.updateAssociatedTimes'),
	},
	eventTeams: {
		updateAssociatedTimes: op('eventTeams.updateAssociatedTimes'),
	},
	events: {
		assignEventAttendanceGrouping: op('events.assignEventAttendanceGrouping'),
		create: op('events.create'),
		createSharedCampuses: op('events.createSharedCampuses'),
		delete: op('events.delete'),
		deleteOccurrence: op('events.deleteOccurrence'),
		deletePhoto: op('events.deletePhoto'),
		get: op('events.get'),
		getCalendar: op('events.getCalendar'),
		getOccurrence: op('events.getOccurrence'),
		getRegistration: op('events.getRegistration'),
		getSummary: op('events.getSummary'),
		list: op('events.list'),
		listAttendees: op('events.listAttendees'),
		listCalendar: op('events.listCalendar'),
		listCandidates: op('events.listCandidates'),
		listGuests: op('events.listGuests'),
		listIndividualAdminEvents: op('events.listIndividualAdminEvents'),
		listIndividualCalendar: op('events.listIndividualCalendar'),
		listResources: op('events.listResources'),
		listRooms: op('events.listRooms'),
		listSharedCampuses: op('events.listSharedCampuses'),
		listSharedEvent: op('events.listSharedEvent'),
		listSharedEvents: op('events.listSharedEvents'),
		registerIndividual: op('events.registerIndividual'),
		search: op('events.search'),
		update: op('events.update'),
		updateAttendees: op('events.updateAttendees'),
		updateInvitationSettings: op('events.updateInvitationSettings'),
		updateRegistration: op('events.updateRegistration'),
		updateSharedCampus: op('events.updateSharedCampus'),
		updateSummary: op('events.updateSummary'),
	},
	families: {
		create: op('families.create'),
		deletePhoto: op('families.deletePhoto'),
		get: op('families.get'),
		list: op('families.list'),
		listFamilyMetricsGiving: op('families.listFamilyMetricsGiving'),
		listFamilyNotes: op('families.listFamilyNotes'),
		update: op('families.update'),
	},
	files: {
		deleteIndividualFile: op('files.deleteIndividualFile'),
		get: op('files.get'),
		importIndividuals: op('files.importIndividuals'),
		importSacraments: op('files.importSacraments'),
		listIndividualFiles: op('files.listIndividualFiles'),
		updateIndividualFile: op('files.updateIndividualFile'),
		upload: op('files.upload'),
		uploadIndividualFile: op('files.uploadIndividualFile'),
	},
	forms: {
		addManager: op('forms.addManager'),
		createAutomation: op('forms.createAutomation'),
		createResponse: op('forms.createResponse'),
		deleteAutomation: op('forms.deleteAutomation'),
		deleteManager: op('forms.deleteManager'),
		get: op('forms.get'),
		getIndividualForms: op('forms.getIndividualForms'),
		getResponse: op('forms.getResponse'),
		list: op('forms.list'),
		listAutomations: op('forms.listAutomations'),
		listIndividualFormResponses: op('forms.listIndividualFormResponses'),
		listQuestions: op('forms.listQuestions'),
		listRespondents: op('forms.listRespondents'),
		listResponses: op('forms.listResponses'),
		updateAutomation: op('forms.updateAutomation'),
	},
	groups: {
		addMembers: op('groups.addMembers'),
		createMessageComment: op('groups.createMessageComment'),
		deleteMembers: op('groups.deleteMembers'),
		deleteMessage: op('groups.deleteMessage'),
		deleteMessageComment: op('groups.deleteMessageComment'),
		deletePhoto: op('groups.deletePhoto'),
		get: op('groups.get'),
		getAttendanceNeededCount: op('groups.getAttendanceNeededCount'),
		getIndividualsGroup: op('groups.getIndividualsGroup'),
		getMessage: op('groups.getMessage'),
		getSettings: op('groups.getSettings'),
		joinGroup: op('groups.joinGroup'),
		leaveGroup: op('groups.leaveGroup'),
		list: op('groups.list'),
		listAdmin: op('groups.listAdmin'),
		listAreas: op('groups.listAreas'),
		listAttendance: op('groups.listAttendance'),
		listAttendanceGroupings: op('groups.listAttendanceGroupings'),
		listCalendar: op('groups.listCalendar'),
		listEventOwnerCandidates: op('groups.listEventOwnerCandidates'),
		listEvents: op('groups.listEvents'),
		listIndividualsGroups: op('groups.listIndividualsGroups'),
		listIndividualsGroupsHistory: op('groups.listIndividualsGroupsHistory'),
		listIndividualsRequestingToJoinGroup: op(
			'groups.listIndividualsRequestingToJoinGroup',
		),
		listLeaders: op('groups.listLeaders'),
		listMeetDays: op('groups.listMeetDays'),
		listMeetTimes: op('groups.listMeetTimes'),
		listMembers: op('groups.listMembers'),
		listMessageComments: op('groups.listMessageComments'),
		listMessages: op('groups.listMessages'),
		listSpecialDays: op('groups.listSpecialDays'),
		listTypes: op('groups.listTypes'),
		searchParticipantCandidates: op('groups.searchParticipantCandidates'),
		syncGroupAttendanceGroupings: op('groups.syncGroupAttendanceGroupings'),
		update: op('groups.update'),
		updateIndividualGroups: op('groups.updateIndividualGroups'),
		updateIndividualsGroup: op('groups.updateIndividualsGroup'),
		updateMemberRoles: op('groups.updateMemberRoles'),
		updateMembers: op('groups.updateMembers'),
		updateMessage: op('groups.updateMessage'),
		updateMessageComment: op('groups.updateMessageComment'),
		updateSettings: op('groups.updateSettings'),
	},
	individuals: {
		create: op('individuals.create'),
		createNote: op('individuals.createNote'),
		deleteMessage: op('individuals.deleteMessage'),
		deleteMessageReply: op('individuals.deleteMessageReply'),
		deletePhoto: op('individuals.deletePhoto'),
		get: op('individuals.get'),
		getDuplicateIndividualsForIndividual: op(
			'individuals.getDuplicateIndividualsForIndividual',
		),
		getIgnoredIndividualsForIndividual: op(
			'individuals.getIgnoredIndividualsForIndividual',
		),
		getMergedIndividualHistory: op('individuals.getMergedIndividualHistory'),
		getMetricsDuplicates: op('individuals.getMetricsDuplicates'),
		getMetricsFormResponses: op('individuals.getMetricsFormResponses'),
		getMetricsGroups: op('individuals.getMetricsGroups'),
		getPrivacySettings: op('individuals.getPrivacySettings'),
		list: op('individuals.list'),
		listAbilities: op('individuals.listAbilities'),
		listCategorizedTimelines: op('individuals.listCategorizedTimelines'),
		listContextualTimelines: op('individuals.listContextualTimelines'),
		listDuplicateIndividuals: op('individuals.listDuplicateIndividuals'),
		listGifts: op('individuals.listGifts'),
		listHistory: op('individuals.listHistory'),
		listMergeIndividuals: op('individuals.listMergeIndividuals'),
		listMessageReplies: op('individuals.listMessageReplies'),
		listMessages: op('individuals.listMessages'),
		listMetricsAttendance: op('individuals.listMetricsAttendance'),
		listMetricsAttendanceRange: op('individuals.listMetricsAttendanceRange'),
		listMetricsGiving: op('individuals.listMetricsGiving'),
		listMetricsGivingRange: op('individuals.listMetricsGivingRange'),
		listMetricsGroupsHistory: op('individuals.listMetricsGroupsHistory'),
		listMetricsServing: op('individuals.listMetricsServing'),
		listMetricsServingRange: op('individuals.listMetricsServingRange'),
		listNotes: op('individuals.listNotes'),
		listPassions: op('individuals.listPassions'),
		listPledges: op('individuals.listPledges'),
		listScheduledGifts: op('individuals.listScheduledGifts'),
		listSocialNetworks: op('individuals.listSocialNetworks'),
		listTimeline: op('individuals.listTimeline'),
		mergeIndividuals: op('individuals.mergeIndividuals'),
		sendIndividualMessage: op('individuals.sendIndividualMessage'),
		sendIndividualMessageReply: op('individuals.sendIndividualMessageReply'),
		update: op('individuals.update'),
		updateContactInfo: op('individuals.updateContactInfo'),
		updateMessage: op('individuals.updateMessage'),
		updateMessageReply: op('individuals.updateMessageReply'),
		updatePrivacySettings: op('individuals.updatePrivacySettings'),
		updateScheduledGift: op('individuals.updateScheduledGift'),
		updateSocialNetworks: op('individuals.updateSocialNetworks'),
	},
	needs: {
		create: op('needs.create'),
		createItem: op('needs.createItem'),
		delete: op('needs.delete'),
		deleteItem: op('needs.deleteItem'),
		deleteItemAssignee: op('needs.deleteItemAssignee'),
		listGroupNeeds: op('needs.listGroupNeeds'),
		listIndividualNeeds: op('needs.listIndividualNeeds'),
		listItems: op('needs.listItems'),
		reassignNeedCoordinator: op('needs.reassignNeedCoordinator'),
		sendNeedInformEmail: op('needs.sendNeedInformEmail'),
		update: op('needs.update'),
		updateItem: op('needs.updateItem'),
		updateItemAssignee: op('needs.updateItemAssignee'),
	},
	notes: {
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		listIndividualNoteLeaders: op('notes.listIndividualNoteLeaders'),
		update: op('notes.update'),
	},
	sacraments: {
		create: op('sacraments.create'),
		deleteIndividualSacrament: op('sacraments.deleteIndividualSacrament'),
		get: op('sacraments.get'),
		updateIndividualSacrament: op('sacraments.updateIndividualSacrament'),
	},
	savedSearches: {
		addUpdateSavedAdvancedSearchIndividual: op(
			'savedSearches.addUpdateSavedAdvancedSearchIndividual',
		),
		deleteSavedSearch: op('savedSearches.deleteSavedSearch'),
		duplicateSavedAdvancedSearch: op(
			'savedSearches.duplicateSavedAdvancedSearch',
		),
		leaveSavedSearch: op('savedSearches.leaveSavedSearch'),
		listSavedAdvancedSearch: op('savedSearches.listSavedAdvancedSearch'),
		listSavedAdvancedSearchIndividual: op(
			'savedSearches.listSavedAdvancedSearchIndividual',
		),
		listSavedAdvancedSearchIndividuals: op(
			'savedSearches.listSavedAdvancedSearchIndividuals',
		),
		listSavedAdvancedSearches: op('savedSearches.listSavedAdvancedSearches'),
		listSavedAdvancedSearchesList: op(
			'savedSearches.listSavedAdvancedSearchesList',
		),
		updateSavedSearchIndividualStar: op(
			'savedSearches.updateSavedSearchIndividualStar',
		),
	},
	scheduleCategories: {
		createCategoryFile: op('scheduleCategories.createCategoryFile'),
		createCategoryOrganizer: op('scheduleCategories.createCategoryOrganizer'),
		createPlanOrganizer: op('scheduleCategories.createPlanOrganizer'),
		createScheduleCategory: op('scheduleCategories.createScheduleCategory'),
		createScheduleServicePlan: op(
			'scheduleCategories.createScheduleServicePlan',
		),
		createServingRotationPlan: op(
			'scheduleCategories.createServingRotationPlan',
		),
		deleteEvents: op('scheduleCategories.deleteEvents'),
		deletePlanOrganizer: op('scheduleCategories.deletePlanOrganizer'),
		deleteScheduleCategory: op('scheduleCategories.deleteScheduleCategory'),
		deleteSchedules: op('scheduleCategories.deleteSchedules'),
		deleteServingRotationPlan: op(
			'scheduleCategories.deleteServingRotationPlan',
		),
		get: op('scheduleCategories.get'),
		getNotificationMetrics: op('scheduleCategories.getNotificationMetrics'),
		list: op('scheduleCategories.list'),
		listCategoryEvents: op('scheduleCategories.listCategoryEvents'),
		listCategoryIndividuals: op('scheduleCategories.listCategoryIndividuals'),
		listCategoryOrganizers: op('scheduleCategories.listCategoryOrganizers'),
		listPlanOrganizers: op('scheduleCategories.listPlanOrganizers'),
		listScheduleDates: op('scheduleCategories.listScheduleDates'),
		listScheduleServicePlan: op('scheduleCategories.listScheduleServicePlan'),
		listServingRotations: op('scheduleCategories.listServingRotations'),
		messageVolunteers: op('scheduleCategories.messageVolunteers'),
		sendScheduleCategoryNotifications: op(
			'scheduleCategories.sendScheduleCategoryNotifications',
		),
		updateScheduleCategory: op('scheduleCategories.updateScheduleCategory'),
		updateServingRotationPlan: op(
			'scheduleCategories.updateServingRotationPlan',
		),
	},
	scheduleEvents: {
		assignServingRotationToEvent: op(
			'scheduleEvents.assignServingRotationToEvent',
		),
		conflictsServingRotationToEvent: op(
			'scheduleEvents.conflictsServingRotationToEvent',
		),
		copyEventAssignmentsEvent: op('scheduleEvents.copyEventAssignmentsEvent'),
		copyEventsAssignmentsEvent: op('scheduleEvents.copyEventsAssignmentsEvent'),
		createEventFile: op('scheduleEvents.createEventFile'),
		getSchedulingEvent: op('scheduleEvents.getSchedulingEvent'),
		setCheckinLabels: op('scheduleEvents.setCheckinLabels'),
		updateEventPositionsAssociatedTimes: op(
			'scheduleEvents.updateEventPositionsAssociatedTimes',
		),
		updateSchedulingEvent: op('scheduleEvents.updateSchedulingEvent'),
	},
	scheduleFamilies: {
		createFamilyBlockoutDate: op('scheduleFamilies.createFamilyBlockoutDate'),
		listFamilyAssignments: op('scheduleFamilies.listFamilyAssignments'),
		listFamilyBlockoutDates: op('scheduleFamilies.listFamilyBlockoutDates'),
		listFamilyOpenEventPositions: op(
			'scheduleFamilies.listFamilyOpenEventPositions',
		),
		updateFamilyAssignments: op('scheduleFamilies.updateFamilyAssignments'),
	},
	scheduleIndividuals: {
		createIndividualBlockoutDate: op(
			'scheduleIndividuals.createIndividualBlockoutDate',
		),
		createVolunteerPosition: op('scheduleIndividuals.createVolunteerPosition'),
		getIndividualOpenEventPosition: op(
			'scheduleIndividuals.getIndividualOpenEventPosition',
		),
		getIndividualUnifiedServingPreferences: op(
			'scheduleIndividuals.getIndividualUnifiedServingPreferences',
		),
		listIndividualBlockoutDates: op(
			'scheduleIndividuals.listIndividualBlockoutDates',
		),
		listIndividualOpenEventPositions: op(
			'scheduleIndividuals.listIndividualOpenEventPositions',
		),
		listIndividualPositions: op('scheduleIndividuals.listIndividualPositions'),
		updateIndividualUnifiedServingPreferences: op(
			'scheduleIndividuals.updateIndividualUnifiedServingPreferences',
		),
	},
	schedulePositions: {
		createVolunteer: op('schedulePositions.createVolunteer'),
		migrateVolunteer: op('schedulePositions.migrateVolunteer'),
		searchPositions: op('schedulePositions.searchPositions'),
		updatePosition: op('schedulePositions.updatePosition'),
	},
	scheduleTeams: {
		createTeamOrganizer: op('scheduleTeams.createTeamOrganizer'),
		deleteTeamOrganizer: op('scheduleTeams.deleteTeamOrganizer'),
		listTeamOrganizers: op('scheduleTeams.listTeamOrganizers'),
		searchTeams: op('scheduleTeams.searchTeams'),
	},
	schedules: {
		createMany: op('schedules.createMany'),
		createOrganizer: op('schedules.createOrganizer'),
		createServingReminderTime: op('schedules.createServingReminderTime'),
		delete: op('schedules.delete'),
		deleteOrganizer: op('schedules.deleteOrganizer'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		listAssignmentMetrics: op('schedules.listAssignmentMetrics'),
		listOrganizer: op('schedules.listOrganizer'),
		listServingReminderTimes: op('schedules.listServingReminderTimes'),
		messageSchedulers: op('schedules.messageSchedulers'),
		openEventPositions: op('schedules.openEventPositions'),
		openScheduleNotification: op('schedules.openScheduleNotification'),
		openScheduleNotificationRecipients: op(
			'schedules.openScheduleNotificationRecipients',
		),
		update: op('schedules.update'),
	},
	scheduling: {
		listIndividualAssignments: op('scheduling.listIndividualAssignments'),
		updateIndividualAssignments: op('scheduling.updateIndividualAssignments'),
	},
	search: {
		listDepartmentDetailAdvancedSearchResults: op(
			'search.listDepartmentDetailAdvancedSearchResults',
		),
		listEventAttendanceAdvancedSearchResults: op(
			'search.listEventAttendanceAdvancedSearchResults',
		),
		listGroupAdvancedSearchResults: op('search.listGroupAdvancedSearchResults'),
		listIndividualAdvancedSearchResults: op(
			'search.listIndividualAdvancedSearchResults',
		),
		listIndividualGroupAdvancedSearchResults: op(
			'search.listIndividualGroupAdvancedSearchResults',
		),
		listScheduleAdvancedSearchResults: op(
			'search.listScheduleAdvancedSearchResults',
		),
		listScheduleFileAdvancedSearchResults: op(
			'search.listScheduleFileAdvancedSearchResults',
		),
		listScheduleTotalAdvancedSearchResults: op(
			'search.listScheduleTotalAdvancedSearchResults',
		),
		listSchedulingAssignmentAdvancedSearchResults: op(
			'search.listSchedulingAssignmentAdvancedSearchResults',
		),
		listSchedulingCategoriesAdvancedSearchResults: op(
			'search.listSchedulingCategoriesAdvancedSearchResults',
		),
		listSchedulingIndividualAdvancedSearchResults: op(
			'search.listSchedulingIndividualAdvancedSearchResults',
		),
		listSchedulingOrganizerAdvancedSearchResults: op(
			'search.listSchedulingOrganizerAdvancedSearchResults',
		),
		listSchedulingPositionAdvancedSearchResults: op(
			'search.listSchedulingPositionAdvancedSearchResults',
		),
		listSchedulingVolunteerAdvancedSearchResults: op(
			'search.listSchedulingVolunteerAdvancedSearchResults',
		),
		listSongAdvancedSearchResults: op('search.listSongAdvancedSearchResults'),
		saveAdvancedSearch: op('search.saveAdvancedSearch'),
		updateAdvancedSearch: op('search.updateAdvancedSearch'),
	},
	servicePlans: {
		createScheduleServicePlanItem: op(
			'servicePlans.createScheduleServicePlanItem',
		),
		deleteScheduleServicePlan: op('servicePlans.deleteScheduleServicePlan'),
		deleteScheduleServicePlanItem: op(
			'servicePlans.deleteScheduleServicePlanItem',
		),
		updateBulkServicePlanItems: op('servicePlans.updateBulkServicePlanItems'),
		updateScheduleServicePlan: op('servicePlans.updateScheduleServicePlan'),
		updateScheduleServicePlanItem: op(
			'servicePlans.updateScheduleServicePlanItem',
		),
	},
	servingReminders: {
		deleteTime: op('servingReminders.deleteTime'),
		updateTime: op('servingReminders.updateTime'),
	},
	servingRotations: {
		createPositionAssignment: op('servingRotations.createPositionAssignment'),
		listPositionCandidates: op('servingRotations.listPositionCandidates'),
		updatePosition: op('servingRotations.updatePosition'),
	},
	session: {
		get: op('session.get'),
	},
	settings: {
		listFinancialSettings: op('settings.listFinancialSettings'),
		updateFinancialSettings: op('settings.updateFinancialSettings'),
	},
	songs: {
		getDetail: op('songs.getDetail'),
		getVersionLinks: op('songs.getVersionLinks'),
	},
	stepIndividuals: {
		complete: op('stepIndividuals.complete'),
		delete: op('stepIndividuals.delete'),
		get: op('stepIndividuals.get'),
		list: op('stepIndividuals.list'),
		update: op('stepIndividuals.update'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
		useTemplateToCreateEntity: op('templates.useTemplateToCreateEntity'),
	},
	volunteers: {
		update: op('volunteers.update'),
	},
	workflowSteps: {
		get: op('workflowSteps.get'),
		list: op('workflowSteps.list'),
		listForWorkflow: op('workflowSteps.listForWorkflow'),
		listManagers: op('workflowSteps.listManagers'),
	},
	workflows: {
		get: op('workflows.get'),
		list: op('workflows.list'),
		listManagers: op('workflows.listManagers'),
	},
} as const;

export const pushpaychmsEndpointSchemas = {
	'assignmentSwaps.get': pushpaychmsSchemaEntry('assignmentSwaps.get'),
	'assignmentSwaps.update': pushpaychmsSchemaEntry('assignmentSwaps.update'),
	'assignments.createSwap': pushpaychmsSchemaEntry('assignments.createSwap'),
	'assignments.delete': pushpaychmsSchemaEntry('assignments.delete'),
	'assignments.deleteMany': pushpaychmsSchemaEntry('assignments.deleteMany'),
	'assignments.get': pushpaychmsSchemaEntry('assignments.get'),
	'assignments.getAssociatedTimes': pushpaychmsSchemaEntry(
		'assignments.getAssociatedTimes',
	),
	'assignments.getAvailableAssignmentSwaps': pushpaychmsSchemaEntry(
		'assignments.getAvailableAssignmentSwaps',
	),
	'assignments.update': pushpaychmsSchemaEntry('assignments.update'),
	'assignments.updateAssociatedTimes': pushpaychmsSchemaEntry(
		'assignments.updateAssociatedTimes',
	),
	'autoSchedule.autoScheduleAssignments': pushpaychmsSchemaEntry(
		'autoSchedule.autoScheduleAssignments',
	),
	'blockoutDates.deleteIndividualBlockoutDate': pushpaychmsSchemaEntry(
		'blockoutDates.deleteIndividualBlockoutDate',
	),
	'blockoutDates.deleteIndividualBlockoutDateOccurrence':
		pushpaychmsSchemaEntry(
			'blockoutDates.deleteIndividualBlockoutDateOccurrence',
		),
	'blockoutDates.updateIndividualBlockoutDate': pushpaychmsSchemaEntry(
		'blockoutDates.updateIndividualBlockoutDate',
	),
	'campuses.list': pushpaychmsSchemaEntry('campuses.list'),
	'campuses.updateCampus': pushpaychmsSchemaEntry('campuses.updateCampus'),
	'church.addIndividualFavoriteCampus': pushpaychmsSchemaEntry(
		'church.addIndividualFavoriteCampus',
	),
	'church.deleteIndividualFavoriteCampus': pushpaychmsSchemaEntry(
		'church.deleteIndividualFavoriteCampus',
	),
	'church.get': pushpaychmsSchemaEntry('church.get'),
	'church.getPrivacyDefaults': pushpaychmsSchemaEntry(
		'church.getPrivacyDefaults',
	),
	'church.listAreasOfTown': pushpaychmsSchemaEntry('church.listAreasOfTown'),
	'church.listAttendanceGroupings': pushpaychmsSchemaEntry(
		'church.listAttendanceGroupings',
	),
	'church.listCampusServiceTimes': pushpaychmsSchemaEntry(
		'church.listCampusServiceTimes',
	),
	'church.listCountries': pushpaychmsSchemaEntry('church.listCountries'),
	'church.listCustomFields': pushpaychmsSchemaEntry('church.listCustomFields'),
	'church.listEnvelopeUserOptions': pushpaychmsSchemaEntry(
		'church.listEnvelopeUserOptions',
	),
	'church.listEthnicities': pushpaychmsSchemaEntry('church.listEthnicities'),
	'church.listHomeboundMinistryOptions': pushpaychmsSchemaEntry(
		'church.listHomeboundMinistryOptions',
	),
	'church.listLeadershipRoles': pushpaychmsSchemaEntry(
		'church.listLeadershipRoles',
	),
	'church.listMembershipTypes': pushpaychmsSchemaEntry(
		'church.listMembershipTypes',
	),
	'church.listMobileCarriers': pushpaychmsSchemaEntry(
		'church.listMobileCarriers',
	),
	'church.listPreferredLanguages': pushpaychmsSchemaEntry(
		'church.listPreferredLanguages',
	),
	'church.listReasonsLeft': pushpaychmsSchemaEntry('church.listReasonsLeft'),
	'church.listReligions': pushpaychmsSchemaEntry('church.listReligions'),
	'church.listSchoolGrades': pushpaychmsSchemaEntry('church.listSchoolGrades'),
	'church.listSchools': pushpaychmsSchemaEntry('church.listSchools'),
	'church.listServices': pushpaychmsSchemaEntry('church.listServices'),
	'church.listSocialNetworks': pushpaychmsSchemaEntry(
		'church.listSocialNetworks',
	),
	'church.updatePrivacyDefaults': pushpaychmsSchemaEntry(
		'church.updatePrivacyDefaults',
	),
	'departments.list': pushpaychmsSchemaEntry('departments.list'),
	'departments.listIndividualsDepartments': pushpaychmsSchemaEntry(
		'departments.listIndividualsDepartments',
	),
	'eventPositions.copyEventPositionAssignments': pushpaychmsSchemaEntry(
		'eventPositions.copyEventPositionAssignments',
	),
	'eventPositions.createAssignment': pushpaychmsSchemaEntry(
		'eventPositions.createAssignment',
	),
	'eventPositions.listCandidates': pushpaychmsSchemaEntry(
		'eventPositions.listCandidates',
	),
	'eventPositions.update': pushpaychmsSchemaEntry('eventPositions.update'),
	'eventPositions.updateAssociatedTimes': pushpaychmsSchemaEntry(
		'eventPositions.updateAssociatedTimes',
	),
	'eventTeams.updateAssociatedTimes': pushpaychmsSchemaEntry(
		'eventTeams.updateAssociatedTimes',
	),
	'events.assignEventAttendanceGrouping': pushpaychmsSchemaEntry(
		'events.assignEventAttendanceGrouping',
	),
	'events.create': pushpaychmsSchemaEntry('events.create'),
	'events.createSharedCampuses': pushpaychmsSchemaEntry(
		'events.createSharedCampuses',
	),
	'events.delete': pushpaychmsSchemaEntry('events.delete'),
	'events.deleteOccurrence': pushpaychmsSchemaEntry('events.deleteOccurrence'),
	'events.deletePhoto': pushpaychmsSchemaEntry('events.deletePhoto'),
	'events.get': pushpaychmsSchemaEntry('events.get'),
	'events.getCalendar': pushpaychmsSchemaEntry('events.getCalendar'),
	'events.getOccurrence': pushpaychmsSchemaEntry('events.getOccurrence'),
	'events.getRegistration': pushpaychmsSchemaEntry('events.getRegistration'),
	'events.getSummary': pushpaychmsSchemaEntry('events.getSummary'),
	'events.list': pushpaychmsSchemaEntry('events.list'),
	'events.listAttendees': pushpaychmsSchemaEntry('events.listAttendees'),
	'events.listCalendar': pushpaychmsSchemaEntry('events.listCalendar'),
	'events.listCandidates': pushpaychmsSchemaEntry('events.listCandidates'),
	'events.listGuests': pushpaychmsSchemaEntry('events.listGuests'),
	'events.listIndividualAdminEvents': pushpaychmsSchemaEntry(
		'events.listIndividualAdminEvents',
	),
	'events.listIndividualCalendar': pushpaychmsSchemaEntry(
		'events.listIndividualCalendar',
	),
	'events.listResources': pushpaychmsSchemaEntry('events.listResources'),
	'events.listRooms': pushpaychmsSchemaEntry('events.listRooms'),
	'events.listSharedCampuses': pushpaychmsSchemaEntry(
		'events.listSharedCampuses',
	),
	'events.listSharedEvent': pushpaychmsSchemaEntry('events.listSharedEvent'),
	'events.listSharedEvents': pushpaychmsSchemaEntry('events.listSharedEvents'),
	'events.registerIndividual': pushpaychmsSchemaEntry(
		'events.registerIndividual',
	),
	'events.search': pushpaychmsSchemaEntry('events.search'),
	'events.update': pushpaychmsSchemaEntry('events.update'),
	'events.updateAttendees': pushpaychmsSchemaEntry('events.updateAttendees'),
	'events.updateInvitationSettings': pushpaychmsSchemaEntry(
		'events.updateInvitationSettings',
	),
	'events.updateRegistration': pushpaychmsSchemaEntry(
		'events.updateRegistration',
	),
	'events.updateSharedCampus': pushpaychmsSchemaEntry(
		'events.updateSharedCampus',
	),
	'events.updateSummary': pushpaychmsSchemaEntry('events.updateSummary'),
	'families.create': pushpaychmsSchemaEntry('families.create'),
	'families.deletePhoto': pushpaychmsSchemaEntry('families.deletePhoto'),
	'families.get': pushpaychmsSchemaEntry('families.get'),
	'families.list': pushpaychmsSchemaEntry('families.list'),
	'families.listFamilyMetricsGiving': pushpaychmsSchemaEntry(
		'families.listFamilyMetricsGiving',
	),
	'families.listFamilyNotes': pushpaychmsSchemaEntry(
		'families.listFamilyNotes',
	),
	'families.update': pushpaychmsSchemaEntry('families.update'),
	'files.deleteIndividualFile': pushpaychmsSchemaEntry(
		'files.deleteIndividualFile',
	),
	'files.get': pushpaychmsSchemaEntry('files.get'),
	'files.importIndividuals': pushpaychmsSchemaEntry('files.importIndividuals'),
	'files.importSacraments': pushpaychmsSchemaEntry('files.importSacraments'),
	'files.listIndividualFiles': pushpaychmsSchemaEntry(
		'files.listIndividualFiles',
	),
	'files.updateIndividualFile': pushpaychmsSchemaEntry(
		'files.updateIndividualFile',
	),
	'files.upload': pushpaychmsSchemaEntry('files.upload'),
	'files.uploadIndividualFile': pushpaychmsSchemaEntry(
		'files.uploadIndividualFile',
	),
	'forms.addManager': pushpaychmsSchemaEntry('forms.addManager'),
	'forms.createAutomation': pushpaychmsSchemaEntry('forms.createAutomation'),
	'forms.createResponse': pushpaychmsSchemaEntry('forms.createResponse'),
	'forms.deleteAutomation': pushpaychmsSchemaEntry('forms.deleteAutomation'),
	'forms.deleteManager': pushpaychmsSchemaEntry('forms.deleteManager'),
	'forms.get': pushpaychmsSchemaEntry('forms.get'),
	'forms.getIndividualForms': pushpaychmsSchemaEntry(
		'forms.getIndividualForms',
	),
	'forms.getResponse': pushpaychmsSchemaEntry('forms.getResponse'),
	'forms.list': pushpaychmsSchemaEntry('forms.list'),
	'forms.listAutomations': pushpaychmsSchemaEntry('forms.listAutomations'),
	'forms.listIndividualFormResponses': pushpaychmsSchemaEntry(
		'forms.listIndividualFormResponses',
	),
	'forms.listQuestions': pushpaychmsSchemaEntry('forms.listQuestions'),
	'forms.listRespondents': pushpaychmsSchemaEntry('forms.listRespondents'),
	'forms.listResponses': pushpaychmsSchemaEntry('forms.listResponses'),
	'forms.updateAutomation': pushpaychmsSchemaEntry('forms.updateAutomation'),
	'groups.addMembers': pushpaychmsSchemaEntry('groups.addMembers'),
	'groups.createMessageComment': pushpaychmsSchemaEntry(
		'groups.createMessageComment',
	),
	'groups.deleteMembers': pushpaychmsSchemaEntry('groups.deleteMembers'),
	'groups.deleteMessage': pushpaychmsSchemaEntry('groups.deleteMessage'),
	'groups.deleteMessageComment': pushpaychmsSchemaEntry(
		'groups.deleteMessageComment',
	),
	'groups.deletePhoto': pushpaychmsSchemaEntry('groups.deletePhoto'),
	'groups.get': pushpaychmsSchemaEntry('groups.get'),
	'groups.getAttendanceNeededCount': pushpaychmsSchemaEntry(
		'groups.getAttendanceNeededCount',
	),
	'groups.getIndividualsGroup': pushpaychmsSchemaEntry(
		'groups.getIndividualsGroup',
	),
	'groups.getMessage': pushpaychmsSchemaEntry('groups.getMessage'),
	'groups.getSettings': pushpaychmsSchemaEntry('groups.getSettings'),
	'groups.joinGroup': pushpaychmsSchemaEntry('groups.joinGroup'),
	'groups.leaveGroup': pushpaychmsSchemaEntry('groups.leaveGroup'),
	'groups.list': pushpaychmsSchemaEntry('groups.list'),
	'groups.listAdmin': pushpaychmsSchemaEntry('groups.listAdmin'),
	'groups.listAreas': pushpaychmsSchemaEntry('groups.listAreas'),
	'groups.listAttendance': pushpaychmsSchemaEntry('groups.listAttendance'),
	'groups.listAttendanceGroupings': pushpaychmsSchemaEntry(
		'groups.listAttendanceGroupings',
	),
	'groups.listCalendar': pushpaychmsSchemaEntry('groups.listCalendar'),
	'groups.listEventOwnerCandidates': pushpaychmsSchemaEntry(
		'groups.listEventOwnerCandidates',
	),
	'groups.listEvents': pushpaychmsSchemaEntry('groups.listEvents'),
	'groups.listIndividualsGroups': pushpaychmsSchemaEntry(
		'groups.listIndividualsGroups',
	),
	'groups.listIndividualsGroupsHistory': pushpaychmsSchemaEntry(
		'groups.listIndividualsGroupsHistory',
	),
	'groups.listIndividualsRequestingToJoinGroup': pushpaychmsSchemaEntry(
		'groups.listIndividualsRequestingToJoinGroup',
	),
	'groups.listLeaders': pushpaychmsSchemaEntry('groups.listLeaders'),
	'groups.listMeetDays': pushpaychmsSchemaEntry('groups.listMeetDays'),
	'groups.listMeetTimes': pushpaychmsSchemaEntry('groups.listMeetTimes'),
	'groups.listMembers': pushpaychmsSchemaEntry('groups.listMembers'),
	'groups.listMessageComments': pushpaychmsSchemaEntry(
		'groups.listMessageComments',
	),
	'groups.listMessages': pushpaychmsSchemaEntry('groups.listMessages'),
	'groups.listSpecialDays': pushpaychmsSchemaEntry('groups.listSpecialDays'),
	'groups.listTypes': pushpaychmsSchemaEntry('groups.listTypes'),
	'groups.searchParticipantCandidates': pushpaychmsSchemaEntry(
		'groups.searchParticipantCandidates',
	),
	'groups.syncGroupAttendanceGroupings': pushpaychmsSchemaEntry(
		'groups.syncGroupAttendanceGroupings',
	),
	'groups.update': pushpaychmsSchemaEntry('groups.update'),
	'groups.updateIndividualGroups': pushpaychmsSchemaEntry(
		'groups.updateIndividualGroups',
	),
	'groups.updateIndividualsGroup': pushpaychmsSchemaEntry(
		'groups.updateIndividualsGroup',
	),
	'groups.updateMemberRoles': pushpaychmsSchemaEntry(
		'groups.updateMemberRoles',
	),
	'groups.updateMembers': pushpaychmsSchemaEntry('groups.updateMembers'),
	'groups.updateMessage': pushpaychmsSchemaEntry('groups.updateMessage'),
	'groups.updateMessageComment': pushpaychmsSchemaEntry(
		'groups.updateMessageComment',
	),
	'groups.updateSettings': pushpaychmsSchemaEntry('groups.updateSettings'),
	'individuals.create': pushpaychmsSchemaEntry('individuals.create'),
	'individuals.createNote': pushpaychmsSchemaEntry('individuals.createNote'),
	'individuals.deleteMessage': pushpaychmsSchemaEntry(
		'individuals.deleteMessage',
	),
	'individuals.deleteMessageReply': pushpaychmsSchemaEntry(
		'individuals.deleteMessageReply',
	),
	'individuals.deletePhoto': pushpaychmsSchemaEntry('individuals.deletePhoto'),
	'individuals.get': pushpaychmsSchemaEntry('individuals.get'),
	'individuals.getDuplicateIndividualsForIndividual': pushpaychmsSchemaEntry(
		'individuals.getDuplicateIndividualsForIndividual',
	),
	'individuals.getIgnoredIndividualsForIndividual': pushpaychmsSchemaEntry(
		'individuals.getIgnoredIndividualsForIndividual',
	),
	'individuals.getMergedIndividualHistory': pushpaychmsSchemaEntry(
		'individuals.getMergedIndividualHistory',
	),
	'individuals.getMetricsDuplicates': pushpaychmsSchemaEntry(
		'individuals.getMetricsDuplicates',
	),
	'individuals.getMetricsFormResponses': pushpaychmsSchemaEntry(
		'individuals.getMetricsFormResponses',
	),
	'individuals.getMetricsGroups': pushpaychmsSchemaEntry(
		'individuals.getMetricsGroups',
	),
	'individuals.getPrivacySettings': pushpaychmsSchemaEntry(
		'individuals.getPrivacySettings',
	),
	'individuals.list': pushpaychmsSchemaEntry('individuals.list'),
	'individuals.listAbilities': pushpaychmsSchemaEntry(
		'individuals.listAbilities',
	),
	'individuals.listCategorizedTimelines': pushpaychmsSchemaEntry(
		'individuals.listCategorizedTimelines',
	),
	'individuals.listContextualTimelines': pushpaychmsSchemaEntry(
		'individuals.listContextualTimelines',
	),
	'individuals.listDuplicateIndividuals': pushpaychmsSchemaEntry(
		'individuals.listDuplicateIndividuals',
	),
	'individuals.listGifts': pushpaychmsSchemaEntry('individuals.listGifts'),
	'individuals.listHistory': pushpaychmsSchemaEntry('individuals.listHistory'),
	'individuals.listMergeIndividuals': pushpaychmsSchemaEntry(
		'individuals.listMergeIndividuals',
	),
	'individuals.listMessageReplies': pushpaychmsSchemaEntry(
		'individuals.listMessageReplies',
	),
	'individuals.listMessages': pushpaychmsSchemaEntry(
		'individuals.listMessages',
	),
	'individuals.listMetricsAttendance': pushpaychmsSchemaEntry(
		'individuals.listMetricsAttendance',
	),
	'individuals.listMetricsAttendanceRange': pushpaychmsSchemaEntry(
		'individuals.listMetricsAttendanceRange',
	),
	'individuals.listMetricsGiving': pushpaychmsSchemaEntry(
		'individuals.listMetricsGiving',
	),
	'individuals.listMetricsGivingRange': pushpaychmsSchemaEntry(
		'individuals.listMetricsGivingRange',
	),
	'individuals.listMetricsGroupsHistory': pushpaychmsSchemaEntry(
		'individuals.listMetricsGroupsHistory',
	),
	'individuals.listMetricsServing': pushpaychmsSchemaEntry(
		'individuals.listMetricsServing',
	),
	'individuals.listMetricsServingRange': pushpaychmsSchemaEntry(
		'individuals.listMetricsServingRange',
	),
	'individuals.listNotes': pushpaychmsSchemaEntry('individuals.listNotes'),
	'individuals.listPassions': pushpaychmsSchemaEntry(
		'individuals.listPassions',
	),
	'individuals.listPledges': pushpaychmsSchemaEntry('individuals.listPledges'),
	'individuals.listScheduledGifts': pushpaychmsSchemaEntry(
		'individuals.listScheduledGifts',
	),
	'individuals.listSocialNetworks': pushpaychmsSchemaEntry(
		'individuals.listSocialNetworks',
	),
	'individuals.listTimeline': pushpaychmsSchemaEntry(
		'individuals.listTimeline',
	),
	'individuals.mergeIndividuals': pushpaychmsSchemaEntry(
		'individuals.mergeIndividuals',
	),
	'individuals.sendIndividualMessage': pushpaychmsSchemaEntry(
		'individuals.sendIndividualMessage',
	),
	'individuals.sendIndividualMessageReply': pushpaychmsSchemaEntry(
		'individuals.sendIndividualMessageReply',
	),
	'individuals.update': pushpaychmsSchemaEntry('individuals.update'),
	'individuals.updateContactInfo': pushpaychmsSchemaEntry(
		'individuals.updateContactInfo',
	),
	'individuals.updateMessage': pushpaychmsSchemaEntry(
		'individuals.updateMessage',
	),
	'individuals.updateMessageReply': pushpaychmsSchemaEntry(
		'individuals.updateMessageReply',
	),
	'individuals.updatePrivacySettings': pushpaychmsSchemaEntry(
		'individuals.updatePrivacySettings',
	),
	'individuals.updateScheduledGift': pushpaychmsSchemaEntry(
		'individuals.updateScheduledGift',
	),
	'individuals.updateSocialNetworks': pushpaychmsSchemaEntry(
		'individuals.updateSocialNetworks',
	),
	'needs.create': pushpaychmsSchemaEntry('needs.create'),
	'needs.createItem': pushpaychmsSchemaEntry('needs.createItem'),
	'needs.delete': pushpaychmsSchemaEntry('needs.delete'),
	'needs.deleteItem': pushpaychmsSchemaEntry('needs.deleteItem'),
	'needs.deleteItemAssignee': pushpaychmsSchemaEntry(
		'needs.deleteItemAssignee',
	),
	'needs.listGroupNeeds': pushpaychmsSchemaEntry('needs.listGroupNeeds'),
	'needs.listIndividualNeeds': pushpaychmsSchemaEntry(
		'needs.listIndividualNeeds',
	),
	'needs.listItems': pushpaychmsSchemaEntry('needs.listItems'),
	'needs.reassignNeedCoordinator': pushpaychmsSchemaEntry(
		'needs.reassignNeedCoordinator',
	),
	'needs.sendNeedInformEmail': pushpaychmsSchemaEntry(
		'needs.sendNeedInformEmail',
	),
	'needs.update': pushpaychmsSchemaEntry('needs.update'),
	'needs.updateItem': pushpaychmsSchemaEntry('needs.updateItem'),
	'needs.updateItemAssignee': pushpaychmsSchemaEntry(
		'needs.updateItemAssignee',
	),
	'notes.delete': pushpaychmsSchemaEntry('notes.delete'),
	'notes.get': pushpaychmsSchemaEntry('notes.get'),
	'notes.list': pushpaychmsSchemaEntry('notes.list'),
	'notes.listIndividualNoteLeaders': pushpaychmsSchemaEntry(
		'notes.listIndividualNoteLeaders',
	),
	'notes.update': pushpaychmsSchemaEntry('notes.update'),
	'sacraments.create': pushpaychmsSchemaEntry('sacraments.create'),
	'sacraments.deleteIndividualSacrament': pushpaychmsSchemaEntry(
		'sacraments.deleteIndividualSacrament',
	),
	'sacraments.get': pushpaychmsSchemaEntry('sacraments.get'),
	'sacraments.updateIndividualSacrament': pushpaychmsSchemaEntry(
		'sacraments.updateIndividualSacrament',
	),
	'savedSearches.addUpdateSavedAdvancedSearchIndividual':
		pushpaychmsSchemaEntry(
			'savedSearches.addUpdateSavedAdvancedSearchIndividual',
		),
	'savedSearches.deleteSavedSearch': pushpaychmsSchemaEntry(
		'savedSearches.deleteSavedSearch',
	),
	'savedSearches.duplicateSavedAdvancedSearch': pushpaychmsSchemaEntry(
		'savedSearches.duplicateSavedAdvancedSearch',
	),
	'savedSearches.leaveSavedSearch': pushpaychmsSchemaEntry(
		'savedSearches.leaveSavedSearch',
	),
	'savedSearches.listSavedAdvancedSearch': pushpaychmsSchemaEntry(
		'savedSearches.listSavedAdvancedSearch',
	),
	'savedSearches.listSavedAdvancedSearchIndividual': pushpaychmsSchemaEntry(
		'savedSearches.listSavedAdvancedSearchIndividual',
	),
	'savedSearches.listSavedAdvancedSearchIndividuals': pushpaychmsSchemaEntry(
		'savedSearches.listSavedAdvancedSearchIndividuals',
	),
	'savedSearches.listSavedAdvancedSearches': pushpaychmsSchemaEntry(
		'savedSearches.listSavedAdvancedSearches',
	),
	'savedSearches.listSavedAdvancedSearchesList': pushpaychmsSchemaEntry(
		'savedSearches.listSavedAdvancedSearchesList',
	),
	'savedSearches.updateSavedSearchIndividualStar': pushpaychmsSchemaEntry(
		'savedSearches.updateSavedSearchIndividualStar',
	),
	'scheduleCategories.createCategoryFile': pushpaychmsSchemaEntry(
		'scheduleCategories.createCategoryFile',
	),
	'scheduleCategories.createCategoryOrganizer': pushpaychmsSchemaEntry(
		'scheduleCategories.createCategoryOrganizer',
	),
	'scheduleCategories.createPlanOrganizer': pushpaychmsSchemaEntry(
		'scheduleCategories.createPlanOrganizer',
	),
	'scheduleCategories.createScheduleCategory': pushpaychmsSchemaEntry(
		'scheduleCategories.createScheduleCategory',
	),
	'scheduleCategories.createScheduleServicePlan': pushpaychmsSchemaEntry(
		'scheduleCategories.createScheduleServicePlan',
	),
	'scheduleCategories.createServingRotationPlan': pushpaychmsSchemaEntry(
		'scheduleCategories.createServingRotationPlan',
	),
	'scheduleCategories.deleteEvents': pushpaychmsSchemaEntry(
		'scheduleCategories.deleteEvents',
	),
	'scheduleCategories.deletePlanOrganizer': pushpaychmsSchemaEntry(
		'scheduleCategories.deletePlanOrganizer',
	),
	'scheduleCategories.deleteScheduleCategory': pushpaychmsSchemaEntry(
		'scheduleCategories.deleteScheduleCategory',
	),
	'scheduleCategories.deleteSchedules': pushpaychmsSchemaEntry(
		'scheduleCategories.deleteSchedules',
	),
	'scheduleCategories.deleteServingRotationPlan': pushpaychmsSchemaEntry(
		'scheduleCategories.deleteServingRotationPlan',
	),
	'scheduleCategories.get': pushpaychmsSchemaEntry('scheduleCategories.get'),
	'scheduleCategories.getNotificationMetrics': pushpaychmsSchemaEntry(
		'scheduleCategories.getNotificationMetrics',
	),
	'scheduleCategories.list': pushpaychmsSchemaEntry('scheduleCategories.list'),
	'scheduleCategories.listCategoryEvents': pushpaychmsSchemaEntry(
		'scheduleCategories.listCategoryEvents',
	),
	'scheduleCategories.listCategoryIndividuals': pushpaychmsSchemaEntry(
		'scheduleCategories.listCategoryIndividuals',
	),
	'scheduleCategories.listCategoryOrganizers': pushpaychmsSchemaEntry(
		'scheduleCategories.listCategoryOrganizers',
	),
	'scheduleCategories.listPlanOrganizers': pushpaychmsSchemaEntry(
		'scheduleCategories.listPlanOrganizers',
	),
	'scheduleCategories.listScheduleDates': pushpaychmsSchemaEntry(
		'scheduleCategories.listScheduleDates',
	),
	'scheduleCategories.listScheduleServicePlan': pushpaychmsSchemaEntry(
		'scheduleCategories.listScheduleServicePlan',
	),
	'scheduleCategories.listServingRotations': pushpaychmsSchemaEntry(
		'scheduleCategories.listServingRotations',
	),
	'scheduleCategories.messageVolunteers': pushpaychmsSchemaEntry(
		'scheduleCategories.messageVolunteers',
	),
	'scheduleCategories.sendScheduleCategoryNotifications':
		pushpaychmsSchemaEntry(
			'scheduleCategories.sendScheduleCategoryNotifications',
		),
	'scheduleCategories.updateScheduleCategory': pushpaychmsSchemaEntry(
		'scheduleCategories.updateScheduleCategory',
	),
	'scheduleCategories.updateServingRotationPlan': pushpaychmsSchemaEntry(
		'scheduleCategories.updateServingRotationPlan',
	),
	'scheduleEvents.assignServingRotationToEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.assignServingRotationToEvent',
	),
	'scheduleEvents.conflictsServingRotationToEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.conflictsServingRotationToEvent',
	),
	'scheduleEvents.copyEventAssignmentsEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.copyEventAssignmentsEvent',
	),
	'scheduleEvents.copyEventsAssignmentsEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.copyEventsAssignmentsEvent',
	),
	'scheduleEvents.createEventFile': pushpaychmsSchemaEntry(
		'scheduleEvents.createEventFile',
	),
	'scheduleEvents.getSchedulingEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.getSchedulingEvent',
	),
	'scheduleEvents.setCheckinLabels': pushpaychmsSchemaEntry(
		'scheduleEvents.setCheckinLabels',
	),
	'scheduleEvents.updateEventPositionsAssociatedTimes': pushpaychmsSchemaEntry(
		'scheduleEvents.updateEventPositionsAssociatedTimes',
	),
	'scheduleEvents.updateSchedulingEvent': pushpaychmsSchemaEntry(
		'scheduleEvents.updateSchedulingEvent',
	),
	'scheduleFamilies.createFamilyBlockoutDate': pushpaychmsSchemaEntry(
		'scheduleFamilies.createFamilyBlockoutDate',
	),
	'scheduleFamilies.listFamilyAssignments': pushpaychmsSchemaEntry(
		'scheduleFamilies.listFamilyAssignments',
	),
	'scheduleFamilies.listFamilyBlockoutDates': pushpaychmsSchemaEntry(
		'scheduleFamilies.listFamilyBlockoutDates',
	),
	'scheduleFamilies.listFamilyOpenEventPositions': pushpaychmsSchemaEntry(
		'scheduleFamilies.listFamilyOpenEventPositions',
	),
	'scheduleFamilies.updateFamilyAssignments': pushpaychmsSchemaEntry(
		'scheduleFamilies.updateFamilyAssignments',
	),
	'scheduleIndividuals.createIndividualBlockoutDate': pushpaychmsSchemaEntry(
		'scheduleIndividuals.createIndividualBlockoutDate',
	),
	'scheduleIndividuals.createVolunteerPosition': pushpaychmsSchemaEntry(
		'scheduleIndividuals.createVolunteerPosition',
	),
	'scheduleIndividuals.getIndividualOpenEventPosition': pushpaychmsSchemaEntry(
		'scheduleIndividuals.getIndividualOpenEventPosition',
	),
	'scheduleIndividuals.getIndividualUnifiedServingPreferences':
		pushpaychmsSchemaEntry(
			'scheduleIndividuals.getIndividualUnifiedServingPreferences',
		),
	'scheduleIndividuals.listIndividualBlockoutDates': pushpaychmsSchemaEntry(
		'scheduleIndividuals.listIndividualBlockoutDates',
	),
	'scheduleIndividuals.listIndividualOpenEventPositions':
		pushpaychmsSchemaEntry(
			'scheduleIndividuals.listIndividualOpenEventPositions',
		),
	'scheduleIndividuals.listIndividualPositions': pushpaychmsSchemaEntry(
		'scheduleIndividuals.listIndividualPositions',
	),
	'scheduleIndividuals.updateIndividualUnifiedServingPreferences':
		pushpaychmsSchemaEntry(
			'scheduleIndividuals.updateIndividualUnifiedServingPreferences',
		),
	'schedulePositions.createVolunteer': pushpaychmsSchemaEntry(
		'schedulePositions.createVolunteer',
	),
	'schedulePositions.migrateVolunteer': pushpaychmsSchemaEntry(
		'schedulePositions.migrateVolunteer',
	),
	'schedulePositions.searchPositions': pushpaychmsSchemaEntry(
		'schedulePositions.searchPositions',
	),
	'schedulePositions.updatePosition': pushpaychmsSchemaEntry(
		'schedulePositions.updatePosition',
	),
	'scheduleTeams.createTeamOrganizer': pushpaychmsSchemaEntry(
		'scheduleTeams.createTeamOrganizer',
	),
	'scheduleTeams.deleteTeamOrganizer': pushpaychmsSchemaEntry(
		'scheduleTeams.deleteTeamOrganizer',
	),
	'scheduleTeams.listTeamOrganizers': pushpaychmsSchemaEntry(
		'scheduleTeams.listTeamOrganizers',
	),
	'scheduleTeams.searchTeams': pushpaychmsSchemaEntry(
		'scheduleTeams.searchTeams',
	),
	'schedules.createMany': pushpaychmsSchemaEntry('schedules.createMany'),
	'schedules.createOrganizer': pushpaychmsSchemaEntry(
		'schedules.createOrganizer',
	),
	'schedules.createServingReminderTime': pushpaychmsSchemaEntry(
		'schedules.createServingReminderTime',
	),
	'schedules.delete': pushpaychmsSchemaEntry('schedules.delete'),
	'schedules.deleteOrganizer': pushpaychmsSchemaEntry(
		'schedules.deleteOrganizer',
	),
	'schedules.get': pushpaychmsSchemaEntry('schedules.get'),
	'schedules.list': pushpaychmsSchemaEntry('schedules.list'),
	'schedules.listAssignmentMetrics': pushpaychmsSchemaEntry(
		'schedules.listAssignmentMetrics',
	),
	'schedules.listOrganizer': pushpaychmsSchemaEntry('schedules.listOrganizer'),
	'schedules.listServingReminderTimes': pushpaychmsSchemaEntry(
		'schedules.listServingReminderTimes',
	),
	'schedules.messageSchedulers': pushpaychmsSchemaEntry(
		'schedules.messageSchedulers',
	),
	'schedules.openEventPositions': pushpaychmsSchemaEntry(
		'schedules.openEventPositions',
	),
	'schedules.openScheduleNotification': pushpaychmsSchemaEntry(
		'schedules.openScheduleNotification',
	),
	'schedules.openScheduleNotificationRecipients': pushpaychmsSchemaEntry(
		'schedules.openScheduleNotificationRecipients',
	),
	'schedules.update': pushpaychmsSchemaEntry('schedules.update'),
	'scheduling.listIndividualAssignments': pushpaychmsSchemaEntry(
		'scheduling.listIndividualAssignments',
	),
	'scheduling.updateIndividualAssignments': pushpaychmsSchemaEntry(
		'scheduling.updateIndividualAssignments',
	),
	'search.listDepartmentDetailAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listDepartmentDetailAdvancedSearchResults',
	),
	'search.listEventAttendanceAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listEventAttendanceAdvancedSearchResults',
	),
	'search.listGroupAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listGroupAdvancedSearchResults',
	),
	'search.listIndividualAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listIndividualAdvancedSearchResults',
	),
	'search.listIndividualGroupAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listIndividualGroupAdvancedSearchResults',
	),
	'search.listScheduleAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listScheduleAdvancedSearchResults',
	),
	'search.listScheduleFileAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listScheduleFileAdvancedSearchResults',
	),
	'search.listScheduleTotalAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listScheduleTotalAdvancedSearchResults',
	),
	'search.listSchedulingAssignmentAdvancedSearchResults':
		pushpaychmsSchemaEntry(
			'search.listSchedulingAssignmentAdvancedSearchResults',
		),
	'search.listSchedulingCategoriesAdvancedSearchResults':
		pushpaychmsSchemaEntry(
			'search.listSchedulingCategoriesAdvancedSearchResults',
		),
	'search.listSchedulingIndividualAdvancedSearchResults':
		pushpaychmsSchemaEntry(
			'search.listSchedulingIndividualAdvancedSearchResults',
		),
	'search.listSchedulingOrganizerAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listSchedulingOrganizerAdvancedSearchResults',
	),
	'search.listSchedulingPositionAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listSchedulingPositionAdvancedSearchResults',
	),
	'search.listSchedulingVolunteerAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listSchedulingVolunteerAdvancedSearchResults',
	),
	'search.listSongAdvancedSearchResults': pushpaychmsSchemaEntry(
		'search.listSongAdvancedSearchResults',
	),
	'search.saveAdvancedSearch': pushpaychmsSchemaEntry(
		'search.saveAdvancedSearch',
	),
	'search.updateAdvancedSearch': pushpaychmsSchemaEntry(
		'search.updateAdvancedSearch',
	),
	'servicePlans.createScheduleServicePlanItem': pushpaychmsSchemaEntry(
		'servicePlans.createScheduleServicePlanItem',
	),
	'servicePlans.deleteScheduleServicePlan': pushpaychmsSchemaEntry(
		'servicePlans.deleteScheduleServicePlan',
	),
	'servicePlans.deleteScheduleServicePlanItem': pushpaychmsSchemaEntry(
		'servicePlans.deleteScheduleServicePlanItem',
	),
	'servicePlans.updateBulkServicePlanItems': pushpaychmsSchemaEntry(
		'servicePlans.updateBulkServicePlanItems',
	),
	'servicePlans.updateScheduleServicePlan': pushpaychmsSchemaEntry(
		'servicePlans.updateScheduleServicePlan',
	),
	'servicePlans.updateScheduleServicePlanItem': pushpaychmsSchemaEntry(
		'servicePlans.updateScheduleServicePlanItem',
	),
	'servingReminders.deleteTime': pushpaychmsSchemaEntry(
		'servingReminders.deleteTime',
	),
	'servingReminders.updateTime': pushpaychmsSchemaEntry(
		'servingReminders.updateTime',
	),
	'servingRotations.createPositionAssignment': pushpaychmsSchemaEntry(
		'servingRotations.createPositionAssignment',
	),
	'servingRotations.listPositionCandidates': pushpaychmsSchemaEntry(
		'servingRotations.listPositionCandidates',
	),
	'servingRotations.updatePosition': pushpaychmsSchemaEntry(
		'servingRotations.updatePosition',
	),
	'session.get': pushpaychmsSchemaEntry('session.get'),
	'settings.listFinancialSettings': pushpaychmsSchemaEntry(
		'settings.listFinancialSettings',
	),
	'settings.updateFinancialSettings': pushpaychmsSchemaEntry(
		'settings.updateFinancialSettings',
	),
	'songs.getDetail': pushpaychmsSchemaEntry('songs.getDetail'),
	'songs.getVersionLinks': pushpaychmsSchemaEntry('songs.getVersionLinks'),
	'stepIndividuals.complete': pushpaychmsSchemaEntry(
		'stepIndividuals.complete',
	),
	'stepIndividuals.delete': pushpaychmsSchemaEntry('stepIndividuals.delete'),
	'stepIndividuals.get': pushpaychmsSchemaEntry('stepIndividuals.get'),
	'stepIndividuals.list': pushpaychmsSchemaEntry('stepIndividuals.list'),
	'stepIndividuals.update': pushpaychmsSchemaEntry('stepIndividuals.update'),
	'templates.create': pushpaychmsSchemaEntry('templates.create'),
	'templates.delete': pushpaychmsSchemaEntry('templates.delete'),
	'templates.get': pushpaychmsSchemaEntry('templates.get'),
	'templates.list': pushpaychmsSchemaEntry('templates.list'),
	'templates.update': pushpaychmsSchemaEntry('templates.update'),
	'templates.useTemplateToCreateEntity': pushpaychmsSchemaEntry(
		'templates.useTemplateToCreateEntity',
	),
	'volunteers.update': pushpaychmsSchemaEntry('volunteers.update'),
	'workflowSteps.get': pushpaychmsSchemaEntry('workflowSteps.get'),
	'workflowSteps.list': pushpaychmsSchemaEntry('workflowSteps.list'),
	'workflowSteps.listForWorkflow': pushpaychmsSchemaEntry(
		'workflowSteps.listForWorkflow',
	),
	'workflowSteps.listManagers': pushpaychmsSchemaEntry(
		'workflowSteps.listManagers',
	),
	'workflows.get': pushpaychmsSchemaEntry('workflows.get'),
	'workflows.list': pushpaychmsSchemaEntry('workflows.list'),
	'workflows.listManagers': pushpaychmsSchemaEntry('workflows.listManagers'),
} satisfies RequiredPluginEndpointSchemas<typeof pushpaychmsEndpointsNested>;

export const pushpaychmsEndpointMeta = {
	'assignmentSwaps.get': {
		riskLevel: 'read',
		description: 'get an assignment swap record. Requires read:scheduling.',
	},
	'assignmentSwaps.update': {
		riskLevel: 'destructive',
		description: 'Update an assignment swap. Requires write:scheduling.',
	},
	'assignments.createSwap': {
		riskLevel: 'destructive',
		description:
			'Creates requests to swap serving assignments. Requires write:scheduling.',
	},
	'assignments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an assignment. Requires write:scheduling.',
	},
	'assignments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all assignments of the given events. Requires write:scheduling.',
	},
	'assignments.get': {
		riskLevel: 'read',
		description: 'Get an assignment. Requires read:scheduling.',
	},
	'assignments.getAssociatedTimes': {
		riskLevel: 'read',
		description:
			'Get associated times for an assignment. Requires read:scheduling.',
	},
	'assignments.getAvailableAssignmentSwaps': {
		riskLevel: 'read',
		description:
			'Get list of assignments that could possibly swap with the supplied assignment. Requires read:scheduling.',
	},
	'assignments.update': {
		riskLevel: 'destructive',
		description: 'Update an assignment. Requires write:scheduling.',
	},
	'assignments.updateAssociatedTimes': {
		riskLevel: 'destructive',
		description:
			'Updates an assignment associated time. Requires write:schedules.',
	},
	'autoSchedule.autoScheduleAssignments': {
		riskLevel: 'destructive',
		description:
			'Creates as many assignments as possible for the given scheduling events. Requires write:auto_schedule, write:scheduling.',
	},
	'blockoutDates.deleteIndividualBlockoutDate': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an individual blockout date. Requires write:scheduling, write:serving_preferences.',
	},
	'blockoutDates.deleteIndividualBlockoutDateOccurrence': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a single occurrence from a recurring blockout date. Requires write:scheduling.',
	},
	'blockoutDates.updateIndividualBlockoutDate': {
		riskLevel: 'write',
		description:
			'Update an individual blockout date. Requires write:scheduling, write:serving_preferences.',
	},
	'campuses.list': {
		riskLevel: 'read',
		description: 'Get campus list. Requires read:campuses.',
	},
	'campuses.updateCampus': {
		riskLevel: 'write',
		description: 'Update campus information. Requires write:campuses.',
	},
	'church.addIndividualFavoriteCampus': {
		riskLevel: 'write',
		description:
			'Mark a campus as a favorite for an individual. Must be the currently logged in user. Requires write:individuals.',
	},
	'church.deleteIndividualFavoriteCampus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a favorite campus from an individual. Must be the currently logged in user. Requires write:individuals.',
	},
	'church.get': {
		riskLevel: 'read',
		description: 'Get current church information. Requires read:church.',
	},
	'church.getPrivacyDefaults': {
		riskLevel: 'read',
		description: 'Get privacy defaults. Requires read:privacy_defaults.',
	},
	'church.listAreasOfTown': {
		riskLevel: 'read',
		description:
			'Get schools. Use page and per_page to continue and read the pagination object in the result. Requires read:church.',
	},
	'church.listAttendanceGroupings': {
		riskLevel: 'read',
		description:
			'Get attendance groupings. Use page and per_page to continue and read the pagination object in the result. Requires read:attendance_groupings.',
	},
	'church.listCampusServiceTimes': {
		riskLevel: 'read',
		description: 'Get campus service times. Requires read:service_times.',
	},
	'church.listCountries': {
		riskLevel: 'read',
		description: 'Get countries. Requires read:church.',
	},
	'church.listCustomFields': {
		riskLevel: 'read',
		description: 'Get custom fields. Requires read:custom_fields.',
	},
	'church.listEnvelopeUserOptions': {
		riskLevel: 'read',
		description: 'Get envelope user options. Requires read:church.',
	},
	'church.listEthnicities': {
		riskLevel: 'read',
		description: 'Get ethinicity options. Requires read:church.',
	},
	'church.listHomeboundMinistryOptions': {
		riskLevel: 'read',
		description: 'Get homebound ministry options. Requires read:church.',
	},
	'church.listLeadershipRoles': {
		riskLevel: 'read',
		description: 'Get campus leadership roles. Requires read:leadership_roles.',
	},
	'church.listMembershipTypes': {
		riskLevel: 'read',
		description: 'Get membership types. Requires read:church.',
	},
	'church.listMobileCarriers': {
		riskLevel: 'read',
		description: 'Get mobile carriers. Requires read:church.',
	},
	'church.listPreferredLanguages': {
		riskLevel: 'read',
		description: 'Get preferred language options. Requires read:church.',
	},
	'church.listReasonsLeft': {
		riskLevel: 'read',
		description: 'Get reasons left options. Requires read:church.',
	},
	'church.listReligions': {
		riskLevel: 'read',
		description: 'Get religion options. Requires read:church.',
	},
	'church.listSchoolGrades': {
		riskLevel: 'read',
		description: 'Get school grades. Requires read:church.',
	},
	'church.listSchools': {
		riskLevel: 'read',
		description: 'Get schools. Requires read:church.',
	},
	'church.listServices': {
		riskLevel: 'read',
		description: 'Get services. Requires read:church.',
	},
	'church.listSocialNetworks': {
		riskLevel: 'read',
		description: 'Get social networks. Requires read:church.',
	},
	'church.updatePrivacyDefaults': {
		riskLevel: 'destructive',
		description: 'Update privacy defaults. Requires write:privacy_defaults.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'Get Departments. Use page and per_page to continue and read the pagination object in the result. Requires read:departments.',
	},
	'departments.listIndividualsDepartments': {
		riskLevel: 'read',
		description:
			'Get the departments the individual is a department admin of. Requires read:individual_departments.',
	},
	'eventPositions.copyEventPositionAssignments': {
		riskLevel: 'destructive',
		description:
			'Copy assignments from a source to a target. Requires write:scheduling.',
	},
	'eventPositions.createAssignment': {
		riskLevel: 'destructive',
		description:
			'Creates a event position assignment. Requires write:scheduling.',
	},
	'eventPositions.listCandidates': {
		riskLevel: 'read',
		description:
			'Returns candidates for an event position. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.',
	},
	'eventPositions.update': {
		riskLevel: 'destructive',
		description:
			'Updates the quantity required for an event position. Requires write:scheduling.',
	},
	'eventPositions.updateAssociatedTimes': {
		riskLevel: 'destructive',
		description:
			'Updates all associated time associated times in an event position. Requires write:schedules.',
	},
	'eventTeams.updateAssociatedTimes': {
		riskLevel: 'write',
		description:
			'Updates all assignment associated times in an event team. Requires write:schedules.',
	},
	'events.assignEventAttendanceGrouping': {
		riskLevel: 'write',
		description:
			'Assign an attendance grouping to an event. Requires write:event_attendance.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create event. Requires write:events.',
	},
	'events.createSharedCampuses': {
		riskLevel: 'destructive',
		description: 'Share an event with other campuses. Requires write:events.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete event. Requires write:events.',
	},
	'events.deleteOccurrence': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete event occurrence. Requires write:events.',
	},
	'events.deletePhoto': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the event photo. Requires write:events.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get event information. Requires read:events.',
	},
	'events.getCalendar': {
		riskLevel: 'read',
		description: 'Get event calendar. Requires read:events.',
	},
	'events.getOccurrence': {
		riskLevel: 'read',
		description: 'Get a specific occurrence of an event. Requires read:events.',
	},
	'events.getRegistration': {
		riskLevel: 'read',
		description:
			"Get an individual's event details. Requires read:individual_events.",
	},
	'events.getSummary': {
		riskLevel: 'read',
		description: 'Get event summary details. Requires read:event_attendance.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Get event list. Use page and per_page to continue and read the pagination object in the result. Requires read:events.',
	},
	'events.listAttendees': {
		riskLevel: 'read',
		description:
			'Get event attendees list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_attendance.',
	},
	'events.listCalendar': {
		riskLevel: 'read',
		description: 'Get the event calendar. Requires read:events.',
	},
	'events.listCandidates': {
		riskLevel: 'read',
		description:
			'Get event candidate list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_attendance.',
	},
	'events.listGuests': {
		riskLevel: 'read',
		description:
			'Get event guest list. Use page and per_page to continue and read the pagination object in the result. Requires read:events.',
	},
	'events.listIndividualAdminEvents': {
		riskLevel: 'read',
		description:
			'Get individual events they organize. Use page and per_page to continue and read the pagination object in the result. Requires read:events.',
	},
	'events.listIndividualCalendar': {
		riskLevel: 'read',
		description: 'Get event calendar for an individual. Requires read:events.',
	},
	'events.listResources': {
		riskLevel: 'read',
		description:
			'Get event resource list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_resources.',
	},
	'events.listRooms': {
		riskLevel: 'read',
		description:
			'Get event room list. Use page and per_page to continue and read the pagination object in the result. Requires read:event_resources.',
	},
	'events.listSharedCampuses': {
		riskLevel: 'read',
		description: "Get an events's shared campuses. Requires read:events.",
	},
	'events.listSharedEvent': {
		riskLevel: 'read',
		description: 'Get a shared event. Requires read:events.',
	},
	'events.listSharedEvents': {
		riskLevel: 'read',
		description:
			'Get list of shared events, campuses, statuses. Use page and per_page to continue and read the pagination object in the result. Requires read:events.',
	},
	'events.registerIndividual': {
		riskLevel: 'destructive',
		description:
			"Create a batch of individual's event status. Requires write:events.",
	},
	'events.search': {
		riskLevel: 'read',
		description:
			'Search events. Use page and per_page to continue and read the pagination object in the result. Requires read:events.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description: 'Update event. Requires write:events.',
	},
	'events.updateAttendees': {
		riskLevel: 'destructive',
		description:
			'Update event attendees. Use page and per_page to continue and read the pagination object in the result. Requires write:event_attendance.',
	},
	'events.updateInvitationSettings': {
		riskLevel: 'destructive',
		description: 'Get event information. Requires write:events.',
	},
	'events.updateRegistration': {
		riskLevel: 'destructive',
		description:
			"Update an individual's event status. Requires write:individual_events.",
	},
	'events.updateSharedCampus': {
		riskLevel: 'destructive',
		description:
			'Update shared event invite for campus. Requires write:events.',
	},
	'events.updateSummary': {
		riskLevel: 'destructive',
		description:
			'Create/update event summary details. Requires write:event_attendance.',
	},
	'families.create': {
		riskLevel: 'write',
		description: 'Create family. Requires write:individuals.',
	},
	'families.deletePhoto': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove family photo. Requires write:individuals.',
	},
	'families.get': {
		riskLevel: 'read',
		description: 'Get family. Requires read:individuals.',
	},
	'families.list': {
		riskLevel: 'read',
		description:
			'Get families. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.',
	},
	'families.listFamilyMetricsGiving': {
		riskLevel: 'read',
		description:
			'Get family giving metrics. Requires read:individuals_metrics.',
	},
	'families.listFamilyNotes': {
		riskLevel: 'read',
		description:
			'Get notes for all family members. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes.',
	},
	'families.update': {
		riskLevel: 'write',
		description: 'Update family. Requires write:individuals.',
	},
	'files.deleteIndividualFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes file. Requires write:individual_files.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get a file. Requires read:files.',
	},
	'files.importIndividuals': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV file for import with the following columns of data as families of individuals. Expected columns - First Name, Last Name, Email, Phone, Address. Address must be formatted as - street, city, state abbreviation, zip code. Requires write:individuals.',
	},
	'files.importSacraments': {
		riskLevel: 'destructive',
		description:
			'Upload a CSV file for importing sacraments for an individual. Expected columns - individual id, Name, sacrament data columns. Requires write:individuals.',
	},
	'files.listIndividualFiles': {
		riskLevel: 'read',
		description:
			"Get an individual's profile files. Requires read:individual_files.",
	},
	'files.updateIndividualFile': {
		riskLevel: 'write',
		description: 'Updates file. Requires write:individual_files.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'This endpoint creates a temporary file that can be associated to a type of file upload. Currently supports form response attachments. Requires write:files.',
	},
	'files.uploadIndividualFile': {
		riskLevel: 'destructive',
		description:
			"Upload a file to an individual's profile. Requires write:individual_files.",
	},
	'forms.addManager': {
		riskLevel: 'destructive',
		description: 'Add form manager. Requires write:forms.',
	},
	'forms.createAutomation': {
		riskLevel: 'destructive',
		description: 'Create form automation. Requires write:forms.',
	},
	'forms.createResponse': {
		riskLevel: 'write',
		description: 'Create a new form response. Requires write:form_responses.',
	},
	'forms.deleteAutomation': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete form automation. Requires write:forms.',
	},
	'forms.deleteManager': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove form manager. Requires delete:forms.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Get a specific form. Requires read:forms.',
	},
	'forms.getIndividualForms': {
		riskLevel: 'read',
		description:
			'Get list of forms individual manages. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_forms.',
	},
	'forms.getResponse': {
		riskLevel: 'read',
		description: 'get a form response. Requires read:form_responses.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Get list of forms. Use page and per_page to continue and read the pagination object in the result. Requires read:forms.',
	},
	'forms.listAutomations': {
		riskLevel: 'read',
		description: 'Get a list of form automations. Requires read:forms.',
	},
	'forms.listIndividualFormResponses': {
		riskLevel: 'read',
		description:
			"Get an individual's form responses. Use page and per_page to continue and read the pagination object in the result. Requires read:form_responses.",
	},
	'forms.listQuestions': {
		riskLevel: 'read',
		description:
			'get a list of questions for a specific form. Use page and per_page to continue and read the pagination object in the result. Requires read:forms.',
	},
	'forms.listRespondents': {
		riskLevel: 'read',
		description:
			'Get the list of individuals you can make responses for. Use page and per_page to continue and read the pagination object in the result. Requires read:forms.',
	},
	'forms.listResponses': {
		riskLevel: 'read',
		description:
			'Get a list of form responses. Use page and per_page to continue and read the pagination object in the result. Requires read:forms.',
	},
	'forms.updateAutomation': {
		riskLevel: 'destructive',
		description: 'Update form automation. Requires write:forms.',
	},
	'groups.addMembers': {
		riskLevel: 'destructive',
		description: 'Add individuals to a group. Requires write:group_members.',
	},
	'groups.createMessageComment': {
		riskLevel: 'destructive',
		description: 'Create group message comment. Requires write:messages.',
	},
	'groups.deleteMembers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove individuals from a group. Requires write:group_members.',
	},
	'groups.deleteMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove group message. Requires delete:messages.',
	},
	'groups.deleteMessageComment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove group message comment. Requires delete:messages.',
	},
	'groups.deletePhoto': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove group's photo. Requires write:groups.",
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get group. Requires read:groups.',
	},
	'groups.getAttendanceNeededCount': {
		riskLevel: 'read',
		description: 'Get the group attendance needed count. Requires read:events.',
	},
	'groups.getIndividualsGroup': {
		riskLevel: 'read',
		description:
			"Get individual's group membership details. Requires read:individual_groups.",
	},
	'groups.getMessage': {
		riskLevel: 'read',
		description: 'Get the group message details. Requires read:messages.',
	},
	'groups.getSettings': {
		riskLevel: 'read',
		description:
			'Returns meeting, location, notifications, leader-privilege, organization, and attendance-grouping information for a single group in one round-trip. Caller must have canEditGroup permission on the target group. Requires read:groups.',
	},
	'groups.joinGroup': {
		riskLevel: 'write',
		description: 'Join a group. Requires write:individual_groups.',
	},
	'groups.leaveGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'If you need to remove an individual from multiple groups at once, use the [/individuals/{id}/groups/bulk](#/groups/updateIndividualGroups) API instead. Requires write:individual_groups.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Get groups. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listAdmin': {
		riskLevel: 'read',
		description:
			'Get groups. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listAreas': {
		riskLevel: 'read',
		description:
			'Get Group Areas of Town. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listAttendance': {
		riskLevel: 'read',
		description: 'Get the group events in the timeframe. Requires read:events.',
	},
	'groups.listAttendanceGroupings': {
		riskLevel: 'read',
		description: "Get group's attendance groupings. Requires write:groups.",
	},
	'groups.listCalendar': {
		riskLevel: 'read',
		description: 'Get the group events in the timeframe. Requires read:events.',
	},
	'groups.listEventOwnerCandidates': {
		riskLevel: 'read',
		description:
			'Get group event owner candidates list. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listEvents': {
		riskLevel: 'read',
		description: 'Get list of group events. Requires read:events.',
	},
	'groups.listIndividualsGroups': {
		riskLevel: 'read',
		description:
			'Get individuals groups. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_groups.',
	},
	'groups.listIndividualsGroupsHistory': {
		riskLevel: 'read',
		description:
			'Get individuals groups history. Requires read:individual_groups.',
	},
	'groups.listIndividualsRequestingToJoinGroup': {
		riskLevel: 'read',
		description:
			"Get individual's requesting to join the group. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members.",
	},
	'groups.listLeaders': {
		riskLevel: 'read',
		description:
			'Get group leaders list. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listMeetDays': {
		riskLevel: 'read',
		description:
			'Get Group Meet Days. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listMeetTimes': {
		riskLevel: 'read',
		description:
			'Get Group Meet Times. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.listMembers': {
		riskLevel: 'read',
		description:
			'Get group members list. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members.',
	},
	'groups.listMessageComments': {
		riskLevel: 'read',
		description: 'Get the group message comments. Requires read:messages.',
	},
	'groups.listMessages': {
		riskLevel: 'read',
		description:
			'Get group messages. Use page and per_page to continue and read the pagination object in the result. Requires read:messages.',
	},
	'groups.listSpecialDays': {
		riskLevel: 'read',
		description:
			'Get the group special days. Use page and per_page to continue and read the pagination object in the result. Requires read:group_members.',
	},
	'groups.listTypes': {
		riskLevel: 'read',
		description:
			'Get Group Types. Use page and per_page to continue and read the pagination object in the result. Requires read:groups.',
	},
	'groups.searchParticipantCandidates': {
		riskLevel: 'write',
		description:
			"Runs the individual advanced-search filters with the caller's search and campus permissions, then excludes every existing association with the target group plus its coach and director. Results are ordered deterministically and contain only the fields needed by the add-member modal. The server caps each page at 100 rows. Use page and per_page to continue and read the pagination object in the result. Requires write:group_members.",
	},
	'groups.syncGroupAttendanceGroupings': {
		riskLevel: 'write',
		description: "Sync group's attendance groupings. Requires write:groups.",
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Update group (currently only main leader is implemented). Requires write:groups.',
	},
	'groups.updateIndividualGroups': {
		riskLevel: 'destructive',
		description:
			'Mass remove individual from multiple groups. Requires write:individual_groups.',
	},
	'groups.updateIndividualsGroup': {
		riskLevel: 'destructive',
		description:
			"Update individual's group membership details. Requires write:individual_groups.",
	},
	'groups.updateMemberRoles': {
		riskLevel: 'destructive',
		description:
			"Single endpoint for the \"Change Roles\" modal. Applies a primary role change (LEADER, MEMBER, MAIN_LEADER, or NONE for removal) and/or coach/director column toggles in one transaction, recording history_groups rows for every transition (status_id 110 for coach, 120 for director). At least one of primary_role, is_coach, or is_director must be provided. is_coach/is_director are single-individual only. Administrative-DB groups (interaction_type='d') skip history_groups writes for coach/director column changes — these synthetic groups don't keep individual involvement timelines, matching the legacy remove_director behavior in group_manage_list.php. Requires write:group_members.",
	},
	'groups.updateMembers': {
		riskLevel: 'destructive',
		description:
			'Update individuals status in a group. Requires write:group_members.',
	},
	'groups.updateMessage': {
		riskLevel: 'destructive',
		description: 'Update group message. Requires write:messages.',
	},
	'groups.updateMessageComment': {
		riskLevel: 'destructive',
		description: 'Update group message comment. Requires write:messages.',
	},
	'groups.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Accepts any subset of the sections returned by GET /groups/{group_id}/settings. Each section is independently optional — sending only meeting updates only meeting fields. Within a section, only properties that are explicitly set are persisted. Returns the full updated settings shape on success. Concurrency model: last-write-wins (no optimistic-locking version field). Authorization: caller must have canEditGroup. Group Leaders are blocked (403) from writing the privileges, organization, or attendance_grouping_ids sections — those require admin / department-admin / master-admin rights. Requires write:groups.',
	},
	'individuals.create': {
		riskLevel: 'write',
		description: 'Creates an individual. Requires write:individuals.',
	},
	'individuals.createNote': {
		riskLevel: 'write',
		description: 'Create note. Requires write:individual_notes.',
	},
	'individuals.deleteMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a message. Requires write:individual_messages.',
	},
	'individuals.deleteMessageReply': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a message reply. Requires write:individual_messages.',
	},
	'individuals.deletePhoto': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove individual's photo. Requires write:individuals.",
	},
	'individuals.get': {
		riskLevel: 'read',
		description: 'Get details about an individual. Requires read:individuals.',
	},
	'individuals.getDuplicateIndividualsForIndividual': {
		riskLevel: 'read',
		description:
			'Get potential duplicates matching the giving query parameters. Requires read:individuals.',
	},
	'individuals.getIgnoredIndividualsForIndividual': {
		riskLevel: 'read',
		description:
			'Get profiles ingnored by an individual. Requires read:individuals.',
	},
	'individuals.getMergedIndividualHistory': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of merged individual records. Requires read:individuals.',
	},
	'individuals.getMetricsDuplicates': {
		riskLevel: 'read',
		description:
			'Get individual duplicate metrics. Requires read:individuals_metrics.',
	},
	'individuals.getMetricsFormResponses': {
		riskLevel: 'read',
		description:
			"Get aggregate information about an individual's form response history. Requires read:individuals_metrics.",
	},
	'individuals.getMetricsGroups': {
		riskLevel: 'read',
		description:
			"Get statistics about the individual's groups. Requires read:individuals_metrics.",
	},
	'individuals.getPrivacySettings': {
		riskLevel: 'read',
		description:
			"Get an individual's privacy settings. Requires read:individuals_privacy_settings.",
	},
	'individuals.list': {
		riskLevel: 'read',
		description:
			'Get individuals. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.',
	},
	'individuals.listAbilities': {
		riskLevel: 'read',
		description:
			"Get an individual's my fit abilities. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.listCategorizedTimelines': {
		riskLevel: 'read',
		description:
			"Get an individual's timeline by categories. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.listContextualTimelines': {
		riskLevel: 'read',
		description:
			"Get an individual's timeline by context. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.listDuplicateIndividuals': {
		riskLevel: 'read',
		description:
			'Matching Scores The following table shows how parameters are compared to individual fields, and what the resulting score is when they are considered a match. The soundex comparison is run on the first 4 characters of the two values. parameter | individual field | comparison | score --------- | ---------------- | ------------ | ----- last name | last name | exact match | 10 last name | last name | soundex | 7 first name | legal name | exact match | 5 first name | legal name | soundex | 4 first name | middle name | exact match | 5 first name | middle name | soudex | 4 first name | first name | exact match | 8 first name | first name | sondex | 5 email | primary email | exact match | 16 phone | mobile phone | exact match | 15 phone | mobile phone | last 7 match | 10 phone | home phone | exact match | 9 phone | home phone | last 7 match | 6 phone | work phone | exact match | 9 phone | work phone | last 7 match | 6 street | mailing street | exact match | 9 street | home street | exact match | 9 street | work street | exact match | 9. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.',
	},
	'individuals.listGifts': {
		riskLevel: 'read',
		description:
			"Get an individual's my fit gifts. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.listHistory': {
		riskLevel: 'read',
		description:
			'Gets recent edits associated with the individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.',
	},
	'individuals.listMergeIndividuals': {
		riskLevel: 'read',
		description:
			'Find profiles to merge with another profile. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.',
	},
	'individuals.listMessageReplies': {
		riskLevel: 'read',
		description:
			'Gets messages replies for an individual message. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_messages.',
	},
	'individuals.listMessages': {
		riskLevel: 'read',
		description:
			'Gets messages sent or received by an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_messages.',
	},
	'individuals.listMetricsAttendance': {
		riskLevel: 'read',
		description:
			'Get individual attendance metrics. Requires read:individuals_metrics.',
	},
	'individuals.listMetricsAttendanceRange': {
		riskLevel: 'read',
		description:
			'Get occurrence of first and latest individual attendance metrics. Requires read:individuals_metrics.',
	},
	'individuals.listMetricsGiving': {
		riskLevel: 'read',
		description:
			'Get individual giving metrics. Requires read:individuals_metrics.',
	},
	'individuals.listMetricsGivingRange': {
		riskLevel: 'read',
		description:
			'Get occurrence of first and latest individual giving metrics. Requires read:individuals_metrics.',
	},
	'individuals.listMetricsGroupsHistory': {
		riskLevel: 'read',
		description:
			"Get the individual's group totals for the past X months. Requires read:individuals_metrics.",
	},
	'individuals.listMetricsServing': {
		riskLevel: 'read',
		description:
			'Get individual serving metrics. Requires read:individuals_metrics.',
	},
	'individuals.listMetricsServingRange': {
		riskLevel: 'read',
		description:
			'Get occurrence of first and latest individual serving metrics. Requires read:individuals_metrics.',
	},
	'individuals.listNotes': {
		riskLevel: 'read',
		description:
			'Get notes for an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes.',
	},
	'individuals.listPassions': {
		riskLevel: 'read',
		description:
			"Get an individual's my fit passions. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.listPledges': {
		riskLevel: 'read',
		description:
			"Get an individual's pledges. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_pledges.",
	},
	'individuals.listScheduledGifts': {
		riskLevel: 'read',
		description:
			"Get an individual's scheduled gifts. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_scheduled_gifts.",
	},
	'individuals.listSocialNetworks': {
		riskLevel: 'read',
		description:
			"Get an individual's social networks. Requires read:individuals.",
	},
	'individuals.listTimeline': {
		riskLevel: 'read',
		description:
			"Get an individual's timeline. Use page and per_page to continue and read the pagination object in the result. Requires read:individuals.",
	},
	'individuals.mergeIndividuals': {
		riskLevel: 'destructive',
		description:
			"Merge the loser individual profile into the winner's. Requires write:individuals.",
	},
	'individuals.sendIndividualMessage': {
		riskLevel: 'destructive',
		description:
			'Sends an individual a message. Requires write:individual_messages.',
	},
	'individuals.sendIndividualMessageReply': {
		riskLevel: 'destructive',
		description:
			'Sends a reply to an individual message. Requires write:individual_messages.',
	},
	'individuals.update': {
		riskLevel: 'write',
		description: 'Updates individual. Requires write:individuals.',
	},
	'individuals.updateContactInfo': {
		riskLevel: 'write',
		description:
			"Updates individual's contact info. Requires write:individuals.",
	},
	'individuals.updateMessage': {
		riskLevel: 'write',
		description:
			'Edit an individual a message. Requires write:individual_messages.',
	},
	'individuals.updateMessageReply': {
		riskLevel: 'write',
		description:
			'Edit an individual a message reply. Requires write:individual_messages.',
	},
	'individuals.updatePrivacySettings': {
		riskLevel: 'destructive',
		description:
			"Update an individual's privacy settings. Requires write:individuals_privacy_settings.",
	},
	'individuals.updateScheduledGift': {
		riskLevel: 'destructive',
		description:
			"Update an individual's scheduled gift. Requires write:individual_scheduled_gifts.",
	},
	'individuals.updateSocialNetworks': {
		riskLevel: 'write',
		description:
			"Update an individual's social networks. Requires write:individuals.",
	},
	'needs.create': {
		riskLevel: 'write',
		description: 'Create need. Requires write:needs.',
	},
	'needs.createItem': {
		riskLevel: 'write',
		description: 'Create need item. Requires write:needs.',
	},
	'needs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a need. Requires delete:needs.',
	},
	'needs.deleteItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove need item. Requires delete:needs.',
	},
	'needs.deleteItemAssignee': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Remove need item's assignee. Requires write:needs.",
	},
	'needs.listGroupNeeds': {
		riskLevel: 'read',
		description:
			'Get group needs. Use page and per_page to continue and read the pagination object in the result. Requires read:needs.',
	},
	'needs.listIndividualNeeds': {
		riskLevel: 'read',
		description:
			'Get list of needs an individual coordinates. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_needs.',
	},
	'needs.listItems': {
		riskLevel: 'read',
		description:
			'Get need items. Use page and per_page to continue and read the pagination object in the result. Requires read:needs.',
	},
	'needs.reassignNeedCoordinator': {
		riskLevel: 'destructive',
		description: 'Reassign need coordinator. Requires write:needs.',
	},
	'needs.sendNeedInformEmail': {
		riskLevel: 'destructive',
		description: 'Send need inform emails. Requires write:needs.',
	},
	'needs.update': {
		riskLevel: 'write',
		description: 'Update a need. Requires write:needs.',
	},
	'needs.updateItem': {
		riskLevel: 'write',
		description: 'Update need item. Requires write:needs.',
	},
	'needs.updateItemAssignee': {
		riskLevel: 'write',
		description: "Update need item's assignee. Requires write:needs.",
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete note. Requires delete:notes.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Get note. Requires read:notes.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Get notes. Use page and per_page to continue and read the pagination object in the result. Requires read:notes.',
	},
	'notes.listIndividualNoteLeaders': {
		riskLevel: 'read',
		description:
			"Get the sharing level leaders associated to an individual's notes. Use page and per_page to continue and read the pagination object in the result. Requires read:individual_notes.",
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Updates note. Requires write:notes.',
	},
	'sacraments.create': {
		riskLevel: 'write',
		description: 'Create individual sacrament. Requires write:individuals.',
	},
	'sacraments.deleteIndividualSacrament': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an individual sacrament. Requires write:individuals.',
	},
	'sacraments.get': {
		riskLevel: 'read',
		description: 'gets individual sacraments. Requires read:individuals.',
	},
	'sacraments.updateIndividualSacrament': {
		riskLevel: 'write',
		description: 'Update individual sacrament. Requires write:individuals.',
	},
	'savedSearches.addUpdateSavedAdvancedSearchIndividual': {
		riskLevel: 'write',
		description:
			'Update and share individual saved searches. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches.',
	},
	'savedSearches.deleteSavedSearch': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an advanced search. Requires write:advanced_searches.',
	},
	'savedSearches.duplicateSavedAdvancedSearch': {
		riskLevel: 'write',
		description:
			'Create a duplicate of a saved search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches.',
	},
	'savedSearches.leaveSavedSearch': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes an individual's association with a saved search. Requires write:advanced_searches.",
	},
	'savedSearches.listSavedAdvancedSearch': {
		riskLevel: 'read',
		description:
			'Search for an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'savedSearches.listSavedAdvancedSearchIndividual': {
		riskLevel: 'read',
		description:
			'Get the individual associated with the saved search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'savedSearches.listSavedAdvancedSearchIndividuals': {
		riskLevel: 'read',
		description:
			'Get the individuals associated with the saved search. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'savedSearches.listSavedAdvancedSearches': {
		riskLevel: 'read',
		description:
			"Search for the user's saved searches. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.",
	},
	'savedSearches.listSavedAdvancedSearchesList': {
		riskLevel: 'read',
		description:
			"Search for a user's list of saved advanced searches. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.",
	},
	'savedSearches.updateSavedSearchIndividualStar': {
		riskLevel: 'write',
		description:
			'Update whether a saved search is starred or not. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches.',
	},
	'scheduleCategories.createCategoryFile': {
		riskLevel: 'destructive',
		description: 'Upload file for category. Requires write:scheduling.',
	},
	'scheduleCategories.createCategoryOrganizer': {
		riskLevel: 'destructive',
		description: 'Create new category organizer. Requires write:scheduling.',
	},
	'scheduleCategories.createPlanOrganizer': {
		riskLevel: 'destructive',
		description: 'Create a plan organizer. Requires write:scheduling.',
	},
	'scheduleCategories.createScheduleCategory': {
		riskLevel: 'destructive',
		description:
			"Creates a new category e.g. Children's Ministry. Requires write:scheduling.",
	},
	'scheduleCategories.createScheduleServicePlan': {
		riskLevel: 'destructive',
		description: 'Create a service plan. Requires write:scheduling.',
	},
	'scheduleCategories.createServingRotationPlan': {
		riskLevel: 'destructive',
		description: 'Create a serving rotation. Requires write:scheduling.',
	},
	'scheduleCategories.deleteEvents': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple schedule events. Requires write:scheduling.',
	},
	'scheduleCategories.deletePlanOrganizer': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a plan organizer. Requires write:scheduling.',
	},
	'scheduleCategories.deleteScheduleCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a category. Requires read:scheduling.',
	},
	'scheduleCategories.deleteSchedules': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple schedules. Requires write:scheduling.',
	},
	'scheduleCategories.deleteServingRotationPlan': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a serving rotation. Requires write:scheduling.',
	},
	'scheduleCategories.get': {
		riskLevel: 'read',
		description: 'Gets a category. Requires read:scheduling.',
	},
	'scheduleCategories.getNotificationMetrics': {
		riskLevel: 'read',
		description: 'Gets notification metrics. Requires read:scheduling.',
	},
	'scheduleCategories.list': {
		riskLevel: 'read',
		description: 'Gets all categories. Requires read:scheduling.',
	},
	'scheduleCategories.listCategoryEvents': {
		riskLevel: 'read',
		description:
			'Gets events in the category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.',
	},
	'scheduleCategories.listCategoryIndividuals': {
		riskLevel: 'read',
		description:
			'Gets individuals serving in a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.',
	},
	'scheduleCategories.listCategoryOrganizers': {
		riskLevel: 'read',
		description: "Get category's organizers. Requires read:scheduling.",
	},
	'scheduleCategories.listPlanOrganizers': {
		riskLevel: 'read',
		description: 'Get plan organizers. Requires write:scheduling.',
	},
	'scheduleCategories.listScheduleDates': {
		riskLevel: 'read',
		description:
			'Get available schedule dates for a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.',
	},
	'scheduleCategories.listScheduleServicePlan': {
		riskLevel: 'read',
		description: 'Get category service plans. Requires write:scheduling.',
	},
	'scheduleCategories.listServingRotations': {
		riskLevel: 'read',
		description:
			'Get serving rotations for a category. Requires read:scheduling.',
	},
	'scheduleCategories.messageVolunteers': {
		riskLevel: 'destructive',
		description: 'Sends notifications. Requires write:scheduling.',
	},
	'scheduleCategories.sendScheduleCategoryNotifications': {
		riskLevel: 'destructive',
		description: 'Sends notifications. Requires write:scheduling.',
	},
	'scheduleCategories.updateScheduleCategory': {
		riskLevel: 'destructive',
		description: 'Updates a category. Requires write:scheduling.',
	},
	'scheduleCategories.updateServingRotationPlan': {
		riskLevel: 'destructive',
		description: 'Update a serving rotation. Requires write:scheduling.',
	},
	'scheduleEvents.assignServingRotationToEvent': {
		riskLevel: 'destructive',
		description:
			'Assign a serving rotation to an event. Requires write:scheduling.',
	},
	'scheduleEvents.conflictsServingRotationToEvent': {
		riskLevel: 'read',
		description:
			'Get event assignment conflicts with serving rotation. Requires read:scheduling.',
	},
	'scheduleEvents.copyEventAssignmentsEvent': {
		riskLevel: 'destructive',
		description:
			'Update an event with assignments from another event. Requires write:scheduling.',
	},
	'scheduleEvents.copyEventsAssignmentsEvent': {
		riskLevel: 'destructive',
		description:
			'Update multiple events with assignments from another event. Requires write:scheduling.',
	},
	'scheduleEvents.createEventFile': {
		riskLevel: 'destructive',
		description: 'Upload file for event. Requires write:scheduling.',
	},
	'scheduleEvents.getSchedulingEvent': {
		riskLevel: 'read',
		description: 'Get scheduling event. Requires read:scheduling.',
	},
	'scheduleEvents.setCheckinLabels': {
		riskLevel: 'destructive',
		description: 'Sets event checkin labels status. Requires write:scheduling.',
	},
	'scheduleEvents.updateEventPositionsAssociatedTimes': {
		riskLevel: 'destructive',
		description:
			'Updates all event position associated times in an event. Requires write:schedules.',
	},
	'scheduleEvents.updateSchedulingEvent': {
		riskLevel: 'destructive',
		description: 'Update an event. Requires write:scheduling.',
	},
	'scheduleFamilies.createFamilyBlockoutDate': {
		riskLevel: 'destructive',
		description:
			'Create a blockout date range for all family members. Requires write:scheduling, write:serving_preferences.',
	},
	'scheduleFamilies.listFamilyAssignments': {
		riskLevel: 'read',
		description:
			"Gets a family's assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.",
	},
	'scheduleFamilies.listFamilyBlockoutDates': {
		riskLevel: 'read',
		description:
			"Get a familiy's blockout dates for a date range. Requires read:scheduling, read:serving_preferences.",
	},
	'scheduleFamilies.listFamilyOpenEventPositions': {
		riskLevel: 'read',
		description:
			"Get a family's open event positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.",
	},
	'scheduleFamilies.updateFamilyAssignments': {
		riskLevel: 'destructive',
		description:
			'Updates all assignments to given status for a family. Requires read:scheduling.',
	},
	'scheduleIndividuals.createIndividualBlockoutDate': {
		riskLevel: 'destructive',
		description:
			'Create a blockout date range. Requires write:scheduling, write:serving_preferences.',
	},
	'scheduleIndividuals.createVolunteerPosition': {
		riskLevel: 'destructive',
		description: 'Adds an individual to positions. Requires write:scheduling.',
	},
	'scheduleIndividuals.getIndividualOpenEventPosition': {
		riskLevel: 'read',
		description:
			"Get an individual's open event position. Requires read:scheduling.",
	},
	'scheduleIndividuals.getIndividualUnifiedServingPreferences': {
		riskLevel: 'read',
		description:
			'Replaces the deprecated /scheduling/individuals/{id}/preferences and /scheduling/individuals/{individual_id}/preference_times endpoints. Requires read:scheduling, read:serving_preferences.',
	},
	'scheduleIndividuals.listIndividualBlockoutDates': {
		riskLevel: 'read',
		description:
			'Get an individuals blockout dates for a date range. Requires read:scheduling, read:serving_preferences.',
	},
	'scheduleIndividuals.listIndividualOpenEventPositions': {
		riskLevel: 'read',
		description:
			"Get an individual's open event positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.",
	},
	'scheduleIndividuals.listIndividualPositions': {
		riskLevel: 'read',
		description:
			"Get an individual's filled positions. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.",
	},
	'scheduleIndividuals.updateIndividualUnifiedServingPreferences': {
		riskLevel: 'destructive',
		description:
			'Replaces the deprecated /scheduling/individuals/{id}/preferences and /scheduling/preference_times/{id} endpoints. Requires write:scheduling, write:serving_preferences.',
	},
	'schedulePositions.createVolunteer': {
		riskLevel: 'destructive',
		description: 'Adds a volunteer to the position. Requires write:scheduling.',
	},
	'schedulePositions.migrateVolunteer': {
		riskLevel: 'destructive',
		description:
			'Pulls group members into a position. Requires write:scheduling.',
	},
	'schedulePositions.searchPositions': {
		riskLevel: 'read',
		description: 'Search for positions. Requires read:scheduling.',
	},
	'schedulePositions.updatePosition': {
		riskLevel: 'destructive',
		description: 'Update a position. Requires write:scheduling.',
	},
	'scheduleTeams.createTeamOrganizer': {
		riskLevel: 'destructive',
		description: 'Create a team organizer. Requires write:scheduling.',
	},
	'scheduleTeams.deleteTeamOrganizer': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a team organizer. Requires write:scheduling.',
	},
	'scheduleTeams.listTeamOrganizers': {
		riskLevel: 'read',
		description: 'Get team organizers. Requires write:scheduling.',
	},
	'scheduleTeams.searchTeams': {
		riskLevel: 'read',
		description: 'Search teams. Requires read:scheduling.',
	},
	'schedules.createMany': {
		riskLevel: 'destructive',
		description: 'Create new schedules. Requires write:scheduling.',
	},
	'schedules.createOrganizer': {
		riskLevel: 'destructive',
		description: 'Create a schedule organizer. Requires write:scheduling.',
	},
	'schedules.createServingReminderTime': {
		riskLevel: 'destructive',
		description: 'Create a serving reminder time. Requires write:scheduling.',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a schedule. Requires write:scheduling.',
	},
	'schedules.deleteOrganizer': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a schedule organizer. Requires write:scheduling.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description: 'Get a schedule. Requires read:scheduling.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description:
			'Get schedules for a category. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.',
	},
	'schedules.listAssignmentMetrics': {
		riskLevel: 'read',
		description: 'Get schedule assignment metrics. Requires read:scheduling.',
	},
	'schedules.listOrganizer': {
		riskLevel: 'read',
		description: 'Get schedule organizers. Requires write:scheduling.',
	},
	'schedules.listServingReminderTimes': {
		riskLevel: 'read',
		description:
			'Get the serving reminder times for the schedule. Requires write:scheduling.',
	},
	'schedules.messageSchedulers': {
		riskLevel: 'destructive',
		description:
			"Sends a message to the schedule's schedulers. Requires write:scheduling, write:scheduling_assignments.",
	},
	'schedules.openEventPositions': {
		riskLevel: 'destructive',
		description:
			'Sets event positions as open or closed. Requires write:scheduling.',
	},
	'schedules.openScheduleNotification': {
		riskLevel: 'destructive',
		description:
			'Sends schedule notification for open positions. Requires write:scheduling.',
	},
	'schedules.openScheduleNotificationRecipients': {
		riskLevel: 'read',
		description: 'Gets recipient info. Requires read:scheduling.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		description: 'Updates the schedule. Requires write:scheduling.',
	},
	'scheduling.listIndividualAssignments': {
		riskLevel: 'read',
		description:
			"Gets an individual's assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:scheduling.",
	},
	'scheduling.updateIndividualAssignments': {
		riskLevel: 'write',
		description:
			'Updates all assignments to given status. Requires read:scheduling.',
	},
	'search.listDepartmentDetailAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for department details. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listEventAttendanceAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for event attendance. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listGroupAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for groups. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listIndividualAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for individuals. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listIndividualGroupAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for groups associated to an individual. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listScheduleAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for schedules. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listScheduleFileAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for scheduling files. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listScheduleTotalAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for totals for schedule results. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingAssignmentAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for scheduling assignments. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingCategoriesAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for scheduling categories. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingIndividualAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for individuals under a scheduling context. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingOrganizerAdvancedSearchResults': {
		riskLevel: 'destructive',
		description:
			'Search for scheduling organizers. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingPositionAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for scheduling positions. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSchedulingVolunteerAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for scheduling volunteers. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.listSongAdvancedSearchResults': {
		riskLevel: 'write',
		description:
			'Search for songs. Use page and per_page to continue and read the pagination object in the result. Requires read:advanced_searches.',
	},
	'search.saveAdvancedSearch': {
		riskLevel: 'write',
		description:
			'Save an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches.',
	},
	'search.updateAdvancedSearch': {
		riskLevel: 'write',
		description:
			'Update an advanced search. Use page and per_page to continue and read the pagination object in the result. Requires write:advanced_searches.',
	},
	'servicePlans.createScheduleServicePlanItem': {
		riskLevel: 'write',
		description: 'Create a service plan item. Requires write:scheduling.',
	},
	'servicePlans.deleteScheduleServicePlan': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a service plan. Requires write:scheduling.',
	},
	'servicePlans.deleteScheduleServicePlanItem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'delete a service plan item. Requires write:scheduling.',
	},
	'servicePlans.updateBulkServicePlanItems': {
		riskLevel: 'write',
		description: 'Update bulk service plan items. Requires write:scheduling.',
	},
	'servicePlans.updateScheduleServicePlan': {
		riskLevel: 'write',
		description: 'Update a service plan. Requires write:scheduling.',
	},
	'servicePlans.updateScheduleServicePlanItem': {
		riskLevel: 'write',
		description: 'Update a service plan item. Requires write:scheduling.',
	},
	'servingReminders.deleteTime': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a serving reminder time. Requires write:scheduling.',
	},
	'servingReminders.updateTime': {
		riskLevel: 'write',
		description: 'Update serving reminder time. Requires write:scheduling.',
	},
	'servingRotations.createPositionAssignment': {
		riskLevel: 'write',
		description:
			'Creates serving rotation position assignments. Requires write:scheduling.',
	},
	'servingRotations.listPositionCandidates': {
		riskLevel: 'read',
		description:
			'Get serving rotation position candidates. Requires read:scheduling.',
	},
	'servingRotations.updatePosition': {
		riskLevel: 'write',
		description:
			'Updates the quantity required for a serving rotation position. Requires write:scheduling.',
	},
	'session.get': {
		riskLevel: 'read',
		description: 'Returns the individual associated with the access token.',
	},
	'settings.listFinancialSettings': {
		riskLevel: 'read',
		description:
			'Returns organization financial settings. Requires read:settings_financial.',
	},
	'settings.updateFinancialSettings': {
		riskLevel: 'destructive',
		description:
			'Update organization financial settings. Requires write:settings_financial.',
	},
	'songs.getDetail': {
		riskLevel: 'read',
		description: 'Get song detail. Requires read:scheduling.',
	},
	'songs.getVersionLinks': {
		riskLevel: 'read',
		description: 'Get song version links. Requires read:scheduling.',
	},
	'stepIndividuals.complete': {
		riskLevel: 'destructive',
		description:
			'Mark the person done and run the step’s actions, which can send mail or change group, event, workflow or profile records. Supply completed_date in church local time as YYYY-MM-DD HH:MM:SS. Requires write:step_individuals.',
	},
	'stepIndividuals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a step individual. Requires delete:step_individuals.',
	},
	'stepIndividuals.get': {
		riskLevel: 'read',
		description: 'Get a step individual by ID. Requires read:step_individuals.',
	},
	'stepIndividuals.list': {
		riskLevel: 'read',
		description:
			'List all step individuals across all steps. Use page and per_page to continue and read the pagination object in the result. Requires read:step_individuals.',
	},
	'stepIndividuals.update': {
		riskLevel: 'write',
		description:
			'Update a step individual. Supply completed_date in church local time as YYYY-MM-DD HH:MM:SS. Requires write:step_individuals.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'create a new template. Requires write:templates.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'delete a template. Requires write:templates.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'get a single template. Requires read:templates.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Search and filter templates. Requires read:templates.',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'edit a template. Requires write:templates.',
	},
	'templates.useTemplateToCreateEntity': {
		riskLevel: 'write',
		description:
			'Use a template to create a new entity, such as a form or mail merge. Requires write:templates.',
	},
	'volunteers.update': {
		riskLevel: 'destructive',
		description: 'updates a volunteer. Requires write:scheduling.',
	},
	'workflowSteps.get': {
		riskLevel: 'read',
		description: 'Get a step by ID. Requires read:steps.',
	},
	'workflowSteps.list': {
		riskLevel: 'read',
		description:
			'List steps across all workflows. Use page and per_page to continue and read the pagination object in the result. Requires read:steps.',
	},
	'workflowSteps.listForWorkflow': {
		riskLevel: 'read',
		description:
			'Get a list of steps in a workflow. Use page and per_page to continue and read the pagination object in the result. Requires read:workflows.',
	},
	'workflowSteps.listManagers': {
		riskLevel: 'read',
		description:
			'Get the managers assigned to a step. Requires read:step_managers.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get a workflow by ID. Requires read:workflows.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'List workflows. Use page and per_page to continue and read the pagination object in the result. Requires read:workflows.',
	},
	'workflows.listManagers': {
		riskLevel: 'read',
		description:
			'Get the managers of a specific workflow. Requires read:workflow_managers.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof pushpaychmsEndpointsNested
>;
