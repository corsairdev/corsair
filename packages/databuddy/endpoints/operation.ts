import type { z } from 'zod';
import type { DatabuddyContext } from '..';
import { requestDatabuddy } from '../client';

/**
 * One Databuddy REST route. The input is the JSON request body itself; routes
 * without a body (`hasBody` false) take an empty object.
 */
export function databuddyOperation<
	Input extends z.ZodType,
	Output extends z.ZodType,
>(
	method: 'GET' | 'POST',
	path: string,
	hasBody: boolean,
	input: Input,
	output: Output,
) {
	return {
		input,
		output,
		run: async (
			ctx: DatabuddyContext,
			args: z.input<Input>,
		): Promise<z.output<Output>> => {
			const body = input.parse(args ?? {});
			return requestDatabuddy(
				ctx.key,
				hasBody
					? { method, url: path, body, mediaType: 'application/json' }
					: { method, url: path },
				output as z.ZodType<z.output<Output>>,
			);
		},
	};
}
