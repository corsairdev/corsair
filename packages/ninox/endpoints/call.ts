import { asRecord, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { NinoxContext } from '..';
import type { NinoxRequest } from '../client';
import { makeNinoxRequest } from '../client';
import { NinoxWorkspaceIdSchema } from './types';

type LogFields = Record<string, string | number | boolean | undefined>;

/** A parsed input once its workspace id is settled. */
type Scoped<T> = Omit<T, 'workspaceId'> & { workspaceId: string };

const WHERE_TO_FIND =
	'In Ninox, open the workspace: the address is go.ninox.com/<organization id>/<workspace id>/home, and the workspace id is the second one. The API key must be created in that same workspace (Settings > API and connections).';

// A blank option or saved value counts as unset, and a pasted one can carry a
// stray space.
function present(value: string | null | undefined): string | undefined {
	const trimmed = value?.trim();
	return trimmed ? trimmed : undefined;
}

/**
 * Picks the workspace for a call: the input's own id, then the plugin option,
 * then the id saved with the connection. A Ninox key works in one workspace and
 * no route lists them, so with none of the three the call cannot be made.
 *
 * The input's id is already checked by its schema. The option and the saved id
 * are checked here, so a pasted address or a short id fails before it is sent.
 */
export async function resolveWorkspaceId(
	ctx: NinoxContext,
	fromInput: string | undefined,
): Promise<string> {
	if (fromInput) return fromInput;
	const fromOption = present(ctx.options.workspaceId);
	// The SDK run without a database has no key store at all.
	const chosen = fromOption ?? present(await ctx.keys?.get_workspace_id?.());
	if (!chosen) {
		throw new Error(
			`Ninox needs a workspace id. Pass workspaceId, or save the workspace id with the Ninox connection. ${WHERE_TO_FIND}`,
		);
	}
	if (!NinoxWorkspaceIdSchema.safeParse(chosen).success) {
		const source = fromOption
			? 'in the plugin options'
			: 'saved with the connection';
		throw new Error(
			// The value itself stays out: a pasted key or address could be in it.
			`The Ninox workspace id ${source} is not twelve lowercase letters or digits. ${WHERE_TO_FIND}`,
		);
	}
	return chosen;
}

/**
 * Validates the input, sends the request, shapes and validates the response,
 * then logs the event. Record values hold customer data, so only the ids and
 * counts `log` picks are logged.
 */
export async function call<
	Input extends z.ZodType<{ workspaceId?: string }>,
	Output extends z.ZodType,
>(
	ctx: NinoxContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: Scoped<z.output<Input>>) => NinoxRequest,
	options: {
		// unknown: raw is the response body. The output schema validates whatever
		// this returns.
		shape?: (raw: unknown, parsed: Scoped<z.output<Input>>) => unknown;
		log?: (
			parsed: Scoped<z.output<Input>>,
			result: z.output<Output>,
		) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const input = operation.input.parse(rawInput ?? {});
	const parsed: Scoped<z.output<Input>> = {
		...input,
		workspaceId: await resolveWorkspaceId(ctx, input.workspaceId),
	};
	const raw = await makeNinoxRequest(ctx.key, toRequest(parsed));
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`ninox.${operation.event}`,
		options.log?.(parsed, result) ?? {},
		'completed',
	);
	return result;
}

/**
 * Lifts the `data` block out of a list response. Ninox wraps every collection in
 * `{ data, page_info }`, and the key inside `data` differs per route, so each
 * caller names it.
 */
// unknown: the provider's envelope, read field by field.
export function dataList(
	raw: unknown,
	key: string,
): { items: unknown[]; pageInfo?: unknown } {
	const envelope = asRecord(raw);
	const items = envelope?.data;
	if (!Array.isArray(items)) {
		throw new Error(`Expected a Ninox ${key} array, got ${typeof items}`);
	}
	return { items, pageInfo: envelope?.page_info };
}

/** Reads the `data` object out of a single-resource response. */
// unknown: the provider's envelope, read field by field.
export function dataObject(raw: unknown): Record<string, unknown> {
	const data = asRecord(asRecord(raw)?.data);
	if (!data) {
		throw new Error(`Expected a Ninox data object, got ${typeof raw}`);
	}
	return data;
}
