import type { ApiRequestOptions } from 'corsair/http';
import type { z } from 'zod';
import { callInfisical } from '../client';

// Each route has its own field types. Transport assigns their validated values to
// path, query or body by wire name without inspecting provider-specific values.
export type WireFields = Record<string, unknown>;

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

export function bindRoute<I extends WireFields, O>(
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
		const path: WireFields = {};
		const query: WireFields = {};
		const body: WireFields = {};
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
export function providerForm<V extends z.ZodType<WireFields>>(
	form: z.ZodObject,
	variants: V,
): z.ZodType<z.output<V>, z.input<V>>;
export function providerForm(
	form: z.ZodObject,
	variants: z.ZodType<WireFields>,
): z.ZodType<WireFields> {
	return form.check((payload) => {
		const parsed = variants.safeParse(payload.value);
		if (parsed.success) {
			// Forward defaults, transformations and normalized nested values to the wire.
			payload.value = parsed.data;
			return;
		}
		for (const issue of parsed.error.issues) {
			payload.issues.push({
				code: 'custom',
				path: issue.path,
				message: issue.message,
				input: undefined,
			});
		}
	});
}
