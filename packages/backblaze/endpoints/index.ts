import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BackblazeContext } from '../index';
import { routes } from './routes';
import {
	backblazeEndpointInputSchemas as inputs,
	backblazeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BackblazeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Backblaze ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Backblaze ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	buckets: {
		list: operation('buckets.list'),
		create: operation('buckets.create'),
		update: operation('buckets.update'),
		remove: operation('buckets.remove'),
		getNotificationRules: operation('buckets.getNotificationRules'),
		setNotificationRules: operation('buckets.setNotificationRules'),
		createPublic: operation('buckets.createPublic'),
	},
	files: {
		list: operation('files.list'),
		listVersions: operation('files.listVersions'),
		listUnfinished: operation('files.listUnfinished'),
		get: operation('files.get'),
		listParts: operation('files.listParts'),
		removeVersion: operation('files.removeVersion'),
		hide: operation('files.hide'),
		copy: operation('files.copy'),
		cancelUpload: operation('files.cancelUpload'),
		setLegalHold: operation('files.setLegalHold'),
		setRetention: operation('files.setRetention'),
		startLargeFile: operation('files.startLargeFile'),
		finishLargeFile: operation('files.finishLargeFile'),
		copyPart: operation('files.copyPart'),
		upload: operation('files.upload'),
		uploadPart: operation('files.uploadPart'),
		download: operation('files.download'),
		downloadByName: operation('files.downloadByName'),
	},
	keys: {
		create: operation('keys.create'),
		remove: operation('keys.remove'),
		list: operation('keys.list'),
	},
};
