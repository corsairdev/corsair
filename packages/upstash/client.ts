import type { ApiRequestOptions } from 'corsair/http';
import { request } from 'corsair/http';
import { z } from 'zod';
import type { UpstashContext } from './index';

export const resourceId = z
	.string()
	.min(1)
	.refine((value) => value !== '.' && value !== '..', 'Expected a resource ID');

type Route = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	url: string;
	query?: readonly string[];
};

export function endpoint<Input extends z.ZodObject, Output extends z.ZodType>(
	{ input, output }: { input: Input; output: Output },
	route: Route,
) {
	return async (
		ctx: UpstashContext,
		args: z.input<Input>,
	): Promise<z.output<Output>> => {
		const values = input.parse(args);
		// The input schema checks each field. These transport maps hold values from different route schemas.
		const path: Record<string, unknown> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(values)) {
			if (route.url.includes(`{${name}}`)) path[name] = value;
			else if (route.query?.includes(name)) query[name] = value;
			else body[name] = value;
		}

		const options: ApiRequestOptions = {
			method: route.method,
			url: route.url,
			path,
			query,
			...(Object.keys(body).length
				? { body, mediaType: 'application/json' }
				: {}),
		};
		// The provider response has no trusted type until this route’s output schema parses it.
		const raw = await request<unknown>(
			{
				BASE: 'https://api.upstash.com',
				VERSION: '2',
				WITH_CREDENTIALS: false,
				CREDENTIALS: 'omit',
				ENCODE_PATH: encodeURIComponent,
				HEADERS: {
					Authorization: `Basic ${ctx.key}`,
					Accept: 'application/json',
				},
			},
			options,
		);
		return output.parse(raw);
	};
}
