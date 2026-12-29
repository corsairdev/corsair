import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestHeymarket } from '../client';
import type { HeymarketContext } from '../index';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	body?: true;
	read: boolean;
	countText?: true;
};
const ack = z.object({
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
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		HeymarketContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const details = parsed.error.issues
				.slice(0, 3)
				.map((issue) =>
					issue.code === 'unrecognized_keys'
						? `Unknown fields at ${issue.path.join('.') || 'input'}.`
						: `${issue.path.join('.') || 'input'}: ${issue.message}`,
				);
			throw new Error(`Invalid Heymarket input. ${details.join(' ')}`);
		}
		const sent = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{(\w+)\}/g, (_, field: string) => {
			const value = String(sent[field]);
			if (!value || value === '.' || value === '..')
				throw new Error('Invalid Heymarket path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = sent[name];
			if (Array.isArray(value)) {
				for (const entry of value) query.append(name, String(entry));
			} else if (value !== undefined) {
				query.set(name, String(value));
			}
		}
		const answer = await requestHeymarket(ctx, {
			method,
			path,
			query,
			body: options.body ? sent.body : undefined,
			sent,
			read: options.read,
			countText: options.countText,
		});
		const checked = output.safeParse(answer.value);
		if (answer.value !== undefined && checked.success) return checked.data;
		if (options.read)
			throw new Error(
				answer.value === undefined
					? 'Heymarket returned an empty response for a read that requires a body.'
					: 'Heymarket returned an invalid response for this read.',
			);
		const body = z.json().safeParse(answer.value);
		return {
			ok: true,
			status: answer.status,
			body: body.success ? body.data : undefined,
			warning: answer.unreadable
				? 'Heymarket accepted the request, but its response body could not be read. Check the result before retrying.'
				: undefined,
		};
	};
	return {
		endpoint,
		input,
		output: options.read ? output : z.union([output, ack]),
	};
}
