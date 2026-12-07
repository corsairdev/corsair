import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { callMagicpatternsTool } from '../client';
import type { MagicpatternsContext } from '../index';
import {
	getMagicpatternsInputSchema,
	getMagicpatternsOutputSchema,
	magicpatternsOperationFor,
} from './json-schema';
import type {
	MagicpatternsOperationId,
	MagicpatternsOperationInputs,
	MagicpatternsOperationOutputs,
} from './operation-types';

export type MagicpatternsOperationEndpoint<
	Id extends MagicpatternsOperationId,
> = CorsairEndpoint<
	MagicpatternsContext,
	MagicpatternsOperationInputs[Id],
	MagicpatternsOperationOutputs[Id]
>;

/**
 * One endpoint per Magic Patterns MCP tool: validate the arguments against the tool's
 * input schema, call the tool, and parse its result with the operation's
 * output schema: the tool's published one, or the text result for tools that
 * publish none.
 */
export function createMagicpatternsOperation<
	Id extends MagicpatternsOperationId,
>(id: Id): MagicpatternsOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = magicpatternsOperationFor(id);
		// Send what was validated, not the caller's object.
		const args = getMagicpatternsInputSchema(id).parse(input ?? {});

		const result = await callMagicpatternsTool(
			operation.tool,
			args,
			ctx.key,
			operation.result === 'structured',
		);

		// The output schema is the tool's published one; a result that doesn't
		// match it is an error, never replaced with a default.
		const parsed = getMagicpatternsOutputSchema(id).parse(
			result,
		) as MagicpatternsOperationOutputs[Id];

		// File contents, prompts and project names are user content: log only which operation ran.
		await logEventFromContext(
			ctx,
			'magicpatterns.operation',
			{ operationId: id },
			'completed',
		);
		return parsed;
	};
}
