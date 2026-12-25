import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PocketbaseContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	pocketbaseEndpointInputSchemas as inputs,
	pocketbaseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PocketbaseContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid PocketBase ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a blank answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && blank(raw))
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `PocketBase ${id} answered in a shape this operation does not know, at ${place}.`
					: `PocketBase accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	records: {
		list: operation('records.list'),
		create: operation('records.create'),
		get: operation('records.get'),
		update: operation('records.update'),
		updateFiles: operation('records.updateFiles'),
		delete: operation('records.delete'),
		batch: operation('records.batch'),
	},
	accounts: {
		create: operation('accounts.create'),
		update: operation('accounts.update'),
		getSignInMethods: operation('accounts.getSignInMethods'),
		createToken: operation('accounts.createToken'),
		sendPasswordReset: operation('accounts.sendPasswordReset'),
		sendVerification: operation('accounts.sendVerification'),
		sendCode: operation('accounts.sendCode'),
	},
	files: { download: operation('files.download') },
	collections: {
		list: operation('collections.list'),
		create: operation('collections.create'),
		createView: operation('collections.createView'),
		get: operation('collections.get'),
		update: operation('collections.update'),
		delete: operation('collections.delete'),
		truncate: operation('collections.truncate'),
		import: operation('collections.import'),
		getTemplates: operation('collections.getTemplates'),
		listProviders: operation('collections.listProviders'),
	},
	settings: {
		get: operation('settings.get'),
		update: operation('settings.update'),
		testStorage: operation('settings.testStorage'),
		sendTestEmail: operation('settings.sendTestEmail'),
	},
	backups: {
		list: operation('backups.list'),
		create: operation('backups.create'),
		upload: operation('backups.upload'),
		delete: operation('backups.delete'),
		restore: operation('backups.restore'),
	},
	crons: { list: operation('crons.list'), run: operation('crons.run') },
	logs: {
		list: operation('logs.list'),
		clear: operation('logs.clear'),
		get: operation('logs.get'),
		count: operation('logs.count'),
	},
	sql: { run: operation('sql.run') },
	server: { getHealth: operation('server.getHealth') },
};
