import type { ApiRequestOptions } from 'corsair/http';
import type { z } from 'zod';
import { callInfisical } from '../client';

export type WireContract<I, O> = {
	input: z.ZodType<I, I>;
	output: z.ZodType<O>;
	outputByProvider?: {
		selector: string;
		schemas: Record<string, z.ZodType<O>>;
	};
	method: ApiRequestOptions['method'];
	url: string;
	query: readonly string[];
	body: boolean;
	riskLevel: 'read' | 'write' | 'destructive';
};

export function bindRoute<I extends Record<string, unknown>, O>(
	contract: WireContract<I, O>,
) {
	const pathKeys = new Set(
		Array.from(contract.url.matchAll(/\{(\w+)\}/g), (match) => match[1]),
	);
	return async (
		ctx: Parameters<typeof callInfisical>[0],
		args: I,
	): Promise<O> => {
		const values = contract.input.parse(args);
		const path: Record<string, unknown> = {};
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		for (const [key, value] of Object.entries(values)) {
			if (pathKeys.has(key)) path[key] = value;
			else if (contract.query.includes(key)) query[key] = value;
			else body[key] = value;
		}
		const byProvider = contract.outputByProvider;
		const output = byProvider
			? byProvider.schemas[String(values[byProvider.selector])]
			: contract.output;
		if (!output) throw new Error('Missing Infisical provider response schema');
		return callInfisical(
			ctx,
			{
				method: contract.method,
				url: contract.url,
				path,
				query,
				...(contract.body ? { body, mediaType: 'application/json' } : {}),
			},
			output,
		);
	};
}

// Hub renders a top-level union as the first provider. Keep every selector option
// visible in discovery and validate the chosen provider's full request at runtime.
export function providerForm<F extends z.ZodObject, V extends z.ZodType>(
	form: F,
	variants: V,
): z.ZodType<z.output<V>, z.input<V>> {
	return form.superRefine((input, ctx) => {
		const result = variants.safeParse(input);
		if (!result.success) {
			for (const issue of result.error.issues)
				ctx.addIssue({
					code: 'custom',
					path: issue.path,
					message: issue.message,
				});
		}
	}) as unknown as z.ZodType<z.output<V>, z.input<V>>;
}
