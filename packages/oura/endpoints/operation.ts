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
		let options: Parameters<typeof makeOuraRequest>[2];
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
			options = { method: route.method, body };
		} else {
			// Identifiers belong only in the path.
			options = {
				query: 'document_id' in values ? undefined : (values as Query),
			};
		}
		const result = await makeOuraRequest(path, ctx.key, options);
		// Indexing the route table widens the parser to the union of all response types.
		return route.output.parse(result) as z.infer<Routes[K]['output']>;
	};
}
