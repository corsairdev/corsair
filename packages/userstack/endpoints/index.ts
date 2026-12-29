import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { UserstackContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		UserstackContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Userstack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (
			!result.success ||
			('ua_batch' in parsed.data &&
				(!Array.isArray(result.data) ||
					result.data.length !== parsed.data.ua_batch.length))
		)
			throw new Error(`Invalid Userstack ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['agents.detectBatch'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const ua = z.string().trim().min(1).max(8192);
const text = z.string().nullish();
const result = z.object({
	ua: z.string().min(1),
	type: z.string(),
	brand: text,
	name: text,
	url: text,
	os: z
		.object({
			name: text,
			code: text,
			url: text,
			family: text,
			family_code: text,
			family_vendor: text,
			icon: text,
			icon_large: text,
		})
		.nullish(),
	device: z
		.object({
			is_mobile_device: z.boolean(),
			type: z.string(),
			brand: text,
			brand_code: text,
			brand_url: text,
			name: text,
		})
		.nullish(),
	browser: z
		.object({ name: text, version: text, version_major: text, engine: text })
		.nullish(),
	crawler: z
		.object({ is_crawler: z.boolean(), category: text, last_seen: text })
		.nullish(),
});

const operations = {
	'agents.detect': operation(
		'agents.detect',
		'GET',
		'/detect',
		z.strictObject({ ua }),
		result,
		'Identify one user agent.',
	),
	'agents.detectBatch': operation(
		'agents.detectBatch',
		'POST',
		'/detect',
		z.strictObject({ ua_batch: z.array(ua).min(2).max(100) }),
		z.array(result).min(2).max(100),
		'Identify up to 100 user agents in request order.',
	),
};
export const userstackEndpoints = {
	agents: {
		detect: operations['agents.detect'].endpoint,
		detectBatch: operations['agents.detectBatch'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const userstackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const userstackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const userstackEndpointInputSchemas = project('input');
export const userstackEndpointOutputSchemas = project('output');
