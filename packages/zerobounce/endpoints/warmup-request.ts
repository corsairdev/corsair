import { toFileOutput } from 'corsair/http';
import type { ZeroBounceContext } from '..';
import type { ZeroBounceRequest } from '../client';
import {
	confirmedChange,
	downloadZeroBounceFile,
	makeZeroBounceRequest,
	tryGetStoredKey,
} from '../client';

type WarmupRequest = Omit<
	Extract<ZeroBounceRequest, { kind: 'warmup' }>,
	'kind'
>;

/**
 * The Warmup API takes its own team key (ZeroBounce ONE), not the validation
 * key the connection was made with. The default tenant can pass it as the
 * `warmupKey` option; every tenant can store it as `warmup_api_key`. A missing
 * key fails only the Warmup call, with a message saying which key to add.
 */
export async function warmupKey(ctx: ZeroBounceContext): Promise<string> {
	const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
	if (isDefaultTenant && ctx.options.warmupKey) return ctx.options.warmupKey;
	return (await tryGetStoredKey(() => ctx.keys?.get_warmup_api_key())) ?? '';
}

/** Sends a Warmup request. An empty body (a 204 or a bare 200) is undefined. */
// unknown: the endpoint's zod output schema parses the body.
export async function warmup(
	ctx: ZeroBounceContext,
	req: WarmupRequest,
): Promise<unknown> {
	const body = await makeZeroBounceRequest(await warmupKey(ctx), {
		kind: 'warmup',
		...req,
	});
	// An emptyOk route already reads an empty body as undefined, so a JSON
	// `null` stays null there and fails the change check.
	if (req.emptyOk) return body;
	return body === '' || body === null ? undefined : body;
}

/**
 * For routes that answer 204 or an empty 200: a success flag plus any body
 * fields. A reply that doesn't confirm the change throws (`confirmedChange`).
 */
// unknown: the raw body, shaped into the output here.
export function changed(
	body: unknown,
	method: string,
): Record<string, unknown> {
	return { ...confirmedChange(body, method), success: true };
}

export async function warmupFile(
	ctx: ZeroBounceContext,
	path: string,
	query: Record<string, string>,
	filename: string,
) {
	const file = await downloadZeroBounceFile(await warmupKey(ctx), {
		kind: 'warmup',
		method: 'GET',
		path,
		query,
	});
	return toFileOutput(file.bytes, file.contentType, { filename });
}
