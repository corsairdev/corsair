import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import { makeNozbeTeamsRequest } from '../client';
import type { NozbeTeamsContext } from '../index';

type EndpointMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type BuiltRequest = {
	method: EndpointMethod;
	path: string;
	pathParams?: Record<string, string | number>;
	query?: Record<string, string | number | boolean | undefined>;
	body?: Record<string, unknown>;
	formData?: Record<string, unknown>;
};

// Operations have different input schemas; this reads `fields` only after they parse.
function requestedFields(input: unknown): string | undefined {
	if (typeof input !== 'object' || input === null || !('query' in input)) {
		return undefined;
	}
	const query = input.query;
	if (
		typeof query !== 'object' ||
		query === null ||
		!('fields' in query) ||
		typeof query.fields !== 'string'
	) {
		return undefined;
	}
	return query.fields;
}

function outputSchemaForFields(
	schema: z.core.$ZodType,
	fields: string,
): z.core.$ZodType {
	if (schema instanceof z.ZodArray) {
		return z.array(outputSchemaForFields(schema.element, fields));
	}
	if (schema instanceof z.ZodObject) {
		const selected: Record<string, true> = {};
		for (const field of fields.split(',')) {
			if (Object.hasOwn(schema.shape, field)) selected[field] = true;
		}
		return schema.pick(selected);
	}
	return schema;
}

// Core accepts generic JSON objects and multipart field maps; the operation's
// Zod input schema validates the concrete fields before building these records.
type OperationConfig<I extends z.ZodType, O extends z.ZodType> = {
	name: string;
	input: I;
	output: O;
	method: EndpointMethod;
	path: string;
	pathParams?: (input: z.output<I>) => Record<string, string | number>;
	query?: (
		input: z.output<I>,
	) => Record<string, string | number | boolean | undefined> | undefined;
	body?: (input: z.output<I>) => Record<string, unknown> | undefined;
	formData?: (
		input: z.output<I>,
	) => Promise<Record<string, unknown> | undefined>;
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
};

export type OperationDefinition<I extends z.ZodType, O extends z.ZodType> = {
	endpoint: CorsairEndpoint<NozbeTeamsContext, z.output<I>, z.output<O>>;
	// This dynamic entry point is used by the package's table-driven contract
	// tests; its input is runtime-checked by this operation's schema.
	invoke: (ctx: NozbeTeamsContext, input: unknown) => Promise<z.output<O>>;
	// This dynamic request helper is test-only; the operation schema narrows input.
	requestFromUnknown: (input: unknown) => Promise<BuiltRequest>;
	input: I;
	output: O;
	name: string;
	method: EndpointMethod;
	path: string;
	meta: {
		riskLevel: 'read' | 'write' | 'destructive';
		description: string;
	};
	request: (input: z.output<I>) => Promise<BuiltRequest>;
};

export function defineOperation<I extends z.ZodType, O extends z.ZodType>(
	config: OperationConfig<I, O>,
): OperationDefinition<I, O> {
	const buildRequest = async (input: z.output<I>) => {
		const formData = await config.formData?.(input);
		return {
			method: config.method,
			path: config.path,
			pathParams: config.pathParams?.(input),
			query: config.query?.(input),
			body: formData ? undefined : config.body?.(input),
			formData,
		};
	};

	const endpoint: CorsairEndpoint<
		NozbeTeamsContext,
		z.output<I>,
		z.output<O>
	> = async (ctx, input) => {
		const parsedInput = config.input.parse(input);
		const requestConfig = await buildRequest(parsedInput);
		const response = await makeNozbeTeamsRequest(requestConfig.path, ctx.key, {
			method: requestConfig.method,
			path: requestConfig.pathParams,
			query: requestConfig.query,
			body: requestConfig.body,
			formData: requestConfig.formData,
		});
		const fields = requestedFields(parsedInput);
		const parsedOutput =
			fields === undefined
				? config.output.parse(response)
				: z.parse(outputSchemaForFields(config.output, fields), response);
		await logEventFromContext(
			ctx,
			`nozbeteams.${config.name}`,
			{},
			'completed',
		);
		// A runtime `fields` selection can be partial; the public output type cannot
		// express which comma-separated fields the caller selected.
		return parsedOutput as z.output<O>;
	};
	// `unknown` is narrowed by the route-specific schema before dispatch.
	const invoke = async (ctx: NozbeTeamsContext, input: unknown) =>
		endpoint(ctx, config.input.parse(input));
	// `unknown` is narrowed before the shared request config is built.
	const requestFromUnknown = (input: unknown) =>
		buildRequest(config.input.parse(input));

	return {
		endpoint,
		invoke,
		requestFromUnknown,
		input: config.input,
		output: config.output,
		name: config.name,
		method: config.method,
		path: config.path,
		meta: {
			riskLevel: config.riskLevel,
			description: config.description,
		},
		request: buildRequest,
	};
}
