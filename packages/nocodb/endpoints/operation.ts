import type { CorsairEndpoint } from 'corsair/core';
import { asRecord } from 'corsair/core';
import type { NocoDBRequestConfig } from '../client';
import { makeNocoDBRequest } from '../client';
import type { NocoDBContext } from '../index';
import { NocoDBOperationDefinitions } from './operations';
import type {
	NocoDBOperationInput,
	NocoDBOperationInputFor,
	NocoDBOperationKey,
	NocoDBOperationOutput,
	NocoDBOperationOutputFor,
} from './types';

export type NocoDBCallContext = {
	key?: string;
	options?: NocoDBRequestConfig;
};

const currencyOptionNames = [
	['currency_code', 'code'],
	['currency_locale', 'locale'],
] as const;
const validationOptionNames = [['validate', 'validation']] as const;

function normalizeFieldWrite(
	field: object,
	format: NocoDBRequestConfig['fieldOptionNames'],
): object {
	const entry = asRecord(field);
	const options = asRecord(entry?.options);
	if (!entry || !options) return field;
	let names: ReadonlyArray<readonly [string, string]>;
	switch (entry.type) {
		case 'Currency':
			names = currencyOptionNames;
			break;
		case 'Email':
		case 'PhoneNumber':
		case 'URL':
			names = validationOptionNames;
			break;
		default:
			return field;
	}
	const normalized = { ...options };
	for (const [current, legacy] of names) {
		const value = options[current] ?? options[legacy];
		delete normalized[format === 'legacy' ? current : legacy];
		if (value !== undefined)
			normalized[format === 'legacy' ? legacy : current] = value;
	}
	return { ...entry, options: normalized };
}

function normalizeWriteBody(
	key: NocoDBOperationKey,
	body: NocoDBOperationInput['body'],
	format: NocoDBRequestConfig['fieldOptionNames'],
) {
	if (key !== 'tableCreate' && key !== 'fieldCreate' && key !== 'fieldUpdate')
		return body;
	const entry = asRecord(body);
	if (!entry) return body;
	if (key !== 'tableCreate') return normalizeFieldWrite(entry, format);
	return Array.isArray(entry.fields)
		? {
				...entry,
				fields: entry.fields.map((field) => normalizeFieldWrite(field, format)),
			}
		: body;
}

async function requestNocoDBOperation(
	context: NocoDBCallContext,
	key: NocoDBOperationKey,
	input: NocoDBOperationInput,
): Promise<NocoDBOperationOutput> {
	const definition = NocoDBOperationDefinitions[key];
	definition.inputSchema.parse(input);
	const endpoint = definition.path.replace(
		/\{([^}]+)\}/g,
		(_match, name: string) => {
			const value = Object.getOwnPropertyDescriptor(input.path, name)?.value;
			if (
				(typeof value !== 'string' && typeof value !== 'number') ||
				value === ''
			) {
				throw new Error(`Missing NocoDB path parameter: ${name}`);
			}
			if (value === '.' || value === '..') {
				throw new Error(`Invalid NocoDB path parameter: ${name}`);
			}
			return encodeURIComponent(String(value));
		},
	);
	const response = await makeNocoDBRequest<NocoDBOperationOutput>(
		endpoint,
		context.key,
		{
			method: definition.method,
			baseUrl: context.options?.baseUrl,
			authHeader: context.options?.authHeader,
			body: normalizeWriteBody(
				key,
				input.body,
				context.options?.fieldOptionNames,
			),
			query: input.query,
		},
	);
	return response;
}

export async function executeNocoDBOperation(
	context: NocoDBCallContext,
	key: NocoDBOperationKey,
	input: NocoDBOperationInput,
): Promise<NocoDBOperationOutput> {
	const response = await requestNocoDBOperation(context, key, input);
	NocoDBOperationDefinitions[key].outputSchema.parse(response);
	return response;
}

export function createNocoDBOperation<Key extends NocoDBOperationKey>(
	key: Key,
): CorsairEndpoint<
	NocoDBContext,
	NocoDBOperationInputFor<Key>,
	NocoDBOperationOutputFor<Key>
>;
export function createNocoDBOperation(
	key: NocoDBOperationKey,
): CorsairEndpoint<NocoDBContext, NocoDBOperationInput, NocoDBOperationOutput>;
export function createNocoDBOperation(
	key: NocoDBOperationKey,
): CorsairEndpoint<NocoDBContext, NocoDBOperationInput, NocoDBOperationOutput> {
	return async (context, input) => {
		const response = await requestNocoDBOperation(
			{ key: context.key, options: context.options },
			key,
			input,
		);
		return NocoDBOperationDefinitions[key].outputSchema.parse(response);
	};
}
