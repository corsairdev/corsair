import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { makeMeisterTaskRequest } from '../client';
import type { MeisterTaskContext } from '../index';
import type { Echo } from '../privacy';
import { credentialField, echoValue } from '../privacy';
import {
	getMeisterTaskInputSchema,
	getMeisterTaskOutputSchema,
	MeisterTaskFallbackSchema,
	meistertaskInputFields,
	meistertaskOperationFor,
} from './openapi-schema';
import type {
	MeisterTaskOperationId,
	MeisterTaskOperationInputs,
	MeisterTaskOperationOutputs,
} from './operation-types';

export type MeisterTaskHttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type MeisterTaskRequest = {
	path: Record<string, string>;
	query: Record<string, unknown>;
	body?: Record<string, unknown>;
	echoes: Echo[];
};

export type MeisterTaskOperationEndpoint<Id extends MeisterTaskOperationId> =
	CorsairEndpoint<
		MeisterTaskContext,
		MeisterTaskOperationInputs[Id],
		MeisterTaskOperationOutputs[Id]
	>;

function collectEchoes(value: unknown, schema: unknown, field: string): Echo[] {
	const definition = (schema ?? {}) as Record<string, unknown>;
	const identifier = /(?:^|_)id$/.test(field);
	const sensitive = credentialField(field);
	if (
		!sensitive &&
		Array.isArray(definition.enum) &&
		definition.enum.some((choice) => String(choice) === String(value))
	)
		return [];
	if (
		typeof value === 'string' ||
		(typeof value === 'number' && (identifier || sensitive))
	) {
		return echoValue(value, sensitive || identifier);
	}
	if (Array.isArray(value)) {
		return value.flatMap((item) =>
			collectEchoes(item, definition.items, field),
		);
	}
	if (value && typeof value === 'object') {
		const properties = definition.properties as
			| Record<string, unknown>
			| undefined;
		return Object.entries(value).flatMap(([name, item]) =>
			collectEchoes(item, properties?.[name], name),
		);
	}
	return [];
}

export function createMeisterTaskOperation<Id extends MeisterTaskOperationId>(
	id: Id,
): MeisterTaskOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = meistertaskOperationFor(id);
		const fields = meistertaskInputFields(id);
		const parsed = getMeisterTaskInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			const why = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const where = issue.path.join('.') || 'input';
					const message =
						issue.code === 'unrecognized_keys'
							? `unknown field. This operation takes ${fields.map(({ name }) => name).join(', ') || 'no fields'}`
							: issue.message;
					return `${where}: ${message}`;
				})
				.join(', ');
			throw new Error(`Invalid input for MeisterTask ${id}: ${why}`);
		}

		const request: MeisterTaskRequest = { path: {}, query: {}, echoes: [] };
		if (operation.request === 'json') request.body = {};
		const schemas = operation.input.properties as Record<string, unknown>;
		for (const { name, in: location } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			request.echoes.push(...collectEchoes(value, schemas[name], name));
			switch (location) {
				case 'path':
					request.path[name] = String(value);
					break;
				case 'query':
					request.query[name] = value;
					break;
				case 'body':
					if (request.body) request.body[name] = value;
					break;
			}
		}

		const { body, status } = await makeMeisterTaskRequest(
			ctx.key,
			operation.method,
			operation.path,
			request,
			fields.some((field) => field.in === 'query' && field.name === 'page'),
		);
		const fallback = () =>
			MeisterTaskFallbackSchema.parse({
				ok: true,
				status,
				...(body === undefined ? {} : { body }),
			});
		let output: unknown;
		if (body === undefined) {
			output = fallback();
		} else {
			const result = getMeisterTaskOutputSchema(id).safeParse(body);
			if (!result.success && operation.method === 'GET') {
				const issue = result.error.issues[0];
				throw new Error(
					`MeisterTask ${id} response did not match its documented schema at ${issue?.path.join('.') || 'response'}`,
				);
			}
			output = result.success ? result.data : fallback();
		}
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'meistertask.operation',
				{ operationId: id },
				'completed',
			);
		return output as MeisterTaskOperationOutputs[Id];
	};
}
