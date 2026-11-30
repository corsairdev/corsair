import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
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
	const parsedOutput = outputSchema.safeParse(response);
	if (!parsedOutput.success) {
		throw new SemrushValidationError('output', operation, parsedOutput.error);
	}

	await logEventFromContext(ctx, operation, {}, 'completed');
	return parsedOutput.data;
}
