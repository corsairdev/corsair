import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Ask } from './client';
import { connect } from './client';
import type { Route } from './transport';

/** GLPI fills these in for each delivery. Texts and names of people stay on the server. */
const PARENT =
	'"parent":{"type":"{{ item.itemtype }}","id":{{ item.items_id }}}';
const TICKET = '"parent":{"type":"Ticket","id":{{ item.tickets_id }}}';
const PRIVATE = '"private":{{ item.is_private ? "true" : "false" }}';
const STATUS = '"status":{{ item.status.id|default(0) }}';
const ENTITY = '"entity":{{ item.entity.id|default(0) }}';
const FIELDS: Record<string, string> = {
	Ticket: `${STATUS},${ENTITY}`,
	Change: `${STATUS},${ENTITY}`,
	Problem: `${STATUS},${ENTITY}`,
	ITILFollowup: `${PRIVATE},${PARENT}`,
	ITILSolution: `"status":{{ item.status|default(0) }},${PARENT}`,
	TicketTask: `"state":{{ item.state|default(0) }},${PRIVATE},${TICKET}`,
	TicketValidation: `"status":{{ item.status|default(0) }},${TICKET}`,
};
/** GLPI has one webhook for each kind of record and change. */
export const WANTED = Object.entries(FIELDS).flatMap(([itemtype, fields]) =>
	(['Ticket', 'Change', 'Problem'].includes(itemtype)
		? ['new', 'update', 'delete']
		: ['new', 'update']
	).map((event) => ({
		itemtype,
		event,
		payload: `{"event":"{{ event }}","type":"${itemtype}","id":{{ item.id }},${fields}}`,
	})),
);

const found = z.array(
	z.object({
		id: z.number(),
		url: z.string().nullish(),
		itemtype: z.string().nullish(),
		event: z.string().nullish(),
	}),
);
const PAGE = 1000;

async function refuse<T>(work: Promise<T>) {
	try {
		return await work;
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError(
				'needs_admin',
				undefined,
				'The GLPI account may not add webhooks. Its profile needs the right to change the setup.',
			);
		throw error;
	}
}

function client(ask: Ask) {
	const call = (
		method: Route['method'],
		path: string,
		// Each request has its own arguments, all built in this file.
		args: Record<string, unknown> = {},
	) =>
		refuse(
			ask(
				'webhook setup',
				{
					method,
					path,
					riskLevel: method === 'GET' ? 'read' : 'destructive',
					description: 'Webhook setup',
					empty: method === 'DELETE',
					...(method === 'GET' && { query: ['start', 'limit'] }),
					...((method === 'POST' || method === 'PATCH') && { body: 'json' }),
				},
				args,
			),
		);
	return {
		/** The webhooks that send to this address. Those of others are never touched. */
		async to(target: string) {
			const all: z.output<typeof found> = [];
			for (let start = 0; ; start += PAGE) {
				const page = found.parse(
					await call('GET', '/Setup/Webhook', { start, limit: PAGE }),
				);
				all.push(...page);
				if (page.length < PAGE) return all.filter(({ url }) => url === target);
			}
		},
		// The fields GLPI has for a webhook: texts, numbers and yes or no.
		save: (id: number | undefined, webhook: Record<string, unknown>) =>
			id === undefined
				? call('POST', '/Setup/Webhook', { ...webhook, entity: 0 })
				: call('PATCH', '/Setup/Webhook/{id}', { ...webhook, id }),
		/** One that is gone already is fine. */
		remove: (id: number) =>
			call('DELETE', '/Setup/Webhook/{id}', { id }).catch((error) => {
				if (!(error instanceof ApiError && error.status === 404)) throw error;
			}),
	};
}

/** Brings the webhooks for this address in line, so a try that broke off is finished by the next one. */
export async function subscribe(
	ctx: { key: string },
	{ target, secret }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	// GLPI reads an address as a template.
	if (/\{[{%#]/.test(target)) throw new Error('Invalid webhook address');
	const glpi = client(connect(ctx.key));
	const there = await glpi.to(target);
	for (const { itemtype, event, payload } of WANTED) {
		const at = there.findIndex(
			(one) => one.itemtype === itemtype && one.event === event,
		);
		const [old] = at < 0 ? [] : there.splice(at, 1);
		await glpi.save(old?.id, {
			name: 'Corsair',
			itemtype,
			event,
			url: target,
			secret,
			payload,
			use_default_payload: false,
			is_active: true,
			is_recursive: true,
			http_method: 'POST',
			sent_try: 3,
			custom_headers: { 'Content-Type': 'application/json' },
		});
	}
	for (const { id } of there) await glpi.remove(id);
	return { vendorId: target };
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const glpi = client(connect(ctx.key));
	for (const { id } of await glpi.to(vendorId)) await glpi.remove(id);
}
