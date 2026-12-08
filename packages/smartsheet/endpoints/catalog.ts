// Generated with endpoints/operation-types.ts from Smartsheet's OpenAPI spec:
// one entry per operation in smartsheet-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { smartsheetSchemaEntry } from './openapi-schema';
import { createSmartsheetOperation as op } from './operations';

export const smartsheetEndpointsNested = {
	alternateEmails: {
		add: op('alternateEmails.add'),
		delete: op('alternateEmails.delete'),
		get: op('alternateEmails.get'),
		list: op('alternateEmails.list'),
		makePrimary: op('alternateEmails.makePrimary'),
	},
	attachments: {
		attachToComment: op('attachments.attachToComment'),
		attachToRow: op('attachments.attachToRow'),
		attachToSheet: op('attachments.attachToSheet'),
		delete: op('attachments.delete'),
		deleteVersions: op('attachments.deleteVersions'),
		get: op('attachments.get'),
		listOnDiscussion: op('attachments.listOnDiscussion'),
		listOnRow: op('attachments.listOnRow'),
		listOnSheet: op('attachments.listOnSheet'),
		listVersions: op('attachments.listVersions'),
		uploadVersion: op('attachments.uploadVersion'),
	},
	automationRules: {
		delete: op('automationRules.delete'),
		get: op('automationRules.get'),
		list: op('automationRules.list'),
		update: op('automationRules.update'),
	},
	cells: {
		addImage: op('cells.addImage'),
		getHistory: op('cells.getHistory'),
	},
	columns: {
		add: op('columns.add'),
		delete: op('columns.delete'),
		get: op('columns.get'),
		list: op('columns.list'),
		update: op('columns.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		update: op('comments.update'),
	},
	contacts: {
		get: op('contacts.get'),
		list: op('contacts.list'),
	},
	crossSheetReferences: {
		create: op('crossSheetReferences.create'),
		get: op('crossSheetReferences.get'),
		list: op('crossSheetReferences.list'),
	},
	dashboards: {
		copy: op('dashboards.copy'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		getPath: op('dashboards.getPath'),
		getPublishStatus: op('dashboards.getPublishStatus'),
		list: op('dashboards.list'),
		move: op('dashboards.move'),
		setPublishStatus: op('dashboards.setPublishStatus'),
		update: op('dashboards.update'),
	},
	dataClassification: {
		getSettings: op('dataClassification.getSettings'),
	},
	discussions: {
		create: op('discussions.create'),
		createOnRow: op('discussions.createOnRow'),
		delete: op('discussions.delete'),
		get: op('discussions.get'),
		list: op('discussions.list'),
		listOnRow: op('discussions.listOnRow'),
	},
	events: {
		list: op('events.list'),
		listFiltered: op('events.listFiltered'),
	},
	favorites: {
		add: op('favorites.add'),
		delete: op('favorites.delete'),
		deleteMany: op('favorites.deleteMany'),
		get: op('favorites.get'),
		list: op('favorites.list'),
	},
	folders: {
		copy: op('folders.copy'),
		createFolder: op('folders.createFolder'),
		delete: op('folders.delete'),
		getMetadata: op('folders.getMetadata'),
		getPath: op('folders.getPath'),
		listChildren: op('folders.listChildren'),
		move: op('folders.move'),
		update: op('folders.update'),
	},
	groups: {
		addMembers: op('groups.addMembers'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		removeMember: op('groups.removeMember'),
		update: op('groups.update'),
	},
	images: {
		listUrls: op('images.listUrls'),
	},
	proofs: {
		attachFile: op('proofs.attachFile'),
		create: op('proofs.create'),
		createDiscussion: op('proofs.createDiscussion'),
		createVersion: op('proofs.createVersion'),
		delete: op('proofs.delete'),
		deleteRequests: op('proofs.deleteRequests'),
		deleteVersion: op('proofs.deleteVersion'),
		get: op('proofs.get'),
		list: op('proofs.list'),
		listAttachments: op('proofs.listAttachments'),
		listDiscussions: op('proofs.listDiscussions'),
		listRequestActions: op('proofs.listRequestActions'),
		listVersions: op('proofs.listVersions'),
		sendRequests: op('proofs.sendRequests'),
		update: op('proofs.update'),
	},
	reports: {
		addColumns: op('reports.addColumns'),
		addScope: op('reports.addScope'),
		create: op('reports.create'),
		delete: op('reports.delete'),
		deleteColumn: op('reports.deleteColumn'),
		get: op('reports.get'),
		getColumn: op('reports.getColumn'),
		getDefinition: op('reports.getDefinition'),
		getPath: op('reports.getPath'),
		getPublishStatus: op('reports.getPublishStatus'),
		getScope: op('reports.getScope'),
		list: op('reports.list'),
		listColumns: op('reports.listColumns'),
		removeScope: op('reports.removeScope'),
		sendEmail: op('reports.sendEmail'),
		setPublishStatus: op('reports.setPublishStatus'),
		updateColumn: op('reports.updateColumn'),
		updateDefinition: op('reports.updateDefinition'),
	},
	rows: {
		add: op('rows.add'),
		copy: op('rows.copy'),
		deleteMany: op('rows.deleteMany'),
		get: op('rows.get'),
		move: op('rows.move'),
		sendEmail: op('rows.sendEmail'),
		sort: op('rows.sort'),
		update: op('rows.update'),
	},
	search: {
		run: op('search.run'),
	},
	serverInfo: {
		get: op('serverInfo.get'),
	},
	shares: {
		create: op('shares.create'),
		delete: op('shares.delete'),
		get: op('shares.get'),
		list: op('shares.list'),
		update: op('shares.update'),
	},
	sheets: {
		copy: op('sheets.copy'),
		createInFolder: op('sheets.createInFolder'),
		createInWorkspace: op('sheets.createInWorkspace'),
		delete: op('sheets.delete'),
		get: op('sheets.get'),
		getPath: op('sheets.getPath'),
		getPublishStatus: op('sheets.getPublishStatus'),
		getVersion: op('sheets.getVersion'),
		importIntoFolder: op('sheets.importIntoFolder'),
		importIntoWorkspace: op('sheets.importIntoWorkspace'),
		list: op('sheets.list'),
		listOrg: op('sheets.listOrg'),
		move: op('sheets.move'),
		search: op('sheets.search'),
		sendEmail: op('sheets.sendEmail'),
		setDataClassification: op('sheets.setDataClassification'),
		setPublishStatus: op('sheets.setPublishStatus'),
		update: op('sheets.update'),
	},
	summaryFields: {
		add: op('summaryFields.add'),
		addImage: op('summaryFields.addImage'),
		deleteMany: op('summaryFields.deleteMany'),
		getSummary: op('summaryFields.getSummary'),
		list: op('summaryFields.list'),
		update: op('summaryFields.update'),
	},
	updateRequests: {
		delete: op('updateRequests.delete'),
		deleteSent: op('updateRequests.deleteSent'),
		get: op('updateRequests.get'),
		getSent: op('updateRequests.getSent'),
		list: op('updateRequests.list'),
		listSent: op('updateRequests.listSent'),
		send: op('updateRequests.send'),
		update: op('updateRequests.update'),
	},
	users: {
		add: op('users.add'),
		deactivate: op('users.deactivate'),
		downgrade: op('users.downgrade'),
		get: op('users.get'),
		getMe: op('users.getMe'),
		list: op('users.list'),
		listPlans: op('users.listPlans'),
		reactivate: op('users.reactivate'),
		remove: op('users.remove'),
		removeFromPlan: op('users.removeFromPlan'),
		update: op('users.update'),
		updateProfileImage: op('users.updateProfileImage'),
		upgrade: op('users.upgrade'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		resetSharedSecret: op('webhooks.resetSharedSecret'),
		update: op('webhooks.update'),
	},
	workspaces: {
		copy: op('workspaces.copy'),
		create: op('workspaces.create'),
		createFolder: op('workspaces.createFolder'),
		delete: op('workspaces.delete'),
		getMetadata: op('workspaces.getMetadata'),
		list: op('workspaces.list'),
		listChildren: op('workspaces.listChildren'),
		update: op('workspaces.update'),
	},
} as const;

export const smartsheetEndpointSchemas = {
	'alternateEmails.add': smartsheetSchemaEntry('alternateEmails.add'),
	'alternateEmails.delete': smartsheetSchemaEntry('alternateEmails.delete'),
	'alternateEmails.get': smartsheetSchemaEntry('alternateEmails.get'),
	'alternateEmails.list': smartsheetSchemaEntry('alternateEmails.list'),
	'alternateEmails.makePrimary': smartsheetSchemaEntry(
		'alternateEmails.makePrimary',
	),
	'attachments.attachToComment': smartsheetSchemaEntry(
		'attachments.attachToComment',
	),
	'attachments.attachToRow': smartsheetSchemaEntry('attachments.attachToRow'),
	'attachments.attachToSheet': smartsheetSchemaEntry(
		'attachments.attachToSheet',
	),
	'attachments.delete': smartsheetSchemaEntry('attachments.delete'),
	'attachments.deleteVersions': smartsheetSchemaEntry(
		'attachments.deleteVersions',
	),
	'attachments.get': smartsheetSchemaEntry('attachments.get'),
	'attachments.listOnDiscussion': smartsheetSchemaEntry(
		'attachments.listOnDiscussion',
	),
	'attachments.listOnRow': smartsheetSchemaEntry('attachments.listOnRow'),
	'attachments.listOnSheet': smartsheetSchemaEntry('attachments.listOnSheet'),
	'attachments.listVersions': smartsheetSchemaEntry('attachments.listVersions'),
	'attachments.uploadVersion': smartsheetSchemaEntry(
		'attachments.uploadVersion',
	),
	'automationRules.delete': smartsheetSchemaEntry('automationRules.delete'),
	'automationRules.get': smartsheetSchemaEntry('automationRules.get'),
	'automationRules.list': smartsheetSchemaEntry('automationRules.list'),
	'automationRules.update': smartsheetSchemaEntry('automationRules.update'),
	'cells.addImage': smartsheetSchemaEntry('cells.addImage'),
	'cells.getHistory': smartsheetSchemaEntry('cells.getHistory'),
	'columns.add': smartsheetSchemaEntry('columns.add'),
	'columns.delete': smartsheetSchemaEntry('columns.delete'),
	'columns.get': smartsheetSchemaEntry('columns.get'),
	'columns.list': smartsheetSchemaEntry('columns.list'),
	'columns.update': smartsheetSchemaEntry('columns.update'),
	'comments.create': smartsheetSchemaEntry('comments.create'),
	'comments.delete': smartsheetSchemaEntry('comments.delete'),
	'comments.get': smartsheetSchemaEntry('comments.get'),
	'comments.update': smartsheetSchemaEntry('comments.update'),
	'contacts.get': smartsheetSchemaEntry('contacts.get'),
	'contacts.list': smartsheetSchemaEntry('contacts.list'),
	'crossSheetReferences.create': smartsheetSchemaEntry(
		'crossSheetReferences.create',
	),
	'crossSheetReferences.get': smartsheetSchemaEntry('crossSheetReferences.get'),
	'crossSheetReferences.list': smartsheetSchemaEntry(
		'crossSheetReferences.list',
	),
	'dashboards.copy': smartsheetSchemaEntry('dashboards.copy'),
	'dashboards.delete': smartsheetSchemaEntry('dashboards.delete'),
	'dashboards.get': smartsheetSchemaEntry('dashboards.get'),
	'dashboards.getPath': smartsheetSchemaEntry('dashboards.getPath'),
	'dashboards.getPublishStatus': smartsheetSchemaEntry(
		'dashboards.getPublishStatus',
	),
	'dashboards.list': smartsheetSchemaEntry('dashboards.list'),
	'dashboards.move': smartsheetSchemaEntry('dashboards.move'),
	'dashboards.setPublishStatus': smartsheetSchemaEntry(
		'dashboards.setPublishStatus',
	),
	'dashboards.update': smartsheetSchemaEntry('dashboards.update'),
	'dataClassification.getSettings': smartsheetSchemaEntry(
		'dataClassification.getSettings',
	),
	'discussions.create': smartsheetSchemaEntry('discussions.create'),
	'discussions.createOnRow': smartsheetSchemaEntry('discussions.createOnRow'),
	'discussions.delete': smartsheetSchemaEntry('discussions.delete'),
	'discussions.get': smartsheetSchemaEntry('discussions.get'),
	'discussions.list': smartsheetSchemaEntry('discussions.list'),
	'discussions.listOnRow': smartsheetSchemaEntry('discussions.listOnRow'),
	'events.list': smartsheetSchemaEntry('events.list'),
	'events.listFiltered': smartsheetSchemaEntry('events.listFiltered'),
	'favorites.add': smartsheetSchemaEntry('favorites.add'),
	'favorites.delete': smartsheetSchemaEntry('favorites.delete'),
	'favorites.deleteMany': smartsheetSchemaEntry('favorites.deleteMany'),
	'favorites.get': smartsheetSchemaEntry('favorites.get'),
	'favorites.list': smartsheetSchemaEntry('favorites.list'),
	'folders.copy': smartsheetSchemaEntry('folders.copy'),
	'folders.createFolder': smartsheetSchemaEntry('folders.createFolder'),
	'folders.delete': smartsheetSchemaEntry('folders.delete'),
	'folders.getMetadata': smartsheetSchemaEntry('folders.getMetadata'),
	'folders.getPath': smartsheetSchemaEntry('folders.getPath'),
	'folders.listChildren': smartsheetSchemaEntry('folders.listChildren'),
	'folders.move': smartsheetSchemaEntry('folders.move'),
	'folders.update': smartsheetSchemaEntry('folders.update'),
	'groups.addMembers': smartsheetSchemaEntry('groups.addMembers'),
	'groups.create': smartsheetSchemaEntry('groups.create'),
	'groups.delete': smartsheetSchemaEntry('groups.delete'),
	'groups.get': smartsheetSchemaEntry('groups.get'),
	'groups.list': smartsheetSchemaEntry('groups.list'),
	'groups.removeMember': smartsheetSchemaEntry('groups.removeMember'),
	'groups.update': smartsheetSchemaEntry('groups.update'),
	'images.listUrls': smartsheetSchemaEntry('images.listUrls'),
	'proofs.attachFile': smartsheetSchemaEntry('proofs.attachFile'),
	'proofs.create': smartsheetSchemaEntry('proofs.create'),
	'proofs.createDiscussion': smartsheetSchemaEntry('proofs.createDiscussion'),
	'proofs.createVersion': smartsheetSchemaEntry('proofs.createVersion'),
	'proofs.delete': smartsheetSchemaEntry('proofs.delete'),
	'proofs.deleteRequests': smartsheetSchemaEntry('proofs.deleteRequests'),
	'proofs.deleteVersion': smartsheetSchemaEntry('proofs.deleteVersion'),
	'proofs.get': smartsheetSchemaEntry('proofs.get'),
	'proofs.list': smartsheetSchemaEntry('proofs.list'),
	'proofs.listAttachments': smartsheetSchemaEntry('proofs.listAttachments'),
	'proofs.listDiscussions': smartsheetSchemaEntry('proofs.listDiscussions'),
	'proofs.listRequestActions': smartsheetSchemaEntry(
		'proofs.listRequestActions',
	),
	'proofs.listVersions': smartsheetSchemaEntry('proofs.listVersions'),
	'proofs.sendRequests': smartsheetSchemaEntry('proofs.sendRequests'),
	'proofs.update': smartsheetSchemaEntry('proofs.update'),
	'reports.addColumns': smartsheetSchemaEntry('reports.addColumns'),
	'reports.addScope': smartsheetSchemaEntry('reports.addScope'),
	'reports.create': smartsheetSchemaEntry('reports.create'),
	'reports.delete': smartsheetSchemaEntry('reports.delete'),
	'reports.deleteColumn': smartsheetSchemaEntry('reports.deleteColumn'),
	'reports.get': smartsheetSchemaEntry('reports.get'),
	'reports.getColumn': smartsheetSchemaEntry('reports.getColumn'),
	'reports.getDefinition': smartsheetSchemaEntry('reports.getDefinition'),
	'reports.getPath': smartsheetSchemaEntry('reports.getPath'),
	'reports.getPublishStatus': smartsheetSchemaEntry('reports.getPublishStatus'),
	'reports.getScope': smartsheetSchemaEntry('reports.getScope'),
	'reports.list': smartsheetSchemaEntry('reports.list'),
	'reports.listColumns': smartsheetSchemaEntry('reports.listColumns'),
	'reports.removeScope': smartsheetSchemaEntry('reports.removeScope'),
	'reports.sendEmail': smartsheetSchemaEntry('reports.sendEmail'),
	'reports.setPublishStatus': smartsheetSchemaEntry('reports.setPublishStatus'),
	'reports.updateColumn': smartsheetSchemaEntry('reports.updateColumn'),
	'reports.updateDefinition': smartsheetSchemaEntry('reports.updateDefinition'),
	'rows.add': smartsheetSchemaEntry('rows.add'),
	'rows.copy': smartsheetSchemaEntry('rows.copy'),
	'rows.deleteMany': smartsheetSchemaEntry('rows.deleteMany'),
	'rows.get': smartsheetSchemaEntry('rows.get'),
	'rows.move': smartsheetSchemaEntry('rows.move'),
	'rows.sendEmail': smartsheetSchemaEntry('rows.sendEmail'),
	'rows.sort': smartsheetSchemaEntry('rows.sort'),
	'rows.update': smartsheetSchemaEntry('rows.update'),
	'search.run': smartsheetSchemaEntry('search.run'),
	'serverInfo.get': smartsheetSchemaEntry('serverInfo.get'),
	'shares.create': smartsheetSchemaEntry('shares.create'),
	'shares.delete': smartsheetSchemaEntry('shares.delete'),
	'shares.get': smartsheetSchemaEntry('shares.get'),
	'shares.list': smartsheetSchemaEntry('shares.list'),
	'shares.update': smartsheetSchemaEntry('shares.update'),
	'sheets.copy': smartsheetSchemaEntry('sheets.copy'),
	'sheets.createInFolder': smartsheetSchemaEntry('sheets.createInFolder'),
	'sheets.createInWorkspace': smartsheetSchemaEntry('sheets.createInWorkspace'),
	'sheets.delete': smartsheetSchemaEntry('sheets.delete'),
	'sheets.get': smartsheetSchemaEntry('sheets.get'),
	'sheets.getPath': smartsheetSchemaEntry('sheets.getPath'),
	'sheets.getPublishStatus': smartsheetSchemaEntry('sheets.getPublishStatus'),
	'sheets.getVersion': smartsheetSchemaEntry('sheets.getVersion'),
	'sheets.importIntoFolder': smartsheetSchemaEntry('sheets.importIntoFolder'),
	'sheets.importIntoWorkspace': smartsheetSchemaEntry(
		'sheets.importIntoWorkspace',
	),
	'sheets.list': smartsheetSchemaEntry('sheets.list'),
	'sheets.listOrg': smartsheetSchemaEntry('sheets.listOrg'),
	'sheets.move': smartsheetSchemaEntry('sheets.move'),
	'sheets.search': smartsheetSchemaEntry('sheets.search'),
	'sheets.sendEmail': smartsheetSchemaEntry('sheets.sendEmail'),
	'sheets.setDataClassification': smartsheetSchemaEntry(
		'sheets.setDataClassification',
	),
	'sheets.setPublishStatus': smartsheetSchemaEntry('sheets.setPublishStatus'),
	'sheets.update': smartsheetSchemaEntry('sheets.update'),
	'summaryFields.add': smartsheetSchemaEntry('summaryFields.add'),
	'summaryFields.addImage': smartsheetSchemaEntry('summaryFields.addImage'),
	'summaryFields.deleteMany': smartsheetSchemaEntry('summaryFields.deleteMany'),
	'summaryFields.getSummary': smartsheetSchemaEntry('summaryFields.getSummary'),
	'summaryFields.list': smartsheetSchemaEntry('summaryFields.list'),
	'summaryFields.update': smartsheetSchemaEntry('summaryFields.update'),
	'updateRequests.delete': smartsheetSchemaEntry('updateRequests.delete'),
	'updateRequests.deleteSent': smartsheetSchemaEntry(
		'updateRequests.deleteSent',
	),
	'updateRequests.get': smartsheetSchemaEntry('updateRequests.get'),
	'updateRequests.getSent': smartsheetSchemaEntry('updateRequests.getSent'),
	'updateRequests.list': smartsheetSchemaEntry('updateRequests.list'),
	'updateRequests.listSent': smartsheetSchemaEntry('updateRequests.listSent'),
	'updateRequests.send': smartsheetSchemaEntry('updateRequests.send'),
	'updateRequests.update': smartsheetSchemaEntry('updateRequests.update'),
	'users.add': smartsheetSchemaEntry('users.add'),
	'users.deactivate': smartsheetSchemaEntry('users.deactivate'),
	'users.downgrade': smartsheetSchemaEntry('users.downgrade'),
	'users.get': smartsheetSchemaEntry('users.get'),
	'users.getMe': smartsheetSchemaEntry('users.getMe'),
	'users.list': smartsheetSchemaEntry('users.list'),
	'users.listPlans': smartsheetSchemaEntry('users.listPlans'),
	'users.reactivate': smartsheetSchemaEntry('users.reactivate'),
	'users.remove': smartsheetSchemaEntry('users.remove'),
	'users.removeFromPlan': smartsheetSchemaEntry('users.removeFromPlan'),
	'users.update': smartsheetSchemaEntry('users.update'),
	'users.updateProfileImage': smartsheetSchemaEntry('users.updateProfileImage'),
	'users.upgrade': smartsheetSchemaEntry('users.upgrade'),
	'webhooks.create': smartsheetSchemaEntry('webhooks.create'),
	'webhooks.delete': smartsheetSchemaEntry('webhooks.delete'),
	'webhooks.get': smartsheetSchemaEntry('webhooks.get'),
	'webhooks.list': smartsheetSchemaEntry('webhooks.list'),
	'webhooks.resetSharedSecret': smartsheetSchemaEntry(
		'webhooks.resetSharedSecret',
	),
	'webhooks.update': smartsheetSchemaEntry('webhooks.update'),
	'workspaces.copy': smartsheetSchemaEntry('workspaces.copy'),
	'workspaces.create': smartsheetSchemaEntry('workspaces.create'),
	'workspaces.createFolder': smartsheetSchemaEntry('workspaces.createFolder'),
	'workspaces.delete': smartsheetSchemaEntry('workspaces.delete'),
	'workspaces.getMetadata': smartsheetSchemaEntry('workspaces.getMetadata'),
	'workspaces.list': smartsheetSchemaEntry('workspaces.list'),
	'workspaces.listChildren': smartsheetSchemaEntry('workspaces.listChildren'),
	'workspaces.update': smartsheetSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof smartsheetEndpointsNested>;

export const smartsheetEndpointMeta = {
	'alternateEmails.add': {
		riskLevel: 'destructive',
		description:
			'Add alternate emails. Adds one or more alternate email addresses for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise plans with this feature activated by Support can use this method.',
	},
	'alternateEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete alternate email. Deletes the specified alternate email address for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method.',
	},
	'alternateEmails.get': {
		riskLevel: 'read',
		description:
			'Get alternate email. Gets the specified alternate email. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method.',
	},
	'alternateEmails.list': {
		riskLevel: 'read',
		description:
			'List alternate emails. Gets a list of the alternate emails for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method.',
	},
	'alternateEmails.makePrimary': {
		riskLevel: 'destructive',
		description:
			'Make alternate email primary. Makes the specified alternate email address to become the primary email address for the specified user. > **Who can use this operation?** > > - **Plans:** Only Enterprise and Advanced Work Management plans with this feature activated by Support can use this method.',
	},
	'attachments.attachToComment': {
		riskLevel: 'write',
		description:
			'Attach file or URL to comment. Attaches a file to the comment. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself;',
	},
	'attachments.attachToRow': {
		riskLevel: 'write',
		description:
			'Attach file or URL to row. Attaches a file to the row. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself; the file',
	},
	'attachments.attachToSheet': {
		riskLevel: 'write',
		description:
			'Attach file or URL to sheet. Attaches a file to the sheet. The URL can be any of the following: * Normal URL (attachmentType "LINK") * Box.com URL (attachmentType "BOX_COM") * Dropbox URL (attachmentType "DROPBOX") * Egnyte URL (attachmentType "EGNYTE") * Evernote URL (attachmentType "EVERNOTE") * Google Drive URL (attachmentType "GOOGLE_DRIVE") * OneDrive URL (attachmentType "ONEDRIVE") > **Important:** Smartsheet Gov allows only the following attachment types: > - BOX_COM > - FILE > - GOOGLE_DRIVE > - LINK > - ONEDRIVE > **Important:** The file size limit is 30mb. Sends the file itself; the',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete attachment. Deletes the attachment specified in the URL.',
	},
	'attachments.deleteVersions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all versions. Deletes all versions of the attachment corresponding to the specified attachmentId. For attachments with multiple versions, this effectively deletes the attachment from the object that it’s attached to.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Get attachment. Fetches a temporary URL that allows you to download an attachment. The urlExpiresInMillis attribute tells you how long the URL is valid.',
	},
	'attachments.listOnDiscussion': {
		riskLevel: 'read',
		description:
			'List discussion attachments. Gets a list of all attachments that are in the discussion. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'attachments.listOnRow': {
		riskLevel: 'read',
		description:
			'List row attachments. Gets a list of all attachments that are on the row, including row and discussion-level attachments. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'attachments.listOnSheet': {
		riskLevel: 'read',
		description:
			'List attachments. Gets a list of all attachments that are on the sheet, including sheet, row, and discussion-level attachments. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'attachments.listVersions': {
		riskLevel: 'read',
		description:
			'List versions. Gets a list of all versions of the given attachmentId in order from newest to oldest. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'attachments.uploadVersion': {
		riskLevel: 'write',
		description:
			'Attach new version. Uploads a new version of a file to a sheet or row. This operation can be performed using a simple upload or a multipart upload. Sends the file itself; the file name goes in Content-Disposition.',
	},
	'automationRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an automation rule. Deletes an automation rule.',
	},
	'automationRules.get': {
		riskLevel: 'read',
		description:
			'Get an automation rule. Returns the specified automation rule, including any action values.',
	},
	'automationRules.list': {
		riskLevel: 'read',
		description:
			'List all automation rules. Returns all automation rules associated with the specified sheet. Multistep workflows are not returned via the API.',
	},
	'automationRules.update': {
		riskLevel: 'write',
		description:
			'Update an automation rule. Updates an existing automation rule. When sending an AutomationRule, you must always specify **action.type** and it must match the existing rule type.',
	},
	'cells.addImage': {
		riskLevel: 'write',
		description:
			'Add image to cell. Uploads an image to the specified cell within a sheet.',
	},
	'cells.getHistory': {
		riskLevel: 'read',
		description:
			'List cell history. Gets the cell modification history. > **Note:** Fetching cell history is resource-intensive and is limited to **30 requests per minute per API token**.',
	},
	'columns.add': {
		riskLevel: 'write',
		description:
			'Add columns. Inserts one or more columns into the specified sheet. > **Note:** This operation can also be performed using a simple upload or a multipart upload.',
	},
	'columns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete column. Deletes the specified column.',
	},
	'columns.get': {
		riskLevel: 'read',
		description:
			'Get column. Gets the definition of the specified column. > **Note:** If you need to get the values of individual cells within the column, use Get sheet or Get row.',
	},
	'columns.list': {
		riskLevel: 'read',
		description:
			'List columns. Gets a list of all columns belonging to the specified sheet. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'columns.update': {
		riskLevel: 'write',
		description:
			'Update column. Updates properties of the column, moves the column, or renames the column. > **Important:** > > - You cannot change the `type` of a Primary Column.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Create a comment. Adds a comment to a discussion. To create a comment with an attachment please use "multipart/form-data" content type.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment. Deletes the comment specified in the URL.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get a comment. Gets the comment specified by commentId.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Edit a comment. Updates the text of a comment. NOTE: Only the user that created the comment is permitted to update it.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Get contact. Gets the specified contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			"List contacts. Gets a list of the user's Smartsheet contacts. > **Note:** For pagination guidance, refer to Pagination.",
	},
	'crossSheetReferences.create': {
		riskLevel: 'write',
		description:
			'Create cross-sheet references. Adds a cross-sheet reference between two sheets and defines the data range for formulas. Each distinct data range requires a new cross-sheet reference.',
	},
	'crossSheetReferences.get': {
		riskLevel: 'read',
		description:
			'Get cross-sheet reference. Gets the cross-sheet reference specified in the URL.',
	},
	'crossSheetReferences.list': {
		riskLevel: 'read',
		description:
			'List cross-sheet references. Lists all cross-sheet references for the sheet. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'dashboards.copy': {
		riskLevel: 'write',
		description: 'Copy dashboard. Creates a copy of the specified dashboard.',
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete dashboard. Deletes the dashboard specified in the URL.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Get Dashboard. Gets the specified dashboard.',
	},
	'dashboards.getPath': {
		riskLevel: 'read',
		description:
			'Get dashboard path. Gets the hierarchical path of the dashboard, showing its location within folders and workspace, if workspace-level access is provided',
	},
	'dashboards.getPublishStatus': {
		riskLevel: 'read',
		description:
			"Get dashboard publish status. Gets the dashboard 'publish' settings.",
	},
	'dashboards.list': {
		riskLevel: 'read',
		description:
			'List dashboards. Gets a list of all dashboards that the user has access to. > **Note:** For pagination guidance, refer to Token-based pagination.',
	},
	'dashboards.move': {
		riskLevel: 'write',
		description:
			'Move dashboard. Moves the specified dashboard to a new location.',
	},
	'dashboards.setPublishStatus': {
		riskLevel: 'destructive',
		description:
			'Set dashboard publish status. Publishes or unpublishes a dashboard.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update dashboard. Updates (renames) the specified dashboard.',
	},
	'dataClassification.getSettings': {
		riskLevel: 'read',
		description:
			'Get classification settings. > **Who can use this?** > > **Plans:** Enterprise (requires Smartsheet Safeguard), Platinum Advance Gets the classification settings for a plan, including published classification labels, guidelines, manual change permissions, and downgrade approval configuration. Provide either `planId`, or both `assetType` and `assetId`: - To get the settings for a plan, send `planId`.',
	},
	'discussions.create': {
		riskLevel: 'write',
		description:
			'Create discussion. Creates a new discussion on a sheet. To create a discussion with an attachment please use "multipart/form-data" content type.',
	},
	'discussions.createOnRow': {
		riskLevel: 'write',
		description:
			'Create a discussion on a row. Creates a new discussion on a row. To create a discussion with an attachment please use "multipart/form-data" content type.',
	},
	'discussions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a discussion. Deletes the discussion specified in the URL.',
	},
	'discussions.get': {
		riskLevel: 'read',
		description:
			'Get discussion. Gets the discussion specified by discussionId.',
	},
	'discussions.list': {
		riskLevel: 'read',
		description:
			'List discussions. Gets a list of all discussions associated with the specified sheet. Remember that discussions are containers for the conversation thread.',
	},
	'discussions.listOnRow': {
		riskLevel: 'read',
		description:
			'List discussions with a row. Gets a list of all discussions associated with the specified row. Remember that discussions are containers for the conversation thread.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List events. Fetches events for System Admin users. This includes actions such as creating, updating, loading, deleting, and more of items such as sheets, reports, dashboards, attachments, and users in your Smartsheet organization account.',
	},
	'events.listFiltered': {
		riskLevel: 'read',
		description:
			'List filtered events. Fetches events related to given sheets and workspaces for non-admin users. See Event types for the complete event listing, details, and example objects.',
	},
	'favorites.add': {
		riskLevel: 'write',
		description:
			'Add favorites. Adds one or more favorite items for the current user. This operation supports both single-object and bulk semantics.',
	},
	'favorites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete favorite. Deletes a single favorite from the user's list of favorite items by type and ID.",
	},
	'favorites.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete multiple favorites. Deletes all favorites with the same type for the user.',
	},
	'favorites.get': {
		riskLevel: 'read',
		description:
			'Is favorite. Checks whether an item has been tagged as a favorite for the current user by type and ID.',
	},
	'favorites.list': {
		riskLevel: 'read',
		description:
			"Get favorites. Gets a list of all of the user's favorite items. > **Note:** For pagination guidance, refer to Pagination.",
	},
	'folders.copy': {
		riskLevel: 'write',
		description:
			"Copy folder. Copies a folder. > **Important:** This operation doesn't copy cell history.",
	},
	'folders.createFolder': {
		riskLevel: 'write',
		description:
			'Create folder. Creates a new folder inside an existing folder.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete folder. Deletes a folder.',
	},
	'folders.getMetadata': {
		riskLevel: 'read',
		description: 'Get folder metadata. Gets the metadata of a folder.',
	},
	'folders.getPath': {
		riskLevel: 'read',
		description:
			'Get folder path. Gets the hierarchical path of the folder, showing its location within folders and workspace, if workspace-level access is provided',
	},
	'folders.listChildren': {
		riskLevel: 'read',
		description:
			'List folder children. Retrieves a paginated list of immediate child resources within a specified folder. **Key Characteristics** - **Shallow representation:** It returns metadata for the direct children only, rather than the full content or nested sub-structures.',
	},
	'folders.move': {
		riskLevel: 'write',
		description: 'Move folder. Moves a folder.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update folder. Updates a folder.',
	},
	'groups.addMembers': {
		riskLevel: 'destructive',
		description:
			'Add group members. Adds one or more members to a group. **_This operation supports both single-object and bulk semantics.',
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Add group. Creates a new group. **_This operation is only available to group administrators and system administrators._**',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete group. Deletes the group specified in the URL. **_This operation is only available to group administrators and system administrators._**',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Get group. Gets information about an array of Group Members for the group specified in the URL.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'List org groups. Gets a list of all groups in an organization account. To fetch the members of an individual group, use the Get Group operation.',
	},
	'groups.removeMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete group members. Removes a member from a group. **_This operation is only available to group administrators and system administrators._**',
	},
	'groups.update': {
		riskLevel: 'write',
		description:
			'Update group. Updates the Group specified in the URL. **_This operation is only available to group administrators and system administrators._**',
	},
	'images.listUrls': {
		riskLevel: 'read',
		description:
			'List image URLs. Posts an array of Image Url objects that can be used to retrieve the specified cell images.',
	},
	'proofs.attachFile': {
		riskLevel: 'write',
		description:
			'Attach file to proof. Attaches a file to the proof. > **Important:** The file size limit is 30mb.',
	},
	'proofs.create': {
		riskLevel: 'write',
		description: 'Create proof. Creates a proof on a row.',
	},
	'proofs.createDiscussion': {
		riskLevel: 'write',
		description: 'Create proof discussion. Creates a discussion on a proof.',
	},
	'proofs.createVersion': {
		riskLevel: 'write',
		description:
			'Create proof version. Creates a proof version. Proof ID must be for the original proof. Sends the file itself; the file name goes in Content-Disposition.',
	},
	'proofs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete proof. Deletes the proof including all versions. The proofId must be for the original version.',
	},
	'proofs.deleteRequests': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete proof requests. Deletes all proof requests in a proof.',
	},
	'proofs.deleteVersion': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete proof version. Deletes a proof version. Proof ID must be a current version proof ID.',
	},
	'proofs.get': {
		riskLevel: 'read',
		description:
			'Get proof. Gets the proof specified in the URL. Returns the proof, which is optionally populated with discussion and attachment objects.',
	},
	'proofs.list': {
		riskLevel: 'read',
		description:
			'List proofs. Gets a list of all proofs for a given sheet. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'proofs.listAttachments': {
		riskLevel: 'read',
		description:
			'List proof attachments. Gets a list of all attachments that are in the proof, excluding discussion-level attachments in the proof. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'proofs.listDiscussions': {
		riskLevel: 'read',
		description:
			'List proof discussions. Gets a list of all discussions that are in the proof. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'proofs.listRequestActions': {
		riskLevel: 'read',
		description:
			'List proof request actions. Gets a summarized list of all request actions associated with the specified proof. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'proofs.listVersions': {
		riskLevel: 'read',
		description:
			'List proof versions. Gets a list of all versions of the given proofId in order from newest to oldest. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'proofs.sendRequests': {
		riskLevel: 'destructive',
		description: 'Create proof request. Creates a proof request.',
	},
	'proofs.update': {
		riskLevel: 'write',
		description:
			'Update proof status. Sets the proof status as either complete or incomplete.',
	},
	'reports.addColumns': {
		riskLevel: 'write',
		description:
			'Add report columns. Add columns to a report specified by a report ID. The source sheet columns are matched in these ways: - [`type`, `title`] for **regular columns** - [`type`, `systemColumnType`] for **system columns** - [`type=TEXT_NUMBER`, `sheetNameColumn=true`] for the special **sheet name report column** **Note:** All indexes of the columns must be equal.',
	},
	'reports.addScope': {
		riskLevel: 'write',
		description:
			'Add report scope. Adds source sheets for inclusion in the specified report by specifying individual sheets or their parent workspaces. Specifying a workspace creates a dynamic scope—-the report automatically includes all sheets in that workspace and updates whenever sheets are added or removed from it.',
	},
	'reports.create': {
		riskLevel: 'write',
		description:
			'Create report. Creates a new report from scratch in the specified destination, using the provided scope, columns and report definition.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete report. Deletes a report based on the specified ID',
	},
	'reports.deleteColumn': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete report column. Deletes the specified column from the report. > **Note:** The primary column in row reports and the sheet name column in summary reports cannot be deleted.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Get report. Gets a report based on the specified ID',
	},
	'reports.getColumn': {
		riskLevel: 'read',
		description: 'Get report column. Gets the specified column in the report.',
	},
	'reports.getDefinition': {
		riskLevel: 'read',
		description:
			'Get report definition. Gets the definition (filters, grouping criteria, summarizing criteria, and sorting criteria) for the specified report.',
	},
	'reports.getPath': {
		riskLevel: 'read',
		description:
			'Get report path. Gets the hierarchical path of the report, showing its location within folders and workspace, if workspace-level access is provided',
	},
	'reports.getPublishStatus': {
		riskLevel: 'read',
		description:
			"Gets a report's publish settings. Get a Report's publish settings based on the specified ID",
	},
	'reports.getScope': {
		riskLevel: 'read',
		description:
			'List report scope. Lists the scope (source sheets and workspaces) for the specified report. > **Note:** For pagination guidance, refer to Token-based pagination.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'List reports. List all Reports accessible to the user. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'reports.listColumns': {
		riskLevel: 'read',
		description:
			'List report columns. Lists the columns for the specified report. > **Note:** For pagination guidance, refer to Token-based pagination.',
	},
	'reports.removeScope': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove report scope. Removes source sheets from the specified report by specifying individual sheets or their parent workspaces.',
	},
	'reports.sendEmail': {
		riskLevel: 'destructive',
		description:
			'Send report via email. Sends the report as a PDF attachment via email to the designated recipients',
	},
	'reports.setPublishStatus': {
		riskLevel: 'destructive',
		description:
			"Set a report's publish status. Sets the publish status of the report and returns the new status, including the URL of any enabled publishing.",
	},
	'reports.updateColumn': {
		riskLevel: 'write',
		description:
			'Update report column. Updates the specified column in the report.',
	},
	'reports.updateDefinition': {
		riskLevel: 'write',
		description:
			'Update report definition. Create or entirely replace the definition for the specified report.',
	},
	'rows.add': {
		riskLevel: 'write',
		description:
			'Add rows. Inserts one or more rows into the sheet specified in the URL. If you want to insert the rows in any position but the default, use location-specifiers (that is, `toTop`, `toBottom`, `parentId`, `siblingId`, `above`, `indent`, `outdent`).',
	},
	'rows.copy': {
		riskLevel: 'write',
		description:
			'Copy rows to another sheet. Copies rows from the sheet specified in the URL to (the bottom of) another sheet.',
	},
	'rows.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete rows. Deletes one or more rows from the sheet specified in the URL.',
	},
	'rows.get': {
		riskLevel: 'read',
		description:
			'Get row. Gets the sheet row specified by the sheet and row IDs.',
	},
	'rows.move': {
		riskLevel: 'write',
		description:
			'Move rows to another sheet. Moves rows from the sheet specified in the URL to (the bottom of) another sheet.',
	},
	'rows.sendEmail': {
		riskLevel: 'destructive',
		description: 'Send rows via email. Sends one or more rows via email.',
	},
	'rows.sort': {
		riskLevel: 'write',
		description:
			'Sort rows in sheet. Sorts the rows of a sheet, either in ascending or descending order.',
	},
	'rows.update': {
		riskLevel: 'write',
		description:
			'Update rows. Updates cell values in the specified rows, expands/collapses the specified rows, or modifies the position of specified rows (including indenting/outdenting). For detailed information about changing row positions, see location-specifier attributes.',
	},
	'search.run': {
		riskLevel: 'read',
		description:
			"Search everything. Searches all sheets that the user can access, for the specified text. > **Important:** If you have't used the public API in a while, we will need to provision your data.",
	},
	'serverInfo.get': {
		riskLevel: 'read',
		description: 'Gets application constants.',
	},
	'shares.create': {
		riskLevel: 'destructive',
		description:
			'Share asset. Shares an asset with the specified users and/or groups. **One (and only one) of the following is required (alongside accessLevel)**: - email - groupId',
	},
	'shares.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete asset share. Deletes the share for a specified asset.',
	},
	'shares.get': {
		riskLevel: 'read',
		description:
			'Get asset share. Retrieves a specific share for the specified asset.',
	},
	'shares.list': {
		riskLevel: 'read',
		description:
			'List asset shares. Retrieves a list of all users and groups to whom the specified asset is shared, and their access level. This operation supports query string parameters for pagination of results.',
	},
	'shares.update': {
		riskLevel: 'destructive',
		description:
			"Update asset share. Updates the share for a specified asset. > **Note:** This operation doesn't support asset ownership transfer.",
	},
	'sheets.copy': {
		riskLevel: 'write',
		description:
			'Copy sheet. Creates a copy of the specified sheet. By default, the copy includes only the sheet structure.',
	},
	'sheets.createInFolder': {
		riskLevel: 'write',
		description:
			'Create sheet in folder. Creates a sheet from scratch or from the specified template in the specified folder.',
	},
	'sheets.createInWorkspace': {
		riskLevel: 'write',
		description:
			'Create sheet in workspace. Creates a sheet from scratch or from the specified template at the top-level of the specified workspace. For subfolders, use Create Sheet in Folder.',
	},
	'sheets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete sheet. Deletes the sheet specified in the URL.',
	},
	'sheets.get': {
		riskLevel: 'read',
		description:
			'Get sheet. Gets a sheet in the format specified, based on the sheet Id.',
	},
	'sheets.getPath': {
		riskLevel: 'read',
		description:
			'Get sheet path. Gets the hierarchical path of the sheet, showing its location within folders and workspace, if workspace-level access is provided',
	},
	'sheets.getPublishStatus': {
		riskLevel: 'read',
		description:
			"Get sheet publish status. Gets the sheet's 'Publish' settings.",
	},
	'sheets.getVersion': {
		riskLevel: 'read',
		description:
			'Get sheet version. Gets the sheet version without loading the entire sheet. The following actions increment sheet version: * add/modify cell value * add/modify discussion/comment * add/modify row * add/remove/update version attachment * cell updated via cell link * change formatting',
	},
	'sheets.importIntoFolder': {
		riskLevel: 'write',
		description:
			'Import sheet into folder. Imports CSV or XLSX data into a new sheet in the specified folder. Note the following: * Both sheetName and the file name must use ASCII characters.',
	},
	'sheets.importIntoWorkspace': {
		riskLevel: 'write',
		description:
			'Import sheet into workspace. Imports CSV or XLSX data into a new sheet in the specified workspace. Note the following: * Both sheetName and the file name must use ASCII characters.',
	},
	'sheets.list': {
		riskLevel: 'read',
		description:
			'List sheets. Lists sheets that the user has access to. The list contains an abbreviated Sheet object for each sheet.',
	},
	'sheets.listOrg': {
		riskLevel: 'read',
		description:
			'List org sheets. Gets a summarized list of all sheets owned by the members of the organization account. > **Who can use this operation?** > > **Permissions:** System Admin * **_You may use the query string parameter numericDates with a value of true to enable strict parsing of dates in numeric format.',
	},
	'sheets.move': {
		riskLevel: 'write',
		description:
			'Move sheet. Moves the specified sheet to a new location. When a sheet that is shared to one or more users and/or groups is moved into or out of a workspace, those sheet-level shares are preserved.',
	},
	'sheets.search': {
		riskLevel: 'read',
		description:
			"Search sheet. Gets a list of the user's search results in a sheet, based on a query. The list contains an abbreviated row object for each query-matching row in the sheet.",
	},
	'sheets.sendEmail': {
		riskLevel: 'destructive',
		description:
			'Send sheet via email. Sends the sheet as a PDF attachment via email to the designated recipients.',
	},
	'sheets.setDataClassification': {
		riskLevel: 'write',
		description:
			'Set sheet data classification. > **Who can use this?** > > **Plans:** Enterprise (requires Smartsheet Safeguard), Platinum Advance > **Permissions:** Sheet admin Sets or updates the data classification on a sheet. The value must match one of the classification labels a plan admin has published in Admin Center.',
	},
	'sheets.setPublishStatus': {
		riskLevel: 'destructive',
		description:
			'Set sheet publish status. Sets the publish status of the sheet and returns the new status, including the URLs of any enabled publishings.',
	},
	'sheets.update': {
		riskLevel: 'write',
		description:
			'Update sheet. Updates the sheet specified in the URL. To modify sheet contents, see Add Rows, Update Rows, Add Columns, and Update Column.',
	},
	'summaryFields.add': {
		riskLevel: 'write',
		description:
			'Add summary fields. Creates one or more summary fields for the specified sheet.',
	},
	'summaryFields.addImage': {
		riskLevel: 'write',
		description:
			'Add image to sheet summary. Adds an image to the summary field.',
	},
	'summaryFields.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete summary fields. Deletes summary fields from the specified sheet.',
	},
	'summaryFields.getSummary': {
		riskLevel: 'read',
		description:
			'Get sheet summary. Returns object containing array of summary fields. Allows for pagination of results.',
	},
	'summaryFields.list': {
		riskLevel: 'read',
		description:
			'Get summary fields. Returns object containing array of summary fields. > **Note:** For pagination guidance, refer to Pagination.',
	},
	'summaryFields.update': {
		riskLevel: 'write',
		description:
			'Update summary fields. Updates the summary fields for the given sheet.',
	},
	'updateRequests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an update request. Terminates the future scheduled delivery of the update request specified in the URL.',
	},
	'updateRequests.deleteSent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete sent update request. Deletes the specified sent update request. **Delete operation is supported only when the specified sent update request is in the pending status.',
	},
	'updateRequests.get': {
		riskLevel: 'read',
		description:
			'Get an update request. Gets the specified update request for the sheet that has a future schedule. The rowIds and columnIds in the returned UpdateRequest object represent the list at the time the update request was created or last modified.',
	},
	'updateRequests.getSent': {
		riskLevel: 'read',
		description:
			'Get sent update request. Gets the specified sent update request on the sheet.',
	},
	'updateRequests.list': {
		riskLevel: 'read',
		description:
			'List update requests. Gets a summarized list of all update requests that have future schedules associated with the specified sheet. Only the following fields are returned in the response: * **id** * **ccMe** * **createdAt** * **message** * **modifiedAt** * **schedule** * **sendTo** * **sentBy** * **subject** > **Note:** For pagination guidance, refer to Pagination.',
	},
	'updateRequests.listSent': {
		riskLevel: 'read',
		description:
			'Lists sent update requests. Lists summarized sent update requests on the sheet. For comprehensive details on a sent update request, refer to Get sent update request.',
	},
	'updateRequests.send': {
		riskLevel: 'destructive',
		description:
			'Create an update request. Creates an update request for the specified rows within the sheet. An email notification (containing a link to the update request) is sent to the specified recipients according to the specified schedule.',
	},
	'updateRequests.update': {
		riskLevel: 'destructive',
		description:
			'Update an update request. Changes the specified update request for the sheet. **Making changes to update requests that do not have future scheduled delivery is not allowed.** The UpdateRequest object in the request body must specify one or more of the following attributes: * **ccMe:** Boolean * **columnIds:** number[] * **includeAttachments:** Boolean * **includeDiscussions:** Boolean * **message:** string * **schedule:** Schedule object * **sendTo:** Recipient[] * **subject:** string If an error occurs because the request specified one or more *alternate email addresses*, please retry using t',
	},
	'users.add': {
		riskLevel: 'destructive',
		description:
			'Add user. Adds a user to the organization account. > **Who can use this operation?** > > **Permissions:** System Admin If successful, and user auto provisioning (UAP) is on, and user matches the auto provisioning rules, user is added to the org.',
	},
	'users.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate user. Deactivates the user associated with the current Smartsheet plan, blocking the user from using Smartsheet in any way. Deactivating a user does not affect their existing permissions on owned or shared items.',
	},
	'users.downgrade': {
		riskLevel: 'destructive',
		description:
			'Downgrade user. Downgrades the user associated with the specified Smartsheet plan. Downgrading a user does not affect their existing permissions on owned or shared items.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Get user. Gets the user specified in the URL. For **System Admins**, the following UserProfile attributes are included in the response): * `admin` * `customWelcomeScreenViewed` (only returned when an Enterprise user has viewed the Custom Welcome Screen) * `groupAdmin` * `lastLogin` (only returned if the user has logged in) * `licensedSheetCreator` * `resourceViewer` * `sheetCount` (**Sunset**) - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`.",
	},
	'users.getMe': {
		riskLevel: 'read',
		description:
			"Get current user. Gets the current user. For **System Admins**, the following UserProfile attributes are included in the response: * `customWelcomeScreenViewed` (only included when an Enterprise user has viewed the Custom Welcome Screen) * `lastLogin` (only included if the user has logged in) * `sheetCount` (**Sunset**) - The `sheetCount` attribute now holds the value `-1` and is included only if the retrieved user's `status` is `ACTIVE`.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"List users. Gets a list of users in the organization account. To filter by email, use the optional email query string parameter to specify a list of users' email addresses.",
	},
	'users.listPlans': {
		riskLevel: 'read',
		description:
			'List user plans. List plans to which the user belongs. > **Note:** For pagination guidance, refer to Token-based pagination.',
	},
	'users.reactivate': {
		riskLevel: 'write',
		description:
			"Reactivate user. Reactivates the user associated with the current Smartsheet plan, restoring the user's access to Smartsheet, owned items, and shared items. Optionally, with Enterprise Plan Manager (EPM) enabled, you can specify the ID of a user within your managed plan hierarchy.",
	},
	'users.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove user from organization. Removes the user from your organization. > **Who can use this operation?** > > **Permissions:** System Admin > **Important:** To remove a user from your plan, refer to Remove user from plan.',
	},
	'users.removeFromPlan': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove user from plan. Deactivates the user's membership to the plan. In the plan, the user maintains ownership of items but has read-only access to those items and shared items.",
	},
	'users.update': {
		riskLevel: 'write',
		description:
			'Update user. Updates attributes of the specified user. > **Who can use this operation?** > > **Permissions:** System Admin.',
	},
	'users.updateProfileImage': {
		riskLevel: 'write',
		description:
			'Update user profile image. Uploads an image to the user profile. Uploading a profile image differs from Adding an Image to a Cell in the following ways: * A **Content-Length** header is not required * Allowable file types are limited to: gif, jpg, and png * Maximum file size is determined by the following rules: * If you have not defined a custom size and the image is larger than 1050 x 1050 pixels, Smartsheet scales the image down to 1050 x 1050 * If you have defined a custom size, Smartsheet uses that as the file size max * If the image is not square, Smartsheet uses a solid color to pad the',
	},
	'users.upgrade': {
		riskLevel: 'destructive',
		description:
			'Upgrade user. Upgrades the user associated with the specified Smartsheet plan. A user can be upgraded to the following seat types: * GUEST - only external users can be upgraded to this seat type.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create webhook. Creates a new Webhook. > **Important:** On creation, a webhook is inactive by default.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete webhook. Permanently deletes the specified webhook. > **Important:** This operation permanently deletes the webhook.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get webhook. Gets a matching webhook based on the specified ID.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List webhooks. Gets the list of all *webhooks* that the user owns (if a user-generated token was used to make the request) or the list of all webhooks associated with the third-party app (if a third-party app made the request). Items in the response are ordered by API creation date (most recent first).',
	},
	'webhooks.resetSharedSecret': {
		riskLevel: 'destructive',
		description:
			"Reset shared secret. Resets the shared secret for the specified webhook. You can improve security by using this operation to rotate an API client webhooks' shared secrets at periodic intervals.",
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			"Update webhook. Updates the matching Webhook. > **Important:** If you set `enabled` to `true`, the behavior and result depend on the webhook's `status` and may trigger a webhook verification or, in some cases, cause an error.",
	},
	'workspaces.copy': {
		riskLevel: 'write',
		description:
			'Copy workspace. Copies a workspace. To copy elements beyond the workspace structure, use the `include` query parameter.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create workspace. Creates a new workspace.',
	},
	'workspaces.createFolder': {
		riskLevel: 'write',
		description:
			'Create folder in workspace. Creates a new folder in the workspace.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete workspace. Deletes a workspace.',
	},
	'workspaces.getMetadata': {
		riskLevel: 'read',
		description: 'Get workspace metadata. Gets the metadata of a workspace.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			"List workspaces. Retrieves a list of workspaces that the user has access to. It returns metadata for the workspaces only and doesn't include nested sub-structures.",
	},
	'workspaces.listChildren': {
		riskLevel: 'read',
		description:
			'List workspace children. Retrieves a paginated list of immediate child resources within a specified workspace. **Key Characteristics** - **Shallow representation:** It returns metadata for the direct children only, rather than the full content or nested sub-structures.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Update workspace. Updates a workspace.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof smartsheetEndpointsNested
>;
