import { z } from 'zod';
import type { HelpdeskContext } from '..';
import { helpdeskCall } from '../client';
import {
	cursor,
	empty,
	EndpointInputSchemas as inputs,
	EndpointOutputSchemas as outputs,
} from './types';

const ID = z.string().min(1);
const named = z.object({ ID, name: z.string() });
const namedWithStatus = named.extend({ status: z.string() });
const ticket = z.object({
	ID: cursor.shape.ID,
	createdAt: cursor.shape.value,
	shortID: z.string(),
	status: z.string(),
	priority: z.number().int(),
});

async function read<T>(
	ctx: HelpdeskContext,
	path: string,
	schema: z.ZodType<T>,
	query?: Record<string, string>,
) {
	const parsed = schema.safeParse(
		await helpdeskCall({
			key: ctx.key,
			method: 'GET',
			url: '/v1/' + path,
			query,
		}),
	);
	if (!parsed.success) throw new Error('Invalid HelpDesk response');
	return parsed.data;
}

function list<T, U>(
	schema: z.ZodType<T>,
	path: string,
	output: z.ZodType<U>,
	project: (rows: T[]) => U,
) {
	return async (ctx: HelpdeskContext, input: Record<string, never>) => {
		empty.parse(input);
		const rows = await read(ctx, path, z.array(schema));
		return output.parse(project(rows));
	};
}

const asNamedWithStatus = ({
	ID: id,
	name,
	status,
}: z.infer<typeof namedWithStatus>) => ({ id, name, status });
const asNamed = ({ ID: id, name }: z.infer<typeof named>) => ({ id, name });
export const helpdeskEndpointsNested = {
	agents: {
		list: list(namedWithStatus, 'agents', outputs['agents.list'], (rows) => ({
			agents: rows.map(asNamedWithStatus),
		})),
		get: async (ctx: HelpdeskContext, input: { id: string }) => {
			const { id } = inputs['agents.get'].parse(input);
			return outputs['agents.get'].parse(
				asNamedWithStatus(await read(ctx, 'agents/' + id, namedWithStatus)),
			);
		},
	},
	responses: {
		list: list(
			z.object({ ID, shortcuts: z.array(z.string()) }),
			'cannedResponses',
			outputs['responses.list'],
			(rows) => ({
				responses: rows.map(({ ID: id, shortcuts }) => ({ id, shortcuts })),
			}),
		),
	},
	fields: {
		list: list(
			z.object({
				ID,
				displayName: z.string(),
				type: z.string(),
				status: z.string(),
			}),
			'customFields',
			outputs['fields.list'],
			(rows) => ({
				fields: rows.map(({ ID: id, displayName: name, type, status }) => ({
					id,
					name,
					type,
					status,
				})),
			}),
		),
	},
	domains: {
		list: list(
			namedWithStatus,
			'emailDomains',
			outputs['domains.list'],
			(rows) => ({
				domains: rows.map(asNamedWithStatus),
			}),
		),
	},
	licenses: {
		list: list(
			z.object({ ID: z.number().int() }),
			'licenses',
			outputs['licenses.list'],
			(rows) => ({ licenses: rows.map((row) => ({ id: String(row.ID) })) }),
		),
	},
	addresses: {
		list: list(
			z.object({ ID, email: z.string(), verified: z.boolean() }),
			'replyAddresses',
			outputs['addresses.list'],
			(rows) => ({
				addresses: rows.map(({ ID: id, email, verified }) => ({
					id,
					email,
					verified,
				})),
			}),
		),
	},
	rules: {
		list: list(
			named.extend({ active: z.boolean() }),
			'rules',
			outputs['rules.list'],
			(rows) => ({
				rules: rows.map(({ ID: id, name, active }) => ({ id, name, active })),
			}),
		),
	},
	subscriptions: {
		list: list(
			z.object({ subscriptionID: ID, state: z.string(), planCode: z.string() }),
			'subscriptions',
			outputs['subscriptions.list'],
			(rows) => ({
				subscriptions: rows.map(
					({ subscriptionID: id, state, planCode: plan }) => ({
						id,
						state,
						plan,
					}),
				),
			}),
		),
	},
	teams: {
		list: list(named, 'teams', outputs['teams.list'], (rows) => ({
			teams: rows.map(asNamed),
		})),
	},
	tickets: {
		list: async (
			ctx: HelpdeskContext,
			input: z.input<(typeof inputs)['tickets.list']>,
		) => {
			const {
				limit = 20,
				status,
				priority,
				next,
			} = inputs['tickets.list'].parse(input);
			const query: Record<string, string> = {
				pageSize: String(limit),
				sortBy: 'createdAt',
				order: 'desc',
			};
			if (status) query.status = status;
			if (priority !== undefined) query.priority = String(priority);
			if (next) {
				query['next.ID'] = next.ID;
				query['next.value'] = next.value;
			}
			const rows = await read(ctx, 'tickets', z.array(ticket), query);
			const last = rows.at(-1);
			return outputs['tickets.list'].parse({
				tickets: rows.map(
					({ ID: id, shortID: short_id, status, priority }) => ({
						id,
						short_id,
						status,
						priority,
					}),
				),
				...(last && rows.length === limit
					? { next: { ID: last.ID, value: last.createdAt } }
					: {}),
			});
		},
	},
	trusted: {
		list: list(
			z.object({ ID, email: z.string() }),
			'trustedEmails',
			outputs['trusted.list'],
			(rows) => ({ trusted: rows.map(({ ID: id, email }) => ({ id, email })) }),
		),
	},
	views: {
		list: list(named, 'views', outputs['views.list'], (rows) => ({
			views: rows.map(asNamed),
		})),
	},
	webhooks: {
		list: list(
			named.extend({ eventType: z.string() }),
			'webhooks',
			outputs['webhooks.list'],
			(rows) => ({
				webhooks: rows.map(({ ID: id, name, eventType: event }) => ({
					id,
					name,
					event,
				})),
			}),
		),
	},
};
