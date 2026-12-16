import { accessRequests } from './access-requests';
import { apiKeys } from './api-keys';
import { attachments } from './attachments';
import { auth } from './auth';
import { collections } from './collections';
import { comments } from './comments';
import { dataAttributes } from './data-attributes';
import { documents } from './documents';
import { events } from './events';
import { fileOperations } from './file-operations';
import { groupMemberships } from './group-memberships';
import { groups } from './groups';
import { notifications } from './notifications';
import { oauthAuthentications } from './oauth-authentications';
import { oauthClients } from './oauth-clients';
import { pins } from './pins';
import { reactions } from './reactions';
import { revisions } from './revisions';
import { shares } from './shares';
import { stars } from './stars';
import { subscriptions } from './subscriptions';
import { templates } from './templates';
import { userMemberships } from './user-memberships';
import { users } from './users';
import { views } from './views';
import { webhookSubscriptions } from './webhook-subscriptions';

export const outlineEndpointsNested = {
	accessRequests,
	apiKeys,
	attachments,
	auth,
	collections,
	comments,
	dataAttributes,
	documents,
	events,
	fileOperations,
	groupMemberships,
	groups,
	notifications,
	oauthAuthentications,
	oauthClients,
	pins,
	reactions,
	revisions,
	shares,
	stars,
	subscriptions,
	templates,
	userMemberships,
	users,
	views,
	webhookSubscriptions,
} as const;

export * from './types';
