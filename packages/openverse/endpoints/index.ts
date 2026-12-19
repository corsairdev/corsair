import type { CorsairEndpoint } from 'corsair/core';
import { report, request } from '../client';
import type { OpenverseContext } from '../index';
import type {
	OpenverseEndpointInputs as Inputs,
	OpenverseOperation,
	OpenverseEndpointOutputs as Outputs,
} from './types';
import {
	OpenverseEndpointInputSchemas as inputs,
	OpenverseEndpointOutputSchemas as outputs,
} from './types';

type Endpoint<K extends OpenverseOperation> = CorsairEndpoint<
	OpenverseContext,
	Inputs[K],
	Outputs[K]
>;
function operation<K extends OpenverseOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (input: Inputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const parsed = inputs[id].safeParse(args);
		if (!parsed.success) throw new Error('Invalid Openverse input for ' + id);
		const response = await run(parsed.data as Inputs[K], ctx.key);
		const result = outputs[id].safeParse(response);
		if (!result.success)
			throw new Error('Unexpected Openverse response for ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return result.data as Outputs[K];
	};
}

export const openverseEndpoints = {
	images: {
		report: operation('images.report', (a, key) => report(key, 'images', a)),
		search: operation('images.search', (a, key) => request(key, 'images/', a)),
		get: operation('images.get', (a, key) =>
			request(key, 'images/' + a.id + '/'),
		),
		related: operation('images.related', (a, key) =>
			request(key, 'images/' + a.id + '/related/'),
		),
		sources: operation('images.sources', (_a, key) =>
			request(key, 'images/stats/'),
		),
		oembed: operation('images.oembed', (a, key) =>
			request(key, 'images/oembed/', {
				url: 'https://openverse.org/image/' + a.id,
			}),
		),
	},
	audio: {
		report: operation('audio.report', (a, key) => report(key, 'audio', a)),
		search: operation('audio.search', (a, key) => request(key, 'audio/', a)),
		get: operation('audio.get', (a, key) =>
			request(key, 'audio/' + a.id + '/'),
		),
		related: operation('audio.related', (a, key) =>
			request(key, 'audio/' + a.id + '/related/'),
		),
		sources: operation('audio.sources', (_a, key) =>
			request(key, 'audio/stats/'),
		),
		waveform: operation('audio.waveform', (a, key) =>
			request(key, 'audio/' + a.id + '/waveform/'),
		),
	},
	account: {
		rateLimit: operation('account.rateLimit', (_a, key) =>
			request(key, 'rate_limit/'),
		),
	},
};
