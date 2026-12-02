import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { SemrushHttpMethod, SemrushQueryParams } from '../client';
import { makeSemrushRequest, SEMRUSH_API_BASE } from '../client';
import type { SemrushContext } from '../index';
import type { ProjectId } from './types';
import { ProjectIdSchema } from './types';

export class SemrushValidationError extends Error {
	constructor(
		public readonly kind: 'input' | 'output',
		public readonly operation: string,
		// unknown is necessary because Zod issue arrays vary arbitrarily by schema.
		public readonly issues: unknown,
	) {
		super(`[semrush] ${kind} validation failed for ${operation}`);
		this.name = 'SemrushValidationError';
	}
}

export function projectSegment(projectId: ProjectId): string {
	const validated = ProjectIdSchema.parse(projectId);
	return encodeURIComponent(String(validated));
}

export async function runEndpoint<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(
	ctx: SemrushContext,
	operation: string,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	rawInput: z.input<TInputSchema>,
	// unknown because untrusted HTTP JSON is validated by outputSchema below.
	call: (parsedInput: z.output<TInputSchema>) => Promise<unknown>,
): Promise<z.output<TOutputSchema>> {
	const parsedInput = inputSchema.safeParse(rawInput);
	if (!parsedInput.success) {
		throw new SemrushValidationError('input', operation, parsedInput.error);
	}

	const response: unknown = await call(parsedInput.data);
	// Lenient on output: the call already succeeded (and may have spent API units),
	// so a field whose type drifted from the documented schema returns the raw
	// response instead of throwing.
	const parsedOutput = outputSchema.safeParse(response);
	await logEventFromContext(ctx, operation, {}, 'completed');
	return (
		parsedOutput.success ? parsedOutput.data : response
	) as z.output<TOutputSchema>;
}

/**
 * Shared handler factory for Semrush API v4 GET endpoints (`/keywords/v1`,
 * `/backlinks/v1`, `/domain-analytics/v1`), validating inputs/outputs and
 * auditing every invocation through Corsair's event log.
 */
export function createSemrushGet<
	TInputSchema extends z.ZodType<SemrushQueryParams>,
	TOutputSchema extends z.ZodType,
>(
	operation: string,
	path: string,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
) {
	return (ctx: SemrushContext, rawInput: z.input<TInputSchema>) =>
		runEndpoint(ctx, operation, inputSchema, outputSchema, rawInput, (parsed) =>
			makeSemrushRequest(path, ctx.key, {
				base: SEMRUSH_API_BASE,
				method: 'GET',
				query: parsed,
			}),
		);
}

export type SemrushRoute = {
	method: SemrushHttpMethod;
	/** Path under https://api.semrush.com/apis/v4 with `:name` slots. */
	path: string;
	/** Input field -> path slot name. */
	pathParams: Readonly<Record<string, string>>;
	query: readonly string[];
	body: readonly string[];
	/** The route answers 204 No Content (no documented response body). */
	emptyOk?: boolean;
};

function pick(
	input: Record<string, unknown>,
	keys: readonly string[],
): Record<string, unknown> | undefined {
	const out: Record<string, unknown> = {};
	for (const key of keys) {
		if (input[key] !== undefined) out[key] = input[key];
	}
	return Object.keys(out).length > 0 ? out : undefined;
}

/**
 * Handler factory for the v4 areas built from Semrush's reference pages
 * (Position Tracking, Site Audit, Traffic & Market, Local, Map Rank Tracker,
 * Enterprise). Inputs are validated strictly. Output schemas come from the
 * documented response examples; when a live response doesn't match one, the
 * response is returned as received rather than failing the call, because those
 * examples are the only source for the shapes.
 */
export function createSemrushRoute<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(
	operation: string,
	route: SemrushRoute,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
) {
	return async (
		ctx: SemrushContext,
		rawInput: z.input<TInputSchema>,
	): Promise<z.output<TOutputSchema>> => {
		const parsedInput = inputSchema.safeParse(rawInput);
		if (!parsedInput.success) {
			throw new SemrushValidationError('input', operation, parsedInput.error);
		}
		const input = parsedInput.data as Record<string, unknown>;
		let path = route.path;
		for (const [field, slot] of Object.entries(route.pathParams)) {
			path = path.replace(`:${slot}`, encodeURIComponent(String(input[field])));
		}
		const response: unknown = await makeSemrushRequest(path, ctx.key, {
			base: SEMRUSH_API_BASE,
			method: route.method,
			query: pick(input, route.query) as SemrushQueryParams | undefined,
			body: pick(input, route.body),
		});
		const value =
			route.emptyOk && (response === undefined || response === '')
				? { success: true }
				: response;
		// Lenient on output, as in runEndpoint: return the raw value on a type drift.
		const parsedOutput = outputSchema.safeParse(value);
		await logEventFromContext(ctx, operation, {}, 'completed');
		return (
			parsedOutput.success ? parsedOutput.data : value
		) as z.output<TOutputSchema>;
	};
}
