import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { HelixdbContext } from '..';
import type { HelixFlags } from '../client';
import {
	defined,
	helixRequest,
	projectCypher,
	projectHealth,
	projectObject,
} from '../client';
import {
	CypherInput,
	CypherOutput,
	DiagnosticsInput,
	EmptyInput,
	HealthOutput,
	ObjectOutput,
	QueryInput,
	SqlInput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	HelixdbContext,
	z.input<I>,
	z.output<O>
>;

function target(ctx: HelixdbContext) {
	return {
		key: ctx.key,
		baseUrl: ctx.options?.baseUrl,
		databaseId: ctx.options?.databaseId,
	};
}

function flagsOf(input: HelixFlags): HelixFlags {
	return {
		warm: input.warm,
		require_writer: input.require_writer,
		await_durable: input.await_durable,
	};
}

const runQuery: Endpoint<typeof QueryInput, typeof ObjectOutput> = async (
	ctx,
	raw,
) => {
	const parsed = QueryInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'POST',
		path: '/v2/query',
		flags: flagsOf(parsed),
		body: defined({
			request_type: parsed.request_type,
			query: parsed.query,
			query_name: parsed.query_name,
			parameters: parsed.parameters,
			parameter_types: parsed.parameter_types,
			search_consistency: parsed.search_consistency,
		}),
	});
	return ObjectOutput.parse(projectObject(body));
};

const runCypher: Endpoint<typeof CypherInput, typeof CypherOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CypherInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'POST',
		path: '/v2/cypher',
		flags: flagsOf(parsed),
		body: defined({
			query: parsed.query,
			parameters: parsed.parameters,
			query_name: parsed.query_name,
		}),
	});
	return CypherOutput.parse(projectCypher(body));
};

const explainCypher: Endpoint<typeof CypherInput, typeof ObjectOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CypherInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'POST',
		path: '/v2/cypher/explain',
		flags: flagsOf(parsed),
		body: defined({
			query: parsed.query,
			parameters: parsed.parameters,
			query_name: parsed.query_name,
		}),
	});
	return ObjectOutput.parse(projectObject(body));
};

const runSql: Endpoint<typeof SqlInput, typeof CypherOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SqlInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'POST',
		path: '/v2/sql',
		flags: flagsOf(parsed),
		body: defined({
			query: parsed.query,
			parameters: parsed.parameters,
			query_name: parsed.query_name,
			mappings: parsed.mappings,
		}),
	});
	return CypherOutput.parse(projectCypher(body));
};

const explainSql: Endpoint<typeof SqlInput, typeof ObjectOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SqlInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'POST',
		path: '/v2/sql/explain',
		flags: flagsOf(parsed),
		body: defined({
			query: parsed.query,
			parameters: parsed.parameters,
			query_name: parsed.query_name,
			mappings: parsed.mappings,
		}),
	});
	return ObjectOutput.parse(projectObject(body));
};

const getDiagnostics: Endpoint<
	typeof DiagnosticsInput,
	typeof ObjectOutput
> = async (ctx, raw) => {
	const parsed = DiagnosticsInput.parse(raw);
	const body = await helixRequest<unknown>({
		...target(ctx),
		method: 'GET',
		path: '/v2/diagnostics',
		query: { audit: parsed.audit },
	});
	return ObjectOutput.parse(projectObject(body));
};

function health(
	path: '/healthz' | '/readyz' | '/health',
): Endpoint<typeof EmptyInput, typeof HealthOutput> {
	return async (ctx, raw) => {
		EmptyInput.parse(raw);
		await helixRequest<unknown>({
			...target(ctx),
			method: 'GET',
			path,
		});
		return HealthOutput.parse(projectHealth());
	};
}

export const helixdbEndpointsNested = {
	query: { run: runQuery },
	cypher: { run: runCypher, explain: explainCypher },
	sql: { run: runSql, explain: explainSql },
	diagnostics: { get: getDiagnostics },
	health: {
		live: health('/healthz'),
		ready: health('/readyz'),
		gateway: health('/health'),
	},
} as const;
