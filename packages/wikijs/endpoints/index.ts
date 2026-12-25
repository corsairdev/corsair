import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { WikijsContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	wikijsEndpointInputSchemas as inputs,
	wikijsEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<WikijsContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Wiki.js ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Wiki.js ${id} answered in a shape this operation does not know, at ${where}.`
					: `Wiki.js accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	approvals: {
		list: operation('approvals.list'),
		get: operation('approvals.get'),
		approve: operation('approvals.approve'),
		reject: operation('approvals.reject'),
		listForPage: operation('approvals.listForPage'),
	},
	pages: {
		getMySuggestion: operation('pages.getMySuggestion'),
		suggestEdit: operation('pages.suggestEdit'),
		create: operation('pages.create'),
		search: operation('pages.search'),
		listTemplates: operation('pages.listTemplates'),
		readByPath: operation('pages.readByPath'),
		listTranslations: operation('pages.listTranslations'),
		get: operation('pages.get'),
		update: operation('pages.update'),
		updateDraft: operation('pages.updateDraft'),
		publish: operation('pages.publish'),
		unpublish: operation('pages.unpublish'),
		delete: operation('pages.delete'),
		move: operation('pages.move'),
		render: operation('pages.render'),
		lock: operation('pages.lock'),
		unlock: operation('pages.unlock'),
		listDeleted: operation('pages.listDeleted'),
		restore: operation('pages.restore'),
		listVersions: operation('pages.listVersions'),
		getVersion: operation('pages.getVersion'),
		findByAlias: operation('pages.findByAlias'),
		getPath: operation('pages.getPath'),
		listBacklinks: operation('pages.listBacklinks'),
		listLinks: operation('pages.listLinks'),
		listBrokenLinks: operation('pages.listBrokenLinks'),
		markReviewed: operation('pages.markReviewed'),
		rate: operation('pages.rate'),
		removeRating: operation('pages.removeRating'),
		list: operation('pages.list'),
		watch: operation('pages.watch'),
		unwatch: operation('pages.unwatch'),
		listWatched: operation('pages.listWatched'),
	},
	files: {
		get: operation('files.get'),
		update: operation('files.update'),
		delete: operation('files.delete'),
		download: operation('files.download'),
		editImage: operation('files.editImage'),
		upload: operation('files.upload'),
	},
	blogs: { listPosts: operation('blogs.listPosts') },
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
		findUsers: operation('comments.findUsers'),
	},
	users: {
		listComments: operation('users.listComments'),
		getProfile: operation('users.getProfile'),
	},
	annotations: {
		update: operation('annotations.update'),
		delete: operation('annotations.delete'),
		setResolved: operation('annotations.setResolved'),
	},
	feedback: {
		listIdeas: operation('feedback.listIdeas'),
		setStatus: operation('feedback.setStatus'),
	},
	glossary: {
		list: operation('glossary.list'),
		create: operation('glossary.create'),
		listCategories: operation('glossary.listCategories'),
		findByName: operation('glossary.findByName'),
		get: operation('glossary.get'),
		update: operation('glossary.update'),
		delete: operation('glossary.delete'),
	},
	navigation: { getMenu: operation('navigation.getMenu') },
	notifications: {
		list: operation('notifications.list'),
		countUnread: operation('notifications.countUnread'),
		markRead: operation('notifications.markRead'),
		markAllRead: operation('notifications.markAllRead'),
		dismiss: operation('notifications.dismiss'),
	},
	sites: { getCurrent: operation('sites.getCurrent') },
	tags: { list: operation('tags.list') },
	folders: {
		listContents: operation('folders.listContents'),
		get: operation('folders.get'),
		rename: operation('folders.rename'),
		delete: operation('folders.delete'),
		create: operation('folders.create'),
		move: operation('folders.move'),
		duplicate: operation('folders.duplicate'),
	},
	profile: {
		get: operation('profile.get'),
		listGroups: operation('profile.listGroups'),
	},
};
