import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { GoogleAdsContext } from '..';
import type { GoogleAdsRequest } from '../client';
import { customerPathId, makeGoogleAdsRequest } from '../client';

type LogFields = Record<string, string | number | boolean | undefined>;

/**
 * The two optional headers a call sends beyond the token.
 *
 * - `developer-token`: Google stopped requiring it on 2026-09-09 and ignores it
 *   now; the access level comes from the Google Cloud project that owns the
 *   OAuth client. One stored on the integration by an older setup is still
 *   sent, and a missing one is fine.
 * - `login-customer-id`: the manager account a call goes through, which
 *   differs per user, so it is read per connection. The call's own
 *   `loginCustomerId` wins, then the account's `login_customer_id`, then the
 *   integration-level value older oauth_2 setups stored.
 *
 * Managed connections have no integration credentials (Corsair holds the
 * OAuth client), so those are read only when the key manager has them.
 */
export async function clientConfig(
	ctx: GoogleAdsContext,
	callLoginCustomerId?: string,
): Promise<{ developerToken?: string; loginCustomerId?: string }> {
	const keys = ctx.keys;
	const integration =
		'get_integration_credentials' in keys
			? await keys.get_integration_credentials()
			: undefined;
	const developerToken = integration?.developer_token?.trim() || undefined;
	const login =
		callLoginCustomerId?.trim() ||
		(await keys.get_login_customer_id())?.trim() ||
		integration?.login_customer_id?.trim();
	// The header takes digits only, like a path id, so `123-456-7890` is
	// normalised the same way.
	return {
		developerToken,
		loginCustomerId: login ? customerPathId(login) : undefined,
	};
}

/**
 * The call's own `loginCustomerId`, on the inputs that take one.
 *
 * unknown: `call` is generic over its input schema, and only the
 * customer-scoped inputs declare this field, so it is read by shape.
 */
function loginCustomerIdOf(parsed: unknown): string | undefined {
	if (typeof parsed !== 'object' || parsed === null) return undefined;
	if (!('loginCustomerId' in parsed)) return undefined;
	const value = parsed.loginCustomerId;
	return typeof value === 'string' ? value : undefined;
}

/**
 * Validates the input, sends the request, validates the response, then logs the
 * event. The log payload is a count or a flag: a customer id is account data
 * and stays out of event payloads.
 */
export async function call<Input extends z.ZodType, Output extends z.ZodType>(
	ctx: GoogleAdsContext,
	operation: { event: string; input: Input; output: Output },
	// unknown: raw caller input, parsed below by the operation's input schema.
	rawInput: unknown,
	toRequest: (parsed: z.output<Input>) => GoogleAdsRequest,
	options: {
		shape?: (
			raw: unknown, // unknown: validated by the operation's output schema.
			parsed: z.output<Input>,
		) => unknown; // unknown: the output schema validates what shape returns.
		log?: (result: z.output<Output>) => LogFields;
	} = {},
): Promise<z.output<Output>> {
	const parsed = operation.input.parse(rawInput ?? {});
	const { developerToken, loginCustomerId } = await clientConfig(
		ctx,
		loginCustomerIdOf(parsed),
	);
	const raw = await makeGoogleAdsRequest(
		{ accessToken: ctx.key, developerToken, loginCustomerId },
		toRequest(parsed),
	);
	const result = operation.output.parse(
		options.shape ? options.shape(raw, parsed) : raw,
	);

	await logEventFromContext(
		ctx,
		`googleads.${operation.event}`,
		options.log?.(result) ?? {},
		'completed',
	);
	return result;
}

/** Log fields for a search: how many rows this response holds. */
export function rowCount(
	rows: { length: number } | null | undefined,
): LogFields {
	return { rows: rows?.length ?? 0 };
}
