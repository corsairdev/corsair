import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import { makeSlackFormRequest, SlackAPIError } from '../client';
import type { SlackContext } from '../index';
import type {
	SlackOperationId,
	SlackOperationInputs,
	SlackOperationOutputs,
} from './generated/operation-types';
import type { SlackOperation } from './manifest';
import { slackOperation } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import { userKey } from './user-key';

export type SlackOperationEndpoint<Id extends SlackOperationId> =
	CorsairEndpoint<
		SlackContext,
		SlackOperationInputs[Id],
		SlackOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/** A field name or list index; anything else is a caller's own key. */
const NAMED_SEGMENT = /^(?:\d+|[a-z][a-z0-9_]*)$/;

export function issueLocation(path: readonly PropertyKey[]): string {
	const kept: string[] = [];
	for (const segment of path) {
		const text = String(segment);
		if (!NAMED_SEGMENT.test(text)) break;
		kept.push(text);
	}
	return kept.join('.') || 'input';
}

/** The fields that failed, without quoting the values sent. */
export function describeIssues(id: string, issues: readonly Issue[]): string {
	return issues
		.slice(0, 5)
		.map((issue) => {
			if (issue.code === 'unrecognized_keys') {
				const count = issue.keys?.length ?? 1;
				const accepted = Object.keys(slackOperation(id).input.properties ?? {});
				return `${count} unknown field${count === 1 ? '' : 's'}; ${id} takes ${accepted.join(', ') || 'no fields'}`;
			}
			return `${issueLocation(issue.path)}: ${issue.message}`;
		})
		.join('; ');
}

/**
 * An id list given as an array or as a JSON array string ('["U1","U2"]').
 * A plain "U1,U2" string is already what Slack reads and stays as it is.
 */
function idList(value: unknown): unknown[] | null {
	if (Array.isArray(value)) return value;
	if (typeof value !== 'string' || !value.trim().startsWith('[')) return null;
	try {
		const parsed: unknown = JSON.parse(value);
		return Array.isArray(parsed) ? parsed : null;
	} catch {
		return null;
	}
}

/**
 * The token for this call. User-only methods need the person's token.
 * Either-token methods follow `as_user`; without it, reads use the person's
 * token when the connection has one (it sees their DMs and private channels)
 * and writes act as the bot.
 */
async function tokenFor(
	ctx: SlackContext,
	operation: SlackOperation,
	asUser: boolean | undefined,
): Promise<string> {
	if (operation.token === 'bot') return ctx.key;
	if (operation.token === 'user' || asUser === true) {
		return userKey(ctx, { required: true, operation: operation.id });
	}
	if (asUser === false) return ctx.key;
	return operation.defaultUser ? userKey(ctx) : ctx.key;
}

export function createSlackOperation<Id extends SlackOperationId>(
	id: Id,
): SlackOperationEndpoint<Id> {
	return async (ctx, input) => {
		const validated = inputSchema(id).safeParse(input ?? {});
		if (!validated.success) {
			throw new Error(
				`Invalid Slack request for ${id}: ${describeIssues(id, validated.error.issues)}`,
			);
		}
		const { as_user: asUser, ...fields } = (asRecord(validated.data) ??
			{}) as Record<string, unknown> & { as_user?: boolean };
		const operation = slackOperation(id);
		for (const name of operation.csv) {
			const ids = idList(fields[name]);
			if (ids) fields[name] = ids.join(',');
		}
		const token = await tokenFor(ctx, operation, asUser);
		const call = (key: string) =>
			makeSlackFormRequest<unknown>(operation.method, key, fields);
		let result: unknown;
		try {
			try {
				result = await call(token);
			} catch (error) {
				// A read that picked the person's token on its own falls back to the
				// bot when only the bot holds the scope (team.billing.info).
				const fellBack =
					asUser === undefined &&
					operation.token === 'both' &&
					token !== ctx.key &&
					error instanceof SlackAPIError &&
					error.code === 'missing_scope';
				if (!fellBack) throw error;
				result = await call(ctx.key);
			}
		} catch (error) {
			if (
				error instanceof SlackAPIError &&
				(error.code === 'missing_scope' ||
					error.code === 'not_allowed_token_type')
			) {
				throw new SlackAPIError(
					`${error.message}. slack.${id} calls ${operation.method}; reconnect Slack to grant its permissions${operation.token === 'user' ? ' (it acts as the person)' : ''}.`,
					error.code,
				);
			}
			throw error;
		}
		const parsed = outputSchema(id).safeParse(result);
		if (!parsed.success) {
			// The docs' examples and live responses drift, and a write has already
			// landed: return what Slack sent and say what differed.
			console.warn(
				`Unexpected Slack response for ${id}: ${describeIssues(id, parsed.error.issues)}`,
			);
		}
		// Inputs can hold message text: log the operation only.
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				`slack.${id}`,
				{ operationId: id, method: operation.method },
				'completed',
			);
		}
		return (parsed.success ? parsed.data : result) as SlackOperationOutputs[Id];
	};
}
