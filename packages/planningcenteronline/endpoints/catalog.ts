// Generated with endpoints/operation-types.ts from Planning Center's public route tables:
// one entry per operation in planningcenteronline-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { planningcenteronlineSchemaEntry } from './openapi-schema';
import { createPlanningCenterOnlineOperation as op } from './operations';

export const planningcenteronlineEndpointsNested = {
	api: {
		organization: {
			get: op('api.organization.get'),
			list: op('api.organization.list'),
		},
	},
	calendar: {
		event: {
			get: op('calendar.event.get'),
			list: op('calendar.event.list'),
		},
		eventInstance: {
			get: op('calendar.eventInstance.get'),
			list: op('calendar.eventInstance.list'),
		},
		eventResourceRequest: {
			get: op('calendar.eventResourceRequest.get'),
			list: op('calendar.eventResourceRequest.list'),
		},
		resource: {
			create: op('calendar.resource.create'),
			delete: op('calendar.resource.delete'),
			get: op('calendar.resource.get'),
			list: op('calendar.resource.list'),
			update: op('calendar.resource.update'),
		},
		roomSetup: {
			get: op('calendar.roomSetup.get'),
			list: op('calendar.roomSetup.list'),
		},
	},
	checkIns: {
		checkIn: {
			get: op('checkIns.checkIn.get'),
			list: op('checkIns.checkIn.list'),
		},
		checkInGroup: {
			get: op('checkIns.checkInGroup.get'),
			list: op('checkIns.checkInGroup.list'),
		},
		event: {
			get: op('checkIns.event.get'),
			list: op('checkIns.event.list'),
		},
		eventPeriod: {
			get: op('checkIns.eventPeriod.get'),
			list: op('checkIns.eventPeriod.list'),
		},
		eventTime: {
			get: op('checkIns.eventTime.get'),
			list: op('checkIns.eventTime.list'),
		},
		location: {
			get: op('checkIns.location.get'),
			list: op('checkIns.location.list'),
		},
		station: {
			get: op('checkIns.station.get'),
			list: op('checkIns.station.list'),
		},
	},
	current: {
		organization: {
			get: op('current.organization.get'),
			list: op('current.organization.list'),
		},
		person: {
			get: op('current.person.get'),
			list: op('current.person.list'),
		},
	},
	giving: {
		batch: {
			get: op('giving.batch.get'),
			list: op('giving.batch.list'),
		},
		batchGroup: {
			get: op('giving.batchGroup.get'),
			list: op('giving.batchGroup.list'),
		},
		campus: {
			get: op('giving.campus.get'),
			list: op('giving.campus.list'),
		},
		donation: {
			get: op('giving.donation.get'),
			list: op('giving.donation.list'),
		},
		donorSummary: {
			list: op('giving.donorSummary.list'),
		},
		fund: {
			get: op('giving.fund.get'),
			list: op('giving.fund.list'),
		},
		pledge: {
			get: op('giving.pledge.get'),
			list: op('giving.pledge.list'),
		},
		pledgeCampaign: {
			get: op('giving.pledgeCampaign.get'),
			list: op('giving.pledgeCampaign.list'),
		},
		recurringDonation: {
			get: op('giving.recurringDonation.get'),
			list: op('giving.recurringDonation.list'),
		},
	},
	groups: {
		event: {
			get: op('groups.event.get'),
			list: op('groups.event.list'),
		},
		group: {
			get: op('groups.group.get'),
			list: op('groups.group.list'),
			update: op('groups.group.update'),
		},
		groupType: {
			get: op('groups.groupType.get'),
			list: op('groups.groupType.list'),
		},
		location: {
			get: op('groups.location.get'),
			list: op('groups.location.list'),
		},
		membership: {
			create: op('groups.membership.create'),
			delete: op('groups.membership.delete'),
			get: op('groups.membership.get'),
			list: op('groups.membership.list'),
			update: op('groups.membership.update'),
		},
		person: {
			get: op('groups.person.get'),
			list: op('groups.person.list'),
		},
		tag: {
			get: op('groups.tag.get'),
			list: op('groups.tag.list'),
		},
		tagGroup: {
			get: op('groups.tagGroup.get'),
			list: op('groups.tagGroup.list'),
		},
	},
	people: {
		address: {
			create: op('people.address.create'),
			delete: op('people.address.delete'),
			get: op('people.address.get'),
			list: op('people.address.list'),
			update: op('people.address.update'),
		},
		campus: {
			create: op('people.campus.create'),
			delete: op('people.campus.delete'),
			get: op('people.campus.get'),
			list: op('people.campus.list'),
			update: op('people.campus.update'),
		},
		email: {
			create: op('people.email.create'),
			delete: op('people.email.delete'),
			get: op('people.email.get'),
			list: op('people.email.list'),
			update: op('people.email.update'),
		},
		household: {
			create: op('people.household.create'),
			delete: op('people.household.delete'),
			get: op('people.household.get'),
			list: op('people.household.list'),
			update: op('people.household.update'),
		},
		list: {
			get: op('people.list.get'),
			list: op('people.list.list'),
		},
		note: {
			create: op('people.note.create'),
			delete: op('people.note.delete'),
			get: op('people.note.get'),
			list: op('people.note.list'),
			update: op('people.note.update'),
		},
		noteCategory: {
			create: op('people.noteCategory.create'),
			delete: op('people.noteCategory.delete'),
			get: op('people.noteCategory.get'),
			list: op('people.noteCategory.list'),
			update: op('people.noteCategory.update'),
		},
		organization: {
			get: op('people.organization.get'),
			list: op('people.organization.list'),
		},
		person: {
			create: op('people.person.create'),
			delete: op('people.person.delete'),
			get: op('people.person.get'),
			list: op('people.person.list'),
			update: op('people.person.update'),
		},
		phoneNumber: {
			create: op('people.phoneNumber.create'),
			delete: op('people.phoneNumber.delete'),
			get: op('people.phoneNumber.get'),
			list: op('people.phoneNumber.list'),
			update: op('people.phoneNumber.update'),
		},
		workflow: {
			create: op('people.workflow.create'),
			delete: op('people.workflow.delete'),
			get: op('people.workflow.get'),
			list: op('people.workflow.list'),
			update: op('people.workflow.update'),
		},
		workflowCard: {
			create: op('people.workflowCard.create'),
			delete: op('people.workflowCard.delete'),
			get: op('people.workflowCard.get'),
			list: op('people.workflowCard.list'),
			update: op('people.workflowCard.update'),
		},
	},
	publishing: {
		channel: {
			create: op('publishing.channel.create'),
			delete: op('publishing.channel.delete'),
			get: op('publishing.channel.get'),
			list: op('publishing.channel.list'),
			update: op('publishing.channel.update'),
		},
		episode: {
			create: op('publishing.episode.create'),
			delete: op('publishing.episode.delete'),
			get: op('publishing.episode.get'),
			list: op('publishing.episode.list'),
			update: op('publishing.episode.update'),
		},
		series: {
			create: op('publishing.series.create'),
			delete: op('publishing.series.delete'),
			get: op('publishing.series.get'),
			list: op('publishing.series.list'),
			update: op('publishing.series.update'),
		},
		speaker: {
			get: op('publishing.speaker.get'),
			list: op('publishing.speaker.list'),
		},
	},
	registrations: {
		attendee: {
			get: op('registrations.attendee.get'),
			list: op('registrations.attendee.list'),
		},
		category: {
			get: op('registrations.category.get'),
			list: op('registrations.category.list'),
		},
		registration: {
			get: op('registrations.registration.get'),
			list: op('registrations.registration.list'),
		},
		selectionType: {
			get: op('registrations.selectionType.get'),
			list: op('registrations.selectionType.list'),
		},
		signup: {
			get: op('registrations.signup.get'),
			list: op('registrations.signup.list'),
		},
	},
	services: {
		arrangement: {
			create: op('services.arrangement.create'),
			delete: op('services.arrangement.delete'),
			get: op('services.arrangement.get'),
			list: op('services.arrangement.list'),
			update: op('services.arrangement.update'),
		},
		attachment: {
			create: op('services.attachment.create'),
			delete: op('services.attachment.delete'),
			get: op('services.attachment.get'),
			list: op('services.attachment.list'),
			update: op('services.attachment.update'),
		},
		folder: {
			create: op('services.folder.create'),
			delete: op('services.folder.delete'),
			get: op('services.folder.get'),
			list: op('services.folder.list'),
			update: op('services.folder.update'),
		},
		item: {
			create: op('services.item.create'),
			delete: op('services.item.delete'),
			get: op('services.item.get'),
			list: op('services.item.list'),
			update: op('services.item.update'),
		},
		itemNote: {
			create: op('services.itemNote.create'),
			delete: op('services.itemNote.delete'),
			get: op('services.itemNote.get'),
			list: op('services.itemNote.list'),
			update: op('services.itemNote.update'),
		},
		plan: {
			create: op('services.plan.create'),
			delete: op('services.plan.delete'),
			get: op('services.plan.get'),
			list: op('services.plan.list'),
			update: op('services.plan.update'),
		},
		planNote: {
			create: op('services.planNote.create'),
			delete: op('services.planNote.delete'),
			get: op('services.planNote.get'),
			list: op('services.planNote.list'),
			update: op('services.planNote.update'),
		},
		planTime: {
			create: op('services.planTime.create'),
			delete: op('services.planTime.delete'),
			get: op('services.planTime.get'),
			list: op('services.planTime.list'),
			update: op('services.planTime.update'),
		},
		serviceType: {
			create: op('services.serviceType.create'),
			delete: op('services.serviceType.delete'),
			get: op('services.serviceType.get'),
			list: op('services.serviceType.list'),
			update: op('services.serviceType.update'),
		},
		song: {
			create: op('services.song.create'),
			delete: op('services.song.delete'),
			get: op('services.song.get'),
			list: op('services.song.list'),
			update: op('services.song.update'),
		},
		team: {
			create: op('services.team.create'),
			get: op('services.team.get'),
			list: op('services.team.list'),
		},
		teamPosition: {
			get: op('services.teamPosition.get'),
			list: op('services.teamPosition.list'),
		},
	},
	webhooks: {
		availableEvent: {
			list: op('webhooks.availableEvent.list'),
		},
		event: {
			get: op('webhooks.event.get'),
			list: op('webhooks.event.list'),
		},
		organization: {
			get: op('webhooks.organization.get'),
			list: op('webhooks.organization.list'),
		},
		webhookSubscription: {
			create: op('webhooks.webhookSubscription.create'),
			delete: op('webhooks.webhookSubscription.delete'),
			get: op('webhooks.webhookSubscription.get'),
			list: op('webhooks.webhookSubscription.list'),
			update: op('webhooks.webhookSubscription.update'),
		},
	},
} as const;

export const planningcenteronlineEndpointSchemas = {
	'api.organization.get': planningcenteronlineSchemaEntry(
		'api.organization.get',
	),
	'api.organization.list': planningcenteronlineSchemaEntry(
		'api.organization.list',
	),
	'calendar.event.get': planningcenteronlineSchemaEntry('calendar.event.get'),
	'calendar.event.list': planningcenteronlineSchemaEntry('calendar.event.list'),
	'calendar.eventInstance.get': planningcenteronlineSchemaEntry(
		'calendar.eventInstance.get',
	),
	'calendar.eventInstance.list': planningcenteronlineSchemaEntry(
		'calendar.eventInstance.list',
	),
	'calendar.eventResourceRequest.get': planningcenteronlineSchemaEntry(
		'calendar.eventResourceRequest.get',
	),
	'calendar.eventResourceRequest.list': planningcenteronlineSchemaEntry(
		'calendar.eventResourceRequest.list',
	),
	'calendar.resource.create': planningcenteronlineSchemaEntry(
		'calendar.resource.create',
	),
	'calendar.resource.delete': planningcenteronlineSchemaEntry(
		'calendar.resource.delete',
	),
	'calendar.resource.get': planningcenteronlineSchemaEntry(
		'calendar.resource.get',
	),
	'calendar.resource.list': planningcenteronlineSchemaEntry(
		'calendar.resource.list',
	),
	'calendar.resource.update': planningcenteronlineSchemaEntry(
		'calendar.resource.update',
	),
	'calendar.roomSetup.get': planningcenteronlineSchemaEntry(
		'calendar.roomSetup.get',
	),
	'calendar.roomSetup.list': planningcenteronlineSchemaEntry(
		'calendar.roomSetup.list',
	),
	'checkIns.checkIn.get': planningcenteronlineSchemaEntry(
		'checkIns.checkIn.get',
	),
	'checkIns.checkIn.list': planningcenteronlineSchemaEntry(
		'checkIns.checkIn.list',
	),
	'checkIns.checkInGroup.get': planningcenteronlineSchemaEntry(
		'checkIns.checkInGroup.get',
	),
	'checkIns.checkInGroup.list': planningcenteronlineSchemaEntry(
		'checkIns.checkInGroup.list',
	),
	'checkIns.event.get': planningcenteronlineSchemaEntry('checkIns.event.get'),
	'checkIns.event.list': planningcenteronlineSchemaEntry('checkIns.event.list'),
	'checkIns.eventPeriod.get': planningcenteronlineSchemaEntry(
		'checkIns.eventPeriod.get',
	),
	'checkIns.eventPeriod.list': planningcenteronlineSchemaEntry(
		'checkIns.eventPeriod.list',
	),
	'checkIns.eventTime.get': planningcenteronlineSchemaEntry(
		'checkIns.eventTime.get',
	),
	'checkIns.eventTime.list': planningcenteronlineSchemaEntry(
		'checkIns.eventTime.list',
	),
	'checkIns.location.get': planningcenteronlineSchemaEntry(
		'checkIns.location.get',
	),
	'checkIns.location.list': planningcenteronlineSchemaEntry(
		'checkIns.location.list',
	),
	'checkIns.station.get': planningcenteronlineSchemaEntry(
		'checkIns.station.get',
	),
	'checkIns.station.list': planningcenteronlineSchemaEntry(
		'checkIns.station.list',
	),
	'current.organization.get': planningcenteronlineSchemaEntry(
		'current.organization.get',
	),
	'current.organization.list': planningcenteronlineSchemaEntry(
		'current.organization.list',
	),
	'current.person.get': planningcenteronlineSchemaEntry('current.person.get'),
	'current.person.list': planningcenteronlineSchemaEntry('current.person.list'),
	'giving.batch.get': planningcenteronlineSchemaEntry('giving.batch.get'),
	'giving.batch.list': planningcenteronlineSchemaEntry('giving.batch.list'),
	'giving.batchGroup.get': planningcenteronlineSchemaEntry(
		'giving.batchGroup.get',
	),
	'giving.batchGroup.list': planningcenteronlineSchemaEntry(
		'giving.batchGroup.list',
	),
	'giving.campus.get': planningcenteronlineSchemaEntry('giving.campus.get'),
	'giving.campus.list': planningcenteronlineSchemaEntry('giving.campus.list'),
	'giving.donation.get': planningcenteronlineSchemaEntry('giving.donation.get'),
	'giving.donation.list': planningcenteronlineSchemaEntry(
		'giving.donation.list',
	),
	'giving.donorSummary.list': planningcenteronlineSchemaEntry(
		'giving.donorSummary.list',
	),
	'giving.fund.get': planningcenteronlineSchemaEntry('giving.fund.get'),
	'giving.fund.list': planningcenteronlineSchemaEntry('giving.fund.list'),
	'giving.pledge.get': planningcenteronlineSchemaEntry('giving.pledge.get'),
	'giving.pledge.list': planningcenteronlineSchemaEntry('giving.pledge.list'),
	'giving.pledgeCampaign.get': planningcenteronlineSchemaEntry(
		'giving.pledgeCampaign.get',
	),
	'giving.pledgeCampaign.list': planningcenteronlineSchemaEntry(
		'giving.pledgeCampaign.list',
	),
	'giving.recurringDonation.get': planningcenteronlineSchemaEntry(
		'giving.recurringDonation.get',
	),
	'giving.recurringDonation.list': planningcenteronlineSchemaEntry(
		'giving.recurringDonation.list',
	),
	'groups.event.get': planningcenteronlineSchemaEntry('groups.event.get'),
	'groups.event.list': planningcenteronlineSchemaEntry('groups.event.list'),
	'groups.group.get': planningcenteronlineSchemaEntry('groups.group.get'),
	'groups.group.list': planningcenteronlineSchemaEntry('groups.group.list'),
	'groups.group.update': planningcenteronlineSchemaEntry('groups.group.update'),
	'groups.groupType.get': planningcenteronlineSchemaEntry(
		'groups.groupType.get',
	),
	'groups.groupType.list': planningcenteronlineSchemaEntry(
		'groups.groupType.list',
	),
	'groups.location.get': planningcenteronlineSchemaEntry('groups.location.get'),
	'groups.location.list': planningcenteronlineSchemaEntry(
		'groups.location.list',
	),
	'groups.membership.create': planningcenteronlineSchemaEntry(
		'groups.membership.create',
	),
	'groups.membership.delete': planningcenteronlineSchemaEntry(
		'groups.membership.delete',
	),
	'groups.membership.get': planningcenteronlineSchemaEntry(
		'groups.membership.get',
	),
	'groups.membership.list': planningcenteronlineSchemaEntry(
		'groups.membership.list',
	),
	'groups.membership.update': planningcenteronlineSchemaEntry(
		'groups.membership.update',
	),
	'groups.person.get': planningcenteronlineSchemaEntry('groups.person.get'),
	'groups.person.list': planningcenteronlineSchemaEntry('groups.person.list'),
	'groups.tag.get': planningcenteronlineSchemaEntry('groups.tag.get'),
	'groups.tag.list': planningcenteronlineSchemaEntry('groups.tag.list'),
	'groups.tagGroup.get': planningcenteronlineSchemaEntry('groups.tagGroup.get'),
	'groups.tagGroup.list': planningcenteronlineSchemaEntry(
		'groups.tagGroup.list',
	),
	'people.address.create': planningcenteronlineSchemaEntry(
		'people.address.create',
	),
	'people.address.delete': planningcenteronlineSchemaEntry(
		'people.address.delete',
	),
	'people.address.get': planningcenteronlineSchemaEntry('people.address.get'),
	'people.address.list': planningcenteronlineSchemaEntry('people.address.list'),
	'people.address.update': planningcenteronlineSchemaEntry(
		'people.address.update',
	),
	'people.campus.create': planningcenteronlineSchemaEntry(
		'people.campus.create',
	),
	'people.campus.delete': planningcenteronlineSchemaEntry(
		'people.campus.delete',
	),
	'people.campus.get': planningcenteronlineSchemaEntry('people.campus.get'),
	'people.campus.list': planningcenteronlineSchemaEntry('people.campus.list'),
	'people.campus.update': planningcenteronlineSchemaEntry(
		'people.campus.update',
	),
	'people.email.create': planningcenteronlineSchemaEntry('people.email.create'),
	'people.email.delete': planningcenteronlineSchemaEntry('people.email.delete'),
	'people.email.get': planningcenteronlineSchemaEntry('people.email.get'),
	'people.email.list': planningcenteronlineSchemaEntry('people.email.list'),
	'people.email.update': planningcenteronlineSchemaEntry('people.email.update'),
	'people.household.create': planningcenteronlineSchemaEntry(
		'people.household.create',
	),
	'people.household.delete': planningcenteronlineSchemaEntry(
		'people.household.delete',
	),
	'people.household.get': planningcenteronlineSchemaEntry(
		'people.household.get',
	),
	'people.household.list': planningcenteronlineSchemaEntry(
		'people.household.list',
	),
	'people.household.update': planningcenteronlineSchemaEntry(
		'people.household.update',
	),
	'people.list.get': planningcenteronlineSchemaEntry('people.list.get'),
	'people.list.list': planningcenteronlineSchemaEntry('people.list.list'),
	'people.note.create': planningcenteronlineSchemaEntry('people.note.create'),
	'people.note.delete': planningcenteronlineSchemaEntry('people.note.delete'),
	'people.note.get': planningcenteronlineSchemaEntry('people.note.get'),
	'people.note.list': planningcenteronlineSchemaEntry('people.note.list'),
	'people.note.update': planningcenteronlineSchemaEntry('people.note.update'),
	'people.noteCategory.create': planningcenteronlineSchemaEntry(
		'people.noteCategory.create',
	),
	'people.noteCategory.delete': planningcenteronlineSchemaEntry(
		'people.noteCategory.delete',
	),
	'people.noteCategory.get': planningcenteronlineSchemaEntry(
		'people.noteCategory.get',
	),
	'people.noteCategory.list': planningcenteronlineSchemaEntry(
		'people.noteCategory.list',
	),
	'people.noteCategory.update': planningcenteronlineSchemaEntry(
		'people.noteCategory.update',
	),
	'people.organization.get': planningcenteronlineSchemaEntry(
		'people.organization.get',
	),
	'people.organization.list': planningcenteronlineSchemaEntry(
		'people.organization.list',
	),
	'people.person.create': planningcenteronlineSchemaEntry(
		'people.person.create',
	),
	'people.person.delete': planningcenteronlineSchemaEntry(
		'people.person.delete',
	),
	'people.person.get': planningcenteronlineSchemaEntry('people.person.get'),
	'people.person.list': planningcenteronlineSchemaEntry('people.person.list'),
	'people.person.update': planningcenteronlineSchemaEntry(
		'people.person.update',
	),
	'people.phoneNumber.create': planningcenteronlineSchemaEntry(
		'people.phoneNumber.create',
	),
	'people.phoneNumber.delete': planningcenteronlineSchemaEntry(
		'people.phoneNumber.delete',
	),
	'people.phoneNumber.get': planningcenteronlineSchemaEntry(
		'people.phoneNumber.get',
	),
	'people.phoneNumber.list': planningcenteronlineSchemaEntry(
		'people.phoneNumber.list',
	),
	'people.phoneNumber.update': planningcenteronlineSchemaEntry(
		'people.phoneNumber.update',
	),
	'people.workflow.create': planningcenteronlineSchemaEntry(
		'people.workflow.create',
	),
	'people.workflow.delete': planningcenteronlineSchemaEntry(
		'people.workflow.delete',
	),
	'people.workflow.get': planningcenteronlineSchemaEntry('people.workflow.get'),
	'people.workflow.list': planningcenteronlineSchemaEntry(
		'people.workflow.list',
	),
	'people.workflow.update': planningcenteronlineSchemaEntry(
		'people.workflow.update',
	),
	'people.workflowCard.create': planningcenteronlineSchemaEntry(
		'people.workflowCard.create',
	),
	'people.workflowCard.delete': planningcenteronlineSchemaEntry(
		'people.workflowCard.delete',
	),
	'people.workflowCard.get': planningcenteronlineSchemaEntry(
		'people.workflowCard.get',
	),
	'people.workflowCard.list': planningcenteronlineSchemaEntry(
		'people.workflowCard.list',
	),
	'people.workflowCard.update': planningcenteronlineSchemaEntry(
		'people.workflowCard.update',
	),
	'publishing.channel.create': planningcenteronlineSchemaEntry(
		'publishing.channel.create',
	),
	'publishing.channel.delete': planningcenteronlineSchemaEntry(
		'publishing.channel.delete',
	),
	'publishing.channel.get': planningcenteronlineSchemaEntry(
		'publishing.channel.get',
	),
	'publishing.channel.list': planningcenteronlineSchemaEntry(
		'publishing.channel.list',
	),
	'publishing.channel.update': planningcenteronlineSchemaEntry(
		'publishing.channel.update',
	),
	'publishing.episode.create': planningcenteronlineSchemaEntry(
		'publishing.episode.create',
	),
	'publishing.episode.delete': planningcenteronlineSchemaEntry(
		'publishing.episode.delete',
	),
	'publishing.episode.get': planningcenteronlineSchemaEntry(
		'publishing.episode.get',
	),
	'publishing.episode.list': planningcenteronlineSchemaEntry(
		'publishing.episode.list',
	),
	'publishing.episode.update': planningcenteronlineSchemaEntry(
		'publishing.episode.update',
	),
	'publishing.series.create': planningcenteronlineSchemaEntry(
		'publishing.series.create',
	),
	'publishing.series.delete': planningcenteronlineSchemaEntry(
		'publishing.series.delete',
	),
	'publishing.series.get': planningcenteronlineSchemaEntry(
		'publishing.series.get',
	),
	'publishing.series.list': planningcenteronlineSchemaEntry(
		'publishing.series.list',
	),
	'publishing.series.update': planningcenteronlineSchemaEntry(
		'publishing.series.update',
	),
	'publishing.speaker.get': planningcenteronlineSchemaEntry(
		'publishing.speaker.get',
	),
	'publishing.speaker.list': planningcenteronlineSchemaEntry(
		'publishing.speaker.list',
	),
	'registrations.attendee.get': planningcenteronlineSchemaEntry(
		'registrations.attendee.get',
	),
	'registrations.attendee.list': planningcenteronlineSchemaEntry(
		'registrations.attendee.list',
	),
	'registrations.category.get': planningcenteronlineSchemaEntry(
		'registrations.category.get',
	),
	'registrations.category.list': planningcenteronlineSchemaEntry(
		'registrations.category.list',
	),
	'registrations.registration.get': planningcenteronlineSchemaEntry(
		'registrations.registration.get',
	),
	'registrations.registration.list': planningcenteronlineSchemaEntry(
		'registrations.registration.list',
	),
	'registrations.selectionType.get': planningcenteronlineSchemaEntry(
		'registrations.selectionType.get',
	),
	'registrations.selectionType.list': planningcenteronlineSchemaEntry(
		'registrations.selectionType.list',
	),
	'registrations.signup.get': planningcenteronlineSchemaEntry(
		'registrations.signup.get',
	),
	'registrations.signup.list': planningcenteronlineSchemaEntry(
		'registrations.signup.list',
	),
	'services.arrangement.create': planningcenteronlineSchemaEntry(
		'services.arrangement.create',
	),
	'services.arrangement.delete': planningcenteronlineSchemaEntry(
		'services.arrangement.delete',
	),
	'services.arrangement.get': planningcenteronlineSchemaEntry(
		'services.arrangement.get',
	),
	'services.arrangement.list': planningcenteronlineSchemaEntry(
		'services.arrangement.list',
	),
	'services.arrangement.update': planningcenteronlineSchemaEntry(
		'services.arrangement.update',
	),
	'services.attachment.create': planningcenteronlineSchemaEntry(
		'services.attachment.create',
	),
	'services.attachment.delete': planningcenteronlineSchemaEntry(
		'services.attachment.delete',
	),
	'services.attachment.get': planningcenteronlineSchemaEntry(
		'services.attachment.get',
	),
	'services.attachment.list': planningcenteronlineSchemaEntry(
		'services.attachment.list',
	),
	'services.attachment.update': planningcenteronlineSchemaEntry(
		'services.attachment.update',
	),
	'services.folder.create': planningcenteronlineSchemaEntry(
		'services.folder.create',
	),
	'services.folder.delete': planningcenteronlineSchemaEntry(
		'services.folder.delete',
	),
	'services.folder.get': planningcenteronlineSchemaEntry('services.folder.get'),
	'services.folder.list': planningcenteronlineSchemaEntry(
		'services.folder.list',
	),
	'services.folder.update': planningcenteronlineSchemaEntry(
		'services.folder.update',
	),
	'services.item.create': planningcenteronlineSchemaEntry(
		'services.item.create',
	),
	'services.item.delete': planningcenteronlineSchemaEntry(
		'services.item.delete',
	),
	'services.item.get': planningcenteronlineSchemaEntry('services.item.get'),
	'services.item.list': planningcenteronlineSchemaEntry('services.item.list'),
	'services.item.update': planningcenteronlineSchemaEntry(
		'services.item.update',
	),
	'services.itemNote.create': planningcenteronlineSchemaEntry(
		'services.itemNote.create',
	),
	'services.itemNote.delete': planningcenteronlineSchemaEntry(
		'services.itemNote.delete',
	),
	'services.itemNote.get': planningcenteronlineSchemaEntry(
		'services.itemNote.get',
	),
	'services.itemNote.list': planningcenteronlineSchemaEntry(
		'services.itemNote.list',
	),
	'services.itemNote.update': planningcenteronlineSchemaEntry(
		'services.itemNote.update',
	),
	'services.plan.create': planningcenteronlineSchemaEntry(
		'services.plan.create',
	),
	'services.plan.delete': planningcenteronlineSchemaEntry(
		'services.plan.delete',
	),
	'services.plan.get': planningcenteronlineSchemaEntry('services.plan.get'),
	'services.plan.list': planningcenteronlineSchemaEntry('services.plan.list'),
	'services.plan.update': planningcenteronlineSchemaEntry(
		'services.plan.update',
	),
	'services.planNote.create': planningcenteronlineSchemaEntry(
		'services.planNote.create',
	),
	'services.planNote.delete': planningcenteronlineSchemaEntry(
		'services.planNote.delete',
	),
	'services.planNote.get': planningcenteronlineSchemaEntry(
		'services.planNote.get',
	),
	'services.planNote.list': planningcenteronlineSchemaEntry(
		'services.planNote.list',
	),
	'services.planNote.update': planningcenteronlineSchemaEntry(
		'services.planNote.update',
	),
	'services.planTime.create': planningcenteronlineSchemaEntry(
		'services.planTime.create',
	),
	'services.planTime.delete': planningcenteronlineSchemaEntry(
		'services.planTime.delete',
	),
	'services.planTime.get': planningcenteronlineSchemaEntry(
		'services.planTime.get',
	),
	'services.planTime.list': planningcenteronlineSchemaEntry(
		'services.planTime.list',
	),
	'services.planTime.update': planningcenteronlineSchemaEntry(
		'services.planTime.update',
	),
	'services.serviceType.create': planningcenteronlineSchemaEntry(
		'services.serviceType.create',
	),
	'services.serviceType.delete': planningcenteronlineSchemaEntry(
		'services.serviceType.delete',
	),
	'services.serviceType.get': planningcenteronlineSchemaEntry(
		'services.serviceType.get',
	),
	'services.serviceType.list': planningcenteronlineSchemaEntry(
		'services.serviceType.list',
	),
	'services.serviceType.update': planningcenteronlineSchemaEntry(
		'services.serviceType.update',
	),
	'services.song.create': planningcenteronlineSchemaEntry(
		'services.song.create',
	),
	'services.song.delete': planningcenteronlineSchemaEntry(
		'services.song.delete',
	),
	'services.song.get': planningcenteronlineSchemaEntry('services.song.get'),
	'services.song.list': planningcenteronlineSchemaEntry('services.song.list'),
	'services.song.update': planningcenteronlineSchemaEntry(
		'services.song.update',
	),
	'services.team.create': planningcenteronlineSchemaEntry(
		'services.team.create',
	),
	'services.team.get': planningcenteronlineSchemaEntry('services.team.get'),
	'services.team.list': planningcenteronlineSchemaEntry('services.team.list'),
	'services.teamPosition.get': planningcenteronlineSchemaEntry(
		'services.teamPosition.get',
	),
	'services.teamPosition.list': planningcenteronlineSchemaEntry(
		'services.teamPosition.list',
	),
	'webhooks.availableEvent.list': planningcenteronlineSchemaEntry(
		'webhooks.availableEvent.list',
	),
	'webhooks.event.get': planningcenteronlineSchemaEntry('webhooks.event.get'),
	'webhooks.event.list': planningcenteronlineSchemaEntry('webhooks.event.list'),
	'webhooks.organization.get': planningcenteronlineSchemaEntry(
		'webhooks.organization.get',
	),
	'webhooks.organization.list': planningcenteronlineSchemaEntry(
		'webhooks.organization.list',
	),
	'webhooks.webhookSubscription.create': planningcenteronlineSchemaEntry(
		'webhooks.webhookSubscription.create',
	),
	'webhooks.webhookSubscription.delete': planningcenteronlineSchemaEntry(
		'webhooks.webhookSubscription.delete',
	),
	'webhooks.webhookSubscription.get': planningcenteronlineSchemaEntry(
		'webhooks.webhookSubscription.get',
	),
	'webhooks.webhookSubscription.list': planningcenteronlineSchemaEntry(
		'webhooks.webhookSubscription.list',
	),
	'webhooks.webhookSubscription.update': planningcenteronlineSchemaEntry(
		'webhooks.webhookSubscription.update',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof planningcenteronlineEndpointsNested
>;

export const planningcenteronlineEndpointMeta = {
	'api.organization.get': {
		riskLevel: 'read',
		description:
			'Read a Organization in Planning Center Api using API version 2026-09-24.',
	},
	'api.organization.list': {
		riskLevel: 'read',
		description:
			'List Organization records in Planning Center Api using API version 2026-09-24. Use the response links and metadata to navigate pages.',
	},
	'calendar.event.get': {
		riskLevel: 'read',
		description:
			'Read a Event in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.event.list': {
		riskLevel: 'read',
		description:
			'List Event records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages.',
	},
	'calendar.eventInstance.get': {
		riskLevel: 'read',
		description:
			'Read a EventInstance in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.eventInstance.list': {
		riskLevel: 'read',
		description:
			'List EventInstance records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages.',
	},
	'calendar.eventResourceRequest.get': {
		riskLevel: 'read',
		description:
			'Read a EventResourceRequest in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.eventResourceRequest.list': {
		riskLevel: 'read',
		description:
			'List EventResourceRequest records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages.',
	},
	'calendar.resource.create': {
		riskLevel: 'write',
		description:
			'Create a Resource in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.resource.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Resource in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.resource.get': {
		riskLevel: 'read',
		description:
			'Read a Resource in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.resource.list': {
		riskLevel: 'read',
		description:
			'List Resource records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages.',
	},
	'calendar.resource.update': {
		riskLevel: 'write',
		description:
			'Update a Resource in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.roomSetup.get': {
		riskLevel: 'read',
		description:
			'Read a RoomSetup in Planning Center Calendar using API version 2026-10-19.',
	},
	'calendar.roomSetup.list': {
		riskLevel: 'read',
		description:
			'List RoomSetup records in Planning Center Calendar using API version 2026-10-19. Use the response links and metadata to navigate pages.',
	},
	'checkIns.checkIn.get': {
		riskLevel: 'read',
		description:
			'Read a CheckIn in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.checkIn.list': {
		riskLevel: 'read',
		description:
			'List CheckIn records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.checkInGroup.get': {
		riskLevel: 'read',
		description:
			'Read a CheckInGroup in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.checkInGroup.list': {
		riskLevel: 'read',
		description:
			'List CheckInGroup records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.event.get': {
		riskLevel: 'read',
		description:
			'Read a Event in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.event.list': {
		riskLevel: 'read',
		description:
			'List Event records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.eventPeriod.get': {
		riskLevel: 'read',
		description:
			'Read a EventPeriod in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.eventPeriod.list': {
		riskLevel: 'read',
		description:
			'List EventPeriod records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.eventTime.get': {
		riskLevel: 'read',
		description:
			'Read a EventTime in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.eventTime.list': {
		riskLevel: 'read',
		description:
			'List EventTime records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.location.get': {
		riskLevel: 'read',
		description:
			'Read a Location in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.location.list': {
		riskLevel: 'read',
		description:
			'List Location records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'checkIns.station.get': {
		riskLevel: 'read',
		description:
			'Read a Station in Planning Center Check Ins using API version 2025-05-28.',
	},
	'checkIns.station.list': {
		riskLevel: 'read',
		description:
			'List Station records in Planning Center Check Ins using API version 2025-05-28. Use the response links and metadata to navigate pages.',
	},
	'current.organization.get': {
		riskLevel: 'read',
		description:
			'Read a Organization in Planning Center Current using API version 2018-08-01.',
	},
	'current.organization.list': {
		riskLevel: 'read',
		description:
			'List Organization records in Planning Center Current using API version 2018-08-01. Use the response links and metadata to navigate pages.',
	},
	'current.person.get': {
		riskLevel: 'read',
		description:
			'Read a Person in Planning Center Current using API version 2018-08-01.',
	},
	'current.person.list': {
		riskLevel: 'read',
		description:
			'List Person records in Planning Center Current using API version 2018-08-01. Use the response links and metadata to navigate pages.',
	},
	'giving.batch.get': {
		riskLevel: 'read',
		description:
			'Read a Batch in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.batch.list': {
		riskLevel: 'read',
		description:
			'List Batch records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.batchGroup.get': {
		riskLevel: 'read',
		description:
			'Read a BatchGroup in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.batchGroup.list': {
		riskLevel: 'read',
		description:
			'List BatchGroup records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.campus.get': {
		riskLevel: 'read',
		description:
			'Read a Campus in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.campus.list': {
		riskLevel: 'read',
		description:
			'List Campus records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.donation.get': {
		riskLevel: 'read',
		description:
			'Read a Donation in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.donation.list': {
		riskLevel: 'read',
		description:
			'List Donation records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.donorSummary.list': {
		riskLevel: 'read',
		description:
			'List DonorSummary records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.fund.get': {
		riskLevel: 'read',
		description:
			'Read a Fund in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.fund.list': {
		riskLevel: 'read',
		description:
			'List Fund records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.pledge.get': {
		riskLevel: 'read',
		description:
			'Read a Pledge in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.pledge.list': {
		riskLevel: 'read',
		description:
			'List Pledge records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.pledgeCampaign.get': {
		riskLevel: 'read',
		description:
			'Read a PledgeCampaign in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.pledgeCampaign.list': {
		riskLevel: 'read',
		description:
			'List PledgeCampaign records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'giving.recurringDonation.get': {
		riskLevel: 'read',
		description:
			'Read a RecurringDonation in Planning Center Giving using API version 2019-10-18.',
	},
	'giving.recurringDonation.list': {
		riskLevel: 'read',
		description:
			'List RecurringDonation records in Planning Center Giving using API version 2019-10-18. Use the response links and metadata to navigate pages.',
	},
	'groups.event.get': {
		riskLevel: 'read',
		description:
			'Read a Event in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.event.list': {
		riskLevel: 'read',
		description:
			'List Event records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.group.get': {
		riskLevel: 'read',
		description:
			'Read a Group in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.group.list': {
		riskLevel: 'read',
		description:
			'List Group records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.group.update': {
		riskLevel: 'write',
		description:
			'Update a Group in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.groupType.get': {
		riskLevel: 'read',
		description:
			'Read a GroupType in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.groupType.list': {
		riskLevel: 'read',
		description:
			'List GroupType records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.location.get': {
		riskLevel: 'read',
		description:
			'Read a Location in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.location.list': {
		riskLevel: 'read',
		description:
			'List Location records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.membership.create': {
		riskLevel: 'write',
		description:
			'Create a Membership in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.membership.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Membership in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.membership.get': {
		riskLevel: 'read',
		description:
			'Read a Membership in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.membership.list': {
		riskLevel: 'read',
		description:
			'List Membership records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.membership.update': {
		riskLevel: 'write',
		description:
			'Update a Membership in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.person.get': {
		riskLevel: 'read',
		description:
			'Read a Person in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.person.list': {
		riskLevel: 'read',
		description:
			'List Person records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.tag.get': {
		riskLevel: 'read',
		description:
			'Read a Tag in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.tag.list': {
		riskLevel: 'read',
		description:
			'List Tag records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'groups.tagGroup.get': {
		riskLevel: 'read',
		description:
			'Read a TagGroup in Planning Center Groups using API version 2026-11-10.',
	},
	'groups.tagGroup.list': {
		riskLevel: 'read',
		description:
			'List TagGroup records in Planning Center Groups using API version 2026-11-10. Use the response links and metadata to navigate pages.',
	},
	'people.address.create': {
		riskLevel: 'write',
		description:
			'Create a Address in Planning Center People using API version 2026-10-05.',
	},
	'people.address.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Address in Planning Center People using API version 2026-10-05.',
	},
	'people.address.get': {
		riskLevel: 'read',
		description:
			'Read a Address in Planning Center People using API version 2026-10-05.',
	},
	'people.address.list': {
		riskLevel: 'read',
		description:
			'List Address records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.address.update': {
		riskLevel: 'write',
		description:
			'Update a Address in Planning Center People using API version 2026-10-05.',
	},
	'people.campus.create': {
		riskLevel: 'write',
		description:
			'Create a Campus in Planning Center People using API version 2026-10-05.',
	},
	'people.campus.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Campus in Planning Center People using API version 2026-10-05.',
	},
	'people.campus.get': {
		riskLevel: 'read',
		description:
			'Read a Campus in Planning Center People using API version 2026-10-05.',
	},
	'people.campus.list': {
		riskLevel: 'read',
		description:
			'List Campus records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.campus.update': {
		riskLevel: 'write',
		description:
			'Update a Campus in Planning Center People using API version 2026-10-05.',
	},
	'people.email.create': {
		riskLevel: 'write',
		description:
			'Create a Email in Planning Center People using API version 2026-10-05.',
	},
	'people.email.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Email in Planning Center People using API version 2026-10-05.',
	},
	'people.email.get': {
		riskLevel: 'read',
		description:
			'Read a Email in Planning Center People using API version 2026-10-05.',
	},
	'people.email.list': {
		riskLevel: 'read',
		description:
			'List Email records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.email.update': {
		riskLevel: 'write',
		description:
			'Update a Email in Planning Center People using API version 2026-10-05.',
	},
	'people.household.create': {
		riskLevel: 'write',
		description:
			'Create a Household in Planning Center People using API version 2026-10-05.',
	},
	'people.household.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Household in Planning Center People using API version 2026-10-05.',
	},
	'people.household.get': {
		riskLevel: 'read',
		description:
			'Read a Household in Planning Center People using API version 2026-10-05.',
	},
	'people.household.list': {
		riskLevel: 'read',
		description:
			'List Household records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.household.update': {
		riskLevel: 'write',
		description:
			'Update a Household in Planning Center People using API version 2026-10-05.',
	},
	'people.list.get': {
		riskLevel: 'read',
		description:
			'Read a List in Planning Center People using API version 2026-10-05.',
	},
	'people.list.list': {
		riskLevel: 'read',
		description:
			'List List records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.note.create': {
		riskLevel: 'write',
		description:
			'Create a Note in Planning Center People using API version 2026-10-05.',
	},
	'people.note.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Note in Planning Center People using API version 2026-10-05.',
	},
	'people.note.get': {
		riskLevel: 'read',
		description:
			'Read a Note in Planning Center People using API version 2026-10-05.',
	},
	'people.note.list': {
		riskLevel: 'read',
		description:
			'List Note records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.note.update': {
		riskLevel: 'write',
		description:
			'Update a Note in Planning Center People using API version 2026-10-05.',
	},
	'people.noteCategory.create': {
		riskLevel: 'write',
		description:
			'Create a NoteCategory in Planning Center People using API version 2026-10-05.',
	},
	'people.noteCategory.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a NoteCategory in Planning Center People using API version 2026-10-05.',
	},
	'people.noteCategory.get': {
		riskLevel: 'read',
		description:
			'Read a NoteCategory in Planning Center People using API version 2026-10-05.',
	},
	'people.noteCategory.list': {
		riskLevel: 'read',
		description:
			'List NoteCategory records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.noteCategory.update': {
		riskLevel: 'write',
		description:
			'Update a NoteCategory in Planning Center People using API version 2026-10-05.',
	},
	'people.organization.get': {
		riskLevel: 'read',
		description:
			'Read a Organization in Planning Center People using API version 2026-10-05.',
	},
	'people.organization.list': {
		riskLevel: 'read',
		description:
			'List Organization records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.person.create': {
		riskLevel: 'write',
		description:
			'Create a Person in Planning Center People using API version 2026-10-05.',
	},
	'people.person.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Person in Planning Center People using API version 2026-10-05.',
	},
	'people.person.get': {
		riskLevel: 'read',
		description:
			'Read a Person in Planning Center People using API version 2026-10-05.',
	},
	'people.person.list': {
		riskLevel: 'read',
		description:
			'List Person records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.person.update': {
		riskLevel: 'write',
		description:
			'Update a Person in Planning Center People using API version 2026-10-05.',
	},
	'people.phoneNumber.create': {
		riskLevel: 'write',
		description:
			'Create a PhoneNumber in Planning Center People using API version 2026-10-05.',
	},
	'people.phoneNumber.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a PhoneNumber in Planning Center People using API version 2026-10-05.',
	},
	'people.phoneNumber.get': {
		riskLevel: 'read',
		description:
			'Read a PhoneNumber in Planning Center People using API version 2026-10-05.',
	},
	'people.phoneNumber.list': {
		riskLevel: 'read',
		description:
			'List PhoneNumber records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.phoneNumber.update': {
		riskLevel: 'write',
		description:
			'Update a PhoneNumber in Planning Center People using API version 2026-10-05.',
	},
	'people.workflow.create': {
		riskLevel: 'write',
		description:
			'Create a Workflow in Planning Center People using API version 2026-10-05.',
	},
	'people.workflow.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Workflow in Planning Center People using API version 2026-10-05.',
	},
	'people.workflow.get': {
		riskLevel: 'read',
		description:
			'Read a Workflow in Planning Center People using API version 2026-10-05.',
	},
	'people.workflow.list': {
		riskLevel: 'read',
		description:
			'List Workflow records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.workflow.update': {
		riskLevel: 'write',
		description:
			'Update a Workflow in Planning Center People using API version 2026-10-05.',
	},
	'people.workflowCard.create': {
		riskLevel: 'destructive',
		description:
			'Create a WorkflowCard in Planning Center People using API version 2026-10-05.',
	},
	'people.workflowCard.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a WorkflowCard in Planning Center People using API version 2026-10-05.',
	},
	'people.workflowCard.get': {
		riskLevel: 'read',
		description:
			'Read a WorkflowCard in Planning Center People using API version 2026-10-05.',
	},
	'people.workflowCard.list': {
		riskLevel: 'read',
		description:
			'List WorkflowCard records in Planning Center People using API version 2026-10-05. Use the response links and metadata to navigate pages.',
	},
	'people.workflowCard.update': {
		riskLevel: 'destructive',
		description:
			'Update a WorkflowCard in Planning Center People using API version 2026-10-05.',
	},
	'publishing.channel.create': {
		riskLevel: 'destructive',
		description:
			'Create a Channel in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.channel.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Channel in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.channel.get': {
		riskLevel: 'read',
		description:
			'Read a Channel in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.channel.list': {
		riskLevel: 'read',
		description:
			'List Channel records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages.',
	},
	'publishing.channel.update': {
		riskLevel: 'destructive',
		description:
			'Update a Channel in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.episode.create': {
		riskLevel: 'destructive',
		description:
			'Create a Episode in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.episode.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Episode in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.episode.get': {
		riskLevel: 'read',
		description:
			'Read a Episode in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.episode.list': {
		riskLevel: 'read',
		description:
			'List Episode records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages.',
	},
	'publishing.episode.update': {
		riskLevel: 'destructive',
		description:
			'Update a Episode in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.series.create': {
		riskLevel: 'destructive',
		description:
			'Create a Series in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.series.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Series in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.series.get': {
		riskLevel: 'read',
		description:
			'Read a Series in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.series.list': {
		riskLevel: 'read',
		description:
			'List Series records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages.',
	},
	'publishing.series.update': {
		riskLevel: 'destructive',
		description:
			'Update a Series in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.speaker.get': {
		riskLevel: 'read',
		description:
			'Read a Speaker in Planning Center Publishing using API version 2024-03-25.',
	},
	'publishing.speaker.list': {
		riskLevel: 'read',
		description:
			'List Speaker records in Planning Center Publishing using API version 2024-03-25. Use the response links and metadata to navigate pages.',
	},
	'registrations.attendee.get': {
		riskLevel: 'read',
		description:
			'Read a Attendee in Planning Center Registrations using API version 2025-05-01.',
	},
	'registrations.attendee.list': {
		riskLevel: 'read',
		description:
			'List Attendee records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages.',
	},
	'registrations.category.get': {
		riskLevel: 'read',
		description:
			'Read a Category in Planning Center Registrations using API version 2025-05-01.',
	},
	'registrations.category.list': {
		riskLevel: 'read',
		description:
			'List Category records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages.',
	},
	'registrations.registration.get': {
		riskLevel: 'read',
		description:
			'Read a Registration in Planning Center Registrations using API version 2025-05-01.',
	},
	'registrations.registration.list': {
		riskLevel: 'read',
		description:
			'List Registration records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages.',
	},
	'registrations.selectionType.get': {
		riskLevel: 'read',
		description:
			'Read a SelectionType in Planning Center Registrations using API version 2025-05-01.',
	},
	'registrations.selectionType.list': {
		riskLevel: 'read',
		description:
			'List SelectionType records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages.',
	},
	'registrations.signup.get': {
		riskLevel: 'read',
		description:
			'Read a Signup in Planning Center Registrations using API version 2025-05-01.',
	},
	'registrations.signup.list': {
		riskLevel: 'read',
		description:
			'List Signup records in Planning Center Registrations using API version 2025-05-01. Use the response links and metadata to navigate pages.',
	},
	'services.arrangement.create': {
		riskLevel: 'write',
		description:
			'Create a Arrangement in Planning Center Services using API version 2018-11-01.',
	},
	'services.arrangement.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Arrangement in Planning Center Services using API version 2018-11-01.',
	},
	'services.arrangement.get': {
		riskLevel: 'read',
		description:
			'Read a Arrangement in Planning Center Services using API version 2018-11-01.',
	},
	'services.arrangement.list': {
		riskLevel: 'read',
		description:
			'List Arrangement records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.arrangement.update': {
		riskLevel: 'write',
		description:
			'Update a Arrangement in Planning Center Services using API version 2018-11-01.',
	},
	'services.attachment.create': {
		riskLevel: 'write',
		description:
			'Create a Attachment in Planning Center Services using API version 2018-11-01.',
	},
	'services.attachment.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Attachment in Planning Center Services using API version 2018-11-01.',
	},
	'services.attachment.get': {
		riskLevel: 'read',
		description:
			'Read a Attachment in Planning Center Services using API version 2018-11-01.',
	},
	'services.attachment.list': {
		riskLevel: 'read',
		description:
			'List Attachment records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.attachment.update': {
		riskLevel: 'write',
		description:
			'Update a Attachment in Planning Center Services using API version 2018-11-01.',
	},
	'services.folder.create': {
		riskLevel: 'write',
		description:
			'Create a Folder in Planning Center Services using API version 2018-11-01.',
	},
	'services.folder.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Folder in Planning Center Services using API version 2018-11-01.',
	},
	'services.folder.get': {
		riskLevel: 'read',
		description:
			'Read a Folder in Planning Center Services using API version 2018-11-01.',
	},
	'services.folder.list': {
		riskLevel: 'read',
		description:
			'List Folder records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.folder.update': {
		riskLevel: 'write',
		description:
			'Update a Folder in Planning Center Services using API version 2018-11-01.',
	},
	'services.item.create': {
		riskLevel: 'write',
		description:
			'Create a Item in Planning Center Services using API version 2018-11-01.',
	},
	'services.item.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Item in Planning Center Services using API version 2018-11-01.',
	},
	'services.item.get': {
		riskLevel: 'read',
		description:
			'Read a Item in Planning Center Services using API version 2018-11-01.',
	},
	'services.item.list': {
		riskLevel: 'read',
		description:
			'List Item records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.item.update': {
		riskLevel: 'write',
		description:
			'Update a Item in Planning Center Services using API version 2018-11-01.',
	},
	'services.itemNote.create': {
		riskLevel: 'write',
		description:
			'Create a ItemNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.itemNote.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a ItemNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.itemNote.get': {
		riskLevel: 'read',
		description:
			'Read a ItemNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.itemNote.list': {
		riskLevel: 'read',
		description:
			'List ItemNote records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.itemNote.update': {
		riskLevel: 'write',
		description:
			'Update a ItemNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.plan.create': {
		riskLevel: 'write',
		description:
			'Create a Plan in Planning Center Services using API version 2018-11-01.',
	},
	'services.plan.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Plan in Planning Center Services using API version 2018-11-01.',
	},
	'services.plan.get': {
		riskLevel: 'read',
		description:
			'Read a Plan in Planning Center Services using API version 2018-11-01.',
	},
	'services.plan.list': {
		riskLevel: 'read',
		description:
			'List Plan records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.plan.update': {
		riskLevel: 'write',
		description:
			'Update a Plan in Planning Center Services using API version 2018-11-01.',
	},
	'services.planNote.create': {
		riskLevel: 'write',
		description:
			'Create a PlanNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.planNote.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a PlanNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.planNote.get': {
		riskLevel: 'read',
		description:
			'Read a PlanNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.planNote.list': {
		riskLevel: 'read',
		description:
			'List PlanNote records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.planNote.update': {
		riskLevel: 'write',
		description:
			'Update a PlanNote in Planning Center Services using API version 2018-11-01.',
	},
	'services.planTime.create': {
		riskLevel: 'write',
		description:
			'Create a PlanTime in Planning Center Services using API version 2018-11-01.',
	},
	'services.planTime.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a PlanTime in Planning Center Services using API version 2018-11-01.',
	},
	'services.planTime.get': {
		riskLevel: 'read',
		description:
			'Read a PlanTime in Planning Center Services using API version 2018-11-01.',
	},
	'services.planTime.list': {
		riskLevel: 'read',
		description:
			'List PlanTime records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.planTime.update': {
		riskLevel: 'write',
		description:
			'Update a PlanTime in Planning Center Services using API version 2018-11-01.',
	},
	'services.serviceType.create': {
		riskLevel: 'write',
		description:
			'Create a ServiceType in Planning Center Services using API version 2018-11-01.',
	},
	'services.serviceType.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a ServiceType in Planning Center Services using API version 2018-11-01.',
	},
	'services.serviceType.get': {
		riskLevel: 'read',
		description:
			'Read a ServiceType in Planning Center Services using API version 2018-11-01.',
	},
	'services.serviceType.list': {
		riskLevel: 'read',
		description:
			'List ServiceType records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.serviceType.update': {
		riskLevel: 'write',
		description:
			'Update a ServiceType in Planning Center Services using API version 2018-11-01.',
	},
	'services.song.create': {
		riskLevel: 'write',
		description:
			'Create a Song in Planning Center Services using API version 2018-11-01.',
	},
	'services.song.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Song in Planning Center Services using API version 2018-11-01.',
	},
	'services.song.get': {
		riskLevel: 'read',
		description:
			'Read a Song in Planning Center Services using API version 2018-11-01.',
	},
	'services.song.list': {
		riskLevel: 'read',
		description:
			'List Song records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.song.update': {
		riskLevel: 'write',
		description:
			'Update a Song in Planning Center Services using API version 2018-11-01.',
	},
	'services.team.create': {
		riskLevel: 'write',
		description:
			'Create a Team in Planning Center Services using API version 2018-11-01.',
	},
	'services.team.get': {
		riskLevel: 'read',
		description:
			'Read a Team in Planning Center Services using API version 2018-11-01.',
	},
	'services.team.list': {
		riskLevel: 'read',
		description:
			'List Team records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'services.teamPosition.get': {
		riskLevel: 'read',
		description:
			'Read a TeamPosition in Planning Center Services using API version 2018-11-01.',
	},
	'services.teamPosition.list': {
		riskLevel: 'read',
		description:
			'List TeamPosition records in Planning Center Services using API version 2018-11-01. Use the response links and metadata to navigate pages.',
	},
	'webhooks.availableEvent.list': {
		riskLevel: 'read',
		description:
			'List AvailableEvent records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages.',
	},
	'webhooks.event.get': {
		riskLevel: 'read',
		description:
			'Read a Event in Planning Center Webhooks using API version 2022-10-20.',
	},
	'webhooks.event.list': {
		riskLevel: 'read',
		description:
			'List Event records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages.',
	},
	'webhooks.organization.get': {
		riskLevel: 'read',
		description:
			'Read a Organization in Planning Center Webhooks using API version 2022-10-20.',
	},
	'webhooks.organization.list': {
		riskLevel: 'read',
		description:
			'List Organization records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages.',
	},
	'webhooks.webhookSubscription.create': {
		riskLevel: 'destructive',
		description:
			'Create a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20.',
	},
	'webhooks.webhookSubscription.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20.',
	},
	'webhooks.webhookSubscription.get': {
		riskLevel: 'read',
		description:
			'Read a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20.',
	},
	'webhooks.webhookSubscription.list': {
		riskLevel: 'read',
		description:
			'List WebhookSubscription records in Planning Center Webhooks using API version 2022-10-20. Use the response links and metadata to navigate pages.',
	},
	'webhooks.webhookSubscription.update': {
		riskLevel: 'destructive',
		description:
			'Update a WebhookSubscription in Planning Center Webhooks using API version 2022-10-20.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof planningcenteronlineEndpointsNested
>;
