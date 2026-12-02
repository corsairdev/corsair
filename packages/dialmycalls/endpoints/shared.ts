import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { makeDialMyCallsRequest } from '../client';
import type { DialMyCallsContext } from '../index';

type RequestSpec = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	// Each endpoint sends validated JSON with different nested value types, so the shared body uses unknown values.
	body?: Record<string, unknown>;
	headers?: Record<string, string>;
};

export function createDialMyCallsEndpoint<
	InputSchema extends z.ZodType,
	OutputSchema extends z.ZodType,
>(
	operation: string,
	inputSchema: InputSchema,
	outputSchema: OutputSchema,
	buildRequest: (input: z.infer<InputSchema>) => RequestSpec,
): CorsairEndpoint<
	DialMyCallsContext,
	z.infer<InputSchema>,
	z.infer<OutputSchema>
> {
	return async (ctx, input) => {
		const parsedInput = inputSchema.parse(input);
		const requestSpec = buildRequest(parsedInput);
		// Provider JSON is untrusted until the endpoint-specific output schema validates it.
		const untrustedResponse: unknown = await makeDialMyCallsRequest<unknown>(
			requestSpec.path,
			ctx.key,
			{
				method: requestSpec.method,
				...(requestSpec.body ? { body: requestSpec.body } : {}),
				...(requestSpec.headers ? { headers: requestSpec.headers } : {}),
			},
		);
		const parsedResponse = outputSchema.parse(untrustedResponse);

		// Request arguments and response data contain customer PII; events carry no provider data.
		await logEventFromContext(ctx, operation, {}, 'completed');
		return parsedResponse;
	};
}

export function paginationHeader(
	range: string | undefined,
): Record<string, string> | undefined {
	return range ? { Range: range } : undefined;
}

export function encodePathId(id: string): string {
	return encodeURIComponent(id);
}
