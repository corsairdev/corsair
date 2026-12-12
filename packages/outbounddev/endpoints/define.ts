import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestOutbound } from '../client';
import type { OutbounddevContext } from '../index';
import type { PreservedOutputField } from '../privacy';
import { cleanVendorOutput } from '../privacy';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options<S extends z.ZodRawShape> = {
	query?: readonly string[];
	body?: true;
	prepareBody?: (args: z.output<z.ZodObject<S>>) => unknown;
	preserveOutputField?: PreservedOutputField;
	idempotency?: true;
	search?: true;
	read?: true;
	long?: true;
	emptyStatus?: number;
};

export const ack = z.object({
	ok: z.literal(true),
	status: z.number(),
	body: z.json().optional(),
	warning: z.string().optional(),
});

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S> & { read: true; emptyStatus?: never },
): {
	endpoint: CorsairEndpoint<
		OutbounddevContext,
		z.input<z.ZodObject<S>>,
		z.output<O>
	>;
	input: z.ZodObject<S>;
	output: O;
};
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S>,
): {
	endpoint: CorsairEndpoint<
		OutbounddevContext,
		z.input<z.ZodObject<S>>,
		z.output<O> | z.output<typeof ack>
	>;
	input: z.ZodObject<S>;
	output: O | z.ZodUnion<readonly [O, typeof ack]>;
};
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options<S>,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		OutbounddevContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				'Invalid outbound.dev input. Check the operation schema.',
			);
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid outbound.dev path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (value !== undefined) query.set(name, String(value));
		}
		let body = options.body ? sent.body : undefined;
		if (options.prepareBody) body = options.prepareBody(parsed.data);
		if (options.search) {
			const search = body as Record<string, unknown>;
			const modes = ['query', 'filters', 'savedSearchId', 'savedSearchName'];
			const hits = modes.filter((mode) => search?.[mode] !== undefined).length;
			const linkedInOnly =
				route === '/v1/people/search' &&
				typeof search?.linkedinUrl === 'string';
			if (hits > 1 || (hits === 0 && !linkedInOnly))
				throw new Error(
					'Choose one outbound.dev search mode: query, filters, saved search ID, or saved search name.',
				);
		}
		const result = await requestOutbound(ctx.key, {
			method,
			path,
			body,
			query,
			sent,
			read: options.read,
			long: options.long,
			idempotencyKey:
				options.idempotency && typeof sent.idempotencyKey === 'string'
					? sent.idempotencyKey
					: undefined,
		});
		if (result.status === options.emptyStatus && result.value === undefined)
			return { ok: true, status: result.status };
		const value = cleanVendorOutput(result.value, options.preserveOutputField);
		const checked = output.safeParse(value);
		if (value !== undefined && checked.success) return checked.data;
		if (options.read)
			throw new Error(
				value === undefined
					? 'outbound.dev returned an empty response for a read that requires a body.'
					: 'outbound.dev returned an invalid response for this read.',
			);
		const raw = z.json().safeParse(value);
		return {
			ok: true,
			status: result.status,
			body: raw.success ? raw.data : undefined,
			warning:
				'outbound.dev accepted the request but the result could not be verified. Check its outcome before retrying.',
		};
	};
	return {
		endpoint,
		input,
		output: options.read ? output : z.union([output, ack]),
	};
}
