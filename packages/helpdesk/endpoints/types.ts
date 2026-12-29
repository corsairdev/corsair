import { z } from 'zod';

export const empty = z.object({});
const id = z.string().min(1).max(80);
const name = z.string();
const status = z.string().max(40);
export const cursor = z.object({
	ID: z.string().uuid(),
	value: z.iso.datetime({ offset: true }),
});
const agent = z.object({ id, name, status });
const row = z.object({ id, name });

export const EndpointInputSchemas = {
	'agents.list': empty,
	'agents.get': z.object({
		id: z
			.string()
			.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
	}),
	'responses.list': empty,
	'fields.list': empty,
	'domains.list': empty,
	'licenses.list': empty,
	'addresses.list': empty,
	'rules.list': empty,
	'subscriptions.list': empty,
	'teams.list': empty,
	'tickets.list': z.object({
		status: z
			.string()
			.regex(/^(open|pending|onhold|solved|closed)$/)
			.optional(),
		priority: z
			.union([z.literal(-10), z.literal(0), z.literal(10), z.literal(20)])
			.optional(),
		next: cursor.optional(),
		limit: z.number().int().min(1).max(100).optional(),
	}),
	'trusted.list': empty,
	'views.list': empty,
	'webhooks.list': empty,
};

export const EndpointOutputSchemas = {
	'agents.list': z.object({ agents: z.array(agent) }),
	'agents.get': agent,
	'responses.list': z.object({
		responses: z.array(z.object({ id, shortcuts: z.array(z.string()) })),
	}),
	'fields.list': z.object({
		fields: z.array(z.object({ id, name, type: z.string(), status })),
	}),
	'domains.list': z.object({ domains: z.array(row.extend({ status })) }),
	'licenses.list': z.object({ licenses: z.array(z.object({ id })) }),
	'addresses.list': z.object({
		addresses: z.array(
			z.object({ id, email: z.string(), verified: z.boolean() }),
		),
	}),
	'rules.list': z.object({
		rules: z.array(z.object({ id, name, active: z.boolean() })),
	}),
	'subscriptions.list': z.object({
		subscriptions: z.array(
			z.object({ id, state: z.string(), plan: z.string() }),
		),
	}),
	'teams.list': z.object({ teams: z.array(row) }),
	'tickets.list': z.object({
		next: cursor.optional(),
		tickets: z.array(
			z.object({
				id,
				short_id: z.string(),
				status,
				priority: z.number(),
			}),
		),
	}),
	'trusted.list': z.object({
		trusted: z.array(z.object({ id, email: z.string() })),
	}),
	'views.list': z.object({ views: z.array(row) }),
	'webhooks.list': z.object({
		webhooks: z.array(z.object({ id, name, event: z.string() })),
	}),
};
