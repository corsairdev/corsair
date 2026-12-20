import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { makeOuraRequest } from '../client';
import type { OuraContext } from '../index';
import { operations } from './routes';
import type { OuraOperationId } from './types';

type Routes = typeof operations;
type Query = Record<string, string | number | boolean | undefined>;

export function operation<K extends OuraOperationId>(
	name: K,
): CorsairEndpoint<
	OuraContext,
	z.infer<Routes[K]['input']>,
	z.infer<Routes[K]['output']>
> {
	const route = operations[name];
	return async (ctx, input) => {
		const values = route.input.parse(input ?? {});
		let path: string = route.path;
		if ('document_id' in values)
			path = path.replace(
				'{document_id}',
				encodeURIComponent(values.document_id),
			);
		if ('id' in values)
			path = path.replace('{id}', encodeURIComponent(values.id));
		if (name.startsWith('subscriptions.')) {
			const body =
				'verification_token' in values
					? {
							verification_token: values.verification_token,
							callback_url: values.callback_url,
							event_type: values.event_type,
							data_type: values.data_type,
						}
					: undefined;
			return makeOuraRequest(path, ctx.key, { method: route.method, body });
		}
		// Identifiers belong only in the path. No query string on single-document reads.
		const query = 'document_id' in values ? undefined : (values as Query);
		return makeOuraRequest(path, ctx.key, { query });
	};
}
