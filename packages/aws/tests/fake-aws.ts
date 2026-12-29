import { Readable } from 'node:stream';
import { awsEndpointsNested } from '../endpoints/catalog';
import type { AwsContext } from '../index';

/** One request the SDK sent, as the fake handler saw it. */
export type SeenRequest = {
	method: string;
	hostname: string;
	path: string;
	query: Record<string, unknown>;
	headers: Record<string, string>;
	body: string;
};

export type FakeAnswer = {
	status?: number;
	headers?: Record<string, string>;
	body?: string | Uint8Array;
};

/**
 * A request handler for SDK clients: records each request and answers from
 * `answer`. No network.
 */
export function fakeHandler(
	answer: (request: SeenRequest, index: number) => FakeAnswer,
) {
	const seen: SeenRequest[] = [];
	const handler = {
		metadata: { handlerProtocol: 'http/1.1' },
		handle: async (request: {
			method: string;
			hostname: string;
			path: string;
			query?: Record<string, unknown>;
			headers: Record<string, string>;
			body?: unknown;
		}) => {
			let body = '';
			if (typeof request.body === 'string') body = request.body;
			else if (request.body instanceof Uint8Array)
				body = Buffer.from(request.body).toString('utf8');
			const record: SeenRequest = {
				method: request.method,
				hostname: request.hostname,
				path: request.path,
				query: request.query ?? {},
				headers: request.headers,
				body,
			};
			seen.push(record);
			const reply = answer(record, seen.length - 1);
			const bytes =
				typeof reply.body === 'string'
					? Buffer.from(reply.body)
					: Buffer.from(reply.body ?? '');
			return {
				response: {
					statusCode: reply.status ?? 200,
					reason: undefined,
					headers: { 'x-amzn-requestid': 'req-1', ...(reply.headers ?? {}) },
					body: Readable.from([bytes]),
				},
			};
		},
		updateHttpClientConfig: () => undefined,
		httpHandlerConfigs: () => ({}),
		destroy: () => undefined,
	};
	return { handler, seen };
}

/** Test credentials (AWS's documented example key, never a real one). */
export const TEST_CREDENTIALS = {
	accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
	secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
};

export function testCtx(
	key: string = JSON.stringify({ ...TEST_CREDENTIALS, region: 'eu-west-1' }),
): AwsContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: {},
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AwsContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
export type AnyEndpoint = (ctx: AwsContext, input: unknown) => Promise<unknown>;

export function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = awsEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}
