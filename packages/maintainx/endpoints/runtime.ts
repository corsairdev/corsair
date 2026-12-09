import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import type { z } from 'zod';
import { makeMaintainxRequest } from '../client';
import type { MaintainxContext } from '../index';
import { MaintainxRoutes } from './routes';
import type { MaintainxRouteKey } from './types';
import { MaintainxFileInputSchema } from './types';

const MAX_FILE_BYTES = 25 * 1024 * 1024;

// `unknown` is needed because different endpoint input schemas have distinct shapes;
// this guard is only used after the selected Zod input schema has validated them.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because each route's path schema has a different validated shape.
function pathValues(
	value: unknown,
): Record<string, string | number> | undefined {
	if (!isRecord(value)) return undefined;
	const result: Record<string, string | number> = {};
	for (const [key, item] of Object.entries(value)) {
		if (typeof item === 'string' || typeof item === 'number')
			result[key] = item;
	}
	return result;
}

// `unknown` because each route's query schema has a different validated shape.
function queryValues(
	value: unknown,
	reservedQueryParams: readonly string[],
):
	| Record<string, string | number | boolean | Array<string | number | boolean>>
	| undefined {
	if (!isRecord(value)) return undefined;
	const result: Array<
		[string, string | number | boolean | Array<string | number | boolean>]
	> = [];
	const reserved = new Set(reservedQueryParams);
	for (const [key, item] of Object.entries(value)) {
		if (key === 'customFields') {
			if (!isRecord(item)) continue;
			for (const [label, customFieldValues] of Object.entries(item)) {
				if (
					!Array.isArray(customFieldValues) ||
					customFieldValues.some(
						(entry) => typeof entry !== 'string' && typeof entry !== 'number',
					)
				) {
					continue;
				}
				const queryKey = reserved.has(label) ? `${label}__c` : label;
				result.push([queryKey, customFieldValues]);
			}
			continue;
		}
		if (
			typeof item === 'string' ||
			typeof item === 'number' ||
			typeof item === 'boolean'
		) {
			result.push([key, item]);
			continue;
		}
		if (!Array.isArray(item)) continue;
		const values: Array<string | number | boolean> = [];
		let valid = true;
		for (const entry of item) {
			if (
				typeof entry !== 'string' &&
				typeof entry !== 'number' &&
				typeof entry !== 'boolean'
			) {
				valid = false;
				break;
			}
			values.push(entry);
		}
		if (valid) result.push([key, values]);
	}
	if (new Set(result.map(([key]) => key)).size !== result.length) {
		throw new Error(
			'MaintainX custom field labels map to the same query parameter',
		);
	}
	return Object.fromEntries(result);
}

function normalizedMediaType(contentType: string): string {
	return contentType
		.split(';')
		.map((part, index) => {
			const parameter = part.trim();
			if (index === 0) return parameter.toLowerCase();
			const equalsIndex = parameter.indexOf('=');
			if (equalsIndex === -1) return parameter;
			const value = parameter.slice(equalsIndex + 1).trim();
			const unquoted =
				value.startsWith('"') && value.endsWith('"')
					? value.slice(1, -1)
					: value;
			return `${parameter.slice(0, equalsIndex).trim().toLowerCase()}=${unquoted}`;
		})
		.join('; ');
}

// `unknown` because provider response JSON is untrusted until the route schema parses it.
function parseOutput<Schema extends z.ZodType>(
	schema: Schema,
	value: unknown,
): z.output<Schema> {
	const result = schema.safeParse(value);
	if (!result.success) {
		throw new Error(
			'MaintainX response did not match the documented endpoint schema',
		);
	}
	return result.data;
}

export function createMaintainxEndpoint<
	K extends MaintainxRouteKey,
	InputSchema extends z.ZodType,
	OutputSchema extends z.ZodType,
>(
	key: K,
	inputSchema: InputSchema,
	outputSchema: OutputSchema,
): CorsairEndpoint<
	MaintainxContext,
	z.input<InputSchema>,
	z.output<OutputSchema>
> {
	return async (ctx, input) => {
		const parsedInput = inputSchema.safeParse(input);
		if (!parsedInput.success) {
			throw new Error(
				'MaintainX input does not match the documented endpoint schema',
			);
		}
		if (!isRecord(parsedInput.data)) {
			throw new Error(
				'MaintainX input does not match the documented endpoint schema',
			);
		}
		const inputRecord = parsedInput.data;
		const route = MaintainxRoutes[key];
		const path = pathValues(inputRecord.path);
		const query = queryValues(
			inputRecord.query,
			route.queryParams.filter((param) => param !== 'customFields'),
		);
		const headers: Record<string, string> = {};
		if (
			route.organizationId &&
			typeof inputRecord.organizationId === 'number'
		) {
			headers['x-organization-id'] = String(inputRecord.organizationId);
		}
		if (
			route.organizationIds &&
			typeof inputRecord.organizationIds === 'string'
		) {
			headers['x-organization-ids'] = inputRecord.organizationIds;
		}

		let body = inputRecord.body;
		let mediaType: string | undefined;
		if (route.bodyType === 'file' && body !== undefined) {
			if (!isRecord(body)) throw new Error('MaintainX file input is invalid');
			const fileInput = MaintainxFileInputSchema.safeParse(body.file);
			if (!fileInput.success)
				throw new Error('MaintainX file input is invalid');
			const filename = path?.filename;
			let file: Awaited<ReturnType<typeof resolveFileInput>>;
			try {
				file = await resolveFileInput(fileInput.data, {
					fallbackName: typeof filename === 'string' ? filename : 'attachment',
					maxBytes: MAX_FILE_BYTES,
				});
			} catch {
				throw new Error('MaintainX attachment could not be prepared');
			}
			if (
				!route.contentTypes.some(
					(contentType) =>
						normalizedMediaType(contentType) ===
						normalizedMediaType(file.contentType),
				)
			) {
				throw new Error(
					'MaintainX does not document this file content type for the operation',
				);
			}
			body = file.file;
			mediaType = file.contentType;
		}

		const response = await makeMaintainxRequest(
			route.path,
			route.authRequired ? ctx.key : undefined,
			{
				method: route.method,
				authRequired: route.authRequired,
				...('baseUrl' in route ? { baseUrl: route.baseUrl } : {}),
				...(path ? { path } : {}),
				...(query ? { query } : {}),
				...(Object.keys(headers).length > 0 ? { headers } : {}),
				...(body !== undefined ? { body } : {}),
				...(mediaType ? { mediaType } : {}),
			},
		);
		const parsedOutput = parseOutput(outputSchema, response);
		await logEventFromContext(
			ctx,
			`maintainx.${key}`,
			{ operation: key },
			'completed',
		);
		return parsedOutput;
	};
}
