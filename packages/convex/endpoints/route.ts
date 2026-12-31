import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ConvexContext } from '..';
import { ConvexAPIError, makeConvexRequest } from '../client';
import { resolveDeployKey, resolveDeploymentUrl } from './deployment-scoped';
import { missingParts } from './reply';
import { EmptyResponseSchema } from './types';

/** Functions may call slow services: Convex lets an action run for 10 minutes. */
export const SLOW_CALL_TIMEOUT_MS = 120_000;

/** One Convex call as data: where it goes, what it takes, what comes back. */
export type ConvexRoute = {
	/**
	 * `management`: api.convex.dev/v1. `deployment`: one deployment's admin API.
	 * `functions`: one deployment's functions.
	 */
	api: 'management' | 'deployment' | 'functions';
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	/** `{name}` parts are filled from the input field of the same name. */
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	irreversible?: true;
	description: string;
	/** Input fields that go in the query string. */
	query?: readonly string[];
	/** The one input field that is the whole body, for a body that is a choice of shapes. */
	bodyField?: string;
	/** A POST that only reads, so a server error may be tried again. */
	repeatable?: true;
	timeoutMs?: number;
	input: z.ZodObject;
	output: z.ZodType;
};

/** Keeps a route's own schema types. */
export const route = <const R extends ConvexRoute>(definition: R): R =>
	definition;

export type RouteEndpoint<R extends ConvexRoute> = CorsairEndpoint<
	ConvexContext,
	z.input<R['input']>,
	z.output<R['output']>
>;

/** Checks the input. The message names the fields, never the values sent. */
export function parseInput<S extends z.ZodObject>(
	id: string,
	schema: S,
	input: z.input<S>,
): z.output<S> {
	const parsed = schema.safeParse(input ?? {});
	if (parsed.success) return parsed.data;
	const problems = parsed.error.issues
		.slice(0, 5)
		.map(({ path, message }) =>
			path.length ? `${path.join('.')}: ${message}` : message,
		);
	throw new ConvexAPIError(`${id} input: ${problems.join('; ')}`, 400);
}

/** The address and credential of the deployment a call is about. */
export async function deploymentTarget(
	ctx: ConvexContext,
	input: { subdomain?: string; deploymentUrl?: string; deployKey?: string },
	api: 'deployment' | 'functions',
) {
	const url = await resolveDeploymentUrl(
		ctx,
		input.subdomain,
		input.deploymentUrl,
	);
	return {
		baseUrl: api === 'deployment' ? `${url}/v1` : url,
		key: await resolveDeployKey(ctx, input.deployKey),
		authScheme: 'convex' as const,
	};
}

/**
 * The reply as Convex sent it, extra fields included. A read that lacks a
 * required part is refused by name. A change has already happened, so what came
 * back is passed on, and only a reply that is missing whole is an error.
 */
export function checkReply<R extends ConvexRoute>(
	id: string,
	definition: R,
	// `unknown` because Convex sent it, and this is where it is checked.
	answer: unknown,
): z.output<R['output']> {
	const { output } = definition;
	const reads = definition.repeatable ?? definition.method === 'GET';
	if (Object.is(output, EmptyResponseSchema))
		return { success: true } as z.output<R['output']>;
	const empty = answer === undefined || answer === null || answer === '';
	const missing = empty || reads ? missingParts(output, answer) : [];
	if (missing.length)
		throw new ConvexAPIError(
			reads
				? `${id}: Convex's reply lacks ${missing.join(', ')}`
				: `${id}: Convex sent no reply. The change may have been made: check before you try again`,
			502,
		);
	return answer as z.output<R['output']>;
}

/** What to change in the local copies after a call. */
export type Sync = (
	ctx: ConvexContext,
	// `unknown` because the fields and the reply differ per call, and each sync reads only its own.
	input: Record<string, unknown>,
	reply: unknown,
) => Promise<void>;

export function createEndpoint<R extends ConvexRoute>(
	id: string,
	definition: R,
	/** Best effort, after Convex answered. */
	sync?: Sync,
): RouteEndpoint<R> {
	const pathFields = [...definition.path.matchAll(/\{(\w+)\}/g)].map(
		([, name]) => name as string,
	);
	return async (ctx, input) => {
		const { subdomain, deploymentUrl, deployKey, ...fields } = parseInput(
			id,
			definition.input,
			input,
			// `unknown` because the fields differ per call. The call's own schema just checked them.
		) as Record<string, unknown> & {
			subdomain?: string;
			deploymentUrl?: string;
			deployKey?: string;
		};
		const { key, ...target } =
			definition.api === 'management'
				? { key: ctx.key }
				: await deploymentTarget(
						ctx,
						{ subdomain, deploymentUrl, deployKey },
						definition.api,
					);

		const path: Record<string, string> = {};
		const query: Record<string, string | number | boolean | undefined> = {};
		// `unknown` because each body field keeps the type its schema gave it.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			if (pathFields.includes(name)) path[name] = String(value);
			else if (!definition.query?.includes(name)) body[name] = value;
			else if (value !== null) query[name] = value as string | number | boolean;
		}
		// `unknown` because Convex sent it: checkReply decides what it is.
		const answer = await makeConvexRequest<unknown>(definition.path, key, {
			...target,
			method: definition.method,
			path,
			query,
			body: definition.bodyField
				? (body[definition.bodyField] as object)
				: body,
			repeatable: definition.repeatable,
			timeoutMs: definition.timeoutMs,
		});
		const reply = checkReply(id, definition, answer);
		if (sync) await sync(ctx, fields, reply).catch(() => undefined);

		// Inputs hold function arguments, secrets and addresses: log which call ran and on what.
		await logEventFromContext(
			ctx,
			`convex.${id}`,
			{ ...path, ...(subdomain ? { subdomain } : {}) },
			'completed',
		);
		return reply;
	};
}
