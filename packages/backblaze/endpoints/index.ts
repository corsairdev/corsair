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

// Only visit callback fields on the operations that own them. Other URLs are customer content.
function callbackAddress(data: unknown, path: string, writing = false): void {
	if (Array.isArray(data)) {
		for (const item of data) callbackAddress(item, path, writing);
		return;
	}
	if (!data || typeof data !== 'object') return;
	const [key, ...rest] = path.split('.');
	if (!key || !Object.hasOwn(data, key)) return;
	// Only string leaves at the configured path are callback URLs.
	const field: unknown = Reflect.get(data, key);
	if (rest.length) {
		callbackAddress(field, rest.join('.'), writing);
		return;
	}
	if (typeof field !== 'string') return;
	const match = /^(https?:\/\/[^:/@?#]*:)([^/@?#]+)(@.*)$/i.exec(field);
	if (!match) return;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(match[2]!))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(data, key, match[1] + '***' + match[3]);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BackblazeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Backblaze ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// B2 accepts mode: null to reset encryption to SSE-B2. The algorithm and
		// optional CORS header lists must be omitted when a read returned null.
		const data = input.data;
		if ('body' in data) {
			const body = data.body;
			if (
				'defaultServerSideEncryption' in body &&
				body.defaultServerSideEncryption?.mode === null
			)
				body.defaultServerSideEncryption.algorithm = undefined;
			if ('corsRules' in body)
				for (const rule of body.corsRules ?? []) {
					if (rule.allowedHeaders === null) rule.allowedHeaders = undefined;
					if (rule.exposeHeaders === null) rule.exposeHeaders = undefined;
				}
		}
		if (
			id === 'buckets.getNotificationRules' ||
			id === 'buckets.setNotificationRules'
		)
			for (const path of [
				'body.eventNotificationRules.targetConfiguration.url',
			])
				callbackAddress(input.data, path, true);
		// The transport enumerates the validated fields of different operation inputs.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (
			id === 'buckets.getNotificationRules' ||
			id === 'buckets.setNotificationRules'
		)
			for (const path of [
				'targetConfiguration.url',
				'eventNotificationRules.targetConfiguration.url',
			])
				callbackAddress(raw, path);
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
