import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { MailSlurpContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		MailSlurpContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid MailSlurp ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid MailSlurp ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const uuid = z.uuid();
const filter = z.string().trim().min(1);
const paging = {
	page: z.int().nonnegative().optional(),
	size: z.int().positive().max(100).optional(),
	sort: z.enum(['ASC', 'DESC']).optional(),
	since: z.iso.datetime({ offset: true }).optional(),
	before: z.iso.datetime({ offset: true }).optional(),
};
const count = z.object({ totalElements: z.int().nonnegative() });
const page = count.extend({
	totalPages: z.int().nonnegative(),
	number: z.int().nullish(),
	size: z.int().nullish(),
	last: z.boolean().nullish(),
});
const inbox = z.object({
	id: uuid,
	emailAddress: z.string().min(1),
	name: z.string().nullish(),
	createdAt: z.string(),
	virtualInbox: z.boolean().nullish(),
	inboxType: z.string().nullish(),
	expiresAt: z.string().nullish(),
});
const email = z.object({
	id: uuid,
	inboxId: uuid,
	read: z.boolean(),
	subject: z.string().nullish(),
	createdAt: z.string(),
	attachments: z.array(z.string().nullable()).nullish(),
});
const message = z.strictObject({ emailId: uuid });
const lines = z.object({ lines: z.array(z.string()), body: z.string() });

const operations = {
	'inboxes.count': operation(
		'inboxes.count',
		'GET',
		'/inboxes/count',
		z.strictObject({}),
		count,
		'Check how many inboxes belong to this account.',
	),
	'inboxes.list': operation(
		'inboxes.list',
		'GET',
		'/inboxes/paginated',
		z.strictObject({
			...paging,
			favourite: z.boolean().optional(),
			search: filter.optional(),
			tag: filter.optional(),
			teamAccess: z.boolean().optional(),
			domainId: uuid.optional(),
		}),
		page.extend({ content: z.array(inbox) }),
		'Find inboxes by tag, search text or domain using zero-based pages.',
	),
	'inboxes.get': operation(
		'inboxes.get',
		'GET',
		'/inboxes/{inboxId}',
		z.strictObject({ inboxId: uuid }),
		inbox,
		'Check the address and status of a test inbox.',
	),
	'inboxes.countEmails': operation(
		'inboxes.countEmails',
		'GET',
		'/inboxes/{inboxId}/emails/count',
		z.strictObject({ inboxId: uuid }),
		count,
		'Count messages in one inbox.',
	),
	'emails.unreadCount': operation(
		'emails.unreadCount',
		'GET',
		'/emails/unreadCount',
		z.strictObject({ inboxId: uuid.optional() }),
		z.object({ count: z.int().nonnegative() }),
		'Count unread messages across the account or in one inbox.',
	),
	'emails.list': operation(
		'emails.list',
		'GET',
		'/emails',
		z.strictObject({
			...paging,
			inboxId: uuid.optional(),
			unreadOnly: z.boolean().optional(),
			searchFilter: filter.optional(),
			plusAddressId: uuid.optional(),
			favourited: z.boolean().optional(),
		}),
		page.extend({ content: z.array(email) }),
		'Search email summaries by inbox, date or text with zero-based pagination.',
	),
	'emails.get': operation(
		'emails.get',
		'GET',
		'/emails/{emailId}',
		message,
		email.extend({
			body: z.string().nullish(),
			from: z.string().nullish(),
			to: z.array(z.string().nullable()),
			contentType: z.string().nullish(),
		}),
		'Read parsed message content. This may mark the message as read.',
	),
	'emails.textLines': operation(
		'emails.textLines',
		'GET',
		'/emails/{emailId}/textLines',
		z.strictObject({
			emailId: uuid,
			decodeHtmlEntities: z.boolean().optional(),
			lineSeparator: z.string().optional(),
		}),
		lines,
		'Read email text as separate lines.',
	),
	'emails.queryHtml': operation(
		'emails.queryHtml',
		'GET',
		'/emails/{emailId}/htmlQuery',
		z.strictObject({ emailId: uuid, htmlSelector: filter }),
		lines,
		'Check rendered HTML content with a CSS selector.',
	),
	'emails.listAttachments': operation(
		'emails.listAttachments',
		'GET',
		'/emails/{emailId}/attachments',
		message,
		z.array(
			z.object({
				id: filter,
				contentType: z.string(),
				name: z.string(),
				contentLength: z.number(),
			}),
		),
		'Inspect attachment IDs, content types and sizes without downloading files.',
	),
};
export const mailslurpEndpoints = {
	inboxes: {
		count: operations['inboxes.count'].endpoint,
		list: operations['inboxes.list'].endpoint,
		get: operations['inboxes.get'].endpoint,
		countEmails: operations['inboxes.countEmails'].endpoint,
	},
	emails: {
		unreadCount: operations['emails.unreadCount'].endpoint,
		list: operations['emails.list'].endpoint,
		get: operations['emails.get'].endpoint,
		textLines: operations['emails.textLines'].endpoint,
		queryHtml: operations['emails.queryHtml'].endpoint,
		listAttachments: operations['emails.listAttachments'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const mailslurpEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const mailslurpEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const mailslurpEndpointInputSchemas = project('input');
export const mailslurpEndpointOutputSchemas = project('output');
