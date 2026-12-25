import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { isPersonalKey, send } from '../client';
import type { TuyaContext } from '../index';

export const id = z
	.string()
	.trim()
	.regex(/^[a-zA-Z0-9_-]+$/);
export const numericId = z.union([
	z.number().int().positive(),
	z.string().regex(/^0*[1-9]\d*$/),
]);
export const code = id.refine(
	(value) => !['__proto__', 'constructor', 'prototype'].includes(value),
);
export const name = z.string().trim().min(1);
export const device = z.strictObject({ device_id: id });
export const scalar = z.union([z.boolean(), z.number(), z.string()]);
export const value = z.union([scalar, z.record(z.string(), scalar)]);
export const command = z.strictObject({ code, value });
export const properties = z
	.record(code, value)
	.refine((values) => Object.keys(values).length > 0);
export const status = z.object({ code: name, value: z.json() });
export const page = {
	page_no: z.number().int().positive().optional(),
	page_size: z.number().int().positive().optional(),
};
export const ok = z.literal(true);
export const location = {
	lat: z.union([z.number(), z.string()]).nullish(),
	lon: z.union([z.number(), z.string()]).nullish(),
};

// Project and app endpoints use different spellings for the same fields.
const restricted = new Set([
	'ip',
	'uuid',
	'localKey',
	'local_key',
	'lat',
	'lon',
	'geo_name',
]);
// Redaction runs before schema validation. Nested fields can contain any JSON
// shape, and removing a key may change that shape before the endpoint parses it.
export function visibleFields(result: unknown): unknown {
	if (Array.isArray(result)) return result.map(visibleFields);
	if (result && typeof result === 'object')
		return Object.fromEntries(
			Object.entries(result)
				.filter(([key]) => !restricted.has(key))
				.map(([key, item]) => [key, visibleFields(item)]),
		);
	return result;
}

/** The same action through a personal key, where Tuya has one. */
type Personal<I extends z.ZodType> = {
	request: (args: z.output<I>) => Request;
	// `unknown`: Tuya's reply, and what is left after reshaping, until the operation's schema checks it.
	unwrap?: (result: unknown, args: z.output<I>) => unknown;
};
/** For writes: Tuya reports success on the envelope, which the client has already checked. */
export const confirmed = () => ({ success: true });

export function operation<I extends z.ZodType, O extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	request: ((args: z.output<I>) => Request) | null,
	// Some results are encoded JSON or empty acknowledgements. Both the raw and
	// unpacked values remain untrusted until output.safeParse succeeds.
	unwrap: (result: unknown) => unknown = (result) => result,
	personal?: Personal<I>,
) {
	const endpoint: CorsairEndpoint<
		TuyaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Tuya input. Check ' +
					String(parsed.error.issues[0]?.path[0] ?? 'arguments') +
					'.',
			);
		const own = isPersonalKey(ctx.key);
		const build = own ? personal?.request : request;
		if (!build)
			throw new Error(
				own
					? 'This action needs a Tuya developer project. A personal key covers homes, rooms and devices: use devices.list to find a device and devices.model for its codes.'
					: 'This action needs a personal key from tuya.ai. This connection uses a Tuya developer project.',
			);
		const wire = build(parsed.data);
		const sent = await send(ctx.key, wire);
		const result = output.safeParse(
			own
				? personal?.unwrap
					? personal.unwrap(sent, parsed.data)
					: sent
				: unwrap(sent),
		);
		if (!result.success)
			throw new Error(
				!wire.method && !wire.body
					? 'Unexpected Tuya response.'
					: 'Tuya did not confirm the action. Check the current state before retrying.',
			);
		return result.data;
	};
	const needs = !personal
		? ' Needs a Tuya developer project.'
		: !request
			? ' Needs a personal key from tuya.ai.'
			: '';
	return {
		endpoint,
		input,
		output,
		riskLevel,
		description: description + needs,
	};
}
