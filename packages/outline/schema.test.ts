import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './endpoints/types';

const inputExamples = {
	accessRequestsCreate: { documentId: '00000000-0000-4000-8000-000000000001' },
	accessRequestsInfo: {},
	accessRequestsApprove: { id: '00000000-0000-4000-8000-000000000001' },
	accessRequestsDismiss: { id: '00000000-0000-4000-8000-000000000001' },
	apiKeysCreate: { name: 'example' },
	apiKeysList: {},
	apiKeysDelete: { id: '00000000-0000-4000-8000-000000000001' },
	attachmentsCreate: { name: 'example', contentType: 'example', size: 0 },
	attachmentsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	attachmentsList: {},
	attachmentsCreateFromUrl: { url: 'https://example.com/resource' },
	authInfo: {},
	authConfig: {},
	authDelete: {},
	collectionsInfo: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsDocuments: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsList: {},
	collectionsCreate: { name: 'example' },
	collectionsDuplicate: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsUpdate: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsAddUser: {
		id: '00000000-0000-4000-8000-000000000001',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	collectionsRemoveUser: {
		id: '00000000-0000-4000-8000-000000000001',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	collectionsMemberships: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsAddGroup: {
		id: '00000000-0000-4000-8000-000000000001',
		groupId: '00000000-0000-4000-8000-000000000001',
	},
	collectionsRemoveGroup: {
		id: '00000000-0000-4000-8000-000000000001',
		groupId: '00000000-0000-4000-8000-000000000001',
	},
	collectionsGroupMemberships: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsExport: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsExportAll: {},
	collectionsArchive: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsRestore: { id: '00000000-0000-4000-8000-000000000001' },
	collectionsMove: {
		id: '00000000-0000-4000-8000-000000000001',
		index: 'example',
	},
	collectionsImport: { attachmentId: '00000000-0000-4000-8000-000000000001' },
	commentsCreate: { documentId: '00000000-0000-4000-8000-000000000001' },
	commentsInfo: { id: '00000000-0000-4000-8000-000000000001' },
	commentsUpdate: { id: '00000000-0000-4000-8000-000000000001' },
	commentsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	commentsList: {},
	commentsResolve: { id: '00000000-0000-4000-8000-000000000001' },
	commentsUnresolve: { id: '00000000-0000-4000-8000-000000000001' },
	commentsAddReaction: {
		id: '00000000-0000-4000-8000-000000000001',
		emoji: 'example',
	},
	commentsRemoveReaction: {
		id: '00000000-0000-4000-8000-000000000001',
		emoji: 'example',
	},
	dataAttributesInfo: { id: '00000000-0000-4000-8000-000000000001' },
	dataAttributesList: {},
	dataAttributesCreate: { name: 'example', dataType: 'string' },
	dataAttributesUpdate: {
		id: '00000000-0000-4000-8000-000000000001',
		name: 'example',
	},
	dataAttributesDelete: { id: '00000000-0000-4000-8000-000000000001' },
	documentsInfo: {},
	documentsInsights: { id: '00000000-0000-4000-8000-000000000001' },
	documentsImport: {
		file: {
			base64: 'IyBFeGFtcGxl',
			filename: 'example.md',
			contentType: 'text/markdown',
		},
		collectionId: 'personal',
	},
	documentsExport: { id: 'example' },
	documentsList: {},
	documentsDocuments: { id: 'example' },
	documentsDrafts: {},
	documentsViewed: {},
	documentsAnswerQuestion: {},
	documentsSearchTitles: { query: 'example' },
	documentsSearch: {},
	documentsCreate: {},
	documentsUpdate: { id: 'example' },
	documentsTemplatize: {
		id: '00000000-0000-4000-8000-000000000001',
		publish: false,
	},
	documentsUnpublish: { id: 'example' },
	documentsMove: { id: 'example' },
	documentsArchive: { id: 'example' },
	documentsRestore: { id: 'example' },
	documentsDelete: { id: 'example' },
	documentsUsers: { id: 'example' },
	documentsMemberships: { id: 'example' },
	documentsAddUser: {
		id: 'example',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	documentsRemoveUser: {
		id: 'example',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	documentsArchived: {},
	documentsDeleted: {},
	documentsDuplicate: { id: 'example' },
	documentsAddGroup: {
		id: 'example',
		groupId: '00000000-0000-4000-8000-000000000001',
	},
	documentsRemoveGroup: {
		id: 'example',
		groupId: '00000000-0000-4000-8000-000000000001',
	},
	documentsGroupMemberships: { id: 'example' },
	documentsEmptyTrash: {},
	eventsList: {},
	fileOperationsInfo: { id: '00000000-0000-4000-8000-000000000001' },
	fileOperationsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	fileOperationsList: { type: 'export' },
	groupMembershipsList: {},
	groupsInfo: { id: '00000000-0000-4000-8000-000000000001' },
	groupsList: {},
	groupsCreate: { name: 'example' },
	groupsUpdate: { id: '00000000-0000-4000-8000-000000000001', name: 'example' },
	groupsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	groupsMemberships: { id: 'example' },
	groupsAddUser: {
		id: '00000000-0000-4000-8000-000000000001',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	groupsRemoveUser: {
		id: '00000000-0000-4000-8000-000000000001',
		userId: '00000000-0000-4000-8000-000000000001',
	},
	groupsUpdateUser: {
		id: '00000000-0000-4000-8000-000000000001',
		userId: '00000000-0000-4000-8000-000000000001',
		permission: 'member',
	},
	notificationsList: {},
	notificationsUpdate: { id: '00000000-0000-4000-8000-000000000001' },
	notificationsUpdateAll: {},
	oauthAuthenticationsList: {},
	oauthAuthenticationsDelete: {
		oauthClientId: '00000000-0000-4000-8000-000000000001',
	},
	oauthClientsInfo: {},
	oauthClientsList: {},
	oauthClientsCreate: { name: 'example', redirectUris: ['example'] },
	oauthClientsUpdate: { id: '00000000-0000-4000-8000-000000000001' },
	oauthClientsRotateSecret: { id: '00000000-0000-4000-8000-000000000001' },
	oauthClientsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	pinsCreate: { documentId: 'example' },
	pinsInfo: { documentId: '00000000-0000-4000-8000-000000000001' },
	pinsList: {},
	pinsUpdate: { id: '00000000-0000-4000-8000-000000000001', index: 'example' },
	pinsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	reactionsList: { commentId: '00000000-0000-4000-8000-000000000001' },
	revisionsInfo: { id: '00000000-0000-4000-8000-000000000001' },
	revisionsList: {},
	revisionsUpdate: {
		id: '00000000-0000-4000-8000-000000000001',
		name: 'example',
	},
	revisionsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	revisionsExport: { id: '00000000-0000-4000-8000-000000000001' },
	sharesInfo: { id: '00000000-0000-4000-8000-000000000001' },
	sharesList: {},
	sharesCreate: { documentId: 'outline-api-example' },
	sharesUpdate: {
		id: '00000000-0000-4000-8000-000000000001',
		published: false,
	},
	sharesRevoke: { id: '00000000-0000-4000-8000-000000000001' },
	starsCreate: {},
	starsList: {},
	starsUpdate: { id: '00000000-0000-4000-8000-000000000001', index: 'example' },
	starsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	subscriptionsList: {
		event: 'documents',
		documentId: '00000000-0000-4000-8000-000000000001',
	},
	subscriptionsInfo: {
		event: 'documents',
		documentId: '00000000-0000-4000-8000-000000000001',
	},
	subscriptionsCreate: {
		event: 'documents',
		documentId: '00000000-0000-4000-8000-000000000001',
	},
	subscriptionsDelete: { id: '00000000-0000-4000-8000-000000000001' },
	templatesCreate: { title: 'example', data: {} },
	templatesList: {},
	templatesInfo: { id: 'example' },
	templatesUpdate: { id: 'example' },
	templatesDelete: { id: 'example' },
	templatesRestore: { id: 'example' },
	templatesDuplicate: { id: 'example' },
	userMembershipsList: {},
	userMembershipsUpdate: {
		id: '00000000-0000-4000-8000-000000000001',
		index: 'example',
	},
	usersInvite: { invites: [{}] },
	usersInfo: { id: '00000000-0000-4000-8000-000000000001' },
	usersList: {},
	usersUpdate: {},
	usersUpdateRole: {
		id: '00000000-0000-4000-8000-000000000001',
		role: 'admin',
	},
	usersSuspend: { id: '00000000-0000-4000-8000-000000000001' },
	usersActivate: { id: '00000000-0000-4000-8000-000000000001' },
	usersDelete: { id: '00000000-0000-4000-8000-000000000001' },
	usersResendInvite: { id: '00000000-0000-4000-8000-000000000001' },
	usersNotificationsSubscribe: {},
	usersNotificationsUnsubscribe: {},
	viewsList: { documentId: '00000000-0000-4000-8000-000000000001' },
	webhookSubscriptionsList: {},
	webhookSubscriptionsCreate: {
		name: 'example',
		url: 'https://example.com/resource',
		events: ['example'],
	},
	webhookSubscriptionsUpdate: {
		id: '00000000-0000-4000-8000-000000000001',
		name: 'example',
		url: 'https://example.com/resource',
		events: ['example'],
	},
	webhookSubscriptionsDelete: { id: '00000000-0000-4000-8000-000000000001' },
} as const;
const outputExamples = {
	accessRequestsCreate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	accessRequestsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	accessRequestsApprove: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	accessRequestsDismiss: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	apiKeysCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	apiKeysList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	apiKeysDelete: { success: false },
	attachmentsCreate: { data: { maxUploadSize: 1 } },
	attachmentsDelete: { success: false },
	attachmentsList: { data: [{ contentType: 'example' }] },
	attachmentsCreateFromUrl: { data: { contentType: 'example' } },
	authInfo: { data: { user: { id: '00000000-0000-4000-8000-000000000001' } } },
	authConfig: { data: { name: 'example' } },
	authDelete: { success: false },
	collectionsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	collectionsDocuments: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	collectionsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	collectionsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	collectionsDuplicate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	collectionsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	collectionsAddUser: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	collectionsRemoveUser: { success: false },
	collectionsMemberships: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	collectionsAddGroup: {
		data: { collectionGroupMemberships: [{ id: 'example' }] },
	},
	collectionsRemoveGroup: { success: false },
	collectionsGroupMemberships: {
		data: { groups: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	collectionsDelete: { success: false },
	collectionsExport: {
		data: { fileOperation: { id: '00000000-0000-4000-8000-000000000001' } },
	},
	collectionsExportAll: {
		data: { fileOperation: { id: '00000000-0000-4000-8000-000000000001' } },
	},
	collectionsArchive: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	collectionsRestore: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	collectionsMove: { success: false },
	collectionsImport: {
		data: { fileOperation: { id: '00000000-0000-4000-8000-000000000001' } },
	},
	commentsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	commentsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	commentsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	commentsDelete: { success: false },
	commentsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	commentsResolve: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	commentsUnresolve: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	commentsAddReaction: { success: false },
	commentsRemoveReaction: { success: false },
	dataAttributesInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	dataAttributesList: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	dataAttributesCreate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	dataAttributesUpdate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	dataAttributesDelete: { success: false },
	documentsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsInsights: { data: [{ date: '2026-01-02' }] },
	documentsImport: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsExport: { data: 'example' },
	documentsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsDocuments: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsDrafts: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsViewed: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsAnswerQuestion: {
		documents: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	documentsSearchTitles: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	documentsSearch: { data: [{ context: 'example' }] },
	documentsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsTemplatize: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsUnpublish: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsMove: {
		data: { documents: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	documentsArchive: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsRestore: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	documentsDelete: { success: false },
	documentsUsers: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsMemberships: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	documentsAddUser: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	documentsRemoveUser: { success: false },
	documentsArchived: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsDeleted: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	documentsDuplicate: {
		data: { documents: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	documentsAddGroup: { data: { groupMemberships: [{ id: 'example' }] } },
	documentsRemoveGroup: { success: false },
	documentsGroupMemberships: {
		data: { groups: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	documentsEmptyTrash: { success: false },
	eventsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	fileOperationsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	fileOperationsDelete: { success: false },
	fileOperationsList: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	groupMembershipsList: { data: { groupMemberships: [{ id: 'example' }] } },
	groupsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	groupsList: {
		data: { groups: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	groupsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	groupsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	groupsDelete: { success: false },
	groupsMemberships: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	groupsAddUser: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	groupsRemoveUser: {
		data: { groups: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	groupsUpdateUser: {
		data: { users: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	notificationsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	notificationsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	notificationsUpdateAll: { success: false },
	oauthAuthenticationsList: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	oauthAuthenticationsDelete: { success: false },
	oauthClientsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	oauthClientsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	oauthClientsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	oauthClientsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	oauthClientsRotateSecret: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	oauthClientsDelete: { success: false },
	pinsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	pinsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	pinsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	pinsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	pinsDelete: { success: false },
	reactionsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	revisionsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	revisionsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	revisionsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	revisionsDelete: { success: false },
	revisionsExport: {
		data: { fileOperation: { id: '00000000-0000-4000-8000-000000000001' } },
	},
	sharesInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	sharesList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	sharesCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	sharesUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	sharesRevoke: { success: false },
	starsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	starsList: {
		data: { stars: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	},
	starsUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	starsDelete: { success: false },
	subscriptionsList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	subscriptionsInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	subscriptionsCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	subscriptionsDelete: { success: false },
	templatesCreate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	templatesList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	templatesInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	templatesUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	templatesDelete: { success: false },
	templatesRestore: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	templatesDuplicate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	userMembershipsList: { data: { memberships: [{ id: 'example' }] } },
	userMembershipsUpdate: { data: { id: 'example' } },
	usersInvite: { data: { sent: [{ name: 'example' }] } },
	usersInfo: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	usersList: { data: [{ id: '00000000-0000-4000-8000-000000000001' }] },
	usersUpdate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	usersUpdateRole: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	usersSuspend: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	usersActivate: { data: { id: '00000000-0000-4000-8000-000000000001' } },
	usersDelete: { success: false },
	usersResendInvite: { success: false },
	usersNotificationsSubscribe: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	usersNotificationsUnsubscribe: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	viewsList: { data: [{ id: 'example' }] },
	webhookSubscriptionsList: {
		data: [{ id: '00000000-0000-4000-8000-000000000001' }],
	},
	webhookSubscriptionsCreate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	webhookSubscriptionsUpdate: {
		data: { id: '00000000-0000-4000-8000-000000000001' },
	},
	webhookSubscriptionsDelete: { success: false },
} as const;
const invalidOutputExamples = {
	accessRequestsCreate: { data: { id: 17 } },
	accessRequestsInfo: { data: { id: 17 } },
	accessRequestsApprove: { data: { id: 17 } },
	accessRequestsDismiss: { data: { id: 17 } },
	apiKeysCreate: { data: { id: 17 } },
	apiKeysList: { data: [{ id: 17 }] },
	apiKeysDelete: { success: 'not-a-boolean' },
	attachmentsCreate: { data: { maxUploadSize: 'not-a-number' } },
	attachmentsDelete: { success: 'not-a-boolean' },
	attachmentsList: { data: [{ contentType: 17 }] },
	attachmentsCreateFromUrl: { data: { contentType: 17 } },
	authInfo: { data: { user: { id: 17 } } },
	authConfig: { data: { name: 17 } },
	authDelete: { success: 'not-a-boolean' },
	collectionsInfo: { data: { id: 17 } },
	collectionsDocuments: { data: [{ id: 17 }] },
	collectionsList: { data: [{ id: 17 }] },
	collectionsCreate: { data: { id: 17 } },
	collectionsDuplicate: { data: { id: 17 } },
	collectionsUpdate: { data: { id: 17 } },
	collectionsAddUser: { data: { users: [{ id: 17 }] } },
	collectionsRemoveUser: { success: 'not-a-boolean' },
	collectionsMemberships: { data: { users: [{ id: 17 }] } },
	collectionsAddGroup: { data: { collectionGroupMemberships: [{ id: 17 }] } },
	collectionsRemoveGroup: { success: 'not-a-boolean' },
	collectionsGroupMemberships: { data: { groups: [{ id: 17 }] } },
	collectionsDelete: { success: 'not-a-boolean' },
	collectionsExport: { data: { fileOperation: { id: 17 } } },
	collectionsExportAll: { data: { fileOperation: { id: 17 } } },
	collectionsArchive: { data: { id: 17 } },
	collectionsRestore: { data: { id: 17 } },
	collectionsMove: { success: 'not-a-boolean' },
	collectionsImport: { data: { fileOperation: { id: 17 } } },
	commentsCreate: { data: { id: 17 } },
	commentsInfo: { data: { id: 17 } },
	commentsUpdate: { data: { id: 17 } },
	commentsDelete: { success: 'not-a-boolean' },
	commentsList: { data: [{ id: 17 }] },
	commentsResolve: { data: { id: 17 } },
	commentsUnresolve: { data: { id: 17 } },
	commentsAddReaction: { success: 'not-a-boolean' },
	commentsRemoveReaction: { success: 'not-a-boolean' },
	dataAttributesInfo: { data: { id: 17 } },
	dataAttributesList: { data: [{ id: 17 }] },
	dataAttributesCreate: { data: { id: 17 } },
	dataAttributesUpdate: { data: { id: 17 } },
	dataAttributesDelete: { success: 'not-a-boolean' },
	documentsInfo: { data: { id: 17 } },
	documentsInsights: { data: [{ date: 17 }] },
	documentsImport: { data: { id: 17 } },
	documentsExport: { data: 17 },
	documentsList: { data: [{ id: 17 }] },
	documentsDocuments: { data: { id: 17 } },
	documentsDrafts: { data: [{ id: 17 }] },
	documentsViewed: { data: [{ id: 17 }] },
	documentsAnswerQuestion: { documents: [{ id: 17 }] },
	documentsSearchTitles: { data: [{ id: 17 }] },
	documentsSearch: { data: [{ context: 17 }] },
	documentsCreate: { data: { id: 17 } },
	documentsUpdate: { data: { id: 17 } },
	documentsTemplatize: { data: { id: 17 } },
	documentsUnpublish: { data: { id: 17 } },
	documentsMove: { data: { documents: [{ id: 17 }] } },
	documentsArchive: { data: { id: 17 } },
	documentsRestore: { data: { id: 17 } },
	documentsDelete: { success: 'not-a-boolean' },
	documentsUsers: { data: [{ id: 17 }] },
	documentsMemberships: { data: { users: [{ id: 17 }] } },
	documentsAddUser: { data: { users: [{ id: 17 }] } },
	documentsRemoveUser: { success: 'not-a-boolean' },
	documentsArchived: { data: [{ id: 17 }] },
	documentsDeleted: { data: [{ id: 17 }] },
	documentsDuplicate: { data: { documents: [{ id: 17 }] } },
	documentsAddGroup: { data: { groupMemberships: [{ id: 17 }] } },
	documentsRemoveGroup: { success: 'not-a-boolean' },
	documentsGroupMemberships: { data: { groups: [{ id: 17 }] } },
	documentsEmptyTrash: { success: 'not-a-boolean' },
	eventsList: { data: [{ id: 17 }] },
	fileOperationsInfo: { data: { id: 17 } },
	fileOperationsDelete: { success: 'not-a-boolean' },
	fileOperationsList: { data: [{ id: 17 }] },
	groupMembershipsList: { data: { groupMemberships: [{ id: 17 }] } },
	groupsInfo: { data: { id: 17 } },
	groupsList: { data: { groups: [{ id: 17 }] } },
	groupsCreate: { data: { id: 17 } },
	groupsUpdate: { data: { id: 17 } },
	groupsDelete: { success: 'not-a-boolean' },
	groupsMemberships: { data: { users: [{ id: 17 }] } },
	groupsAddUser: { data: { users: [{ id: 17 }] } },
	groupsRemoveUser: { data: { groups: [{ id: 17 }] } },
	groupsUpdateUser: { data: { users: [{ id: 17 }] } },
	notificationsList: { data: [{ id: 17 }] },
	notificationsUpdate: { data: { id: 17 } },
	notificationsUpdateAll: { success: 'not-a-boolean' },
	oauthAuthenticationsList: { data: [{ id: 17 }] },
	oauthAuthenticationsDelete: { success: 'not-a-boolean' },
	oauthClientsInfo: { data: { id: 17 } },
	oauthClientsList: { data: [{ id: 17 }] },
	oauthClientsCreate: { data: { id: 17 } },
	oauthClientsUpdate: { data: { id: 17 } },
	oauthClientsRotateSecret: { data: { id: 17 } },
	oauthClientsDelete: { success: 'not-a-boolean' },
	pinsCreate: { data: { id: 17 } },
	pinsInfo: { data: { id: 17 } },
	pinsList: { data: [{ id: 17 }] },
	pinsUpdate: { data: { id: 17 } },
	pinsDelete: { success: 'not-a-boolean' },
	reactionsList: { data: [{ id: 17 }] },
	revisionsInfo: { data: { id: 17 } },
	revisionsList: { data: [{ id: 17 }] },
	revisionsUpdate: { data: { id: 17 } },
	revisionsDelete: { success: 'not-a-boolean' },
	revisionsExport: { data: { fileOperation: { id: 17 } } },
	sharesInfo: { data: { id: 17 } },
	sharesList: { data: [{ id: 17 }] },
	sharesCreate: { data: { id: 17 } },
	sharesUpdate: { data: { id: 17 } },
	sharesRevoke: { success: 'not-a-boolean' },
	starsCreate: { data: { id: 17 } },
	starsList: { data: { stars: [{ id: 17 }] } },
	starsUpdate: { data: { id: 17 } },
	starsDelete: { success: 'not-a-boolean' },
	subscriptionsList: { data: [{ id: 17 }] },
	subscriptionsInfo: { data: { id: 17 } },
	subscriptionsCreate: { data: { id: 17 } },
	subscriptionsDelete: { success: 'not-a-boolean' },
	templatesCreate: { data: { id: 17 } },
	templatesList: { data: [{ id: 17 }] },
	templatesInfo: { data: { id: 17 } },
	templatesUpdate: { data: { id: 17 } },
	templatesDelete: { success: 'not-a-boolean' },
	templatesRestore: { data: { id: 17 } },
	templatesDuplicate: { data: { id: 17 } },
	userMembershipsList: { data: { memberships: [{ id: 17 }] } },
	userMembershipsUpdate: { data: { id: 17 } },
	usersInvite: { data: { sent: [{ name: 17 }] } },
	usersInfo: { data: { id: 17 } },
	usersList: { data: [{ id: 17 }] },
	usersUpdate: { data: { id: 17 } },
	usersUpdateRole: { data: { id: 17 } },
	usersSuspend: { data: { id: 17 } },
	usersActivate: { data: { id: 17 } },
	usersDelete: { success: 'not-a-boolean' },
	usersResendInvite: { success: 'not-a-boolean' },
	usersNotificationsSubscribe: { data: { id: 17 } },
	usersNotificationsUnsubscribe: { data: { id: 17 } },
	viewsList: { data: [{ id: 17 }] },
	webhookSubscriptionsList: { data: [{ id: 17 }] },
	webhookSubscriptionsCreate: { data: { id: 17 } },
	webhookSubscriptionsUpdate: { data: { id: 17 } },
	webhookSubscriptionsDelete: { success: 'not-a-boolean' },
} as const;

describe('Outline request and response schemas', () => {
	describe('accessRequests.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.accessRequestsCreate;
			expect(
				OutlineEndpointInputSchemas.accessRequestsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.accessRequestsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.accessRequestsCreate;
			expect(
				OutlineEndpointOutputSchemas.accessRequestsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.accessRequestsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.accessRequestsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('accessRequests.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.accessRequestsInfo;
			expect(
				OutlineEndpointInputSchemas.accessRequestsInfo.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.accessRequestsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.accessRequestsInfo;
			expect(
				OutlineEndpointOutputSchemas.accessRequestsInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.accessRequestsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.accessRequestsInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('accessRequests.approve', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.accessRequestsApprove;
			expect(
				OutlineEndpointInputSchemas.accessRequestsApprove.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.accessRequestsApprove.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.accessRequestsApprove;
			expect(
				OutlineEndpointOutputSchemas.accessRequestsApprove.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.accessRequestsApprove;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.accessRequestsApprove.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('accessRequests.dismiss', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.accessRequestsDismiss;
			expect(
				OutlineEndpointInputSchemas.accessRequestsDismiss.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.accessRequestsDismiss.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.accessRequestsDismiss;
			expect(
				OutlineEndpointOutputSchemas.accessRequestsDismiss.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.accessRequestsDismiss;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.accessRequestsDismiss.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('apiKeys.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.apiKeysCreate;
			expect(OutlineEndpointInputSchemas.apiKeysCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.apiKeysCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.apiKeysCreate;
			expect(OutlineEndpointOutputSchemas.apiKeysCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.apiKeysCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.apiKeysCreate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('apiKeys.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.apiKeysList;
			expect(OutlineEndpointInputSchemas.apiKeysList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.apiKeysList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.apiKeysList;
			expect(OutlineEndpointOutputSchemas.apiKeysList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.apiKeysList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.apiKeysList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('apiKeys.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.apiKeysDelete;
			expect(OutlineEndpointInputSchemas.apiKeysDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.apiKeysDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.apiKeysDelete;
			expect(OutlineEndpointOutputSchemas.apiKeysDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.apiKeysDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.apiKeysDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('attachments.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.attachmentsCreate;
			expect(
				OutlineEndpointInputSchemas.attachmentsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.attachmentsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.attachmentsCreate;
			expect(
				OutlineEndpointOutputSchemas.attachmentsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.attachmentsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.attachmentsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('attachments.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.attachmentsDelete;
			expect(
				OutlineEndpointInputSchemas.attachmentsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.attachmentsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.attachmentsDelete;
			expect(
				OutlineEndpointOutputSchemas.attachmentsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.attachmentsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.attachmentsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('attachments.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.attachmentsList;
			expect(OutlineEndpointInputSchemas.attachmentsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.attachmentsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.attachmentsList;
			expect(
				OutlineEndpointOutputSchemas.attachmentsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.attachmentsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.attachmentsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('attachments.createFromUrl', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.attachmentsCreateFromUrl;
			expect(
				OutlineEndpointInputSchemas.attachmentsCreateFromUrl.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.attachmentsCreateFromUrl.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.attachmentsCreateFromUrl;
			expect(
				OutlineEndpointOutputSchemas.attachmentsCreateFromUrl.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.attachmentsCreateFromUrl;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.attachmentsCreateFromUrl.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('auth.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.authInfo;
			expect(OutlineEndpointInputSchemas.authInfo.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.authInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.authInfo;
			expect(OutlineEndpointOutputSchemas.authInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.authInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.authInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('auth.config', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.authConfig;
			expect(OutlineEndpointInputSchemas.authConfig.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.authConfig.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.authConfig;
			expect(OutlineEndpointOutputSchemas.authConfig.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.authConfig;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.authConfig.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('auth.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.authDelete;
			expect(OutlineEndpointInputSchemas.authDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.authDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.authDelete;
			expect(OutlineEndpointOutputSchemas.authDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.authDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.authDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('collections.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsInfo;
			expect(OutlineEndpointInputSchemas.collectionsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.collectionsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsInfo;
			expect(
				OutlineEndpointOutputSchemas.collectionsInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.documents', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsDocuments;
			expect(
				OutlineEndpointInputSchemas.collectionsDocuments.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsDocuments.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsDocuments;
			expect(
				OutlineEndpointOutputSchemas.collectionsDocuments.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsDocuments;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsDocuments.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsList;
			expect(OutlineEndpointInputSchemas.collectionsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.collectionsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsList;
			expect(
				OutlineEndpointOutputSchemas.collectionsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsCreate;
			expect(
				OutlineEndpointInputSchemas.collectionsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsCreate;
			expect(
				OutlineEndpointOutputSchemas.collectionsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.duplicate', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsDuplicate;
			expect(
				OutlineEndpointInputSchemas.collectionsDuplicate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsDuplicate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsDuplicate;
			expect(
				OutlineEndpointOutputSchemas.collectionsDuplicate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsDuplicate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsDuplicate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsUpdate;
			expect(
				OutlineEndpointInputSchemas.collectionsUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsUpdate;
			expect(
				OutlineEndpointOutputSchemas.collectionsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.add_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsAddUser;
			expect(
				OutlineEndpointInputSchemas.collectionsAddUser.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsAddUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsAddUser;
			expect(
				OutlineEndpointOutputSchemas.collectionsAddUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsAddUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsAddUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.remove_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsRemoveUser;
			expect(
				OutlineEndpointInputSchemas.collectionsRemoveUser.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsRemoveUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsRemoveUser;
			expect(
				OutlineEndpointOutputSchemas.collectionsRemoveUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsRemoveUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsRemoveUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.memberships', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsMemberships;
			expect(
				OutlineEndpointInputSchemas.collectionsMemberships.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsMemberships.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsMemberships;
			expect(
				OutlineEndpointOutputSchemas.collectionsMemberships.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsMemberships;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsMemberships.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.add_group', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsAddGroup;
			expect(
				OutlineEndpointInputSchemas.collectionsAddGroup.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsAddGroup.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsAddGroup;
			expect(
				OutlineEndpointOutputSchemas.collectionsAddGroup.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsAddGroup;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsAddGroup.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.remove_group', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsRemoveGroup;
			expect(
				OutlineEndpointInputSchemas.collectionsRemoveGroup.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsRemoveGroup.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsRemoveGroup;
			expect(
				OutlineEndpointOutputSchemas.collectionsRemoveGroup.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsRemoveGroup;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsRemoveGroup.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.group_memberships', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsGroupMemberships;
			expect(
				OutlineEndpointInputSchemas.collectionsGroupMemberships.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsGroupMemberships.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsGroupMemberships;
			expect(
				OutlineEndpointOutputSchemas.collectionsGroupMemberships.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsGroupMemberships;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsGroupMemberships.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('collections.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsDelete;
			expect(
				OutlineEndpointInputSchemas.collectionsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsDelete;
			expect(
				OutlineEndpointOutputSchemas.collectionsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.export', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsExport;
			expect(
				OutlineEndpointInputSchemas.collectionsExport.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsExport.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsExport;
			expect(
				OutlineEndpointOutputSchemas.collectionsExport.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsExport;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsExport.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.export_all', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsExportAll;
			expect(
				OutlineEndpointInputSchemas.collectionsExportAll.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsExportAll.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsExportAll;
			expect(
				OutlineEndpointOutputSchemas.collectionsExportAll.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsExportAll;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsExportAll.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.archive', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsArchive;
			expect(
				OutlineEndpointInputSchemas.collectionsArchive.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsArchive.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsArchive;
			expect(
				OutlineEndpointOutputSchemas.collectionsArchive.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsArchive;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsArchive.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.restore', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsRestore;
			expect(
				OutlineEndpointInputSchemas.collectionsRestore.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsRestore.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsRestore;
			expect(
				OutlineEndpointOutputSchemas.collectionsRestore.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsRestore;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsRestore.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.move', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsMove;
			expect(OutlineEndpointInputSchemas.collectionsMove.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.collectionsMove.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsMove;
			expect(
				OutlineEndpointOutputSchemas.collectionsMove.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsMove;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsMove.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('collections.import', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.collectionsImport;
			expect(
				OutlineEndpointInputSchemas.collectionsImport.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.collectionsImport.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.collectionsImport;
			expect(
				OutlineEndpointOutputSchemas.collectionsImport.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.collectionsImport;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.collectionsImport.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsCreate;
			expect(OutlineEndpointInputSchemas.commentsCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsCreate;
			expect(OutlineEndpointOutputSchemas.commentsCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.commentsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsInfo;
			expect(OutlineEndpointInputSchemas.commentsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsInfo;
			expect(OutlineEndpointOutputSchemas.commentsInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.commentsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('comments.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsUpdate;
			expect(OutlineEndpointInputSchemas.commentsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsUpdate;
			expect(OutlineEndpointOutputSchemas.commentsUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.commentsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsDelete;
			expect(OutlineEndpointInputSchemas.commentsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsDelete;
			expect(OutlineEndpointOutputSchemas.commentsDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.commentsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsList;
			expect(OutlineEndpointInputSchemas.commentsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsList;
			expect(OutlineEndpointOutputSchemas.commentsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.commentsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('comments.resolve', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsResolve;
			expect(OutlineEndpointInputSchemas.commentsResolve.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.commentsResolve.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsResolve;
			expect(
				OutlineEndpointOutputSchemas.commentsResolve.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.commentsResolve;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsResolve.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.unresolve', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsUnresolve;
			expect(
				OutlineEndpointInputSchemas.commentsUnresolve.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.commentsUnresolve.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsUnresolve;
			expect(
				OutlineEndpointOutputSchemas.commentsUnresolve.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.commentsUnresolve;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsUnresolve.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.add_reaction', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsAddReaction;
			expect(
				OutlineEndpointInputSchemas.commentsAddReaction.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.commentsAddReaction.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsAddReaction;
			expect(
				OutlineEndpointOutputSchemas.commentsAddReaction.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.commentsAddReaction;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsAddReaction.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('comments.remove_reaction', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.commentsRemoveReaction;
			expect(
				OutlineEndpointInputSchemas.commentsRemoveReaction.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.commentsRemoveReaction.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.commentsRemoveReaction;
			expect(
				OutlineEndpointOutputSchemas.commentsRemoveReaction.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.commentsRemoveReaction;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.commentsRemoveReaction.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('dataAttributes.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.dataAttributesInfo;
			expect(
				OutlineEndpointInputSchemas.dataAttributesInfo.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.dataAttributesInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.dataAttributesInfo;
			expect(
				OutlineEndpointOutputSchemas.dataAttributesInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.dataAttributesInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.dataAttributesInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('dataAttributes.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.dataAttributesList;
			expect(
				OutlineEndpointInputSchemas.dataAttributesList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.dataAttributesList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.dataAttributesList;
			expect(
				OutlineEndpointOutputSchemas.dataAttributesList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.dataAttributesList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.dataAttributesList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('dataAttributes.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.dataAttributesCreate;
			expect(
				OutlineEndpointInputSchemas.dataAttributesCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.dataAttributesCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.dataAttributesCreate;
			expect(
				OutlineEndpointOutputSchemas.dataAttributesCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.dataAttributesCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.dataAttributesCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('dataAttributes.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.dataAttributesUpdate;
			expect(
				OutlineEndpointInputSchemas.dataAttributesUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.dataAttributesUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.dataAttributesUpdate;
			expect(
				OutlineEndpointOutputSchemas.dataAttributesUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.dataAttributesUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.dataAttributesUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('dataAttributes.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.dataAttributesDelete;
			expect(
				OutlineEndpointInputSchemas.dataAttributesDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.dataAttributesDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.dataAttributesDelete;
			expect(
				OutlineEndpointOutputSchemas.dataAttributesDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.dataAttributesDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.dataAttributesDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsInfo;
			expect(OutlineEndpointInputSchemas.documentsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsInfo;
			expect(OutlineEndpointOutputSchemas.documentsInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.documentsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('documents.insights', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsInsights;
			expect(
				OutlineEndpointInputSchemas.documentsInsights.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsInsights.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsInsights;
			expect(
				OutlineEndpointOutputSchemas.documentsInsights.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsInsights;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsInsights.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.import', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsImport;
			expect(OutlineEndpointInputSchemas.documentsImport.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsImport.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsImport;
			expect(
				OutlineEndpointOutputSchemas.documentsImport.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsImport;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsImport.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.export', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsExport;
			expect(OutlineEndpointInputSchemas.documentsExport.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsExport.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsExport;
			expect(
				OutlineEndpointOutputSchemas.documentsExport.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsExport;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsExport.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsList;
			expect(OutlineEndpointInputSchemas.documentsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsList;
			expect(OutlineEndpointOutputSchemas.documentsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.documentsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('documents.documents', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsDocuments;
			expect(
				OutlineEndpointInputSchemas.documentsDocuments.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsDocuments.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsDocuments;
			expect(
				OutlineEndpointOutputSchemas.documentsDocuments.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsDocuments;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsDocuments.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.drafts', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsDrafts;
			expect(OutlineEndpointInputSchemas.documentsDrafts.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsDrafts.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsDrafts;
			expect(
				OutlineEndpointOutputSchemas.documentsDrafts.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsDrafts;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsDrafts.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.viewed', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsViewed;
			expect(OutlineEndpointInputSchemas.documentsViewed.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsViewed.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsViewed;
			expect(
				OutlineEndpointOutputSchemas.documentsViewed.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsViewed;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsViewed.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.answerQuestion', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsAnswerQuestion;
			expect(
				OutlineEndpointInputSchemas.documentsAnswerQuestion.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsAnswerQuestion.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsAnswerQuestion;
			expect(
				OutlineEndpointOutputSchemas.documentsAnswerQuestion.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsAnswerQuestion;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsAnswerQuestion.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('documents.search_titles', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsSearchTitles;
			expect(
				OutlineEndpointInputSchemas.documentsSearchTitles.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsSearchTitles.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsSearchTitles;
			expect(
				OutlineEndpointOutputSchemas.documentsSearchTitles.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsSearchTitles;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsSearchTitles.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.search', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsSearch;
			expect(OutlineEndpointInputSchemas.documentsSearch.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsSearch.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsSearch;
			expect(
				OutlineEndpointOutputSchemas.documentsSearch.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsSearch;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsSearch.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsCreate;
			expect(OutlineEndpointInputSchemas.documentsCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsCreate;
			expect(
				OutlineEndpointOutputSchemas.documentsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsUpdate;
			expect(OutlineEndpointInputSchemas.documentsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsUpdate;
			expect(
				OutlineEndpointOutputSchemas.documentsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.templatize', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsTemplatize;
			expect(
				OutlineEndpointInputSchemas.documentsTemplatize.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsTemplatize.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsTemplatize;
			expect(
				OutlineEndpointOutputSchemas.documentsTemplatize.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsTemplatize;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsTemplatize.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.unpublish', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsUnpublish;
			expect(
				OutlineEndpointInputSchemas.documentsUnpublish.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsUnpublish.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsUnpublish;
			expect(
				OutlineEndpointOutputSchemas.documentsUnpublish.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsUnpublish;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsUnpublish.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.move', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsMove;
			expect(OutlineEndpointInputSchemas.documentsMove.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsMove.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsMove;
			expect(OutlineEndpointOutputSchemas.documentsMove.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.documentsMove;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsMove.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('documents.archive', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsArchive;
			expect(OutlineEndpointInputSchemas.documentsArchive.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsArchive.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsArchive;
			expect(
				OutlineEndpointOutputSchemas.documentsArchive.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsArchive;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsArchive.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.restore', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsRestore;
			expect(OutlineEndpointInputSchemas.documentsRestore.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsRestore.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsRestore;
			expect(
				OutlineEndpointOutputSchemas.documentsRestore.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsRestore;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsRestore.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsDelete;
			expect(OutlineEndpointInputSchemas.documentsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsDelete;
			expect(
				OutlineEndpointOutputSchemas.documentsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.users', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsUsers;
			expect(OutlineEndpointInputSchemas.documentsUsers.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsUsers.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsUsers;
			expect(OutlineEndpointOutputSchemas.documentsUsers.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.documentsUsers;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsUsers.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.memberships', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsMemberships;
			expect(
				OutlineEndpointInputSchemas.documentsMemberships.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsMemberships.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsMemberships;
			expect(
				OutlineEndpointOutputSchemas.documentsMemberships.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsMemberships;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsMemberships.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.add_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsAddUser;
			expect(OutlineEndpointInputSchemas.documentsAddUser.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsAddUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsAddUser;
			expect(
				OutlineEndpointOutputSchemas.documentsAddUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsAddUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsAddUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.remove_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsRemoveUser;
			expect(
				OutlineEndpointInputSchemas.documentsRemoveUser.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsRemoveUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsRemoveUser;
			expect(
				OutlineEndpointOutputSchemas.documentsRemoveUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsRemoveUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsRemoveUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.archived', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsArchived;
			expect(
				OutlineEndpointInputSchemas.documentsArchived.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsArchived.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsArchived;
			expect(
				OutlineEndpointOutputSchemas.documentsArchived.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsArchived;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsArchived.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.deleted', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsDeleted;
			expect(OutlineEndpointInputSchemas.documentsDeleted.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.documentsDeleted.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsDeleted;
			expect(
				OutlineEndpointOutputSchemas.documentsDeleted.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsDeleted;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsDeleted.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.duplicate', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsDuplicate;
			expect(
				OutlineEndpointInputSchemas.documentsDuplicate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsDuplicate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsDuplicate;
			expect(
				OutlineEndpointOutputSchemas.documentsDuplicate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsDuplicate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsDuplicate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.add_group', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsAddGroup;
			expect(
				OutlineEndpointInputSchemas.documentsAddGroup.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsAddGroup.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsAddGroup;
			expect(
				OutlineEndpointOutputSchemas.documentsAddGroup.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsAddGroup;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsAddGroup.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.remove_group', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsRemoveGroup;
			expect(
				OutlineEndpointInputSchemas.documentsRemoveGroup.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsRemoveGroup.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsRemoveGroup;
			expect(
				OutlineEndpointOutputSchemas.documentsRemoveGroup.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsRemoveGroup;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsRemoveGroup.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('documents.group_memberships', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsGroupMemberships;
			expect(
				OutlineEndpointInputSchemas.documentsGroupMemberships.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsGroupMemberships.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsGroupMemberships;
			expect(
				OutlineEndpointOutputSchemas.documentsGroupMemberships.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsGroupMemberships;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsGroupMemberships.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('documents.empty_trash', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.documentsEmptyTrash;
			expect(
				OutlineEndpointInputSchemas.documentsEmptyTrash.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.documentsEmptyTrash.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.documentsEmptyTrash;
			expect(
				OutlineEndpointOutputSchemas.documentsEmptyTrash.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.documentsEmptyTrash;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.documentsEmptyTrash.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('events.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.eventsList;
			expect(OutlineEndpointInputSchemas.eventsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.eventsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.eventsList;
			expect(OutlineEndpointOutputSchemas.eventsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.eventsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.eventsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('fileOperations.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.fileOperationsInfo;
			expect(
				OutlineEndpointInputSchemas.fileOperationsInfo.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.fileOperationsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.fileOperationsInfo;
			expect(
				OutlineEndpointOutputSchemas.fileOperationsInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.fileOperationsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.fileOperationsInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('fileOperations.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.fileOperationsDelete;
			expect(
				OutlineEndpointInputSchemas.fileOperationsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.fileOperationsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.fileOperationsDelete;
			expect(
				OutlineEndpointOutputSchemas.fileOperationsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.fileOperationsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.fileOperationsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('fileOperations.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.fileOperationsList;
			expect(
				OutlineEndpointInputSchemas.fileOperationsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.fileOperationsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.fileOperationsList;
			expect(
				OutlineEndpointOutputSchemas.fileOperationsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.fileOperationsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.fileOperationsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('groupMemberships.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupMembershipsList;
			expect(
				OutlineEndpointInputSchemas.groupMembershipsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.groupMembershipsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupMembershipsList;
			expect(
				OutlineEndpointOutputSchemas.groupMembershipsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.groupMembershipsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupMembershipsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('groups.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsInfo;
			expect(OutlineEndpointInputSchemas.groupsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsInfo;
			expect(OutlineEndpointOutputSchemas.groupsInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsList;
			expect(OutlineEndpointInputSchemas.groupsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsList;
			expect(OutlineEndpointOutputSchemas.groupsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsCreate;
			expect(OutlineEndpointInputSchemas.groupsCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsCreate;
			expect(OutlineEndpointOutputSchemas.groupsCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsCreate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsUpdate;
			expect(OutlineEndpointInputSchemas.groupsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsUpdate;
			expect(OutlineEndpointOutputSchemas.groupsUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsUpdate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsDelete;
			expect(OutlineEndpointInputSchemas.groupsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsDelete;
			expect(OutlineEndpointOutputSchemas.groupsDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.memberships', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsMemberships;
			expect(
				OutlineEndpointInputSchemas.groupsMemberships.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.groupsMemberships.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsMemberships;
			expect(
				OutlineEndpointOutputSchemas.groupsMemberships.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.groupsMemberships;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsMemberships.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('groups.add_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsAddUser;
			expect(OutlineEndpointInputSchemas.groupsAddUser.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsAddUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsAddUser;
			expect(OutlineEndpointOutputSchemas.groupsAddUser.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.groupsAddUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsAddUser.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('groups.remove_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsRemoveUser;
			expect(OutlineEndpointInputSchemas.groupsRemoveUser.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsRemoveUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsRemoveUser;
			expect(
				OutlineEndpointOutputSchemas.groupsRemoveUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.groupsRemoveUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsRemoveUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('groups.update_user', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.groupsUpdateUser;
			expect(OutlineEndpointInputSchemas.groupsUpdateUser.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.groupsUpdateUser.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.groupsUpdateUser;
			expect(
				OutlineEndpointOutputSchemas.groupsUpdateUser.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.groupsUpdateUser;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.groupsUpdateUser.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('notifications.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.notificationsList;
			expect(
				OutlineEndpointInputSchemas.notificationsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.notificationsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.notificationsList;
			expect(
				OutlineEndpointOutputSchemas.notificationsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.notificationsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.notificationsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('notifications.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.notificationsUpdate;
			expect(
				OutlineEndpointInputSchemas.notificationsUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.notificationsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.notificationsUpdate;
			expect(
				OutlineEndpointOutputSchemas.notificationsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.notificationsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.notificationsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('notifications.update_all', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.notificationsUpdateAll;
			expect(
				OutlineEndpointInputSchemas.notificationsUpdateAll.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.notificationsUpdateAll.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.notificationsUpdateAll;
			expect(
				OutlineEndpointOutputSchemas.notificationsUpdateAll.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.notificationsUpdateAll;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.notificationsUpdateAll.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('oauthAuthentications.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthAuthenticationsList;
			expect(
				OutlineEndpointInputSchemas.oauthAuthenticationsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthAuthenticationsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthAuthenticationsList;
			expect(
				OutlineEndpointOutputSchemas.oauthAuthenticationsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthAuthenticationsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthAuthenticationsList.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('oauthAuthentications.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthAuthenticationsDelete;
			expect(
				OutlineEndpointInputSchemas.oauthAuthenticationsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthAuthenticationsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthAuthenticationsDelete;
			expect(
				OutlineEndpointOutputSchemas.oauthAuthenticationsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthAuthenticationsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthAuthenticationsDelete.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('oauthClients.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsInfo;
			expect(OutlineEndpointInputSchemas.oauthClientsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.oauthClientsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsInfo;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('oauthClients.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsList;
			expect(OutlineEndpointInputSchemas.oauthClientsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.oauthClientsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsList;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('oauthClients.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsCreate;
			expect(
				OutlineEndpointInputSchemas.oauthClientsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthClientsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsCreate;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('oauthClients.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsUpdate;
			expect(
				OutlineEndpointInputSchemas.oauthClientsUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthClientsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsUpdate;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('oauthClients.rotate_secret', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsRotateSecret;
			expect(
				OutlineEndpointInputSchemas.oauthClientsRotateSecret.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthClientsRotateSecret.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsRotateSecret;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsRotateSecret.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsRotateSecret;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsRotateSecret.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('oauthClients.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.oauthClientsDelete;
			expect(
				OutlineEndpointInputSchemas.oauthClientsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.oauthClientsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.oauthClientsDelete;
			expect(
				OutlineEndpointOutputSchemas.oauthClientsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.oauthClientsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.oauthClientsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('pins.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.pinsCreate;
			expect(OutlineEndpointInputSchemas.pinsCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.pinsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.pinsCreate;
			expect(OutlineEndpointOutputSchemas.pinsCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.pinsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.pinsCreate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('pins.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.pinsInfo;
			expect(OutlineEndpointInputSchemas.pinsInfo.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.pinsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.pinsInfo;
			expect(OutlineEndpointOutputSchemas.pinsInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.pinsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.pinsInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('pins.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.pinsList;
			expect(OutlineEndpointInputSchemas.pinsList.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.pinsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.pinsList;
			expect(OutlineEndpointOutputSchemas.pinsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.pinsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.pinsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('pins.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.pinsUpdate;
			expect(OutlineEndpointInputSchemas.pinsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.pinsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.pinsUpdate;
			expect(OutlineEndpointOutputSchemas.pinsUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.pinsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.pinsUpdate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('pins.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.pinsDelete;
			expect(OutlineEndpointInputSchemas.pinsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.pinsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.pinsDelete;
			expect(OutlineEndpointOutputSchemas.pinsDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.pinsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.pinsDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('reactions.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.reactionsList;
			expect(OutlineEndpointInputSchemas.reactionsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.reactionsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.reactionsList;
			expect(OutlineEndpointOutputSchemas.reactionsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.reactionsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.reactionsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('revisions.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.revisionsInfo;
			expect(OutlineEndpointInputSchemas.revisionsInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.revisionsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.revisionsInfo;
			expect(OutlineEndpointOutputSchemas.revisionsInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.revisionsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.revisionsInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('revisions.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.revisionsList;
			expect(OutlineEndpointInputSchemas.revisionsList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.revisionsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.revisionsList;
			expect(OutlineEndpointOutputSchemas.revisionsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.revisionsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.revisionsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('revisions.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.revisionsUpdate;
			expect(OutlineEndpointInputSchemas.revisionsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.revisionsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.revisionsUpdate;
			expect(
				OutlineEndpointOutputSchemas.revisionsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.revisionsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.revisionsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('revisions.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.revisionsDelete;
			expect(OutlineEndpointInputSchemas.revisionsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.revisionsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.revisionsDelete;
			expect(
				OutlineEndpointOutputSchemas.revisionsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.revisionsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.revisionsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('revisions.export', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.revisionsExport;
			expect(OutlineEndpointInputSchemas.revisionsExport.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.revisionsExport.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.revisionsExport;
			expect(
				OutlineEndpointOutputSchemas.revisionsExport.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.revisionsExport;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.revisionsExport.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('shares.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.sharesInfo;
			expect(OutlineEndpointInputSchemas.sharesInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.sharesInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.sharesInfo;
			expect(OutlineEndpointOutputSchemas.sharesInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.sharesInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.sharesInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('shares.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.sharesList;
			expect(OutlineEndpointInputSchemas.sharesList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.sharesList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.sharesList;
			expect(OutlineEndpointOutputSchemas.sharesList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.sharesList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.sharesList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('shares.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.sharesCreate;
			expect(OutlineEndpointInputSchemas.sharesCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.sharesCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.sharesCreate;
			expect(OutlineEndpointOutputSchemas.sharesCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.sharesCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.sharesCreate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('shares.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.sharesUpdate;
			expect(OutlineEndpointInputSchemas.sharesUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.sharesUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.sharesUpdate;
			expect(OutlineEndpointOutputSchemas.sharesUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.sharesUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.sharesUpdate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('shares.revoke', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.sharesRevoke;
			expect(OutlineEndpointInputSchemas.sharesRevoke.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.sharesRevoke.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.sharesRevoke;
			expect(OutlineEndpointOutputSchemas.sharesRevoke.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.sharesRevoke;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.sharesRevoke.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('stars.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.starsCreate;
			expect(OutlineEndpointInputSchemas.starsCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.starsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.starsCreate;
			expect(OutlineEndpointOutputSchemas.starsCreate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.starsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.starsCreate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('stars.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.starsList;
			expect(OutlineEndpointInputSchemas.starsList.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.starsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.starsList;
			expect(OutlineEndpointOutputSchemas.starsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.starsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.starsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('stars.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.starsUpdate;
			expect(OutlineEndpointInputSchemas.starsUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.starsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.starsUpdate;
			expect(OutlineEndpointOutputSchemas.starsUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.starsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.starsUpdate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('stars.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.starsDelete;
			expect(OutlineEndpointInputSchemas.starsDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.starsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.starsDelete;
			expect(OutlineEndpointOutputSchemas.starsDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.starsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.starsDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('subscriptions.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.subscriptionsList;
			expect(
				OutlineEndpointInputSchemas.subscriptionsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.subscriptionsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.subscriptionsList;
			expect(
				OutlineEndpointOutputSchemas.subscriptionsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.subscriptionsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.subscriptionsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('subscriptions.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.subscriptionsInfo;
			expect(
				OutlineEndpointInputSchemas.subscriptionsInfo.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.subscriptionsInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.subscriptionsInfo;
			expect(
				OutlineEndpointOutputSchemas.subscriptionsInfo.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.subscriptionsInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.subscriptionsInfo.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('subscriptions.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.subscriptionsCreate;
			expect(
				OutlineEndpointInputSchemas.subscriptionsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.subscriptionsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.subscriptionsCreate;
			expect(
				OutlineEndpointOutputSchemas.subscriptionsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.subscriptionsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.subscriptionsCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('subscriptions.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.subscriptionsDelete;
			expect(
				OutlineEndpointInputSchemas.subscriptionsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.subscriptionsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.subscriptionsDelete;
			expect(
				OutlineEndpointOutputSchemas.subscriptionsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.subscriptionsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.subscriptionsDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('templates.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesCreate;
			expect(OutlineEndpointInputSchemas.templatesCreate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesCreate;
			expect(
				OutlineEndpointOutputSchemas.templatesCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.templatesCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesCreate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('templates.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesList;
			expect(OutlineEndpointInputSchemas.templatesList.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesList;
			expect(OutlineEndpointOutputSchemas.templatesList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.templatesList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('templates.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesInfo;
			expect(OutlineEndpointInputSchemas.templatesInfo.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesInfo;
			expect(OutlineEndpointOutputSchemas.templatesInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.templatesInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('templates.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesUpdate;
			expect(OutlineEndpointInputSchemas.templatesUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesUpdate;
			expect(
				OutlineEndpointOutputSchemas.templatesUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.templatesUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('templates.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesDelete;
			expect(OutlineEndpointInputSchemas.templatesDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesDelete;
			expect(
				OutlineEndpointOutputSchemas.templatesDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.templatesDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesDelete.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('templates.restore', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesRestore;
			expect(OutlineEndpointInputSchemas.templatesRestore.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.templatesRestore.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesRestore;
			expect(
				OutlineEndpointOutputSchemas.templatesRestore.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.templatesRestore;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesRestore.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('templates.duplicate', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.templatesDuplicate;
			expect(
				OutlineEndpointInputSchemas.templatesDuplicate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.templatesDuplicate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.templatesDuplicate;
			expect(
				OutlineEndpointOutputSchemas.templatesDuplicate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.templatesDuplicate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.templatesDuplicate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('userMemberships.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.userMembershipsList;
			expect(
				OutlineEndpointInputSchemas.userMembershipsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.userMembershipsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.userMembershipsList;
			expect(
				OutlineEndpointOutputSchemas.userMembershipsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.userMembershipsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.userMembershipsList.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('userMemberships.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.userMembershipsUpdate;
			expect(
				OutlineEndpointInputSchemas.userMembershipsUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.userMembershipsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.userMembershipsUpdate;
			expect(
				OutlineEndpointOutputSchemas.userMembershipsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.userMembershipsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.userMembershipsUpdate.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('users.invite', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersInvite;
			expect(OutlineEndpointInputSchemas.usersInvite.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersInvite.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersInvite;
			expect(OutlineEndpointOutputSchemas.usersInvite.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersInvite;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersInvite.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.info', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersInfo;
			expect(OutlineEndpointInputSchemas.usersInfo.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.usersInfo.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersInfo;
			expect(OutlineEndpointOutputSchemas.usersInfo.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersInfo;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersInfo.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersList;
			expect(OutlineEndpointInputSchemas.usersList.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.usersList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersList;
			expect(OutlineEndpointOutputSchemas.usersList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersUpdate;
			expect(OutlineEndpointInputSchemas.usersUpdate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersUpdate;
			expect(OutlineEndpointOutputSchemas.usersUpdate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersUpdate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.update_role', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersUpdateRole;
			expect(OutlineEndpointInputSchemas.usersUpdateRole.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersUpdateRole.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersUpdateRole;
			expect(
				OutlineEndpointOutputSchemas.usersUpdateRole.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.usersUpdateRole;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersUpdateRole.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('users.suspend', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersSuspend;
			expect(OutlineEndpointInputSchemas.usersSuspend.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersSuspend.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersSuspend;
			expect(OutlineEndpointOutputSchemas.usersSuspend.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersSuspend;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersSuspend.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.activate', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersActivate;
			expect(OutlineEndpointInputSchemas.usersActivate.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersActivate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersActivate;
			expect(OutlineEndpointOutputSchemas.usersActivate.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersActivate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersActivate.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersDelete;
			expect(OutlineEndpointInputSchemas.usersDelete.parse(input)).toEqual(
				input,
			);
			expect(
				OutlineEndpointInputSchemas.usersDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersDelete;
			expect(OutlineEndpointOutputSchemas.usersDelete.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.usersDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersDelete.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('users.resendInvite', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersResendInvite;
			expect(
				OutlineEndpointInputSchemas.usersResendInvite.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.usersResendInvite.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersResendInvite;
			expect(
				OutlineEndpointOutputSchemas.usersResendInvite.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.usersResendInvite;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersResendInvite.safeParse(invalid)
						.success,
				).toBe(false);
		});
	});
	describe('users.notificationsSubscribe', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersNotificationsSubscribe;
			expect(
				OutlineEndpointInputSchemas.usersNotificationsSubscribe.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.usersNotificationsSubscribe.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersNotificationsSubscribe;
			expect(
				OutlineEndpointOutputSchemas.usersNotificationsSubscribe.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.usersNotificationsSubscribe;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersNotificationsSubscribe.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('users.notificationsUnsubscribe', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.usersNotificationsUnsubscribe;
			expect(
				OutlineEndpointInputSchemas.usersNotificationsUnsubscribe.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.usersNotificationsUnsubscribe.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.usersNotificationsUnsubscribe;
			expect(
				OutlineEndpointOutputSchemas.usersNotificationsUnsubscribe.parse(
					output,
				),
			).toEqual(output);
			const invalid = invalidOutputExamples.usersNotificationsUnsubscribe;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.usersNotificationsUnsubscribe.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('views.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.viewsList;
			expect(OutlineEndpointInputSchemas.viewsList.parse(input)).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.viewsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.viewsList;
			expect(OutlineEndpointOutputSchemas.viewsList.parse(output)).toEqual(
				output,
			);
			const invalid = invalidOutputExamples.viewsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.viewsList.safeParse(invalid).success,
				).toBe(false);
		});
	});
	describe('webhookSubscriptions.list', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.webhookSubscriptionsList;
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsList.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsList.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.webhookSubscriptionsList;
			expect(
				OutlineEndpointOutputSchemas.webhookSubscriptionsList.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.webhookSubscriptionsList;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.webhookSubscriptionsList.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('webhookSubscriptions.create', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.webhookSubscriptionsCreate;
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsCreate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsCreate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.webhookSubscriptionsCreate;
			expect(
				OutlineEndpointOutputSchemas.webhookSubscriptionsCreate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.webhookSubscriptionsCreate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.webhookSubscriptionsCreate.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('webhookSubscriptions.update', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.webhookSubscriptionsUpdate;
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsUpdate.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsUpdate.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.webhookSubscriptionsUpdate;
			expect(
				OutlineEndpointOutputSchemas.webhookSubscriptionsUpdate.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.webhookSubscriptionsUpdate;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.webhookSubscriptionsUpdate.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
	describe('webhookSubscriptions.delete', () => {
		it('validates the documented input and rejects unknown top-level fields', () => {
			const input = inputExamples.webhookSubscriptionsDelete;
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsDelete.parse(input),
			).toEqual(input);
			expect(
				OutlineEndpointInputSchemas.webhookSubscriptionsDelete.safeParse({
					...input,
					undocumentedField: true,
				}).success,
			).toBe(false);
		});
		it('validates the success response and rejects malformed documented fields', () => {
			const output = outputExamples.webhookSubscriptionsDelete;
			expect(
				OutlineEndpointOutputSchemas.webhookSubscriptionsDelete.parse(output),
			).toEqual(output);
			const invalid = invalidOutputExamples.webhookSubscriptionsDelete;
			if (invalid !== null)
				expect(
					OutlineEndpointOutputSchemas.webhookSubscriptionsDelete.safeParse(
						invalid,
					).success,
				).toBe(false);
		});
	});
});

describe('Outline documented request constraints', () => {
	const uuid = '00000000-0000-4000-8000-000000000001';
	const documentFilter = [{ field: 'title', operator: 'eq', value: 'Example' }];

	it('keeps structured filters separate from deprecated collection and document filters', () => {
		expect(
			OutlineEndpointInputSchemas.collectionsList.safeParse({
				filters: [{ field: 'name', operator: 'eq', value: 'Example' }],
				query: 'Example',
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: documentFilter,
				collectionId: uuid,
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsSearchTitles.safeParse({
				query: 'Example',
				filters: documentFilter,
				statusFilter: ['published'],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsSearch.safeParse({
				filters: documentFilter,
				dateFilter: 'week',
			}).success,
		).toBe(false);
	});

	it('keeps user structured filters separate from deprecated filters', () => {
		expect(
			OutlineEndpointInputSchemas.usersList.safeParse({
				filters: [{ field: 'name', operator: 'eq', value: 'Ada' }],
				role: 'member',
			}).success,
		).toBe(false);
	});

	it('limits filter values to documented scalar values and scalar arrays', () => {
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'title', operator: 'eq', value: { nested: true } }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'title', operator: 'in', value: ['A', 'B'] }],
			}).success,
		).toBe(true);
		expect(
			OutlineEndpointInputSchemas.collectionsList.safeParse({
				filters: [{ field: 'name', operator: 'eq', value: 42 }],
			}).success,
		).toBe(false);
	});

	it('enforces field-specific filter operators and null-value omission', () => {
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'userId', operator: 'contains', value: 'Ada' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.collectionsList.safeParse({
				filters: [{ field: 'permission', operator: 'contains', value: 'read' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'title', operator: 'isNull', value: 'unused' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'title', operator: 'eq' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsList.safeParse({
				filters: [{ field: 'title', operator: 'isNull' }],
			}).success,
		).toBe(true);
		expect(
			OutlineEndpointInputSchemas.usersList.safeParse({
				filters: [{ field: 'role', operator: 'eq', value: 'unknown-role' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.usersList.safeParse({
				filters: [{ field: 'id', operator: 'isNull' }],
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsDeleted.safeParse({
				filters: [{ field: 'deletedById', operator: 'neq', value: 'user-id' }],
			}).success,
		).toBe(false);
	});

	it('requires exactly one share target or lookup selector', () => {
		expect(OutlineEndpointInputSchemas.sharesCreate.safeParse({}).success).toBe(
			false,
		);
		expect(
			OutlineEndpointInputSchemas.sharesCreate.safeParse({
				documentId: uuid,
				collectionId: uuid,
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.sharesInfo.safeParse({
				id: uuid,
				documentId: uuid,
			}).success,
		).toBe(true);
		expect(OutlineEndpointInputSchemas.sharesInfo.safeParse({}).success).toBe(
			false,
		);
	});

	it('requires exactly one subscription target', () => {
		expect(
			OutlineEndpointInputSchemas.subscriptionsCreate.safeParse({
				event: 'documents',
				documentId: uuid,
				collectionId: uuid,
			}).success,
		).toBe(false);
	});

	it('requires a target to import a document', () => {
		expect(
			OutlineEndpointInputSchemas.documentsImport.safeParse({
				file: { base64: 'IyBFeGFtcGxl' },
			}).success,
		).toBe(false);
	});

	it('requires a destination before publishing a document', () => {
		expect(
			OutlineEndpointInputSchemas.documentsCreate.safeParse({ publish: true })
				.success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsCreate.safeParse({
				publish: true,
				collectionId: 'personal',
			}).success,
		).toBe(true);
	});

	it('requires findText for patch edits and title/data for published templates', () => {
		expect(
			OutlineEndpointInputSchemas.documentsUpdate.safeParse({
				id: uuid,
				editMode: 'patch',
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.documentsUpdate.safeParse({
				id: uuid,
				editMode: 'patch',
				findText: 'old',
			}).success,
		).toBe(true);
		expect(
			OutlineEndpointInputSchemas.templatesCreate.safeParse({
				publish: true,
				title: 'Example',
			}).success,
		).toBe(false);
		expect(
			OutlineEndpointInputSchemas.templatesCreate.safeParse({
				publish: true,
				title: 'Example',
				data: {},
			}).success,
		).toBe(true);
	});
});
