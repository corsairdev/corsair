import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { outlineEndpointsNested } from './endpoints';
import {
	OutlineEndpointInputSchemas,
	OutlineEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OutlineSchema } from './schema';

export type OutlinePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	hooks?: InternalOutlinePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof outlineEndpointsNested>;
};
export type OutlineContext = CorsairPluginContext<
	typeof OutlineSchema,
	OutlinePluginOptions
>;
export type OutlineKeyBuilderContext = KeyBuilderContext<OutlinePluginOptions>;
export type OutlineBoundEndpoints = BindEndpoints<
	typeof outlineEndpointsNested
>;
const outlineEndpointSchemas = {
	'accessRequests.create': {
		input: OutlineEndpointInputSchemas.accessRequestsCreate,
		output: OutlineEndpointOutputSchemas.accessRequestsCreate,
	},
	'accessRequests.info': {
		input: OutlineEndpointInputSchemas.accessRequestsInfo,
		output: OutlineEndpointOutputSchemas.accessRequestsInfo,
	},
	'accessRequests.approve': {
		input: OutlineEndpointInputSchemas.accessRequestsApprove,
		output: OutlineEndpointOutputSchemas.accessRequestsApprove,
	},
	'accessRequests.dismiss': {
		input: OutlineEndpointInputSchemas.accessRequestsDismiss,
		output: OutlineEndpointOutputSchemas.accessRequestsDismiss,
	},
	'apiKeys.create': {
		input: OutlineEndpointInputSchemas.apiKeysCreate,
		output: OutlineEndpointOutputSchemas.apiKeysCreate,
	},
	'apiKeys.list': {
		input: OutlineEndpointInputSchemas.apiKeysList,
		output: OutlineEndpointOutputSchemas.apiKeysList,
	},
	'apiKeys.delete': {
		input: OutlineEndpointInputSchemas.apiKeysDelete,
		output: OutlineEndpointOutputSchemas.apiKeysDelete,
	},
	'attachments.create': {
		input: OutlineEndpointInputSchemas.attachmentsCreate,
		output: OutlineEndpointOutputSchemas.attachmentsCreate,
	},
	'attachments.delete': {
		input: OutlineEndpointInputSchemas.attachmentsDelete,
		output: OutlineEndpointOutputSchemas.attachmentsDelete,
	},
	'attachments.list': {
		input: OutlineEndpointInputSchemas.attachmentsList,
		output: OutlineEndpointOutputSchemas.attachmentsList,
	},
	'attachments.createFromUrl': {
		input: OutlineEndpointInputSchemas.attachmentsCreateFromUrl,
		output: OutlineEndpointOutputSchemas.attachmentsCreateFromUrl,
	},
	'auth.info': {
		input: OutlineEndpointInputSchemas.authInfo,
		output: OutlineEndpointOutputSchemas.authInfo,
	},
	'auth.config': {
		input: OutlineEndpointInputSchemas.authConfig,
		output: OutlineEndpointOutputSchemas.authConfig,
	},
	'auth.delete': {
		input: OutlineEndpointInputSchemas.authDelete,
		output: OutlineEndpointOutputSchemas.authDelete,
	},
	'collections.info': {
		input: OutlineEndpointInputSchemas.collectionsInfo,
		output: OutlineEndpointOutputSchemas.collectionsInfo,
	},
	'collections.documents': {
		input: OutlineEndpointInputSchemas.collectionsDocuments,
		output: OutlineEndpointOutputSchemas.collectionsDocuments,
	},
	'collections.list': {
		input: OutlineEndpointInputSchemas.collectionsList,
		output: OutlineEndpointOutputSchemas.collectionsList,
	},
	'collections.create': {
		input: OutlineEndpointInputSchemas.collectionsCreate,
		output: OutlineEndpointOutputSchemas.collectionsCreate,
	},
	'collections.duplicate': {
		input: OutlineEndpointInputSchemas.collectionsDuplicate,
		output: OutlineEndpointOutputSchemas.collectionsDuplicate,
	},
	'collections.update': {
		input: OutlineEndpointInputSchemas.collectionsUpdate,
		output: OutlineEndpointOutputSchemas.collectionsUpdate,
	},
	'collections.add_user': {
		input: OutlineEndpointInputSchemas.collectionsAddUser,
		output: OutlineEndpointOutputSchemas.collectionsAddUser,
	},
	'collections.remove_user': {
		input: OutlineEndpointInputSchemas.collectionsRemoveUser,
		output: OutlineEndpointOutputSchemas.collectionsRemoveUser,
	},
	'collections.memberships': {
		input: OutlineEndpointInputSchemas.collectionsMemberships,
		output: OutlineEndpointOutputSchemas.collectionsMemberships,
	},
	'collections.add_group': {
		input: OutlineEndpointInputSchemas.collectionsAddGroup,
		output: OutlineEndpointOutputSchemas.collectionsAddGroup,
	},
	'collections.remove_group': {
		input: OutlineEndpointInputSchemas.collectionsRemoveGroup,
		output: OutlineEndpointOutputSchemas.collectionsRemoveGroup,
	},
	'collections.group_memberships': {
		input: OutlineEndpointInputSchemas.collectionsGroupMemberships,
		output: OutlineEndpointOutputSchemas.collectionsGroupMemberships,
	},
	'collections.delete': {
		input: OutlineEndpointInputSchemas.collectionsDelete,
		output: OutlineEndpointOutputSchemas.collectionsDelete,
	},
	'collections.export': {
		input: OutlineEndpointInputSchemas.collectionsExport,
		output: OutlineEndpointOutputSchemas.collectionsExport,
	},
	'collections.export_all': {
		input: OutlineEndpointInputSchemas.collectionsExportAll,
		output: OutlineEndpointOutputSchemas.collectionsExportAll,
	},
	'collections.archive': {
		input: OutlineEndpointInputSchemas.collectionsArchive,
		output: OutlineEndpointOutputSchemas.collectionsArchive,
	},
	'collections.restore': {
		input: OutlineEndpointInputSchemas.collectionsRestore,
		output: OutlineEndpointOutputSchemas.collectionsRestore,
	},
	'collections.move': {
		input: OutlineEndpointInputSchemas.collectionsMove,
		output: OutlineEndpointOutputSchemas.collectionsMove,
	},
	'collections.import': {
		input: OutlineEndpointInputSchemas.collectionsImport,
		output: OutlineEndpointOutputSchemas.collectionsImport,
	},
	'comments.create': {
		input: OutlineEndpointInputSchemas.commentsCreate,
		output: OutlineEndpointOutputSchemas.commentsCreate,
	},
	'comments.info': {
		input: OutlineEndpointInputSchemas.commentsInfo,
		output: OutlineEndpointOutputSchemas.commentsInfo,
	},
	'comments.update': {
		input: OutlineEndpointInputSchemas.commentsUpdate,
		output: OutlineEndpointOutputSchemas.commentsUpdate,
	},
	'comments.delete': {
		input: OutlineEndpointInputSchemas.commentsDelete,
		output: OutlineEndpointOutputSchemas.commentsDelete,
	},
	'comments.list': {
		input: OutlineEndpointInputSchemas.commentsList,
		output: OutlineEndpointOutputSchemas.commentsList,
	},
	'comments.resolve': {
		input: OutlineEndpointInputSchemas.commentsResolve,
		output: OutlineEndpointOutputSchemas.commentsResolve,
	},
	'comments.unresolve': {
		input: OutlineEndpointInputSchemas.commentsUnresolve,
		output: OutlineEndpointOutputSchemas.commentsUnresolve,
	},
	'comments.add_reaction': {
		input: OutlineEndpointInputSchemas.commentsAddReaction,
		output: OutlineEndpointOutputSchemas.commentsAddReaction,
	},
	'comments.remove_reaction': {
		input: OutlineEndpointInputSchemas.commentsRemoveReaction,
		output: OutlineEndpointOutputSchemas.commentsRemoveReaction,
	},
	'dataAttributes.info': {
		input: OutlineEndpointInputSchemas.dataAttributesInfo,
		output: OutlineEndpointOutputSchemas.dataAttributesInfo,
	},
	'dataAttributes.list': {
		input: OutlineEndpointInputSchemas.dataAttributesList,
		output: OutlineEndpointOutputSchemas.dataAttributesList,
	},
	'dataAttributes.create': {
		input: OutlineEndpointInputSchemas.dataAttributesCreate,
		output: OutlineEndpointOutputSchemas.dataAttributesCreate,
	},
	'dataAttributes.update': {
		input: OutlineEndpointInputSchemas.dataAttributesUpdate,
		output: OutlineEndpointOutputSchemas.dataAttributesUpdate,
	},
	'dataAttributes.delete': {
		input: OutlineEndpointInputSchemas.dataAttributesDelete,
		output: OutlineEndpointOutputSchemas.dataAttributesDelete,
	},
	'documents.info': {
		input: OutlineEndpointInputSchemas.documentsInfo,
		output: OutlineEndpointOutputSchemas.documentsInfo,
	},
	'documents.insights': {
		input: OutlineEndpointInputSchemas.documentsInsights,
		output: OutlineEndpointOutputSchemas.documentsInsights,
	},
	'documents.import': {
		input: OutlineEndpointInputSchemas.documentsImport,
		output: OutlineEndpointOutputSchemas.documentsImport,
	},
	'documents.export': {
		input: OutlineEndpointInputSchemas.documentsExport,
		output: OutlineEndpointOutputSchemas.documentsExport,
	},
	'documents.list': {
		input: OutlineEndpointInputSchemas.documentsList,
		output: OutlineEndpointOutputSchemas.documentsList,
	},
	'documents.documents': {
		input: OutlineEndpointInputSchemas.documentsDocuments,
		output: OutlineEndpointOutputSchemas.documentsDocuments,
	},
	'documents.drafts': {
		input: OutlineEndpointInputSchemas.documentsDrafts,
		output: OutlineEndpointOutputSchemas.documentsDrafts,
	},
	'documents.viewed': {
		input: OutlineEndpointInputSchemas.documentsViewed,
		output: OutlineEndpointOutputSchemas.documentsViewed,
	},
	'documents.answerQuestion': {
		input: OutlineEndpointInputSchemas.documentsAnswerQuestion,
		output: OutlineEndpointOutputSchemas.documentsAnswerQuestion,
	},
	'documents.search_titles': {
		input: OutlineEndpointInputSchemas.documentsSearchTitles,
		output: OutlineEndpointOutputSchemas.documentsSearchTitles,
	},
	'documents.search': {
		input: OutlineEndpointInputSchemas.documentsSearch,
		output: OutlineEndpointOutputSchemas.documentsSearch,
	},
	'documents.create': {
		input: OutlineEndpointInputSchemas.documentsCreate,
		output: OutlineEndpointOutputSchemas.documentsCreate,
	},
	'documents.update': {
		input: OutlineEndpointInputSchemas.documentsUpdate,
		output: OutlineEndpointOutputSchemas.documentsUpdate,
	},
	'documents.templatize': {
		input: OutlineEndpointInputSchemas.documentsTemplatize,
		output: OutlineEndpointOutputSchemas.documentsTemplatize,
	},
	'documents.unpublish': {
		input: OutlineEndpointInputSchemas.documentsUnpublish,
		output: OutlineEndpointOutputSchemas.documentsUnpublish,
	},
	'documents.move': {
		input: OutlineEndpointInputSchemas.documentsMove,
		output: OutlineEndpointOutputSchemas.documentsMove,
	},
	'documents.archive': {
		input: OutlineEndpointInputSchemas.documentsArchive,
		output: OutlineEndpointOutputSchemas.documentsArchive,
	},
	'documents.restore': {
		input: OutlineEndpointInputSchemas.documentsRestore,
		output: OutlineEndpointOutputSchemas.documentsRestore,
	},
	'documents.delete': {
		input: OutlineEndpointInputSchemas.documentsDelete,
		output: OutlineEndpointOutputSchemas.documentsDelete,
	},
	'documents.users': {
		input: OutlineEndpointInputSchemas.documentsUsers,
		output: OutlineEndpointOutputSchemas.documentsUsers,
	},
	'documents.memberships': {
		input: OutlineEndpointInputSchemas.documentsMemberships,
		output: OutlineEndpointOutputSchemas.documentsMemberships,
	},
	'documents.add_user': {
		input: OutlineEndpointInputSchemas.documentsAddUser,
		output: OutlineEndpointOutputSchemas.documentsAddUser,
	},
	'documents.remove_user': {
		input: OutlineEndpointInputSchemas.documentsRemoveUser,
		output: OutlineEndpointOutputSchemas.documentsRemoveUser,
	},
	'documents.archived': {
		input: OutlineEndpointInputSchemas.documentsArchived,
		output: OutlineEndpointOutputSchemas.documentsArchived,
	},
	'documents.deleted': {
		input: OutlineEndpointInputSchemas.documentsDeleted,
		output: OutlineEndpointOutputSchemas.documentsDeleted,
	},
	'documents.duplicate': {
		input: OutlineEndpointInputSchemas.documentsDuplicate,
		output: OutlineEndpointOutputSchemas.documentsDuplicate,
	},
	'documents.add_group': {
		input: OutlineEndpointInputSchemas.documentsAddGroup,
		output: OutlineEndpointOutputSchemas.documentsAddGroup,
	},
	'documents.remove_group': {
		input: OutlineEndpointInputSchemas.documentsRemoveGroup,
		output: OutlineEndpointOutputSchemas.documentsRemoveGroup,
	},
	'documents.group_memberships': {
		input: OutlineEndpointInputSchemas.documentsGroupMemberships,
		output: OutlineEndpointOutputSchemas.documentsGroupMemberships,
	},
	'documents.empty_trash': {
		input: OutlineEndpointInputSchemas.documentsEmptyTrash,
		output: OutlineEndpointOutputSchemas.documentsEmptyTrash,
	},
	'events.list': {
		input: OutlineEndpointInputSchemas.eventsList,
		output: OutlineEndpointOutputSchemas.eventsList,
	},
	'fileOperations.info': {
		input: OutlineEndpointInputSchemas.fileOperationsInfo,
		output: OutlineEndpointOutputSchemas.fileOperationsInfo,
	},
	'fileOperations.delete': {
		input: OutlineEndpointInputSchemas.fileOperationsDelete,
		output: OutlineEndpointOutputSchemas.fileOperationsDelete,
	},
	'fileOperations.list': {
		input: OutlineEndpointInputSchemas.fileOperationsList,
		output: OutlineEndpointOutputSchemas.fileOperationsList,
	},
	'groupMemberships.list': {
		input: OutlineEndpointInputSchemas.groupMembershipsList,
		output: OutlineEndpointOutputSchemas.groupMembershipsList,
	},
	'groups.info': {
		input: OutlineEndpointInputSchemas.groupsInfo,
		output: OutlineEndpointOutputSchemas.groupsInfo,
	},
	'groups.list': {
		input: OutlineEndpointInputSchemas.groupsList,
		output: OutlineEndpointOutputSchemas.groupsList,
	},
	'groups.create': {
		input: OutlineEndpointInputSchemas.groupsCreate,
		output: OutlineEndpointOutputSchemas.groupsCreate,
	},
	'groups.update': {
		input: OutlineEndpointInputSchemas.groupsUpdate,
		output: OutlineEndpointOutputSchemas.groupsUpdate,
	},
	'groups.delete': {
		input: OutlineEndpointInputSchemas.groupsDelete,
		output: OutlineEndpointOutputSchemas.groupsDelete,
	},
	'groups.memberships': {
		input: OutlineEndpointInputSchemas.groupsMemberships,
		output: OutlineEndpointOutputSchemas.groupsMemberships,
	},
	'groups.add_user': {
		input: OutlineEndpointInputSchemas.groupsAddUser,
		output: OutlineEndpointOutputSchemas.groupsAddUser,
	},
	'groups.remove_user': {
		input: OutlineEndpointInputSchemas.groupsRemoveUser,
		output: OutlineEndpointOutputSchemas.groupsRemoveUser,
	},
	'groups.update_user': {
		input: OutlineEndpointInputSchemas.groupsUpdateUser,
		output: OutlineEndpointOutputSchemas.groupsUpdateUser,
	},
	'notifications.list': {
		input: OutlineEndpointInputSchemas.notificationsList,
		output: OutlineEndpointOutputSchemas.notificationsList,
	},
	'notifications.update': {
		input: OutlineEndpointInputSchemas.notificationsUpdate,
		output: OutlineEndpointOutputSchemas.notificationsUpdate,
	},
	'notifications.update_all': {
		input: OutlineEndpointInputSchemas.notificationsUpdateAll,
		output: OutlineEndpointOutputSchemas.notificationsUpdateAll,
	},
	'oauthAuthentications.list': {
		input: OutlineEndpointInputSchemas.oauthAuthenticationsList,
		output: OutlineEndpointOutputSchemas.oauthAuthenticationsList,
	},
	'oauthAuthentications.delete': {
		input: OutlineEndpointInputSchemas.oauthAuthenticationsDelete,
		output: OutlineEndpointOutputSchemas.oauthAuthenticationsDelete,
	},
	'oauthClients.info': {
		input: OutlineEndpointInputSchemas.oauthClientsInfo,
		output: OutlineEndpointOutputSchemas.oauthClientsInfo,
	},
	'oauthClients.list': {
		input: OutlineEndpointInputSchemas.oauthClientsList,
		output: OutlineEndpointOutputSchemas.oauthClientsList,
	},
	'oauthClients.create': {
		input: OutlineEndpointInputSchemas.oauthClientsCreate,
		output: OutlineEndpointOutputSchemas.oauthClientsCreate,
	},
	'oauthClients.update': {
		input: OutlineEndpointInputSchemas.oauthClientsUpdate,
		output: OutlineEndpointOutputSchemas.oauthClientsUpdate,
	},
	'oauthClients.rotate_secret': {
		input: OutlineEndpointInputSchemas.oauthClientsRotateSecret,
		output: OutlineEndpointOutputSchemas.oauthClientsRotateSecret,
	},
	'oauthClients.delete': {
		input: OutlineEndpointInputSchemas.oauthClientsDelete,
		output: OutlineEndpointOutputSchemas.oauthClientsDelete,
	},
	'pins.create': {
		input: OutlineEndpointInputSchemas.pinsCreate,
		output: OutlineEndpointOutputSchemas.pinsCreate,
	},
	'pins.info': {
		input: OutlineEndpointInputSchemas.pinsInfo,
		output: OutlineEndpointOutputSchemas.pinsInfo,
	},
	'pins.list': {
		input: OutlineEndpointInputSchemas.pinsList,
		output: OutlineEndpointOutputSchemas.pinsList,
	},
	'pins.update': {
		input: OutlineEndpointInputSchemas.pinsUpdate,
		output: OutlineEndpointOutputSchemas.pinsUpdate,
	},
	'pins.delete': {
		input: OutlineEndpointInputSchemas.pinsDelete,
		output: OutlineEndpointOutputSchemas.pinsDelete,
	},
	'reactions.list': {
		input: OutlineEndpointInputSchemas.reactionsList,
		output: OutlineEndpointOutputSchemas.reactionsList,
	},
	'revisions.info': {
		input: OutlineEndpointInputSchemas.revisionsInfo,
		output: OutlineEndpointOutputSchemas.revisionsInfo,
	},
	'revisions.list': {
		input: OutlineEndpointInputSchemas.revisionsList,
		output: OutlineEndpointOutputSchemas.revisionsList,
	},
	'revisions.update': {
		input: OutlineEndpointInputSchemas.revisionsUpdate,
		output: OutlineEndpointOutputSchemas.revisionsUpdate,
	},
	'revisions.delete': {
		input: OutlineEndpointInputSchemas.revisionsDelete,
		output: OutlineEndpointOutputSchemas.revisionsDelete,
	},
	'revisions.export': {
		input: OutlineEndpointInputSchemas.revisionsExport,
		output: OutlineEndpointOutputSchemas.revisionsExport,
	},
	'shares.info': {
		input: OutlineEndpointInputSchemas.sharesInfo,
		output: OutlineEndpointOutputSchemas.sharesInfo,
	},
	'shares.list': {
		input: OutlineEndpointInputSchemas.sharesList,
		output: OutlineEndpointOutputSchemas.sharesList,
	},
	'shares.create': {
		input: OutlineEndpointInputSchemas.sharesCreate,
		output: OutlineEndpointOutputSchemas.sharesCreate,
	},
	'shares.update': {
		input: OutlineEndpointInputSchemas.sharesUpdate,
		output: OutlineEndpointOutputSchemas.sharesUpdate,
	},
	'shares.revoke': {
		input: OutlineEndpointInputSchemas.sharesRevoke,
		output: OutlineEndpointOutputSchemas.sharesRevoke,
	},
	'stars.create': {
		input: OutlineEndpointInputSchemas.starsCreate,
		output: OutlineEndpointOutputSchemas.starsCreate,
	},
	'stars.list': {
		input: OutlineEndpointInputSchemas.starsList,
		output: OutlineEndpointOutputSchemas.starsList,
	},
	'stars.update': {
		input: OutlineEndpointInputSchemas.starsUpdate,
		output: OutlineEndpointOutputSchemas.starsUpdate,
	},
	'stars.delete': {
		input: OutlineEndpointInputSchemas.starsDelete,
		output: OutlineEndpointOutputSchemas.starsDelete,
	},
	'subscriptions.list': {
		input: OutlineEndpointInputSchemas.subscriptionsList,
		output: OutlineEndpointOutputSchemas.subscriptionsList,
	},
	'subscriptions.info': {
		input: OutlineEndpointInputSchemas.subscriptionsInfo,
		output: OutlineEndpointOutputSchemas.subscriptionsInfo,
	},
	'subscriptions.create': {
		input: OutlineEndpointInputSchemas.subscriptionsCreate,
		output: OutlineEndpointOutputSchemas.subscriptionsCreate,
	},
	'subscriptions.delete': {
		input: OutlineEndpointInputSchemas.subscriptionsDelete,
		output: OutlineEndpointOutputSchemas.subscriptionsDelete,
	},
	'templates.create': {
		input: OutlineEndpointInputSchemas.templatesCreate,
		output: OutlineEndpointOutputSchemas.templatesCreate,
	},
	'templates.list': {
		input: OutlineEndpointInputSchemas.templatesList,
		output: OutlineEndpointOutputSchemas.templatesList,
	},
	'templates.info': {
		input: OutlineEndpointInputSchemas.templatesInfo,
		output: OutlineEndpointOutputSchemas.templatesInfo,
	},
	'templates.update': {
		input: OutlineEndpointInputSchemas.templatesUpdate,
		output: OutlineEndpointOutputSchemas.templatesUpdate,
	},
	'templates.delete': {
		input: OutlineEndpointInputSchemas.templatesDelete,
		output: OutlineEndpointOutputSchemas.templatesDelete,
	},
	'templates.restore': {
		input: OutlineEndpointInputSchemas.templatesRestore,
		output: OutlineEndpointOutputSchemas.templatesRestore,
	},
	'templates.duplicate': {
		input: OutlineEndpointInputSchemas.templatesDuplicate,
		output: OutlineEndpointOutputSchemas.templatesDuplicate,
	},
	'userMemberships.list': {
		input: OutlineEndpointInputSchemas.userMembershipsList,
		output: OutlineEndpointOutputSchemas.userMembershipsList,
	},
	'userMemberships.update': {
		input: OutlineEndpointInputSchemas.userMembershipsUpdate,
		output: OutlineEndpointOutputSchemas.userMembershipsUpdate,
	},
	'users.invite': {
		input: OutlineEndpointInputSchemas.usersInvite,
		output: OutlineEndpointOutputSchemas.usersInvite,
	},
	'users.info': {
		input: OutlineEndpointInputSchemas.usersInfo,
		output: OutlineEndpointOutputSchemas.usersInfo,
	},
	'users.list': {
		input: OutlineEndpointInputSchemas.usersList,
		output: OutlineEndpointOutputSchemas.usersList,
	},
	'users.update': {
		input: OutlineEndpointInputSchemas.usersUpdate,
		output: OutlineEndpointOutputSchemas.usersUpdate,
	},
	'users.update_role': {
		input: OutlineEndpointInputSchemas.usersUpdateRole,
		output: OutlineEndpointOutputSchemas.usersUpdateRole,
	},
	'users.suspend': {
		input: OutlineEndpointInputSchemas.usersSuspend,
		output: OutlineEndpointOutputSchemas.usersSuspend,
	},
	'users.activate': {
		input: OutlineEndpointInputSchemas.usersActivate,
		output: OutlineEndpointOutputSchemas.usersActivate,
	},
	'users.delete': {
		input: OutlineEndpointInputSchemas.usersDelete,
		output: OutlineEndpointOutputSchemas.usersDelete,
	},
	'users.resendInvite': {
		input: OutlineEndpointInputSchemas.usersResendInvite,
		output: OutlineEndpointOutputSchemas.usersResendInvite,
	},
	'users.notificationsSubscribe': {
		input: OutlineEndpointInputSchemas.usersNotificationsSubscribe,
		output: OutlineEndpointOutputSchemas.usersNotificationsSubscribe,
	},
	'users.notificationsUnsubscribe': {
		input: OutlineEndpointInputSchemas.usersNotificationsUnsubscribe,
		output: OutlineEndpointOutputSchemas.usersNotificationsUnsubscribe,
	},
	'views.list': {
		input: OutlineEndpointInputSchemas.viewsList,
		output: OutlineEndpointOutputSchemas.viewsList,
	},
	'webhookSubscriptions.list': {
		input: OutlineEndpointInputSchemas.webhookSubscriptionsList,
		output: OutlineEndpointOutputSchemas.webhookSubscriptionsList,
	},
	'webhookSubscriptions.create': {
		input: OutlineEndpointInputSchemas.webhookSubscriptionsCreate,
		output: OutlineEndpointOutputSchemas.webhookSubscriptionsCreate,
	},
	'webhookSubscriptions.update': {
		input: OutlineEndpointInputSchemas.webhookSubscriptionsUpdate,
		output: OutlineEndpointOutputSchemas.webhookSubscriptionsUpdate,
	},
	'webhookSubscriptions.delete': {
		input: OutlineEndpointInputSchemas.webhookSubscriptionsDelete,
		output: OutlineEndpointOutputSchemas.webhookSubscriptionsDelete,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof outlineEndpointsNested
>;
const outlineEndpointMeta = {
	'accessRequests.create': {
		riskLevel: 'destructive',
		description: 'Create an access request',
	},
	'accessRequests.info': {
		riskLevel: 'read',
		description: 'Retrieve an access request',
	},
	'accessRequests.approve': {
		riskLevel: 'write',
		description: 'Approve an access request',
	},
	'accessRequests.dismiss': {
		riskLevel: 'write',
		description: 'Dismiss an access request',
	},
	'apiKeys.create': { riskLevel: 'write', description: 'Create an API key' },
	'apiKeys.list': { riskLevel: 'read', description: 'List API keys' },
	'apiKeys.delete': {
		riskLevel: 'destructive',
		description: 'Delete an API key',
	},
	'attachments.create': {
		riskLevel: 'write',
		description: 'Create an attachment',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description: 'Delete an attachment',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'List all attachments',
	},
	'attachments.createFromUrl': {
		riskLevel: 'write',
		description: 'Create an attachment from a URL',
	},
	'auth.info': { riskLevel: 'read', description: 'Retrieve auth' },
	'auth.config': { riskLevel: 'read', description: 'Retrieve auth config' },
	'auth.delete': { riskLevel: 'destructive', description: 'Sign out' },
	'collections.info': {
		riskLevel: 'read',
		description: 'Retrieve a collection',
	},
	'collections.documents': {
		riskLevel: 'read',
		description: 'Retrieve a collections document structure',
	},
	'collections.list': {
		riskLevel: 'read',
		description: 'List all collections',
	},
	'collections.create': {
		riskLevel: 'write',
		description: 'Create a collection',
	},
	'collections.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate a collection',
	},
	'collections.update': {
		riskLevel: 'write',
		description: 'Update a collection',
	},
	'collections.add_user': {
		riskLevel: 'write',
		description: 'Add a collection user',
	},
	'collections.remove_user': {
		riskLevel: 'write',
		description: 'Remove a collection user',
	},
	'collections.memberships': {
		riskLevel: 'read',
		description: 'List all collection memberships',
	},
	'collections.add_group': {
		riskLevel: 'write',
		description: 'Add a group to a collection',
	},
	'collections.remove_group': {
		riskLevel: 'write',
		description: 'Remove a collection group',
	},
	'collections.group_memberships': {
		riskLevel: 'read',
		description: 'List all collection group members',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description: 'Delete a collection',
	},
	'collections.export': {
		riskLevel: 'write',
		description: 'Export a collection',
	},
	'collections.export_all': {
		riskLevel: 'write',
		description: 'Export all collections',
	},
	'collections.archive': {
		riskLevel: 'write',
		description: 'Archive a collection',
	},
	'collections.restore': {
		riskLevel: 'write',
		description: 'Restore an archived collection',
	},
	'collections.move': { riskLevel: 'write', description: 'Move a collection' },
	'collections.import': {
		riskLevel: 'write',
		description: 'Import documents into a new collection',
	},
	'comments.create': { riskLevel: 'write', description: 'Create a comment' },
	'comments.info': { riskLevel: 'read', description: 'Retrieve a comment' },
	'comments.update': { riskLevel: 'write', description: 'Update a comment' },
	'comments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment',
	},
	'comments.list': { riskLevel: 'read', description: 'List all comments' },
	'comments.resolve': { riskLevel: 'write', description: 'Resolve a comment' },
	'comments.unresolve': {
		riskLevel: 'write',
		description: 'Unresolve a comment',
	},
	'comments.add_reaction': {
		riskLevel: 'write',
		description: 'Add a reaction to a comment',
	},
	'comments.remove_reaction': {
		riskLevel: 'write',
		description: 'Remove a reaction from a comment',
	},
	'dataAttributes.info': {
		riskLevel: 'read',
		description: 'Retrieve a data attribute',
	},
	'dataAttributes.list': {
		riskLevel: 'read',
		description: 'List all data attributes',
	},
	'dataAttributes.create': {
		riskLevel: 'write',
		description: 'Create a data attribute',
	},
	'dataAttributes.update': {
		riskLevel: 'write',
		description: 'Update a data attribute',
	},
	'dataAttributes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a data attribute',
	},
	'documents.info': { riskLevel: 'read', description: 'Retrieve a document' },
	'documents.insights': {
		riskLevel: 'read',
		description: 'Retrieve insights for a document',
	},
	'documents.import': {
		riskLevel: 'write',
		description: 'Import a file as a document',
	},
	'documents.export': { riskLevel: 'read', description: 'Export a document.' },
	'documents.list': { riskLevel: 'read', description: 'List all documents' },
	'documents.documents': {
		riskLevel: 'read',
		description: "Retrieve a document's child structure",
	},
	'documents.drafts': {
		riskLevel: 'read',
		description: 'List all draft documents',
	},
	'documents.viewed': {
		riskLevel: 'read',
		description: 'List all recently viewed documents',
	},
	'documents.answerQuestion': {
		riskLevel: 'read',
		description: 'Query documents with natural language',
	},
	'documents.search_titles': {
		riskLevel: 'read',
		description: 'Search document titles',
	},
	'documents.search': {
		riskLevel: 'read',
		description: 'Search all documents',
	},
	'documents.create': { riskLevel: 'write', description: 'Create a document' },
	'documents.update': { riskLevel: 'write', description: 'Update a document' },
	'documents.templatize': {
		riskLevel: 'write',
		description: 'Create a template from a document',
	},
	'documents.unpublish': {
		riskLevel: 'write',
		description: 'Unpublish a document',
	},
	'documents.move': { riskLevel: 'write', description: 'Move a document' },
	'documents.archive': {
		riskLevel: 'write',
		description: 'Archive a document',
	},
	'documents.restore': {
		riskLevel: 'write',
		description: 'Restore a document',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description: 'Delete a document',
	},
	'documents.users': { riskLevel: 'read', description: 'List document users' },
	'documents.memberships': {
		riskLevel: 'read',
		description: 'List document memberships',
	},
	'documents.add_user': {
		riskLevel: 'write',
		description: 'Add a document user',
	},
	'documents.remove_user': {
		riskLevel: 'write',
		description: 'Remove a document user',
	},
	'documents.archived': {
		riskLevel: 'read',
		description: 'List all archived documents',
	},
	'documents.deleted': {
		riskLevel: 'read',
		description: 'List all deleted documents',
	},
	'documents.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate a document',
	},
	'documents.add_group': {
		riskLevel: 'write',
		description: 'Add a group to a document',
	},
	'documents.remove_group': {
		riskLevel: 'write',
		description: 'Remove a group from a document',
	},
	'documents.group_memberships': {
		riskLevel: 'read',
		description: 'List document group memberships',
	},
	'documents.empty_trash': {
		riskLevel: 'destructive',
		description: 'Empty trash',
	},
	'events.list': { riskLevel: 'read', description: 'List all events' },
	'fileOperations.info': {
		riskLevel: 'read',
		description: 'Retrieve a file operation',
	},
	'fileOperations.delete': {
		riskLevel: 'destructive',
		description: 'Delete a file operation',
	},
	'fileOperations.list': {
		riskLevel: 'read',
		description: 'List all file operations',
	},
	'groupMemberships.list': {
		riskLevel: 'read',
		description: 'List group memberships',
	},
	'groups.info': { riskLevel: 'read', description: 'Retrieve a group' },
	'groups.list': { riskLevel: 'read', description: 'List all groups' },
	'groups.create': { riskLevel: 'write', description: 'Create a group' },
	'groups.update': { riskLevel: 'write', description: 'Update a group' },
	'groups.delete': { riskLevel: 'destructive', description: 'Delete a group' },
	'groups.memberships': {
		riskLevel: 'read',
		description: 'List all group members',
	},
	'groups.add_user': { riskLevel: 'write', description: 'Add a group member' },
	'groups.remove_user': {
		riskLevel: 'write',
		description: 'Remove a group member',
	},
	'groups.update_user': {
		riskLevel: 'write',
		description: 'Update a group member',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'List notifications',
	},
	'notifications.update': {
		riskLevel: 'write',
		description: 'Update a notification',
	},
	'notifications.update_all': {
		riskLevel: 'write',
		description: 'Update all notifications',
	},
	'oauthAuthentications.list': {
		riskLevel: 'read',
		description: 'List accessible OAuth authentications',
	},
	'oauthAuthentications.delete': {
		riskLevel: 'write',
		description: 'Delete an OAuth authentiation',
	},
	'oauthClients.info': {
		riskLevel: 'read',
		description: 'Retrieve an OAuth client',
	},
	'oauthClients.list': {
		riskLevel: 'read',
		description: 'List accessible OAuth clients',
	},
	'oauthClients.create': {
		riskLevel: 'write',
		description: 'Create an OAuth client',
	},
	'oauthClients.update': {
		riskLevel: 'write',
		description: 'Update an OAuth client',
	},
	'oauthClients.rotate_secret': {
		riskLevel: 'write',
		description: 'Rotate the secret for an OAuth client',
	},
	'oauthClients.delete': {
		riskLevel: 'destructive',
		description: 'Delete an OAuth client',
	},
	'pins.create': { riskLevel: 'write', description: 'Pin a document' },
	'pins.info': { riskLevel: 'read', description: 'Retrieve a pin' },
	'pins.list': { riskLevel: 'read', description: 'List pins' },
	'pins.update': { riskLevel: 'write', description: 'Update a pin' },
	'pins.delete': { riskLevel: 'write', description: 'Delete a pin' },
	'reactions.list': { riskLevel: 'read', description: 'List reactions' },
	'revisions.info': { riskLevel: 'read', description: 'Retrieve a revision' },
	'revisions.list': { riskLevel: 'read', description: 'List all revisions' },
	'revisions.update': { riskLevel: 'write', description: 'Update a revision' },
	'revisions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a revision',
	},
	'revisions.export': { riskLevel: 'write', description: 'Export a revision' },
	'shares.info': { riskLevel: 'read', description: 'Retrieve a share object' },
	'shares.list': { riskLevel: 'read', description: 'List all shares' },
	'shares.create': { riskLevel: 'write', description: 'Create a share' },
	'shares.update': { riskLevel: 'write', description: 'Update a share' },
	'shares.revoke': { riskLevel: 'write', description: 'Revoke a share' },
	'stars.create': { riskLevel: 'write', description: 'Create a star' },
	'stars.list': { riskLevel: 'read', description: 'List all stars' },
	'stars.update': {
		riskLevel: 'write',
		description: 'Update a stars order in the sidebar',
	},
	'stars.delete': { riskLevel: 'write', description: 'Delete a star' },
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List subscriptions',
	},
	'subscriptions.info': {
		riskLevel: 'read',
		description: 'Retrieve a subscription',
	},
	'subscriptions.create': {
		riskLevel: 'write',
		description: 'Create a subscription',
	},
	'subscriptions.delete': {
		riskLevel: 'write',
		description: 'Delete a subscription',
	},
	'templates.create': { riskLevel: 'write', description: 'Create a template' },
	'templates.list': { riskLevel: 'read', description: 'List all templates' },
	'templates.info': { riskLevel: 'read', description: 'Retrieve a template' },
	'templates.update': { riskLevel: 'write', description: 'Update a template' },
	'templates.delete': {
		riskLevel: 'write',
		description: 'Delete a template',
	},
	'templates.restore': {
		riskLevel: 'write',
		description: 'Restore a template',
	},
	'templates.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate a template',
	},
	'userMemberships.list': {
		riskLevel: 'read',
		description: 'List document memberships',
	},
	'userMemberships.update': {
		riskLevel: 'write',
		description: 'Update a document membership',
	},
	'users.invite': { riskLevel: 'destructive', description: 'Invite users' },
	'users.info': { riskLevel: 'read', description: 'Retrieve a user' },
	'users.list': { riskLevel: 'read', description: 'List all users' },
	'users.update': { riskLevel: 'write', description: 'Update a user' },
	'users.update_role': {
		riskLevel: 'write',
		description: 'Change a users role',
	},
	'users.suspend': { riskLevel: 'write', description: 'Suspend a user' },
	'users.activate': { riskLevel: 'write', description: 'Activate a user' },
	'users.delete': { riskLevel: 'destructive', description: 'Delete a user' },
	'users.resendInvite': {
		riskLevel: 'destructive',
		description: 'Resend a user invite',
	},
	'users.notificationsSubscribe': {
		riskLevel: 'write',
		description: 'Subscribe to a notification type',
	},
	'users.notificationsUnsubscribe': {
		riskLevel: 'write',
		description: 'Unsubscribe from a notification type',
	},
	'views.list': { riskLevel: 'read', description: 'List all views' },
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description: 'List all webhook subscriptions',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'write',
		description: 'Create a webhook subscription',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'write',
		description: 'Update a webhook subscription',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'write',
		description: 'Delete a webhook subscription',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof outlineEndpointsNested>;
export const outlineAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType: AuthTypes = 'api_key' as const;
const publicOperations = new Set(['auth.config']);
export type BaseOutlinePlugin<T extends OutlinePluginOptions> = CorsairPlugin<
	'outline',
	typeof OutlineSchema,
	typeof outlineEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalOutlinePlugin = BaseOutlinePlugin<OutlinePluginOptions>;
export type ExternalOutlinePlugin<T extends OutlinePluginOptions> =
	BaseOutlinePlugin<T>;
export function outline<const T extends OutlinePluginOptions>(
	incomingOptions: OutlinePluginOptions & T = {} as OutlinePluginOptions & T,
): ExternalOutlinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: builtInDefault, ...builtIns } = errorHandlers;
	const { DEFAULT: callerDefault, ...callers } = options.errorHandlers ?? {};
	const orderedErrorHandlers = {
		...callers,
		...builtIns,
		...callers,
		DEFAULT: callerDefault ?? builtInDefault,
	};
	return {
		id: 'outline',
		authConfig: outlineAuthConfig,
		schema: OutlineSchema,
		options,
		hooks: options.hooks,
		endpoints: outlineEndpointsNested,
		webhooks: {},
		endpointMeta: outlineEndpointMeta,
		endpointSchemas: outlineEndpointSchemas,
		errorHandlers: orderedErrorHandlers,
		keyBuilder: async (ctx: OutlineKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (publicOperations.has(ctx.meteredOperationId ?? '')) return '';
			if (options.key) return options.key;
			if (!ctx.keys) throw new AuthMissingError('outline', 'api_key');
			const key = await ctx.keys.get_api_key();
			if (!key) throw new AuthMissingError('outline', 'api_key');
			return key;
		},
	} satisfies InternalOutlinePlugin;
}
export type {
	OutlineEndpointInputs,
	OutlineEndpointOutputs,
} from './endpoints/types';
