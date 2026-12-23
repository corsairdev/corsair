import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { SearchApiContext } from '../context';
import { engineSpecUrl, findEngine, searchEngines } from '../engines';
import type {
	EngineGetInput,
	EngineGetResponse,
	EngineListInput,
	EngineListResponse,
} from './types';
import {
	EngineGetInputSchema,
	EngineGetResponseSchema,
	EngineListInputSchema,
	EngineListResponseSchema,
} from './types';

// Both read the list shipped with the plugin (engines-data.ts), so they make no call to SearchAPI and use no search.

export const listEngines: CorsairEndpoint<
	SearchApiContext,
	EngineListInput,
	EngineListResponse
> = async (ctx, input) => {
	const {
		search,
		limit = 20,
		offset = 0,
	} = EngineListInputSchema.parse(input ?? {});
	const matches = searchEngines(search);
	const engines = matches.slice(offset, offset + limit).map((engine) => ({
		id: engine.id,
		title: engine.title,
		summary: engine.summary,
		required: engine.params.filter((p) => p.required).map((p) => p.name),
	}));
	await logEventFromContext(
		ctx,
		'searchapi.engines.list',
		{ count: engines.length },
		'completed',
	);
	return EngineListResponseSchema.parse({ total: matches.length, engines });
};

export const getEngine: CorsairEndpoint<
	SearchApiContext,
	EngineGetInput,
	EngineGetResponse
> = async (ctx, input) => {
	const parsed = EngineGetInputSchema.parse(input ?? {});
	const engine = findEngine(parsed.engine);
	if (!engine) {
		throw new Error(
			`searchapi: no engine "${parsed.engine}" in this list. Find one with engines.list. An engine SearchAPI added since still works in searches.run.`,
		);
	}
	await logEventFromContext(
		ctx,
		'searchapi.engines.get',
		{ count: 1 },
		'completed',
	);
	return EngineGetResponseSchema.parse({
		engine: { ...engine, spec: engineSpecUrl(engine.id) },
	});
};
