import { logEventFromContext } from 'corsair/core';
import type { SiteSpeakAIContext } from '..';
import { makeSiteSpeakAIRequest, pathSegment } from '../client';
import { agencySchemas } from './schemas/agency';
import { coreSchemas } from './schemas/core';

type GenericRecord = Record<string, unknown>;
type QueryRecord = Record<string, string | number | boolean | undefined>;

type AgencyInput<K extends keyof typeof agencySchemas> =
	(typeof agencySchemas)[K]['input']['_output'];
type AgencyOutput<K extends keyof typeof agencySchemas> =
	(typeof agencySchemas)[K]['output']['_output'];
type CoreInput<K extends keyof typeof coreSchemas> =
	(typeof coreSchemas)[K]['input']['_output'];
type CoreOutput<K extends keyof typeof coreSchemas> =
	(typeof coreSchemas)[K]['output']['_output'];

export const agencyEndpoint =
	<K extends keyof typeof agencySchemas>(
		key: K,
		method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
		path: (input: AgencyInput<K>) => string,
		body?: (input: AgencyInput<K>) => GenericRecord | undefined,
		query?: (input: AgencyInput<K>) => QueryRecord | undefined,
		headers?: (input: AgencyInput<K>) => Record<string, string> | undefined,
	) =>
	async (
		ctx: SiteSpeakAIContext,
		input: AgencyInput<K>,
	): Promise<AgencyOutput<K>> => {
		const parsedInput = agencySchemas[key].input.parse(input) as AgencyInput<K>;
		const result = await makeSiteSpeakAIRequest<AgencyOutput<K>>(
			path(parsedInput),
			ctx.key,
			{
				method,
				body: body?.(parsedInput),
				query: query?.(parsedInput),
				headers: headers?.(parsedInput),
			},
		);
		const output = agencySchemas[key].output.parse(result) as AgencyOutput<K>;
		await logEventFromContext(
			ctx,
			`sitespeakai.agency.${String(key)}`,
			{ operation: String(key) },
			'completed',
		);
		return output;
	};

export const coreEndpoint =
	<K extends keyof typeof coreSchemas>(
		key: K,
		method: 'GET' | 'POST' | 'DELETE',
		path: (input: CoreInput<K>) => string,
		body?: (input: CoreInput<K>) => GenericRecord | undefined,
		query?: (input: CoreInput<K>) => QueryRecord | undefined,
	) =>
	async (
		ctx: SiteSpeakAIContext,
		input: CoreInput<K>,
	): Promise<CoreOutput<K>> => {
		const parsedInput = coreSchemas[key].input.parse(input) as CoreInput<K>;
		const result = await makeSiteSpeakAIRequest<CoreOutput<K>>(
			path(parsedInput),
			ctx.key,
			{ method, body: body?.(parsedInput), query: query?.(parsedInput) },
		);
		const output = coreSchemas[key].output.parse(result) as CoreOutput<K>;
		await logEventFromContext(
			ctx,
			`sitespeakai.${String(key)}`,
			{ operation: String(key) },
			'completed',
		);
		return output;
	};

export const clientPath = (id: string) => `agency/clients/${pathSegment(id)}`;
export const webhookPath = (id: string) => `agency/webhooks/${pathSegment(id)}`;
export const chatbotPath = (id: string) => pathSegment(id);
export const omit = <T extends GenericRecord>(value: T, ...keys: string[]) =>
	Object.fromEntries(
		Object.entries(value).filter(([key]) => !keys.includes(key)),
	) as Omit<T, string>;
