import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Method } from '../client';
import { requestFairing } from '../client';
import type { FairingContext } from '../index';

type Options = {
	query?: readonly string[];
	cursorPair?: boolean;
	body?: 'body';
};
const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });
const partialSources = z.object({
	created: z.array(z.unknown()),
	rejected: z.array(z.unknown()),
});

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Method,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields).superRefine((values, ctx) => {
		const params = values as Record<string, unknown>;
		if (options.cursorPair && params.starting_after && params.ending_before) {
			ctx.addIssue({
				code: 'custom',
				path: ['ending_before'],
				message: 'Choose starting_after or ending_before.',
			});
		}
	});
	const endpoint: CorsairEndpoint<
		FairingContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const issues = parsed.error.issues.slice(0, 4).flatMap((issue) => {
				if (issue.code === 'invalid_union') {
					return issue.errors
						.flat()
						.slice(0, 4)
						.map((detail) => ({
							path: [...issue.path, ...detail.path],
							message:
								detail.code === 'unrecognized_keys'
									? 'Unknown fields.'
									: detail.message,
						}));
				}
				const accepted = issue.path.length
					? ''
					: ` Accepted fields: ${Object.keys(fields).join(', ')}.`;
				return [
					{
						path: issue.path,
						message:
							issue.code === 'unrecognized_keys'
								? `Unknown fields.${accepted}`
								: issue.message,
					},
				];
			});
			throw new Error(
				`Invalid Fairing input. ${issues.map(({ path, message }) => `${path.join('.') || 'input'}: ${message}`).join(' ')}`,
			);
		}

		const values = parsed.data as Record<string, unknown>;

		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = values[name];
			if (value !== undefined && value !== null) query.set(name, String(value));
		}
		const send = (key: string) =>
			requestFairing(
				key,
				method,
				route,
				query,
				options.body ? values.body : undefined,
				values,
			);
		const refresh = (
			ctx as typeof ctx & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		const answer = await send(ctx.key).catch(async (error: unknown) => {
			// Core replays reads on 401. Fairing explicitly deduplicates source writes.
			if (
				method === 'POST' &&
				error instanceof ApiError &&
				error.status === 401 &&
				refresh
			) {
				return send(await refresh());
			}
			throw error;
		});
		const checked = output.safeParse(answer.value);
		if (
			answer.status === 207 &&
			(!checked.success || !partialSources.safeParse(answer.value).success)
		)
			throw new Error(
				'Fairing returned an invalid partial-success result. Check source status before retrying.',
			);
		if (answer.value === undefined) return { ok: true, status: answer.status };
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'Fairing returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
