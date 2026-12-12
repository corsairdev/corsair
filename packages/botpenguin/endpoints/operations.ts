import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BotpenguinRequest } from '../client';
import { makeBotpenguinRequest } from '../client';
import type { BotpenguinContext } from '../index';
import { objectOf } from '../privacy';
import {
	botpenguinInputFields,
	botpenguinOperationFor,
	getBotpenguinInputSchema,
	getBotpenguinOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BotpenguinOperationId,
	BotpenguinOperationInputs,
	BotpenguinOperationOutputs,
} from './operation-types';

export type BotpenguinOperationEndpoint<Id extends BotpenguinOperationId> =
	CorsairEndpoint<
		BotpenguinContext,
		BotpenguinOperationInputs[Id],
		BotpenguinOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										botpenguinInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
export function createBotpenguinOperation<Id extends BotpenguinOperationId>(
	id: Id,
): BotpenguinOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = botpenguinOperationFor(id);
		const parsedInput = getBotpenguinInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for botpenguin ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		const operationFields = botpenguinInputFields(id);
		const query: Record<string, string> = {};
		const body: Record<string, unknown> = {};
		let rawBody: unknown;
		for (const field of operationFields) {
			const value = parsedInput.data[field.name];
			if (value === undefined) continue;
			if (field.in === 'query') query[field.wire] = String(value);
			if (field.in === 'body') body[field.wire] = value;
			if (field.in === 'rawBody') rawBody = value;
		}
		if (id === 'whatsapp.sendMessage') {
			const message = objectOf(body.message);
			const field = body.type === 'image' ? 'source' : 'text';
			if (typeof message?.[field] !== 'string')
				throw new Error(`WhatsApp message type requires message.${field}`);
		}
		const request: BotpenguinRequest = {
			method: operation.method,
			path: operation.path,
			query,
			body:
				operation.request === 'json'
					? operation.bodyField
						? rawBody
						: body
					: undefined,
		};
		const result = await makeBotpenguinRequest(ctx.key, id, request);
		// The template API documents a successful status and headers without a response body.
		const candidate =
			result.output === undefined && id === 'whatsapp.sendTemplate'
				? { success: true }
				: result.output;
		const parsedOutput = getBotpenguinOutputSchema(id).safeParse(candidate);
		if (!parsedOutput.success) {
			throw new Error(
				`BotPenguin ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold inbox contacts, bot conversations and WhatsApp templates: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'botpenguin.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as BotpenguinOperationOutputs[Id];
	};
}
