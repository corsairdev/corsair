import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KarakeepContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	karakeepEndpointInputSchemas as inputs,
	karakeepEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<KarakeepContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Karakeep ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Karakeep ${id} answered in a shape this operation does not know, at ${where}.`
					: `Karakeep accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	bookmarks: {
		list: operation('bookmarks.list'),
		saveLink: operation('bookmarks.saveLink'),
		saveText: operation('bookmarks.saveText'),
		saveFile: operation('bookmarks.saveFile'),
		search: operation('bookmarks.search'),
		findByUrl: operation('bookmarks.findByUrl'),
		get: operation('bookmarks.get'),
		update: operation('bookmarks.update'),
		delete: operation('bookmarks.delete'),
		getContent: operation('bookmarks.getContent'),
		summarize: operation('bookmarks.summarize'),
		addTags: operation('bookmarks.addTags'),
		removeTags: operation('bookmarks.removeTags'),
		listLists: operation('bookmarks.listLists'),
		listHighlights: operation('bookmarks.listHighlights'),
		attachFile: operation('bookmarks.attachFile'),
		replaceFile: operation('bookmarks.replaceFile'),
		deleteFile: operation('bookmarks.deleteFile'),
	},
	lists: {
		list: operation('lists.list'),
		create: operation('lists.create'),
		get: operation('lists.get'),
		update: operation('lists.update'),
		setSearch: operation('lists.setSearch'),
		setPublic: operation('lists.setPublic'),
		delete: operation('lists.delete'),
		listBookmarks: operation('lists.listBookmarks'),
		addBookmark: operation('lists.addBookmark'),
		addBookmarkToPublicList: operation('lists.addBookmarkToPublicList'),
		removeBookmark: operation('lists.removeBookmark'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
		listBookmarks: operation('tags.listBookmarks'),
	},
	highlights: {
		list: operation('highlights.list'),
		create: operation('highlights.create'),
		get: operation('highlights.get'),
		update: operation('highlights.update'),
		delete: operation('highlights.delete'),
	},
	user: {
		checkKey: operation('user.checkKey'),
		get: operation('user.get'),
		getStats: operation('user.getStats'),
	},
	files: {
		upload: operation('files.upload'),
		download: operation('files.download'),
	},
	backups: {
		list: operation('backups.list'),
		create: operation('backups.create'),
		get: operation('backups.get'),
		delete: operation('backups.delete'),
	},
	feeds: {
		list: operation('feeds.list'),
		create: operation('feeds.create'),
		get: operation('feeds.get'),
		update: operation('feeds.update'),
		enable: operation('feeds.enable'),
		delete: operation('feeds.delete'),
		fetch: operation('feeds.fetch'),
	},
};
