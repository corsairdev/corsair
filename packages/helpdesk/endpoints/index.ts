import type { HelpdeskContext } from '..';
import { helpdeskCall, helpdeskKey } from '../client';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function text(value: unknown, max: number): string {
	if (typeof value === 'number' && Number.isFinite(value))
		return String(value).slice(0, max);
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function rows(body: unknown, idKey = 'ID'): Record<string, unknown>[] {
	if (!Array.isArray(body)) return [];
	return body
		.flatMap((item) => {
			const row = record(item);
			return text(row[idKey], 80) ? [row] : [];
		})
		.slice(0, 50);
}

function labels(value: unknown): string[] {
	if (!Array.isArray(value)) return [];
	const out: string[] = [];
	for (const item of value) {
		if (out.length >= 5) break;
		const label =
			typeof item === 'string'
				? item
				: text(record(item).shortcut ?? record(item).name, 40);
		const clean = label.trim().slice(0, 40);
		if (clean) out.push(clean);
	}
	return out;
}

async function run(
	ctx: HelpdeskContext,
	url: string,
	query?: Record<string, string>,
): Promise<unknown> {
	return helpdeskCall({
		key: helpdeskKey(ctx.key),
		method: 'GET',
		url,
		...(query ? { query } : {}),
	});
}

export const helpdeskEndpointsNested = {
	agents: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			agents: rows(await run(ctx, '/v1/agents')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
				status: text(row.status, 40),
			})),
		}),
		get: async (input: { id: string }, ctx: HelpdeskContext) => {
			const row = record(await run(ctx, `/v1/agents/${input.id}`));
			return {
				id: text(row.ID, 80),
				name: text(row.name, 200),
				status: text(row.status, 40),
			};
		},
	},
	responses: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			responses: rows(await run(ctx, '/v1/cannedResponses')).map((row) => ({
				id: text(row.ID, 80),
				shortcuts: labels(row.shortcuts),
			})),
		}),
	},
	fields: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			fields: rows(await run(ctx, '/v1/customFields')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.displayName, 200),
				type: text(row.type, 40),
				status: text(row.status, 40),
			})),
		}),
	},
	domains: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			domains: rows(await run(ctx, '/v1/emailDomains')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
				status: text(row.status, 40),
			})),
		}),
	},
	licenses: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			licenses: rows(await run(ctx, '/v1/licenses')).map((row) => ({
				id: text(row.ID, 40),
			})),
		}),
	},
	addresses: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			addresses: rows(await run(ctx, '/v1/replyAddresses')).map((row) => ({
				id: text(row.ID, 80),
				email: text(row.email, 200),
				verified: row.verified === true,
			})),
		}),
	},
	rules: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			rules: rows(await run(ctx, '/v1/rules')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
				active: row.active === true,
			})),
		}),
	},
	subscriptions: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			subscriptions: rows(
				await run(ctx, '/v1/subscriptions'),
				'subscriptionID',
			).map((row) => ({
				id: text(row.subscriptionID, 80),
				state: text(row.state, 40),
				plan: text(row.planCode, 80),
			})),
		}),
	},
	teams: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			teams: rows(await run(ctx, '/v1/teams')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
			})),
		}),
	},
	tickets: {
		list: async (
			input: { status?: string; priority?: number; limit?: number },
			ctx: HelpdeskContext,
		) => {
			const query: Record<string, string> = {
				pageSize: String(input.limit ?? 20),
			};
			if (input.status) query.status = input.status;
			if (input.priority !== undefined) query.priority = String(input.priority);
			const body = await run(ctx, '/v1/tickets', query);
			return {
				tickets: rows(body).map((row) => ({
					id: text(row.ID, 80),
					short_id: text(row.shortID, 40),
					status: text(row.status, 40),
					priority: typeof row.priority === 'number' ? row.priority : 0,
				})),
			};
		},
	},
	trusted: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			trusted: rows(await run(ctx, '/v1/trustedEmails')).map((row) => ({
				id: text(row.ID, 80),
				email: text(row.email, 200),
			})),
		}),
	},
	views: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			views: rows(await run(ctx, '/v1/views')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
			})),
		}),
	},
	webhooks: {
		list: async (_input: Record<string, never>, ctx: HelpdeskContext) => ({
			webhooks: rows(await run(ctx, '/v1/webhooks')).map((row) => ({
				id: text(row.ID, 80),
				name: text(row.name, 200),
				event: text(row.eventType, 80),
			})),
		}),
	},
};
