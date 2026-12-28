import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestAuth } from '../client';
import { call, writeTarget } from '../client';
import type { JiraServiceManagementContext } from '../index';
import { inputError } from './input-error';

const text = z.string().trim().min(1);
const segment = z.string().regex(/^[A-Za-z0-9_-]+$/);
const deskIdentifier = z
	.string()
	.regex(
		/^(?:(?:projectKey:)?[A-Za-z0-9_-]+|(?:projectId|serviceDeskId):\d+)$/,
	);
// Organization property keys may be namespaced (e.g. organization.attributes).
// Accept a single segment only, including when the URL is normalized.
const propertyKey = z.string().regex(/^(?!\.{1,2}$)[A-Za-z0-9_.:-]+$/);
const digits = z.string().regex(/^\d+$/);
const id = z.union([z.int().nonnegative(), digits]);
const named = z.looseObject({ id, name: z.string().nullish() });
const user = z.looseObject({
	accountId: text,
	displayName: z.string().nullish(),
	active: z.boolean().nullish(),
});
const comment = z.looseObject({
	id,
	body: z.string().nullish(),
	public: z.boolean().nullish(),
	author: user.nullish(),
});
const request = z.looseObject({
	issueId: id,
	issueKey: text,
	summary: z.string().nullish(),
	requestTypeId: id.nullish(),
	serviceDeskId: id.nullish(),
	currentStatus: z.looseObject({ status: z.string() }).nullish(),
});
const attachment = z.looseObject({
	filename: z.string(),
	mimeType: z.string().nullish(),
	size: id.nullish(),
});
const feedback = z.looseObject({
	type: z.literal('csat'),
	rating: id,
	comment: z.looseObject({ body: z.string() }).nullish(),
});
const approval = named.extend({
	finalDecision: z.string().nullish(),
	canAnswerApproval: z.boolean().nullish(),
});
const sla = z.looseObject({
	name: z.string(),
	id: id.nullish(),
	completedCycles: z.array(z.looseObject({})).nullish(),
});
const desk = z.looseObject({
	id,
	projectId: id.nullish(),
	projectName: z.string().nullish(),
	projectKey: z.string().nullish(),
});
const type = named.extend({
	serviceDeskId: id.nullish(),
	description: z.string().nullish(),
});
const queue = named.extend({
	jql: z.string().nullish(),
	issueCount: id.nullish(),
});
const accounts = z.strictObject({ accountIds: z.array(text).min(1) });
const customer = z.strictObject({ email: z.email(), displayName: text });
const additionalComment = z.strictObject({ body: text }).optional();
function page<T extends z.ZodType>(value: T) {
	return z.looseObject({
		values: z.array(value),
		isLastPage: z.boolean(),
		start: id,
		limit: id,
		size: id,
		_links: z
			.looseObject({ next: z.string().nullish(), prev: z.string().nullish() })
			.nullish(),
	});
}

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (auth: RequestAuth, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		JiraServiceManagementContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw inputError('Jira Service Management', input, parsed.error);
		const result = output.safeParse(await run(ctx, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid Jira Service Management response. Check the account before resubmitting a change.',
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'sites.list': operation(
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: text,
				name: text,
				url: z.url(),
				scopes: z.array(z.string()),
			}),
		),
		'Find accessible cloud sites and their granted scopes before selecting a cloud ID.',
		(key, _args) => call(key, '/oauth/token/accessible-resources'),
		'read',
	),
	'desks.list': operation(
		z.strictObject({
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(desk),
		'Get service desks. Requires read:servicedesk-request.',
		(key, query) => call(key, `/servicedesk`, { query }),
		'read',
	),
	'desks.get': operation(
		z.strictObject({ serviceDeskId: deskIdentifier }),
		desk,
		'Get service desk by id. Requires read:servicedesk-request.',
		(key, { serviceDeskId }) => call(key, `/servicedesk/${serviceDeskId}`),
		'read',
	),
	'customers.list': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			query: text.optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(user),
		'Get customers. Requires manage:servicedesk-customer.',
		(key, { serviceDeskId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/customer`, { query }),
		'read',
	),
	'customers.create': operation(
		z.strictObject({
			target: writeTarget,
			strictConflictStatusCode: z.boolean().optional(),
			body: customer,
		}),
		user,
		'Create customer. Requires manage:servicedesk-customer.',
		(key, { target, body, ...query }) =>
			call(key, `/customer`, { target, method: 'POST', query, body }),
		'destructive',
	),
	'customers.invite': operation(
		z.strictObject({
			target: writeTarget,
			serviceDeskId: deskIdentifier,
			strictConflictStatusCode: z.boolean().optional(),
			body: customer,
		}),
		user,
		'Invite customer. Requires manage:servicedesk-customer.',
		(key, { target, serviceDeskId, body, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/customer/invite`, {
				target,
				method: 'POST',
				query,
				body,
			}),
		'destructive',
	),
	'customers.remove': operation(
		z.strictObject({
			target: writeTarget,
			serviceDeskId: deskIdentifier,
			body: accounts,
		}),
		z.object({ status: z.literal(204) }),
		'Remove customers. Requires manage:servicedesk-customer.',
		(key, { target, serviceDeskId, body }) =>
			call(key, `/servicedesk/${serviceDeskId}/customer`, {
				target,
				method: 'DELETE',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'customers.add': operation(
		z.strictObject({
			target: writeTarget,
			serviceDeskId: deskIdentifier,
			body: accounts,
		}),
		z.object({ status: z.literal(204) }),
		'Add customers. Requires manage:servicedesk-customer.',
		(key, { target, serviceDeskId, body }) =>
			call(key, `/servicedesk/${serviceDeskId}/customer`, {
				target,
				method: 'POST',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'queues.list': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			includeCount: z.boolean().optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(queue),
		'Get queues. Requires read:jira-work.',
		(key, { serviceDeskId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/queue`, { query }),
		'read',
	),
	'queues.get': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			queueId: id,
			includeCount: z.boolean().optional(),
		}),
		queue,
		'Get queue. Requires read:jira-work.',
		(key, { serviceDeskId, queueId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/queue/${queueId}`, { query }),
		'read',
	),
	'queues.issues': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			queueId: id,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(
			z.looseObject({
				id,
				key: text,
				// Each Jira site defines its own issue fields and their nested values.
				fields: z.record(z.string(), z.unknown()).nullish(),
			}),
		),
		'Get issues in queue. Requires read:jira-work.',
		(key, { serviceDeskId, queueId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/queue/${queueId}/issue`, {
				query,
			}),
		'read',
	),
	'requestTypes.list': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			groupId: z.int().positive().optional(),
			expand: z.array(text).min(1).optional(),
			searchQuery: text.optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			includeHiddenRequestTypesInSearch: z.boolean().optional(),
			restrictionStatus: text.optional(),
		}),
		page(type),
		'Get request types. Requires read:servicedesk-request.',
		(key, { serviceDeskId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/requesttype`, { query }),
		'read',
	),
	'requestTypes.search': operation(
		z.strictObject({
			searchQuery: text.optional(),
			serviceDeskId: z.array(text).min(1).optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			expand: z.array(text).min(1).optional(),
			includeHiddenRequestTypesInSearch: z.boolean().optional(),
			restrictionStatus: text.optional(),
		}),
		page(type),
		'Get all request types. Requires read:servicedesk-request.',
		(key, query) => call(key, `/requesttype`, { query }),
		'read',
	),
	'requestTypes.get': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			requestTypeId: id,
			expand: z.array(text).min(1).optional(),
		}),
		type,
		'Get request type by id. Requires read:servicedesk-request.',
		(key, { serviceDeskId, requestTypeId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/requesttype/${requestTypeId}`, {
				query,
			}),
		'read',
	),
	'requestTypes.groups': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(named),
		'Get request type groups. Requires read:servicedesk-request.',
		(key, { serviceDeskId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/requesttypegroup`, { query }),
		'read',
	),
	'requestTypes.fields': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			requestTypeId: id,
			expand: z.array(text).min(1).optional(),
		}),
		z.looseObject({
			requestTypeFields: z.array(
				z.looseObject({ fieldId: text, required: z.boolean().nullish() }),
			),
			canRaiseOnBehalfOf: z.boolean().nullish(),
			canAddRequestParticipants: z.boolean().nullish(),
		}),
		'Get request type fields. Requires read:servicedesk-request.',
		(key, { serviceDeskId, requestTypeId, ...query }) =>
			call(
				key,
				`/servicedesk/${serviceDeskId}/requesttype/${requestTypeId}/field`,
				{ query },
			),
		'read',
	),
	'requests.list': operation(
		z.strictObject({
			searchTerm: text.optional(),
			requestOwnership: z.array(text).min(1).optional(),
			requestStatus: text.optional(),
			approvalStatus: text.optional(),
			organizationId: z.int().positive().optional(),
			serviceDeskId: z.int().positive().optional(),
			serviceDeskIds: z.array(text).min(1).optional(),
			requestTypeId: z.int().positive().optional(),
			expand: z.array(text).min(1).optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(request),
		'Get customer requests. Requires read:servicedesk-request.',
		(key, query) => call(key, `/request`, { query }),
		'read',
	),
	'requests.get': operation(
		z.strictObject({
			issueIdOrKey: segment,
			expand: z.array(text).min(1).optional(),
		}),
		request,
		'Get customer request by id or key. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}`, { query }),
		'read',
	),
	'requests.create': operation(
		z.strictObject({
			target: writeTarget,
			body: z.strictObject({
				serviceDeskId: digits,
				requestTypeId: digits,
				requestFieldValues: z.record(text, z.json()),
				requestParticipants: z.array(text).optional(),
				raiseOnBehalfOf: text.optional(),
				form: z.strictObject({ answers: z.record(text, z.json()) }).optional(),
				isAdfRequest: z.boolean().optional(),
			}),
		}),
		request,
		'Create customer request. Requires write:servicedesk-request.',
		(key, { target, body }) =>
			call(key, `/request`, { target, method: 'POST', body }),
		'destructive',
	),
	'comments.list': operation(
		z.strictObject({
			issueIdOrKey: segment,
			public: z.boolean().optional(),
			internal: z.boolean().optional(),
			expand: z.array(text).min(1).optional(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(comment),
		'Get request comments. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/comment`, { query }),
		'read',
	),
	'comments.get': operation(
		z.strictObject({
			issueIdOrKey: segment,
			commentId: id,
			expand: z.array(text).min(1).optional(),
		}),
		comment,
		'Get request comment by id. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, commentId, ...query }) =>
			call(key, `/request/${issueIdOrKey}/comment/${commentId}`, { query }),
		'read',
	),
	'comments.create': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			body: z.strictObject({ body: text, public: z.boolean() }),
		}),
		comment,
		'Create request comment. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, body }) =>
			call(key, `/request/${issueIdOrKey}/comment`, {
				target,
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'participants.list': operation(
		z.strictObject({
			issueIdOrKey: segment,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(user),
		'Get request participants. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/participant`, { query }),
		'read',
	),
	'participants.add': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			body: accounts,
		}),
		page(user),
		'Add request participants. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, body }) =>
			call(key, `/request/${issueIdOrKey}/participant`, {
				target,
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'participants.remove': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			body: accounts,
		}),
		page(user),
		'Remove request participants. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, body }) =>
			call(key, `/request/${issueIdOrKey}/participant`, {
				target,
				method: 'DELETE',
				body,
			}),
		'destructive',
	),
	'attachments.list': operation(
		z.strictObject({
			issueIdOrKey: segment,
			start: z.int().nonnegative(),
			limit: z.int().positive(),
		}),
		page(attachment),
		'Get attachments for request. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/attachment`, { query }),
		'read',
	),
	'attachments.add': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			body: z.strictObject({
				temporaryAttachmentIds: z.array(text).min(1),
				public: z.boolean(),
				additionalComment,
			}),
		}),
		z.looseObject({
			comment: comment.nullish(),
			attachments: page(attachment),
		}),
		'Create comment with attachment. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, body }) =>
			call(key, `/request/${issueIdOrKey}/attachment`, {
				target,
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'approvals.list': operation(
		z.strictObject({
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			issueIdOrKey: segment,
		}),
		page(approval),
		'Get approvals. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/approval`, { query }),
		'read',
	),
	'approvals.get': operation(
		z.strictObject({ issueIdOrKey: segment, approvalId: id }),
		approval,
		'Get approval by id. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, approvalId }) =>
			call(key, `/request/${issueIdOrKey}/approval/${approvalId}`),
		'read',
	),
	'approvals.answer': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			approvalId: id,
			body: z.strictObject({ decision: z.enum(['approve', 'decline']) }),
		}),
		approval,
		'Answer approval. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, approvalId, body }) =>
			call(key, `/request/${issueIdOrKey}/approval/${approvalId}`, {
				target,
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'notifications.get': operation(
		z.strictObject({ issueIdOrKey: segment }),
		z.looseObject({ subscribed: z.boolean() }),
		'Get subscription status. Requires read:servicedesk-request.',
		(key, { issueIdOrKey }) =>
			call(key, `/request/${issueIdOrKey}/notification`),
		'read',
	),
	'notifications.subscribe': operation(
		z.strictObject({ target: writeTarget, issueIdOrKey: segment }),
		z.object({ status: z.literal(204) }),
		'Subscribe. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey }) =>
			call(key, `/request/${issueIdOrKey}/notification`, {
				target,
				method: 'PUT',
				emptyStatus: 204,
			}),
		'write',
	),
	'notifications.unsubscribe': operation(
		z.strictObject({ target: writeTarget, issueIdOrKey: segment }),
		z.object({ status: z.literal(204) }),
		'Unsubscribe. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey }) =>
			call(key, `/request/${issueIdOrKey}/notification`, {
				target,
				method: 'DELETE',
				emptyStatus: 204,
			}),
		'write',
	),
	'sla.list': operation(
		z.strictObject({
			issueIdOrKey: segment,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(sla),
		'Get sla information. Requires read:jira-work.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/sla`, { query }),
		'read',
	),
	'sla.get': operation(
		z.strictObject({ issueIdOrKey: segment, slaMetricId: id }),
		sla,
		'Get sla information by id. Requires read:jira-work.',
		(key, { issueIdOrKey, slaMetricId }) =>
			call(key, `/request/${issueIdOrKey}/sla/${slaMetricId}`),
		'read',
	),
	'requests.statusHistory': operation(
		z.strictObject({
			issueIdOrKey: segment,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(z.looseObject({ status: z.string() })),
		'Get customer request status. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/status`, { query }),
		'read',
	),
	'transitions.list': operation(
		z.strictObject({
			issueIdOrKey: segment,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(named),
		'Get customer transitions. Requires read:servicedesk-request.',
		(key, { issueIdOrKey, ...query }) =>
			call(key, `/request/${issueIdOrKey}/transition`, { query }),
		'read',
	),
	'transitions.perform': operation(
		z.strictObject({
			target: writeTarget,
			issueIdOrKey: segment,
			body: z.strictObject({ id: digits, additionalComment }),
		}),
		z.object({ status: z.literal(204) }),
		'Perform customer transition. Requires write:servicedesk-request.',
		(key, { target, issueIdOrKey, body }) =>
			call(key, `/request/${issueIdOrKey}/transition`, {
				target,
				method: 'POST',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'feedback.get': operation(
		z.strictObject({ requestIdOrKey: segment }),
		feedback,
		'Get feedback. Requires read:servicedesk-request.',
		(key, { requestIdOrKey }) =>
			call(key, `/request/${requestIdOrKey}/feedback`),
		'read',
	),
	'feedback.submit': operation(
		z.strictObject({
			target: writeTarget,
			requestIdOrKey: segment,
			body: z.strictObject({
				type: z.literal('csat'),
				rating: z.int().min(1).max(5),
				comment: additionalComment,
			}),
		}),
		feedback,
		'Post feedback. Requires write:servicedesk-request.',
		(key, { target, requestIdOrKey, body }) =>
			call(key, `/request/${requestIdOrKey}/feedback`, {
				target,
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'feedback.delete': operation(
		z.strictObject({ target: writeTarget, requestIdOrKey: segment }),
		z.object({ status: z.literal(204) }),
		'Delete feedback. Requires write:servicedesk-request.',
		(key, { target, requestIdOrKey }) =>
			call(key, `/request/${requestIdOrKey}/feedback`, {
				target,
				method: 'DELETE',
				emptyStatus: 204,
			}),
		'destructive',
	),
	'knowledgeBase.search': operation(
		z.strictObject({
			query: text,
			highlight: z.boolean(),
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			cursor: text.optional(),
			prev: z.boolean().optional(),
		}),
		page(z.looseObject({ title: z.string(), excerpt: z.string().nullish() })),
		'Get articles. Requires read:servicedesk-request.',
		(key, query) => call(key, `/knowledgebase/article`, { query }),
		'read',
	),
	'organizations.list': operation(
		z.strictObject({
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			accountId: text.optional(),
		}),
		page(named),
		'Get organizations. Requires manage:servicedesk-customer.',
		(key, query) => call(key, `/organization`, { query }),
		'read',
	),
	'desks.organizations': operation(
		z.strictObject({
			serviceDeskId: deskIdentifier,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
			accountId: text.optional(),
		}),
		page(named),
		'Get organizations. Requires manage:servicedesk-customer.',
		(key, { serviceDeskId, ...query }) =>
			call(key, `/servicedesk/${serviceDeskId}/organization`, { query }),
		'read',
	),
	'organizations.create': operation(
		z.strictObject({
			target: writeTarget,
			body: z.strictObject({ name: text }),
		}),
		named,
		'Create organization. Requires manage:servicedesk-customer.',
		(key, { target, body }) =>
			call(key, `/organization`, { target, method: 'POST', body }),
		'write',
	),
	'organizations.delete': operation(
		z.strictObject({ target: writeTarget, organizationId: id }),
		z.object({ status: z.literal(204) }),
		'Delete organization. Requires manage:servicedesk-customer.',
		(key, { target, organizationId }) =>
			call(key, `/organization/${organizationId}`, {
				target,
				method: 'DELETE',
				emptyStatus: 204,
			}),
		'destructive',
	),
	'organizations.get': operation(
		z.strictObject({ organizationId: id }),
		named,
		'Get organization. Requires manage:servicedesk-customer.',
		(key, { organizationId }) => call(key, `/organization/${organizationId}`),
		'read',
	),
	'organizations.removeUsers': operation(
		z.strictObject({ target: writeTarget, organizationId: id, body: accounts }),
		z.object({ status: z.literal(204) }),
		'Remove users from organization. Requires manage:servicedesk-customer.',
		(key, { target, organizationId, body }) =>
			call(key, `/organization/${organizationId}/user`, {
				target,
				method: 'DELETE',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'organizations.addUsers': operation(
		z.strictObject({ target: writeTarget, organizationId: id, body: accounts }),
		z.object({ status: z.literal(204) }),
		'Add users to organization. Requires manage:servicedesk-customer.',
		(key, { target, organizationId, body }) =>
			call(key, `/organization/${organizationId}/user`, {
				target,
				method: 'POST',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'organizations.users': operation(
		z.strictObject({
			organizationId: id,
			start: z.int().nonnegative().optional(),
			limit: z.int().positive().optional(),
		}),
		page(user),
		'Get users in organization. Requires manage:servicedesk-customer.',
		(key, { organizationId, ...query }) =>
			call(key, `/organization/${organizationId}/user`, { query }),
		'read',
	),
	'desks.removeOrganization': operation(
		z.strictObject({
			target: writeTarget,
			serviceDeskId: deskIdentifier,
			body: z.strictObject({ organizationId: z.int().positive() }),
		}),
		z.object({ status: z.literal(204) }),
		'Remove organization. Requires manage:servicedesk-customer.',
		(key, { target, serviceDeskId, body }) =>
			call(key, `/servicedesk/${serviceDeskId}/organization`, {
				target,
				method: 'DELETE',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'desks.addOrganization': operation(
		z.strictObject({
			target: writeTarget,
			serviceDeskId: deskIdentifier,
			body: z.strictObject({ organizationId: z.int().positive() }),
		}),
		z.object({ status: z.literal(204) }),
		'Add organization. Requires manage:servicedesk-customer.',
		(key, { target, serviceDeskId, body }) =>
			call(key, `/servicedesk/${serviceDeskId}/organization`, {
				target,
				method: 'POST',
				body,
				emptyStatus: 204,
			}),
		'destructive',
	),
	'organizations.propertyKeys': operation(
		z.strictObject({ organizationId: id }),
		z.looseObject({
			entityPropertyKeyBeans: z.array(z.looseObject({ key: text })),
		}),
		'Get properties keys. Requires manage:servicedesk-customer.',
		(key, { organizationId }) =>
			call(key, `/organization/${organizationId}/property`),
		'read',
	),
	'organizations.property': operation(
		z.strictObject({ organizationId: id, propertyKey }),
		z.looseObject({ key: text, value: z.json() }),
		'Get property. Requires manage:servicedesk-customer.',
		(key, { organizationId, propertyKey }) =>
			call(
				key,
				`/organization/${organizationId}/property/${encodeURIComponent(propertyKey)}`,
			),
		'read',
	),
	'organizations.deleteProperty': operation(
		z.strictObject({ target: writeTarget, organizationId: id, propertyKey }),
		z.object({ status: z.literal(204) }),
		'Delete property. Requires manage:servicedesk-customer.',
		(key, { target, organizationId, propertyKey }) =>
			call(
				key,
				`/organization/${organizationId}/property/${encodeURIComponent(propertyKey)}`,
				{
					target,
					method: 'DELETE',
					emptyStatus: 204,
				},
			),
		'destructive',
	),
};
export const jiraservicemanagementEndpoints = {
	sites: { list: operations['sites.list'].endpoint },
	desks: {
		list: operations['desks.list'].endpoint,
		get: operations['desks.get'].endpoint,
		organizations: operations['desks.organizations'].endpoint,
		removeOrganization: operations['desks.removeOrganization'].endpoint,
		addOrganization: operations['desks.addOrganization'].endpoint,
	},
	customers: {
		list: operations['customers.list'].endpoint,
		create: operations['customers.create'].endpoint,
		invite: operations['customers.invite'].endpoint,
		remove: operations['customers.remove'].endpoint,
		add: operations['customers.add'].endpoint,
	},
	queues: {
		list: operations['queues.list'].endpoint,
		get: operations['queues.get'].endpoint,
		issues: operations['queues.issues'].endpoint,
	},
	requestTypes: {
		list: operations['requestTypes.list'].endpoint,
		search: operations['requestTypes.search'].endpoint,
		get: operations['requestTypes.get'].endpoint,
		groups: operations['requestTypes.groups'].endpoint,
		fields: operations['requestTypes.fields'].endpoint,
	},
	requests: {
		list: operations['requests.list'].endpoint,
		get: operations['requests.get'].endpoint,
		create: operations['requests.create'].endpoint,
		statusHistory: operations['requests.statusHistory'].endpoint,
	},
	comments: {
		list: operations['comments.list'].endpoint,
		get: operations['comments.get'].endpoint,
		create: operations['comments.create'].endpoint,
	},
	participants: {
		list: operations['participants.list'].endpoint,
		add: operations['participants.add'].endpoint,
		remove: operations['participants.remove'].endpoint,
	},
	attachments: {
		list: operations['attachments.list'].endpoint,
		add: operations['attachments.add'].endpoint,
	},
	approvals: {
		list: operations['approvals.list'].endpoint,
		get: operations['approvals.get'].endpoint,
		answer: operations['approvals.answer'].endpoint,
	},
	notifications: {
		get: operations['notifications.get'].endpoint,
		subscribe: operations['notifications.subscribe'].endpoint,
		unsubscribe: operations['notifications.unsubscribe'].endpoint,
	},
	sla: {
		list: operations['sla.list'].endpoint,
		get: operations['sla.get'].endpoint,
	},
	transitions: {
		list: operations['transitions.list'].endpoint,
		perform: operations['transitions.perform'].endpoint,
	},
	feedback: {
		get: operations['feedback.get'].endpoint,
		submit: operations['feedback.submit'].endpoint,
		delete: operations['feedback.delete'].endpoint,
	},
	knowledgeBase: { search: operations['knowledgeBase.search'].endpoint },
	organizations: {
		list: operations['organizations.list'].endpoint,
		create: operations['organizations.create'].endpoint,
		delete: operations['organizations.delete'].endpoint,
		get: operations['organizations.get'].endpoint,
		removeUsers: operations['organizations.removeUsers'].endpoint,
		addUsers: operations['organizations.addUsers'].endpoint,
		users: operations['organizations.users'].endpoint,
		propertyKeys: operations['organizations.propertyKeys'].endpoint,
		property: operations['organizations.property'].endpoint,
		deleteProperty: operations['organizations.deleteProperty'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const jiraservicemanagementEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const jiraservicemanagementEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const jiraservicemanagementEndpointInputSchemas = project('input');
export const jiraservicemanagementEndpointOutputSchemas = project('output');
