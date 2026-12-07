import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ShipdayContext } from '../index';
import { SafeRouteIdSchema } from './schemas/common';

export class ShipdayValidationError extends Error {
	constructor(
		public readonly kind: 'input' | 'output',
		public readonly operation: string,
		// unknown is necessary because Zod issue arrays vary arbitrarily by schema.
		public readonly issues: unknown,
	) {
		super(`[shipday] ${kind} validation failed for ${operation}`);
		this.name = 'ShipdayValidationError';
	}
}

export function routeSegment(id: string | number): string {
	const validated = SafeRouteIdSchema.parse(String(id));
	return encodeURIComponent(validated);
}

export async function runEndpoint<
	TInputSchema extends z.ZodType,
	TOutputSchema extends z.ZodType,
>(
	ctx: ShipdayContext,
	operation: string,
	inputSchema: TInputSchema,
	outputSchema: TOutputSchema,
	rawInput: z.input<TInputSchema>,
	// unknown because untrusted HTTP JSON is validated by outputSchema below.
	call: (parsedInput: z.output<TInputSchema>) => Promise<unknown>,
): Promise<z.output<TOutputSchema>> {
	const parsedInput = inputSchema.safeParse(rawInput);
	if (!parsedInput.success) {
		throw new ShipdayValidationError('input', operation, parsedInput.error);
	}

	const response: unknown = await call(parsedInput.data);
	const parsedOutput = outputSchema.safeParse(response);
	if (!parsedOutput.success) {
		throw new ShipdayValidationError('output', operation, parsedOutput.error);
	}

	await logEventFromContext(ctx, operation, {}, 'completed');
	return parsedOutput.data;
}
