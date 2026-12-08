// Generated with endpoints/operation-types.ts from SignNow's OpenAPI spec:
// one entry per operation in signnow-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { signnowSchemaEntry } from './openapi-schema';
import { createSignNowOperation as op } from './operations';

export const signnowEndpointsNested = {
	applications: {
		brand: {
			delete: op('applications.brand.delete'),
			get: op('applications.brand.get'),
			update: op('applications.brand.update'),
		},
	},
	brands: {
		create: op('brands.create'),
		delete: op('brands.delete'),
		get: op('brands.get'),
		list: op('brands.list'),
		resourcesEditor: {
			delete: op('brands.resourcesEditor.delete'),
			get: op('brands.resourcesEditor.get'),
			update: op('brands.resourcesEditor.update'),
		},
		resourcesEmailCcInvite: {
			delete: op('brands.resourcesEmailCcInvite.delete'),
			get: op('brands.resourcesEmailCcInvite.get'),
			update: op('brands.resourcesEmailCcInvite.update'),
		},
		resourcesEmailCcInviteCompleted: {
			delete: op('brands.resourcesEmailCcInviteCompleted.delete'),
			get: op('brands.resourcesEmailCcInviteCompleted.get'),
			update: op('brands.resourcesEmailCcInviteCompleted.update'),
		},
		resourcesEmailCcInviteReassign: {
			delete: op('brands.resourcesEmailCcInviteReassign.delete'),
			get: op('brands.resourcesEmailCcInviteReassign.get'),
			update: op('brands.resourcesEmailCcInviteReassign.update'),
		},
		resourcesEmailCcInviteSigned: {
			delete: op('brands.resourcesEmailCcInviteSigned.delete'),
			get: op('brands.resourcesEmailCcInviteSigned.get'),
			update: op('brands.resourcesEmailCcInviteSigned.update'),
		},
		resourcesEmailCcInviteStepCompleted: {
			delete: op('brands.resourcesEmailCcInviteStepCompleted.delete'),
			get: op('brands.resourcesEmailCcInviteStepCompleted.get'),
			update: op('brands.resourcesEmailCcInviteStepCompleted.update'),
		},
		resourcesEmailGeneral: {
			delete: op('brands.resourcesEmailGeneral.delete'),
			get: op('brands.resourcesEmailGeneral.get'),
			update: op('brands.resourcesEmailGeneral.update'),
		},
		resourcesEmailInvite: {
			delete: op('brands.resourcesEmailInvite.delete'),
			get: op('brands.resourcesEmailInvite.get'),
			update: op('brands.resourcesEmailInvite.update'),
		},
		resourcesEmailInviteCanceled: {
			delete: op('brands.resourcesEmailInviteCanceled.delete'),
			get: op('brands.resourcesEmailInviteCanceled.get'),
			update: op('brands.resourcesEmailInviteCanceled.update'),
		},
		resourcesEmailInviteCompleted: {
			delete: op('brands.resourcesEmailInviteCompleted.delete'),
			get: op('brands.resourcesEmailInviteCompleted.get'),
			update: op('brands.resourcesEmailInviteCompleted.update'),
		},
		resourcesEmailInviteReassign: {
			delete: op('brands.resourcesEmailInviteReassign.delete'),
			get: op('brands.resourcesEmailInviteReassign.get'),
			update: op('brands.resourcesEmailInviteReassign.update'),
		},
		resourcesEmailInviteReminder: {
			delete: op('brands.resourcesEmailInviteReminder.delete'),
			get: op('brands.resourcesEmailInviteReminder.get'),
			update: op('brands.resourcesEmailInviteReminder.update'),
		},
		resourcesEmailLogo: {
			create: op('brands.resourcesEmailLogo.create'),
			delete: op('brands.resourcesEmailLogo.delete'),
			get: op('brands.resourcesEmailLogo.get'),
			update: op('brands.resourcesEmailLogo.update'),
		},
		resourcesGeneral: {
			delete: op('brands.resourcesGeneral.delete'),
			get: op('brands.resourcesGeneral.get'),
			update: op('brands.resourcesGeneral.update'),
		},
		resourcesLogo: {
			create: op('brands.resourcesLogo.create'),
			delete: op('brands.resourcesLogo.delete'),
			get: op('brands.resourcesLogo.get'),
			update: op('brands.resourcesLogo.update'),
		},
		resourcesSendInvite: {
			delete: op('brands.resourcesSendInvite.delete'),
			get: op('brands.resourcesSendInvite.get'),
			update: op('brands.resourcesSendInvite.update'),
		},
		templateFile: {
			get: op('brands.templateFile.get'),
		},
		update: op('brands.update'),
		uploadFile: {
			create: op('brands.uploadFile.create'),
		},
	},
	crm: {
		contacts: {
			create: op('crm.contacts.create'),
			delete: op('crm.contacts.delete'),
			get: op('crm.contacts.get'),
			import: op('crm.contacts.import'),
			list: op('crm.contacts.list'),
			update: op('crm.contacts.update'),
		},
		contactsGroups: {
			list: op('crm.contactsGroups.list'),
		},
		contactsUsers: {
			delete: op('crm.contactsUsers.delete'),
			get: op('crm.contactsUsers.get'),
			update: op('crm.contactsUsers.update'),
		},
		groups: {
			create: op('crm.groups.create'),
			delete: op('crm.groups.delete'),
			get: op('crm.groups.get'),
			list: op('crm.groups.list'),
			update: op('crm.groups.update'),
		},
		groupsContacts: {
			delete: op('crm.groupsContacts.delete'),
			get: op('crm.groupsContacts.get'),
			update: op('crm.groupsContacts.update'),
		},
		users: {
			list: op('crm.users.list'),
		},
	},
	documentGenerations: {
		status: {
			get: op('documentGenerations.status.get'),
		},
		upload: op('documentGenerations.upload'),
		url: {
			create: op('documentGenerations.url.create'),
		},
	},
	documentGroupTemplates: {
		copies: {
			get: op('documentGroupTemplates.copies.get'),
		},
		copy: op('documentGroupTemplates.copy'),
		create: op('documentGroupTemplates.create'),
		documentGroup: {
			create: op('documentGroupTemplates.documentGroup.create'),
		},
		get: op('documentGroupTemplates.get'),
		move: op('documentGroupTemplates.move'),
		recipients: {
			get: op('documentGroupTemplates.recipients.get'),
			update: op('documentGroupTemplates.recipients.update'),
		},
		roles: {
			create: op('documentGroupTemplates.roles.create'),
			delete: op('documentGroupTemplates.roles.delete'),
			deleteMany: op('documentGroupTemplates.roles.deleteMany'),
			get: op('documentGroupTemplates.roles.get'),
			update: op('documentGroupTemplates.roles.update'),
		},
		templates: {
			create: op('documentGroupTemplates.templates.create'),
		},
		update: op('documentGroupTemplates.update'),
	},
	documentGroups: {
		brand: {
			delete: op('documentGroups.brand.delete'),
			get: op('documentGroups.brand.get'),
			update: op('documentGroups.brand.update'),
		},
		copy: op('documentGroups.copy'),
		create: op('documentGroups.create'),
		delete: op('documentGroups.delete'),
		documentGroupTemplate: {
			create: op('documentGroups.documentGroupTemplate.create'),
		},
		downloadall: {
			create: op('documentGroups.downloadall.create'),
		},
		embeddedEditor: {
			create: op('documentGroups.embeddedEditor.create'),
		},
		embeddedInvites: {
			create: op('documentGroups.embeddedInvites.create'),
			delete: op('documentGroups.embeddedInvites.delete'),
		},
		embeddedInvitesLink: {
			create: op('documentGroups.embeddedInvitesLink.create'),
		},
		embeddedSending: {
			create: op('documentGroups.embeddedSending.create'),
		},
		embeddedView: {
			create: op('documentGroups.embeddedView.create'),
		},
		favorites: {
			create: op('documentGroups.favorites.create'),
			delete: op('documentGroups.favorites.delete'),
		},
		freeFormInvites: {
			cancel: op('documentGroups.freeFormInvites.cancel'),
			create: op('documentGroups.freeFormInvites.create'),
		},
		freeFormInvitesDocuments: {
			get: op('documentGroups.freeFormInvitesDocuments.get'),
		},
		freeFormInvitesUsers: {
			cancel: op('documentGroups.freeFormInvitesUsers.cancel'),
			resend: op('documentGroups.freeFormInvitesUsers.resend'),
		},
		getDocumentGroup: op('documentGroups.getDocumentGroup'),
		getDocumentGroupInfoV2: op('documentGroups.getDocumentGroupInfoV2'),
		groupinvite: {
			create: op('documentGroups.groupinvite.create'),
			get: op('documentGroups.groupinvite.get'),
		},
		groupinviteCancelinvite: {
			create: op('documentGroups.groupinviteCancelinvite.create'),
		},
		groupinviteInvitestepEmails: {
			get: op('documentGroups.groupinviteInvitestepEmails.get'),
		},
		groupinviteInvitestepUpdate: {
			create: op('documentGroups.groupinviteInvitestepUpdate.create'),
		},
		groupinvitePendinginvites: {
			get: op('documentGroups.groupinvitePendinginvites.get'),
		},
		groupinviteResendinvites: {
			create: op('documentGroups.groupinviteResendinvites.create'),
		},
		historyfull: {
			get: op('documentGroups.historyfull.get'),
		},
		inviteCorrection: {
			create: op('documentGroups.inviteCorrection.create'),
		},
		invitesFullDecline: {
			create: op('documentGroups.invitesFullDecline.create'),
		},
		metadata: {
			delete: op('documentGroups.metadata.delete'),
			get: op('documentGroups.metadata.get'),
			update: op('documentGroups.metadata.update'),
		},
		move: op('documentGroups.move'),
		prefillTexts: {
			update: op('documentGroups.prefillTexts.update'),
		},
		recipients: {
			get: op('documentGroups.recipients.get'),
			update: op('documentGroups.recipients.update'),
		},
		roles: {
			create: op('documentGroups.roles.create'),
			delete: op('documentGroups.roles.delete'),
			deleteMany: op('documentGroups.roles.deleteMany'),
			get: op('documentGroups.roles.get'),
			update: op('documentGroups.roles.update'),
		},
		scheduledInvite: {
			create: op('documentGroups.scheduledInvite.create'),
			delete: op('documentGroups.scheduledInvite.delete'),
			send: op('documentGroups.scheduledInvite.send'),
			update: op('documentGroups.scheduledInvite.update'),
		},
		send: op('documentGroups.send'),
		sendEmail: {
			create: op('documentGroups.sendEmail.create'),
		},
		signingLinks: {
			create: op('documentGroups.signingLinks.create'),
		},
		updateEditDocumentGroup: op('documentGroups.updateEditDocumentGroup'),
		updateRenameDocumentGroup: op('documentGroups.updateRenameDocumentGroup'),
	},
	documents: {
		attachment: {
			download: op('documents.attachment.download'),
		},
		brand: {
			delete: op('documents.brand.delete'),
			get: op('documents.brand.get'),
			update: op('documents.brand.update'),
		},
		customHistoryEvent: {
			create: op('documents.customHistoryEvent.create'),
		},
		delete: op('documents.delete'),
		download: op('documents.download'),
		downloadLink: {
			create: op('documents.downloadLink.create'),
		},
		embeddedEditor: {
			create: op('documents.embeddedEditor.create'),
		},
		embeddedInvites: {
			create: op('documents.embeddedInvites.create'),
			delete: op('documents.embeddedInvites.delete'),
		},
		embeddedInvitesLink: {
			create: op('documents.embeddedInvitesLink.create'),
		},
		embeddedSending: {
			create: op('documents.embeddedSending.create'),
		},
		embeddedView: {
			create: op('documents.embeddedView.create'),
		},
		favorites: {
			create: op('documents.favorites.create'),
			delete: op('documents.favorites.delete'),
		},
		fieldInvitesFullDecline: {
			create: op('documents.fieldInvitesFullDecline.create'),
			get: op('documents.fieldInvitesFullDecline.get'),
		},
		fieldextract: {
			create: op('documents.fieldextract.create'),
		},
		fieldinvitecancel: {
			update: op('documents.fieldinvitecancel.update'),
		},
		fields: {
			get: op('documents.fields.get'),
		},
		freeFormInvites: {
			get: op('documents.freeFormInvites.get'),
		},
		get: op('documents.get'),
		historyfull: {
			get: op('documents.historyfull.get'),
		},
		integrationObjectSmartfields: {
			create: op('documents.integrationObjectSmartfields.create'),
		},
		integrationObjects: {
			create: op('documents.integrationObjects.create'),
			delete: op('documents.integrationObjects.delete'),
			get: op('documents.integrationObjects.get'),
		},
		invites: {
			send: op('documents.invites.send'),
		},
		merge: op('documents.merge'),
		metadata: {
			get: op('documents.metadata.get'),
			update: op('documents.metadata.update'),
		},
		move: op('documents.move'),
		prefillTexts: {
			update: op('documents.prefillTexts.update'),
		},
		roles: {
			delete: op('documents.roles.delete'),
			deleteMany: op('documents.roles.deleteMany'),
			get: op('documents.roles.get'),
		},
		scheduledInvite: {
			create: op('documents.scheduledInvite.create'),
			delete: op('documents.scheduledInvite.delete'),
			send: op('documents.scheduledInvite.send'),
			update: op('documents.scheduledInvite.update'),
		},
		templateRoutingDetail: {
			get: op('documents.templateRoutingDetail.get'),
			update: op('documents.templateRoutingDetail.update'),
		},
		triggerFieldinvite: {
			create: op('documents.triggerFieldinvite.create'),
		},
		update: op('documents.update'),
		upload: op('documents.upload'),
		url: {
			create: op('documents.url.create'),
		},
	},
	favorites: {
		get: op('favorites.get'),
	},
	faxes: {
		send: op('faxes.send'),
	},
	fieldInvite: {
		create: op('fieldInvite.create'),
		delete: op('fieldInvite.delete'),
	},
	fieldinvite: {
		resend: op('fieldinvite.resend'),
	},
	folders: {
		documentTemplatesPinned: {
			get: op('folders.documentTemplatesPinned.get'),
		},
		documents: {
			update: op('folders.documents.update'),
		},
		get: op('folders.get'),
	},
	import: {
		documentTemplates: {
			create: op('import.documentTemplates.create'),
		},
	},
	invites: {
		cancel: op('invites.cancel'),
	},
	link: {
		create: op('link.create'),
	},
	merchantAccounts: {
		create: op('merchantAccounts.create'),
		delete: op('merchantAccounts.delete'),
		get: op('merchantAccounts.get'),
	},
	organizations: {
		activity: {
			get: op('organizations.activity.get'),
		},
		admins: {
			create: op('organizations.admins.create'),
			delete: op('organizations.admins.delete'),
			list: op('organizations.admins.list'),
			update: op('organizations.admins.update'),
		},
		adminsAccept: {
			create: op('organizations.adminsAccept.create'),
		},
		adminsDecline: {
			create: op('organizations.adminsDecline.create'),
		},
		allowedTeamAdmins: {
			create: op('organizations.allowedTeamAdmins.create'),
			get: op('organizations.allowedTeamAdmins.get'),
			update: op('organizations.allowedTeamAdmins.update'),
		},
		brand: {
			delete: op('organizations.brand.delete'),
			get: op('organizations.brand.get'),
			update: op('organizations.brand.update'),
		},
		brands: {
			create: op('organizations.brands.create'),
			delete: op('organizations.brands.delete'),
			getOrganizationBrand: op('organizations.brands.getOrganizationBrand'),
			getOrganizationBrands: op('organizations.brands.getOrganizationBrands'),
			update: op('organizations.brands.update'),
		},
		brandsResourcesEditor: {
			delete: op('organizations.brandsResourcesEditor.delete'),
			get: op('organizations.brandsResourcesEditor.get'),
			update: op('organizations.brandsResourcesEditor.update'),
		},
		brandsResourcesEmailGeneral: {
			delete: op('organizations.brandsResourcesEmailGeneral.delete'),
			get: op('organizations.brandsResourcesEmailGeneral.get'),
			update: op('organizations.brandsResourcesEmailGeneral.update'),
		},
		brandsResourcesEmailInvite: {
			delete: op('organizations.brandsResourcesEmailInvite.delete'),
			get: op('organizations.brandsResourcesEmailInvite.get'),
			update: op('organizations.brandsResourcesEmailInvite.update'),
		},
		brandsResourcesEmailInviteCanceled: {
			delete: op('organizations.brandsResourcesEmailInviteCanceled.delete'),
			get: op('organizations.brandsResourcesEmailInviteCanceled.get'),
			update: op('organizations.brandsResourcesEmailInviteCanceled.update'),
		},
		brandsResourcesEmailInviteCompleted: {
			delete: op('organizations.brandsResourcesEmailInviteCompleted.delete'),
			get: op('organizations.brandsResourcesEmailInviteCompleted.get'),
			update: op('organizations.brandsResourcesEmailInviteCompleted.update'),
		},
		brandsResourcesEmailInviteReassign: {
			delete: op('organizations.brandsResourcesEmailInviteReassign.delete'),
			get: op('organizations.brandsResourcesEmailInviteReassign.get'),
			update: op('organizations.brandsResourcesEmailInviteReassign.update'),
		},
		brandsResourcesEmailInviteReminder: {
			delete: op('organizations.brandsResourcesEmailInviteReminder.delete'),
			get: op('organizations.brandsResourcesEmailInviteReminder.get'),
			update: op('organizations.brandsResourcesEmailInviteReminder.update'),
		},
		brandsResourcesGeneral: {
			delete: op('organizations.brandsResourcesGeneral.delete'),
			get: op('organizations.brandsResourcesGeneral.get'),
			update: op('organizations.brandsResourcesGeneral.update'),
		},
		brandsResourcesLogo: {
			create: op('organizations.brandsResourcesLogo.create'),
			delete: op('organizations.brandsResourcesLogo.delete'),
			get: op('organizations.brandsResourcesLogo.get'),
		},
		create: op('organizations.create'),
		delete: op('organizations.delete'),
		documents: {
			search: op('organizations.documents.search'),
		},
		get: op('organizations.get'),
		logo: {
			create: op('organizations.logo.create'),
			delete: op('organizations.logo.delete'),
		},
		members: {
			create: op('organizations.members.create'),
			delete: op('organizations.members.delete'),
			list: op('organizations.members.list'),
		},
		membersAccept: {
			create: op('organizations.membersAccept.create'),
		},
		membersDecline: {
			create: op('organizations.membersDecline.create'),
		},
		membersLastLogins: {
			export: op('organizations.membersLastLogins.export'),
			get: op('organizations.membersLastLogins.get'),
		},
		merchantaccount: {
			create: op('organizations.merchantaccount.create'),
			delete: op('organizations.merchantaccount.delete'),
			get: op('organizations.merchantaccount.get'),
		},
		move: op('organizations.move'),
		settings: {
			get: op('organizations.settings.get'),
			update: op('organizations.settings.update'),
		},
		update: op('organizations.update'),
		usersActivity: {
			export: op('organizations.usersActivity.export'),
			get: op('organizations.usersActivity.get'),
		},
	},
	paidRequestLogs: {
		export: op('paidRequestLogs.export'),
		get: op('paidRequestLogs.get'),
	},
	paidRequestMonthlyTotals: {
		get: op('paidRequestMonthlyTotals.get'),
	},
	paidRequestTotals: {
		get: op('paidRequestTotals.get'),
	},
	requestLogs: {
		getLogs: op('requestLogs.getLogs'),
		getRequestLog: op('requestLogs.getRequestLog'),
	},
	search: {
		get: op('search.get'),
	},
	sharedEntities: {
		create: op('sharedEntities.create'),
	},
	signingSessionSettings: {
		create: op('signingSessionSettings.create'),
		delete: op('signingSessionSettings.delete'),
		get: op('signingSessionSettings.get'),
	},
	teams: {
		admin: {
			create: op('teams.admin.create'),
			delete: op('teams.admin.delete'),
		},
		admins: {
			get: op('teams.admins.get'),
		},
		create: op('teams.create'),
		delete: op('teams.delete'),
		getTeam: op('teams.getTeam'),
		getUserSTeams: op('teams.getUserSTeams'),
		members: {
			get: op('teams.members.get'),
		},
		request: {
			create: op('teams.request.create'),
			get: op('teams.request.get'),
			updateAcceptOrDeclineInvitationToATeam: op(
				'teams.request.updateAcceptOrDeclineInvitationToATeam',
			),
			updateTeamInviteStatus: op('teams.request.updateTeamInviteStatus'),
		},
		sharedDocumentFolder: {
			create: op('teams.sharedDocumentFolder.create'),
			delete: op('teams.sharedDocumentFolder.delete'),
		},
		transferownership: {
			create: op('teams.transferownership.create'),
		},
		update: op('teams.update'),
		user: {
			delete: op('teams.user.delete'),
		},
	},
	templates: {
		bulkinvite: {
			create: op('templates.bulkinvite.create'),
		},
		copies: {
			list: op('templates.copies.list'),
		},
		copyDocumentFromTemplate: op('templates.copyDocumentFromTemplate'),
		copyDuplicateATemplate: op('templates.copyDuplicateATemplate'),
		create: op('templates.create'),
		roles: {
			create: op('templates.roles.create'),
			delete: op('templates.roles.delete'),
			get: op('templates.roles.get'),
			update: op('templates.roles.update'),
		},
	},
	trash: {
		delete: op('trash.delete'),
	},
	users: {
		documentgroupTemplates: {
			get: op('users.documentgroupTemplates.get'),
		},
		documentgroups: {
			get: op('users.documentgroups.get'),
		},
		folder: {
			create: op('users.folder.create'),
			delete: op('users.folder.delete'),
			list: op('users.folder.list'),
			update: op('users.folder.update'),
		},
		getCurrent: op('users.getCurrent'),
		update: op('users.update'),
	},
	webhookSubscriptions: {
		activate: op('webhookSubscriptions.activate'),
		callbacks: {
			get: op('webhookSubscriptions.callbacks.get'),
			listListOfCallbacks: op(
				'webhookSubscriptions.callbacks.listListOfCallbacks',
			),
			listListOfCallbacksByEventSubscription: op(
				'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription',
			),
			resend: op('webhookSubscriptions.callbacks.resend'),
		},
		create: op('webhookSubscriptions.create'),
		deactivate: op('webhookSubscriptions.deactivate'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const signnowEndpointSchemas = {
	'applications.brand.delete': signnowSchemaEntry('applications.brand.delete'),
	'applications.brand.get': signnowSchemaEntry('applications.brand.get'),
	'applications.brand.update': signnowSchemaEntry('applications.brand.update'),
	'brands.create': signnowSchemaEntry('brands.create'),
	'brands.delete': signnowSchemaEntry('brands.delete'),
	'brands.get': signnowSchemaEntry('brands.get'),
	'brands.list': signnowSchemaEntry('brands.list'),
	'brands.resourcesEditor.delete': signnowSchemaEntry(
		'brands.resourcesEditor.delete',
	),
	'brands.resourcesEditor.get': signnowSchemaEntry(
		'brands.resourcesEditor.get',
	),
	'brands.resourcesEditor.update': signnowSchemaEntry(
		'brands.resourcesEditor.update',
	),
	'brands.resourcesEmailCcInvite.delete': signnowSchemaEntry(
		'brands.resourcesEmailCcInvite.delete',
	),
	'brands.resourcesEmailCcInvite.get': signnowSchemaEntry(
		'brands.resourcesEmailCcInvite.get',
	),
	'brands.resourcesEmailCcInvite.update': signnowSchemaEntry(
		'brands.resourcesEmailCcInvite.update',
	),
	'brands.resourcesEmailCcInviteCompleted.delete': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteCompleted.delete',
	),
	'brands.resourcesEmailCcInviteCompleted.get': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteCompleted.get',
	),
	'brands.resourcesEmailCcInviteCompleted.update': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteCompleted.update',
	),
	'brands.resourcesEmailCcInviteReassign.delete': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteReassign.delete',
	),
	'brands.resourcesEmailCcInviteReassign.get': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteReassign.get',
	),
	'brands.resourcesEmailCcInviteReassign.update': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteReassign.update',
	),
	'brands.resourcesEmailCcInviteSigned.delete': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteSigned.delete',
	),
	'brands.resourcesEmailCcInviteSigned.get': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteSigned.get',
	),
	'brands.resourcesEmailCcInviteSigned.update': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteSigned.update',
	),
	'brands.resourcesEmailCcInviteStepCompleted.delete': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteStepCompleted.delete',
	),
	'brands.resourcesEmailCcInviteStepCompleted.get': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteStepCompleted.get',
	),
	'brands.resourcesEmailCcInviteStepCompleted.update': signnowSchemaEntry(
		'brands.resourcesEmailCcInviteStepCompleted.update',
	),
	'brands.resourcesEmailGeneral.delete': signnowSchemaEntry(
		'brands.resourcesEmailGeneral.delete',
	),
	'brands.resourcesEmailGeneral.get': signnowSchemaEntry(
		'brands.resourcesEmailGeneral.get',
	),
	'brands.resourcesEmailGeneral.update': signnowSchemaEntry(
		'brands.resourcesEmailGeneral.update',
	),
	'brands.resourcesEmailInvite.delete': signnowSchemaEntry(
		'brands.resourcesEmailInvite.delete',
	),
	'brands.resourcesEmailInvite.get': signnowSchemaEntry(
		'brands.resourcesEmailInvite.get',
	),
	'brands.resourcesEmailInvite.update': signnowSchemaEntry(
		'brands.resourcesEmailInvite.update',
	),
	'brands.resourcesEmailInviteCanceled.delete': signnowSchemaEntry(
		'brands.resourcesEmailInviteCanceled.delete',
	),
	'brands.resourcesEmailInviteCanceled.get': signnowSchemaEntry(
		'brands.resourcesEmailInviteCanceled.get',
	),
	'brands.resourcesEmailInviteCanceled.update': signnowSchemaEntry(
		'brands.resourcesEmailInviteCanceled.update',
	),
	'brands.resourcesEmailInviteCompleted.delete': signnowSchemaEntry(
		'brands.resourcesEmailInviteCompleted.delete',
	),
	'brands.resourcesEmailInviteCompleted.get': signnowSchemaEntry(
		'brands.resourcesEmailInviteCompleted.get',
	),
	'brands.resourcesEmailInviteCompleted.update': signnowSchemaEntry(
		'brands.resourcesEmailInviteCompleted.update',
	),
	'brands.resourcesEmailInviteReassign.delete': signnowSchemaEntry(
		'brands.resourcesEmailInviteReassign.delete',
	),
	'brands.resourcesEmailInviteReassign.get': signnowSchemaEntry(
		'brands.resourcesEmailInviteReassign.get',
	),
	'brands.resourcesEmailInviteReassign.update': signnowSchemaEntry(
		'brands.resourcesEmailInviteReassign.update',
	),
	'brands.resourcesEmailInviteReminder.delete': signnowSchemaEntry(
		'brands.resourcesEmailInviteReminder.delete',
	),
	'brands.resourcesEmailInviteReminder.get': signnowSchemaEntry(
		'brands.resourcesEmailInviteReminder.get',
	),
	'brands.resourcesEmailInviteReminder.update': signnowSchemaEntry(
		'brands.resourcesEmailInviteReminder.update',
	),
	'brands.resourcesEmailLogo.create': signnowSchemaEntry(
		'brands.resourcesEmailLogo.create',
	),
	'brands.resourcesEmailLogo.delete': signnowSchemaEntry(
		'brands.resourcesEmailLogo.delete',
	),
	'brands.resourcesEmailLogo.get': signnowSchemaEntry(
		'brands.resourcesEmailLogo.get',
	),
	'brands.resourcesEmailLogo.update': signnowSchemaEntry(
		'brands.resourcesEmailLogo.update',
	),
	'brands.resourcesGeneral.delete': signnowSchemaEntry(
		'brands.resourcesGeneral.delete',
	),
	'brands.resourcesGeneral.get': signnowSchemaEntry(
		'brands.resourcesGeneral.get',
	),
	'brands.resourcesGeneral.update': signnowSchemaEntry(
		'brands.resourcesGeneral.update',
	),
	'brands.resourcesLogo.create': signnowSchemaEntry(
		'brands.resourcesLogo.create',
	),
	'brands.resourcesLogo.delete': signnowSchemaEntry(
		'brands.resourcesLogo.delete',
	),
	'brands.resourcesLogo.get': signnowSchemaEntry('brands.resourcesLogo.get'),
	'brands.resourcesLogo.update': signnowSchemaEntry(
		'brands.resourcesLogo.update',
	),
	'brands.resourcesSendInvite.delete': signnowSchemaEntry(
		'brands.resourcesSendInvite.delete',
	),
	'brands.resourcesSendInvite.get': signnowSchemaEntry(
		'brands.resourcesSendInvite.get',
	),
	'brands.resourcesSendInvite.update': signnowSchemaEntry(
		'brands.resourcesSendInvite.update',
	),
	'brands.templateFile.get': signnowSchemaEntry('brands.templateFile.get'),
	'brands.update': signnowSchemaEntry('brands.update'),
	'brands.uploadFile.create': signnowSchemaEntry('brands.uploadFile.create'),
	'crm.contacts.create': signnowSchemaEntry('crm.contacts.create'),
	'crm.contacts.delete': signnowSchemaEntry('crm.contacts.delete'),
	'crm.contacts.get': signnowSchemaEntry('crm.contacts.get'),
	'crm.contacts.import': signnowSchemaEntry('crm.contacts.import'),
	'crm.contacts.list': signnowSchemaEntry('crm.contacts.list'),
	'crm.contacts.update': signnowSchemaEntry('crm.contacts.update'),
	'crm.contactsGroups.list': signnowSchemaEntry('crm.contactsGroups.list'),
	'crm.contactsUsers.delete': signnowSchemaEntry('crm.contactsUsers.delete'),
	'crm.contactsUsers.get': signnowSchemaEntry('crm.contactsUsers.get'),
	'crm.contactsUsers.update': signnowSchemaEntry('crm.contactsUsers.update'),
	'crm.groups.create': signnowSchemaEntry('crm.groups.create'),
	'crm.groups.delete': signnowSchemaEntry('crm.groups.delete'),
	'crm.groups.get': signnowSchemaEntry('crm.groups.get'),
	'crm.groups.list': signnowSchemaEntry('crm.groups.list'),
	'crm.groups.update': signnowSchemaEntry('crm.groups.update'),
	'crm.groupsContacts.delete': signnowSchemaEntry('crm.groupsContacts.delete'),
	'crm.groupsContacts.get': signnowSchemaEntry('crm.groupsContacts.get'),
	'crm.groupsContacts.update': signnowSchemaEntry('crm.groupsContacts.update'),
	'crm.users.list': signnowSchemaEntry('crm.users.list'),
	'documentGenerations.status.get': signnowSchemaEntry(
		'documentGenerations.status.get',
	),
	'documentGenerations.upload': signnowSchemaEntry(
		'documentGenerations.upload',
	),
	'documentGenerations.url.create': signnowSchemaEntry(
		'documentGenerations.url.create',
	),
	'documentGroupTemplates.copies.get': signnowSchemaEntry(
		'documentGroupTemplates.copies.get',
	),
	'documentGroupTemplates.copy': signnowSchemaEntry(
		'documentGroupTemplates.copy',
	),
	'documentGroupTemplates.create': signnowSchemaEntry(
		'documentGroupTemplates.create',
	),
	'documentGroupTemplates.documentGroup.create': signnowSchemaEntry(
		'documentGroupTemplates.documentGroup.create',
	),
	'documentGroupTemplates.get': signnowSchemaEntry(
		'documentGroupTemplates.get',
	),
	'documentGroupTemplates.move': signnowSchemaEntry(
		'documentGroupTemplates.move',
	),
	'documentGroupTemplates.recipients.get': signnowSchemaEntry(
		'documentGroupTemplates.recipients.get',
	),
	'documentGroupTemplates.recipients.update': signnowSchemaEntry(
		'documentGroupTemplates.recipients.update',
	),
	'documentGroupTemplates.roles.create': signnowSchemaEntry(
		'documentGroupTemplates.roles.create',
	),
	'documentGroupTemplates.roles.delete': signnowSchemaEntry(
		'documentGroupTemplates.roles.delete',
	),
	'documentGroupTemplates.roles.deleteMany': signnowSchemaEntry(
		'documentGroupTemplates.roles.deleteMany',
	),
	'documentGroupTemplates.roles.get': signnowSchemaEntry(
		'documentGroupTemplates.roles.get',
	),
	'documentGroupTemplates.roles.update': signnowSchemaEntry(
		'documentGroupTemplates.roles.update',
	),
	'documentGroupTemplates.templates.create': signnowSchemaEntry(
		'documentGroupTemplates.templates.create',
	),
	'documentGroupTemplates.update': signnowSchemaEntry(
		'documentGroupTemplates.update',
	),
	'documentGroups.brand.delete': signnowSchemaEntry(
		'documentGroups.brand.delete',
	),
	'documentGroups.brand.get': signnowSchemaEntry('documentGroups.brand.get'),
	'documentGroups.brand.update': signnowSchemaEntry(
		'documentGroups.brand.update',
	),
	'documentGroups.copy': signnowSchemaEntry('documentGroups.copy'),
	'documentGroups.create': signnowSchemaEntry('documentGroups.create'),
	'documentGroups.delete': signnowSchemaEntry('documentGroups.delete'),
	'documentGroups.documentGroupTemplate.create': signnowSchemaEntry(
		'documentGroups.documentGroupTemplate.create',
	),
	'documentGroups.downloadall.create': signnowSchemaEntry(
		'documentGroups.downloadall.create',
	),
	'documentGroups.embeddedEditor.create': signnowSchemaEntry(
		'documentGroups.embeddedEditor.create',
	),
	'documentGroups.embeddedInvites.create': signnowSchemaEntry(
		'documentGroups.embeddedInvites.create',
	),
	'documentGroups.embeddedInvites.delete': signnowSchemaEntry(
		'documentGroups.embeddedInvites.delete',
	),
	'documentGroups.embeddedInvitesLink.create': signnowSchemaEntry(
		'documentGroups.embeddedInvitesLink.create',
	),
	'documentGroups.embeddedSending.create': signnowSchemaEntry(
		'documentGroups.embeddedSending.create',
	),
	'documentGroups.embeddedView.create': signnowSchemaEntry(
		'documentGroups.embeddedView.create',
	),
	'documentGroups.favorites.create': signnowSchemaEntry(
		'documentGroups.favorites.create',
	),
	'documentGroups.favorites.delete': signnowSchemaEntry(
		'documentGroups.favorites.delete',
	),
	'documentGroups.freeFormInvites.cancel': signnowSchemaEntry(
		'documentGroups.freeFormInvites.cancel',
	),
	'documentGroups.freeFormInvites.create': signnowSchemaEntry(
		'documentGroups.freeFormInvites.create',
	),
	'documentGroups.freeFormInvitesDocuments.get': signnowSchemaEntry(
		'documentGroups.freeFormInvitesDocuments.get',
	),
	'documentGroups.freeFormInvitesUsers.cancel': signnowSchemaEntry(
		'documentGroups.freeFormInvitesUsers.cancel',
	),
	'documentGroups.freeFormInvitesUsers.resend': signnowSchemaEntry(
		'documentGroups.freeFormInvitesUsers.resend',
	),
	'documentGroups.getDocumentGroup': signnowSchemaEntry(
		'documentGroups.getDocumentGroup',
	),
	'documentGroups.getDocumentGroupInfoV2': signnowSchemaEntry(
		'documentGroups.getDocumentGroupInfoV2',
	),
	'documentGroups.groupinvite.create': signnowSchemaEntry(
		'documentGroups.groupinvite.create',
	),
	'documentGroups.groupinvite.get': signnowSchemaEntry(
		'documentGroups.groupinvite.get',
	),
	'documentGroups.groupinviteCancelinvite.create': signnowSchemaEntry(
		'documentGroups.groupinviteCancelinvite.create',
	),
	'documentGroups.groupinviteInvitestepEmails.get': signnowSchemaEntry(
		'documentGroups.groupinviteInvitestepEmails.get',
	),
	'documentGroups.groupinviteInvitestepUpdate.create': signnowSchemaEntry(
		'documentGroups.groupinviteInvitestepUpdate.create',
	),
	'documentGroups.groupinvitePendinginvites.get': signnowSchemaEntry(
		'documentGroups.groupinvitePendinginvites.get',
	),
	'documentGroups.groupinviteResendinvites.create': signnowSchemaEntry(
		'documentGroups.groupinviteResendinvites.create',
	),
	'documentGroups.historyfull.get': signnowSchemaEntry(
		'documentGroups.historyfull.get',
	),
	'documentGroups.inviteCorrection.create': signnowSchemaEntry(
		'documentGroups.inviteCorrection.create',
	),
	'documentGroups.invitesFullDecline.create': signnowSchemaEntry(
		'documentGroups.invitesFullDecline.create',
	),
	'documentGroups.metadata.delete': signnowSchemaEntry(
		'documentGroups.metadata.delete',
	),
	'documentGroups.metadata.get': signnowSchemaEntry(
		'documentGroups.metadata.get',
	),
	'documentGroups.metadata.update': signnowSchemaEntry(
		'documentGroups.metadata.update',
	),
	'documentGroups.move': signnowSchemaEntry('documentGroups.move'),
	'documentGroups.prefillTexts.update': signnowSchemaEntry(
		'documentGroups.prefillTexts.update',
	),
	'documentGroups.recipients.get': signnowSchemaEntry(
		'documentGroups.recipients.get',
	),
	'documentGroups.recipients.update': signnowSchemaEntry(
		'documentGroups.recipients.update',
	),
	'documentGroups.roles.create': signnowSchemaEntry(
		'documentGroups.roles.create',
	),
	'documentGroups.roles.delete': signnowSchemaEntry(
		'documentGroups.roles.delete',
	),
	'documentGroups.roles.deleteMany': signnowSchemaEntry(
		'documentGroups.roles.deleteMany',
	),
	'documentGroups.roles.get': signnowSchemaEntry('documentGroups.roles.get'),
	'documentGroups.roles.update': signnowSchemaEntry(
		'documentGroups.roles.update',
	),
	'documentGroups.scheduledInvite.create': signnowSchemaEntry(
		'documentGroups.scheduledInvite.create',
	),
	'documentGroups.scheduledInvite.delete': signnowSchemaEntry(
		'documentGroups.scheduledInvite.delete',
	),
	'documentGroups.scheduledInvite.send': signnowSchemaEntry(
		'documentGroups.scheduledInvite.send',
	),
	'documentGroups.scheduledInvite.update': signnowSchemaEntry(
		'documentGroups.scheduledInvite.update',
	),
	'documentGroups.send': signnowSchemaEntry('documentGroups.send'),
	'documentGroups.sendEmail.create': signnowSchemaEntry(
		'documentGroups.sendEmail.create',
	),
	'documentGroups.signingLinks.create': signnowSchemaEntry(
		'documentGroups.signingLinks.create',
	),
	'documentGroups.updateEditDocumentGroup': signnowSchemaEntry(
		'documentGroups.updateEditDocumentGroup',
	),
	'documentGroups.updateRenameDocumentGroup': signnowSchemaEntry(
		'documentGroups.updateRenameDocumentGroup',
	),
	'documents.attachment.download': signnowSchemaEntry(
		'documents.attachment.download',
	),
	'documents.brand.delete': signnowSchemaEntry('documents.brand.delete'),
	'documents.brand.get': signnowSchemaEntry('documents.brand.get'),
	'documents.brand.update': signnowSchemaEntry('documents.brand.update'),
	'documents.customHistoryEvent.create': signnowSchemaEntry(
		'documents.customHistoryEvent.create',
	),
	'documents.delete': signnowSchemaEntry('documents.delete'),
	'documents.download': signnowSchemaEntry('documents.download'),
	'documents.downloadLink.create': signnowSchemaEntry(
		'documents.downloadLink.create',
	),
	'documents.embeddedEditor.create': signnowSchemaEntry(
		'documents.embeddedEditor.create',
	),
	'documents.embeddedInvites.create': signnowSchemaEntry(
		'documents.embeddedInvites.create',
	),
	'documents.embeddedInvites.delete': signnowSchemaEntry(
		'documents.embeddedInvites.delete',
	),
	'documents.embeddedInvitesLink.create': signnowSchemaEntry(
		'documents.embeddedInvitesLink.create',
	),
	'documents.embeddedSending.create': signnowSchemaEntry(
		'documents.embeddedSending.create',
	),
	'documents.embeddedView.create': signnowSchemaEntry(
		'documents.embeddedView.create',
	),
	'documents.favorites.create': signnowSchemaEntry(
		'documents.favorites.create',
	),
	'documents.favorites.delete': signnowSchemaEntry(
		'documents.favorites.delete',
	),
	'documents.fieldInvitesFullDecline.create': signnowSchemaEntry(
		'documents.fieldInvitesFullDecline.create',
	),
	'documents.fieldInvitesFullDecline.get': signnowSchemaEntry(
		'documents.fieldInvitesFullDecline.get',
	),
	'documents.fieldextract.create': signnowSchemaEntry(
		'documents.fieldextract.create',
	),
	'documents.fieldinvitecancel.update': signnowSchemaEntry(
		'documents.fieldinvitecancel.update',
	),
	'documents.fields.get': signnowSchemaEntry('documents.fields.get'),
	'documents.freeFormInvites.get': signnowSchemaEntry(
		'documents.freeFormInvites.get',
	),
	'documents.get': signnowSchemaEntry('documents.get'),
	'documents.historyfull.get': signnowSchemaEntry('documents.historyfull.get'),
	'documents.integrationObjectSmartfields.create': signnowSchemaEntry(
		'documents.integrationObjectSmartfields.create',
	),
	'documents.integrationObjects.create': signnowSchemaEntry(
		'documents.integrationObjects.create',
	),
	'documents.integrationObjects.delete': signnowSchemaEntry(
		'documents.integrationObjects.delete',
	),
	'documents.integrationObjects.get': signnowSchemaEntry(
		'documents.integrationObjects.get',
	),
	'documents.invites.send': signnowSchemaEntry('documents.invites.send'),
	'documents.merge': signnowSchemaEntry('documents.merge'),
	'documents.metadata.get': signnowSchemaEntry('documents.metadata.get'),
	'documents.metadata.update': signnowSchemaEntry('documents.metadata.update'),
	'documents.move': signnowSchemaEntry('documents.move'),
	'documents.prefillTexts.update': signnowSchemaEntry(
		'documents.prefillTexts.update',
	),
	'documents.roles.delete': signnowSchemaEntry('documents.roles.delete'),
	'documents.roles.deleteMany': signnowSchemaEntry(
		'documents.roles.deleteMany',
	),
	'documents.roles.get': signnowSchemaEntry('documents.roles.get'),
	'documents.scheduledInvite.create': signnowSchemaEntry(
		'documents.scheduledInvite.create',
	),
	'documents.scheduledInvite.delete': signnowSchemaEntry(
		'documents.scheduledInvite.delete',
	),
	'documents.scheduledInvite.send': signnowSchemaEntry(
		'documents.scheduledInvite.send',
	),
	'documents.scheduledInvite.update': signnowSchemaEntry(
		'documents.scheduledInvite.update',
	),
	'documents.templateRoutingDetail.get': signnowSchemaEntry(
		'documents.templateRoutingDetail.get',
	),
	'documents.templateRoutingDetail.update': signnowSchemaEntry(
		'documents.templateRoutingDetail.update',
	),
	'documents.triggerFieldinvite.create': signnowSchemaEntry(
		'documents.triggerFieldinvite.create',
	),
	'documents.update': signnowSchemaEntry('documents.update'),
	'documents.upload': signnowSchemaEntry('documents.upload'),
	'documents.url.create': signnowSchemaEntry('documents.url.create'),
	'favorites.get': signnowSchemaEntry('favorites.get'),
	'faxes.send': signnowSchemaEntry('faxes.send'),
	'fieldInvite.create': signnowSchemaEntry('fieldInvite.create'),
	'fieldInvite.delete': signnowSchemaEntry('fieldInvite.delete'),
	'fieldinvite.resend': signnowSchemaEntry('fieldinvite.resend'),
	'folders.documentTemplatesPinned.get': signnowSchemaEntry(
		'folders.documentTemplatesPinned.get',
	),
	'folders.documents.update': signnowSchemaEntry('folders.documents.update'),
	'folders.get': signnowSchemaEntry('folders.get'),
	'import.documentTemplates.create': signnowSchemaEntry(
		'import.documentTemplates.create',
	),
	'invites.cancel': signnowSchemaEntry('invites.cancel'),
	'link.create': signnowSchemaEntry('link.create'),
	'merchantAccounts.create': signnowSchemaEntry('merchantAccounts.create'),
	'merchantAccounts.delete': signnowSchemaEntry('merchantAccounts.delete'),
	'merchantAccounts.get': signnowSchemaEntry('merchantAccounts.get'),
	'organizations.activity.get': signnowSchemaEntry(
		'organizations.activity.get',
	),
	'organizations.admins.create': signnowSchemaEntry(
		'organizations.admins.create',
	),
	'organizations.admins.delete': signnowSchemaEntry(
		'organizations.admins.delete',
	),
	'organizations.admins.list': signnowSchemaEntry('organizations.admins.list'),
	'organizations.admins.update': signnowSchemaEntry(
		'organizations.admins.update',
	),
	'organizations.adminsAccept.create': signnowSchemaEntry(
		'organizations.adminsAccept.create',
	),
	'organizations.adminsDecline.create': signnowSchemaEntry(
		'organizations.adminsDecline.create',
	),
	'organizations.allowedTeamAdmins.create': signnowSchemaEntry(
		'organizations.allowedTeamAdmins.create',
	),
	'organizations.allowedTeamAdmins.get': signnowSchemaEntry(
		'organizations.allowedTeamAdmins.get',
	),
	'organizations.allowedTeamAdmins.update': signnowSchemaEntry(
		'organizations.allowedTeamAdmins.update',
	),
	'organizations.brand.delete': signnowSchemaEntry(
		'organizations.brand.delete',
	),
	'organizations.brand.get': signnowSchemaEntry('organizations.brand.get'),
	'organizations.brand.update': signnowSchemaEntry(
		'organizations.brand.update',
	),
	'organizations.brands.create': signnowSchemaEntry(
		'organizations.brands.create',
	),
	'organizations.brands.delete': signnowSchemaEntry(
		'organizations.brands.delete',
	),
	'organizations.brands.getOrganizationBrand': signnowSchemaEntry(
		'organizations.brands.getOrganizationBrand',
	),
	'organizations.brands.getOrganizationBrands': signnowSchemaEntry(
		'organizations.brands.getOrganizationBrands',
	),
	'organizations.brands.update': signnowSchemaEntry(
		'organizations.brands.update',
	),
	'organizations.brandsResourcesEditor.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEditor.delete',
	),
	'organizations.brandsResourcesEditor.get': signnowSchemaEntry(
		'organizations.brandsResourcesEditor.get',
	),
	'organizations.brandsResourcesEditor.update': signnowSchemaEntry(
		'organizations.brandsResourcesEditor.update',
	),
	'organizations.brandsResourcesEmailGeneral.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEmailGeneral.delete',
	),
	'organizations.brandsResourcesEmailGeneral.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailGeneral.get',
	),
	'organizations.brandsResourcesEmailGeneral.update': signnowSchemaEntry(
		'organizations.brandsResourcesEmailGeneral.update',
	),
	'organizations.brandsResourcesEmailInvite.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInvite.delete',
	),
	'organizations.brandsResourcesEmailInvite.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInvite.get',
	),
	'organizations.brandsResourcesEmailInvite.update': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInvite.update',
	),
	'organizations.brandsResourcesEmailInviteCanceled.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteCanceled.delete',
	),
	'organizations.brandsResourcesEmailInviteCanceled.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteCanceled.get',
	),
	'organizations.brandsResourcesEmailInviteCanceled.update': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteCanceled.update',
	),
	'organizations.brandsResourcesEmailInviteCompleted.delete':
		signnowSchemaEntry(
			'organizations.brandsResourcesEmailInviteCompleted.delete',
		),
	'organizations.brandsResourcesEmailInviteCompleted.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteCompleted.get',
	),
	'organizations.brandsResourcesEmailInviteCompleted.update':
		signnowSchemaEntry(
			'organizations.brandsResourcesEmailInviteCompleted.update',
		),
	'organizations.brandsResourcesEmailInviteReassign.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReassign.delete',
	),
	'organizations.brandsResourcesEmailInviteReassign.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReassign.get',
	),
	'organizations.brandsResourcesEmailInviteReassign.update': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReassign.update',
	),
	'organizations.brandsResourcesEmailInviteReminder.delete': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReminder.delete',
	),
	'organizations.brandsResourcesEmailInviteReminder.get': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReminder.get',
	),
	'organizations.brandsResourcesEmailInviteReminder.update': signnowSchemaEntry(
		'organizations.brandsResourcesEmailInviteReminder.update',
	),
	'organizations.brandsResourcesGeneral.delete': signnowSchemaEntry(
		'organizations.brandsResourcesGeneral.delete',
	),
	'organizations.brandsResourcesGeneral.get': signnowSchemaEntry(
		'organizations.brandsResourcesGeneral.get',
	),
	'organizations.brandsResourcesGeneral.update': signnowSchemaEntry(
		'organizations.brandsResourcesGeneral.update',
	),
	'organizations.brandsResourcesLogo.create': signnowSchemaEntry(
		'organizations.brandsResourcesLogo.create',
	),
	'organizations.brandsResourcesLogo.delete': signnowSchemaEntry(
		'organizations.brandsResourcesLogo.delete',
	),
	'organizations.brandsResourcesLogo.get': signnowSchemaEntry(
		'organizations.brandsResourcesLogo.get',
	),
	'organizations.create': signnowSchemaEntry('organizations.create'),
	'organizations.delete': signnowSchemaEntry('organizations.delete'),
	'organizations.documents.search': signnowSchemaEntry(
		'organizations.documents.search',
	),
	'organizations.get': signnowSchemaEntry('organizations.get'),
	'organizations.logo.create': signnowSchemaEntry('organizations.logo.create'),
	'organizations.logo.delete': signnowSchemaEntry('organizations.logo.delete'),
	'organizations.members.create': signnowSchemaEntry(
		'organizations.members.create',
	),
	'organizations.members.delete': signnowSchemaEntry(
		'organizations.members.delete',
	),
	'organizations.members.list': signnowSchemaEntry(
		'organizations.members.list',
	),
	'organizations.membersAccept.create': signnowSchemaEntry(
		'organizations.membersAccept.create',
	),
	'organizations.membersDecline.create': signnowSchemaEntry(
		'organizations.membersDecline.create',
	),
	'organizations.membersLastLogins.export': signnowSchemaEntry(
		'organizations.membersLastLogins.export',
	),
	'organizations.membersLastLogins.get': signnowSchemaEntry(
		'organizations.membersLastLogins.get',
	),
	'organizations.merchantaccount.create': signnowSchemaEntry(
		'organizations.merchantaccount.create',
	),
	'organizations.merchantaccount.delete': signnowSchemaEntry(
		'organizations.merchantaccount.delete',
	),
	'organizations.merchantaccount.get': signnowSchemaEntry(
		'organizations.merchantaccount.get',
	),
	'organizations.move': signnowSchemaEntry('organizations.move'),
	'organizations.settings.get': signnowSchemaEntry(
		'organizations.settings.get',
	),
	'organizations.settings.update': signnowSchemaEntry(
		'organizations.settings.update',
	),
	'organizations.update': signnowSchemaEntry('organizations.update'),
	'organizations.usersActivity.export': signnowSchemaEntry(
		'organizations.usersActivity.export',
	),
	'organizations.usersActivity.get': signnowSchemaEntry(
		'organizations.usersActivity.get',
	),
	'paidRequestLogs.export': signnowSchemaEntry('paidRequestLogs.export'),
	'paidRequestLogs.get': signnowSchemaEntry('paidRequestLogs.get'),
	'paidRequestMonthlyTotals.get': signnowSchemaEntry(
		'paidRequestMonthlyTotals.get',
	),
	'paidRequestTotals.get': signnowSchemaEntry('paidRequestTotals.get'),
	'requestLogs.getLogs': signnowSchemaEntry('requestLogs.getLogs'),
	'requestLogs.getRequestLog': signnowSchemaEntry('requestLogs.getRequestLog'),
	'search.get': signnowSchemaEntry('search.get'),
	'sharedEntities.create': signnowSchemaEntry('sharedEntities.create'),
	'signingSessionSettings.create': signnowSchemaEntry(
		'signingSessionSettings.create',
	),
	'signingSessionSettings.delete': signnowSchemaEntry(
		'signingSessionSettings.delete',
	),
	'signingSessionSettings.get': signnowSchemaEntry(
		'signingSessionSettings.get',
	),
	'teams.admin.create': signnowSchemaEntry('teams.admin.create'),
	'teams.admin.delete': signnowSchemaEntry('teams.admin.delete'),
	'teams.admins.get': signnowSchemaEntry('teams.admins.get'),
	'teams.create': signnowSchemaEntry('teams.create'),
	'teams.delete': signnowSchemaEntry('teams.delete'),
	'teams.getTeam': signnowSchemaEntry('teams.getTeam'),
	'teams.getUserSTeams': signnowSchemaEntry('teams.getUserSTeams'),
	'teams.members.get': signnowSchemaEntry('teams.members.get'),
	'teams.request.create': signnowSchemaEntry('teams.request.create'),
	'teams.request.get': signnowSchemaEntry('teams.request.get'),
	'teams.request.updateAcceptOrDeclineInvitationToATeam': signnowSchemaEntry(
		'teams.request.updateAcceptOrDeclineInvitationToATeam',
	),
	'teams.request.updateTeamInviteStatus': signnowSchemaEntry(
		'teams.request.updateTeamInviteStatus',
	),
	'teams.sharedDocumentFolder.create': signnowSchemaEntry(
		'teams.sharedDocumentFolder.create',
	),
	'teams.sharedDocumentFolder.delete': signnowSchemaEntry(
		'teams.sharedDocumentFolder.delete',
	),
	'teams.transferownership.create': signnowSchemaEntry(
		'teams.transferownership.create',
	),
	'teams.update': signnowSchemaEntry('teams.update'),
	'teams.user.delete': signnowSchemaEntry('teams.user.delete'),
	'templates.bulkinvite.create': signnowSchemaEntry(
		'templates.bulkinvite.create',
	),
	'templates.copies.list': signnowSchemaEntry('templates.copies.list'),
	'templates.copyDocumentFromTemplate': signnowSchemaEntry(
		'templates.copyDocumentFromTemplate',
	),
	'templates.copyDuplicateATemplate': signnowSchemaEntry(
		'templates.copyDuplicateATemplate',
	),
	'templates.create': signnowSchemaEntry('templates.create'),
	'templates.roles.create': signnowSchemaEntry('templates.roles.create'),
	'templates.roles.delete': signnowSchemaEntry('templates.roles.delete'),
	'templates.roles.get': signnowSchemaEntry('templates.roles.get'),
	'templates.roles.update': signnowSchemaEntry('templates.roles.update'),
	'trash.delete': signnowSchemaEntry('trash.delete'),
	'users.documentgroupTemplates.get': signnowSchemaEntry(
		'users.documentgroupTemplates.get',
	),
	'users.documentgroups.get': signnowSchemaEntry('users.documentgroups.get'),
	'users.folder.create': signnowSchemaEntry('users.folder.create'),
	'users.folder.delete': signnowSchemaEntry('users.folder.delete'),
	'users.folder.list': signnowSchemaEntry('users.folder.list'),
	'users.folder.update': signnowSchemaEntry('users.folder.update'),
	'users.getCurrent': signnowSchemaEntry('users.getCurrent'),
	'users.update': signnowSchemaEntry('users.update'),
	'webhookSubscriptions.activate': signnowSchemaEntry(
		'webhookSubscriptions.activate',
	),
	'webhookSubscriptions.callbacks.get': signnowSchemaEntry(
		'webhookSubscriptions.callbacks.get',
	),
	'webhookSubscriptions.callbacks.listListOfCallbacks': signnowSchemaEntry(
		'webhookSubscriptions.callbacks.listListOfCallbacks',
	),
	'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription':
		signnowSchemaEntry(
			'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription',
		),
	'webhookSubscriptions.callbacks.resend': signnowSchemaEntry(
		'webhookSubscriptions.callbacks.resend',
	),
	'webhookSubscriptions.create': signnowSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.deactivate': signnowSchemaEntry(
		'webhookSubscriptions.deactivate',
	),
	'webhookSubscriptions.delete': signnowSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': signnowSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': signnowSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': signnowSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof signnowEndpointsNested>;

export const signnowEndpointMeta = {
	'applications.brand.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign brand from application.',
	},
	'applications.brand.get': {
		riskLevel: 'read',
		description: 'Get brand of application.',
	},
	'applications.brand.update': {
		riskLevel: 'destructive',
		description: 'Assign brand to application.',
	},
	'brands.create': {
		riskLevel: 'write',
		description: 'Create brand (POST /v2/brands).',
	},
	'brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete brand (DELETE /v2/brands/{brand_id}).',
	},
	'brands.get': {
		riskLevel: 'read',
		description: 'Get brand (GET /v2/brands/{brand_id}).',
	},
	'brands.list': {
		riskLevel: 'read',
		description: 'Get all brands (GET /v2/brands).',
	},
	'brands.resourcesEditor.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete editor brand resource.',
	},
	'brands.resourcesEditor.get': {
		riskLevel: 'read',
		description: 'Get editor brand resource.',
	},
	'brands.resourcesEditor.update': {
		riskLevel: 'write',
		description: 'Create and edit editor brand resource.',
	},
	'brands.resourcesEmailCcInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete invite CC email branding.',
	},
	'brands.resourcesEmailCcInvite.get': {
		riskLevel: 'read',
		description: 'Get invite CC email branding.',
	},
	'brands.resourcesEmailCcInvite.update': {
		riskLevel: 'destructive',
		description: 'Brand invite CC email.',
	},
	'brands.resourcesEmailCcInviteCompleted.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete invite completed CC email branding.',
	},
	'brands.resourcesEmailCcInviteCompleted.get': {
		riskLevel: 'read',
		description: 'Get invite completed CC email branding.',
	},
	'brands.resourcesEmailCcInviteCompleted.update': {
		riskLevel: 'destructive',
		description: 'Brand invite completed CC email.',
	},
	'brands.resourcesEmailCcInviteReassign.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete reassign CC email branding.',
	},
	'brands.resourcesEmailCcInviteReassign.get': {
		riskLevel: 'read',
		description: 'Get reassign CC email branding.',
	},
	'brands.resourcesEmailCcInviteReassign.update': {
		riskLevel: 'destructive',
		description: 'Brand reassign CC email.',
	},
	'brands.resourcesEmailCcInviteSigned.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete freeform signed CC email branding.',
	},
	'brands.resourcesEmailCcInviteSigned.get': {
		riskLevel: 'read',
		description: 'Get freeform signed CC email branding.',
	},
	'brands.resourcesEmailCcInviteSigned.update': {
		riskLevel: 'write',
		description: 'Brand freeform signed CC email.',
	},
	'brands.resourcesEmailCcInviteStepCompleted.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete step completed CC email branding.',
	},
	'brands.resourcesEmailCcInviteStepCompleted.get': {
		riskLevel: 'read',
		description: 'Get step completed CC email branding.',
	},
	'brands.resourcesEmailCcInviteStepCompleted.update': {
		riskLevel: 'write',
		description: 'Brand step completed CC email.',
	},
	'brands.resourcesEmailGeneral.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email general resource.',
	},
	'brands.resourcesEmailGeneral.get': {
		riskLevel: 'read',
		description: 'Get email general resource.',
	},
	'brands.resourcesEmailGeneral.update': {
		riskLevel: 'write',
		description: 'Add and edit email general branding.',
	},
	'brands.resourcesEmailInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email invite resource.',
	},
	'brands.resourcesEmailInvite.get': {
		riskLevel: 'read',
		description: 'Get email invite resource.',
	},
	'brands.resourcesEmailInvite.update': {
		riskLevel: 'destructive',
		description: 'Add and edit branding for email invite.',
	},
	'brands.resourcesEmailInviteCanceled.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email canceled resource.',
	},
	'brands.resourcesEmailInviteCanceled.get': {
		riskLevel: 'read',
		description: 'Get email canceled resource.',
	},
	'brands.resourcesEmailInviteCanceled.update': {
		riskLevel: 'destructive',
		description: 'Add and edit branding for canceled invite emails.',
	},
	'brands.resourcesEmailInviteCompleted.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email completed resource.',
	},
	'brands.resourcesEmailInviteCompleted.get': {
		riskLevel: 'read',
		description: 'Get email completed resource.',
	},
	'brands.resourcesEmailInviteCompleted.update': {
		riskLevel: 'write',
		description: 'Add and edit branding for completed emails.',
	},
	'brands.resourcesEmailInviteReassign.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email reassign resource.',
	},
	'brands.resourcesEmailInviteReassign.get': {
		riskLevel: 'read',
		description: 'Get email reassign resource.',
	},
	'brands.resourcesEmailInviteReassign.update': {
		riskLevel: 'destructive',
		description: 'Add and edit branding for reassign emails.',
	},
	'brands.resourcesEmailInviteReminder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email reminder resource.',
	},
	'brands.resourcesEmailInviteReminder.get': {
		riskLevel: 'read',
		description: 'Get email reminder resource.',
	},
	'brands.resourcesEmailInviteReminder.update': {
		riskLevel: 'write',
		description: 'Add and edit branding for reminder emails.',
	},
	'brands.resourcesEmailLogo.create': {
		riskLevel: 'write',
		description: 'Create email logo brand resource.',
	},
	'brands.resourcesEmailLogo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete email logo brand resource.',
	},
	'brands.resourcesEmailLogo.get': {
		riskLevel: 'read',
		description: 'Get email logo brand resource.',
	},
	'brands.resourcesEmailLogo.update': {
		riskLevel: 'write',
		description: 'Add and update email logo for brand from URL.',
	},
	'brands.resourcesGeneral.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete general brand resource.',
	},
	'brands.resourcesGeneral.get': {
		riskLevel: 'read',
		description: 'Get general brand resource.',
	},
	'brands.resourcesGeneral.update': {
		riskLevel: 'write',
		description: 'Create and edit general brand resource.',
	},
	'brands.resourcesLogo.create': {
		riskLevel: 'write',
		description: 'Create logo brand resource.',
	},
	'brands.resourcesLogo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete logo brand resource.',
	},
	'brands.resourcesLogo.get': {
		riskLevel: 'read',
		description: 'Get logo brand resource.',
	},
	'brands.resourcesLogo.update': {
		riskLevel: 'write',
		description: 'Add and change logo from URL.',
	},
	'brands.resourcesSendInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete send invite brand resource.',
	},
	'brands.resourcesSendInvite.get': {
		riskLevel: 'read',
		description: 'Get send invite brand resource.',
	},
	'brands.resourcesSendInvite.update': {
		riskLevel: 'destructive',
		description: 'Create and edit send invite brand resource.',
	},
	'brands.templateFile.get': {
		riskLevel: 'read',
		description: 'Get brand template file.',
	},
	'brands.update': {
		riskLevel: 'write',
		description: 'Change brand (PUT /v2/brands/{brand_id}).',
	},
	'brands.uploadFile.create': {
		riskLevel: 'write',
		description: 'Create brand from template file.',
	},
	'crm.contacts.create': {
		riskLevel: 'write',
		description: 'Create CRM contact (POST /v2/crm/contacts).',
	},
	'crm.contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a CRM contact.',
	},
	'crm.contacts.get': {
		riskLevel: 'read',
		description: 'Get CRM contact info.',
	},
	'crm.contacts.import': {
		riskLevel: 'destructive',
		description: 'Import CRM contacts in bulk.',
	},
	'crm.contacts.list': {
		riskLevel: 'read',
		description: 'Get the list of CRM contacts.',
	},
	'crm.contacts.update': {
		riskLevel: 'write',
		description: 'Update a CRM contact.',
	},
	'crm.contactsGroups.list': {
		riskLevel: 'read',
		description: 'Get contact groups list by contact.',
	},
	'crm.contactsUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke access to shared contact.',
	},
	'crm.contactsUsers.get': {
		riskLevel: 'read',
		description: 'Get users by contact.',
	},
	'crm.contactsUsers.update': {
		riskLevel: 'write',
		description: 'Share contact with other users.',
	},
	'crm.groups.create': {
		riskLevel: 'write',
		description: 'Create contact group.',
	},
	'crm.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove contact group.',
	},
	'crm.groups.get': {
		riskLevel: 'read',
		description: 'Get contact group (GET /v2/crm/groups/{group_id}).',
	},
	'crm.groups.list': {
		riskLevel: 'read',
		description: 'Get the list of groups.',
	},
	'crm.groups.update': {
		riskLevel: 'write',
		description: 'Update contact group.',
	},
	'crm.groupsContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove contact from group.',
	},
	'crm.groupsContacts.get': {
		riskLevel: 'read',
		description: 'Get contacts from group.',
	},
	'crm.groupsContacts.update': {
		riskLevel: 'write',
		description: 'Add contact to group.',
	},
	'crm.users.list': {
		riskLevel: 'read',
		description: 'Get the list of CRM users.',
	},
	'documentGenerations.status.get': {
		riskLevel: 'read',
		description: 'Get document generation status.',
	},
	'documentGenerations.upload': {
		riskLevel: 'destructive',
		description: 'Generate document from uploaded file.',
	},
	'documentGenerations.url.create': {
		riskLevel: 'destructive',
		description: 'Generate document from URL.',
	},
	'documentGroupTemplates.copies.get': {
		riskLevel: 'read',
		description: 'Get doc groups created from template.',
	},
	'documentGroupTemplates.copy': {
		riskLevel: 'write',
		description: 'Copy doc group template.',
	},
	'documentGroupTemplates.create': {
		riskLevel: 'write',
		description: 'Create doc group template.',
	},
	'documentGroupTemplates.documentGroup.create': {
		riskLevel: 'write',
		description: 'Create doc group from template.',
	},
	'documentGroupTemplates.get': {
		riskLevel: 'read',
		description: 'Get doc group template info.',
	},
	'documentGroupTemplates.move': {
		riskLevel: 'write',
		description: 'Move doc group template.',
	},
	'documentGroupTemplates.recipients.get': {
		riskLevel: 'read',
		description: 'Get doc group template recipients.',
	},
	'documentGroupTemplates.recipients.update': {
		riskLevel: 'write',
		description: 'Edit doc group template recipients.',
	},
	'documentGroupTemplates.roles.create': {
		riskLevel: 'write',
		description: 'Share document group template.',
	},
	'documentGroupTemplates.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document group template from user.',
	},
	'documentGroupTemplates.roles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document group template from all users.',
	},
	'documentGroupTemplates.roles.get': {
		riskLevel: 'read',
		description: 'Get document group template roles.',
	},
	'documentGroupTemplates.roles.update': {
		riskLevel: 'write',
		description: 'Update document group template role.',
	},
	'documentGroupTemplates.templates.create': {
		riskLevel: 'write',
		description: 'Add template to doc group template.',
	},
	'documentGroupTemplates.update': {
		riskLevel: 'write',
		description: 'Edit doc group template.',
	},
	'documentGroups.brand.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign brand from doc group.',
	},
	'documentGroups.brand.get': {
		riskLevel: 'read',
		description: 'Get brand of doc group.',
	},
	'documentGroups.brand.update': {
		riskLevel: 'destructive',
		description: 'Assign brand to doc group.',
	},
	'documentGroups.copy': {
		riskLevel: 'write',
		description: 'Create a copy of doc group.',
	},
	'documentGroups.create': {
		riskLevel: 'write',
		description: 'Create document group.',
	},
	'documentGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete document group.',
	},
	'documentGroups.documentGroupTemplate.create': {
		riskLevel: 'write',
		description: 'Create doc group template from doc group.',
	},
	'documentGroups.downloadall.create': {
		riskLevel: 'write',
		description: 'Download document group.',
	},
	'documentGroups.embeddedEditor.create': {
		riskLevel: 'destructive',
		description: 'Create link for doc group.',
	},
	'documentGroups.embeddedInvites.create': {
		riskLevel: 'destructive',
		description: 'Create embedded invite.',
	},
	'documentGroups.embeddedInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete embedded invites.',
	},
	'documentGroups.embeddedInvitesLink.create': {
		riskLevel: 'destructive',
		description: 'Generate embedded invite link.',
	},
	'documentGroups.embeddedSending.create': {
		riskLevel: 'destructive',
		description: 'Create link for doc group.',
	},
	'documentGroups.embeddedView.create': {
		riskLevel: 'destructive',
		description: 'Create document group embedded view link.',
	},
	'documentGroups.favorites.create': {
		riskLevel: 'write',
		description: 'Mark doc group as favorite.',
	},
	'documentGroups.favorites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove doc group from favorites.',
	},
	'documentGroups.freeFormInvites.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel invites for all signers.',
	},
	'documentGroups.freeFormInvites.create': {
		riskLevel: 'destructive',
		description: 'Create freeform invite.',
	},
	'documentGroups.freeFormInvitesDocuments.get': {
		riskLevel: 'read',
		description: 'Get freeform invites.',
	},
	'documentGroups.freeFormInvitesUsers.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel invite for one signer.',
	},
	'documentGroups.freeFormInvitesUsers.resend': {
		riskLevel: 'destructive',
		description: 'Resend freeform invite.',
	},
	'documentGroups.getDocumentGroup': {
		riskLevel: 'read',
		description: 'Get document group (GET /documentgroup/{document_group_id}).',
	},
	'documentGroups.getDocumentGroupInfoV2': {
		riskLevel: 'read',
		description: 'Get document group info (v.2).',
	},
	'documentGroups.groupinvite.create': {
		riskLevel: 'destructive',
		description: 'Send document group invite.',
	},
	'documentGroups.groupinvite.get': {
		riskLevel: 'read',
		description: 'Get doc group invite.',
	},
	'documentGroups.groupinviteCancelinvite.create': {
		riskLevel: 'destructive',
		description: 'Cancel doc group invite.',
	},
	'documentGroups.groupinviteInvitestepEmails.get': {
		riskLevel: 'read',
		description: 'Get emails of the invite step.',
	},
	'documentGroups.groupinviteInvitestepUpdate.create': {
		riskLevel: 'destructive',
		description: 'Update doc group invite.',
	},
	'documentGroups.groupinvitePendinginvites.get': {
		riskLevel: 'read',
		description: 'Get pending group invites.',
	},
	'documentGroups.groupinviteResendinvites.create': {
		riskLevel: 'destructive',
		description: 'Resend doc group invite.',
	},
	'documentGroups.historyfull.get': {
		riskLevel: 'read',
		description: 'Get document group history.',
	},
	'documentGroups.inviteCorrection.create': {
		riskLevel: 'write',
		description: 'Initiate DG correction.',
	},
	'documentGroups.invitesFullDecline.create': {
		riskLevel: 'destructive',
		description: 'Decline group invite.',
	},
	'documentGroups.metadata.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove metadata from doc group.',
	},
	'documentGroups.metadata.get': {
		riskLevel: 'read',
		description: 'Get metadata of doc group.',
	},
	'documentGroups.metadata.update': {
		riskLevel: 'write',
		description: 'Add metadata to doc group.',
	},
	'documentGroups.move': {
		riskLevel: 'write',
		description: 'Move document group.',
	},
	'documentGroups.prefillTexts.update': {
		riskLevel: 'write',
		description: 'Prefill text fields in doc group.',
	},
	'documentGroups.recipients.get': {
		riskLevel: 'read',
		description: 'Get doc group recipients.',
	},
	'documentGroups.recipients.update': {
		riskLevel: 'write',
		description: 'Edit doc group recipients.',
	},
	'documentGroups.roles.create': {
		riskLevel: 'write',
		description: 'Share document group.',
	},
	'documentGroups.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document group from user.',
	},
	'documentGroups.roles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document group from all users.',
	},
	'documentGroups.roles.get': {
		riskLevel: 'read',
		description: 'Get document group users.',
	},
	'documentGroups.roles.update': {
		riskLevel: 'write',
		description: 'Update document group role.',
	},
	'documentGroups.scheduledInvite.create': {
		riskLevel: 'destructive',
		description: 'Create scheduled invite.',
	},
	'documentGroups.scheduledInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel scheduled invite.',
	},
	'documentGroups.scheduledInvite.send': {
		riskLevel: 'destructive',
		description: 'Send scheduled invite.',
	},
	'documentGroups.scheduledInvite.update': {
		riskLevel: 'destructive',
		description: 'Update scheduled invite.',
	},
	'documentGroups.send': {
		riskLevel: 'destructive',
		description: 'Complete DG correction.',
	},
	'documentGroups.sendEmail.create': {
		riskLevel: 'destructive',
		description: 'Email doc group copy.',
	},
	'documentGroups.signingLinks.create': {
		riskLevel: 'destructive',
		description: 'Create/edit signing link for doc group.',
	},
	'documentGroups.updateEditDocumentGroup': {
		riskLevel: 'write',
		description: 'Edit document group.',
	},
	'documentGroups.updateRenameDocumentGroup': {
		riskLevel: 'write',
		description: 'Rename document group.',
	},
	'documents.attachment.download': {
		riskLevel: 'read',
		description: 'Download document attachment.',
	},
	'documents.brand.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign brand from document.',
	},
	'documents.brand.get': {
		riskLevel: 'read',
		description: 'Get brand of document.',
	},
	'documents.brand.update': {
		riskLevel: 'destructive',
		description: 'Assign brand to document.',
	},
	'documents.customHistoryEvent.create': {
		riskLevel: 'write',
		description: 'Add custom history event.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete document (DELETE /document/{document_id}).',
	},
	'documents.download': {
		riskLevel: 'read',
		description: 'Download document (GET /document/{document_id}/download).',
	},
	'documents.downloadLink.create': {
		riskLevel: 'destructive',
		description: 'Get document download link.',
	},
	'documents.embeddedEditor.create': {
		riskLevel: 'destructive',
		description: 'Create link for document.',
	},
	'documents.embeddedInvites.create': {
		riskLevel: 'destructive',
		description: 'Create embedded invite.',
	},
	'documents.embeddedInvites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete embedded invites.',
	},
	'documents.embeddedInvitesLink.create': {
		riskLevel: 'destructive',
		description: 'Generate embedded invite link.',
	},
	'documents.embeddedSending.create': {
		riskLevel: 'destructive',
		description: 'Create link for document.',
	},
	'documents.embeddedView.create': {
		riskLevel: 'destructive',
		description: 'Create document embedded view link.',
	},
	'documents.favorites.create': {
		riskLevel: 'write',
		description: 'Mark document as favorite.',
	},
	'documents.favorites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove document from favorites.',
	},
	'documents.fieldInvitesFullDecline.create': {
		riskLevel: 'destructive',
		description: 'Decline to sign a field invite.',
	},
	'documents.fieldInvitesFullDecline.get': {
		riskLevel: 'read',
		description: 'Get the declined invite.',
	},
	'documents.fieldextract.create': {
		riskLevel: 'write',
		description: 'Upload document with tags.',
	},
	'documents.fieldinvitecancel.update': {
		riskLevel: 'destructive',
		description:
			'Cancel invite (PUT /document/{document_id}/fieldinvitecancel).',
	},
	'documents.fields.get': {
		riskLevel: 'read',
		description: 'Get fields data from completed document.',
	},
	'documents.freeFormInvites.get': {
		riskLevel: 'read',
		description: 'Get freeform invites.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get document (GET /document/{document_id}).',
	},
	'documents.historyfull.get': {
		riskLevel: 'read',
		description: 'Get document history.',
	},
	'documents.integrationObjectSmartfields.create': {
		riskLevel: 'write',
		description: 'Prefill smart fields.',
	},
	'documents.integrationObjects.create': {
		riskLevel: 'write',
		description: 'Add smart fields to template.',
	},
	'documents.integrationObjects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete smart fields from template.',
	},
	'documents.integrationObjects.get': {
		riskLevel: 'read',
		description: 'Get smart fields from template.',
	},
	'documents.invites.send': {
		riskLevel: 'destructive',
		description: 'Send document invite.',
	},
	'documents.merge': {
		riskLevel: 'write',
		description: 'Merge documents (POST /document/merge).',
	},
	'documents.metadata.get': {
		riskLevel: 'read',
		description: 'Get metadata of a document.',
	},
	'documents.metadata.update': {
		riskLevel: 'write',
		description: 'Add metadata to a document.',
	},
	'documents.move': {
		riskLevel: 'write',
		description: 'Move document (POST /document/{document_id}/move).',
	},
	'documents.prefillTexts.update': {
		riskLevel: 'write',
		description: 'Prefill text fields.',
	},
	'documents.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document from user.',
	},
	'documents.roles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unshare document from all users.',
	},
	'documents.roles.get': {
		riskLevel: 'read',
		description: 'Get document users (GET /v2/documents/{document_id}/roles).',
	},
	'documents.scheduledInvite.create': {
		riskLevel: 'destructive',
		description: 'Create scheduled invite.',
	},
	'documents.scheduledInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel scheduled invite.',
	},
	'documents.scheduledInvite.send': {
		riskLevel: 'destructive',
		description: 'Send scheduled invite.',
	},
	'documents.scheduledInvite.update': {
		riskLevel: 'destructive',
		description: 'Update scheduled invite.',
	},
	'documents.templateRoutingDetail.get': {
		riskLevel: 'read',
		description: 'Get template recipients.',
	},
	'documents.templateRoutingDetail.update': {
		riskLevel: 'write',
		description: 'Edit template recipients.',
	},
	'documents.triggerFieldinvite.create': {
		riskLevel: 'destructive',
		description: 'Replace signer: Step 3 - Send.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description: 'Add payment request field.',
	},
	'documents.upload': {
		riskLevel: 'write',
		description: 'Upload document (POST /document).',
	},
	'documents.url.create': {
		riskLevel: 'write',
		description: 'Upload document from URL.',
	},
	'favorites.get': {
		riskLevel: 'read',
		description: 'Retrieve all favorites.',
	},
	'faxes.send': {
		riskLevel: 'destructive',
		description: 'Send fax (POST /v2/faxes/send).',
	},
	'fieldInvite.create': {
		riskLevel: 'write',
		description: 'Replace signer: Step 2 - Replace.',
	},
	'fieldInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Replace signer: Step 1 - Delete.',
	},
	'fieldinvite.resend': {
		riskLevel: 'destructive',
		description: 'Resend email invite.',
	},
	'folders.documentTemplatesPinned.get': {
		riskLevel: 'read',
		description: 'Get pinned templates.',
	},
	'folders.documents.update': {
		riskLevel: 'destructive',
		description: 'Move documents in bulk.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get folder by id (GET /folder/{folder_id}).',
	},
	'import.documentTemplates.create': {
		riskLevel: 'write',
		description: 'Import template from DocuSign.',
	},
	'invites.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel freeform invite.',
	},
	'link.create': {
		riskLevel: 'write',
		description: 'Add smart fields values to redirect URI.',
	},
	'merchantAccounts.create': {
		riskLevel: 'write',
		description: 'Connect to personal merchant account.',
	},
	'merchantAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete personal merchant account.',
	},
	'merchantAccounts.get': {
		riskLevel: 'read',
		description: 'Get personal merchant account.',
	},
	'organizations.activity.get': {
		riskLevel: 'read',
		description: 'Get organization activity.',
	},
	'organizations.admins.create': {
		riskLevel: 'write',
		description: 'Add moderator or admin.',
	},
	'organizations.admins.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove admin/moderator.',
	},
	'organizations.admins.list': {
		riskLevel: 'read',
		description: 'Get the list of admins.',
	},
	'organizations.admins.update': {
		riskLevel: 'write',
		description: 'Change admin/moderator role.',
	},
	'organizations.adminsAccept.create': {
		riskLevel: 'destructive',
		description: 'Accept invite to be admin.',
	},
	'organizations.adminsDecline.create': {
		riskLevel: 'destructive',
		description: 'Decline invite to be admin.',
	},
	'organizations.allowedTeamAdmins.create': {
		riskLevel: 'write',
		description: 'Set an allowed team admin.',
	},
	'organizations.allowedTeamAdmins.get': {
		riskLevel: 'read',
		description: 'Get allowed team admins.',
	},
	'organizations.allowedTeamAdmins.update': {
		riskLevel: 'write',
		description: 'Activate/deactivate allowed team admins.',
	},
	'organizations.brand.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign brand from organization.',
	},
	'organizations.brand.get': {
		riskLevel: 'read',
		description: 'Get brand assigned to organization.',
	},
	'organizations.brand.update': {
		riskLevel: 'destructive',
		description: 'Assign brand to organization.',
	},
	'organizations.brands.create': {
		riskLevel: 'write',
		description: 'Create organization brand.',
	},
	'organizations.brands.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization brand.',
	},
	'organizations.brands.getOrganizationBrand': {
		riskLevel: 'read',
		description: 'Get an organization brand.',
	},
	'organizations.brands.getOrganizationBrands': {
		riskLevel: 'read',
		description: 'Get organization brands.',
	},
	'organizations.brands.update': {
		riskLevel: 'write',
		description: 'Update an organization brand.',
	},
	'organizations.brandsResourcesEditor.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org editor brand resource.',
	},
	'organizations.brandsResourcesEditor.get': {
		riskLevel: 'read',
		description: 'Get org editor brand resource.',
	},
	'organizations.brandsResourcesEditor.update': {
		riskLevel: 'write',
		description: 'Create org editor brand resource.',
	},
	'organizations.brandsResourcesEmailGeneral.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email general brand resource.',
	},
	'organizations.brandsResourcesEmailGeneral.get': {
		riskLevel: 'read',
		description: 'Get org email general brand resource.',
	},
	'organizations.brandsResourcesEmailGeneral.update': {
		riskLevel: 'write',
		description: 'Create org email general brand resource.',
	},
	'organizations.brandsResourcesEmailInvite.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email invite brand resource.',
	},
	'organizations.brandsResourcesEmailInvite.get': {
		riskLevel: 'read',
		description: 'Get org email invite brand resource.',
	},
	'organizations.brandsResourcesEmailInvite.update': {
		riskLevel: 'destructive',
		description: 'Create org email invite brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCanceled.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email canceled brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCanceled.get': {
		riskLevel: 'read',
		description: 'Get org email canceled brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCanceled.update': {
		riskLevel: 'destructive',
		description: 'Create org email canceled brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCompleted.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email completed brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCompleted.get': {
		riskLevel: 'read',
		description: 'Get org email completed brand resource.',
	},
	'organizations.brandsResourcesEmailInviteCompleted.update': {
		riskLevel: 'write',
		description: 'Create org email completed brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReassign.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email reassign brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReassign.get': {
		riskLevel: 'read',
		description: 'Get org email reassign brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReassign.update': {
		riskLevel: 'destructive',
		description: 'Create org email reassign brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReminder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org email reminder brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReminder.get': {
		riskLevel: 'read',
		description: 'Get org email reminder brand resource.',
	},
	'organizations.brandsResourcesEmailInviteReminder.update': {
		riskLevel: 'write',
		description: 'Create org email reminder brand resource.',
	},
	'organizations.brandsResourcesGeneral.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org general brand resource.',
	},
	'organizations.brandsResourcesGeneral.get': {
		riskLevel: 'read',
		description: 'Get org general brand resource.',
	},
	'organizations.brandsResourcesGeneral.update': {
		riskLevel: 'write',
		description: 'Create org general brand resource.',
	},
	'organizations.brandsResourcesLogo.create': {
		riskLevel: 'write',
		description: 'Create org logo brand resource.',
	},
	'organizations.brandsResourcesLogo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete org logo brand resource.',
	},
	'organizations.brandsResourcesLogo.get': {
		riskLevel: 'read',
		description: 'Get org logo brand resource.',
	},
	'organizations.create': {
		riskLevel: 'write',
		description: 'Create organization.',
	},
	'organizations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete organization.',
	},
	'organizations.documents.search': {
		riskLevel: 'read',
		description: "Get user's documents.",
	},
	'organizations.get': {
		riskLevel: 'read',
		description: "Get admin's organizations.",
	},
	'organizations.logo.create': {
		riskLevel: 'write',
		description: 'Upload organization logo.',
	},
	'organizations.logo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete organization logo.',
	},
	'organizations.members.create': {
		riskLevel: 'write',
		description: 'Add members (POST /v2/organizations/{org_id}/members).',
	},
	'organizations.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove members (DELETE /v2/organizations/{org_id}/members/{user_id}).',
	},
	'organizations.members.list': {
		riskLevel: 'read',
		description: 'Get the list of members.',
	},
	'organizations.membersAccept.create': {
		riskLevel: 'destructive',
		description: 'Accept invite to organization.',
	},
	'organizations.membersDecline.create': {
		riskLevel: 'destructive',
		description: 'Decline invite to organization.',
	},
	'organizations.membersLastLogins.export': {
		riskLevel: 'write',
		description: 'Export last logins of members.',
	},
	'organizations.membersLastLogins.get': {
		riskLevel: 'read',
		description: "Get members' last logins.",
	},
	'organizations.merchantaccount.create': {
		riskLevel: 'write',
		description: 'Connect to merchant account.',
	},
	'organizations.merchantaccount.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete merchant account.',
	},
	'organizations.merchantaccount.get': {
		riskLevel: 'read',
		description: 'Get merchant account.',
	},
	'organizations.move': {
		riskLevel: 'write',
		description: 'Move users across organizations.',
	},
	'organizations.settings.get': {
		riskLevel: 'read',
		description: 'Get organization settings.',
	},
	'organizations.settings.update': {
		riskLevel: 'write',
		description: 'Update organization settings.',
	},
	'organizations.update': {
		riskLevel: 'write',
		description: 'Rename organization.',
	},
	'organizations.usersActivity.export': {
		riskLevel: 'write',
		description: 'Export last activity of members.',
	},
	'organizations.usersActivity.get': {
		riskLevel: 'read',
		description: "Get users' activity.",
	},
	'paidRequestLogs.export': {
		riskLevel: 'destructive',
		description: 'Export paid request logs.',
	},
	'paidRequestLogs.get': {
		riskLevel: 'destructive',
		description: 'Get paid request logs.',
	},
	'paidRequestMonthlyTotals.get': {
		riskLevel: 'read',
		description: 'Get monthly request totals.',
	},
	'paidRequestTotals.get': {
		riskLevel: 'read',
		description: 'Get paid requests (GET /v2/paid-request-totals).',
	},
	'requestLogs.getLogs': {
		riskLevel: 'destructive',
		description: 'Get logs (GET /request-logs).',
	},
	'requestLogs.getRequestLog': {
		riskLevel: 'destructive',
		description: 'Get request log (GET /request-logs/{request_id}).',
	},
	'search.get': {
		riskLevel: 'read',
		description: 'Search for documents, templates, and document groups.',
	},
	'sharedEntities.create': {
		riskLevel: 'write',
		description: 'Share document (POST /v2/shared-entities).',
	},
	'signingSessionSettings.create': {
		riskLevel: 'write',
		description: 'Customize welcome message.',
	},
	'signingSessionSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reset welcome message to default.',
	},
	'signingSessionSettings.get': {
		riskLevel: 'read',
		description: 'Get welcome message.',
	},
	'teams.admin.create': {
		riskLevel: 'write',
		description: 'Grant admin permissions.',
	},
	'teams.admin.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel admin permissions.',
	},
	'teams.admins.get': {
		riskLevel: 'read',
		description: 'Get team admins (GET /v2/teams/{team_id}/admins).',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a team (POST /team).',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete team (DELETE /team/{team_id}).',
	},
	'teams.getTeam': {
		riskLevel: 'read',
		description: 'Get team (GET /team/{team_id}).',
	},
	'teams.getUserSTeams': {
		riskLevel: 'read',
		description: "Get user's teams (GET /v2/teams).",
	},
	'teams.members.get': {
		riskLevel: 'read',
		description: 'Get team members (GET /v2/teams/{team_id}/members).',
	},
	'teams.request.create': {
		riskLevel: 'destructive',
		description: 'Invite user to a team.',
	},
	'teams.request.get': {
		riskLevel: 'read',
		description: 'Get team invite (GET /team/{request_id}/request).',
	},
	'teams.request.updateAcceptOrDeclineInvitationToATeam': {
		riskLevel: 'write',
		description: 'Accept or decline invitation to a team.',
	},
	'teams.request.updateTeamInviteStatus': {
		riskLevel: 'destructive',
		description: 'Update team invite status.',
	},
	'teams.sharedDocumentFolder.create': {
		riskLevel: 'write',
		description: 'Enable Documents folder.',
	},
	'teams.sharedDocumentFolder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable Documents folder.',
	},
	'teams.transferownership.create': {
		riskLevel: 'write',
		description: 'Change team primary admin.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Rename team (PUT /team/{team_id}).',
	},
	'teams.user.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete user from team.',
	},
	'templates.bulkinvite.create': {
		riskLevel: 'destructive',
		description: 'Bulk invite (POST /template/{document_id}/bulkinvite).',
	},
	'templates.copies.list': {
		riskLevel: 'read',
		description: 'Get list of documents from template.',
	},
	'templates.copyDocumentFromTemplate': {
		riskLevel: 'write',
		description: 'Create document from template.',
	},
	'templates.copyDuplicateATemplate': {
		riskLevel: 'write',
		description: 'Duplicate a template.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create template (POST /template).',
	},
	'templates.roles.create': {
		riskLevel: 'write',
		description: 'Share template (POST /v2/templates/{template_id}/roles).',
	},
	'templates.roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove access to template.',
	},
	'templates.roles.get': {
		riskLevel: 'read',
		description: 'Get user role for template.',
	},
	'templates.roles.update': {
		riskLevel: 'write',
		description: 'Update role for template.',
	},
	'trash.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Empty trash bin folder.',
	},
	'users.documentgroupTemplates.get': {
		riskLevel: 'read',
		description: 'Get doc group templates.',
	},
	'users.documentgroups.get': {
		riskLevel: 'read',
		description: 'Get document groups.',
	},
	'users.folder.create': {
		riskLevel: 'write',
		description: 'Create folder (POST /user/folder).',
	},
	'users.folder.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete folder (DELETE /user/folder/{folder_id}).',
	},
	'users.folder.list': {
		riskLevel: 'read',
		description: 'Get all folders (GET /user/folder).',
	},
	'users.folder.update': {
		riskLevel: 'write',
		description: 'Rename folder (PUT /user/folder/{folder_id}).',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Get user info (GET /user).',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Change user details.',
	},
	'webhookSubscriptions.activate': {
		riskLevel: 'write',
		description: 'Activate event subscription.',
	},
	'webhookSubscriptions.callbacks.get': {
		riskLevel: 'destructive',
		description: 'Get callback info by ID.',
	},
	'webhookSubscriptions.callbacks.listListOfCallbacks': {
		riskLevel: 'destructive',
		description: 'Get list of callbacks.',
	},
	'webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription': {
		riskLevel: 'destructive',
		description: 'Get list of callbacks by event subscription.',
	},
	'webhookSubscriptions.callbacks.resend': {
		riskLevel: 'destructive',
		description:
			'Resend callback (POST /v2/event-subscriptions/{subscription_id}/callbacks/{callback_id}/resend).',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'write',
		description: 'Create event subscription.',
	},
	'webhookSubscriptions.deactivate': {
		riskLevel: 'write',
		description: 'Deactivate event subscription.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete event subscription.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'destructive',
		description: 'Get subscription info.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'destructive',
		description: 'Get list of event subscriptions.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'write',
		description: 'Edit event subscription.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof signnowEndpointsNested>;
