import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MemosContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	memosEndpointInputSchemas as inputs,
	memosEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** No answer, `null` or `{}`. Anything else, such as `false` or a message, can be a refusal. */
// The reply has passed no schema yet.
const nothing = (raw: unknown) => raw === null || JSON.stringify(raw) === '{}';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MemosContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Memos ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Only an empty answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && nothing(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Memos ${id} answered in a shape this operation does not know, at ${where}.`
					: `Memos accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	attachments: {
		list: operation('attachments.list'),
		upload: operation('attachments.upload'),
		get: operation('attachments.get'),
		rename: operation('attachments.rename'),
		delete: operation('attachments.delete'),
		deleteMany: operation('attachments.deleteMany'),
		download: operation('attachments.download'),
	},
	user: { get: operation('user.get'), getUsage: operation('user.getUsage') },
	server: { getInfo: operation('server.getInfo') },
	memos: {
		list: operation('memos.list'),
		create: operation('memos.create'),
		createWithMention: operation('memos.createWithMention'),
		createPublic: operation('memos.createPublic'),
		get: operation('memos.get'),
		update: operation('memos.update'),
		updatePublic: operation('memos.updatePublic'),
		setVisibility: operation('memos.setVisibility'),
		delete: operation('memos.delete'),
		listAttachments: operation('memos.listAttachments'),
		setAttachments: operation('memos.setAttachments'),
		listRelations: operation('memos.listRelations'),
		setRelations: operation('memos.setRelations'),
	},
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
	},
	links: {
		getMetadata: operation('links.getMetadata'),
		getManyMetadata: operation('links.getManyMetadata'),
	},
	reactions: {
		list: operation('reactions.list'),
		add: operation('reactions.add'),
		delete: operation('reactions.delete'),
	},
	shares: {
		list: operation('shares.list'),
		create: operation('shares.create'),
		delete: operation('shares.delete'),
		getMemo: operation('shares.getMemo'),
	},
	spaces: {
		list: operation('spaces.list'),
		create: operation('spaces.create'),
		get: operation('spaces.get'),
		update: operation('spaces.update'),
		delete: operation('spaces.delete'),
	},
	invitations: {
		list: operation('invitations.list'),
		create: operation('invitations.create'),
		get: operation('invitations.get'),
		revoke: operation('invitations.revoke'),
		accept: operation('invitations.accept'),
		decline: operation('invitations.decline'),
		listMine: operation('invitations.listMine'),
	},
	spaceMembers: {
		list: operation('spaceMembers.list'),
		get: operation('spaceMembers.get'),
		setRole: operation('spaceMembers.setRole'),
		remove: operation('spaceMembers.remove'),
	},
	users: {
		get: operation('users.get'),
		listStats: operation('users.listStats'),
		getStats: operation('users.getStats'),
		getMany: operation('users.getMany'),
	},
	notifications: {
		list: operation('notifications.list'),
		setStatus: operation('notifications.setStatus'),
		delete: operation('notifications.delete'),
	},
	views: {
		list: operation('views.list'),
		create: operation('views.create'),
		get: operation('views.get'),
		update: operation('views.update'),
		delete: operation('views.delete'),
		reorder: operation('views.reorder'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
