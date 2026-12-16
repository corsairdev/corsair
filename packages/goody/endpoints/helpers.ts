import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { GoodyHttpMethod, GoodyQueryParams } from '../client';
import { makeGoodyRequest } from '../client';
import type { GoodyContext } from '../index';
import type { GoodyId } from './schemas/common';
import { GoodyIdSchema } from './schemas/common';

export class GoodyValidationError extends Error {
	constructor(
		public readonly kind: 'input' | 'output',
		public readonly operation: string,
		// unknown is necessary because Zod issue arrays vary arbitrarily by schema.
		public readonly issues: unknown,
	) {
		super(`[goody] ${kind} validation failed for ${operation}`);
		this.name = 'GoodyValidationError';
	}
}

export function goodyPathSegment(id: GoodyId): string {
	const validated = GoodyIdSchema.parse(id);
	return encodeURIComponent(validated);
}

export async function runEndpoint<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(
	ctx: GoodyContext,
	operation: string,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	rawInput: z.input<TInputSchema>,
	// unknown because untrusted HTTP JSON is validated by outputSchema below.
	call: (parsedInput: z.output<TInputSchema>) => Promise<unknown>,
): Promise<z.output<TOutputSchema>> {
	const parsedInput = inputSchema.safeParse(rawInput);
	if (!parsedInput.success) {
		throw new GoodyValidationError('input', operation, parsedInput.error);
	}

	const response: unknown = await call(parsedInput.data);
	const parsedOutput = outputSchema.safeParse(response);
	if (!parsedOutput.success) {
		throw new GoodyValidationError('output', operation, parsedOutput.error);
	}

	await logEventFromContext(ctx, operation, {}, 'completed');
	return parsedOutput.data;
}

export function createGoodyGet<
	TInputSchema extends z.ZodType<Record<string, unknown>>,
	TOutputSchema extends z.ZodType,
>(
	operation: string,
	pathOrBuilder: string | ((parsed: z.output<TInputSchema>) => string),
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	buildQuery?: (parsed: z.output<TInputSchema>) => GoodyQueryParams | undefined,
) {
	return (ctx: GoodyContext, rawInput: z.input<TInputSchema>) =>
		runEndpoint(
			ctx,
			operation,
			inputSchema,
			outputSchema,
			rawInput,
			(parsed) => {
				const path =
					typeof pathOrBuilder === 'function'
						? pathOrBuilder(parsed)
						: pathOrBuilder;
				const query = buildQuery
					? buildQuery(parsed)
					: (parsed as GoodyQueryParams);
				return makeGoodyRequest(path, ctx.key, {
					sandbox: ctx.options?.sandbox,
					method: 'GET',
					query,
				});
			},
		);
}

export function createGoodyPost<
	TInputSchema extends z.ZodType<Record<string, unknown>>,
	TOutputSchema extends z.ZodType,
>(
	operation: string,
	pathOrBuilder: string | ((parsed: z.output<TInputSchema>) => string),
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	buildBody?: (
		parsed: z.output<TInputSchema>,
	) => Record<string, unknown> | undefined,
) {
	return (ctx: GoodyContext, rawInput: z.input<TInputSchema>) =>
		runEndpoint(
			ctx,
			operation,
			inputSchema,
			outputSchema,
			rawInput,
			(parsed) => {
				const path =
					typeof pathOrBuilder === 'function'
						? pathOrBuilder(parsed)
						: pathOrBuilder;
				const method: GoodyHttpMethod = 'POST';
				const body = buildBody ? buildBody(parsed) : parsed;
				return makeGoodyRequest(path, ctx.key, {
					sandbox: ctx.options?.sandbox,
					method,
					body,
				});
			},
		);
}
