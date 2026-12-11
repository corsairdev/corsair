// Generated with endpoints/operation-types.ts from JobAdder's OpenAPI spec:
// one entry per operation in jobadder-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jobadderSchemaEntry } from './openapi-schema';
import { createJobAdderOperation as op } from './operations';

export const jobadderEndpointsNested = {
	applications: {
		activities: {
			create: op('applications.activities.create'),
			get: op('applications.activities.get'),
			list: op('applications.activities.list'),
			listJobApplicationActivity: op(
				'applications.activities.listJobApplicationActivity',
			),
		},
		activitysettings: {
			get: op('applications.activitysettings.get'),
			list: op('applications.activitysettings.list'),
		},
		attachments: {
			create: op('applications.attachments.create'),
			download: op('applications.attachments.download'),
			list: op('applications.attachments.list'),
			update: op('applications.attachments.update'),
		},
		deleted: {
			get: op('applications.deleted.get'),
		},
		fields: {
			getCustom: op('applications.fields.getCustom'),
			listCustom: op('applications.fields.listCustom'),
			update: op('applications.fields.update'),
		},
		get: op('applications.get'),
		interviews: {
			createExternal: op('applications.interviews.createExternal'),
			createInternal: op('applications.interviews.createInternal'),
			list: op('applications.interviews.list'),
			updateExternal: op('applications.interviews.updateExternal'),
			updateInternal: op('applications.interviews.updateInternal'),
		},
		list: op('applications.list'),
		notes: {
			create: op('applications.notes.create'),
			list: op('applications.notes.list'),
		},
		review: {
			create: op('applications.review.create'),
			update: op('applications.review.update'),
			updateAccept: op('applications.review.updateAccept'),
			updateReject: op('applications.review.updateReject'),
		},
		status: {
			get: op('applications.status.get'),
			list: op('applications.status.list'),
			update: op('applications.status.update'),
		},
		update: op('applications.update'),
		userTasks: {
			create: op('applications.userTasks.create'),
			get: op('applications.userTasks.get'),
			update: op('applications.userTasks.update'),
		},
		videos: {
			create: op('applications.videos.create'),
			get: op('applications.videos.get'),
			list: op('applications.videos.list'),
		},
		workflow: {
			list: op('applications.workflow.list'),
		},
		workflows: {
			get: op('applications.workflows.get'),
		},
	},
	candidates: {
		activities: {
			create: op('candidates.activities.create'),
			get: op('candidates.activities.get'),
			list: op('candidates.activities.list'),
			listCandidateActivities: op(
				'candidates.activities.listCandidateActivities',
			),
		},
		activitysettings: {
			get: op('candidates.activitysettings.get'),
			list: op('candidates.activitysettings.list'),
		},
		applications: {
			createMany: op('candidates.applications.createMany'),
			list: op('candidates.applications.list'),
			listActive: op('candidates.applications.listActive'),
		},
		attachmentcategory: {
			list: op('candidates.attachmentcategory.list'),
		},
		attachments: {
			create: op('candidates.attachments.create'),
			download: op('candidates.attachments.download'),
			list: op('candidates.attachments.list'),
			listAllCandidateAttachments: op(
				'candidates.attachments.listAllCandidateAttachments',
			),
			update: op('candidates.attachments.update'),
		},
		availability: {
			deleteWeekly: op('candidates.availability.deleteWeekly'),
			list: op('candidates.availability.list'),
			updateWeekly: op('candidates.availability.updateWeekly'),
		},
		create: op('candidates.create'),
		deleteForPrivacy: op('candidates.deleteForPrivacy'),
		deleted: {
			get: op('candidates.deleted.get'),
		},
		events: {
			list: op('candidates.events.list'),
		},
		fields: {
			getCustom: op('candidates.fields.getCustom'),
			listCustom: op('candidates.fields.listCustom'),
			updateCustom: op('candidates.fields.updateCustom'),
		},
		floats: {
			list: op('candidates.floats.list'),
		},
		get: op('candidates.get'),
		interviews: {
			list: op('candidates.interviews.list'),
		},
		list: op('candidates.list'),
		notes: {
			create: op('candidates.notes.create'),
			list: op('candidates.notes.list'),
		},
		notetype: {
			list: op('candidates.notetype.list'),
		},
		payrollbilling: {
			get: op('candidates.payrollbilling.get'),
			list: op('candidates.payrollbilling.list'),
		},
		photo: {
			delete: op('candidates.photo.delete'),
			download: op('candidates.photo.download'),
			update: op('candidates.photo.update'),
		},
		placements: {
			list: op('candidates.placements.list'),
			listApproved: op('candidates.placements.listApproved'),
		},
		rating: {
			get: op('candidates.rating.get'),
		},
		salutation: {
			get: op('candidates.salutation.get'),
		},
		skills: {
			delete: op('candidates.skills.delete'),
			deleteMany: op('candidates.skills.deleteMany'),
			list: op('candidates.skills.list'),
			update: op('candidates.skills.update'),
		},
		source: {
			get: op('candidates.source.get'),
		},
		status: {
			get: op('candidates.status.get'),
			list: op('candidates.status.list'),
			update: op('candidates.status.update'),
		},
		submissions: {
			list: op('candidates.submissions.list'),
		},
		update: op('candidates.update'),
		userTasks: {
			create: op('candidates.userTasks.create'),
			get: op('candidates.userTasks.get'),
			update: op('candidates.userTasks.update'),
		},
		videos: {
			create: op('candidates.videos.create'),
			get: op('candidates.videos.get'),
			list: op('candidates.videos.list'),
		},
	},
	categories: {
		list: op('categories.list'),
	},
	companies: {
		activities: {
			create: op('companies.activities.create'),
			get: op('companies.activities.get'),
			list: op('companies.activities.list'),
			listCompanyActivity: op('companies.activities.listCompanyActivity'),
		},
		activitysettings: {
			get: op('companies.activitysettings.get'),
			list: op('companies.activitysettings.list'),
		},
		addresses: {
			create: op('companies.addresses.create'),
			delete: op('companies.addresses.delete'),
			get: op('companies.addresses.get'),
			list: op('companies.addresses.list'),
			update: op('companies.addresses.update'),
		},
		attachmentcategory: {
			list: op('companies.attachmentcategory.list'),
		},
		attachments: {
			create: op('companies.attachments.create'),
			download: op('companies.attachments.download'),
			list: op('companies.attachments.list'),
			update: op('companies.attachments.update'),
		},
		contacts: {
			list: op('companies.contacts.list'),
		},
		create: op('companies.create'),
		deleted: {
			get: op('companies.deleted.get'),
		},
		fields: {
			getCustom: op('companies.fields.getCustom'),
			listCustom: op('companies.fields.listCustom'),
			updateCustom: op('companies.fields.updateCustom'),
		},
		floats: {
			list: op('companies.floats.list'),
		},
		get: op('companies.get'),
		jobs: {
			list: op('companies.jobs.list'),
			listActive: op('companies.jobs.listActive'),
		},
		list: op('companies.list'),
		logo: {
			delete: op('companies.logo.delete'),
			download: op('companies.logo.download'),
			update: op('companies.logo.update'),
		},
		notes: {
			create: op('companies.notes.create'),
			list: op('companies.notes.list'),
		},
		notetype: {
			list: op('companies.notetype.list'),
		},
		placements: {
			list: op('companies.placements.list'),
			listApproved: op('companies.placements.listApproved'),
		},
		requisitions: {
			list: op('companies.requisitions.list'),
		},
		skills: {
			list: op('companies.skills.list'),
		},
		status: {
			get: op('companies.status.get'),
			list: op('companies.status.list'),
			update: op('companies.status.update'),
		},
		submissions: {
			list: op('companies.submissions.list'),
		},
		subsidiaries: {
			list: op('companies.subsidiaries.list'),
		},
		update: op('companies.update'),
		userTasks: {
			create: op('companies.userTasks.create'),
			get: op('companies.userTasks.get'),
			update: op('companies.userTasks.update'),
		},
		workflows: {
			create: op('companies.workflows.create'),
			get: op('companies.workflows.get'),
			list: op('companies.workflows.list'),
			update: op('companies.workflows.update'),
		},
	},
	contacts: {
		activities: {
			create: op('contacts.activities.create'),
			get: op('contacts.activities.get'),
			list: op('contacts.activities.list'),
			listContactActivity: op('contacts.activities.listContactActivity'),
		},
		activitysettings: {
			get: op('contacts.activitysettings.get'),
			list: op('contacts.activitysettings.list'),
		},
		attachmentcategory: {
			list: op('contacts.attachmentcategory.list'),
		},
		attachments: {
			create: op('contacts.attachments.create'),
			download: op('contacts.attachments.download'),
			list: op('contacts.attachments.list'),
			update: op('contacts.attachments.update'),
		},
		create: op('contacts.create'),
		deleted: {
			get: op('contacts.deleted.get'),
		},
		events: {
			list: op('contacts.events.list'),
		},
		fields: {
			getCustom: op('contacts.fields.getCustom'),
			listCustom: op('contacts.fields.listCustom'),
			update: op('contacts.fields.update'),
		},
		get: op('contacts.get'),
		interviews: {
			list: op('contacts.interviews.list'),
		},
		jobs: {
			list: op('contacts.jobs.list'),
			listActive: op('contacts.jobs.listActive'),
		},
		list: op('contacts.list'),
		notes: {
			create: op('contacts.notes.create'),
			list: op('contacts.notes.list'),
		},
		notetype: {
			list: op('contacts.notetype.list'),
		},
		photo: {
			delete: op('contacts.photo.delete'),
			download: op('contacts.photo.download'),
			update: op('contacts.photo.update'),
		},
		salutation: {
			get: op('contacts.salutation.get'),
		},
		skills: {
			delete: op('contacts.skills.delete'),
			deleteMany: op('contacts.skills.deleteMany'),
			list: op('contacts.skills.list'),
			update: op('contacts.skills.update'),
		},
		status: {
			get: op('contacts.status.get'),
			list: op('contacts.status.list'),
			update: op('contacts.status.update'),
		},
		update: op('contacts.update'),
		userTasks: {
			create: op('contacts.userTasks.create'),
			get: op('contacts.userTasks.get'),
			update: op('contacts.userTasks.update'),
		},
	},
	countries: {
		list: op('countries.list'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		evaluations: {
			getContact: op('events.evaluations.getContact'),
			getUser: op('events.evaluations.getUser'),
			list: op('events.evaluations.list'),
			updateContact: op('events.evaluations.updateContact'),
			updateUser: op('events.evaluations.updateUser'),
		},
		get: op('events.get'),
		list: op('events.list'),
		subtypes: {
			get: op('events.subtypes.get'),
		},
		update: op('events.update'),
	},
	floats: {
		get: op('floats.get'),
		list: op('floats.list'),
	},
	folders: {
		create: op('folders.create'),
		get: op('folders.get'),
		list: op('folders.list'),
		updateMembers: op('folders.updateMembers'),
	},
	interviews: {
		delete: op('interviews.delete'),
		evaluations: {
			getExternal: op('interviews.evaluations.getExternal'),
			getInternal: op('interviews.evaluations.getInternal'),
			list: op('interviews.evaluations.list'),
			updateExternal: op('interviews.evaluations.updateExternal'),
			updateInternal: op('interviews.evaluations.updateInternal'),
		},
		get: op('interviews.get'),
		list: op('interviews.list'),
	},
	jobAds: {
		applications: {
			list: op('jobAds.applications.list'),
			listActive: op('jobAds.applications.listActive'),
		},
		create: op('jobAds.create'),
		get: op('jobAds.get'),
		list: op('jobAds.list'),
		update: op('jobAds.update'),
	},
	jobs: {
		activities: {
			create: op('jobs.activities.create'),
			get: op('jobs.activities.get'),
			list: op('jobs.activities.list'),
			listJobOrderActivity: op('jobs.activities.listJobOrderActivity'),
		},
		activitysettings: {
			get: op('jobs.activitysettings.get'),
			list: op('jobs.activitysettings.list'),
		},
		applications: {
			createMany: op('jobs.applications.createMany'),
			createSubmit: op('jobs.applications.createSubmit'),
			list: op('jobs.applications.list'),
			listActive: op('jobs.applications.listActive'),
		},
		attachmentcategory: {
			list: op('jobs.attachmentcategory.list'),
		},
		attachments: {
			create: op('jobs.attachments.create'),
			download: op('jobs.attachments.download'),
			list: op('jobs.attachments.list'),
			update: op('jobs.attachments.update'),
		},
		create: op('jobs.create'),
		deleted: {
			get: op('jobs.deleted.get'),
		},
		fields: {
			getCustom: op('jobs.fields.getCustom'),
			listCustom: op('jobs.fields.listCustom'),
			update: op('jobs.fields.update'),
		},
		get: op('jobs.get'),
		invoices: {
			get: op('jobs.invoices.get'),
			list: op('jobs.invoices.list'),
		},
		list: op('jobs.list'),
		notes: {
			create: op('jobs.notes.create'),
			list: op('jobs.notes.list'),
		},
		notetype: {
			list: op('jobs.notetype.list'),
		},
		placements: {
			list: op('jobs.placements.list'),
			listApproved: op('jobs.placements.listApproved'),
		},
		rateCard: {
			create: op('jobs.rateCard.create'),
			delete: op('jobs.rateCard.delete'),
			get: op('jobs.rateCard.get'),
			update: op('jobs.rateCard.update'),
		},
		source: {
			get: op('jobs.source.get'),
		},
		status: {
			get: op('jobs.status.get'),
			list: op('jobs.status.list'),
			update: op('jobs.status.update'),
		},
		submissions: {
			list: op('jobs.submissions.list'),
		},
		update: op('jobs.update'),
		userTasks: {
			create: op('jobs.userTasks.create'),
			get: op('jobs.userTasks.get'),
			update: op('jobs.userTasks.update'),
		},
	},
	locations: {
		list: op('locations.list'),
	},
	notes: {
		attachments: {
			create: op('notes.attachments.create'),
			download: op('notes.attachments.download'),
		},
		create: op('notes.create'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	opportunities: {
		create: op('opportunities.create'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		notes: {
			create: op('opportunities.notes.create'),
			list: op('opportunities.notes.list'),
		},
		stages: {
			get: op('opportunities.stages.get'),
		},
		update: op('opportunities.update'),
	},
	placements: {
		activities: {
			create: op('placements.activities.create'),
			get: op('placements.activities.get'),
			list: op('placements.activities.list'),
			listPlacementActivity: op('placements.activities.listPlacementActivity'),
		},
		activitysettings: {
			get: op('placements.activitysettings.get'),
			list: op('placements.activitysettings.list'),
		},
		attachmentcategory: {
			list: op('placements.attachmentcategory.list'),
		},
		attachments: {
			create: op('placements.attachments.create'),
			download: op('placements.attachments.download'),
			list: op('placements.attachments.list'),
			update: op('placements.attachments.update'),
		},
		awards: {
			get: op('placements.awards.get'),
		},
		billingterms: {
			get: op('placements.billingterms.get'),
		},
		deleted: {
			get: op('placements.deleted.get'),
		},
		fields: {
			getCustom: op('placements.fields.getCustom'),
			listCustom: op('placements.fields.listCustom'),
			update: op('placements.fields.update'),
		},
		get: op('placements.get'),
		industrycodes: {
			get: op('placements.industrycodes.get'),
		},
		list: op('placements.list'),
		notes: {
			create: op('placements.notes.create'),
			list: op('placements.notes.list'),
		},
		notetype: {
			list: op('placements.notetype.list'),
		},
		paymenttypes: {
			get: op('placements.paymenttypes.get'),
		},
		status: {
			get: op('placements.status.get'),
			list: op('placements.status.list'),
			update: op('placements.status.update'),
		},
		timesheets: {
			list: op('placements.timesheets.list'),
		},
		update: op('placements.update'),
		userTasks: {
			create: op('placements.userTasks.create'),
			get: op('placements.userTasks.get'),
			update: op('placements.userTasks.update'),
		},
	},
	requisitions: {
		approve: {
			update: op('requisitions.approve.update'),
		},
		attachments: {
			create: op('requisitions.attachments.create'),
			delete: op('requisitions.attachments.delete'),
			download: op('requisitions.attachments.download'),
			list: op('requisitions.attachments.list'),
		},
		create: op('requisitions.create'),
		delete: op('requisitions.delete'),
		fields: {
			getCustom: op('requisitions.fields.getCustom'),
			listCustom: op('requisitions.fields.listCustom'),
		},
		forms: {
			list: op('requisitions.forms.list'),
		},
		get: op('requisitions.get'),
		history: {
			get: op('requisitions.history.get'),
		},
		list: op('requisitions.list'),
		notes: {
			create: op('requisitions.notes.create'),
			list: op('requisitions.notes.list'),
		},
		reject: {
			update: op('requisitions.reject.update'),
		},
		submit: {
			update: op('requisitions.submit.update'),
		},
		update: op('requisitions.update'),
	},
	search: {
		emailaddress: {
			list: op('search.emailaddress.list'),
		},
		phonenumber: {
			list: op('search.phonenumber.list'),
		},
	},
	submissions: {
		get: op('submissions.get'),
		list: op('submissions.list'),
	},
	userGroups: {
		get: op('userGroups.get'),
		list: op('userGroups.list'),
		users: {
			list: op('userGroups.users.list'),
		},
	},
	userOffices: {
		get: op('userOffices.get'),
		list: op('userOffices.list'),
		users: {
			list: op('userOffices.users.list'),
		},
	},
	userTasks: {
		complete: {
			update: op('userTasks.complete.update'),
		},
		create: op('userTasks.create'),
		delete: op('userTasks.delete'),
		get: op('userTasks.get'),
		incomplete: {
			update: op('userTasks.incomplete.update'),
		},
		list: op('userTasks.list'),
		update: op('userTasks.update'),
	},
	users: {
		current: {
			get: op('users.current.get'),
		},
		events: {
			list: op('users.events.list'),
		},
		get: op('users.get'),
		interviews: {
			list: op('users.interviews.list'),
		},
		list: op('users.list'),
		photo: {
			download: op('users.photo.download'),
		},
		userGroups: {
			list: op('users.userGroups.list'),
		},
		userTasks: {
			list: op('users.userTasks.list'),
		},
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	worktypes: {
		list: op('worktypes.list'),
	},
} as const;

export const jobadderEndpointSchemas = {
	'applications.activities.create': jobadderSchemaEntry(
		'applications.activities.create',
	),
	'applications.activities.get': jobadderSchemaEntry(
		'applications.activities.get',
	),
	'applications.activities.list': jobadderSchemaEntry(
		'applications.activities.list',
	),
	'applications.activities.listJobApplicationActivity': jobadderSchemaEntry(
		'applications.activities.listJobApplicationActivity',
	),
	'applications.activitysettings.get': jobadderSchemaEntry(
		'applications.activitysettings.get',
	),
	'applications.activitysettings.list': jobadderSchemaEntry(
		'applications.activitysettings.list',
	),
	'applications.attachments.create': jobadderSchemaEntry(
		'applications.attachments.create',
	),
	'applications.attachments.download': jobadderSchemaEntry(
		'applications.attachments.download',
	),
	'applications.attachments.list': jobadderSchemaEntry(
		'applications.attachments.list',
	),
	'applications.attachments.update': jobadderSchemaEntry(
		'applications.attachments.update',
	),
	'applications.deleted.get': jobadderSchemaEntry('applications.deleted.get'),
	'applications.fields.getCustom': jobadderSchemaEntry(
		'applications.fields.getCustom',
	),
	'applications.fields.listCustom': jobadderSchemaEntry(
		'applications.fields.listCustom',
	),
	'applications.fields.update': jobadderSchemaEntry(
		'applications.fields.update',
	),
	'applications.get': jobadderSchemaEntry('applications.get'),
	'applications.interviews.createExternal': jobadderSchemaEntry(
		'applications.interviews.createExternal',
	),
	'applications.interviews.createInternal': jobadderSchemaEntry(
		'applications.interviews.createInternal',
	),
	'applications.interviews.list': jobadderSchemaEntry(
		'applications.interviews.list',
	),
	'applications.interviews.updateExternal': jobadderSchemaEntry(
		'applications.interviews.updateExternal',
	),
	'applications.interviews.updateInternal': jobadderSchemaEntry(
		'applications.interviews.updateInternal',
	),
	'applications.list': jobadderSchemaEntry('applications.list'),
	'applications.notes.create': jobadderSchemaEntry('applications.notes.create'),
	'applications.notes.list': jobadderSchemaEntry('applications.notes.list'),
	'applications.review.create': jobadderSchemaEntry(
		'applications.review.create',
	),
	'applications.review.update': jobadderSchemaEntry(
		'applications.review.update',
	),
	'applications.review.updateAccept': jobadderSchemaEntry(
		'applications.review.updateAccept',
	),
	'applications.review.updateReject': jobadderSchemaEntry(
		'applications.review.updateReject',
	),
	'applications.status.get': jobadderSchemaEntry('applications.status.get'),
	'applications.status.list': jobadderSchemaEntry('applications.status.list'),
	'applications.status.update': jobadderSchemaEntry(
		'applications.status.update',
	),
	'applications.update': jobadderSchemaEntry('applications.update'),
	'applications.userTasks.create': jobadderSchemaEntry(
		'applications.userTasks.create',
	),
	'applications.userTasks.get': jobadderSchemaEntry(
		'applications.userTasks.get',
	),
	'applications.userTasks.update': jobadderSchemaEntry(
		'applications.userTasks.update',
	),
	'applications.videos.create': jobadderSchemaEntry(
		'applications.videos.create',
	),
	'applications.videos.get': jobadderSchemaEntry('applications.videos.get'),
	'applications.videos.list': jobadderSchemaEntry('applications.videos.list'),
	'applications.workflow.list': jobadderSchemaEntry(
		'applications.workflow.list',
	),
	'applications.workflows.get': jobadderSchemaEntry(
		'applications.workflows.get',
	),
	'candidates.activities.create': jobadderSchemaEntry(
		'candidates.activities.create',
	),
	'candidates.activities.get': jobadderSchemaEntry('candidates.activities.get'),
	'candidates.activities.list': jobadderSchemaEntry(
		'candidates.activities.list',
	),
	'candidates.activities.listCandidateActivities': jobadderSchemaEntry(
		'candidates.activities.listCandidateActivities',
	),
	'candidates.activitysettings.get': jobadderSchemaEntry(
		'candidates.activitysettings.get',
	),
	'candidates.activitysettings.list': jobadderSchemaEntry(
		'candidates.activitysettings.list',
	),
	'candidates.applications.createMany': jobadderSchemaEntry(
		'candidates.applications.createMany',
	),
	'candidates.applications.list': jobadderSchemaEntry(
		'candidates.applications.list',
	),
	'candidates.applications.listActive': jobadderSchemaEntry(
		'candidates.applications.listActive',
	),
	'candidates.attachmentcategory.list': jobadderSchemaEntry(
		'candidates.attachmentcategory.list',
	),
	'candidates.attachments.create': jobadderSchemaEntry(
		'candidates.attachments.create',
	),
	'candidates.attachments.download': jobadderSchemaEntry(
		'candidates.attachments.download',
	),
	'candidates.attachments.list': jobadderSchemaEntry(
		'candidates.attachments.list',
	),
	'candidates.attachments.listAllCandidateAttachments': jobadderSchemaEntry(
		'candidates.attachments.listAllCandidateAttachments',
	),
	'candidates.attachments.update': jobadderSchemaEntry(
		'candidates.attachments.update',
	),
	'candidates.availability.deleteWeekly': jobadderSchemaEntry(
		'candidates.availability.deleteWeekly',
	),
	'candidates.availability.list': jobadderSchemaEntry(
		'candidates.availability.list',
	),
	'candidates.availability.updateWeekly': jobadderSchemaEntry(
		'candidates.availability.updateWeekly',
	),
	'candidates.create': jobadderSchemaEntry('candidates.create'),
	'candidates.deleteForPrivacy': jobadderSchemaEntry(
		'candidates.deleteForPrivacy',
	),
	'candidates.deleted.get': jobadderSchemaEntry('candidates.deleted.get'),
	'candidates.events.list': jobadderSchemaEntry('candidates.events.list'),
	'candidates.fields.getCustom': jobadderSchemaEntry(
		'candidates.fields.getCustom',
	),
	'candidates.fields.listCustom': jobadderSchemaEntry(
		'candidates.fields.listCustom',
	),
	'candidates.fields.updateCustom': jobadderSchemaEntry(
		'candidates.fields.updateCustom',
	),
	'candidates.floats.list': jobadderSchemaEntry('candidates.floats.list'),
	'candidates.get': jobadderSchemaEntry('candidates.get'),
	'candidates.interviews.list': jobadderSchemaEntry(
		'candidates.interviews.list',
	),
	'candidates.list': jobadderSchemaEntry('candidates.list'),
	'candidates.notes.create': jobadderSchemaEntry('candidates.notes.create'),
	'candidates.notes.list': jobadderSchemaEntry('candidates.notes.list'),
	'candidates.notetype.list': jobadderSchemaEntry('candidates.notetype.list'),
	'candidates.payrollbilling.get': jobadderSchemaEntry(
		'candidates.payrollbilling.get',
	),
	'candidates.payrollbilling.list': jobadderSchemaEntry(
		'candidates.payrollbilling.list',
	),
	'candidates.photo.delete': jobadderSchemaEntry('candidates.photo.delete'),
	'candidates.photo.download': jobadderSchemaEntry('candidates.photo.download'),
	'candidates.photo.update': jobadderSchemaEntry('candidates.photo.update'),
	'candidates.placements.list': jobadderSchemaEntry(
		'candidates.placements.list',
	),
	'candidates.placements.listApproved': jobadderSchemaEntry(
		'candidates.placements.listApproved',
	),
	'candidates.rating.get': jobadderSchemaEntry('candidates.rating.get'),
	'candidates.salutation.get': jobadderSchemaEntry('candidates.salutation.get'),
	'candidates.skills.delete': jobadderSchemaEntry('candidates.skills.delete'),
	'candidates.skills.deleteMany': jobadderSchemaEntry(
		'candidates.skills.deleteMany',
	),
	'candidates.skills.list': jobadderSchemaEntry('candidates.skills.list'),
	'candidates.skills.update': jobadderSchemaEntry('candidates.skills.update'),
	'candidates.source.get': jobadderSchemaEntry('candidates.source.get'),
	'candidates.status.get': jobadderSchemaEntry('candidates.status.get'),
	'candidates.status.list': jobadderSchemaEntry('candidates.status.list'),
	'candidates.status.update': jobadderSchemaEntry('candidates.status.update'),
	'candidates.submissions.list': jobadderSchemaEntry(
		'candidates.submissions.list',
	),
	'candidates.update': jobadderSchemaEntry('candidates.update'),
	'candidates.userTasks.create': jobadderSchemaEntry(
		'candidates.userTasks.create',
	),
	'candidates.userTasks.get': jobadderSchemaEntry('candidates.userTasks.get'),
	'candidates.userTasks.update': jobadderSchemaEntry(
		'candidates.userTasks.update',
	),
	'candidates.videos.create': jobadderSchemaEntry('candidates.videos.create'),
	'candidates.videos.get': jobadderSchemaEntry('candidates.videos.get'),
	'candidates.videos.list': jobadderSchemaEntry('candidates.videos.list'),
	'categories.list': jobadderSchemaEntry('categories.list'),
	'companies.activities.create': jobadderSchemaEntry(
		'companies.activities.create',
	),
	'companies.activities.get': jobadderSchemaEntry('companies.activities.get'),
	'companies.activities.list': jobadderSchemaEntry('companies.activities.list'),
	'companies.activities.listCompanyActivity': jobadderSchemaEntry(
		'companies.activities.listCompanyActivity',
	),
	'companies.activitysettings.get': jobadderSchemaEntry(
		'companies.activitysettings.get',
	),
	'companies.activitysettings.list': jobadderSchemaEntry(
		'companies.activitysettings.list',
	),
	'companies.addresses.create': jobadderSchemaEntry(
		'companies.addresses.create',
	),
	'companies.addresses.delete': jobadderSchemaEntry(
		'companies.addresses.delete',
	),
	'companies.addresses.get': jobadderSchemaEntry('companies.addresses.get'),
	'companies.addresses.list': jobadderSchemaEntry('companies.addresses.list'),
	'companies.addresses.update': jobadderSchemaEntry(
		'companies.addresses.update',
	),
	'companies.attachmentcategory.list': jobadderSchemaEntry(
		'companies.attachmentcategory.list',
	),
	'companies.attachments.create': jobadderSchemaEntry(
		'companies.attachments.create',
	),
	'companies.attachments.download': jobadderSchemaEntry(
		'companies.attachments.download',
	),
	'companies.attachments.list': jobadderSchemaEntry(
		'companies.attachments.list',
	),
	'companies.attachments.update': jobadderSchemaEntry(
		'companies.attachments.update',
	),
	'companies.contacts.list': jobadderSchemaEntry('companies.contacts.list'),
	'companies.create': jobadderSchemaEntry('companies.create'),
	'companies.deleted.get': jobadderSchemaEntry('companies.deleted.get'),
	'companies.fields.getCustom': jobadderSchemaEntry(
		'companies.fields.getCustom',
	),
	'companies.fields.listCustom': jobadderSchemaEntry(
		'companies.fields.listCustom',
	),
	'companies.fields.updateCustom': jobadderSchemaEntry(
		'companies.fields.updateCustom',
	),
	'companies.floats.list': jobadderSchemaEntry('companies.floats.list'),
	'companies.get': jobadderSchemaEntry('companies.get'),
	'companies.jobs.list': jobadderSchemaEntry('companies.jobs.list'),
	'companies.jobs.listActive': jobadderSchemaEntry('companies.jobs.listActive'),
	'companies.list': jobadderSchemaEntry('companies.list'),
	'companies.logo.delete': jobadderSchemaEntry('companies.logo.delete'),
	'companies.logo.download': jobadderSchemaEntry('companies.logo.download'),
	'companies.logo.update': jobadderSchemaEntry('companies.logo.update'),
	'companies.notes.create': jobadderSchemaEntry('companies.notes.create'),
	'companies.notes.list': jobadderSchemaEntry('companies.notes.list'),
	'companies.notetype.list': jobadderSchemaEntry('companies.notetype.list'),
	'companies.placements.list': jobadderSchemaEntry('companies.placements.list'),
	'companies.placements.listApproved': jobadderSchemaEntry(
		'companies.placements.listApproved',
	),
	'companies.requisitions.list': jobadderSchemaEntry(
		'companies.requisitions.list',
	),
	'companies.skills.list': jobadderSchemaEntry('companies.skills.list'),
	'companies.status.get': jobadderSchemaEntry('companies.status.get'),
	'companies.status.list': jobadderSchemaEntry('companies.status.list'),
	'companies.status.update': jobadderSchemaEntry('companies.status.update'),
	'companies.submissions.list': jobadderSchemaEntry(
		'companies.submissions.list',
	),
	'companies.subsidiaries.list': jobadderSchemaEntry(
		'companies.subsidiaries.list',
	),
	'companies.update': jobadderSchemaEntry('companies.update'),
	'companies.userTasks.create': jobadderSchemaEntry(
		'companies.userTasks.create',
	),
	'companies.userTasks.get': jobadderSchemaEntry('companies.userTasks.get'),
	'companies.userTasks.update': jobadderSchemaEntry(
		'companies.userTasks.update',
	),
	'companies.workflows.create': jobadderSchemaEntry(
		'companies.workflows.create',
	),
	'companies.workflows.get': jobadderSchemaEntry('companies.workflows.get'),
	'companies.workflows.list': jobadderSchemaEntry('companies.workflows.list'),
	'companies.workflows.update': jobadderSchemaEntry(
		'companies.workflows.update',
	),
	'contacts.activities.create': jobadderSchemaEntry(
		'contacts.activities.create',
	),
	'contacts.activities.get': jobadderSchemaEntry('contacts.activities.get'),
	'contacts.activities.list': jobadderSchemaEntry('contacts.activities.list'),
	'contacts.activities.listContactActivity': jobadderSchemaEntry(
		'contacts.activities.listContactActivity',
	),
	'contacts.activitysettings.get': jobadderSchemaEntry(
		'contacts.activitysettings.get',
	),
	'contacts.activitysettings.list': jobadderSchemaEntry(
		'contacts.activitysettings.list',
	),
	'contacts.attachmentcategory.list': jobadderSchemaEntry(
		'contacts.attachmentcategory.list',
	),
	'contacts.attachments.create': jobadderSchemaEntry(
		'contacts.attachments.create',
	),
	'contacts.attachments.download': jobadderSchemaEntry(
		'contacts.attachments.download',
	),
	'contacts.attachments.list': jobadderSchemaEntry('contacts.attachments.list'),
	'contacts.attachments.update': jobadderSchemaEntry(
		'contacts.attachments.update',
	),
	'contacts.create': jobadderSchemaEntry('contacts.create'),
	'contacts.deleted.get': jobadderSchemaEntry('contacts.deleted.get'),
	'contacts.events.list': jobadderSchemaEntry('contacts.events.list'),
	'contacts.fields.getCustom': jobadderSchemaEntry('contacts.fields.getCustom'),
	'contacts.fields.listCustom': jobadderSchemaEntry(
		'contacts.fields.listCustom',
	),
	'contacts.fields.update': jobadderSchemaEntry('contacts.fields.update'),
	'contacts.get': jobadderSchemaEntry('contacts.get'),
	'contacts.interviews.list': jobadderSchemaEntry('contacts.interviews.list'),
	'contacts.jobs.list': jobadderSchemaEntry('contacts.jobs.list'),
	'contacts.jobs.listActive': jobadderSchemaEntry('contacts.jobs.listActive'),
	'contacts.list': jobadderSchemaEntry('contacts.list'),
	'contacts.notes.create': jobadderSchemaEntry('contacts.notes.create'),
	'contacts.notes.list': jobadderSchemaEntry('contacts.notes.list'),
	'contacts.notetype.list': jobadderSchemaEntry('contacts.notetype.list'),
	'contacts.photo.delete': jobadderSchemaEntry('contacts.photo.delete'),
	'contacts.photo.download': jobadderSchemaEntry('contacts.photo.download'),
	'contacts.photo.update': jobadderSchemaEntry('contacts.photo.update'),
	'contacts.salutation.get': jobadderSchemaEntry('contacts.salutation.get'),
	'contacts.skills.delete': jobadderSchemaEntry('contacts.skills.delete'),
	'contacts.skills.deleteMany': jobadderSchemaEntry(
		'contacts.skills.deleteMany',
	),
	'contacts.skills.list': jobadderSchemaEntry('contacts.skills.list'),
	'contacts.skills.update': jobadderSchemaEntry('contacts.skills.update'),
	'contacts.status.get': jobadderSchemaEntry('contacts.status.get'),
	'contacts.status.list': jobadderSchemaEntry('contacts.status.list'),
	'contacts.status.update': jobadderSchemaEntry('contacts.status.update'),
	'contacts.update': jobadderSchemaEntry('contacts.update'),
	'contacts.userTasks.create': jobadderSchemaEntry('contacts.userTasks.create'),
	'contacts.userTasks.get': jobadderSchemaEntry('contacts.userTasks.get'),
	'contacts.userTasks.update': jobadderSchemaEntry('contacts.userTasks.update'),
	'countries.list': jobadderSchemaEntry('countries.list'),
	'events.create': jobadderSchemaEntry('events.create'),
	'events.delete': jobadderSchemaEntry('events.delete'),
	'events.evaluations.getContact': jobadderSchemaEntry(
		'events.evaluations.getContact',
	),
	'events.evaluations.getUser': jobadderSchemaEntry(
		'events.evaluations.getUser',
	),
	'events.evaluations.list': jobadderSchemaEntry('events.evaluations.list'),
	'events.evaluations.updateContact': jobadderSchemaEntry(
		'events.evaluations.updateContact',
	),
	'events.evaluations.updateUser': jobadderSchemaEntry(
		'events.evaluations.updateUser',
	),
	'events.get': jobadderSchemaEntry('events.get'),
	'events.list': jobadderSchemaEntry('events.list'),
	'events.subtypes.get': jobadderSchemaEntry('events.subtypes.get'),
	'events.update': jobadderSchemaEntry('events.update'),
	'floats.get': jobadderSchemaEntry('floats.get'),
	'floats.list': jobadderSchemaEntry('floats.list'),
	'folders.create': jobadderSchemaEntry('folders.create'),
	'folders.get': jobadderSchemaEntry('folders.get'),
	'folders.list': jobadderSchemaEntry('folders.list'),
	'folders.updateMembers': jobadderSchemaEntry('folders.updateMembers'),
	'interviews.delete': jobadderSchemaEntry('interviews.delete'),
	'interviews.evaluations.getExternal': jobadderSchemaEntry(
		'interviews.evaluations.getExternal',
	),
	'interviews.evaluations.getInternal': jobadderSchemaEntry(
		'interviews.evaluations.getInternal',
	),
	'interviews.evaluations.list': jobadderSchemaEntry(
		'interviews.evaluations.list',
	),
	'interviews.evaluations.updateExternal': jobadderSchemaEntry(
		'interviews.evaluations.updateExternal',
	),
	'interviews.evaluations.updateInternal': jobadderSchemaEntry(
		'interviews.evaluations.updateInternal',
	),
	'interviews.get': jobadderSchemaEntry('interviews.get'),
	'interviews.list': jobadderSchemaEntry('interviews.list'),
	'jobAds.applications.list': jobadderSchemaEntry('jobAds.applications.list'),
	'jobAds.applications.listActive': jobadderSchemaEntry(
		'jobAds.applications.listActive',
	),
	'jobAds.create': jobadderSchemaEntry('jobAds.create'),
	'jobAds.get': jobadderSchemaEntry('jobAds.get'),
	'jobAds.list': jobadderSchemaEntry('jobAds.list'),
	'jobAds.update': jobadderSchemaEntry('jobAds.update'),
	'jobs.activities.create': jobadderSchemaEntry('jobs.activities.create'),
	'jobs.activities.get': jobadderSchemaEntry('jobs.activities.get'),
	'jobs.activities.list': jobadderSchemaEntry('jobs.activities.list'),
	'jobs.activities.listJobOrderActivity': jobadderSchemaEntry(
		'jobs.activities.listJobOrderActivity',
	),
	'jobs.activitysettings.get': jobadderSchemaEntry('jobs.activitysettings.get'),
	'jobs.activitysettings.list': jobadderSchemaEntry(
		'jobs.activitysettings.list',
	),
	'jobs.applications.createMany': jobadderSchemaEntry(
		'jobs.applications.createMany',
	),
	'jobs.applications.createSubmit': jobadderSchemaEntry(
		'jobs.applications.createSubmit',
	),
	'jobs.applications.list': jobadderSchemaEntry('jobs.applications.list'),
	'jobs.applications.listActive': jobadderSchemaEntry(
		'jobs.applications.listActive',
	),
	'jobs.attachmentcategory.list': jobadderSchemaEntry(
		'jobs.attachmentcategory.list',
	),
	'jobs.attachments.create': jobadderSchemaEntry('jobs.attachments.create'),
	'jobs.attachments.download': jobadderSchemaEntry('jobs.attachments.download'),
	'jobs.attachments.list': jobadderSchemaEntry('jobs.attachments.list'),
	'jobs.attachments.update': jobadderSchemaEntry('jobs.attachments.update'),
	'jobs.create': jobadderSchemaEntry('jobs.create'),
	'jobs.deleted.get': jobadderSchemaEntry('jobs.deleted.get'),
	'jobs.fields.getCustom': jobadderSchemaEntry('jobs.fields.getCustom'),
	'jobs.fields.listCustom': jobadderSchemaEntry('jobs.fields.listCustom'),
	'jobs.fields.update': jobadderSchemaEntry('jobs.fields.update'),
	'jobs.get': jobadderSchemaEntry('jobs.get'),
	'jobs.invoices.get': jobadderSchemaEntry('jobs.invoices.get'),
	'jobs.invoices.list': jobadderSchemaEntry('jobs.invoices.list'),
	'jobs.list': jobadderSchemaEntry('jobs.list'),
	'jobs.notes.create': jobadderSchemaEntry('jobs.notes.create'),
	'jobs.notes.list': jobadderSchemaEntry('jobs.notes.list'),
	'jobs.notetype.list': jobadderSchemaEntry('jobs.notetype.list'),
	'jobs.placements.list': jobadderSchemaEntry('jobs.placements.list'),
	'jobs.placements.listApproved': jobadderSchemaEntry(
		'jobs.placements.listApproved',
	),
	'jobs.rateCard.create': jobadderSchemaEntry('jobs.rateCard.create'),
	'jobs.rateCard.delete': jobadderSchemaEntry('jobs.rateCard.delete'),
	'jobs.rateCard.get': jobadderSchemaEntry('jobs.rateCard.get'),
	'jobs.rateCard.update': jobadderSchemaEntry('jobs.rateCard.update'),
	'jobs.source.get': jobadderSchemaEntry('jobs.source.get'),
	'jobs.status.get': jobadderSchemaEntry('jobs.status.get'),
	'jobs.status.list': jobadderSchemaEntry('jobs.status.list'),
	'jobs.status.update': jobadderSchemaEntry('jobs.status.update'),
	'jobs.submissions.list': jobadderSchemaEntry('jobs.submissions.list'),
	'jobs.update': jobadderSchemaEntry('jobs.update'),
	'jobs.userTasks.create': jobadderSchemaEntry('jobs.userTasks.create'),
	'jobs.userTasks.get': jobadderSchemaEntry('jobs.userTasks.get'),
	'jobs.userTasks.update': jobadderSchemaEntry('jobs.userTasks.update'),
	'locations.list': jobadderSchemaEntry('locations.list'),
	'notes.attachments.create': jobadderSchemaEntry('notes.attachments.create'),
	'notes.attachments.download': jobadderSchemaEntry(
		'notes.attachments.download',
	),
	'notes.create': jobadderSchemaEntry('notes.create'),
	'notes.get': jobadderSchemaEntry('notes.get'),
	'notes.list': jobadderSchemaEntry('notes.list'),
	'notes.update': jobadderSchemaEntry('notes.update'),
	'opportunities.create': jobadderSchemaEntry('opportunities.create'),
	'opportunities.get': jobadderSchemaEntry('opportunities.get'),
	'opportunities.list': jobadderSchemaEntry('opportunities.list'),
	'opportunities.notes.create': jobadderSchemaEntry(
		'opportunities.notes.create',
	),
	'opportunities.notes.list': jobadderSchemaEntry('opportunities.notes.list'),
	'opportunities.stages.get': jobadderSchemaEntry('opportunities.stages.get'),
	'opportunities.update': jobadderSchemaEntry('opportunities.update'),
	'placements.activities.create': jobadderSchemaEntry(
		'placements.activities.create',
	),
	'placements.activities.get': jobadderSchemaEntry('placements.activities.get'),
	'placements.activities.list': jobadderSchemaEntry(
		'placements.activities.list',
	),
	'placements.activities.listPlacementActivity': jobadderSchemaEntry(
		'placements.activities.listPlacementActivity',
	),
	'placements.activitysettings.get': jobadderSchemaEntry(
		'placements.activitysettings.get',
	),
	'placements.activitysettings.list': jobadderSchemaEntry(
		'placements.activitysettings.list',
	),
	'placements.attachmentcategory.list': jobadderSchemaEntry(
		'placements.attachmentcategory.list',
	),
	'placements.attachments.create': jobadderSchemaEntry(
		'placements.attachments.create',
	),
	'placements.attachments.download': jobadderSchemaEntry(
		'placements.attachments.download',
	),
	'placements.attachments.list': jobadderSchemaEntry(
		'placements.attachments.list',
	),
	'placements.attachments.update': jobadderSchemaEntry(
		'placements.attachments.update',
	),
	'placements.awards.get': jobadderSchemaEntry('placements.awards.get'),
	'placements.billingterms.get': jobadderSchemaEntry(
		'placements.billingterms.get',
	),
	'placements.deleted.get': jobadderSchemaEntry('placements.deleted.get'),
	'placements.fields.getCustom': jobadderSchemaEntry(
		'placements.fields.getCustom',
	),
	'placements.fields.listCustom': jobadderSchemaEntry(
		'placements.fields.listCustom',
	),
	'placements.fields.update': jobadderSchemaEntry('placements.fields.update'),
	'placements.get': jobadderSchemaEntry('placements.get'),
	'placements.industrycodes.get': jobadderSchemaEntry(
		'placements.industrycodes.get',
	),
	'placements.list': jobadderSchemaEntry('placements.list'),
	'placements.notes.create': jobadderSchemaEntry('placements.notes.create'),
	'placements.notes.list': jobadderSchemaEntry('placements.notes.list'),
	'placements.notetype.list': jobadderSchemaEntry('placements.notetype.list'),
	'placements.paymenttypes.get': jobadderSchemaEntry(
		'placements.paymenttypes.get',
	),
	'placements.status.get': jobadderSchemaEntry('placements.status.get'),
	'placements.status.list': jobadderSchemaEntry('placements.status.list'),
	'placements.status.update': jobadderSchemaEntry('placements.status.update'),
	'placements.timesheets.list': jobadderSchemaEntry(
		'placements.timesheets.list',
	),
	'placements.update': jobadderSchemaEntry('placements.update'),
	'placements.userTasks.create': jobadderSchemaEntry(
		'placements.userTasks.create',
	),
	'placements.userTasks.get': jobadderSchemaEntry('placements.userTasks.get'),
	'placements.userTasks.update': jobadderSchemaEntry(
		'placements.userTasks.update',
	),
	'requisitions.approve.update': jobadderSchemaEntry(
		'requisitions.approve.update',
	),
	'requisitions.attachments.create': jobadderSchemaEntry(
		'requisitions.attachments.create',
	),
	'requisitions.attachments.delete': jobadderSchemaEntry(
		'requisitions.attachments.delete',
	),
	'requisitions.attachments.download': jobadderSchemaEntry(
		'requisitions.attachments.download',
	),
	'requisitions.attachments.list': jobadderSchemaEntry(
		'requisitions.attachments.list',
	),
	'requisitions.create': jobadderSchemaEntry('requisitions.create'),
	'requisitions.delete': jobadderSchemaEntry('requisitions.delete'),
	'requisitions.fields.getCustom': jobadderSchemaEntry(
		'requisitions.fields.getCustom',
	),
	'requisitions.fields.listCustom': jobadderSchemaEntry(
		'requisitions.fields.listCustom',
	),
	'requisitions.forms.list': jobadderSchemaEntry('requisitions.forms.list'),
	'requisitions.get': jobadderSchemaEntry('requisitions.get'),
	'requisitions.history.get': jobadderSchemaEntry('requisitions.history.get'),
	'requisitions.list': jobadderSchemaEntry('requisitions.list'),
	'requisitions.notes.create': jobadderSchemaEntry('requisitions.notes.create'),
	'requisitions.notes.list': jobadderSchemaEntry('requisitions.notes.list'),
	'requisitions.reject.update': jobadderSchemaEntry(
		'requisitions.reject.update',
	),
	'requisitions.submit.update': jobadderSchemaEntry(
		'requisitions.submit.update',
	),
	'requisitions.update': jobadderSchemaEntry('requisitions.update'),
	'search.emailaddress.list': jobadderSchemaEntry('search.emailaddress.list'),
	'search.phonenumber.list': jobadderSchemaEntry('search.phonenumber.list'),
	'submissions.get': jobadderSchemaEntry('submissions.get'),
	'submissions.list': jobadderSchemaEntry('submissions.list'),
	'userGroups.get': jobadderSchemaEntry('userGroups.get'),
	'userGroups.list': jobadderSchemaEntry('userGroups.list'),
	'userGroups.users.list': jobadderSchemaEntry('userGroups.users.list'),
	'userOffices.get': jobadderSchemaEntry('userOffices.get'),
	'userOffices.list': jobadderSchemaEntry('userOffices.list'),
	'userOffices.users.list': jobadderSchemaEntry('userOffices.users.list'),
	'userTasks.complete.update': jobadderSchemaEntry('userTasks.complete.update'),
	'userTasks.create': jobadderSchemaEntry('userTasks.create'),
	'userTasks.delete': jobadderSchemaEntry('userTasks.delete'),
	'userTasks.get': jobadderSchemaEntry('userTasks.get'),
	'userTasks.incomplete.update': jobadderSchemaEntry(
		'userTasks.incomplete.update',
	),
	'userTasks.list': jobadderSchemaEntry('userTasks.list'),
	'userTasks.update': jobadderSchemaEntry('userTasks.update'),
	'users.current.get': jobadderSchemaEntry('users.current.get'),
	'users.events.list': jobadderSchemaEntry('users.events.list'),
	'users.get': jobadderSchemaEntry('users.get'),
	'users.interviews.list': jobadderSchemaEntry('users.interviews.list'),
	'users.list': jobadderSchemaEntry('users.list'),
	'users.photo.download': jobadderSchemaEntry('users.photo.download'),
	'users.userGroups.list': jobadderSchemaEntry('users.userGroups.list'),
	'users.userTasks.list': jobadderSchemaEntry('users.userTasks.list'),
	'webhooks.create': jobadderSchemaEntry('webhooks.create'),
	'webhooks.delete': jobadderSchemaEntry('webhooks.delete'),
	'webhooks.get': jobadderSchemaEntry('webhooks.get'),
	'webhooks.list': jobadderSchemaEntry('webhooks.list'),
	'webhooks.update': jobadderSchemaEntry('webhooks.update'),
	'worktypes.list': jobadderSchemaEntry('worktypes.list'),
} satisfies RequiredPluginEndpointSchemas<typeof jobadderEndpointsNested>;

export const jobadderEndpointMeta = {
	'applications.activities.create': {
		riskLevel: 'write',
		description:
			'Add a job application activity for the supplied applicationId.',
	},
	'applications.activities.get': {
		riskLevel: 'read',
		description:
			'Get job application activities. List of job application activities.',
	},
	'applications.activities.list': {
		riskLevel: 'read',
		description:
			'Get a job application activity. Requested job application activity.',
	},
	'applications.activities.listJobApplicationActivity': {
		riskLevel: 'read',
		description:
			'Find job application activities. List of job application activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'applications.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get job application activity settings with details. Job application activity settings.',
	},
	'applications.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all job application activity settings definitions. List of job application activity settings definitions.',
	},
	'applications.attachments.create': {
		riskLevel: 'write',
		description: 'Add a single attachment for the supplied attach.',
	},
	'applications.attachments.download': {
		riskLevel: 'read',
		description:
			'Get a job application attachment.<br />Setting the Accept header will attempt a file conversion.',
	},
	'applications.attachments.list': {
		riskLevel: 'read',
		description:
			'Find attachments. List of job application attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'applications.attachments.update': {
		riskLevel: 'write',
		description: 'Update attachment details for the supplied attach.',
	},
	'applications.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of job applications recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR).',
	},
	'applications.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a custom field. Requested job application custom field definition.',
	},
	'applications.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get all custom fields. List of job application custom field definitions.',
	},
	'applications.fields.update': {
		riskLevel: 'write',
		description:
			'Modify custom field list values. Updated job application custom field definition.',
	},
	'applications.get': {
		riskLevel: 'read',
		description: 'Get a job application. Requested job application details.',
	},
	'applications.interviews.createExternal': {
		riskLevel: 'destructive',
		description: 'Create an external interview for the supplied applicationId.',
	},
	'applications.interviews.createInternal': {
		riskLevel: 'destructive',
		description: 'Create an internal interview for the supplied applicationId.',
	},
	'applications.interviews.list': {
		riskLevel: 'read',
		description:
			'Get all Interviews. List of Interviews for the specified job application. Set Offset and Limit to request subsequent pages.',
	},
	'applications.interviews.updateExternal': {
		riskLevel: 'destructive',
		description: 'Update an external interview for the supplied interviewId.',
	},
	'applications.interviews.updateInternal': {
		riskLevel: 'destructive',
		description: 'Update an internal interview for the supplied interviewId.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Find job applications. List of job applications matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'applications.notes.create': {
		riskLevel: 'write',
		description: 'Add a note for the supplied applicationId.',
	},
	'applications.notes.list': {
		riskLevel: 'read',
		description:
			'Get job application notes. List of notes for the specified job application. Set Offset and Limit to request subsequent pages.',
	},
	'applications.review.create': {
		riskLevel: 'destructive',
		description:
			'Submit a job application for review for the supplied applicationId.',
	},
	'applications.review.update': {
		riskLevel: 'write',
		description:
			'Mark a job application as viewed by the hiring manager for the supplied applicationId.',
	},
	'applications.review.updateAccept': {
		riskLevel: 'write',
		description: 'Accept a job application for the supplied applicationId.',
	},
	'applications.review.updateReject': {
		riskLevel: 'write',
		description: 'Reject a job application for the supplied applicationId.',
	},
	'applications.status.get': {
		riskLevel: 'read',
		description:
			'Get a status definition. Requested job application status definition.',
	},
	'applications.status.list': {
		riskLevel: 'read',
		description:
			'Get all status definitions. List of job application status definitions.',
	},
	'applications.status.update': {
		riskLevel: 'destructive',
		description: 'Change the job application status and add an optional note.',
	},
	'applications.update': {
		riskLevel: 'write',
		description: 'Update job application status and custom fields.',
	},
	'applications.userTasks.create': {
		riskLevel: 'write',
		description: 'Add an application user task for the supplied applicationId.',
	},
	'applications.userTasks.get': {
		riskLevel: 'read',
		description:
			'Get an application user task. Requested application user task.',
	},
	'applications.userTasks.update': {
		riskLevel: 'write',
		description:
			'Update an application user task. Application user task was successfully updated.',
	},
	'applications.videos.create': {
		riskLevel: 'write',
		description: 'Add a video for the supplied videoType.',
	},
	'applications.videos.get': {
		riskLevel: 'read',
		description: 'Get a recent video. Requested job application video.',
	},
	'applications.videos.list': {
		riskLevel: 'read',
		description: 'Get all videos. List of job application videos.',
	},
	'applications.workflow.list': {
		riskLevel: 'read',
		description: 'Get the job application workflow. Job application workflow.',
	},
	'applications.workflows.get': {
		riskLevel: 'read',
		description:
			'Get the job application workflows. Job application workflows. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.activities.create': {
		riskLevel: 'write',
		description: 'Add a candidate activity for the supplied candidateId.',
	},
	'candidates.activities.get': {
		riskLevel: 'read',
		description: 'Get candidate activities. List of candidate activities.',
	},
	'candidates.activities.list': {
		riskLevel: 'read',
		description: 'Get a candidate activity. Requested candidate activity.',
	},
	'candidates.activities.listCandidateActivities': {
		riskLevel: 'read',
		description:
			'Find candidate activities. List of candidate activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get candidate activity settings with details. Candidate activity settings.',
	},
	'candidates.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all candidate activity settings definitions. List of candidate activity settings definitions.',
	},
	'candidates.applications.createMany': {
		riskLevel: 'write',
		description: 'Add jobs to a candidate for the supplied candidateId.',
	},
	'candidates.applications.list': {
		riskLevel: 'read',
		description:
			'This will include both active and complete/closed job applications. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.applications.listActive': {
		riskLevel: 'read',
		description:
			'Get active job applications. List of active job applications for the specified candidate. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.attachmentcategory.list': {
		riskLevel: 'read',
		description:
			'Get all attachment categories. List of candidate attachment categories.',
	},
	'candidates.attachments.create': {
		riskLevel: 'write',
		description: 'Add a single attachment for the supplied attach.',
	},
	'candidates.attachments.download': {
		riskLevel: 'read',
		description:
			'Get a candidate attachment.<br />Setting the Accept header will attempt a file conversion.',
	},
	'candidates.attachments.list': {
		riskLevel: 'read',
		description:
			'Find candidate attachments. List of candidate attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.attachments.listAllCandidateAttachments': {
		riskLevel: 'read',
		description:
			'Find attachments. List of candidate attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.attachments.update': {
		riskLevel: 'write',
		description: 'Update attachment details for the supplied attach.',
	},
	'candidates.availability.deleteWeekly': {
		riskLevel: 'destructive',
		description:
			'Remove the candidates availability schedule for a single week.',
	},
	'candidates.availability.list': {
		riskLevel: 'read',
		description: 'Get availability. Availability for the specified candidate.',
	},
	'candidates.availability.updateWeekly': {
		riskLevel: 'write',
		description: 'Set the candidates availability schedule for a single week.',
	},
	'candidates.create': {
		riskLevel: 'destructive',
		description: 'Add a candidate in the connected JobAdder account.',
	},
	'candidates.deleteForPrivacy': {
		riskLevel: 'destructive',
		description:
			'Remove a candidate at their request for the supplied candidateId.',
	},
	'candidates.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of candidates recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR).',
	},
	'candidates.events.list': {
		riskLevel: 'read',
		description:
			'Get all events. List of events for the specified candidate. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a custom field definition. Requested candidate custom field definition.',
	},
	'candidates.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get all candidate custom field definitions. List of candidate custom field definitions.',
	},
	'candidates.fields.updateCustom': {
		riskLevel: 'write',
		description:
			'Modify custom field list values. Updated candidate custom field definition.',
	},
	'candidates.floats.list': {
		riskLevel: 'read',
		description: 'Get all floats. List of floats for the specified candidate.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description: 'Get a candidate. Requested candidate details.',
	},
	'candidates.interviews.list': {
		riskLevel: 'read',
		description:
			'Get all Interviews. List of Interviews for the specified candidate. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			'Find candidates. List of candidates matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.notes.create': {
		riskLevel: 'write',
		description: 'Add a note for the supplied candidateId.',
	},
	'candidates.notes.list': {
		riskLevel: 'read',
		description:
			'Get candidate notes. List of notes for the specified candidate. Set Offset and Limit to request subsequent pages.',
	},
	'candidates.notetype.list': {
		riskLevel: 'read',
		description: 'Get all note types. List of candidate note type definitions.',
	},
	'candidates.payrollbilling.get': {
		riskLevel: 'read',
		description: 'Applicable to FT360 enabled accounts only.',
	},
	'candidates.payrollbilling.list': {
		riskLevel: 'read',
		description: 'Applicable to FT360 enabled accounts only.',
	},
	'candidates.photo.delete': {
		riskLevel: 'destructive',
		description: 'Remove a photo for the supplied candidateId.',
	},
	'candidates.photo.download': {
		riskLevel: 'read',
		description: 'Get a photo. Requested candidate photo.',
	},
	'candidates.photo.update': {
		riskLevel: 'write',
		description: 'Update a photo for the supplied candidateId.',
	},
	'candidates.placements.list': {
		riskLevel: 'read',
		description:
			'Get all placements. List of placements for the specified candidate.',
	},
	'candidates.placements.listApproved': {
		riskLevel: 'read',
		description:
			'Get all approved placements. List of approved placements for the specified candidate.',
	},
	'candidates.rating.get': {
		riskLevel: 'read',
		description: 'Get internal ratings. List of candidate internal ratings.',
	},
	'candidates.salutation.get': {
		riskLevel: 'read',
		description:
			'Get salutations (honorifics/titles). List of candidate salutations.',
	},
	'candidates.skills.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a single category and all associated sub-categories and skills.',
	},
	'candidates.skills.deleteMany': {
		riskLevel: 'destructive',
		description: 'Remove skills. List of skills for the specified candidate.',
	},
	'candidates.skills.list': {
		riskLevel: 'read',
		description: 'Get skills. List of skills for the specified candidate.',
	},
	'candidates.skills.update': {
		riskLevel: 'write',
		description: 'Update skills. List of skills for the specified candidate.',
	},
	'candidates.source.get': {
		riskLevel: 'read',
		description: 'Get all candidate sources. List of candidate sources.',
	},
	'candidates.status.get': {
		riskLevel: 'read',
		description:
			'Get a status definition. Requested candidate status definition.',
	},
	'candidates.status.list': {
		riskLevel: 'read',
		description:
			'Get all status definitions. List of candidate status definitions.',
	},
	'candidates.status.update': {
		riskLevel: 'destructive',
		description: 'Change the candidate status and add an optional note.',
	},
	'candidates.submissions.list': {
		riskLevel: 'read',
		description:
			'Get all submissions. List of submissions for the specified candidate.',
	},
	'candidates.update': {
		riskLevel: 'destructive',
		description: 'Update a candidate. Candidate was successfully updated.',
	},
	'candidates.userTasks.create': {
		riskLevel: 'write',
		description: 'Add a candidate user task for the supplied candidateId.',
	},
	'candidates.userTasks.get': {
		riskLevel: 'read',
		description: 'Get a candidate user task. Requested candidate user task.',
	},
	'candidates.userTasks.update': {
		riskLevel: 'write',
		description:
			'Update a candidate user task. Candidate user task was successfully updated.',
	},
	'candidates.videos.create': {
		riskLevel: 'write',
		description: 'Add a video for the supplied videoType.',
	},
	'candidates.videos.get': {
		riskLevel: 'read',
		description: 'Get a recent video. Requested candidate video.',
	},
	'candidates.videos.list': {
		riskLevel: 'read',
		description: 'Get all videos. List of candidate videos.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Find categories. List of categories. Set Offset and Limit to request subsequent pages.',
	},
	'companies.activities.create': {
		riskLevel: 'write',
		description: 'Add a company activity for the supplied companyId.',
	},
	'companies.activities.get': {
		riskLevel: 'read',
		description: 'Get company activities. List of company activities.',
	},
	'companies.activities.list': {
		riskLevel: 'read',
		description: 'Get a company activity. Requested company activity.',
	},
	'companies.activities.listCompanyActivity': {
		riskLevel: 'read',
		description:
			'Find company activities. List of company activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'companies.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get Company activity settings with details. Company activity settings.',
	},
	'companies.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all company activity settings definitions. List of company activity settings definitions.',
	},
	'companies.addresses.create': {
		riskLevel: 'write',
		description: 'Add an address for the supplied companyId.',
	},
	'companies.addresses.delete': {
		riskLevel: 'destructive',
		description: 'Remove an address for the supplied addressId.',
	},
	'companies.addresses.get': {
		riskLevel: 'read',
		description: 'Get an address. Requested company address.',
	},
	'companies.addresses.list': {
		riskLevel: 'read',
		description:
			'Get all addresses. List of addresses for the specified company.',
	},
	'companies.addresses.update': {
		riskLevel: 'write',
		description: 'Update an address for the supplied addressId.',
	},
	'companies.attachmentcategory.list': {
		riskLevel: 'read',
		description:
			'Get all attachment categories. List of company attachment categories.',
	},
	'companies.attachments.create': {
		riskLevel: 'write',
		description: 'Add a single attachment for the supplied attach.',
	},
	'companies.attachments.download': {
		riskLevel: 'read',
		description: 'Get an attachment. Requested company attachment.',
	},
	'companies.attachments.list': {
		riskLevel: 'read',
		description:
			'Find attachments. List of company attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'companies.attachments.update': {
		riskLevel: 'write',
		description: 'Update attachment details for the supplied attach.',
	},
	'companies.contacts.list': {
		riskLevel: 'read',
		description:
			'Get company contacts. List of contacts for the specified company.',
	},
	'companies.create': {
		riskLevel: 'write',
		description: 'Add a new company in the connected JobAdder account.',
	},
	'companies.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of companies recently (last 14 days) deleted from JobAdder.',
	},
	'companies.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a company custom field. Requested company custom field definition.',
	},
	'companies.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get the list of company custom fields. List of company custom field definitions.',
	},
	'companies.fields.updateCustom': {
		riskLevel: 'write',
		description:
			'Modify custom field list values. Updated company custom field definition.',
	},
	'companies.floats.list': {
		riskLevel: 'read',
		description:
			'Get all floats for a company. List of candidates floats for a company.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get a company. Requested company details.',
	},
	'companies.jobs.list': {
		riskLevel: 'read',
		description:
			'Get all jobs for a company. List of jobs for a company. Set Offset and Limit to request subsequent pages.',
	},
	'companies.jobs.listActive': {
		riskLevel: 'read',
		description:
			'Get all active/open jobs for a company. List of active jobs for a company. Set Offset and Limit to request subsequent pages.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Find companies. List of companies matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'companies.logo.delete': {
		riskLevel: 'destructive',
		description: 'Remove a company logo for the supplied companyId.',
	},
	'companies.logo.download': {
		riskLevel: 'read',
		description: 'Get a company logo. Requested company logo.',
	},
	'companies.logo.update': {
		riskLevel: 'write',
		description: 'Add or update a company logo for the supplied companyId.',
	},
	'companies.notes.create': {
		riskLevel: 'write',
		description: 'Add a company note for the supplied companyId.',
	},
	'companies.notes.list': {
		riskLevel: 'read',
		description:
			'Get company notes. List of notes for the specified company. Set Offset and Limit to request subsequent pages.',
	},
	'companies.notetype.list': {
		riskLevel: 'read',
		description:
			'Get a list of company note types. List of company note types.',
	},
	'companies.placements.list': {
		riskLevel: 'read',
		description:
			'Get all approved and unapproved placements for a company. List of placements for the specified company.',
	},
	'companies.placements.listApproved': {
		riskLevel: 'read',
		description:
			'Get all approved placements for a company. List of approved placements for the specified company.',
	},
	'companies.requisitions.list': {
		riskLevel: 'read',
		description:
			'Get all requisitions for a company. List of requisitions for the specified company.',
	},
	'companies.skills.list': {
		riskLevel: 'read',
		description:
			'Get company skills. List of skills for the specified company.',
	},
	'companies.status.get': {
		riskLevel: 'read',
		description: 'Get a company status. Requested company status definition.',
	},
	'companies.status.list': {
		riskLevel: 'read',
		description:
			'Get a list of company status definitions. List of company status definitions.',
	},
	'companies.status.update': {
		riskLevel: 'destructive',
		description: 'Change the company status and add an optional note.',
	},
	'companies.submissions.list': {
		riskLevel: 'read',
		description:
			'Get all candidate submissions for a company. List of candidate submissions for the requested company.',
	},
	'companies.subsidiaries.list': {
		riskLevel: 'read',
		description:
			'Get all subsidiaries for a company. List of subsidiaries for the specified company.',
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Update an existing company. Company was successfully updated.',
	},
	'companies.userTasks.create': {
		riskLevel: 'write',
		description: 'Add a company user task for the supplied companyId.',
	},
	'companies.userTasks.get': {
		riskLevel: 'read',
		description: 'Get a company user task. Requested company user task.',
	},
	'companies.userTasks.update': {
		riskLevel: 'write',
		description:
			'Update a company user task. Company user task was successfully updated.',
	},
	'companies.workflows.create': {
		riskLevel: 'destructive',
		description: 'Add a company workflow. Add a company workflow.',
	},
	'companies.workflows.get': {
		riskLevel: 'read',
		description:
			'Get a company workflow and approvers. Get a company workflow.',
	},
	'companies.workflows.list': {
		riskLevel: 'read',
		description: 'Get all company workflows. List of company workflows.',
	},
	'companies.workflows.update': {
		riskLevel: 'destructive',
		description: 'Update a company workflow. Updated a company workflow.',
	},
	'contacts.activities.create': {
		riskLevel: 'write',
		description: 'Add a contact activity for the supplied contactId.',
	},
	'contacts.activities.get': {
		riskLevel: 'read',
		description: 'Get contact activities. List of contact activities.',
	},
	'contacts.activities.list': {
		riskLevel: 'read',
		description: 'Get a contact activity. Requested contact activity.',
	},
	'contacts.activities.listContactActivity': {
		riskLevel: 'read',
		description:
			'Find contact activities. List of contact activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get contact activity settings with details. Contact activity settings.',
	},
	'contacts.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all contact activity settings definitions. List of contact activity settings definitions.',
	},
	'contacts.attachmentcategory.list': {
		riskLevel: 'read',
		description:
			'Get all attachment categories. List of contact attachment categories.',
	},
	'contacts.attachments.create': {
		riskLevel: 'write',
		description: 'Add a single attachment for the supplied attach.',
	},
	'contacts.attachments.download': {
		riskLevel: 'read',
		description: 'Get an attachment. Requested contact attachment.',
	},
	'contacts.attachments.list': {
		riskLevel: 'read',
		description:
			'Find attachments. List of contact attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.attachments.update': {
		riskLevel: 'write',
		description: 'Update attachment details for the supplied attach.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description: 'Add a new contact in the connected JobAdder account.',
	},
	'contacts.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of contacts recently (last 14 days) deleted from JobAdder, allowing the management of referenced data for local privacy law compliance (e.g. GDPR).',
	},
	'contacts.events.list': {
		riskLevel: 'read',
		description:
			'Get all events. List of Events for the specified contact. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a Contact custom field. Requested contact custom field definition.',
	},
	'contacts.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get the list of Contact custom fields. List of contact custom field definitions.',
	},
	'contacts.fields.update': {
		riskLevel: 'write',
		description:
			'Modify custom field list values. Updated contact custom field definition.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get a contact. Requested contact details.',
	},
	'contacts.interviews.list': {
		riskLevel: 'read',
		description:
			'Get all Interviews. List of Interviews for the specified contact. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.jobs.list': {
		riskLevel: 'read',
		description:
			'Get all jobs for a contact. List of jobs for the specified contact.',
	},
	'contacts.jobs.listActive': {
		riskLevel: 'read',
		description:
			'Get all active/open jobs for a contact. List of active/open jobs for the specified contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Find contacts. List of contacts matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.notes.create': {
		riskLevel: 'write',
		description: 'Add a contact note for the supplied contactId.',
	},
	'contacts.notes.list': {
		riskLevel: 'read',
		description:
			'Get contact notes. List of notes for the specified contact. Set Offset and Limit to request subsequent pages.',
	},
	'contacts.notetype.list': {
		riskLevel: 'read',
		description:
			'Get a list of contact note types. List of contact note type definitions.',
	},
	'contacts.photo.delete': {
		riskLevel: 'destructive',
		description: 'Remove photo for the supplied contactId.',
	},
	'contacts.photo.download': {
		riskLevel: 'read',
		description: 'Get a contact photo. Requested contact photo.',
	},
	'contacts.photo.update': {
		riskLevel: 'write',
		description: 'Update a contact photo for the supplied contactId.',
	},
	'contacts.salutation.get': {
		riskLevel: 'read',
		description:
			'Get salutations (honorifics/titles). List of contact salutations.',
	},
	'contacts.skills.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a single category and all associated sub-categories and skills.',
	},
	'contacts.skills.deleteMany': {
		riskLevel: 'destructive',
		description: 'Remove skills. List of skills for the specified contact.',
	},
	'contacts.skills.list': {
		riskLevel: 'read',
		description:
			'Get contact skills. List of skills for the specified contact.',
	},
	'contacts.skills.update': {
		riskLevel: 'write',
		description: 'Update skills. List of skills for the specified contact.',
	},
	'contacts.status.get': {
		riskLevel: 'read',
		description:
			'Get a contact status definition. Requested contact status definition.',
	},
	'contacts.status.list': {
		riskLevel: 'read',
		description:
			'Get a list of contact status definitions. List of contact status definitions.',
	},
	'contacts.status.update': {
		riskLevel: 'destructive',
		description: 'Change the contact status and add an optional note.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing contact. Contact was successfully updated.',
	},
	'contacts.userTasks.create': {
		riskLevel: 'write',
		description: 'Add a contact user task for the supplied contactId.',
	},
	'contacts.userTasks.get': {
		riskLevel: 'read',
		description: 'Get a contact user task. Requested contact user task.',
	},
	'contacts.userTasks.update': {
		riskLevel: 'write',
		description:
			'Update a contact user task. Contact user task was successfully updated.',
	},
	'countries.list': {
		riskLevel: 'read',
		description: 'Find countries. List of countries.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create an event in the connected JobAdder account.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description: 'Delete an Event for the supplied eventId.',
	},
	'events.evaluations.getContact': {
		riskLevel: 'read',
		description:
			'Get a contact interview evaluation for event. Contact interview evaluation for event.',
	},
	'events.evaluations.getUser': {
		riskLevel: 'read',
		description:
			'Get an user interview evaluation for event. User interview evaluation for event.',
	},
	'events.evaluations.list': {
		riskLevel: 'read',
		description:
			'Get interview evaluations for event. List of interview evaluations for event.',
	},
	'events.evaluations.updateContact': {
		riskLevel: 'destructive',
		description:
			'Submit an contact interview evaluation for event. Contact interview evaluation for events.',
	},
	'events.evaluations.updateUser': {
		riskLevel: 'destructive',
		description:
			'Submit an user interview evaluation for event. User interview evaluation for event.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get an Event. Requested event.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Find events. List of events matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'events.subtypes.get': {
		riskLevel: 'read',
		description: 'Get Event Subtypes. Event Sub Types.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description: 'Update an event. Event was successfully updated.',
	},
	'floats.get': {
		riskLevel: 'read',
		description: 'Get a float. Requested candidate float details.',
	},
	'floats.list': {
		riskLevel: 'read',
		description:
			'Find floats. List of candidate floats matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Add a folder. Folder was successfully created.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get a folder. Requested folder details.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Find folders. List of folders matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'folders.updateMembers': {
		riskLevel: 'destructive',
		description:
			'Allows bulk adding or removing of entities (jobs, candidates, applications, placements, companies and contacts) for a specific folder.',
	},
	'interviews.delete': {
		riskLevel: 'destructive',
		description: 'Delete an interview for the supplied interviewId.',
	},
	'interviews.evaluations.getExternal': {
		riskLevel: 'read',
		description:
			'Get an external/contact interview evaluation. External/contact interview evaluation.',
	},
	'interviews.evaluations.getInternal': {
		riskLevel: 'read',
		description:
			'Get an internal/user interview evaluation. Internal/user interview evaluation.',
	},
	'interviews.evaluations.list': {
		riskLevel: 'read',
		description: 'Get interview evaluations. List of interview evaluations.',
	},
	'interviews.evaluations.updateExternal': {
		riskLevel: 'destructive',
		description:
			'Submit an external/contact interview evaluation. External/contact interview evaluation.',
	},
	'interviews.evaluations.updateInternal': {
		riskLevel: 'destructive',
		description:
			'Submit an internal/user interview evaluation. Internal/user interview evaluation.',
	},
	'interviews.get': {
		riskLevel: 'read',
		description: 'Get an interview. Requested interview details.',
	},
	'interviews.list': {
		riskLevel: 'read',
		description:
			'Find interviews. List of interviews matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'jobAds.applications.list': {
		riskLevel: 'read',
		description:
			'Get job applications. List of applications for the specified job ad. Set Offset and Limit to request subsequent pages.',
	},
	'jobAds.applications.listActive': {
		riskLevel: 'read',
		description:
			'Get active job applications. List of active applications for the specified job ad. Set Offset and Limit to request subsequent pages.',
	},
	'jobAds.create': {
		riskLevel: 'destructive',
		description: 'Add a draft job ad in the connected JobAdder account.',
	},
	'jobAds.get': {
		riskLevel: 'read',
		description: 'Get a job ad. Requested job ad details.',
	},
	'jobAds.list': {
		riskLevel: 'read',
		description:
			'Find job ads. List of job ads matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'jobAds.update': {
		riskLevel: 'destructive',
		description: 'Update a draft job ad for the supplied adId.',
	},
	'jobs.activities.create': {
		riskLevel: 'write',
		description: 'Add a job activity for the supplied jobId.',
	},
	'jobs.activities.get': {
		riskLevel: 'read',
		description: 'Get job activities. List of job activities.',
	},
	'jobs.activities.list': {
		riskLevel: 'read',
		description: 'Get a job activity. Requested job activity.',
	},
	'jobs.activities.listJobOrderActivity': {
		riskLevel: 'read',
		description:
			'Find job activities. List of job activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get job activity setting with details. Job activity settings.',
	},
	'jobs.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all job activity settings definitions. List of job activity settings definitions.',
	},
	'jobs.applications.createMany': {
		riskLevel: 'write',
		description: 'Add candidates to a job for the supplied jobId.',
	},
	'jobs.applications.createSubmit': {
		riskLevel: 'destructive',
		description: 'Submit a candidate to an evergreen job. Job application.',
	},
	'jobs.applications.list': {
		riskLevel: 'read',
		description:
			'Get job applications. List of applications for the specified job. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.applications.listActive': {
		riskLevel: 'read',
		description:
			'Get active job applications. List of active applications for the specified job. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.attachmentcategory.list': {
		riskLevel: 'read',
		description:
			'Get all attachment categories. List of job attachment categories.',
	},
	'jobs.attachments.create': {
		riskLevel: 'write',
		description: 'Add a single attachment for the supplied attach.',
	},
	'jobs.attachments.download': {
		riskLevel: 'read',
		description:
			'Get a job attachment.<br />Setting the Accept header will attempt a file conversion.',
	},
	'jobs.attachments.list': {
		riskLevel: 'read',
		description:
			'Find attachments. List of job attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.attachments.update': {
		riskLevel: 'write',
		description: 'Update attachment details for the supplied attach.',
	},
	'jobs.create': {
		riskLevel: 'write',
		description: 'Add a job in the connected JobAdder account.',
	},
	'jobs.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of jobs recently (last 14 days) deleted from JobAdder.',
	},
	'jobs.fields.getCustom': {
		riskLevel: 'read',
		description: 'Get a custom field. Requested job custom field definition.',
	},
	'jobs.fields.listCustom': {
		riskLevel: 'read',
		description: 'Get all custom fields. List of job custom field definitions.',
	},
	'jobs.fields.update': {
		riskLevel: 'write',
		description:
			'Modify custom field list values. Updated job custom field definition.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get a job. Requested job details.',
	},
	'jobs.invoices.get': {
		riskLevel: 'read',
		description: 'Get job invoices. List of job invoices.',
	},
	'jobs.invoices.list': {
		riskLevel: 'read',
		description: 'Get a job invoice. Requested job invoice.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Find jobs. List of jobs matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.notes.create': {
		riskLevel: 'write',
		description: 'Add a note for the supplied jobId.',
	},
	'jobs.notes.list': {
		riskLevel: 'read',
		description:
			'Get job notes. List of notes for the specified job. Set Offset and Limit to request subsequent pages.',
	},
	'jobs.notetype.list': {
		riskLevel: 'read',
		description: 'Get all note types. List of note type definitions.',
	},
	'jobs.placements.list': {
		riskLevel: 'read',
		description:
			'Get all placements. List of placements for the specified job.',
	},
	'jobs.placements.listApproved': {
		riskLevel: 'read',
		description:
			'Get approved placements. List of approved placements for the specified job.',
	},
	'jobs.rateCard.create': {
		riskLevel: 'destructive',
		description:
			'Applicable to RateCalc generated RateCardID for Astute Payroll.',
	},
	'jobs.rateCard.delete': {
		riskLevel: 'destructive',
		description:
			'Applicable to RateCalc generated RateCardID for Astute Payroll.',
	},
	'jobs.rateCard.get': {
		riskLevel: 'read',
		description:
			'Applicable to RateCalc generated RateCardID for Astute Payroll.',
	},
	'jobs.rateCard.update': {
		riskLevel: 'destructive',
		description:
			'Applicable to RateCalc generated RateCardID for Astute Payroll.',
	},
	'jobs.source.get': {
		riskLevel: 'read',
		description: 'Get all job sources. List of job sources.',
	},
	'jobs.status.get': {
		riskLevel: 'read',
		description: 'Get a status definition. Requested job status definition.',
	},
	'jobs.status.list': {
		riskLevel: 'read',
		description: 'Get all status definitions. List of job status definitions.',
	},
	'jobs.status.update': {
		riskLevel: 'destructive',
		description: 'Change the job status and add an optional note.',
	},
	'jobs.submissions.list': {
		riskLevel: 'read',
		description:
			'Get all submissions. List of candidate submissions for the requested job.',
	},
	'jobs.update': {
		riskLevel: 'write',
		description: 'Update a job. Job was successfully updated.',
	},
	'jobs.userTasks.create': {
		riskLevel: 'write',
		description: 'Add a job user task for the supplied jobId.',
	},
	'jobs.userTasks.get': {
		riskLevel: 'read',
		description: 'Get a job user task. Requested job user task.',
	},
	'jobs.userTasks.update': {
		riskLevel: 'write',
		description:
			'Update a job user task. Job user task was successfully updated.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'Find locations. List of locations.',
	},
	'notes.attachments.create': {
		riskLevel: 'write',
		description:
			'The file can be submitted either as multipart/form-data with a single part containing only the file, or as binary data.',
	},
	'notes.attachments.download': {
		riskLevel: 'read',
		description: 'Get a note attachment. Requested note attachment.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Add a note in the connected JobAdder account.',
	},
	'notes.get': {
		riskLevel: 'read',
		description: 'Get a note. Requested note details.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Find notes. List of notes matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a note for the supplied noteId.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Add an opportunity. Requested opportunity details.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Get an opportunity. Requested opportunity details.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'Find opportunities. List of opportunity matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'opportunities.notes.create': {
		riskLevel: 'write',
		description: 'Add an opportunity note. Requested opportunity note.',
	},
	'opportunities.notes.list': {
		riskLevel: 'read',
		description:
			'Get opportunity notes. List of opportunity note. Set Offset and Limit to request subsequent pages.',
	},
	'opportunities.stages.get': {
		riskLevel: 'read',
		description: 'Get all stages. List of stages.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update an opportunity. Requested opportunity details.',
	},
	'placements.activities.create': {
		riskLevel: 'destructive',
		description: 'Add a placement activity for the supplied placementId.',
	},
	'placements.activities.get': {
		riskLevel: 'read',
		description: 'Get placement activities. List of placement activities.',
	},
	'placements.activities.list': {
		riskLevel: 'read',
		description: 'Get a placement activity. Requested placement activity.',
	},
	'placements.activities.listPlacementActivity': {
		riskLevel: 'read',
		description:
			'Find placement activities. List of placement activities matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'placements.activitysettings.get': {
		riskLevel: 'read',
		description:
			'Get placement activity settings with details. Placement activity settings.',
	},
	'placements.activitysettings.list': {
		riskLevel: 'read',
		description:
			'Get all placement activity settings definitions. List of Placement activity settings definitions.',
	},
	'placements.attachmentcategory.list': {
		riskLevel: 'read',
		description:
			'Get all attachment categories. List of placement attachment categories.',
	},
	'placements.attachments.create': {
		riskLevel: 'destructive',
		description: 'Add a single attachment for the supplied attach.',
	},
	'placements.attachments.download': {
		riskLevel: 'read',
		description:
			'Get a placement attachment.<br />Setting the Accept header will attempt a file conversion.',
	},
	'placements.attachments.list': {
		riskLevel: 'read',
		description:
			'Find attachments. List of placement attachments matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'placements.attachments.update': {
		riskLevel: 'destructive',
		description: 'Update attachment details for the supplied attach.',
	},
	'placements.awards.get': {
		riskLevel: 'read',
		description: 'Get all awards. List of placement award definitions.',
	},
	'placements.billingterms.get': {
		riskLevel: 'read',
		description:
			'Get all billing terms. List of placement billing terms definitions.',
	},
	'placements.deleted.get': {
		riskLevel: 'read',
		description:
			'Provides a list of placements recently (last 14 days) deleted from JobAdder.',
	},
	'placements.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a custom field. Requested placement custom field definition.',
	},
	'placements.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get all custom fields. List of placement custom field definitions.',
	},
	'placements.fields.update': {
		riskLevel: 'destructive',
		description:
			'Modify custom field list values. Updated placement custom field definition.',
	},
	'placements.get': {
		riskLevel: 'read',
		description: 'Get a placement. Requested placement details.',
	},
	'placements.industrycodes.get': {
		riskLevel: 'read',
		description:
			'Get all industry codes. List of placement industry code definitions.',
	},
	'placements.list': {
		riskLevel: 'read',
		description:
			'Find placements. List of placements matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'placements.notes.create': {
		riskLevel: 'destructive',
		description: 'Add a note for the supplied placementId.',
	},
	'placements.notes.list': {
		riskLevel: 'read',
		description:
			'Get placement notes. List of notes for the specified placement. Set Offset and Limit to request subsequent pages.',
	},
	'placements.notetype.list': {
		riskLevel: 'read',
		description: 'Get all note types. List of placement note type definitions.',
	},
	'placements.paymenttypes.get': {
		riskLevel: 'read',
		description:
			'Get all payment types. List of placement payment type definitions.',
	},
	'placements.status.get': {
		riskLevel: 'read',
		description:
			'Get a status definition. Requested placement status definition.',
	},
	'placements.status.list': {
		riskLevel: 'read',
		description:
			'Get all status definitions. List of placement status definitions.',
	},
	'placements.status.update': {
		riskLevel: 'destructive',
		description: 'Change the placement status and add an optional note.',
	},
	'placements.timesheets.list': {
		riskLevel: 'read',
		description:
			'Get timesheets. List of timesheets for the specified placement.',
	},
	'placements.update': {
		riskLevel: 'destructive',
		description: 'Update a placement. Placement was successfully updated.',
	},
	'placements.userTasks.create': {
		riskLevel: 'destructive',
		description: 'Add a placement user task for the supplied placementId.',
	},
	'placements.userTasks.get': {
		riskLevel: 'read',
		description: 'Get a placement user task. Requested placement user task.',
	},
	'placements.userTasks.update': {
		riskLevel: 'destructive',
		description:
			'Update a placement user task. Placement user task was successfully updated.',
	},
	'requisitions.approve.update': {
		riskLevel: 'destructive',
		description: 'Approve a requisition for the supplied requisitionId.',
	},
	'requisitions.attachments.create': {
		riskLevel: 'destructive',
		description: 'Add an attachment for the supplied attachmentType.',
	},
	'requisitions.attachments.delete': {
		riskLevel: 'destructive',
		description: 'Remove an attachment for the supplied attachmentId.',
	},
	'requisitions.attachments.download': {
		riskLevel: 'read',
		description: 'Get an attachment. Requested requisition attachment.',
	},
	'requisitions.attachments.list': {
		riskLevel: 'read',
		description: 'Get all attachments. List of requisition attachments.',
	},
	'requisitions.create': {
		riskLevel: 'destructive',
		description: 'Add a requisition in the connected JobAdder account.',
	},
	'requisitions.delete': {
		riskLevel: 'destructive',
		description: 'Remove a requisition for the supplied requisitionId.',
	},
	'requisitions.fields.getCustom': {
		riskLevel: 'read',
		description:
			'Get a custom field. Requested requisition custom field definition.',
	},
	'requisitions.fields.listCustom': {
		riskLevel: 'read',
		description:
			'Get all custom fields. List of requisition custom field definitions.',
	},
	'requisitions.forms.list': {
		riskLevel: 'read',
		description:
			'Get all requisition forms and fields. List of requisition forms and fields.',
	},
	'requisitions.get': {
		riskLevel: 'read',
		description: 'Get a requisition. Requested requisition details.',
	},
	'requisitions.history.get': {
		riskLevel: 'read',
		description:
			'Get approval history. Requested requisition approval history. Set Offset and Limit to request subsequent pages.',
	},
	'requisitions.list': {
		riskLevel: 'read',
		description:
			'Find requisitions. List of requisitions matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'requisitions.notes.create': {
		riskLevel: 'destructive',
		description: 'Add a requisition note for the supplied requisitionId.',
	},
	'requisitions.notes.list': {
		riskLevel: 'read',
		description:
			'Get requisition notes. List of notes for the specified requisition. Set Offset and Limit to request subsequent pages.',
	},
	'requisitions.reject.update': {
		riskLevel: 'destructive',
		description: 'Reject a requisition for the supplied requisitionId.',
	},
	'requisitions.submit.update': {
		riskLevel: 'destructive',
		description:
			'Submit a requisition for approval for the supplied requisitionId.',
	},
	'requisitions.update': {
		riskLevel: 'destructive',
		description: 'Update a requisition for the supplied requisitionId.',
	},
	'search.emailaddress.list': {
		riskLevel: 'read',
		description: 'Find candidates, contacts or users by email address.',
	},
	'search.phonenumber.list': {
		riskLevel: 'read',
		description:
			'Find candidates, contacts, companies or users by phone number. Use `exact=true` to only perform exact E.164 matching.',
	},
	'submissions.get': {
		riskLevel: 'read',
		description: 'Get a submission. Requested candidate submission details.',
	},
	'submissions.list': {
		riskLevel: 'read',
		description:
			'Find submissions. List of candidate submissions matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'userGroups.get': {
		riskLevel: 'read',
		description: 'Get a group. Requested user group details.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description:
			'Find groups. List of user groups matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'userGroups.users.list': {
		riskLevel: 'read',
		description:
			'Get users. List of users belonging to the specified user group.',
	},
	'userOffices.get': {
		riskLevel: 'read',
		description: 'Get a user office. Requested user office details.',
	},
	'userOffices.list': {
		riskLevel: 'read',
		description:
			'Find user offices. List of user offices matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'userOffices.users.list': {
		riskLevel: 'read',
		description: 'Get users. List of users belonging to the specified office.',
	},
	'userTasks.complete.update': {
		riskLevel: 'write',
		description: 'Mark user task as complete for the supplied taskId.',
	},
	'userTasks.create': {
		riskLevel: 'write',
		description: 'Create a user task in the connected JobAdder account.',
	},
	'userTasks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a user task for the supplied taskId.',
	},
	'userTasks.get': {
		riskLevel: 'read',
		description: 'Get a user task. Requested user task.',
	},
	'userTasks.incomplete.update': {
		riskLevel: 'write',
		description: 'Mark user task as incomplete for the supplied taskId.',
	},
	'userTasks.list': {
		riskLevel: 'read',
		description:
			'Find user tasks. List of user tasks matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'userTasks.update': {
		riskLevel: 'write',
		description: 'Update a user task. User task was successfully updated.',
	},
	'users.current.get': {
		riskLevel: 'read',
		description: 'Get the current user. Current user details.',
	},
	'users.events.list': {
		riskLevel: 'read',
		description:
			'Get all Events. List of events for the specified user. Set Offset and Limit to request subsequent pages.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a user. Requested user details.',
	},
	'users.interviews.list': {
		riskLevel: 'read',
		description:
			'Get all Interviews. List of interviews for the specified user. Set Offset and Limit to request subsequent pages.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Find users. List of users matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'users.photo.download': {
		riskLevel: 'read',
		description: 'Get a user photo. Requested user photo.',
	},
	'users.userGroups.list': {
		riskLevel: 'read',
		description:
			'Get user groups. List of user groups that the specified user belongs to.',
	},
	'users.userTasks.list': {
		riskLevel: 'read',
		description:
			'Find user tasks. List of user tasks matching the specified criteria. Set Offset and Limit to request subsequent pages.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Add a new webhook in the connected JobAdder account.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook for the supplied webhookId.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook. Requested webhook details.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Find webhooks. List of webhooks.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing webhook. Webhook was successfully updated.',
	},
	'worktypes.list': {
		riskLevel: 'read',
		description: 'Find work types. List of work types.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jobadderEndpointsNested>;
