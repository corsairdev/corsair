import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { changes, ICloudCalendarError, mayHaveLanded } from '../dav';
import type { ICloudCalendarContext } from '../index';

/** One operation in one place: what it takes, what it returns, how risky it is and what it does. */
export function operation<I extends z.ZodType, O extends z.ZodType>(spec: {
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	input: I;
	output: O;
	run: (key: string, input: z.output<I>) => Promise<z.input<O>>;
}) {
	const endpoint: CorsairEndpoint<
		ICloudCalendarContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		// Core hands arguments over as they came, so a JavaScript caller's mistakes stop here.
		const input = spec.input.safeParse(args ?? {});
		if (!input.success)
			throw new ICloudCalendarError(
				`Invalid input. ${input.error.issues
					// The path and the rule, never the value: it may be private.
					.map(
						(issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`,
					)
					.join('; ')}`,
				'invalid',
			);
		const running = { saved: false };
		const result = await changes
			.run(running, () => spec.run(ctx.key, input.data))
			.catch((error) => {
				// After a 4xx the owner's approval is good for another try, which would make the change twice.
				if (running.saved && error instanceof ApiError && !mayHaveLanded(error))
					throw new ICloudCalendarError(
						`The change was saved, but not read back: ${error.message}`,
						'saved',
					);
				throw error;
			});
		const output = spec.output.safeParse(result);
		if (!output.success)
			throw new ICloudCalendarError(
				`The plugin built a result that does not match its schema (${output.error.issues[0]?.path.join('.')}). This is a bug in the plugin.${spec.riskLevel === 'read' ? '' : ' The change was saved.'}`,
				'internal',
			);
		return output.data;
	};
	return { ...spec, endpoint };
}
