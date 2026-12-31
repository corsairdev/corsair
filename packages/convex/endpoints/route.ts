import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ConvexContext } from '..';
import { ConvexAPIError, makeConvexRequest } from '../client';
import { resolveDeployKey, resolveDeploymentUrl } from './deployment-scoped';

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

export function createEndpoint<R extends ConvexRoute>(
	id: string,
	definition: R,
	/** Best effort, after Convex answered: keeps the local copies right. */
	// The reply differs per route; each sync reads only its own.
	sync?: (
		ctx: ConvexContext,
		input: Record<string, unknown>,
		reply: unknown,
	) => Promise<void>,
): RouteEndpoint<R> {
	const pathFields = [...definition.path.matchAll(/\{(\w+)\}/g)].map(
		([, name]) => name as string,
	);
	return async (ctx, input) => {
		const { subdomain, deploymentUrl, deployKey, ...fields } = parseInput(
			id,
			definition.input,
			input,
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
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(fields)) {
			if (value === undefined) continue;
			if (pathFields.includes(name)) path[name] = String(value);
			else if (!definition.query?.includes(name)) body[name] = value;
			else if (value !== null) query[name] = value as string | number | boolean;
		}
		const reply = await makeConvexRequest<unknown>(definition.path, key, {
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
		if (sync) await sync(ctx, fields, reply).catch(() => undefined);

		// Inputs hold function arguments, secrets and addresses: log which call ran and on what.
		await logEventFromContext(
			ctx,
			`convex.${id}`,
			{ ...path, ...(subdomain ? { subdomain } : {}) },
			'completed',
		);
		// Convex answers some calls with an empty 200.
		return (
			reply === undefined || reply === '' ? { success: true } : reply
		) as z.output<R['output']>;
	};
}
