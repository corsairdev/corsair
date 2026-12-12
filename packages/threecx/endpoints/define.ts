import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { requestThreecx } from '../client';
import type { ThreecxContext } from '../index';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	body?: true;
	matchBodyId?: true;
	filter?: 'Name' | 'EmailAddress' | 'Link';
	expandMembers?: true;
	created?: true;
	version?: true;
	callTimeout?: true;
};
const ack = z.object({
	ok: z.literal(true),
	status: z.number(),
	body: z.json().optional(),
	warning: z.string().optional(),
	location: z.string().optional(),
});

function pathPart(value: unknown) {
	const segment = String(value);
	if (!segment || segment === '.' || segment === '..')
		throw new Error('Invalid 3CX path identifier.');
	return encodeURIComponent(segment);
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
		ThreecxContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof ack>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success) {
			const details = parsed.error.issues.slice(0, 3).map((issue) => {
				if (issue.path.includes('attacheddata'))
					return 'body.attacheddata: keys must begin with public_ and values must be strings.';
				const path = issue.path.join('.') || 'input';
				return issue.code === 'unrecognized_keys'
					? `Unknown fields at ${path}.`
					: `${path}: ${issue.message}`;
			});
			throw new Error(`Invalid 3CX input. ${details.join(' ')}`);
		}
		const sent = parsed.data as Record<string, unknown>;
		const body = options.body ? sent.body : undefined;
		if (
			options.matchBodyId &&
			body &&
			typeof body === 'object' &&
			'Id' in body &&
			body.Id !== undefined &&
			body.Id !== sent.Id
		)
			throw new Error(
				'Invalid 3CX input. The body Id must match the route Id.',
			);
		const path = route.replace(/\{(\w+)\}/g, (_, name: string) =>
			pathPart(sent[name]),
		);
		const query = new URLSearchParams();
		for (const name of ['top', 'skip', 'count'] as const)
			if (sent[name] !== undefined) query.set(`$${name}`, String(sent[name]));
		const filter = options.filter ? sent[options.filter] : undefined;
		if (typeof filter === 'string') {
			const value = (
				options.filter === 'EmailAddress' ? filter.toLowerCase() : filter
			).replaceAll("'", "''");
			query.set('$filter', `${options.filter} eq '${value}'`);
		}
		if (options.expandMembers && sent.includeMembers)
			query.set('$expand', 'Members');
		if (options.version) query.set('$select', 'Id');
		const requested = z.object({ timeout: z.int().optional() }).safeParse(body);
		const seconds = requested.success ? (requested.data.timeout ?? 180) : 180;
		const timeout = options.callTimeout
			? Math.max(30_000, (Math.min(seconds, 600) + 10) * 1_000)
			: 30_000;
		const result = await requestThreecx(ctx, {
			method,
			path,
			query,
			body,
			sent,
			timeout,
		});
		let value = result.value;
		if (value && typeof value === 'object' && !Array.isArray(value)) {
			if (options.version)
				value = {
					...(value as Record<string, unknown>),
					version: result.version,
				};
			if (options.created && result.location)
				value = {
					...(value as Record<string, unknown>),
					location: result.location,
				};
		}
		const checked = output.safeParse(value);
		if (value !== undefined && checked.success) return checked.data;
		if (method === 'GET')
			throw new Error(
				value === undefined
					? '3CX returned an empty response for a read that requires a body.'
					: '3CX returned an invalid response for this read.',
			);
		const raw = z.json().safeParse(value);
		return {
			ok: true,
			status: result.status,
			body: raw.success ? raw.data : undefined,
			location: result.location,
			warning:
				result.unreadable || (result.status !== 204 && output.type !== 'never')
					? '3CX accepted the operation but the result could not be verified. Check the result before retrying.'
					: undefined,
		};
	};
	return {
		endpoint,
		input,
		output: method === 'GET' ? output : z.union([output, ack]),
	};
}
