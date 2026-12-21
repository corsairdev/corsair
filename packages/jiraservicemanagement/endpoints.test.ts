// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomUUID } from 'node:crypto';
import { executePermission } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	jiraservicemanagementEndpointSchemas as contracts,
	jiraservicemanagement,
} from './index';

const mock = () => jest.spyOn(globalThis, 'fetch');
const { db, cleanup } = createTestDatabase();
const target = {
	cloudId: '12345678-1234-4234-8234-123456789012',
	accountId: 'jiraservicemanagement-account',
};
const plugin = jiraservicemanagement({
	cloudId: target.cloudId,
});
const app = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 3).toString('base64'),
	multiTenancy: true,
});
const account = app.withTenant('default').jiraservicemanagement;
const api = account.api;
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'jiraservicemanagement', 'default');
	await app.keys.jiraservicemanagement.issue_new_dek();
	await app.keys.jiraservicemanagement.set_client_id('test-client');
	await app.keys.jiraservicemanagement.set_client_secret('test-secret');
	await account.keys.issue_new_dek();
});
// Refresh failures are tracked per grant. Keep revoked fixtures isolated from later tests.
let refreshToken: string;
beforeEach(async () => {
	refreshToken = randomUUID();
	await account.keys.set_access_token('first');
	await account.keys.set_refresh_token(refreshToken);
});
afterAll(cleanup);

type Name = keyof typeof contracts;
const examples = (
	require('./plugin-docs.yaml') as {
		apiExamples: Record<Name, { args: unknown }>;
	}
).apiExamples;
const replies = require('./responses.json') as Record<Name, unknown>;
const cases: Record<
	Name,
	{
		invoke: () => Promise<unknown>;
		method: string;
		path: string;
		query: Record<string, string | string[]>;
		body: unknown;
		status: number;
		headers: Record<string, string>;
	}
> = {
	'sites.list': {
		invoke: () => api.sites.list({}),
		method: 'GET',
		path: 'https://api.atlassian.com/oauth/token/accessible-resources',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'desks.list': {
		invoke: () => api.desks.list({ start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'desks.get': {
		invoke: () => api.desks.get({ serviceDeskId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'customers.list': {
		invoke: () =>
			api.customers.list({ serviceDeskId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/customer',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'customers.create': {
		invoke: () =>
			api.customers.create({
				target,
				body: { displayName: 'Example User', email: 'example@example.org' },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/customer',
		query: {},
		body: { displayName: 'Example User', email: 'example@example.org' },
		status: 201,
		headers: {},
	},
	'customers.invite': {
		invoke: () =>
			api.customers.invite({
				target,
				serviceDeskId: '12',
				body: { displayName: 'Example User', email: 'example@example.org' },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/customer/invite',
		query: {},
		body: { displayName: 'Example User', email: 'example@example.org' },
		status: 201,
		headers: {},
	},
	'customers.remove': {
		invoke: () =>
			api.customers.remove({
				target,
				serviceDeskId: '12',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/customer',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 204,
		headers: {},
	},
	'customers.add': {
		invoke: () =>
			api.customers.add({
				target,
				serviceDeskId: '12',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/customer',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 204,
		headers: {},
	},
	'queues.list': {
		invoke: () => api.queues.list({ serviceDeskId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/queue',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'queues.get': {
		invoke: () => api.queues.get({ serviceDeskId: '12', queueId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/queue/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'queues.issues': {
		invoke: () =>
			api.queues.issues({
				serviceDeskId: '12',
				queueId: '12',
				start: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/queue/12/issue',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'requestTypes.list': {
		invoke: () =>
			api.requestTypes.list({ serviceDeskId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/requesttype',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'requestTypes.search': {
		invoke: () => api.requestTypes.search({ start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/requesttype',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'requestTypes.get': {
		invoke: () =>
			api.requestTypes.get({ serviceDeskId: '12', requestTypeId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/requesttype/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'requestTypes.groups': {
		invoke: () =>
			api.requestTypes.groups({ serviceDeskId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/requesttypegroup',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'requestTypes.fields': {
		invoke: () =>
			api.requestTypes.fields({ serviceDeskId: '12', requestTypeId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/requesttype/12/field',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'requests.list': {
		invoke: () => api.requests.list({ start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'requests.get': {
		invoke: () => api.requests.get({ issueIdOrKey: 'IT-10' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'requests.create': {
		invoke: () =>
			api.requests.create({
				target,
				body: {
					serviceDeskId: '12',
					requestTypeId: '8',
					requestFieldValues: { summary: 'Replace a keyboard' },
				},
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request',
		query: {},
		body: {
			serviceDeskId: '12',
			requestTypeId: '8',
			requestFieldValues: { summary: 'Replace a keyboard' },
		},
		status: 201,
		headers: {},
	},
	'comments.list': {
		invoke: () =>
			api.comments.list({ issueIdOrKey: 'IT-10', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/comment',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'comments.get': {
		invoke: () => api.comments.get({ issueIdOrKey: 'IT-10', commentId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/comment/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'comments.create': {
		invoke: () =>
			api.comments.create({
				target,
				issueIdOrKey: 'IT-10',
				body: { body: 'Ready for pickup', public: true },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/comment',
		query: {},
		body: { body: 'Ready for pickup', public: true },
		status: 201,
		headers: {},
	},
	'participants.list': {
		invoke: () =>
			api.participants.list({ issueIdOrKey: 'IT-10', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/participant',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'participants.add': {
		invoke: () =>
			api.participants.add({
				target,
				issueIdOrKey: 'IT-10',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/participant',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 200,
		headers: {},
	},
	'participants.remove': {
		invoke: () =>
			api.participants.remove({
				target,
				issueIdOrKey: 'IT-10',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/participant',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 200,
		headers: {},
	},
	'attachments.list': {
		invoke: () =>
			api.attachments.list({ issueIdOrKey: 'IT-10', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/attachment',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'attachments.add': {
		invoke: () =>
			api.attachments.add({
				target,
				issueIdOrKey: 'IT-10',
				body: { temporaryAttachmentIds: ['temp:10001'], public: false },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/attachment',
		query: {},
		body: { temporaryAttachmentIds: ['temp:10001'], public: false },
		status: 201,
		headers: {},
	},
	'approvals.list': {
		invoke: () =>
			api.approvals.list({ start: 0, limit: 10, issueIdOrKey: 'IT-10' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/approval',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'approvals.get': {
		invoke: () =>
			api.approvals.get({ issueIdOrKey: 'IT-10', approvalId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/approval/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'approvals.answer': {
		invoke: () =>
			api.approvals.answer({
				target,
				issueIdOrKey: 'IT-10',
				approvalId: '12',
				body: { decision: 'approve' },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/approval/12',
		query: {},
		body: { decision: 'approve' },
		status: 200,
		headers: {},
	},
	'notifications.get': {
		invoke: () => api.notifications.get({ issueIdOrKey: 'IT-10' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/notification',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'notifications.subscribe': {
		invoke: () =>
			api.notifications.subscribe({ target, issueIdOrKey: 'IT-10' }),
		method: 'PUT',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/notification',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
	'notifications.unsubscribe': {
		invoke: () =>
			api.notifications.unsubscribe({ target, issueIdOrKey: 'IT-10' }),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/notification',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
	'sla.list': {
		invoke: () => api.sla.list({ issueIdOrKey: 'IT-10', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/sla',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'sla.get': {
		invoke: () => api.sla.get({ issueIdOrKey: 'IT-10', slaMetricId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/sla/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'requests.statusHistory': {
		invoke: () =>
			api.requests.statusHistory({
				issueIdOrKey: 'IT-10',
				start: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/status',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'transitions.list': {
		invoke: () =>
			api.transitions.list({ issueIdOrKey: 'IT-10', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/transition',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'transitions.perform': {
		invoke: () =>
			api.transitions.perform({
				target,
				issueIdOrKey: 'IT-10',
				body: { id: '21' },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/transition',
		query: {},
		body: { id: '21' },
		status: 204,
		headers: {},
	},
	'feedback.get': {
		invoke: () => api.feedback.get({ requestIdOrKey: 'IT-10' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/feedback',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'feedback.submit': {
		invoke: () =>
			api.feedback.submit({
				target,
				requestIdOrKey: 'IT-10',
				body: { type: 'csat', rating: 4 },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/feedback',
		query: {},
		body: { type: 'csat', rating: 4 },
		status: 201,
		headers: {},
	},
	'feedback.delete': {
		invoke: () => api.feedback.delete({ target, requestIdOrKey: 'IT-10' }),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/request/IT-10/feedback',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
	'knowledgeBase.search': {
		invoke: () =>
			api.knowledgeBase.search({
				query: 'computer',
				highlight: false,
				start: 0,
				limit: 10,
			}),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/knowledgebase/article',
		query: { query: 'computer', highlight: 'false', start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.list': {
		invoke: () => api.organizations.list({ start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'desks.organizations': {
		invoke: () =>
			api.desks.organizations({ serviceDeskId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/organization',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.create': {
		invoke: () =>
			api.organizations.create({ target, body: { name: 'Example Services' } }),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization',
		query: {},
		body: { name: 'Example Services' },
		status: 201,
		headers: {},
	},
	'organizations.delete': {
		invoke: () => api.organizations.delete({ target, organizationId: '12' }),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
	'organizations.get': {
		invoke: () => api.organizations.get({ organizationId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.removeUsers': {
		invoke: () =>
			api.organizations.removeUsers({
				target,
				organizationId: '12',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/user',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 204,
		headers: {},
	},
	'organizations.addUsers': {
		invoke: () =>
			api.organizations.addUsers({
				target,
				organizationId: '12',
				body: { accountIds: ['712020:example'] },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/user',
		query: {},
		body: { accountIds: ['712020:example'] },
		status: 204,
		headers: {},
	},
	'organizations.users': {
		invoke: () =>
			api.organizations.users({ organizationId: '12', start: 0, limit: 10 }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/user',
		query: { start: '0', limit: '10' },
		body: undefined,
		status: 200,
		headers: {},
	},
	'desks.removeOrganization': {
		invoke: () =>
			api.desks.removeOrganization({
				target,
				serviceDeskId: '12',
				body: { organizationId: 2 },
			}),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/organization',
		query: {},
		body: { organizationId: 2 },
		status: 204,
		headers: {},
	},
	'desks.addOrganization': {
		invoke: () =>
			api.desks.addOrganization({
				target,
				serviceDeskId: '12',
				body: { organizationId: 2 },
			}),
		method: 'POST',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/servicedesk/12/organization',
		query: {},
		body: { organizationId: 2 },
		status: 204,
		headers: {},
	},
	'organizations.propertyKeys': {
		invoke: () => api.organizations.propertyKeys({ organizationId: '12' }),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/property',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.property': {
		invoke: () =>
			api.organizations.property({
				organizationId: '12',
				propertyKey: 'billing',
			}),
		method: 'GET',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/property/billing',
		query: {},
		body: undefined,
		status: 200,
		headers: {},
	},
	'organizations.deleteProperty': {
		invoke: () =>
			api.organizations.deleteProperty({
				target,
				organizationId: '12',
				propertyKey: 'billing',
			}),
		method: 'DELETE',
		path: 'https://api.atlassian.com/ex/jira/12345678-1234-4234-8234-123456789012/rest/servicedeskapi/organization/12/property/billing',
		query: {},
		body: undefined,
		status: 204,
		headers: {},
	},
};
it.each(Object.keys(cases) as Name[])(
	'checks %s through createCorsair',
	async (name) => {
		const c = cases[name];
		expect(contracts[name].input.safeParse(examples[name].args).success).toBe(
			true,
		);
		const value = replies[name];
		const wire = mock().mockResolvedValueOnce(
			value === null
				? new Response(null, { status: c.status })
				: Response.json(value, { status: c.status }),
		);
		const result = await c.invoke();
		expect(result).toEqual(
			contracts[name].output.parse(value ?? { status: c.status }),
		);
		const [target, init] = wire.mock.calls.at(-1) ?? [];
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer first');
		expect(headers.get('X-ExperimentalApi')).toBe(
			name === 'sites.list' ? null : 'opt-in',
		);
		for (const [k, v] of Object.entries(c.headers))
			expect(headers.get(k)).toBe(v);
		const params = new URLSearchParams();
		for (const [k, v] of Object.entries(c.query))
			for (const val of [v].flat()) params.append(k, val);
		expect([...url.searchParams].sort()).toEqual([...params].sort());
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.body,
		);
	},
);
it('keeps status and retry delay without returning vendor errors or following redirects', async () => {
	const wire = mock();
	for (const status of [429, 302, 500]) {
		wire.mockResolvedValueOnce(
			Response.json(
				{ error: 'sensitive' },
				{
					status,
					headers: { 'Retry-After': '4', location: 'https://example.org/' },
				},
			),
		);
		const failed = await cases['customers.create']
			.invoke()
			.catch((e: unknown) => e);
		expect(failed).toBeInstanceOf(ApiError);
		expect(failed).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(failed)).not.toContain('sensitive');
	}
	expect(
		wire.mock.calls.filter(
			([url]) => String(url) === cases['customers.create'].path,
		),
	).toHaveLength(3);
});
it('rejects malformed results for every contract', () => {
	for (const op of Object.values(contracts)) {
		expect(op.output.safeParse({ invalid: true }).success).toBe(false);
		expect(op.input.safeParse({ unexpected: true }).success).toBe(false);
	}
});
it('sanitizes malformed JSON and transport failures', async () => {
	mock()
		.mockResolvedValueOnce(new Response('<sensitive>'))
		.mockRejectedValueOnce(new Error('sensitive'))
		.mockResolvedValueOnce(Response.json({ invalid: true }));
	for (let i = 0; i < 3; i++)
		await expect(cases['sites.list'].invoke()).rejects.toThrow(/response/);
});

it('refreshes a 401 response with a rotating grant', async () => {
	const wire = mock()
		.mockResolvedValueOnce(Response.json({}, { status: 401 }))
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'second',
				refresh_token: 'rotated',
				expires_in: 3600,
			}),
		)
		.mockResolvedValueOnce(Response.json(replies['desks.list']));
	await api.desks.list({});
	expect(wire.mock.calls[1]?.[0]).toBe(
		'https://auth.atlassian.com/oauth/token',
	);
	expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toMatchObject({
		grant_type: 'refresh_token',
		refresh_token: refreshToken,
	});
	expect(
		new Headers(wire.mock.calls[2]?.[1]?.headers).get('authorization'),
	).toBe('Bearer second');
	expect(await account.keys.get_refresh_token()).toBe('rotated');
});
it('keeps tokens isolated and allows discovery before selection', async () => {
	const wire = mock().mockResolvedValueOnce(
		Response.json(replies['sites.list']),
	);
	await expect(
		createCorsair({
			plugins: [jiraservicemanagement()],
		}).jiraservicemanagement.api.desks.list({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		app
			.withTenant('default', { accounts: { jiraservicemanagement: 'unknown' } })
			.jiraservicemanagement.api.desks.list({}),
	).rejects.toThrow();
	await account.keys.set_cloud_id('../invalid');
	try {
		await expect(api.desks.list({})).rejects.toThrow(/cloud ID/);
		await api.sites.list({});
		expect(wire).toHaveBeenCalledTimes(1);
	} finally {
		await account.keys.set_cloud_id('12345678-1234-4234-8234-123456789012');
	}
});

it('reads and deletes the dotted key from Jira’s organization properties response', async () => {
	const wire = mock()
		.mockResolvedValueOnce(Response.json(replies['organizations.propertyKeys']))
		.mockResolvedValueOnce(Response.json(replies['organizations.property']))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const { entityPropertyKeyBeans } = await api.organizations.propertyKeys({
		organizationId: 12,
	});
	const propertyKey = entityPropertyKeyBeans[0]!.key;
	expect(propertyKey).toBe('organization.attributes');
	const args = { organizationId: 12, propertyKey };
	await expect(api.organizations.property(args)).resolves.toMatchObject({
		key: propertyKey,
	});
	await expect(
		api.organizations.deleteProperty({ target, ...args }),
	).resolves.toEqual({
		status: 204,
	});
	expect(
		wire.mock.calls
			.slice(1)
			.map(([target, init]) => [
				new URL(String(target)).pathname.split('/').at(-1),
				init?.method,
			]),
	).toEqual([
		['organization.attributes', 'GET'],
		['organization.attributes', 'DELETE'],
	]);
});

it('encodes property names as one segment and rejects traversal or encoded separators', async () => {
	const wire = mock().mockResolvedValueOnce(
		Response.json({ key: 'billing:plan.v1', value: 'pro' }),
	);
	await api.organizations.property({
		organizationId: 12,
		propertyKey: 'billing:plan.v1',
	});
	expect(wire.mock.calls[0]?.[0]).toMatch(/\/property\/billing%3Aplan\.v1$/);
	for (const propertyKey of [
		'.',
		'..',
		'../billing',
		'%2e%2e',
		'a%2Fb',
		'a?b',
		'a#b',
	]) {
		const args = { organizationId: 12, propertyKey };
		await expect(api.organizations.property(args)).rejects.toThrow(
			/Invalid Jira/,
		);
		await expect(
			api.organizations.deleteProperty({ target, ...args }),
		).rejects.toThrow(/Invalid Jira/);
	}
	expect(wire).toHaveBeenCalledTimes(1);
});

const rotated = {
	access_token: 'second',
	refresh_token: 'rotated',
	expires_in: 3600,
};
it.each([
	'requests.create',
	'customers.create',
	'organizations.deleteProperty',
] as const)(
	'refreshes only the rejected %s request with the same site and payload',
	async (name) => {
		const c = cases[name];
		const wire = mock()
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(Response.json(rotated))
			.mockResolvedValueOnce(
				c.status === 204
					? new Response(null, { status: 204 })
					: Response.json(replies[name], { status: c.status }),
			);
		await c.invoke();
		expect(wire.mock.calls.map(([target]) => target)).toEqual([
			c.path,
			'https://auth.atlassian.com/oauth/token',
			c.path,
		]);
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual(['Bearer first', null, 'Bearer second']);
		expect(wire.mock.calls[2]?.[1]?.method).toBe(c.method);
		expect(wire.mock.calls[2]?.[1]?.body).toBe(wire.mock.calls[0]?.[1]?.body);
		expect(await account.keys.get_refresh_token()).toBe('rotated');
	},
);
it('stops after a second 401 on a write', async () => {
	const wire = mock()
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(Response.json(rotated))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(cases['requests.create'].invoke()).rejects.toMatchObject({
		status: 401,
	});
	expect(wire).toHaveBeenCalledTimes(3);
});
it('never refreshes or retries after an ambiguous write, rate limit or permission failure', async () => {
	const wire = mock()
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(new Response('private'))
		.mockResolvedValueOnce(Response.json({ invalid: true }))
		.mockResolvedValueOnce(new Response(null, { status: 403 }))
		.mockResolvedValueOnce(new Response(null, { status: 429 }))
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	for (let i = 1; i <= 6; i++) {
		await expect(cases['requests.create'].invoke()).rejects.toThrow(
			/Jira Service Management/,
		);
		expect(wire).toHaveBeenCalledTimes(i);
	}
	expect(
		wire.mock.calls.every(([url]) => url === cases['requests.create'].path),
	).toBe(true);
});

it('does not resubmit a refused write when the rotating grant is revoked', async () => {
	const wire = mock()
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_grant', error_description: 'private' },
				{ status: 400 },
			),
		);
	await expect(cases['requests.create'].invoke()).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire.mock.calls.map(([url]) => url)).toEqual([
		cases['requests.create'].path,
		'https://auth.atlassian.com/oauth/token',
	]);
});

it('does not treat a transport rejection as a Jira HTTP refusal', async () => {
	const transportError = new ApiError(
		{ url: '/', method: 'POST' },
		{
			url: '/',
			status: 401,
			statusText: 'private',
			ok: false,
			body: undefined,
		},
		'private',
		{ retryAfter: 7000 },
	);
	const wire = mock().mockRejectedValueOnce(transportError);
	const failure = await cases['requests.create']
		.invoke()
		.catch((error: Error) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({ status: 401, retryAfter: 7000 });
	expect(String(failure) + JSON.stringify(failure)).not.toContain('private');
	expect(wire).toHaveBeenCalledTimes(1);
});

it.each(['ABC', 'projectKey:ABC', 'projectId:10012', 'serviceDeskId:15'])(
	'addresses a desk by %s',
	async (serviceDeskId) => {
		const wire = mock().mockResolvedValueOnce(
			Response.json(replies['customers.list']),
		);
		await api.customers.list({ serviceDeskId });
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).pathname.endsWith(
				'/servicedesk/' + serviceDeskId + '/customer',
			),
		).toBe(true);
	},
);
it('keeps prefixed identifiers specific to service desk paths', () => {
	for (const serviceDeskId of [
		'projectId:ABC',
		'foo:15',
		'projectKey:../ABC',
		'projectKey:ABC/XYZ',
	]) {
		expect(
			contracts['desks.get'].input.safeParse({ serviceDeskId }).success,
		).toBe(false);
	}
	expect(
		contracts['requests.get'].input.safeParse({
			issueIdOrKey: 'projectKey:ABC',
		}).success,
	).toBe(false);
});

it('rejects a site switch during access token acquisition before dispatch', async () => {
	const wire = mock();
	const build = jiraservicemanagement({ authType: 'oauth_2' }).keyBuilder!;
	const previous = '12345678-1234-4234-8234-123456789012';
	const replacement = '87654321-4321-4321-8321-210987654321';
	const keys = {
		...account.keys,
		get_cloud_id: jest
			.fn()
			.mockResolvedValueOnce(previous)
			.mockResolvedValue(replacement),
		get_integration_credentials: async () => ({
			client_id: 'app',
			client_secret: 'fixture',
			redirect_url: null,
		}),
	};
	const ctx: Parameters<typeof build>[0] = {
		authType: 'oauth_2',
		options: { authType: 'oauth_2' },
		tenantId: 'default',
		keys,
	};
	await expect(build(ctx, 'endpoint')).rejects.toThrow(/connection changed/);
	expect(wire).not.toHaveBeenCalled();
});

it('does not refresh or replay a write after its selected site changes', async () => {
	const wire = mock()
		.mockImplementationOnce(async () => {
			await account.keys.set_cloud_id('87654321-4321-4321-8321-210987654321');
			return new Response(null, { status: 401 });
		})
		.mockResolvedValueOnce(Response.json(rotated))
		.mockResolvedValueOnce(
			Response.json(replies['customers.create'], { status: 201 }),
		);
	try {
		await expect(cases['customers.create'].invoke()).rejects.toThrow(
			/connection changed/,
		);
		expect(wire).toHaveBeenCalledTimes(1);
	} finally {
		await account.keys.set_cloud_id('12345678-1234-4234-8234-123456789012');
	}
});

it('does not replay a refused write with a replacement grant for the same site', async () => {
	const wire = mock().mockImplementationOnce(async () => {
		await account.keys.set_access_token('replacement');
		return new Response(null, { status: 401 });
	});
	await expect(cases['customers.create'].invoke()).rejects.toThrow(
		/connection changed|credentials changed|grant changed/i,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	expect(await account.keys.get_access_token()).toBe('replacement');
});

it('requires the approved account and site on all writes', () => {
	const writes = (Object.keys(cases) as Name[]).filter(
		(name) => cases[name].method !== 'GET',
	);
	expect(writes).toHaveLength(22);
	for (const name of writes) {
		const args = examples[name].args;
		if (!args || typeof args !== 'object') throw new Error(name);
		for (const invalid of [
			undefined,
			{ cloudId: target.cloudId },
			{ accountId: target.accountId },
			{ ...target, cloudId: 'invalid' },
		]) {
			expect(
				contracts[name].input.safeParse({ ...args, target: invalid }).success,
			).toBe(false);
		}
	}
});
it('refuses organization deletion on a different connection or site before dispatch', async () => {
	const wire = mock();
	for (const replacement of [
		{ ...target, accountId: 'other' },
		{ ...target, cloudId: '87654321-4321-4321-8321-210987654321' },
	]) {
		await expect(
			api.organizations.delete({ target: replacement, organizationId: 12 }),
		).rejects.toThrow(/write target/);
	}
	expect(wire).not.toHaveBeenCalled();
});

it('requires a verified same-grant rotation after a delayed 401 on a read', async () => {
	const reply = () => Response.json(replies['desks.list']);
	const wire = mock()
		.mockImplementationOnce(async () => {
			await cases['desks.list'].invoke();
			return new Response(null, { status: 401 });
		})
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(Response.json(rotated))
		.mockResolvedValueOnce(reply())
		.mockResolvedValueOnce(reply());
	const delayed = cases['desks.list'].invoke();
	// Earlier SDKs cannot verify which grant produced the new credential.
	if (!('saveManagedTokens' in account.keys)) {
		await expect(delayed).rejects.toThrow(/connection changed/);
		expect(wire).toHaveBeenCalledTimes(4);
		return;
	}
	await expect(delayed).resolves.toEqual(replies['desks.list']);
	expect(wire).toHaveBeenCalledTimes(5);
});

it('keeps the intended Jira site in a pending approval and blocks replay after a site switch', async () => {
	await db.schema
		.createTable('corsair_permissions')
		.ifNotExists()
		.addColumn('id', 'text', (c) => c.primaryKey())
		.addColumn('created_at', 'integer', (c) => c.notNull())
		.addColumn('updated_at', 'integer', (c) => c.notNull())
		.addColumn('token', 'text', (c) => c.notNull())
		.addColumn('plugin', 'text', (c) => c.notNull())
		.addColumn('endpoint', 'text', (c) => c.notNull())
		.addColumn('args', 'text', (c) => c.notNull())
		.addColumn('tenant_id', 'text', (c) => c.notNull())
		.addColumn('status', 'text', (c) => c.notNull())
		.addColumn('expires_at', 'text', (c) => c.notNull())
		.addColumn('error', 'text')
		.execute();
	const scoped = createCorsair({
		plugins: [jiraservicemanagement({ permissions: { mode: 'cautious' } })],
		multiTenancy: true,
		database: db,
		kek: Buffer.alloc(32, 3).toString('base64'),
	});
	const tenant = scoped.withTenant('default').jiraservicemanagement;
	const wire = mock();
	const args = { target, organizationId: 12 };
	jest.spyOn(console, 'log').mockImplementation(() => {});
	await tenant.keys.set_cloud_id(target.cloudId);
	try {
		await expect(tenant.api.organizations.delete(args)).rejects.toMatchObject({
			reason: 'pending',
		});
		const pending = await db
			.selectFrom('corsair_permissions')
			.select(['id', 'args', 'token'])
			.executeTakeFirstOrThrow();
		expect(JSON.parse(pending.args)).toEqual(args);
		await tenant.keys.set_cloud_id('87654321-4321-4321-8321-210987654321');
		await db
			.updateTable('corsair_permissions')
			.set({ status: 'approved' })
			.where('id', '=', pending.id)
			.execute();
		const replay = await executePermission(scoped, pending.token);
		expect(replay.error).toMatch(/write target/);
		expect(wire).not.toHaveBeenCalled();
	} finally {
		await tenant.keys.set_cloud_id(target.cloudId);
	}
});
