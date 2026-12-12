import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestKitt } from '../client';
import type { KittaiContext } from '../index';
import { cleanVendorOutput } from '../privacy';

type Options = {
	body?: true;
	jobId?: true;
	long?: true;
	statusOnly?: true;
};

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: 'GET' | 'POST',
	path: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		KittaiContext,
		z.input<typeof input>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const field = parsed.error.issues[0]?.path.join('.') || 'input';
			throw new Error(`Invalid Kitt AI input at ${field}.`);
		}
		const sent = parsed.data as Record<string, unknown>;
		const result = await requestKitt(ctx.key, {
			method,
			path,
			id: options.jobId ? String(sent.id) : undefined,
			body: options.body ? sent.body : undefined,
			long: options.long,
		});
		const value = options.statusOnly
			? { ok: true, status: result.status }
			: cleanVendorOutput(result.value);
		const checked = output.safeParse(value);
		if (value !== undefined && checked.success) return checked.data;
		if (method === 'POST')
			throw new Error(
				'The Kitt AI email job may have been submitted, but its response could not be verified.',
			);
		throw new Error(
			value === undefined
				? 'Kitt AI returned an empty response for a read that requires a body.'
				: 'Kitt AI returned an invalid response for this operation.',
		);
	};
	return { endpoint, input, output };
}
