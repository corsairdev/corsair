import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { SkyfireHttpMethod, SkyfireQueryParams } from '../client';
import { makeSkyfireRequest } from '../client';
import type { SkyfireContext } from '../index';
import { isSafeRouteSegment } from './schemas/common';

export class SkyfireValidationError extends Error {
	constructor(
		public readonly kind: 'input' | 'output',
		public readonly operation: string,
		// unknown is necessary because Zod issue arrays vary arbitrarily by schema.
		public readonly issues: unknown,
	) {
		super(`[skyfire] ${kind} validation failed for ${operation}`);
		this.name = 'SkyfireValidationError';
	}
}

export function safePathSegment(value: string): string {
	if (!isSafeRouteSegment(value)) {
		throw new SkyfireValidationError('input', 'pathSegment', {
			message: 'Unsafe path parameter segment',
		});
	}
	return encodeURIComponent(value);
}

export async function runEndpoint<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(
	ctx: SkyfireContext,
	operation: string,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	rawInput: z.input<TInputSchema>,
	// unknown because untrusted HTTP JSON is validated by outputSchema below.
	call: (parsedInput: z.output<TInputSchema>) => Promise<unknown>,
): Promise<z.output<TOutputSchema>> {
	const parsedInput = inputSchema.safeParse(rawInput);
	if (!parsedInput.success) {
		throw new SkyfireValidationError('input', operation, parsedInput.error);
	}

	const response: unknown = await call(parsedInput.data);
	const parsedOutput = outputSchema.safeParse(response);
	if (!parsedOutput.success) {
		throw new SkyfireValidationError('output', operation, parsedOutput.error);
	}

	await logEventFromContext(ctx, operation, {}, 'completed');
	return parsedOutput.data;
}

export function createSkyfireEndpoint<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(config: {
	operation: string;
	method: SkyfireHttpMethod;
	path: string | ((parsed: z.output<TInputSchema>) => string);
	inputSchema: TInputSchema;
	outputSchema: TOutputSchema;
	query?: (parsed: z.output<TInputSchema>) => SkyfireQueryParams | undefined;
	body?: (parsed: z.output<TInputSchema>) => unknown;
}) {
	return (ctx: SkyfireContext, rawInput: z.input<TInputSchema>) =>
		runEndpoint(
			ctx,
			config.operation,
			config.inputSchema,
			config.outputSchema,
			rawInput,
			(parsed) => {
				const resolvedPath =
					typeof config.path === 'function' ? config.path(parsed) : config.path;
				return makeSkyfireRequest(resolvedPath, ctx.key, {
					method: config.method,
					sandbox: ctx.options?.sandbox,
					query: config.query?.(parsed),
					body: config.body?.(parsed),
				});
			},
		);
}
