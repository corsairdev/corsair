// Generated with endpoints/operation-types.ts from Sharefile's OpenAPI spec:
// one entry per operation in sharefile-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { sharefileSchemaEntry } from './openapi-schema';
import { createSharefileOperation as op } from './operations';

export const sharefileEndpointsNested = {
	accessControls: {
		clone: op('accessControls.clone'),
		create: op('accessControls.create'),
		delete: op('accessControls.delete'),
		deleteMany: op('accessControls.deleteMany'),
		deleteManyForPrincipal: op('accessControls.deleteManyForPrincipal'),
		get: op('accessControls.get'),
		list: op('accessControls.list'),
		setMany: op('accessControls.setMany'),
		setManyForPrincipal: op('accessControls.setManyForPrincipal'),
		update: op('accessControls.update'),
	},
	accounts: {
		get: op('accounts.get'),
		getAddressBook: op('accounts.getAddressBook'),
		getBranding: op('accounts.getBranding'),
		getClients: op('accounts.getClients'),
		getEmployees: op('accounts.getEmployees'),
		getFolderAccessControlDomains: op('accounts.getFolderAccessControlDomains'),
		getOutlookInformation: op('accounts.getOutlookInformation'),
		getPreferences: op('accounts.getPreferences'),
		getProductDefaults: op('accounts.getProductDefaults'),
	},
	asyncOperations: {
		cancel: op('asyncOperations.cancel'),
		cancelBatch: op('asyncOperations.cancelBatch'),
		delete: op('asyncOperations.delete'),
		get: op('asyncOperations.get'),
		getGetBatch: op('asyncOperations.getGetBatch'),
		getGetByBatch: op('asyncOperations.getGetByBatch'),
		getGetByFolder: op('asyncOperations.getGetByFolder'),
	},
	capabilities: {
		list: op('capabilities.list'),
	},
	favoriteFolders: {
		delete: op('favoriteFolders.delete'),
		get: op('favoriteFolders.get'),
		getForItem: op('favoriteFolders.getForItem'),
		getForUser: op('favoriteFolders.getForUser'),
		list: op('favoriteFolders.list'),
	},
	favorites: {
		create: op('favorites.create'),
		delete: op('favorites.delete'),
		get: op('favorites.get'),
		list: op('favorites.list'),
		replace: op('favorites.replace'),
	},
	folderTemplates: {
		delete: op('folderTemplates.delete'),
		get: op('folderTemplates.get'),
		list: op('folderTemplates.list'),
	},
	folders: {
		create: op('folders.create'),
	},
	groupContacts: {
		addMany: op('groupContacts.addMany'),
		list: op('groupContacts.list'),
		removeMany: op('groupContacts.removeMany'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		listForUser: op('groups.listForUser'),
		update: op('groups.update'),
	},
	itemChildren: {
		list: op('itemChildren.list'),
	},
	itemVersions: {
		list: op('itemVersions.list'),
	},
	items: {
		checkIn: op('items.checkIn'),
		checkOut: op('items.checkOut'),
		checkPreviewable: op('items.checkPreviewable'),
		copy: op('items.copy'),
		delete: op('items.delete'),
		deleteMany: op('items.deleteMany'),
		discardCheckout: op('items.discardCheckout'),
		get: op('items.get'),
		getBreadcrumbs: op('items.getBreadcrumbs'),
		getByDlpStatus: op('items.getByDlpStatus'),
		getByPath: op('items.getByPath'),
		getByRelativePath: op('items.getByRelativePath'),
		getChildren: op('items.getChildren'),
		getDeletedChildren: op('items.getDeletedChildren'),
		getHome: op('items.getHome'),
		getInfo: op('items.getInfo'),
		getParent: op('items.getParent'),
		getTree: op('items.getTree'),
		getUserDeletedItems: op('items.getUserDeletedItems'),
		search: op('items.search'),
		searchAdvanced: op('items.searchAdvanced'),
		searchAdvancedSimple: op('items.searchAdvancedSimple'),
		searchInFolder: op('items.searchInFolder'),
		update: op('items.update'),
	},
	links: {
		create: op('links.create'),
		update: op('links.update'),
	},
	metadata: {
		delete: op('metadata.delete'),
		deleteForItem: op('metadata.deleteForItem'),
		get: op('metadata.get'),
		list: op('metadata.list'),
	},
	notes: {
		create: op('notes.create'),
		update: op('notes.update'),
	},
	reports: {
		get: op('reports.get'),
		getGetJsonData: op('reports.getGetJsonData'),
		getRecent: op('reports.getRecent'),
		getRecord: op('reports.getRecord'),
		getRecords: op('reports.getRecords'),
		getRecurring: op('reports.getRecurring'),
		list: op('reports.list'),
	},
	shareItems: {
		get: op('shareItems.get'),
		list: op('shareItems.list'),
	},
	shareRecipients: {
		create: op('shareRecipients.create'),
		deleteAlias: op('shareRecipients.deleteAlias'),
		get: op('shareRecipients.get'),
		list: op('shareRecipients.list'),
	},
	shares: {
		create: op('shares.create'),
		delete: op('shares.delete'),
		get: op('shares.get'),
		getInbox: op('shares.getInbox'),
		list: op('shares.list'),
		request: op('shares.request'),
		resend: op('shares.resend'),
		send: op('shares.send'),
		update: op('shares.update'),
	},
	users: {
		createClient: op('users.createClient'),
		delete: op('users.delete'),
		getAllSharedFolders: op('users.getAllSharedFolders'),
		getAllSharedFoldersForUsers: op('users.getAllSharedFoldersForUsers'),
		getBox: op('users.getBox'),
		getCurrent: op('users.getCurrent'),
		getFileBox: op('users.getFileBox'),
		getHomeFolder: op('users.getHomeFolder'),
		getInbox: op('users.getInbox'),
		getInboxMetadata: op('users.getInboxMetadata'),
		getNetworkShareConnectors: op('users.getNetworkShareConnectors'),
		getPreferences: op('users.getPreferences'),
		getSentMessages: op('users.getSentMessages'),
		getSharepointConnectors: op('users.getSharepointConnectors'),
		getTopFolders: op('users.getTopFolders'),
		getTopFoldersForUsers: op('users.getTopFoldersForUsers'),
		me: op('users.me'),
		resendWelcome: op('users.resendWelcome'),
		sendWelcome: op('users.sendWelcome'),
		update: op('users.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
	},
	workflows: {
		get: op('workflows.get'),
		getInitiated: op('workflows.getInitiated'),
		getLink: op('workflows.getLink'),
		getShared: op('workflows.getShared'),
	},
} as const;

export const sharefileEndpointSchemas = {
	'accessControls.clone': sharefileSchemaEntry('accessControls.clone'),
	'accessControls.create': sharefileSchemaEntry('accessControls.create'),
	'accessControls.delete': sharefileSchemaEntry('accessControls.delete'),
	'accessControls.deleteMany': sharefileSchemaEntry(
		'accessControls.deleteMany',
	),
	'accessControls.deleteManyForPrincipal': sharefileSchemaEntry(
		'accessControls.deleteManyForPrincipal',
	),
	'accessControls.get': sharefileSchemaEntry('accessControls.get'),
	'accessControls.list': sharefileSchemaEntry('accessControls.list'),
	'accessControls.setMany': sharefileSchemaEntry('accessControls.setMany'),
	'accessControls.setManyForPrincipal': sharefileSchemaEntry(
		'accessControls.setManyForPrincipal',
	),
	'accessControls.update': sharefileSchemaEntry('accessControls.update'),
	'accounts.get': sharefileSchemaEntry('accounts.get'),
	'accounts.getAddressBook': sharefileSchemaEntry('accounts.getAddressBook'),
	'accounts.getBranding': sharefileSchemaEntry('accounts.getBranding'),
	'accounts.getClients': sharefileSchemaEntry('accounts.getClients'),
	'accounts.getEmployees': sharefileSchemaEntry('accounts.getEmployees'),
	'accounts.getFolderAccessControlDomains': sharefileSchemaEntry(
		'accounts.getFolderAccessControlDomains',
	),
	'accounts.getOutlookInformation': sharefileSchemaEntry(
		'accounts.getOutlookInformation',
	),
	'accounts.getPreferences': sharefileSchemaEntry('accounts.getPreferences'),
	'accounts.getProductDefaults': sharefileSchemaEntry(
		'accounts.getProductDefaults',
	),
	'asyncOperations.cancel': sharefileSchemaEntry('asyncOperations.cancel'),
	'asyncOperations.cancelBatch': sharefileSchemaEntry(
		'asyncOperations.cancelBatch',
	),
	'asyncOperations.delete': sharefileSchemaEntry('asyncOperations.delete'),
	'asyncOperations.get': sharefileSchemaEntry('asyncOperations.get'),
	'asyncOperations.getGetBatch': sharefileSchemaEntry(
		'asyncOperations.getGetBatch',
	),
	'asyncOperations.getGetByBatch': sharefileSchemaEntry(
		'asyncOperations.getGetByBatch',
	),
	'asyncOperations.getGetByFolder': sharefileSchemaEntry(
		'asyncOperations.getGetByFolder',
	),
	'capabilities.list': sharefileSchemaEntry('capabilities.list'),
	'favoriteFolders.delete': sharefileSchemaEntry('favoriteFolders.delete'),
	'favoriteFolders.get': sharefileSchemaEntry('favoriteFolders.get'),
	'favoriteFolders.getForItem': sharefileSchemaEntry(
		'favoriteFolders.getForItem',
	),
	'favoriteFolders.getForUser': sharefileSchemaEntry(
		'favoriteFolders.getForUser',
	),
	'favoriteFolders.list': sharefileSchemaEntry('favoriteFolders.list'),
	'favorites.create': sharefileSchemaEntry('favorites.create'),
	'favorites.delete': sharefileSchemaEntry('favorites.delete'),
	'favorites.get': sharefileSchemaEntry('favorites.get'),
	'favorites.list': sharefileSchemaEntry('favorites.list'),
	'favorites.replace': sharefileSchemaEntry('favorites.replace'),
	'folderTemplates.delete': sharefileSchemaEntry('folderTemplates.delete'),
	'folderTemplates.get': sharefileSchemaEntry('folderTemplates.get'),
	'folderTemplates.list': sharefileSchemaEntry('folderTemplates.list'),
	'folders.create': sharefileSchemaEntry('folders.create'),
	'groupContacts.addMany': sharefileSchemaEntry('groupContacts.addMany'),
	'groupContacts.list': sharefileSchemaEntry('groupContacts.list'),
	'groupContacts.removeMany': sharefileSchemaEntry('groupContacts.removeMany'),
	'groups.create': sharefileSchemaEntry('groups.create'),
	'groups.delete': sharefileSchemaEntry('groups.delete'),
	'groups.get': sharefileSchemaEntry('groups.get'),
	'groups.list': sharefileSchemaEntry('groups.list'),
	'groups.listForUser': sharefileSchemaEntry('groups.listForUser'),
	'groups.update': sharefileSchemaEntry('groups.update'),
	'itemChildren.list': sharefileSchemaEntry('itemChildren.list'),
	'itemVersions.list': sharefileSchemaEntry('itemVersions.list'),
	'items.checkIn': sharefileSchemaEntry('items.checkIn'),
	'items.checkOut': sharefileSchemaEntry('items.checkOut'),
	'items.checkPreviewable': sharefileSchemaEntry('items.checkPreviewable'),
	'items.copy': sharefileSchemaEntry('items.copy'),
	'items.delete': sharefileSchemaEntry('items.delete'),
	'items.deleteMany': sharefileSchemaEntry('items.deleteMany'),
	'items.discardCheckout': sharefileSchemaEntry('items.discardCheckout'),
	'items.get': sharefileSchemaEntry('items.get'),
	'items.getBreadcrumbs': sharefileSchemaEntry('items.getBreadcrumbs'),
	'items.getByDlpStatus': sharefileSchemaEntry('items.getByDlpStatus'),
	'items.getByPath': sharefileSchemaEntry('items.getByPath'),
	'items.getByRelativePath': sharefileSchemaEntry('items.getByRelativePath'),
	'items.getChildren': sharefileSchemaEntry('items.getChildren'),
	'items.getDeletedChildren': sharefileSchemaEntry('items.getDeletedChildren'),
	'items.getHome': sharefileSchemaEntry('items.getHome'),
	'items.getInfo': sharefileSchemaEntry('items.getInfo'),
	'items.getParent': sharefileSchemaEntry('items.getParent'),
	'items.getTree': sharefileSchemaEntry('items.getTree'),
	'items.getUserDeletedItems': sharefileSchemaEntry(
		'items.getUserDeletedItems',
	),
	'items.search': sharefileSchemaEntry('items.search'),
	'items.searchAdvanced': sharefileSchemaEntry('items.searchAdvanced'),
	'items.searchAdvancedSimple': sharefileSchemaEntry(
		'items.searchAdvancedSimple',
	),
	'items.searchInFolder': sharefileSchemaEntry('items.searchInFolder'),
	'items.update': sharefileSchemaEntry('items.update'),
	'links.create': sharefileSchemaEntry('links.create'),
	'links.update': sharefileSchemaEntry('links.update'),
	'metadata.delete': sharefileSchemaEntry('metadata.delete'),
	'metadata.deleteForItem': sharefileSchemaEntry('metadata.deleteForItem'),
	'metadata.get': sharefileSchemaEntry('metadata.get'),
	'metadata.list': sharefileSchemaEntry('metadata.list'),
	'notes.create': sharefileSchemaEntry('notes.create'),
	'notes.update': sharefileSchemaEntry('notes.update'),
	'reports.get': sharefileSchemaEntry('reports.get'),
	'reports.getGetJsonData': sharefileSchemaEntry('reports.getGetJsonData'),
	'reports.getRecent': sharefileSchemaEntry('reports.getRecent'),
	'reports.getRecord': sharefileSchemaEntry('reports.getRecord'),
	'reports.getRecords': sharefileSchemaEntry('reports.getRecords'),
	'reports.getRecurring': sharefileSchemaEntry('reports.getRecurring'),
	'reports.list': sharefileSchemaEntry('reports.list'),
	'shareItems.get': sharefileSchemaEntry('shareItems.get'),
	'shareItems.list': sharefileSchemaEntry('shareItems.list'),
	'shareRecipients.create': sharefileSchemaEntry('shareRecipients.create'),
	'shareRecipients.deleteAlias': sharefileSchemaEntry(
		'shareRecipients.deleteAlias',
	),
	'shareRecipients.get': sharefileSchemaEntry('shareRecipients.get'),
	'shareRecipients.list': sharefileSchemaEntry('shareRecipients.list'),
	'shares.create': sharefileSchemaEntry('shares.create'),
	'shares.delete': sharefileSchemaEntry('shares.delete'),
	'shares.get': sharefileSchemaEntry('shares.get'),
	'shares.getInbox': sharefileSchemaEntry('shares.getInbox'),
	'shares.list': sharefileSchemaEntry('shares.list'),
	'shares.request': sharefileSchemaEntry('shares.request'),
	'shares.resend': sharefileSchemaEntry('shares.resend'),
	'shares.send': sharefileSchemaEntry('shares.send'),
	'shares.update': sharefileSchemaEntry('shares.update'),
	'users.createClient': sharefileSchemaEntry('users.createClient'),
	'users.delete': sharefileSchemaEntry('users.delete'),
	'users.getAllSharedFolders': sharefileSchemaEntry(
		'users.getAllSharedFolders',
	),
	'users.getAllSharedFoldersForUsers': sharefileSchemaEntry(
		'users.getAllSharedFoldersForUsers',
	),
	'users.getBox': sharefileSchemaEntry('users.getBox'),
	'users.getCurrent': sharefileSchemaEntry('users.getCurrent'),
	'users.getFileBox': sharefileSchemaEntry('users.getFileBox'),
	'users.getHomeFolder': sharefileSchemaEntry('users.getHomeFolder'),
	'users.getInbox': sharefileSchemaEntry('users.getInbox'),
	'users.getInboxMetadata': sharefileSchemaEntry('users.getInboxMetadata'),
	'users.getNetworkShareConnectors': sharefileSchemaEntry(
		'users.getNetworkShareConnectors',
	),
	'users.getPreferences': sharefileSchemaEntry('users.getPreferences'),
	'users.getSentMessages': sharefileSchemaEntry('users.getSentMessages'),
	'users.getSharepointConnectors': sharefileSchemaEntry(
		'users.getSharepointConnectors',
	),
	'users.getTopFolders': sharefileSchemaEntry('users.getTopFolders'),
	'users.getTopFoldersForUsers': sharefileSchemaEntry(
		'users.getTopFoldersForUsers',
	),
	'users.me': sharefileSchemaEntry('users.me'),
	'users.resendWelcome': sharefileSchemaEntry('users.resendWelcome'),
	'users.sendWelcome': sharefileSchemaEntry('users.sendWelcome'),
	'users.update': sharefileSchemaEntry('users.update'),
	'webhookSubscriptions.create': sharefileSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': sharefileSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': sharefileSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': sharefileSchemaEntry(
		'webhookSubscriptions.list',
	),
	'workflows.get': sharefileSchemaEntry('workflows.get'),
	'workflows.getInitiated': sharefileSchemaEntry('workflows.getInitiated'),
	'workflows.getLink': sharefileSchemaEntry('workflows.getLink'),
	'workflows.getShared': sharefileSchemaEntry('workflows.getShared'),
} satisfies RequiredPluginEndpointSchemas<typeof sharefileEndpointsNested>;

export const sharefileEndpointMeta = {
	'accessControls.clone': {
		riskLevel: 'destructive',
		description:
			'Recursively clones multiple access controls for multiple principals in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients.',
	},
	'accessControls.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new Access Controls entry for a given Item. Access controls can only define a single Principal, which can be either a Group or User. The 'Principal' element is specified as an object - you should populate either the URL or the ID reference. If CanDownload is set to true, CanView will automatically be set to true. If CanDownload is set to false, CanDelete will be set to false. In order for a user/group to be able to manage permissions, they must be able to upload, download, and delete. Otherwise it will be set to false. This endpoint can return an AsyncOperation if the request is to be fulfilled asynchronously This operation can change access to shared content or notify the affected recipients.",
	},
	'accessControls.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an AccessControl entry by itemID and principalID. This method does not return any object, a 204 (No Content) response indicates success. This operation can change access to shared content or notify the affected recipients.',
	},
	'accessControls.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete multiple access controls in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients.',
	},
	'accessControls.deleteManyForPrincipal': {
		riskLevel: 'destructive',
		description:
			'Delete multiple access controls for principal in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients.',
	},
	'accessControls.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single Access Control entry for a given Item and Principal.',
	},
	'accessControls.list': {
		riskLevel: 'read',
		description: 'Retrieves the Access Control List for a given Item.',
	},
	'accessControls.setMany': {
		riskLevel: 'destructive',
		description:
			"All the AccessControls are created or updated for a single Item identified by the Item id in the URI. AccessControl.Item Ids are not allowed. If an AccessControl doesn't specify NotifyUser or NotifyMessage property their values are inherited from the corresponding top-level properties. The Principal can be identified by Id or Email (Users). If a User with the specified email does not exist it will be created. Defaults for NotifyUser and Recursive are false. See AccessControlsBulkParams for other details. This operation can change access to shared content or notify the affected recipients.",
	},
	'accessControls.setManyForPrincipal': {
		riskLevel: 'destructive',
		description:
			'Update multiple access controls for a single principal in the connected ShareFile account. This operation can change access to shared content or notify the affected recipients.',
	},
	'accessControls.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing Access Controls of a given Item. The Principal element cannot be modified, it is provided in the Body to identity the AccessControl element to be modified. You can provide an ID, Email or URL on the Principal object. This endpoint can return an AsyncOperation if the request is to be fulfilled asynchronously This operation can change access to shared content or notify the affected recipients.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Retrieves information about the Account defined in the call subdomain.',
	},
	'accounts.getAddressBook': {
		riskLevel: 'read',
		description:
			'Retrieves an address book from the account. Address Books are the contacts of Employees and Clients, maintained on a personal or account-wide basis (shared).',
	},
	'accounts.getBranding': {
		riskLevel: 'read',
		description:
			'Retrievs Branding information about the subdomain account. This operation does not require authentication.',
	},
	'accounts.getClients': {
		riskLevel: 'read',
		description:
			'Retrieves the list of Clients in the Account. Clients are restricted users of an Account, that can receive and send files to Employees, but have no other permissions besides basic sharing with Employees.',
	},
	'accounts.getEmployees': {
		riskLevel: 'read',
		description:
			'Retrieves the list of Employees in the Account Employees are named users in the Account.',
	},
	'accounts.getFolderAccessControlDomains': {
		riskLevel: 'read',
		description:
			'Retrieve the list of domains that are allowed or disallowed to have access to folders. Whether the list is an allow or disallow list is configured by the AccessControlType property.',
	},
	'accounts.getOutlookInformation': {
		riskLevel: 'read',
		description: 'Get Outlook Information in the connected ShareFile account.',
	},
	'accounts.getPreferences': {
		riskLevel: 'read',
		description: 'Get Account Preferences in the connected ShareFile account.',
	},
	'accounts.getProductDefaults': {
		riskLevel: 'read',
		description:
			'Get Account Product Defaults in the connected ShareFile account.',
	},
	'asyncOperations.cancel': {
		riskLevel: 'write',
		description: 'Cancels a single Async operation record.',
	},
	'asyncOperations.cancelBatch': {
		riskLevel: 'write',
		description:
			'Cancel an Async Operation batch - all unfinished Async Operation records in that batch will be moved to Cancelled state.',
	},
	'asyncOperations.delete': {
		riskLevel: 'destructive',
		description: 'Cancels a single Async operation record (same as /Cancel).',
	},
	'asyncOperations.get': {
		riskLevel: 'read',
		description: 'Retrieve a single Async Op record by ID.',
	},
	'asyncOperations.getGetBatch': {
		riskLevel: 'read',
		description:
			'Retrieves an AsyncOperation containing batch progress by Operation Batch ID.',
	},
	'asyncOperations.getGetByBatch': {
		riskLevel: 'read',
		description: 'Retrieves all AsyncOperations on the specified batch.',
	},
	'asyncOperations.getGetByFolder': {
		riskLevel: 'read',
		description:
			'Retrieves all AsyncOperations associated with the calling user and the Item ID.',
	},
	'capabilities.list': {
		riskLevel: 'read',
		description: 'Retrieves the capability list of a given provider.',
	},
	'favoriteFolders.delete': {
		riskLevel: 'destructive',
		description: "Removes a favorite folder from a user's list.",
	},
	'favoriteFolders.get': {
		riskLevel: 'read',
		description: 'Retrieve a single Favorite Folder from a give user.',
	},
	'favoriteFolders.getForItem': {
		riskLevel: 'read',
		description:
			'Retrieves a Favorite Folder representation of a given parent Item.',
	},
	'favoriteFolders.getForUser': {
		riskLevel: 'read',
		description: 'Retrieves a single Favorite Folder.',
	},
	'favoriteFolders.list': {
		riskLevel: 'read',
		description: 'Retrieves the list of Favorite folders for a given user.',
	},
	'favorites.create': {
		riskLevel: 'write',
		description:
			'Alias and DisplayPostion are not mandatory, the API assigns them if not provided.',
	},
	'favorites.delete': {
		riskLevel: 'destructive',
		description:
			'Remove the given Favorite Item for a User in the connected ShareFile account.',
	},
	'favorites.get': {
		riskLevel: 'read',
		description:
			'Get a single Favorite Item for a User with a given streamid of the Item in the connected ShareFile account.',
	},
	'favorites.list': {
		riskLevel: 'read',
		description:
			'Get a list of all Favorite Items marked by the user in the connected ShareFile account.',
	},
	'favorites.replace': {
		riskLevel: 'write',
		description:
			'The DisplayPosition and Alias for each Item should be unique.',
	},
	'folderTemplates.delete': {
		riskLevel: 'destructive',
		description: 'Removes a folder template.',
	},
	'folderTemplates.get': {
		riskLevel: 'read',
		description: 'Returns folder template with the specified ID.',
	},
	'folderTemplates.list': {
		riskLevel: 'read',
		description: 'Returns all folder templates for the current account.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Creates a new Folder. The POST body must contain the serialized object. For top-level folders, use Items/Folder. The Zone object may only be provided for top-level folders. The Zone object must contain a zone ID.',
	},
	'groupContacts.addMany': {
		riskLevel: 'write',
		description:
			'Adds a list of contacts to a group The contact list may contain either contact ID (same as User ID) or Email.',
	},
	'groupContacts.list': {
		riskLevel: 'read',
		description: 'Retrieves the Contacts navigation property of a Group.',
	},
	'groupContacts.removeMany': {
		riskLevel: 'destructive',
		description:
			'Removes contacts from a group The contact list may contain either contact ID (same as User ID) or Email. This method will ignore missing references in the provided list - i.e., if an email in the contacts list is not present in the group, it will be ignored. The method will not enforce that ID and Email match inside a single Contact instance: Id will be looked up first, then Email.',
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Creates a new group. The Post body must include the specification of the group.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Removes a single Group by id.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrives a single Group by id.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Retrieves all Distribution Groups this user has permissions to View in this account.',
	},
	'groups.listForUser': {
		riskLevel: 'read',
		description:
			'Returns all groups the user is associated. This is currently limited to the authenticated user.',
	},
	'groups.update': {
		riskLevel: 'write',
		description:
			'Updates an existing group. This operation will ignore the provided clients list. Use the \\Contacts navigation link to add/remove elements from a group.',
	},
	'itemChildren.list': {
		riskLevel: 'read',
		description:
			'Handler for the Children navigation property of a given Item. A 302 redirection is returned if the folder is a SymbolicLink. The redirection will enumerate the children of the remote connector.',
	},
	'itemVersions.list': {
		riskLevel: 'read',
		description:
			'Retrieves the versions of a given Stream. The ID parameter must be a StreamID, otherwise an empty list is returned. StreamID is a property of all Items, representing the "Stream", ie., the collection of all versions of a file. In contrast, an Item ID represents a single version of a file. For example, when users upload or modify an existing file, a new Item is created with the same StreamID. All default Item enumerations return only the latest version of a given stream. Use this method to retrieve previous versions of a given stream. This method carries a default OData $top parameter of 20. If more versions are required, specify the $top query option with the desired parameter.',
	},
	'items.checkIn': {
		riskLevel: 'write',
		description:
			'Unlock a locked file. This operation is only implemented in Sharepoint providers (/sp).',
	},
	'items.checkOut': {
		riskLevel: 'write',
		description:
			'Locks a file. This operation is only implemented in Sharepoint providers (/sp).',
	},
	'items.checkPreviewable': {
		riskLevel: 'read',
		description:
			'Check if Items would be previewable when created with a specific Parent in the connected ShareFile account.',
	},
	'items.copy': {
		riskLevel: 'write',
		description:
			'Copies an item to a new target Folder. If the target folder is in another zone, the operation will return an AsyncOperation record instead. Clients may query the /AsyncOperation Entity to determine operation progress and result.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		description: 'Removes an item in the connected ShareFile account.',
	},
	'items.deleteMany': {
		riskLevel: 'destructive',
		description:
			'All items in bulk delete must be children of the same parent, identified in the URI.',
	},
	'items.discardCheckout': {
		riskLevel: 'destructive',
		description:
			'Discards the existing lock on the file This operation is only implemented in Sharepoint providers (/sp).',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			"Returns a single Item. Special Id's:home, favorites, allshared, connectors, box, top. home - Return home folder. favorites - Return parent favorite item; use .../Items(favorites)/Children to get the favorite folders. allshared - Return parent Shared Folders item; use .../Items(allshared)/Children to get the shared folders. connectors - Return parent Connectors item; use .../Items(connectors)/Children to get indiviual connectors. box - Return the FileBox folder. top - Returns the Top item; use .../Items(top)/Children to get the home, favorites, and shared folders as well as the connectors.",
	},
	'items.getBreadcrumbs': {
		riskLevel: 'read',
		description:
			'Retrieves the path from an item from the root. The return list is a Feed of Items, with the top-level folder at the first position. If this item is in a Connection path, the breadcrumbs may contain URL reference back to the parent account - and the Item in the feed will contain just the URL reference.',
	},
	'items.getByDlpStatus': {
		riskLevel: 'read',
		description:
			'Get Items by Data Loss Prevention scan status in the connected ShareFile account.',
	},
	'items.getByPath': {
		riskLevel: 'read',
		description:
			'Retrieves an item from its path. The path is of format /foldername/foldername/filename This call may redirect the client to another API provider, if the path contains a symbolic link.',
	},
	'items.getByRelativePath': {
		riskLevel: 'read',
		description:
			'Retrieves an item from its path, relative to the provided ID. The path is of format /foldername/foldername/filename This call may redirect the client to another API provider, if the path contains a symbolic link.',
	},
	'items.getChildren': {
		riskLevel: 'read',
		description:
			'Retrieves the Symbolic Links of the provided Connector Group type. Connector Groups define classes of external data connectors - such as SharePoint, Network Shares. Symbolic Links represent a single Connector point to such classes - for example, a single SharePoint site, or a network share drive.',
	},
	'items.getDeletedChildren': {
		riskLevel: 'read',
		description:
			'Get a collection of recoverable/deleted items in a folder in the connected ShareFile account.',
	},
	'items.getHome': {
		riskLevel: 'read',
		description:
			'Returns home folder for current user. Note that home folders are not available for client users, or if the account doesn\'t have the "My Files & Folders" feature enabled.',
	},
	'items.getInfo': {
		riskLevel: 'read',
		description:
			'Returns the effective Access Controls for the current authenticated user for the selected folder - i.e., the resulting set of Access Controls for the Item/User context.',
	},
	'items.getParent': {
		riskLevel: 'read',
		description: 'Retrieves the Parent navigation property of a single Item.',
	},
	'items.getTree': {
		riskLevel: 'read',
		description:
			'Retrieves a folder list structure tailored for TreeView navigation - used by clients to create folder trees for specific operations. This operation will enforce a specific $select and $expand operators. You can provide additional $expand, for example Children, which is not added by default. The $select operator will apply to the expanded objects as well. You can also specify additional $select elements. [swagger-compliant].',
	},
	'items.getUserDeletedItems': {
		riskLevel: 'read',
		description:
			'Get a collection of recoverable/deleted items for a user in the connected ShareFile account.',
	},
	'items.search': {
		riskLevel: 'read',
		description:
			'Search for Items matching the criteria of the query parameter.',
	},
	'items.searchAdvanced': {
		riskLevel: 'read',
		description:
			'Search for Items matching the criteria of the query parameter. Paging.PageNumber and Paging.PageSize are deprecated. Default values for Paging.Count is 50 and Paging.Skip is 0.',
	},
	'items.searchAdvancedSimple': {
		riskLevel: 'read',
		description:
			'Search for Items matching the criteria of the query parameter. Paging.PageNumber and Paging.PageSize are deprecated.',
	},
	'items.searchInFolder': {
		riskLevel: 'read',
		description:
			'Search for Items matching the criteria of the query parameter.',
	},
	'items.update': {
		riskLevel: 'write',
		description:
			'Updates an Item object. Please note that for a Folder, the Name and FileName properties must be consistent. If a new Name is provided, the FileName will also be updated with the new name, and viceversa. If both Name and FileName are provided, FileName is disregarded and Name will be used to update both properties.',
	},
	'links.create': {
		riskLevel: 'write',
		description: 'Creates a new Link in the connected ShareFile account.',
	},
	'links.update': {
		riskLevel: 'write',
		description: 'Updates a Link object.',
	},
	'metadata.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes a single Metadata entry that has a specified Name for a given Item. Fails if an entry with the given name doesn't exist for this Item.",
	},
	'metadata.deleteForItem': {
		riskLevel: 'destructive',
		description:
			"Deletes a single Metadata entry that has a specified Name for a given Item. Fails if an entry with the given name doesn't exist for this Item.",
	},
	'metadata.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single Metadata entry that has a given Name for a given Item. Note:.',
	},
	'metadata.list': {
		riskLevel: 'read',
		description: 'Retrieves the Metadata List for a given Item.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Creates a new Note in the connected ShareFile account.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Updates a Note object.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Returns a single report specified by id. The Records property is expandable.',
	},
	'reports.getGetJsonData': {
		riskLevel: 'read',
		description: 'Get the JSON data for a report.',
	},
	'reports.getRecent': {
		riskLevel: 'read',
		description:
			'Returns the most recent reports run for the current account. 10 reports are returned unless otherwise specified.',
	},
	'reports.getRecord': {
		riskLevel: 'read',
		description: 'Returns a single record.',
	},
	'reports.getRecords': {
		riskLevel: 'read',
		description: 'Returns all records for a single report.',
	},
	'reports.getRecurring': {
		riskLevel: 'read',
		description: 'Returns all recurring reports for the current account.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Returns all the reports configured for the current account. By expanding the Records property, a list of all ReportRecords can be accessed as well.',
	},
	'shareItems.get': {
		riskLevel: 'read',
		description: 'Retrieve a single Item in the Send Share.',
	},
	'shareItems.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of Items (files and folders) in the Send Share.',
	},
	'shareRecipients.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Recipient User for a Share that requires user information This operation can change access to shared content or notify the affected recipients.',
	},
	'shareRecipients.deleteAlias': {
		riskLevel: 'destructive',
		description:
			"Deletes a share alias for the specified share ID and user email. This removes the user's access to the share. This operation can change access to shared content or notify the affected recipients.",
	},
	'shareRecipients.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single Share Recipient identified by the alias id.',
	},
	'shareRecipients.list': {
		riskLevel: 'read',
		description:
			'Retrieve the list of Recipients in the share. Recipients represent the target users of the Share, containing access information, such as number of times that user downloaded files from the share. Each Recipient is identified by an Alias, which is an unique ID given to each user - allowing tracking of downloads for non-authenticated users.',
	},
	'shares.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new Send or Request Share. Expiration date: - if not specified the default is 30 days - "9999-12-31" disables share expiration. This operation can change access to shared content or notify the affected recipients.',
	},
	'shares.delete': {
		riskLevel: 'destructive',
		description:
			'Removes an existing Share This operation can change access to shared content or notify the affected recipients.',
	},
	'shares.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single Share entity. Public share access will now require authentication for programmatic access for better security. If the Share is expired the endpoint will respond with 404 Not Found, unless `includeExpired` is set to true. The creator of the Share will fetch an expired Share, regardless of the `includeExpired` value.',
	},
	'shares.getInbox': {
		riskLevel: 'read',
		description: 'Retrieve all outstanding Shares in the inbox.',
	},
	'shares.list': {
		riskLevel: 'read',
		description: 'Retrieve all outstanding Shares of the authenticated user.',
	},
	'shares.request': {
		riskLevel: 'destructive',
		description:
			'Sends an Email to the specified list of addresses, containing a link to upload to the specified folder. The default number of expiration days is 30. Setting it to -1 disables share expiration. Note that the Emails parameter expectd an array of strings, rather than nested JSON objects. This operation can change access to shared content or notify the affected recipients.',
	},
	'shares.resend': {
		riskLevel: 'destructive',
		description:
			'Resends an Email to the specified list of addresses, containing a link to a Send or Request Share This operation can change access to shared content or notify the affected recipients.',
	},
	'shares.send': {
		riskLevel: 'destructive',
		description:
			'Sends an Email to the specified list of addresses, containing a link to the specified Items. The default number of expiration days is 30. Setting it to -1 disables share expiration. Note that the Emails and Items parameters expect an array of strings, rather than nested JSON objects. This operation can change access to shared content or notify the affected recipients.',
	},
	'shares.update': {
		riskLevel: 'destructive',
		description:
			'Modifies an existing Share. If Items are specified they are added to the share by default. If appendItemsFeed is set to false, the specified Items will replace any existing ones instead. This operation can change access to shared content or notify the affected recipients.',
	},
	'users.createClient': {
		riskLevel: 'destructive',
		description: 'Creates a new Client User and associates it to an Account.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Removes an user in the connected ShareFile account.',
	},
	'users.getAllSharedFolders': {
		riskLevel: 'read',
		description:
			'Retrieve the list of shared folders the authenticated user has access to.',
	},
	'users.getAllSharedFoldersForUsers': {
		riskLevel: 'read',
		description:
			'Retrieve the list of shared folders the specified user has access to.',
	},
	'users.getBox': {
		riskLevel: 'read',
		description:
			"Get User's FileBox children in the connected ShareFile account.",
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Retrieve a single user, by ID or email, or the currently authenticated user. A user can retrieve another user when * (1) The current user has AdminManageEmployees role * OR * (2) The current user has CanManageUsers role and the other user is a client. Users without these permissions can retrieve minimal user info from the endpoint https://account.sf-api.com/sf/v3/Users.',
	},
	'users.getFileBox': {
		riskLevel: 'read',
		description:
			"Get User's FileBox folder in the connected ShareFile account.",
	},
	'users.getHomeFolder': {
		riskLevel: 'read',
		description: "Returns a user's home folder.",
	},
	'users.getInbox': {
		riskLevel: 'read',
		description: 'Retrieve all outstanding Shares in the inbox.',
	},
	'users.getInboxMetadata': {
		riskLevel: 'read',
		description: 'Returns metadata of the inbox.',
	},
	'users.getNetworkShareConnectors': {
		riskLevel: 'read',
		description:
			'Retrieve the connector folders that are associated with a network share service.',
	},
	'users.getPreferences': {
		riskLevel: 'read',
		description:
			'Retrieves the User preferences record - all user-selected prefernces, such as timezone, time format, sort preferences, etc.',
	},
	'users.getSentMessages': {
		riskLevel: 'read',
		description: 'Returns sent messages for the given user.',
	},
	'users.getSharepointConnectors': {
		riskLevel: 'read',
		description:
			'Retrieve the connector folders that are associated with a sharepoint service.',
	},
	'users.getTopFolders': {
		riskLevel: 'read',
		description: "Get User's top Folder in the connected ShareFile account.",
	},
	'users.getTopFoldersForUsers': {
		riskLevel: 'read',
		description:
			'Retrieve the top-level folders for this user. This method requires the account to be in the new UI model of "My Files", "Shared", "Connectors", "Favorites" tab - otherwise it will return an empty list (new UX model is the default since May 2013).',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'Get Current User Info in the connected ShareFile account.',
	},
	'users.resendWelcome': {
		riskLevel: 'destructive',
		description:
			'Resends the \'welcome\' email to the given user. This endpoint has been deprecated in favor of "Send Welcome Notification," but it will continue to be supported in the current version of the Api.',
	},
	'users.sendWelcome': {
		riskLevel: 'destructive',
		description:
			'Sends a Welcome email to the given User. An optional custom message can be added to the standard email.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Modifies an existing user object.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'The above example subscribes `https://webhook.com` endpoint to be called when a File Upload, Update, Download or Delete event happened for folder `fo123`. Note: Context Resource Id is required for all but the account context. The MasterAdmin role is required to create account context subscriptions.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a WebhookSubscription based on id in the connected ShareFile account.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Gets a WebhookSubscription based on id in the connected ShareFile account.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Gets all webhook subscriptions for the current user in the connected ShareFile account.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get a workflow by id in the connected ShareFile account.',
	},
	'workflows.getInitiated': {
		riskLevel: 'read',
		description:
			"Restrictions: * Skip must be a multiple of 25. * Top must be 25. It's preferred to not supply this. * Sort is only supported for LastUpdatedDate and Due.",
	},
	'workflows.getLink': {
		riskLevel: 'read',
		description: 'Only the latest version of each major browser is supported.',
	},
	'workflows.getShared': {
		riskLevel: 'read',
		description:
			"Restrictions: * Skip must be a multiple of 25. * Top must be 25. It's preferred to not supply this. * Sort is only supported for LastUpdatedDate and Due.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sharefileEndpointsNested
>;
