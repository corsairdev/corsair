import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { InstapageContext } from '../index';
import type { Raw, Route } from '../transport';
import { fieldsOf, notSent } from '../transport';
import { routes } from './routes';
import {
	instapageEndpointInputSchemas as inputs,
	instapageEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Where in a value something is wrong. A name that is not in the schema can be personal, so it is not repeated. */
const place = (path: readonly PropertyKey[] | undefined, schema: unknown) => {
	const known = fieldsOf(schema);
	return path
		?.map((key) =>
			typeof key === 'number' || known.has(String(key)) ? key : '[name]',
		)
		.join('.');
};

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<InstapageContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const fields = Object.keys(Object(inputs[id].def).shape ?? {});
			const why =
				issue?.code !== 'unrecognized_keys'
					? (issue?.message ?? 'not accepted')
					: issue.path.length || !fields.length
						? 'it has a field this operation does not know'
						: `it has a field this operation does not know. The fields are ${fields.join(', ')}`;
			throw notSent(
				`Invalid Instapage ${id} input at ${place(issue?.path, inputs[id]) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const at =
				place(output.error.issues[0]?.path, outputs[id]) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Instapage ${id} answered in a shape this operation does not know, at ${at}.`
					: `Instapage accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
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
	workspaces: {
		list: operation('workspaces.list'),
		create: operation('workspaces.create'),
		get: operation('workspaces.get'),
		rename: operation('workspaces.rename'),
		delete: operation('workspaces.delete'),
	},
	teamMembers: {
		list: operation('teamMembers.list'),
		invite: operation('teamMembers.invite'),
		update: operation('teamMembers.update'),
		remove: operation('teamMembers.remove'),
	},
	pages: {
		list: operation('pages.list'),
		get: operation('pages.get'),
		setGroup: operation('pages.setGroup'),
		delete: operation('pages.delete'),
		search: operation('pages.search'),
		publish: operation('pages.publish'),
		changeUrl: operation('pages.changeUrl'),
		unpublish: operation('pages.unpublish'),
		create: operation('pages.create'),
		getContent: operation('pages.getContent'),
		updateContent: operation('pages.updateContent'),
		listVersions: operation('pages.listVersions'),
		listVariations: operation('pages.listVariations'),
		preview: operation('pages.preview'),
		previewContent: operation('pages.previewContent'),
		getSeo: operation('pages.getSeo'),
		updateSeo: operation('pages.updateSeo'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		rename: operation('groups.rename'),
		delete: operation('groups.delete'),
	},
	personalizations: { list: operation('personalizations.list') },
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		listPages: operation('collections.listPages'),
		createPage: operation('collections.createPage'),
		publishPage: operation('collections.publishPage'),
		unpublishPage: operation('collections.unpublishPage'),
		deletePage: operation('collections.deletePage'),
	},
	experiments: { list: operation('experiments.list') },
	analytics: { get: operation('analytics.get') },
	submissions: {
		list: operation('submissions.list'),
		delete: operation('submissions.delete'),
	},
	leadNotifications: {
		get: operation('leadNotifications.get'),
		replace: operation('leadNotifications.replace'),
		update: operation('leadNotifications.update'),
		addRecipients: operation('leadNotifications.addRecipients'),
		removeRecipients: operation('leadNotifications.removeRecipients'),
		sendTest: operation('leadNotifications.sendTest'),
	},
	domains: { list: operation('domains.list') },
	images: {
		listFolders: operation('images.listFolders'),
		list: operation('images.list'),
		upload: operation('images.upload'),
		delete: operation('images.delete'),
	},
};
