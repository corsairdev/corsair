import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestEnvoy } from '../client';
import type { EnvoyContext } from '../index';
import { cleanVendorOutput } from '../privacy';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	body?: true;
	csv?: readonly string[];
	read?: true;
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
	options: Options & { read: true; emptyStatus?: never },
): {
	endpoint: CorsairEndpoint<EnvoyContext, z.input<z.ZodObject<S>>, z.output<O>>;
	input: z.ZodObject<S>;
	output: O;
};
export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
): {
	endpoint: CorsairEndpoint<
		EnvoyContext,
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
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		EnvoyContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error('Invalid Envoy input. Check the operation schema.');
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field.toLowerCase()]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid Envoy path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (Array.isArray(value)) {
				if (options.csv?.includes(name)) query.set(name, value.join(','));
				else for (const item of value) query.append(name, String(item));
			} else if (value !== undefined) query.set(name, String(value));
		}
		const body = options.body ? sent.body : undefined;
		const result = await requestEnvoy(ctx.key, {
			method,
			path,
			body,
			query,
			sent,
			read: options.read,
		});
		if (
			!options.read &&
			(result.status === options.emptyStatus ||
				(method !== 'GET' && result.status === 204)) &&
			result.value === undefined
		)
			return { ok: true, status: result.status };
		const value = cleanVendorOutput(result.value);
		const checked = output.safeParse(value);
		if (value !== undefined && checked.success) return checked.data;
		if (options.read)
			throw new Error(
				value === undefined
					? 'Envoy returned an empty response for a read that requires a body.'
					: 'Envoy returned an invalid response for this read.',
			);
		const raw = z.json().safeParse(value);
		return {
			ok: true,
			status: result.status,
			body: raw.success ? raw.data : undefined,
			warning:
				'Envoy accepted the request but the result could not be verified. Check its outcome before retrying.',
		};
	};
	return {
		endpoint,
		input,
		output: options.read ? output : z.union([output, ack]),
	};
}
