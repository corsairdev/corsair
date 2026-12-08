// Generated with endpoints/operation-types.ts from Aha!'s OpenAPI spec:
// one entry per operation in aha-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ahaSchemaEntry } from './openapi-schema';
import { createAhaOperation as op } from './operations';

export const ahaEndpointsNested = {
	account: {
		getCurrent: op('account.getCurrent'),
	},
	accountBackups: {
		create: op('accountBackups.create'),
		download: op('accountBackups.download'),
		get: op('accountBackups.get'),
		list: op('accountBackups.list'),
	},
	annotations: {
		get: op('annotations.get'),
		list: op('annotations.list'),
	},
	applications: {
		get: op('applications.get'),
		list: op('applications.list'),
	},
	attachments: {
		delete: op('attachments.delete'),
	},
	audits: {
		get: op('audits.get'),
	},
	automationActions: {
		create: op('automationActions.create'),
		delete: op('automationActions.delete'),
		get: op('automationActions.get'),
		list: op('automationActions.list'),
		update: op('automationActions.update'),
		updateWithPut: op('automationActions.updateWithPut'),
	},
	automations: {
		automationLogs: {
			list: op('automations.automationLogs.list'),
		},
		create: op('automations.create'),
		delete: op('automations.delete'),
		get: op('automations.get'),
		list: op('automations.list'),
		update: op('automations.update'),
		updateWithPut: op('automations.updateWithPut'),
	},
	bookmarks: {
		customPivots: {
			list: op('bookmarks.customPivots.list'),
		},
	},
	businessModelComponents: {
		get: op('businessModelComponents.get'),
		list: op('businessModelComponents.list'),
	},
	capacityInvestments: {
		estimateValues: {
			create: op('capacityInvestments.estimateValues.create'),
			list: op('capacityInvestments.estimateValues.list'),
		},
		get: op('capacityInvestments.get'),
		updateWithPut: op('capacityInvestments.updateWithPut'),
	},
	capacityScenarios: {
		get: op('capacityScenarios.get'),
		list: op('capacityScenarios.list'),
	},
	comments: {
		attachments: {
			create: op('comments.attachments.create'),
		},
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
		updateWithPut: op('comments.updateWithPut'),
	},
	competitors: {
		create: op('competitors.create'),
		delete: op('competitors.delete'),
		get: op('competitors.get'),
		list: op('competitors.list'),
		update: op('competitors.update'),
		updateWithPut: op('competitors.updateWithPut'),
	},
	creativeBriefs: {
		get: op('creativeBriefs.get'),
	},
	customFieldDefinitions: {
		create: op('customFieldDefinitions.create'),
		customFieldOptions: {
			create: op('customFieldDefinitions.customFieldOptions.create'),
			delete: op('customFieldDefinitions.customFieldOptions.delete'),
			list: op('customFieldDefinitions.customFieldOptions.list'),
			updateWithPut: op(
				'customFieldDefinitions.customFieldOptions.updateWithPut',
			),
		},
		delete: op('customFieldDefinitions.delete'),
		get: op('customFieldDefinitions.get'),
		list: op('customFieldDefinitions.list'),
		options: {
			list: op('customFieldDefinitions.options.list'),
		},
		update: op('customFieldDefinitions.update'),
		updateWithPut: op('customFieldDefinitions.updateWithPut'),
	},
	customFieldOptions: {
		create: op('customFieldOptions.create'),
		delete: op('customFieldOptions.delete'),
		get: op('customFieldOptions.get'),
		list: op('customFieldOptions.list'),
		update: op('customFieldOptions.update'),
		updateWithPut: op('customFieldOptions.updateWithPut'),
	},
	customFieldValues: {
		attachments: {
			create: op('customFieldValues.attachments.create'),
		},
	},
	customFields: {
		attachments: {
			create: op('customFields.attachments.create'),
		},
	},
	customObjectRecords: {
		delete: op('customObjectRecords.delete'),
		get: op('customObjectRecords.get'),
		updateWithPut: op('customObjectRecords.updateWithPut'),
	},
	customTables: {
		create: op('customTables.create'),
		delete: op('customTables.delete'),
		get: op('customTables.get'),
		list: op('customTables.list'),
		records: {
			create: op('customTables.records.create'),
			delete: op('customTables.records.delete'),
			get: op('customTables.records.get'),
			list: op('customTables.records.list'),
			update: op('customTables.records.update'),
			updateWithPut: op('customTables.records.updateWithPut'),
		},
		update: op('customTables.update'),
		updateWithPut: op('customTables.updateWithPut'),
	},
	deletions: {
		list: op('deletions.list'),
		restore: op('deletions.restore'),
	},
	discoveryGroups: {
		create: op('discoveryGroups.create'),
		delete: op('discoveryGroups.delete'),
		get: op('discoveryGroups.get'),
		list: op('discoveryGroups.list'),
		updateWithPut: op('discoveryGroups.updateWithPut'),
	},
	discoveryInterviews: {
		create: op('discoveryInterviews.create'),
		delete: op('discoveryInterviews.delete'),
		get: op('discoveryInterviews.get'),
		list: op('discoveryInterviews.list'),
		update: op('discoveryInterviews.update'),
		updateWithPut: op('discoveryInterviews.updateWithPut'),
	},
	discoveryStudies: {
		create: op('discoveryStudies.create'),
		delete: op('discoveryStudies.delete'),
		get: op('discoveryStudies.get'),
		list: op('discoveryStudies.list'),
		update: op('discoveryStudies.update'),
		updateWithPut: op('discoveryStudies.updateWithPut'),
	},
	documents: {
		get: op('documents.get'),
		list: op('documents.list'),
	},
	epics: {
		capacityInvestments: {
			create: op('epics.capacityInvestments.create'),
			list: op('epics.capacityInvestments.list'),
		},
		comments: {
			create: op('epics.comments.create'),
			list: op('epics.comments.list'),
		},
		create: op('epics.create'),
		delete: op('epics.delete'),
		features: {
			list: op('epics.features.list'),
		},
		fieldsValue: {
			list: op('epics.fieldsValue.list'),
		},
		get: op('epics.get'),
		integrationsFields: {
			create: op('epics.integrationsFields.create'),
		},
		list: op('epics.list'),
		tasks: {
			list: op('epics.tasks.list'),
		},
		update: op('epics.update'),
		updateWithPut: op('epics.updateWithPut'),
		workflowStatusTimes: {
			create: op('epics.workflowStatusTimes.create'),
			list: op('epics.workflowStatusTimes.list'),
		},
	},
	estimateValues: {
		delete: op('estimateValues.delete'),
		updateWithPut: op('estimateValues.updateWithPut'),
	},
	features: {
		capacityInvestments: {
			create: op('features.capacityInvestments.create'),
			list: op('features.capacityInvestments.list'),
		},
		comments: {
			create: op('features.comments.create'),
			list: op('features.comments.list'),
		},
		convertToEpic: op('features.convertToEpic'),
		create: op('features.create'),
		delete: op('features.delete'),
		fieldsValue: {
			list: op('features.fieldsValue.list'),
		},
		get: op('features.get'),
		integrationsFields: {
			create: op('features.integrationsFields.create'),
			get: op('features.integrationsFields.get'),
		},
		list: op('features.list'),
		recordLinks: {
			list: op('features.recordLinks.list'),
		},
		requirements: {
			create: op('features.requirements.create'),
			get: op('features.requirements.get'),
		},
		tasks: {
			list: op('features.tasks.list'),
		},
		timeTrackingEvents: {
			create: op('features.timeTrackingEvents.create'),
		},
		update: op('features.update'),
		updateWithPut: op('features.updateWithPut'),
		workflowStatusTimes: {
			create: op('features.workflowStatusTimes.create'),
			list: op('features.workflowStatusTimes.list'),
		},
	},
	goals: {
		comments: {
			create: op('goals.comments.create'),
			list: op('goals.comments.list'),
		},
		create: op('goals.create'),
		delete: op('goals.delete'),
		epics: {
			list: op('goals.epics.list'),
		},
		features: {
			list: op('goals.features.list'),
		},
		get: op('goals.get'),
		initiatives: {
			list: op('goals.initiatives.list'),
		},
		keyResults: {
			create: op('goals.keyResults.create'),
			list: op('goals.keyResults.list'),
		},
		list: op('goals.list'),
		releases: {
			list: op('goals.releases.list'),
		},
		update: op('goals.update'),
		updateWithPut: op('goals.updateWithPut'),
	},
	historicalAudits: {
		create: op('historicalAudits.create'),
		get: op('historicalAudits.get'),
	},
	ideaCategories: {
		create: op('ideaCategories.create'),
		delete: op('ideaCategories.delete'),
		get: op('ideaCategories.get'),
		list: op('ideaCategories.list'),
		update: op('ideaCategories.update'),
		updateWithPut: op('ideaCategories.updateWithPut'),
	},
	ideaComments: {
		attachments: {
			create: op('ideaComments.attachments.create'),
		},
		updateWithPut: op('ideaComments.updateWithPut'),
	},
	ideaEndorsements: {
		create: op('ideaEndorsements.create'),
		delete: op('ideaEndorsements.delete'),
		fieldsValue: {
			list: op('ideaEndorsements.fieldsValue.list'),
		},
		get: op('ideaEndorsements.get'),
		integrationsFields: {
			create: op('ideaEndorsements.integrationsFields.create'),
		},
		list: op('ideaEndorsements.list'),
		update: op('ideaEndorsements.update'),
		updateWithPut: op('ideaEndorsements.updateWithPut'),
	},
	ideaOrganizations: {
		create: op('ideaOrganizations.create'),
		delete: op('ideaOrganizations.delete'),
		endorsements: {
			list: op('ideaOrganizations.endorsements.list'),
		},
		get: op('ideaOrganizations.get'),
		list: op('ideaOrganizations.list'),
		update: op('ideaOrganizations.update'),
		updateWithPut: op('ideaOrganizations.updateWithPut'),
	},
	ideaPortals: {
		create: op('ideaPortals.create'),
		delete: op('ideaPortals.delete'),
		get: op('ideaPortals.get'),
		list: op('ideaPortals.list'),
		portalUsers: {
			create: op('ideaPortals.portalUsers.create'),
			delete: op('ideaPortals.portalUsers.delete'),
			get: op('ideaPortals.portalUsers.get'),
			list: op('ideaPortals.portalUsers.list'),
			updateWithPut: op('ideaPortals.portalUsers.updateWithPut'),
		},
		portalUsersPortalUserSubscriptions: {
			create: op('ideaPortals.portalUsersPortalUserSubscriptions.create'),
			list: op('ideaPortals.portalUsersPortalUserSubscriptions.list'),
		},
		portalUsersPortalUserSubscriptionsSubscribeToAll: {
			create: op(
				'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create',
			),
		},
		update: op('ideaPortals.update'),
		updateWithPut: op('ideaPortals.updateWithPut'),
	},
	ideaThemes: {
		create: op('ideaThemes.create'),
		delete: op('ideaThemes.delete'),
		get: op('ideaThemes.get'),
		list: op('ideaThemes.list'),
		updateWithPut: op('ideaThemes.updateWithPut'),
	},
	ideaUsers: {
		create: op('ideaUsers.create'),
		delete: op('ideaUsers.delete'),
		get: op('ideaUsers.get'),
		integrationsFields: {
			create: op('ideaUsers.integrationsFields.create'),
		},
		list: op('ideaUsers.list'),
		updateWithPut: op('ideaUsers.updateWithPut'),
	},
	ideas: {
		comments: {
			create: op('ideas.comments.create'),
			list: op('ideas.comments.list'),
		},
		delete: op('ideas.delete'),
		endorsements: {
			create: op('ideas.endorsements.create'),
			delete: op('ideas.endorsements.delete'),
			getByIdLegacy: op('ideas.endorsements.getByIdLegacy'),
			getByIdeaIdLegacy: op('ideas.endorsements.getByIdeaIdLegacy'),
			list: op('ideas.endorsements.list'),
			updateWithPut: op('ideas.endorsements.updateWithPut'),
		},
		fieldsValue: {
			list: op('ideas.fieldsValue.list'),
		},
		get: op('ideas.get'),
		ideaComments: {
			create: op('ideas.ideaComments.create'),
			delete: op('ideas.ideaComments.delete'),
			list: op('ideas.ideaComments.list'),
		},
		integrationsFields: {
			create: op('ideas.integrationsFields.create'),
		},
		list: op('ideas.list'),
		promote: {
			updateWithPut: op('ideas.promote.updateWithPut'),
		},
		related: {
			list: op('ideas.related.list'),
		},
		subscriptions: {
			create: op('ideas.subscriptions.create'),
			delete: op('ideas.subscriptions.delete'),
			get: op('ideas.subscriptions.get'),
			list: op('ideas.subscriptions.list'),
		},
		tasks: {
			list: op('ideas.tasks.list'),
		},
		updateWithPut: op('ideas.updateWithPut'),
		workflowStatusTimes: {
			create: op('ideas.workflowStatusTimes.create'),
			list: op('ideas.workflowStatusTimes.list'),
		},
	},
	identityProviders: {
		get: op('identityProviders.get'),
		list: op('identityProviders.list'),
	},
	initiatives: {
		capacityInvestments: {
			create: op('initiatives.capacityInvestments.create'),
			list: op('initiatives.capacityInvestments.list'),
		},
		comments: {
			create: op('initiatives.comments.create'),
			list: op('initiatives.comments.list'),
		},
		create: op('initiatives.create'),
		delete: op('initiatives.delete'),
		epics: {
			list: op('initiatives.epics.list'),
		},
		features: {
			list: op('initiatives.features.list'),
		},
		fieldsValue: {
			list: op('initiatives.fieldsValue.list'),
		},
		get: op('initiatives.get'),
		goals: {
			list: op('initiatives.goals.list'),
		},
		list: op('initiatives.list'),
		releases: {
			list: op('initiatives.releases.list'),
		},
		timeTrackingEvents: {
			create: op('initiatives.timeTrackingEvents.create'),
		},
		update: op('initiatives.update'),
		updateWithPut: op('initiatives.updateWithPut'),
		workflowStatusTimes: {
			create: op('initiatives.workflowStatusTimes.create'),
			list: op('initiatives.workflowStatusTimes.list'),
		},
	},
	integrationChangeJobs: {
		get: op('integrationChangeJobs.get'),
	},
	integrationChanges: {
		create: op('integrationChanges.create'),
	},
	integrationFields: {
		delete: op('integrationFields.delete'),
	},
	integrations: {
		create: op('integrations.create'),
		fieldsValue: {
			list: op('integrations.fieldsValue.list'),
		},
		list: op('integrations.list'),
	},
	iterations: {
		create: op('iterations.create'),
		delete: op('iterations.delete'),
		get: op('iterations.get'),
		list: op('iterations.list'),
		update: op('iterations.update'),
		updateWithPut: op('iterations.updateWithPut'),
	},
	keyResults: {
		create: op('keyResults.create'),
		delete: op('keyResults.delete'),
		get: op('keyResults.get'),
		list: op('keyResults.list'),
		update: op('keyResults.update'),
		updateWithPut: op('keyResults.updateWithPut'),
		workflowStatusTimes: {
			create: op('keyResults.workflowStatusTimes.create'),
			list: op('keyResults.workflowStatusTimes.list'),
		},
	},
	knowledgeBases: {
		get: op('knowledgeBases.get'),
		pages: {
			get: op('knowledgeBases.pages.get'),
			list: op('knowledgeBases.pages.list'),
		},
	},
	masterFeatures: {
		workflowStatusTimes: {
			create: op('masterFeatures.workflowStatusTimes.create'),
			list: op('masterFeatures.workflowStatusTimes.list'),
		},
	},
	me: {
		assigned: {
			get: op('me.assigned.get'),
		},
		tasks: {
			list: op('me.tasks.list'),
		},
	},
	notes: {
		attachments: {
			create: op('notes.attachments.create'),
		},
	},
	pages: {
		comments: {
			create: op('pages.comments.create'),
			list: op('pages.comments.list'),
		},
		delete: op('pages.delete'),
		get: op('pages.get'),
		publish: {
			create: op('pages.publish.create'),
		},
		unpublish: {
			create: op('pages.unpublish.create'),
		},
		updateWithPut: op('pages.updateWithPut'),
		workflowStatusTimes: {
			create: op('pages.workflowStatusTimes.create'),
			list: op('pages.workflowStatusTimes.list'),
		},
	},
	paidSeatGroups: {
		list: op('paidSeatGroups.list'),
		modifyUser: {
			create: op('paidSeatGroups.modifyUser.create'),
		},
		updateWithPut: op('paidSeatGroups.updateWithPut'),
	},
	personas: {
		create: op('personas.create'),
		delete: op('personas.delete'),
		get: op('personas.get'),
		list: op('personas.list'),
		update: op('personas.update'),
		updateWithPut: op('personas.updateWithPut'),
	},
	portalComments: {
		create: op('portalComments.create'),
		delete: op('portalComments.delete'),
		get: op('portalComments.get'),
		list: op('portalComments.list'),
		update: op('portalComments.update'),
		updateWithPut: op('portalComments.updateWithPut'),
	},
	portalUsers: {
		get: op('portalUsers.get'),
		list: op('portalUsers.list'),
	},
	products: {
		capacityInvestments: {
			list: op('products.capacityInvestments.list'),
		},
		comments: {
			list: op('products.comments.list'),
		},
		competitors: {
			create: op('products.competitors.create'),
			delete: op('products.competitors.delete'),
			list: op('products.competitors.list'),
			updateWithPut: op('products.competitors.updateWithPut'),
		},
		create: op('products.create'),
		creativeBriefs: {
			create: op('products.creativeBriefs.create'),
			delete: op('products.creativeBriefs.delete'),
			list: op('products.creativeBriefs.list'),
			updateWithPut: op('products.creativeBriefs.updateWithPut'),
		},
		customObjectsRecords: {
			create: op('products.customObjectsRecords.create'),
			list: op('products.customObjectsRecords.list'),
		},
		epics: {
			create: op('products.epics.create'),
			list: op('products.epics.list'),
		},
		features: {
			list: op('products.features.list'),
		},
		get: op('products.get'),
		goals: {
			create: op('products.goals.create'),
			delete: op('products.goals.delete'),
			list: op('products.goals.list'),
			updateWithPut: op('products.goals.updateWithPut'),
		},
		ideaCategories: {
			create: op('products.ideaCategories.create'),
			list: op('products.ideaCategories.list'),
		},
		ideaPortals: {
			create: op('products.ideaPortals.create'),
			list: op('products.ideaPortals.list'),
			updateWithPut: op('products.ideaPortals.updateWithPut'),
		},
		ideas: {
			create: op('products.ideas.create'),
			list: op('products.ideas.list'),
		},
		initiatives: {
			create: op('products.initiatives.create'),
			delete: op('products.initiatives.delete'),
			list: op('products.initiatives.list'),
			updateWithPut: op('products.initiatives.updateWithPut'),
		},
		integrations: {
			create: op('products.integrations.create'),
			get: op('products.integrations.get'),
			list: op('products.integrations.list'),
			updateWithPut: op('products.integrations.updateWithPut'),
		},
		list: op('products.list'),
		pages: {
			create: op('products.pages.create'),
			list: op('products.pages.list'),
		},
		personas: {
			create: op('products.personas.create'),
			delete: op('products.personas.delete'),
			list: op('products.personas.list'),
			updateWithPut: op('products.personas.updateWithPut'),
		},
		releases: {
			create: op('products.releases.create'),
			delete: op('products.releases.delete'),
			list: op('products.releases.list'),
			updateWithPut: op('products.releases.updateWithPut'),
		},
		rollUpReleases: {
			create: op('products.rollUpReleases.create'),
			list: op('products.rollUpReleases.list'),
		},
		tasks: {
			list: op('products.tasks.list'),
		},
		teams: {
			create: op('products.teams.create'),
			list: op('products.teams.list'),
		},
		updateWithPut: op('products.updateWithPut'),
		users: {
			create: op('products.users.create'),
			list: op('products.users.list'),
		},
		workflows: {
			list: op('products.workflows.list'),
		},
	},
	programIncrements: {
		get: op('programIncrements.get'),
		list: op('programIncrements.list'),
	},
	projects: {
		create: op('projects.create'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
		updateWithPut: op('projects.updateWithPut'),
	},
	recordLinks: {
		delete: op('recordLinks.delete'),
		get: op('recordLinks.get'),
	},
	recordType: {
		recordLinks: {
			create: op('recordType.recordLinks.create'),
		},
	},
	releasePhases: {
		comments: {
			create: op('releasePhases.comments.create'),
			list: op('releasePhases.comments.list'),
		},
		create: op('releasePhases.create'),
		delete: op('releasePhases.delete'),
		get: op('releasePhases.get'),
		list: op('releasePhases.list'),
		update: op('releasePhases.update'),
		updateWithPut: op('releasePhases.updateWithPut'),
	},
	releases: {
		comments: {
			create: op('releases.comments.create'),
			list: op('releases.comments.list'),
		},
		create: op('releases.create'),
		delete: op('releases.delete'),
		duplicate: {
			create: op('releases.duplicate.create'),
		},
		epics: {
			create: op('releases.epics.create'),
			list: op('releases.epics.list'),
		},
		features: {
			create: op('releases.features.create'),
			list: op('releases.features.list'),
		},
		fieldsValue: {
			list: op('releases.fieldsValue.list'),
		},
		get: op('releases.get'),
		list: op('releases.list'),
		releasePhases: {
			list: op('releases.releasePhases.list'),
		},
		releases: {
			list: op('releases.releases.list'),
		},
		tasks: {
			list: op('releases.tasks.list'),
		},
		update: op('releases.update'),
		updateWithPut: op('releases.updateWithPut'),
		workflowStatusTimes: {
			create: op('releases.workflowStatusTimes.create'),
			list: op('releases.workflowStatusTimes.list'),
		},
	},
	requirements: {
		comments: {
			create: op('requirements.comments.create'),
			list: op('requirements.comments.list'),
		},
		convertToFeature: op('requirements.convertToFeature'),
		create: op('requirements.create'),
		delete: op('requirements.delete'),
		fieldsValue: {
			list: op('requirements.fieldsValue.list'),
		},
		get: op('requirements.get'),
		list: op('requirements.list'),
		tasks: {
			list: op('requirements.tasks.list'),
		},
		timeTrackingEvents: {
			create: op('requirements.timeTrackingEvents.create'),
		},
		update: op('requirements.update'),
		updateWithPut: op('requirements.updateWithPut'),
		workflowStatusTimes: {
			create: op('requirements.workflowStatusTimes.create'),
			list: op('requirements.workflowStatusTimes.list'),
		},
	},
	rollUpReleases: {
		get: op('rollUpReleases.get'),
		updateWithPut: op('rollUpReleases.updateWithPut'),
	},
	schedulableChanges: {
		create: op('schedulableChanges.create'),
		delete: op('schedulableChanges.delete'),
		list: op('schedulableChanges.list'),
		updateTeamMemberships: {
			updateWithPut: op(
				'schedulableChanges.updateTeamMemberships.updateWithPut',
			),
		},
		updateWithPut: op('schedulableChanges.updateWithPut'),
	},
	schedules: {
		list: op('schedules.list'),
	},
	screenDefinitions: {
		get: op('screenDefinitions.get'),
		list: op('screenDefinitions.list'),
	},
	strategyModels: {
		get: op('strategyModels.get'),
		list: op('strategyModels.list'),
	},
	strategyPositions: {
		get: op('strategyPositions.get'),
		list: op('strategyPositions.list'),
	},
	strategyVisionComponents: {
		get: op('strategyVisionComponents.get'),
		list: op('strategyVisionComponents.list'),
	},
	strategyVisions: {
		get: op('strategyVisions.get'),
		list: op('strategyVisions.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
		updateWithPut: op('tags.updateWithPut'),
	},
	tasks: {
		attachments: {
			create: op('tasks.attachments.create'),
		},
		comments: {
			create: op('tasks.comments.create'),
			list: op('tasks.comments.list'),
		},
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
		updateWithPut: op('tasks.updateWithPut'),
	},
	teamMembers: {
		create: op('teamMembers.create'),
		delete: op('teamMembers.delete'),
		list: op('teamMembers.list'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		teamMemberships: {
			create: op('teams.teamMemberships.create'),
			delete: op('teams.teamMemberships.delete'),
			list: op('teams.teamMemberships.list'),
		},
		updateWithPut: op('teams.updateWithPut'),
	},
	timeTrackingEvents: {
		delete: op('timeTrackingEvents.delete'),
	},
	usage: {
		assistantUsers: {
			list: op('usage.assistantUsers.list'),
		},
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		productRoles: {
			create: op('users.productRoles.create'),
			delete: op('users.productRoles.delete'),
			list: op('users.productRoles.list'),
		},
		tasks: {
			list: op('users.tasks.list'),
		},
		updateWithPut: op('users.updateWithPut'),
		userRoles: {
			create: op('users.userRoles.create'),
			delete: op('users.userRoles.delete'),
			list: op('users.userRoles.list'),
		},
	},
	workflowStatusTimes: {
		delete: op('workflowStatusTimes.delete'),
		get: op('workflowStatusTimes.get'),
		list: op('workflowStatusTimes.list'),
		updateWithPut: op('workflowStatusTimes.updateWithPut'),
	},
	workflows: {
		get: op('workflows.get'),
	},
} as const;

export const ahaEndpointSchemas = {
	'account.getCurrent': ahaSchemaEntry('account.getCurrent'),
	'accountBackups.create': ahaSchemaEntry('accountBackups.create'),
	'accountBackups.download': ahaSchemaEntry('accountBackups.download'),
	'accountBackups.get': ahaSchemaEntry('accountBackups.get'),
	'accountBackups.list': ahaSchemaEntry('accountBackups.list'),
	'annotations.get': ahaSchemaEntry('annotations.get'),
	'annotations.list': ahaSchemaEntry('annotations.list'),
	'applications.get': ahaSchemaEntry('applications.get'),
	'applications.list': ahaSchemaEntry('applications.list'),
	'attachments.delete': ahaSchemaEntry('attachments.delete'),
	'audits.get': ahaSchemaEntry('audits.get'),
	'automationActions.create': ahaSchemaEntry('automationActions.create'),
	'automationActions.delete': ahaSchemaEntry('automationActions.delete'),
	'automationActions.get': ahaSchemaEntry('automationActions.get'),
	'automationActions.list': ahaSchemaEntry('automationActions.list'),
	'automationActions.update': ahaSchemaEntry('automationActions.update'),
	'automationActions.updateWithPut': ahaSchemaEntry(
		'automationActions.updateWithPut',
	),
	'automations.automationLogs.list': ahaSchemaEntry(
		'automations.automationLogs.list',
	),
	'automations.create': ahaSchemaEntry('automations.create'),
	'automations.delete': ahaSchemaEntry('automations.delete'),
	'automations.get': ahaSchemaEntry('automations.get'),
	'automations.list': ahaSchemaEntry('automations.list'),
	'automations.update': ahaSchemaEntry('automations.update'),
	'automations.updateWithPut': ahaSchemaEntry('automations.updateWithPut'),
	'bookmarks.customPivots.list': ahaSchemaEntry('bookmarks.customPivots.list'),
	'businessModelComponents.get': ahaSchemaEntry('businessModelComponents.get'),
	'businessModelComponents.list': ahaSchemaEntry(
		'businessModelComponents.list',
	),
	'capacityInvestments.estimateValues.create': ahaSchemaEntry(
		'capacityInvestments.estimateValues.create',
	),
	'capacityInvestments.estimateValues.list': ahaSchemaEntry(
		'capacityInvestments.estimateValues.list',
	),
	'capacityInvestments.get': ahaSchemaEntry('capacityInvestments.get'),
	'capacityInvestments.updateWithPut': ahaSchemaEntry(
		'capacityInvestments.updateWithPut',
	),
	'capacityScenarios.get': ahaSchemaEntry('capacityScenarios.get'),
	'capacityScenarios.list': ahaSchemaEntry('capacityScenarios.list'),
	'comments.attachments.create': ahaSchemaEntry('comments.attachments.create'),
	'comments.create': ahaSchemaEntry('comments.create'),
	'comments.delete': ahaSchemaEntry('comments.delete'),
	'comments.get': ahaSchemaEntry('comments.get'),
	'comments.list': ahaSchemaEntry('comments.list'),
	'comments.update': ahaSchemaEntry('comments.update'),
	'comments.updateWithPut': ahaSchemaEntry('comments.updateWithPut'),
	'competitors.create': ahaSchemaEntry('competitors.create'),
	'competitors.delete': ahaSchemaEntry('competitors.delete'),
	'competitors.get': ahaSchemaEntry('competitors.get'),
	'competitors.list': ahaSchemaEntry('competitors.list'),
	'competitors.update': ahaSchemaEntry('competitors.update'),
	'competitors.updateWithPut': ahaSchemaEntry('competitors.updateWithPut'),
	'creativeBriefs.get': ahaSchemaEntry('creativeBriefs.get'),
	'customFieldDefinitions.create': ahaSchemaEntry(
		'customFieldDefinitions.create',
	),
	'customFieldDefinitions.customFieldOptions.create': ahaSchemaEntry(
		'customFieldDefinitions.customFieldOptions.create',
	),
	'customFieldDefinitions.customFieldOptions.delete': ahaSchemaEntry(
		'customFieldDefinitions.customFieldOptions.delete',
	),
	'customFieldDefinitions.customFieldOptions.list': ahaSchemaEntry(
		'customFieldDefinitions.customFieldOptions.list',
	),
	'customFieldDefinitions.customFieldOptions.updateWithPut': ahaSchemaEntry(
		'customFieldDefinitions.customFieldOptions.updateWithPut',
	),
	'customFieldDefinitions.delete': ahaSchemaEntry(
		'customFieldDefinitions.delete',
	),
	'customFieldDefinitions.get': ahaSchemaEntry('customFieldDefinitions.get'),
	'customFieldDefinitions.list': ahaSchemaEntry('customFieldDefinitions.list'),
	'customFieldDefinitions.options.list': ahaSchemaEntry(
		'customFieldDefinitions.options.list',
	),
	'customFieldDefinitions.update': ahaSchemaEntry(
		'customFieldDefinitions.update',
	),
	'customFieldDefinitions.updateWithPut': ahaSchemaEntry(
		'customFieldDefinitions.updateWithPut',
	),
	'customFieldOptions.create': ahaSchemaEntry('customFieldOptions.create'),
	'customFieldOptions.delete': ahaSchemaEntry('customFieldOptions.delete'),
	'customFieldOptions.get': ahaSchemaEntry('customFieldOptions.get'),
	'customFieldOptions.list': ahaSchemaEntry('customFieldOptions.list'),
	'customFieldOptions.update': ahaSchemaEntry('customFieldOptions.update'),
	'customFieldOptions.updateWithPut': ahaSchemaEntry(
		'customFieldOptions.updateWithPut',
	),
	'customFieldValues.attachments.create': ahaSchemaEntry(
		'customFieldValues.attachments.create',
	),
	'customFields.attachments.create': ahaSchemaEntry(
		'customFields.attachments.create',
	),
	'customObjectRecords.delete': ahaSchemaEntry('customObjectRecords.delete'),
	'customObjectRecords.get': ahaSchemaEntry('customObjectRecords.get'),
	'customObjectRecords.updateWithPut': ahaSchemaEntry(
		'customObjectRecords.updateWithPut',
	),
	'customTables.create': ahaSchemaEntry('customTables.create'),
	'customTables.delete': ahaSchemaEntry('customTables.delete'),
	'customTables.get': ahaSchemaEntry('customTables.get'),
	'customTables.list': ahaSchemaEntry('customTables.list'),
	'customTables.records.create': ahaSchemaEntry('customTables.records.create'),
	'customTables.records.delete': ahaSchemaEntry('customTables.records.delete'),
	'customTables.records.get': ahaSchemaEntry('customTables.records.get'),
	'customTables.records.list': ahaSchemaEntry('customTables.records.list'),
	'customTables.records.update': ahaSchemaEntry('customTables.records.update'),
	'customTables.records.updateWithPut': ahaSchemaEntry(
		'customTables.records.updateWithPut',
	),
	'customTables.update': ahaSchemaEntry('customTables.update'),
	'customTables.updateWithPut': ahaSchemaEntry('customTables.updateWithPut'),
	'deletions.list': ahaSchemaEntry('deletions.list'),
	'deletions.restore': ahaSchemaEntry('deletions.restore'),
	'discoveryGroups.create': ahaSchemaEntry('discoveryGroups.create'),
	'discoveryGroups.delete': ahaSchemaEntry('discoveryGroups.delete'),
	'discoveryGroups.get': ahaSchemaEntry('discoveryGroups.get'),
	'discoveryGroups.list': ahaSchemaEntry('discoveryGroups.list'),
	'discoveryGroups.updateWithPut': ahaSchemaEntry(
		'discoveryGroups.updateWithPut',
	),
	'discoveryInterviews.create': ahaSchemaEntry('discoveryInterviews.create'),
	'discoveryInterviews.delete': ahaSchemaEntry('discoveryInterviews.delete'),
	'discoveryInterviews.get': ahaSchemaEntry('discoveryInterviews.get'),
	'discoveryInterviews.list': ahaSchemaEntry('discoveryInterviews.list'),
	'discoveryInterviews.update': ahaSchemaEntry('discoveryInterviews.update'),
	'discoveryInterviews.updateWithPut': ahaSchemaEntry(
		'discoveryInterviews.updateWithPut',
	),
	'discoveryStudies.create': ahaSchemaEntry('discoveryStudies.create'),
	'discoveryStudies.delete': ahaSchemaEntry('discoveryStudies.delete'),
	'discoveryStudies.get': ahaSchemaEntry('discoveryStudies.get'),
	'discoveryStudies.list': ahaSchemaEntry('discoveryStudies.list'),
	'discoveryStudies.update': ahaSchemaEntry('discoveryStudies.update'),
	'discoveryStudies.updateWithPut': ahaSchemaEntry(
		'discoveryStudies.updateWithPut',
	),
	'documents.get': ahaSchemaEntry('documents.get'),
	'documents.list': ahaSchemaEntry('documents.list'),
	'epics.capacityInvestments.create': ahaSchemaEntry(
		'epics.capacityInvestments.create',
	),
	'epics.capacityInvestments.list': ahaSchemaEntry(
		'epics.capacityInvestments.list',
	),
	'epics.comments.create': ahaSchemaEntry('epics.comments.create'),
	'epics.comments.list': ahaSchemaEntry('epics.comments.list'),
	'epics.create': ahaSchemaEntry('epics.create'),
	'epics.delete': ahaSchemaEntry('epics.delete'),
	'epics.features.list': ahaSchemaEntry('epics.features.list'),
	'epics.fieldsValue.list': ahaSchemaEntry('epics.fieldsValue.list'),
	'epics.get': ahaSchemaEntry('epics.get'),
	'epics.integrationsFields.create': ahaSchemaEntry(
		'epics.integrationsFields.create',
	),
	'epics.list': ahaSchemaEntry('epics.list'),
	'epics.tasks.list': ahaSchemaEntry('epics.tasks.list'),
	'epics.update': ahaSchemaEntry('epics.update'),
	'epics.updateWithPut': ahaSchemaEntry('epics.updateWithPut'),
	'epics.workflowStatusTimes.create': ahaSchemaEntry(
		'epics.workflowStatusTimes.create',
	),
	'epics.workflowStatusTimes.list': ahaSchemaEntry(
		'epics.workflowStatusTimes.list',
	),
	'estimateValues.delete': ahaSchemaEntry('estimateValues.delete'),
	'estimateValues.updateWithPut': ahaSchemaEntry(
		'estimateValues.updateWithPut',
	),
	'features.capacityInvestments.create': ahaSchemaEntry(
		'features.capacityInvestments.create',
	),
	'features.capacityInvestments.list': ahaSchemaEntry(
		'features.capacityInvestments.list',
	),
	'features.comments.create': ahaSchemaEntry('features.comments.create'),
	'features.comments.list': ahaSchemaEntry('features.comments.list'),
	'features.convertToEpic': ahaSchemaEntry('features.convertToEpic'),
	'features.create': ahaSchemaEntry('features.create'),
	'features.delete': ahaSchemaEntry('features.delete'),
	'features.fieldsValue.list': ahaSchemaEntry('features.fieldsValue.list'),
	'features.get': ahaSchemaEntry('features.get'),
	'features.integrationsFields.create': ahaSchemaEntry(
		'features.integrationsFields.create',
	),
	'features.integrationsFields.get': ahaSchemaEntry(
		'features.integrationsFields.get',
	),
	'features.list': ahaSchemaEntry('features.list'),
	'features.recordLinks.list': ahaSchemaEntry('features.recordLinks.list'),
	'features.requirements.create': ahaSchemaEntry(
		'features.requirements.create',
	),
	'features.requirements.get': ahaSchemaEntry('features.requirements.get'),
	'features.tasks.list': ahaSchemaEntry('features.tasks.list'),
	'features.timeTrackingEvents.create': ahaSchemaEntry(
		'features.timeTrackingEvents.create',
	),
	'features.update': ahaSchemaEntry('features.update'),
	'features.updateWithPut': ahaSchemaEntry('features.updateWithPut'),
	'features.workflowStatusTimes.create': ahaSchemaEntry(
		'features.workflowStatusTimes.create',
	),
	'features.workflowStatusTimes.list': ahaSchemaEntry(
		'features.workflowStatusTimes.list',
	),
	'goals.comments.create': ahaSchemaEntry('goals.comments.create'),
	'goals.comments.list': ahaSchemaEntry('goals.comments.list'),
	'goals.create': ahaSchemaEntry('goals.create'),
	'goals.delete': ahaSchemaEntry('goals.delete'),
	'goals.epics.list': ahaSchemaEntry('goals.epics.list'),
	'goals.features.list': ahaSchemaEntry('goals.features.list'),
	'goals.get': ahaSchemaEntry('goals.get'),
	'goals.initiatives.list': ahaSchemaEntry('goals.initiatives.list'),
	'goals.keyResults.create': ahaSchemaEntry('goals.keyResults.create'),
	'goals.keyResults.list': ahaSchemaEntry('goals.keyResults.list'),
	'goals.list': ahaSchemaEntry('goals.list'),
	'goals.releases.list': ahaSchemaEntry('goals.releases.list'),
	'goals.update': ahaSchemaEntry('goals.update'),
	'goals.updateWithPut': ahaSchemaEntry('goals.updateWithPut'),
	'historicalAudits.create': ahaSchemaEntry('historicalAudits.create'),
	'historicalAudits.get': ahaSchemaEntry('historicalAudits.get'),
	'ideaCategories.create': ahaSchemaEntry('ideaCategories.create'),
	'ideaCategories.delete': ahaSchemaEntry('ideaCategories.delete'),
	'ideaCategories.get': ahaSchemaEntry('ideaCategories.get'),
	'ideaCategories.list': ahaSchemaEntry('ideaCategories.list'),
	'ideaCategories.update': ahaSchemaEntry('ideaCategories.update'),
	'ideaCategories.updateWithPut': ahaSchemaEntry(
		'ideaCategories.updateWithPut',
	),
	'ideaComments.attachments.create': ahaSchemaEntry(
		'ideaComments.attachments.create',
	),
	'ideaComments.updateWithPut': ahaSchemaEntry('ideaComments.updateWithPut'),
	'ideaEndorsements.create': ahaSchemaEntry('ideaEndorsements.create'),
	'ideaEndorsements.delete': ahaSchemaEntry('ideaEndorsements.delete'),
	'ideaEndorsements.fieldsValue.list': ahaSchemaEntry(
		'ideaEndorsements.fieldsValue.list',
	),
	'ideaEndorsements.get': ahaSchemaEntry('ideaEndorsements.get'),
	'ideaEndorsements.integrationsFields.create': ahaSchemaEntry(
		'ideaEndorsements.integrationsFields.create',
	),
	'ideaEndorsements.list': ahaSchemaEntry('ideaEndorsements.list'),
	'ideaEndorsements.update': ahaSchemaEntry('ideaEndorsements.update'),
	'ideaEndorsements.updateWithPut': ahaSchemaEntry(
		'ideaEndorsements.updateWithPut',
	),
	'ideaOrganizations.create': ahaSchemaEntry('ideaOrganizations.create'),
	'ideaOrganizations.delete': ahaSchemaEntry('ideaOrganizations.delete'),
	'ideaOrganizations.endorsements.list': ahaSchemaEntry(
		'ideaOrganizations.endorsements.list',
	),
	'ideaOrganizations.get': ahaSchemaEntry('ideaOrganizations.get'),
	'ideaOrganizations.list': ahaSchemaEntry('ideaOrganizations.list'),
	'ideaOrganizations.update': ahaSchemaEntry('ideaOrganizations.update'),
	'ideaOrganizations.updateWithPut': ahaSchemaEntry(
		'ideaOrganizations.updateWithPut',
	),
	'ideaPortals.create': ahaSchemaEntry('ideaPortals.create'),
	'ideaPortals.delete': ahaSchemaEntry('ideaPortals.delete'),
	'ideaPortals.get': ahaSchemaEntry('ideaPortals.get'),
	'ideaPortals.list': ahaSchemaEntry('ideaPortals.list'),
	'ideaPortals.portalUsers.create': ahaSchemaEntry(
		'ideaPortals.portalUsers.create',
	),
	'ideaPortals.portalUsers.delete': ahaSchemaEntry(
		'ideaPortals.portalUsers.delete',
	),
	'ideaPortals.portalUsers.get': ahaSchemaEntry('ideaPortals.portalUsers.get'),
	'ideaPortals.portalUsers.list': ahaSchemaEntry(
		'ideaPortals.portalUsers.list',
	),
	'ideaPortals.portalUsers.updateWithPut': ahaSchemaEntry(
		'ideaPortals.portalUsers.updateWithPut',
	),
	'ideaPortals.portalUsersPortalUserSubscriptions.create': ahaSchemaEntry(
		'ideaPortals.portalUsersPortalUserSubscriptions.create',
	),
	'ideaPortals.portalUsersPortalUserSubscriptions.list': ahaSchemaEntry(
		'ideaPortals.portalUsersPortalUserSubscriptions.list',
	),
	'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create':
		ahaSchemaEntry(
			'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create',
		),
	'ideaPortals.update': ahaSchemaEntry('ideaPortals.update'),
	'ideaPortals.updateWithPut': ahaSchemaEntry('ideaPortals.updateWithPut'),
	'ideaThemes.create': ahaSchemaEntry('ideaThemes.create'),
	'ideaThemes.delete': ahaSchemaEntry('ideaThemes.delete'),
	'ideaThemes.get': ahaSchemaEntry('ideaThemes.get'),
	'ideaThemes.list': ahaSchemaEntry('ideaThemes.list'),
	'ideaThemes.updateWithPut': ahaSchemaEntry('ideaThemes.updateWithPut'),
	'ideaUsers.create': ahaSchemaEntry('ideaUsers.create'),
	'ideaUsers.delete': ahaSchemaEntry('ideaUsers.delete'),
	'ideaUsers.get': ahaSchemaEntry('ideaUsers.get'),
	'ideaUsers.integrationsFields.create': ahaSchemaEntry(
		'ideaUsers.integrationsFields.create',
	),
	'ideaUsers.list': ahaSchemaEntry('ideaUsers.list'),
	'ideaUsers.updateWithPut': ahaSchemaEntry('ideaUsers.updateWithPut'),
	'ideas.comments.create': ahaSchemaEntry('ideas.comments.create'),
	'ideas.comments.list': ahaSchemaEntry('ideas.comments.list'),
	'ideas.delete': ahaSchemaEntry('ideas.delete'),
	'ideas.endorsements.create': ahaSchemaEntry('ideas.endorsements.create'),
	'ideas.endorsements.delete': ahaSchemaEntry('ideas.endorsements.delete'),
	'ideas.endorsements.getByIdLegacy': ahaSchemaEntry(
		'ideas.endorsements.getByIdLegacy',
	),
	'ideas.endorsements.getByIdeaIdLegacy': ahaSchemaEntry(
		'ideas.endorsements.getByIdeaIdLegacy',
	),
	'ideas.endorsements.list': ahaSchemaEntry('ideas.endorsements.list'),
	'ideas.endorsements.updateWithPut': ahaSchemaEntry(
		'ideas.endorsements.updateWithPut',
	),
	'ideas.fieldsValue.list': ahaSchemaEntry('ideas.fieldsValue.list'),
	'ideas.get': ahaSchemaEntry('ideas.get'),
	'ideas.ideaComments.create': ahaSchemaEntry('ideas.ideaComments.create'),
	'ideas.ideaComments.delete': ahaSchemaEntry('ideas.ideaComments.delete'),
	'ideas.ideaComments.list': ahaSchemaEntry('ideas.ideaComments.list'),
	'ideas.integrationsFields.create': ahaSchemaEntry(
		'ideas.integrationsFields.create',
	),
	'ideas.list': ahaSchemaEntry('ideas.list'),
	'ideas.promote.updateWithPut': ahaSchemaEntry('ideas.promote.updateWithPut'),
	'ideas.related.list': ahaSchemaEntry('ideas.related.list'),
	'ideas.subscriptions.create': ahaSchemaEntry('ideas.subscriptions.create'),
	'ideas.subscriptions.delete': ahaSchemaEntry('ideas.subscriptions.delete'),
	'ideas.subscriptions.get': ahaSchemaEntry('ideas.subscriptions.get'),
	'ideas.subscriptions.list': ahaSchemaEntry('ideas.subscriptions.list'),
	'ideas.tasks.list': ahaSchemaEntry('ideas.tasks.list'),
	'ideas.updateWithPut': ahaSchemaEntry('ideas.updateWithPut'),
	'ideas.workflowStatusTimes.create': ahaSchemaEntry(
		'ideas.workflowStatusTimes.create',
	),
	'ideas.workflowStatusTimes.list': ahaSchemaEntry(
		'ideas.workflowStatusTimes.list',
	),
	'identityProviders.get': ahaSchemaEntry('identityProviders.get'),
	'identityProviders.list': ahaSchemaEntry('identityProviders.list'),
	'initiatives.capacityInvestments.create': ahaSchemaEntry(
		'initiatives.capacityInvestments.create',
	),
	'initiatives.capacityInvestments.list': ahaSchemaEntry(
		'initiatives.capacityInvestments.list',
	),
	'initiatives.comments.create': ahaSchemaEntry('initiatives.comments.create'),
	'initiatives.comments.list': ahaSchemaEntry('initiatives.comments.list'),
	'initiatives.create': ahaSchemaEntry('initiatives.create'),
	'initiatives.delete': ahaSchemaEntry('initiatives.delete'),
	'initiatives.epics.list': ahaSchemaEntry('initiatives.epics.list'),
	'initiatives.features.list': ahaSchemaEntry('initiatives.features.list'),
	'initiatives.fieldsValue.list': ahaSchemaEntry(
		'initiatives.fieldsValue.list',
	),
	'initiatives.get': ahaSchemaEntry('initiatives.get'),
	'initiatives.goals.list': ahaSchemaEntry('initiatives.goals.list'),
	'initiatives.list': ahaSchemaEntry('initiatives.list'),
	'initiatives.releases.list': ahaSchemaEntry('initiatives.releases.list'),
	'initiatives.timeTrackingEvents.create': ahaSchemaEntry(
		'initiatives.timeTrackingEvents.create',
	),
	'initiatives.update': ahaSchemaEntry('initiatives.update'),
	'initiatives.updateWithPut': ahaSchemaEntry('initiatives.updateWithPut'),
	'initiatives.workflowStatusTimes.create': ahaSchemaEntry(
		'initiatives.workflowStatusTimes.create',
	),
	'initiatives.workflowStatusTimes.list': ahaSchemaEntry(
		'initiatives.workflowStatusTimes.list',
	),
	'integrationChangeJobs.get': ahaSchemaEntry('integrationChangeJobs.get'),
	'integrationChanges.create': ahaSchemaEntry('integrationChanges.create'),
	'integrationFields.delete': ahaSchemaEntry('integrationFields.delete'),
	'integrations.create': ahaSchemaEntry('integrations.create'),
	'integrations.fieldsValue.list': ahaSchemaEntry(
		'integrations.fieldsValue.list',
	),
	'integrations.list': ahaSchemaEntry('integrations.list'),
	'iterations.create': ahaSchemaEntry('iterations.create'),
	'iterations.delete': ahaSchemaEntry('iterations.delete'),
	'iterations.get': ahaSchemaEntry('iterations.get'),
	'iterations.list': ahaSchemaEntry('iterations.list'),
	'iterations.update': ahaSchemaEntry('iterations.update'),
	'iterations.updateWithPut': ahaSchemaEntry('iterations.updateWithPut'),
	'keyResults.create': ahaSchemaEntry('keyResults.create'),
	'keyResults.delete': ahaSchemaEntry('keyResults.delete'),
	'keyResults.get': ahaSchemaEntry('keyResults.get'),
	'keyResults.list': ahaSchemaEntry('keyResults.list'),
	'keyResults.update': ahaSchemaEntry('keyResults.update'),
	'keyResults.updateWithPut': ahaSchemaEntry('keyResults.updateWithPut'),
	'keyResults.workflowStatusTimes.create': ahaSchemaEntry(
		'keyResults.workflowStatusTimes.create',
	),
	'keyResults.workflowStatusTimes.list': ahaSchemaEntry(
		'keyResults.workflowStatusTimes.list',
	),
	'knowledgeBases.get': ahaSchemaEntry('knowledgeBases.get'),
	'knowledgeBases.pages.get': ahaSchemaEntry('knowledgeBases.pages.get'),
	'knowledgeBases.pages.list': ahaSchemaEntry('knowledgeBases.pages.list'),
	'masterFeatures.workflowStatusTimes.create': ahaSchemaEntry(
		'masterFeatures.workflowStatusTimes.create',
	),
	'masterFeatures.workflowStatusTimes.list': ahaSchemaEntry(
		'masterFeatures.workflowStatusTimes.list',
	),
	'me.assigned.get': ahaSchemaEntry('me.assigned.get'),
	'me.tasks.list': ahaSchemaEntry('me.tasks.list'),
	'notes.attachments.create': ahaSchemaEntry('notes.attachments.create'),
	'pages.comments.create': ahaSchemaEntry('pages.comments.create'),
	'pages.comments.list': ahaSchemaEntry('pages.comments.list'),
	'pages.delete': ahaSchemaEntry('pages.delete'),
	'pages.get': ahaSchemaEntry('pages.get'),
	'pages.publish.create': ahaSchemaEntry('pages.publish.create'),
	'pages.unpublish.create': ahaSchemaEntry('pages.unpublish.create'),
	'pages.updateWithPut': ahaSchemaEntry('pages.updateWithPut'),
	'pages.workflowStatusTimes.create': ahaSchemaEntry(
		'pages.workflowStatusTimes.create',
	),
	'pages.workflowStatusTimes.list': ahaSchemaEntry(
		'pages.workflowStatusTimes.list',
	),
	'paidSeatGroups.list': ahaSchemaEntry('paidSeatGroups.list'),
	'paidSeatGroups.modifyUser.create': ahaSchemaEntry(
		'paidSeatGroups.modifyUser.create',
	),
	'paidSeatGroups.updateWithPut': ahaSchemaEntry(
		'paidSeatGroups.updateWithPut',
	),
	'personas.create': ahaSchemaEntry('personas.create'),
	'personas.delete': ahaSchemaEntry('personas.delete'),
	'personas.get': ahaSchemaEntry('personas.get'),
	'personas.list': ahaSchemaEntry('personas.list'),
	'personas.update': ahaSchemaEntry('personas.update'),
	'personas.updateWithPut': ahaSchemaEntry('personas.updateWithPut'),
	'portalComments.create': ahaSchemaEntry('portalComments.create'),
	'portalComments.delete': ahaSchemaEntry('portalComments.delete'),
	'portalComments.get': ahaSchemaEntry('portalComments.get'),
	'portalComments.list': ahaSchemaEntry('portalComments.list'),
	'portalComments.update': ahaSchemaEntry('portalComments.update'),
	'portalComments.updateWithPut': ahaSchemaEntry(
		'portalComments.updateWithPut',
	),
	'portalUsers.get': ahaSchemaEntry('portalUsers.get'),
	'portalUsers.list': ahaSchemaEntry('portalUsers.list'),
	'products.capacityInvestments.list': ahaSchemaEntry(
		'products.capacityInvestments.list',
	),
	'products.comments.list': ahaSchemaEntry('products.comments.list'),
	'products.competitors.create': ahaSchemaEntry('products.competitors.create'),
	'products.competitors.delete': ahaSchemaEntry('products.competitors.delete'),
	'products.competitors.list': ahaSchemaEntry('products.competitors.list'),
	'products.competitors.updateWithPut': ahaSchemaEntry(
		'products.competitors.updateWithPut',
	),
	'products.create': ahaSchemaEntry('products.create'),
	'products.creativeBriefs.create': ahaSchemaEntry(
		'products.creativeBriefs.create',
	),
	'products.creativeBriefs.delete': ahaSchemaEntry(
		'products.creativeBriefs.delete',
	),
	'products.creativeBriefs.list': ahaSchemaEntry(
		'products.creativeBriefs.list',
	),
	'products.creativeBriefs.updateWithPut': ahaSchemaEntry(
		'products.creativeBriefs.updateWithPut',
	),
	'products.customObjectsRecords.create': ahaSchemaEntry(
		'products.customObjectsRecords.create',
	),
	'products.customObjectsRecords.list': ahaSchemaEntry(
		'products.customObjectsRecords.list',
	),
	'products.epics.create': ahaSchemaEntry('products.epics.create'),
	'products.epics.list': ahaSchemaEntry('products.epics.list'),
	'products.features.list': ahaSchemaEntry('products.features.list'),
	'products.get': ahaSchemaEntry('products.get'),
	'products.goals.create': ahaSchemaEntry('products.goals.create'),
	'products.goals.delete': ahaSchemaEntry('products.goals.delete'),
	'products.goals.list': ahaSchemaEntry('products.goals.list'),
	'products.goals.updateWithPut': ahaSchemaEntry(
		'products.goals.updateWithPut',
	),
	'products.ideaCategories.create': ahaSchemaEntry(
		'products.ideaCategories.create',
	),
	'products.ideaCategories.list': ahaSchemaEntry(
		'products.ideaCategories.list',
	),
	'products.ideaPortals.create': ahaSchemaEntry('products.ideaPortals.create'),
	'products.ideaPortals.list': ahaSchemaEntry('products.ideaPortals.list'),
	'products.ideaPortals.updateWithPut': ahaSchemaEntry(
		'products.ideaPortals.updateWithPut',
	),
	'products.ideas.create': ahaSchemaEntry('products.ideas.create'),
	'products.ideas.list': ahaSchemaEntry('products.ideas.list'),
	'products.initiatives.create': ahaSchemaEntry('products.initiatives.create'),
	'products.initiatives.delete': ahaSchemaEntry('products.initiatives.delete'),
	'products.initiatives.list': ahaSchemaEntry('products.initiatives.list'),
	'products.initiatives.updateWithPut': ahaSchemaEntry(
		'products.initiatives.updateWithPut',
	),
	'products.integrations.create': ahaSchemaEntry(
		'products.integrations.create',
	),
	'products.integrations.get': ahaSchemaEntry('products.integrations.get'),
	'products.integrations.list': ahaSchemaEntry('products.integrations.list'),
	'products.integrations.updateWithPut': ahaSchemaEntry(
		'products.integrations.updateWithPut',
	),
	'products.list': ahaSchemaEntry('products.list'),
	'products.pages.create': ahaSchemaEntry('products.pages.create'),
	'products.pages.list': ahaSchemaEntry('products.pages.list'),
	'products.personas.create': ahaSchemaEntry('products.personas.create'),
	'products.personas.delete': ahaSchemaEntry('products.personas.delete'),
	'products.personas.list': ahaSchemaEntry('products.personas.list'),
	'products.personas.updateWithPut': ahaSchemaEntry(
		'products.personas.updateWithPut',
	),
	'products.releases.create': ahaSchemaEntry('products.releases.create'),
	'products.releases.delete': ahaSchemaEntry('products.releases.delete'),
	'products.releases.list': ahaSchemaEntry('products.releases.list'),
	'products.releases.updateWithPut': ahaSchemaEntry(
		'products.releases.updateWithPut',
	),
	'products.rollUpReleases.create': ahaSchemaEntry(
		'products.rollUpReleases.create',
	),
	'products.rollUpReleases.list': ahaSchemaEntry(
		'products.rollUpReleases.list',
	),
	'products.tasks.list': ahaSchemaEntry('products.tasks.list'),
	'products.teams.create': ahaSchemaEntry('products.teams.create'),
	'products.teams.list': ahaSchemaEntry('products.teams.list'),
	'products.updateWithPut': ahaSchemaEntry('products.updateWithPut'),
	'products.users.create': ahaSchemaEntry('products.users.create'),
	'products.users.list': ahaSchemaEntry('products.users.list'),
	'products.workflows.list': ahaSchemaEntry('products.workflows.list'),
	'programIncrements.get': ahaSchemaEntry('programIncrements.get'),
	'programIncrements.list': ahaSchemaEntry('programIncrements.list'),
	'projects.create': ahaSchemaEntry('projects.create'),
	'projects.get': ahaSchemaEntry('projects.get'),
	'projects.list': ahaSchemaEntry('projects.list'),
	'projects.update': ahaSchemaEntry('projects.update'),
	'projects.updateWithPut': ahaSchemaEntry('projects.updateWithPut'),
	'recordLinks.delete': ahaSchemaEntry('recordLinks.delete'),
	'recordLinks.get': ahaSchemaEntry('recordLinks.get'),
	'recordType.recordLinks.create': ahaSchemaEntry(
		'recordType.recordLinks.create',
	),
	'releasePhases.comments.create': ahaSchemaEntry(
		'releasePhases.comments.create',
	),
	'releasePhases.comments.list': ahaSchemaEntry('releasePhases.comments.list'),
	'releasePhases.create': ahaSchemaEntry('releasePhases.create'),
	'releasePhases.delete': ahaSchemaEntry('releasePhases.delete'),
	'releasePhases.get': ahaSchemaEntry('releasePhases.get'),
	'releasePhases.list': ahaSchemaEntry('releasePhases.list'),
	'releasePhases.update': ahaSchemaEntry('releasePhases.update'),
	'releasePhases.updateWithPut': ahaSchemaEntry('releasePhases.updateWithPut'),
	'releases.comments.create': ahaSchemaEntry('releases.comments.create'),
	'releases.comments.list': ahaSchemaEntry('releases.comments.list'),
	'releases.create': ahaSchemaEntry('releases.create'),
	'releases.delete': ahaSchemaEntry('releases.delete'),
	'releases.duplicate.create': ahaSchemaEntry('releases.duplicate.create'),
	'releases.epics.create': ahaSchemaEntry('releases.epics.create'),
	'releases.epics.list': ahaSchemaEntry('releases.epics.list'),
	'releases.features.create': ahaSchemaEntry('releases.features.create'),
	'releases.features.list': ahaSchemaEntry('releases.features.list'),
	'releases.fieldsValue.list': ahaSchemaEntry('releases.fieldsValue.list'),
	'releases.get': ahaSchemaEntry('releases.get'),
	'releases.list': ahaSchemaEntry('releases.list'),
	'releases.releasePhases.list': ahaSchemaEntry('releases.releasePhases.list'),
	'releases.releases.list': ahaSchemaEntry('releases.releases.list'),
	'releases.tasks.list': ahaSchemaEntry('releases.tasks.list'),
	'releases.update': ahaSchemaEntry('releases.update'),
	'releases.updateWithPut': ahaSchemaEntry('releases.updateWithPut'),
	'releases.workflowStatusTimes.create': ahaSchemaEntry(
		'releases.workflowStatusTimes.create',
	),
	'releases.workflowStatusTimes.list': ahaSchemaEntry(
		'releases.workflowStatusTimes.list',
	),
	'requirements.comments.create': ahaSchemaEntry(
		'requirements.comments.create',
	),
	'requirements.comments.list': ahaSchemaEntry('requirements.comments.list'),
	'requirements.convertToFeature': ahaSchemaEntry(
		'requirements.convertToFeature',
	),
	'requirements.create': ahaSchemaEntry('requirements.create'),
	'requirements.delete': ahaSchemaEntry('requirements.delete'),
	'requirements.fieldsValue.list': ahaSchemaEntry(
		'requirements.fieldsValue.list',
	),
	'requirements.get': ahaSchemaEntry('requirements.get'),
	'requirements.list': ahaSchemaEntry('requirements.list'),
	'requirements.tasks.list': ahaSchemaEntry('requirements.tasks.list'),
	'requirements.timeTrackingEvents.create': ahaSchemaEntry(
		'requirements.timeTrackingEvents.create',
	),
	'requirements.update': ahaSchemaEntry('requirements.update'),
	'requirements.updateWithPut': ahaSchemaEntry('requirements.updateWithPut'),
	'requirements.workflowStatusTimes.create': ahaSchemaEntry(
		'requirements.workflowStatusTimes.create',
	),
	'requirements.workflowStatusTimes.list': ahaSchemaEntry(
		'requirements.workflowStatusTimes.list',
	),
	'rollUpReleases.get': ahaSchemaEntry('rollUpReleases.get'),
	'rollUpReleases.updateWithPut': ahaSchemaEntry(
		'rollUpReleases.updateWithPut',
	),
	'schedulableChanges.create': ahaSchemaEntry('schedulableChanges.create'),
	'schedulableChanges.delete': ahaSchemaEntry('schedulableChanges.delete'),
	'schedulableChanges.list': ahaSchemaEntry('schedulableChanges.list'),
	'schedulableChanges.updateTeamMemberships.updateWithPut': ahaSchemaEntry(
		'schedulableChanges.updateTeamMemberships.updateWithPut',
	),
	'schedulableChanges.updateWithPut': ahaSchemaEntry(
		'schedulableChanges.updateWithPut',
	),
	'schedules.list': ahaSchemaEntry('schedules.list'),
	'screenDefinitions.get': ahaSchemaEntry('screenDefinitions.get'),
	'screenDefinitions.list': ahaSchemaEntry('screenDefinitions.list'),
	'strategyModels.get': ahaSchemaEntry('strategyModels.get'),
	'strategyModels.list': ahaSchemaEntry('strategyModels.list'),
	'strategyPositions.get': ahaSchemaEntry('strategyPositions.get'),
	'strategyPositions.list': ahaSchemaEntry('strategyPositions.list'),
	'strategyVisionComponents.get': ahaSchemaEntry(
		'strategyVisionComponents.get',
	),
	'strategyVisionComponents.list': ahaSchemaEntry(
		'strategyVisionComponents.list',
	),
	'strategyVisions.get': ahaSchemaEntry('strategyVisions.get'),
	'strategyVisions.list': ahaSchemaEntry('strategyVisions.list'),
	'tags.create': ahaSchemaEntry('tags.create'),
	'tags.delete': ahaSchemaEntry('tags.delete'),
	'tags.get': ahaSchemaEntry('tags.get'),
	'tags.list': ahaSchemaEntry('tags.list'),
	'tags.update': ahaSchemaEntry('tags.update'),
	'tags.updateWithPut': ahaSchemaEntry('tags.updateWithPut'),
	'tasks.attachments.create': ahaSchemaEntry('tasks.attachments.create'),
	'tasks.comments.create': ahaSchemaEntry('tasks.comments.create'),
	'tasks.comments.list': ahaSchemaEntry('tasks.comments.list'),
	'tasks.create': ahaSchemaEntry('tasks.create'),
	'tasks.delete': ahaSchemaEntry('tasks.delete'),
	'tasks.get': ahaSchemaEntry('tasks.get'),
	'tasks.list': ahaSchemaEntry('tasks.list'),
	'tasks.update': ahaSchemaEntry('tasks.update'),
	'tasks.updateWithPut': ahaSchemaEntry('tasks.updateWithPut'),
	'teamMembers.create': ahaSchemaEntry('teamMembers.create'),
	'teamMembers.delete': ahaSchemaEntry('teamMembers.delete'),
	'teamMembers.list': ahaSchemaEntry('teamMembers.list'),
	'teams.create': ahaSchemaEntry('teams.create'),
	'teams.delete': ahaSchemaEntry('teams.delete'),
	'teams.get': ahaSchemaEntry('teams.get'),
	'teams.list': ahaSchemaEntry('teams.list'),
	'teams.teamMemberships.create': ahaSchemaEntry(
		'teams.teamMemberships.create',
	),
	'teams.teamMemberships.delete': ahaSchemaEntry(
		'teams.teamMemberships.delete',
	),
	'teams.teamMemberships.list': ahaSchemaEntry('teams.teamMemberships.list'),
	'teams.updateWithPut': ahaSchemaEntry('teams.updateWithPut'),
	'timeTrackingEvents.delete': ahaSchemaEntry('timeTrackingEvents.delete'),
	'usage.assistantUsers.list': ahaSchemaEntry('usage.assistantUsers.list'),
	'users.get': ahaSchemaEntry('users.get'),
	'users.list': ahaSchemaEntry('users.list'),
	'users.productRoles.create': ahaSchemaEntry('users.productRoles.create'),
	'users.productRoles.delete': ahaSchemaEntry('users.productRoles.delete'),
	'users.productRoles.list': ahaSchemaEntry('users.productRoles.list'),
	'users.tasks.list': ahaSchemaEntry('users.tasks.list'),
	'users.updateWithPut': ahaSchemaEntry('users.updateWithPut'),
	'users.userRoles.create': ahaSchemaEntry('users.userRoles.create'),
	'users.userRoles.delete': ahaSchemaEntry('users.userRoles.delete'),
	'users.userRoles.list': ahaSchemaEntry('users.userRoles.list'),
	'workflowStatusTimes.delete': ahaSchemaEntry('workflowStatusTimes.delete'),
	'workflowStatusTimes.get': ahaSchemaEntry('workflowStatusTimes.get'),
	'workflowStatusTimes.list': ahaSchemaEntry('workflowStatusTimes.list'),
	'workflowStatusTimes.updateWithPut': ahaSchemaEntry(
		'workflowStatusTimes.updateWithPut',
	),
	'workflows.get': ahaSchemaEntry('workflows.get'),
} satisfies RequiredPluginEndpointSchemas<typeof ahaEndpointsNested>;

export const ahaEndpointMeta = {
	'account.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current user profile.',
	},
	'accountBackups.create': {
		riskLevel: 'write',
		description: 'Create an account backup.',
	},
	'accountBackups.download': {
		riskLevel: 'read',
		description: 'Download an account backup.',
	},
	'accountBackups.get': {
		riskLevel: 'read',
		description: 'Get a specific account backup.',
	},
	'accountBackups.list': {
		riskLevel: 'read',
		description: 'List account backups.',
	},
	'annotations.get': {
		riskLevel: 'read',
		description: 'Get annotation (GET /api/v3/annotations/{id}).',
	},
	'annotations.list': {
		riskLevel: 'read',
		description: 'List annotations (GET /api/v3/annotations).',
	},
	'applications.get': {
		riskLevel: 'read',
		description: 'Get application (GET /api/v3/applications/{id}).',
	},
	'applications.list': {
		riskLevel: 'read',
		description: 'List applications (GET /api/v3/applications).',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an attachment.',
	},
	'audits.get': {
		riskLevel: 'read',
		description: 'Retrieve record history with a user field change.',
	},
	'automationActions.create': {
		riskLevel: 'write',
		description: 'Create automation action.',
	},
	'automationActions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete automation action.',
	},
	'automationActions.get': {
		riskLevel: 'read',
		description: 'Get automation action.',
	},
	'automationActions.list': {
		riskLevel: 'read',
		description: 'List automation actions.',
	},
	'automationActions.update': {
		riskLevel: 'write',
		description: 'Update automation action.',
	},
	'automationActions.updateWithPut': {
		riskLevel: 'write',
		description: 'Update automation action.',
	},
	'automations.automationLogs.list': {
		riskLevel: 'read',
		description: 'List automation logs.',
	},
	'automations.create': {
		riskLevel: 'write',
		description: 'Create automation (POST /api/v3/automations).',
	},
	'automations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete automation (DELETE /api/v3/automations/{id}).',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Get automation (GET /api/v3/automations/{id}).',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List automations (GET /api/v3/automations).',
	},
	'automations.update': {
		riskLevel: 'write',
		description: 'Update automation (PATCH /api/v3/automations/{id}).',
	},
	'automations.updateWithPut': {
		riskLevel: 'write',
		description: 'Update automation (PUT /api/v3/automations/{id}).',
	},
	'bookmarks.customPivots.list': {
		riskLevel: 'read',
		description: 'Get the list view of a saved report.',
	},
	'businessModelComponents.get': {
		riskLevel: 'read',
		description: 'Get business model component.',
	},
	'businessModelComponents.list': {
		riskLevel: 'read',
		description: 'List business model components.',
	},
	'capacityInvestments.estimateValues.create': {
		riskLevel: 'write',
		description: 'Create estimate values for a capacity investment.',
	},
	'capacityInvestments.estimateValues.list': {
		riskLevel: 'read',
		description: 'List estimate values for a capacity investment.',
	},
	'capacityInvestments.get': {
		riskLevel: 'read',
		description: 'Get a capacity investment.',
	},
	'capacityInvestments.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a capacity investment.',
	},
	'capacityScenarios.get': {
		riskLevel: 'read',
		description: 'Get a capacity scenario.',
	},
	'capacityScenarios.list': {
		riskLevel: 'read',
		description: 'List capacity scenarios.',
	},
	'comments.attachments.create': {
		riskLevel: 'destructive',
		description: 'Create an attachment on a comment.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description: 'Create comment (POST /api/v3/comments).',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete comment (DELETE /api/v3/comments/{id}).',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get comment (GET /api/v3/comments/{id}).',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'List comments (GET /api/v3/comments).',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update comment (PATCH /api/v3/comments/{id}).',
	},
	'comments.updateWithPut': {
		riskLevel: 'write',
		description: 'Update comment (PUT /api/v3/comments/{id}).',
	},
	'competitors.create': {
		riskLevel: 'write',
		description: 'Create competitor (POST /api/v3/competitors).',
	},
	'competitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete competitor (DELETE /api/v3/competitors/{id}).',
	},
	'competitors.get': {
		riskLevel: 'read',
		description: 'Get competitor (GET /api/v3/competitors/{id}).',
	},
	'competitors.list': {
		riskLevel: 'read',
		description: 'List competitors (GET /api/v3/competitors).',
	},
	'competitors.update': {
		riskLevel: 'write',
		description: 'Update competitor (PATCH /api/v3/competitors/{id}).',
	},
	'competitors.updateWithPut': {
		riskLevel: 'write',
		description: 'Update competitor (PUT /api/v3/competitors/{id}).',
	},
	'creativeBriefs.get': {
		riskLevel: 'read',
		description: 'Get a specific creative_brief.',
	},
	'customFieldDefinitions.create': {
		riskLevel: 'write',
		description: 'Create custom field definition.',
	},
	'customFieldDefinitions.customFieldOptions.create': {
		riskLevel: 'write',
		description: 'Create a custom field option.',
	},
	'customFieldDefinitions.customFieldOptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom field option.',
	},
	'customFieldDefinitions.customFieldOptions.list': {
		riskLevel: 'read',
		description: 'List all custom field options.',
	},
	'customFieldDefinitions.customFieldOptions.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a custom field option.',
	},
	'customFieldDefinitions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom field definition.',
	},
	'customFieldDefinitions.get': {
		riskLevel: 'read',
		description: 'Get custom field definition.',
	},
	'customFieldDefinitions.list': {
		riskLevel: 'read',
		description: 'List custom field definitions.',
	},
	'customFieldDefinitions.options.list': {
		riskLevel: 'read',
		description: 'List options for a custom field.',
	},
	'customFieldDefinitions.update': {
		riskLevel: 'write',
		description: 'Update custom field definition.',
	},
	'customFieldDefinitions.updateWithPut': {
		riskLevel: 'write',
		description: 'Update custom field definition.',
	},
	'customFieldOptions.create': {
		riskLevel: 'write',
		description: 'Create custom field option.',
	},
	'customFieldOptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom field option.',
	},
	'customFieldOptions.get': {
		riskLevel: 'read',
		description: 'Get custom field option.',
	},
	'customFieldOptions.list': {
		riskLevel: 'read',
		description: 'List custom field options.',
	},
	'customFieldOptions.update': {
		riskLevel: 'write',
		description: 'Update custom field option.',
	},
	'customFieldOptions.updateWithPut': {
		riskLevel: 'write',
		description: 'Update custom field option.',
	},
	'customFieldValues.attachments.create': {
		riskLevel: 'write',
		description: 'Create an attachment on a custom attachment field.',
	},
	'customFields.attachments.create': {
		riskLevel: 'write',
		description: 'Create an attachment on a custom note field.',
	},
	'customObjectRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom table record.',
	},
	'customObjectRecords.get': {
		riskLevel: 'read',
		description: 'Get a specific custom table record.',
	},
	'customObjectRecords.updateWithPut': {
		riskLevel: 'write',
		description: 'Link custom table records to another custom table record.',
	},
	'customTables.create': {
		riskLevel: 'write',
		description: 'Create custom table.',
	},
	'customTables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom table.',
	},
	'customTables.get': {
		riskLevel: 'read',
		description: 'Get custom table (GET /api/v3/custom_tables/{id}).',
	},
	'customTables.list': {
		riskLevel: 'read',
		description: 'List custom tables (GET /api/v3/custom_tables).',
	},
	'customTables.records.create': {
		riskLevel: 'write',
		description: 'Create custom table record.',
	},
	'customTables.records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom table record.',
	},
	'customTables.records.get': {
		riskLevel: 'read',
		description: 'Get custom table record.',
	},
	'customTables.records.list': {
		riskLevel: 'read',
		description: 'List custom table records.',
	},
	'customTables.records.update': {
		riskLevel: 'write',
		description: 'Update custom table record.',
	},
	'customTables.records.updateWithPut': {
		riskLevel: 'write',
		description: 'Update custom table record.',
	},
	'customTables.update': {
		riskLevel: 'write',
		description: 'Update custom table.',
	},
	'customTables.updateWithPut': {
		riskLevel: 'write',
		description: 'Update custom table.',
	},
	'deletions.list': {
		riskLevel: 'read',
		description: 'List contents of recycle bin.',
	},
	'deletions.restore': {
		riskLevel: 'write',
		description: 'restore a specific record.',
	},
	'discoveryGroups.create': {
		riskLevel: 'write',
		description: 'Create a group (POST /api/v1/discovery_groups).',
	},
	'discoveryGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete group (DELETE /api/v1/discovery_groups/{id}).',
	},
	'discoveryGroups.get': {
		riskLevel: 'read',
		description: 'Get a specific group.',
	},
	'discoveryGroups.list': {
		riskLevel: 'read',
		description: 'List discovery groups.',
	},
	'discoveryGroups.updateWithPut': {
		riskLevel: 'write',
		description: 'Update group (PUT /api/v1/discovery_groups/{id}).',
	},
	'discoveryInterviews.create': {
		riskLevel: 'write',
		description: 'Create discovery interview.',
	},
	'discoveryInterviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete discovery interview.',
	},
	'discoveryInterviews.get': {
		riskLevel: 'read',
		description: 'Get discovery interview.',
	},
	'discoveryInterviews.list': {
		riskLevel: 'read',
		description: 'List discovery interviews.',
	},
	'discoveryInterviews.update': {
		riskLevel: 'write',
		description: 'Update discovery interview.',
	},
	'discoveryInterviews.updateWithPut': {
		riskLevel: 'write',
		description: 'Update discovery interview.',
	},
	'discoveryStudies.create': {
		riskLevel: 'write',
		description: 'Create discovery study.',
	},
	'discoveryStudies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete discovery study.',
	},
	'discoveryStudies.get': {
		riskLevel: 'read',
		description: 'Get discovery study.',
	},
	'discoveryStudies.list': {
		riskLevel: 'read',
		description: 'List discovery studies.',
	},
	'discoveryStudies.update': {
		riskLevel: 'write',
		description: 'Update discovery study.',
	},
	'discoveryStudies.updateWithPut': {
		riskLevel: 'write',
		description: 'Update discovery study.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get document (GET /api/v3/documents/{id}).',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'List documents (GET /api/v3/documents).',
	},
	'epics.capacityInvestments.create': {
		riskLevel: 'destructive',
		description: 'Create a capacity investment on an epic.',
	},
	'epics.capacityInvestments.list': {
		riskLevel: 'read',
		description: 'List capacity investments for an epic.',
	},
	'epics.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on an epic.',
	},
	'epics.comments.list': {
		riskLevel: 'read',
		description: 'List comments on an epic.',
	},
	'epics.create': {
		riskLevel: 'destructive',
		description: 'Create epic (POST /api/v3/epics).',
	},
	'epics.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete epic (DELETE /api/v3/epics/{id}).',
	},
	'epics.features.list': {
		riskLevel: 'read',
		description: 'List features in an epic.',
	},
	'epics.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List epics with an associated integration field value.',
	},
	'epics.get': {
		riskLevel: 'read',
		description: 'Get epic (GET /api/v3/epics/{id}).',
	},
	'epics.integrationsFields.create': {
		riskLevel: 'destructive',
		description: 'Create an integration field for a epic by integration ID.',
	},
	'epics.list': {
		riskLevel: 'read',
		description: 'List epics (GET /api/v3/epics).',
	},
	'epics.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with an epic.',
	},
	'epics.update': {
		riskLevel: 'write',
		description: 'Update epic (PATCH /api/v3/epics/{id}).',
	},
	'epics.updateWithPut': {
		riskLevel: 'write',
		description: 'Update epic (PUT /api/v3/epics/{id}).',
	},
	'epics.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for an epic.',
	},
	'epics.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for an epic.',
	},
	'estimateValues.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an estimate value.',
	},
	'estimateValues.updateWithPut': {
		riskLevel: 'write',
		description: 'Update an estimate value.',
	},
	'features.capacityInvestments.create': {
		riskLevel: 'destructive',
		description: 'Create a capacity investment on a feature.',
	},
	'features.capacityInvestments.list': {
		riskLevel: 'read',
		description: 'List capacity investments for a feature.',
	},
	'features.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a feature.',
	},
	'features.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a feature.',
	},
	'features.convertToEpic': {
		riskLevel: 'destructive',
		description: 'Convert a feature to an epic.',
	},
	'features.create': {
		riskLevel: 'destructive',
		description: 'Create feature (POST /api/v3/features).',
	},
	'features.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete feature (DELETE /api/v3/features/{id}).',
	},
	'features.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List features with an associated integration field value.',
	},
	'features.get': {
		riskLevel: 'read',
		description: 'Get feature (GET /api/v3/features/{id}).',
	},
	'features.integrationsFields.create': {
		riskLevel: 'destructive',
		description: 'Create an integration field for a feature by integration ID.',
	},
	'features.integrationsFields.get': {
		riskLevel: 'read',
		description: 'Get a specific integration field value.',
	},
	'features.list': {
		riskLevel: 'read',
		description: 'List features (GET /api/v3/features).',
	},
	'features.recordLinks.list': {
		riskLevel: 'read',
		description: 'List record links for a feature.',
	},
	'features.requirements.create': {
		riskLevel: 'destructive',
		description: 'Create a requirement.',
	},
	'features.requirements.get': {
		riskLevel: 'read',
		description: 'Get requirements updated after a certain time.',
	},
	'features.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with a feature.',
	},
	'features.timeTrackingEvents.create': {
		riskLevel: 'destructive',
		description:
			'Create a time tracking event for a feature with remaining estimate.',
	},
	'features.update': {
		riskLevel: 'write',
		description: 'Update feature (PATCH /api/v3/features/{id}).',
	},
	'features.updateWithPut': {
		riskLevel: 'write',
		description: 'Update feature (PUT /api/v3/features/{id}).',
	},
	'features.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for a feature.',
	},
	'features.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a feature.',
	},
	'goals.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a goal.',
	},
	'goals.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a goal.',
	},
	'goals.create': {
		riskLevel: 'destructive',
		description: 'Create goal (POST /api/v3/goals).',
	},
	'goals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete goal (DELETE /api/v3/goals/{id}).',
	},
	'goals.epics.list': {
		riskLevel: 'read',
		description: 'List epics associated with a goal.',
	},
	'goals.features.list': {
		riskLevel: 'read',
		description: 'List features associated with a goal.',
	},
	'goals.get': {
		riskLevel: 'read',
		description: 'Get goal (GET /api/v3/goals/{id}).',
	},
	'goals.initiatives.list': {
		riskLevel: 'read',
		description: 'List initiatives associated with a goal.',
	},
	'goals.keyResults.create': {
		riskLevel: 'destructive',
		description: 'Create a key result.',
	},
	'goals.keyResults.list': {
		riskLevel: 'read',
		description: 'List key results for a goal.',
	},
	'goals.list': {
		riskLevel: 'read',
		description: 'List goals (GET /api/v3/goals).',
	},
	'goals.releases.list': {
		riskLevel: 'read',
		description: 'List releases associated with a goal.',
	},
	'goals.update': {
		riskLevel: 'write',
		description: 'Update goal (PATCH /api/v3/goals/{id}).',
	},
	'goals.updateWithPut': {
		riskLevel: 'write',
		description: 'Update goal (PUT /api/v3/goals/{id}).',
	},
	'historicalAudits.create': {
		riskLevel: 'write',
		description: 'Create an audit search.',
	},
	'historicalAudits.get': {
		riskLevel: 'read',
		description: 'Read the contents of the historical index.',
	},
	'ideaCategories.create': {
		riskLevel: 'write',
		description: 'Create idea category.',
	},
	'ideaCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete idea category.',
	},
	'ideaCategories.get': {
		riskLevel: 'read',
		description: 'Get idea category (GET /api/v3/idea_categories/{id}).',
	},
	'ideaCategories.list': {
		riskLevel: 'read',
		description: 'List idea categories.',
	},
	'ideaCategories.update': {
		riskLevel: 'write',
		description: 'Update idea category.',
	},
	'ideaCategories.updateWithPut': {
		riskLevel: 'write',
		description: 'Update idea category.',
	},
	'ideaComments.attachments.create': {
		riskLevel: 'write',
		description: 'Create an attachment on an idea comment.',
	},
	'ideaComments.updateWithPut': {
		riskLevel: 'write',
		description: 'Mark an idea comment as spam.',
	},
	'ideaEndorsements.create': {
		riskLevel: 'write',
		description: 'Create proxy vote (POST /api/v3/idea_endorsements).',
	},
	'ideaEndorsements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete proxy vote (DELETE /api/v3/idea_endorsements/{id}).',
	},
	'ideaEndorsements.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List idea votes with an associated integration field value.',
	},
	'ideaEndorsements.get': {
		riskLevel: 'read',
		description: 'Get proxy vote (GET /api/v3/idea_endorsements/{id}).',
	},
	'ideaEndorsements.integrationsFields.create': {
		riskLevel: 'write',
		description: 'Create an integration field for an idea vote.',
	},
	'ideaEndorsements.list': {
		riskLevel: 'read',
		description: 'List proxy votes (GET /api/v3/idea_endorsements).',
	},
	'ideaEndorsements.update': {
		riskLevel: 'write',
		description: 'Update proxy vote (PATCH /api/v3/idea_endorsements/{id}).',
	},
	'ideaEndorsements.updateWithPut': {
		riskLevel: 'write',
		description: 'Update proxy vote (PUT /api/v3/idea_endorsements/{id}).',
	},
	'ideaOrganizations.create': {
		riskLevel: 'write',
		description: 'Create idea organization.',
	},
	'ideaOrganizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete idea organization.',
	},
	'ideaOrganizations.endorsements.list': {
		riskLevel: 'read',
		description: 'List votes for an organization.',
	},
	'ideaOrganizations.get': {
		riskLevel: 'read',
		description: 'Get idea organization.',
	},
	'ideaOrganizations.list': {
		riskLevel: 'read',
		description: 'List idea organizations.',
	},
	'ideaOrganizations.update': {
		riskLevel: 'write',
		description: 'Update idea organization.',
	},
	'ideaOrganizations.updateWithPut': {
		riskLevel: 'write',
		description: 'Update idea organization.',
	},
	'ideaPortals.create': {
		riskLevel: 'write',
		description: 'Create idea portal (POST /api/v3/idea_portals).',
	},
	'ideaPortals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete idea portal (DELETE /api/v3/idea_portals/{id}).',
	},
	'ideaPortals.get': {
		riskLevel: 'read',
		description: 'Get idea portal (GET /api/v3/idea_portals/{id}).',
	},
	'ideaPortals.list': {
		riskLevel: 'read',
		description: 'List idea portals (GET /api/v3/idea_portals).',
	},
	'ideaPortals.portalUsers.create': {
		riskLevel: 'write',
		description: 'Create a portal user.',
	},
	'ideaPortals.portalUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a portal user.',
	},
	'ideaPortals.portalUsers.get': {
		riskLevel: 'read',
		description: 'Get a specific portal user.',
	},
	'ideaPortals.portalUsers.list': {
		riskLevel: 'read',
		description: 'List portal users for a specific idea user.',
	},
	'ideaPortals.portalUsers.updateWithPut': {
		riskLevel: 'write',
		description: 'Unsubscribe portal user from all communications.',
	},
	'ideaPortals.portalUsersPortalUserSubscriptions.create': {
		riskLevel: 'write',
		description: "Set a portal user's preferences to specific categories.",
	},
	'ideaPortals.portalUsersPortalUserSubscriptions.list': {
		riskLevel: 'read',
		description:
			"List a portal user's preferences for the portal summary email.",
	},
	'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create': {
		riskLevel: 'write',
		description:
			'Subscribe a portal user to updates from all projects and categories.',
	},
	'ideaPortals.update': {
		riskLevel: 'write',
		description: 'Update idea portal (PATCH /api/v3/idea_portals/{id}).',
	},
	'ideaPortals.updateWithPut': {
		riskLevel: 'write',
		description: 'Update idea portal (PUT /api/v3/idea_portals/{id}).',
	},
	'ideaThemes.create': {
		riskLevel: 'write',
		description: 'Create an idea theme.',
	},
	'ideaThemes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea theme.',
	},
	'ideaThemes.get': {
		riskLevel: 'read',
		description: 'Get a specific idea theme.',
	},
	'ideaThemes.list': {
		riskLevel: 'read',
		description: 'List idea themes (GET /api/v1/idea_themes).',
	},
	'ideaThemes.updateWithPut': {
		riskLevel: 'write',
		description: 'Update an idea theme.',
	},
	'ideaUsers.create': {
		riskLevel: 'write',
		description: 'Create a idea user (POST /api/v1/idea_users).',
	},
	'ideaUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea user.',
	},
	'ideaUsers.get': {
		riskLevel: 'read',
		description: 'Get idea user (GET /api/v3/idea_users/{id}).',
	},
	'ideaUsers.integrationsFields.create': {
		riskLevel: 'write',
		description: 'Create an integration field for an idea user.',
	},
	'ideaUsers.list': {
		riskLevel: 'read',
		description: 'List idea users (GET /api/v3/idea_users).',
	},
	'ideaUsers.updateWithPut': {
		riskLevel: 'write',
		description: "Remove an idea user's discovery_groups.",
	},
	'ideas.comments.create': {
		riskLevel: 'destructive',
		description: 'Create an internal comment for an idea.',
	},
	'ideas.comments.list': {
		riskLevel: 'read',
		description: 'List comments on an idea.',
	},
	'ideas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea (DELETE /api/v1/ideas/{id}).',
	},
	'ideas.endorsements.create': {
		riskLevel: 'destructive',
		description: 'Create a proxy vote.',
	},
	'ideas.endorsements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea vote.',
	},
	'ideas.endorsements.getByIdLegacy': {
		riskLevel: 'read',
		description: 'Get a specific vote for an idea.',
	},
	'ideas.endorsements.getByIdeaIdLegacy': {
		riskLevel: 'read',
		description:
			'Get all related idea organizations for votes associated with an idea.',
	},
	'ideas.endorsements.list': {
		riskLevel: 'read',
		description: 'List votes for an account.',
	},
	'ideas.endorsements.updateWithPut': {
		riskLevel: 'write',
		description: 'Update an idea vote.',
	},
	'ideas.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List ideas with an associated integration field value.',
	},
	'ideas.get': {
		riskLevel: 'read',
		description: 'Get idea (GET /api/v3/ideas/{id}).',
	},
	'ideas.ideaComments.create': {
		riskLevel: 'destructive',
		description:
			'Create an idea comment created by an Aha! user (specified by id).',
	},
	'ideas.ideaComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea comment.',
	},
	'ideas.ideaComments.list': {
		riskLevel: 'read',
		description: 'List idea comments for an idea.',
	},
	'ideas.integrationsFields.create': {
		riskLevel: 'destructive',
		description: 'Create an integration field for an idea by integration ID.',
	},
	'ideas.list': {
		riskLevel: 'read',
		description: 'List ideas (GET /api/v3/ideas).',
	},
	'ideas.promote.updateWithPut': {
		riskLevel: 'destructive',
		description: 'Promote an idea (PUT /api/v1/ideas/{id}/promote).',
	},
	'ideas.related.list': {
		riskLevel: 'read',
		description: 'List ideas related to a particular term.',
	},
	'ideas.subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Create an idea subscription.',
	},
	'ideas.subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an idea subscription.',
	},
	'ideas.subscriptions.get': {
		riskLevel: 'read',
		description: 'Get a specific subscription for an idea.',
	},
	'ideas.subscriptions.list': {
		riskLevel: 'read',
		description: 'List subscriptions for an idea.',
	},
	'ideas.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with an idea.',
	},
	'ideas.updateWithPut': {
		riskLevel: 'write',
		description: 'Create a custom table record link associated with an idea.',
	},
	'ideas.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for an idea.',
	},
	'ideas.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for an idea.',
	},
	'identityProviders.get': {
		riskLevel: 'read',
		description: 'Get a specific identity provider.',
	},
	'identityProviders.list': {
		riskLevel: 'read',
		description: 'List active identity providers that can be used for SSO.',
	},
	'initiatives.capacityInvestments.create': {
		riskLevel: 'destructive',
		description: 'Create a capacity investment on an initiative.',
	},
	'initiatives.capacityInvestments.list': {
		riskLevel: 'read',
		description: 'List capacity investments for an initiative.',
	},
	'initiatives.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on an initiative.',
	},
	'initiatives.comments.list': {
		riskLevel: 'read',
		description: 'List comments on an initiative.',
	},
	'initiatives.create': {
		riskLevel: 'destructive',
		description: 'Create initiative (POST /api/v3/initiatives).',
	},
	'initiatives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete initiative (DELETE /api/v3/initiatives/{id}).',
	},
	'initiatives.epics.list': {
		riskLevel: 'read',
		description: 'List epics associated with an initiative.',
	},
	'initiatives.features.list': {
		riskLevel: 'read',
		description: 'List features associated with an initiative.',
	},
	'initiatives.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List initiatives with an associated integration field value.',
	},
	'initiatives.get': {
		riskLevel: 'read',
		description: 'Get initiative (GET /api/v3/initiatives/{id}).',
	},
	'initiatives.goals.list': {
		riskLevel: 'read',
		description: 'List goals associated with an initiative.',
	},
	'initiatives.list': {
		riskLevel: 'read',
		description: 'List initiatives (GET /api/v3/initiatives).',
	},
	'initiatives.releases.list': {
		riskLevel: 'read',
		description: 'List releases associated with an initiative.',
	},
	'initiatives.timeTrackingEvents.create': {
		riskLevel: 'destructive',
		description: 'Create a time tracking event for an initiative.',
	},
	'initiatives.update': {
		riskLevel: 'write',
		description: 'Update initiative (PATCH /api/v3/initiatives/{id}).',
	},
	'initiatives.updateWithPut': {
		riskLevel: 'write',
		description: 'Update initiative (PUT /api/v3/initiatives/{id}).',
	},
	'initiatives.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for an initiative.',
	},
	'initiatives.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for an initiative.',
	},
	'integrationChangeJobs.get': {
		riskLevel: 'read',
		description: 'Get a successfully completed job.',
	},
	'integrationChanges.create': {
		riskLevel: 'destructive',
		description: 'Send a record to an integration.',
	},
	'integrationFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an integration field.',
	},
	'integrations.create': {
		riskLevel: 'write',
		description: 'Create an integration for an account.',
	},
	'integrations.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List records with an associated integration field value.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description: 'List integrations for an account.',
	},
	'iterations.create': {
		riskLevel: 'write',
		description: 'Create iteration (POST /api/v3/iterations).',
	},
	'iterations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete iteration (DELETE /api/v3/iterations/{id}).',
	},
	'iterations.get': {
		riskLevel: 'read',
		description: 'Get iteration (GET /api/v3/iterations/{id}).',
	},
	'iterations.list': {
		riskLevel: 'read',
		description: 'List iterations (GET /api/v3/iterations).',
	},
	'iterations.update': {
		riskLevel: 'write',
		description: 'Update iteration (PATCH /api/v3/iterations/{id}).',
	},
	'iterations.updateWithPut': {
		riskLevel: 'write',
		description: 'Update iteration (PUT /api/v3/iterations/{id}).',
	},
	'keyResults.create': {
		riskLevel: 'write',
		description: 'Create key result (POST /api/v3/key_results).',
	},
	'keyResults.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete key result (DELETE /api/v3/key_results/{id}).',
	},
	'keyResults.get': {
		riskLevel: 'read',
		description: 'Get key result (GET /api/v3/key_results/{id}).',
	},
	'keyResults.list': {
		riskLevel: 'read',
		description: 'List key results (GET /api/v3/key_results).',
	},
	'keyResults.update': {
		riskLevel: 'write',
		description: 'Update key result (PATCH /api/v3/key_results/{id}).',
	},
	'keyResults.updateWithPut': {
		riskLevel: 'write',
		description: 'Update key result (PUT /api/v3/key_results/{id}).',
	},
	'keyResults.workflowStatusTimes.create': {
		riskLevel: 'write',
		description: 'Create a workflow status time for a key result.',
	},
	'keyResults.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a key result.',
	},
	'knowledgeBases.get': {
		riskLevel: 'read',
		description: 'Get a specific knowledge base.',
	},
	'knowledgeBases.pages.get': {
		riskLevel: 'read',
		description: 'Get a specific published document.',
	},
	'knowledgeBases.pages.list': {
		riskLevel: 'read',
		description: 'List published documents for a knowledge base.',
	},
	'masterFeatures.workflowStatusTimes.create': {
		riskLevel: 'write',
		description: 'Create a workflow status time for a master feature.',
	},
	'masterFeatures.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a master feature.',
	},
	'me.assigned.get': {
		riskLevel: 'read',
		description: 'Handle invalid record type filter.',
	},
	'me.tasks.list': {
		riskLevel: 'read',
		description: 'List pending tasks assigned to the current user.',
	},
	'notes.attachments.create': {
		riskLevel: 'destructive',
		description: 'Create an attachment on a record description.',
	},
	'pages.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a note.',
	},
	'pages.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a note.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note (DELETE /api/v1/pages/{id}).',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Get a specific note.',
	},
	'pages.publish.create': {
		riskLevel: 'destructive',
		description: 'Publish a note to knowledge bases.',
	},
	'pages.unpublish.create': {
		riskLevel: 'destructive',
		description: 'Unpublish a note from knowledge bases.',
	},
	'pages.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a note (PUT /api/v1/pages/{id}).',
	},
	'pages.workflowStatusTimes.create': {
		riskLevel: 'write',
		description: 'Create a workflow status time for a page.',
	},
	'pages.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a page.',
	},
	'paidSeatGroups.list': {
		riskLevel: 'read',
		description: 'List the administered paid seat groups.',
	},
	'paidSeatGroups.modifyUser.create': {
		riskLevel: 'write',
		description: 'Adds the user to the paid seat group.',
	},
	'paidSeatGroups.updateWithPut': {
		riskLevel: 'write',
		description: 'Updates the paid seat group.',
	},
	'personas.create': {
		riskLevel: 'write',
		description: 'Create persona (POST /api/v3/personas).',
	},
	'personas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete persona (DELETE /api/v3/personas/{id}).',
	},
	'personas.get': {
		riskLevel: 'read',
		description: 'Get persona (GET /api/v3/personas/{id}).',
	},
	'personas.list': {
		riskLevel: 'read',
		description: 'List personas (GET /api/v3/personas).',
	},
	'personas.update': {
		riskLevel: 'write',
		description: 'Update persona (PATCH /api/v3/personas/{id}).',
	},
	'personas.updateWithPut': {
		riskLevel: 'write',
		description: 'Update persona (PUT /api/v3/personas/{id}).',
	},
	'portalComments.create': {
		riskLevel: 'destructive',
		description: 'Create portal comment.',
	},
	'portalComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete portal comment.',
	},
	'portalComments.get': {
		riskLevel: 'read',
		description: 'Get portal comment (GET /api/v3/portal_comments/{id}).',
	},
	'portalComments.list': {
		riskLevel: 'read',
		description: 'List portal comments.',
	},
	'portalComments.update': {
		riskLevel: 'write',
		description: 'Update portal comment.',
	},
	'portalComments.updateWithPut': {
		riskLevel: 'write',
		description: 'Update portal comment.',
	},
	'portalUsers.get': {
		riskLevel: 'read',
		description: 'Get portal user (GET /api/v3/portal_users/{id}).',
	},
	'portalUsers.list': {
		riskLevel: 'read',
		description: 'List portal users (GET /api/v3/portal_users).',
	},
	'products.capacityInvestments.list': {
		riskLevel: 'read',
		description: 'List capacity investments for a product.',
	},
	'products.comments.list': {
		riskLevel: 'read',
		description: 'List comments in a product.',
	},
	'products.competitors.create': {
		riskLevel: 'destructive',
		description: 'Create a competitor.',
	},
	'products.competitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a competitor.',
	},
	'products.competitors.list': {
		riskLevel: 'read',
		description: 'List competitors in a product.',
	},
	'products.competitors.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a competitor.',
	},
	'products.create': {
		riskLevel: 'destructive',
		description: 'Create a product (POST /api/v1/products).',
	},
	'products.creativeBriefs.create': {
		riskLevel: 'destructive',
		description: 'Create a creative brief.',
	},
	'products.creativeBriefs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a creative brief.',
	},
	'products.creativeBriefs.list': {
		riskLevel: 'read',
		description: 'List creative briefs in a product.',
	},
	'products.creativeBriefs.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a creative brief.',
	},
	'products.customObjectsRecords.create': {
		riskLevel: 'destructive',
		description: 'Create a custom table record.',
	},
	'products.customObjectsRecords.list': {
		riskLevel: 'read',
		description: 'List records in a custom table for a product.',
	},
	'products.epics.create': {
		riskLevel: 'destructive',
		description: 'Create an epic in the default release.',
	},
	'products.epics.list': {
		riskLevel: 'read',
		description: 'List epics in a product.',
	},
	'products.features.list': {
		riskLevel: 'read',
		description: 'List features in a product.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get a product with its applied workspace template.',
	},
	'products.goals.create': {
		riskLevel: 'destructive',
		description: 'Create a goal (POST /api/v1/products/{product_id}/goals).',
	},
	'products.goals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a goal (DELETE /api/v1/products/{product_id}/goals/{id}).',
	},
	'products.goals.list': {
		riskLevel: 'read',
		description: 'List goals in a product.',
	},
	'products.goals.updateWithPut': {
		riskLevel: 'write',
		description:
			'Update a goal (PUT /api/v1/products/{product_id}/goals/{id}).',
	},
	'products.ideaCategories.create': {
		riskLevel: 'destructive',
		description: 'Create a nested idea category.',
	},
	'products.ideaCategories.list': {
		riskLevel: 'read',
		description: 'List idea categories in a product.',
	},
	'products.ideaPortals.create': {
		riskLevel: 'destructive',
		description: 'Add idea portals to a product.',
	},
	'products.ideaPortals.list': {
		riskLevel: 'read',
		description: 'List idea portals in a product.',
	},
	'products.ideaPortals.updateWithPut': {
		riskLevel: 'write',
		description: 'Replace the idea portals linked to a product.',
	},
	'products.ideas.create': {
		riskLevel: 'destructive',
		description: 'Create an idea (POST /api/v1/products/{product_id}/ideas).',
	},
	'products.ideas.list': {
		riskLevel: 'read',
		description: 'List ideas for a product.',
	},
	'products.initiatives.create': {
		riskLevel: 'destructive',
		description: 'Create an initiative.',
	},
	'products.initiatives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an initiative.',
	},
	'products.initiatives.list': {
		riskLevel: 'read',
		description: 'List initiatives in a product.',
	},
	'products.initiatives.updateWithPut': {
		riskLevel: 'write',
		description: 'Update an initiative.',
	},
	'products.integrations.create': {
		riskLevel: 'destructive',
		description: 'Create an integration based on a template for a product.',
	},
	'products.integrations.get': {
		riskLevel: 'read',
		description: 'Get a specific integration.',
	},
	'products.integrations.list': {
		riskLevel: 'read',
		description: 'List integrations for a product.',
	},
	'products.integrations.updateWithPut': {
		riskLevel: 'write',
		description:
			'Enable integration (PUT /api/v1/products/{product_id}/integrations/{integration_id}).',
	},
	'products.list': {
		riskLevel: 'read',
		description: 'List products (including Aha! Develop teams in the account).',
	},
	'products.pages.create': {
		riskLevel: 'destructive',
		description: 'Create a note (POST /api/v1/products/{product_id}/pages).',
	},
	'products.pages.list': {
		riskLevel: 'read',
		description: 'List notes for a product.',
	},
	'products.personas.create': {
		riskLevel: 'destructive',
		description:
			'Create a persona (POST /api/v1/products/{product_id}/personas).',
	},
	'products.personas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a persona (DELETE /api/v1/products/{product_id}/personas/{id}).',
	},
	'products.personas.list': {
		riskLevel: 'read',
		description: 'List personas in a product.',
	},
	'products.personas.updateWithPut': {
		riskLevel: 'write',
		description:
			'Update a persona (PUT /api/v1/products/{product_id}/personas/{id}).',
	},
	'products.releases.create': {
		riskLevel: 'destructive',
		description: 'Create a parking lot release.',
	},
	'products.releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a release (DELETE /api/v1/products/{product_id}/releases/{id}).',
	},
	'products.releases.list': {
		riskLevel: 'read',
		description: 'List releases in a product.',
	},
	'products.releases.updateWithPut': {
		riskLevel: 'write',
		description: 'Add a release to a roll up release.',
	},
	'products.rollUpReleases.create': {
		riskLevel: 'destructive',
		description: 'Create a project with a roll up release.',
	},
	'products.rollUpReleases.list': {
		riskLevel: 'read',
		description: 'List roll up releases in a product.',
	},
	'products.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with a product.',
	},
	'products.teams.create': {
		riskLevel: 'destructive',
		description: 'Create a team associated with a product.',
	},
	'products.teams.list': {
		riskLevel: 'read',
		description: 'List teams in a product.',
	},
	'products.updateWithPut': {
		riskLevel: 'write',
		description: 'Create a custom table record link associated with a product.',
	},
	'products.users.create': {
		riskLevel: 'destructive',
		description: 'Create a contributor user.',
	},
	'products.users.list': {
		riskLevel: 'read',
		description: 'List users associated with a product.',
	},
	'products.workflows.list': {
		riskLevel: 'read',
		description:
			'List workflows (GET /api/v1/products/{product_id}/workflows).',
	},
	'programIncrements.get': {
		riskLevel: 'read',
		description: 'Get program increment.',
	},
	'programIncrements.list': {
		riskLevel: 'read',
		description: 'List program increments.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create workspace (POST /api/v3/projects).',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get workspace (GET /api/v3/projects/{id}).',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List workspaces (GET /api/v3/projects).',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update workspace (PATCH /api/v3/projects/{id}).',
	},
	'projects.updateWithPut': {
		riskLevel: 'write',
		description: 'Update workspace (PUT /api/v3/projects/{id}).',
	},
	'recordLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a record link.',
	},
	'recordLinks.get': {
		riskLevel: 'read',
		description: 'Get a specific record link.',
	},
	'recordType.recordLinks.create': {
		riskLevel: 'write',
		description: 'Create a record link for a epic.',
	},
	'releasePhases.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a release phase.',
	},
	'releasePhases.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a release phase.',
	},
	'releasePhases.create': {
		riskLevel: 'destructive',
		description: 'Create release phase.',
	},
	'releasePhases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete release phase.',
	},
	'releasePhases.get': {
		riskLevel: 'read',
		description: 'Get release phase (GET /api/v3/release_phases/{id}).',
	},
	'releasePhases.list': {
		riskLevel: 'read',
		description: 'List release phases.',
	},
	'releasePhases.update': {
		riskLevel: 'write',
		description: 'Update release phase.',
	},
	'releasePhases.updateWithPut': {
		riskLevel: 'write',
		description: 'Update release phase.',
	},
	'releases.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a release.',
	},
	'releases.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a release.',
	},
	'releases.create': {
		riskLevel: 'destructive',
		description: 'Create release (POST /api/v3/releases).',
	},
	'releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete release (DELETE /api/v3/releases/{id}).',
	},
	'releases.duplicate.create': {
		riskLevel: 'destructive',
		description: 'Duplicate a release.',
	},
	'releases.epics.create': {
		riskLevel: 'destructive',
		description: 'Create an epic (POST /api/v1/releases/{release_id}/epics).',
	},
	'releases.epics.list': {
		riskLevel: 'read',
		description: 'List epics in a release.',
	},
	'releases.features.create': {
		riskLevel: 'destructive',
		description:
			'Create a feature (POST /api/v1/releases/{release_id}/features).',
	},
	'releases.features.list': {
		riskLevel: 'read',
		description: 'List features in a release.',
	},
	'releases.fieldsValue.list': {
		riskLevel: 'read',
		description: 'List releases with an associated integration field value.',
	},
	'releases.get': {
		riskLevel: 'read',
		description: 'Get release (GET /api/v3/releases/{id}).',
	},
	'releases.list': {
		riskLevel: 'read',
		description: 'List releases (GET /api/v3/releases).',
	},
	'releases.releasePhases.list': {
		riskLevel: 'read',
		description: 'List release phases for a release.',
	},
	'releases.releases.list': {
		riskLevel: 'read',
		description: 'List releases under a roll-up release.',
	},
	'releases.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with a release.',
	},
	'releases.update': {
		riskLevel: 'write',
		description: 'Update release (PATCH /api/v3/releases/{id}).',
	},
	'releases.updateWithPut': {
		riskLevel: 'write',
		description: 'Update release (PUT /api/v3/releases/{id}).',
	},
	'releases.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for a release.',
	},
	'releases.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a release.',
	},
	'requirements.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a requirement.',
	},
	'requirements.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a requirement.',
	},
	'requirements.convertToFeature': {
		riskLevel: 'destructive',
		description: 'Convert a requirement to a feature.',
	},
	'requirements.create': {
		riskLevel: 'destructive',
		description: 'Create requirement (POST /api/v3/requirements).',
	},
	'requirements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete requirement (DELETE /api/v3/requirements/{id}).',
	},
	'requirements.fieldsValue.list': {
		riskLevel: 'read',
		description:
			'List requirements with an associated integration field value.',
	},
	'requirements.get': {
		riskLevel: 'read',
		description: 'Get requirement (GET /api/v3/requirements/{id}).',
	},
	'requirements.list': {
		riskLevel: 'read',
		description: 'List requirements (GET /api/v3/requirements).',
	},
	'requirements.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos associated with a requirement.',
	},
	'requirements.timeTrackingEvents.create': {
		riskLevel: 'destructive',
		description: 'Create a time tracking event for a requirement.',
	},
	'requirements.update': {
		riskLevel: 'write',
		description: 'Update requirement (PATCH /api/v3/requirements/{id}).',
	},
	'requirements.updateWithPut': {
		riskLevel: 'write',
		description: 'Update requirement (PUT /api/v3/requirements/{id}).',
	},
	'requirements.workflowStatusTimes.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow status time for a requirement.',
	},
	'requirements.workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times for a requirement.',
	},
	'rollUpReleases.get': {
		riskLevel: 'read',
		description: 'Get a specific roll up release.',
	},
	'rollUpReleases.updateWithPut': {
		riskLevel: 'write',
		description: 'Add a project to a roll up release.',
	},
	'schedulableChanges.create': {
		riskLevel: 'write',
		description: 'Create a schedulable change.',
	},
	'schedulableChanges.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a schedulable change.',
	},
	'schedulableChanges.list': {
		riskLevel: 'read',
		description: 'List schedulable changes.',
	},
	'schedulableChanges.updateTeamMemberships.updateWithPut': {
		riskLevel: 'write',
		description: "Update a scheduled change's team memberships.",
	},
	'schedulableChanges.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a schedulable change.',
	},
	'schedules.list': {
		riskLevel: 'read',
		description: 'List schedules (GET /api/v1/schedules).',
	},
	'screenDefinitions.get': {
		riskLevel: 'read',
		description: 'Get a custom layout by ID.',
	},
	'screenDefinitions.list': {
		riskLevel: 'read',
		description: 'List all custom layouts.',
	},
	'strategyModels.get': {
		riskLevel: 'read',
		description: 'Get strategic model.',
	},
	'strategyModels.list': {
		riskLevel: 'read',
		description: 'List strategic models.',
	},
	'strategyPositions.get': {
		riskLevel: 'read',
		description: 'Get positioning (GET /api/v3/strategy_positions/{id}).',
	},
	'strategyPositions.list': {
		riskLevel: 'read',
		description: 'List positioning (GET /api/v3/strategy_positions).',
	},
	'strategyVisionComponents.get': {
		riskLevel: 'read',
		description: 'Get strategy vision component.',
	},
	'strategyVisionComponents.list': {
		riskLevel: 'read',
		description: 'List strategy vision components.',
	},
	'strategyVisions.get': {
		riskLevel: 'read',
		description: 'Get strategy vision.',
	},
	'strategyVisions.list': {
		riskLevel: 'read',
		description: 'List strategy visions.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create tag (POST /api/v3/tags).',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete tag (DELETE /api/v3/tags/{id}).',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get tag (GET /api/v3/tags/{id}).',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List tags (GET /api/v3/tags).',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update tag (PATCH /api/v3/tags/{id}).',
	},
	'tags.updateWithPut': {
		riskLevel: 'write',
		description: 'Update tag (PUT /api/v3/tags/{id}).',
	},
	'tasks.attachments.create': {
		riskLevel: 'destructive',
		description: 'Create an attachment on a to-do.',
	},
	'tasks.comments.create': {
		riskLevel: 'destructive',
		description: 'Create a comment on a to-do.',
	},
	'tasks.comments.list': {
		riskLevel: 'read',
		description: 'List comments on a to-do.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description: 'Create task (POST /api/v3/tasks).',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete task (DELETE /api/v3/tasks/{id}).',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get task (GET /api/v3/tasks/{id}).',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks (GET /api/v3/tasks).',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update task (PATCH /api/v3/tasks/{id}).',
	},
	'tasks.updateWithPut': {
		riskLevel: 'write',
		description: 'Update task (PUT /api/v3/tasks/{id}).',
	},
	'teamMembers.create': {
		riskLevel: 'write',
		description: 'Create a virtual user.',
	},
	'teamMembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a virtual team member.',
	},
	'teamMembers.list': {
		riskLevel: 'read',
		description: 'List virtual team members.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a team (POST /api/v1/teams).',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team (DELETE /api/v1/teams/{id}).',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get a specific team.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List teams (GET /api/v1/teams).',
	},
	'teams.teamMemberships.create': {
		riskLevel: 'write',
		description:
			'Add user to a team (POST /api/v1/teams/{team_id}/team_memberships).',
	},
	'teams.teamMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a user from a team.',
	},
	'teams.teamMemberships.list': {
		riskLevel: 'read',
		description: 'List team memberships for a team.',
	},
	'teams.updateWithPut': {
		riskLevel: 'write',
		description: "Automatically calculate team's member count.",
	},
	'timeTrackingEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a time tracking event.',
	},
	'usage.assistantUsers.list': {
		riskLevel: 'read',
		description: 'List assistant users within a time window.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get user (GET /api/v3/users/{id}).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users (GET /api/v1/users).',
	},
	'users.productRoles.create': {
		riskLevel: 'destructive',
		description: "Update a user's product roles.",
	},
	'users.productRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a user's product role.",
	},
	'users.productRoles.list': {
		riskLevel: 'read',
		description: "List a user's product roles.",
	},
	'users.tasks.list': {
		riskLevel: 'read',
		description: 'List to-dos assigned to a user.',
	},
	'users.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a user (PUT /api/v1/users/{id}).',
	},
	'users.userRoles.create': {
		riskLevel: 'destructive',
		description: "Update a user's custom roles.",
	},
	'users.userRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a user's custom role.",
	},
	'users.userRoles.list': {
		riskLevel: 'read',
		description: "List a user's custom roles.",
	},
	'workflowStatusTimes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a workflow status time.',
	},
	'workflowStatusTimes.get': {
		riskLevel: 'read',
		description: 'Get workflow status time.',
	},
	'workflowStatusTimes.list': {
		riskLevel: 'read',
		description: 'List workflow status times.',
	},
	'workflowStatusTimes.updateWithPut': {
		riskLevel: 'write',
		description: 'Update a workflow status time.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get a specific workflow.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ahaEndpointsNested>;
