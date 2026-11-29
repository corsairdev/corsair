import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { makeOutlineRequest, OutlineAPIError } from '../client';
import type { OutlineContext } from '../index';

type Descriptor<
	InputSchema extends z.ZodType<object>,
	OutputSchema extends z.ZodType,
> = {
	key: string;
	path: string;
	inputSchema: InputSchema;
	outputSchema: OutputSchema;
	hasRequestBody: boolean;
	public?: boolean;
	buildFormData?: (
		input: z.output<InputSchema>,
	) => Promise<Record<string, string | Blob>>;
};
export function createOutlineEndpoint<
	InputSchema extends z.ZodType<object>,
	OutputSchema extends z.ZodType,
>(
	descriptor: Descriptor<InputSchema, OutputSchema>,
): CorsairEndpoint<
	OutlineContext,
	z.input<InputSchema>,
	z.output<OutputSchema>
> {
	return async (ctx, rawInput) => {
		const input = descriptor.inputSchema.parse(rawInput);
		// unknown because each provider operation has a different response; the operation output schema narrows it below.
		let response: unknown;
		try {
			const formData = descriptor.buildFormData
				? await descriptor.buildFormData(input)
				: undefined;
			response = await makeOutlineRequest(
				descriptor.path,
				descriptor.public ? undefined : ctx.key,
				{
					baseUrl: ctx.options.baseUrl,
					body: descriptor.hasRequestBody && !formData ? input : undefined,
					formData,
				},
			);
		} catch (caught: unknown) {
			// `unknown` because transport may reject with any value; narrow known errors before rethrowing.
			if (caught instanceof AuthMissingError || caught instanceof ApiError)
				throw caught;
			throw new OutlineAPIError('Outline API request failed');
		}
		const output = descriptor.outputSchema.parse(response);
		await logEventFromContext(
			ctx,
			`outline.${descriptor.key}`,
			{ status: 'success' },
			'completed',
		);
		return output;
	};
}
