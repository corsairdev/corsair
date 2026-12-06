import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class NotionAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'NotionAPIError';
	}
}

const NOTION_API_BASE = 'https://api.notion.com';

export async function makeNotionRequest<T>(
	endpoint: string,
	apiKey: string,
	options: {
		version?: '2022-06-28' | '2026-12-01';
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
		body?: Record<string, unknown>;
		query?: Record<string, string | number | boolean | string[] | undefined>;
	} = {},
): Promise<T> {
	const { method = 'GET', body, query } = options;

	const config: OpenAPIConfig = {
		BASE: NOTION_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${apiKey}`,
			'Notion-Version': options.version ?? '2022-06-28',
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json; charset=utf-8',
		query,
	};

	try {
		const response = await request<T>(config, requestOptions);
		return response;
	} catch (error: unknown) {
		// replaced 'any' with 'unknown' preventing runtime failures.
		if (error instanceof ApiError) {
			if (error?.body?.message) {
				throw new NotionAPIError(error.body.message, error.body.code);
			}
		}
		if (error instanceof Error) {
			throw new NotionAPIError(error.message);
		}
		throw new NotionAPIError('Unknown error');
	}
}

/**
 * One call for the generated operations (endpoints/operations.ts). A failed
 * call throws core's ApiError as it is: its status, retry-after and Notion's
 * `{ code, message }` body reach the error handlers, and its message already
 * carries Notion's reason.
 */
export async function sendNotionRequest<T>(
	apiKey: string,
	options: ApiRequestOptions,
	version: string,
): Promise<T> {
	const config: OpenAPIConfig = {
		BASE: NOTION_API_BASE,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: { 'Notion-Version': version },
	};
	return request<T>(config, options);
}
