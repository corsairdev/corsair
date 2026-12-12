import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestZigpoll } from '../client';
import type { ZigpollContext } from '../index';

type Verb = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Options = {
	query?: readonly string[];
	body?: string;
	scope?: boolean;
};

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

function issuePath(path: PropertyKey[]) {
	const maps = new Set([
		'displaySettings',
		'emailDisplaySettings',
		'smsDisplaySettings',
		'pageDisplaySettings',
		'visibilitySettings',
		'targetingSettings',
		'schedule',
		'languageSettings',
		'metadata',
		'settings',
		'translations',
		'options',
		'attributes',
		'data',
	]);
	const owner = path.findIndex(
		(part) => typeof part === 'string' && maps.has(part),
	);
	const visible =
		owner < 0
			? path
			: [...path.slice(0, owner + 1), '*', ...path.slice(owner + 2)];
	return visible.join('.') || 'input';
}

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		ZigpollContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid Zigpoll input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields. Accepted fields: ' +
								Object.keys(fields).join(', ') +
								'.'
							: `${issuePath(issue.path)}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		if (
			options.scope &&
			['accountId', 'pollId', 'slideId'].filter(
				(name) => values[name] !== undefined,
			).length !== 1
		) {
			throw new Error('Select exactly one accountId, pollId or slideId.');
		}
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const value = values[name];
			if (value !== undefined) query.set(name, String(value));
		}
		const body = options.body ? values[options.body] : undefined;
		const answer = await requestZigpoll(ctx, {
			method,
			path: route,
			query,
			body,
			values,
		});
		if (answer.bodyUnavailable)
			return {
				ok: true,
				status: answer.status,
				body: {
					warning:
						'The provider accepted the request, but its response body could not be read. Check the provider before retrying.',
				},
			};
		if (answer.value === undefined) return { ok: true, status: answer.status };
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'Zigpoll returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
