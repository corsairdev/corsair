import { AuthMissingError } from '../auth/errors/auth-missing';
import type { CorsairKeyBuilderBase, WebhookHooks } from '../plugins';

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Checks if a value is a webhook object with match and handler properties.
 * @param value - The value to check
 * @returns True if the value is a webhook object
 */
export function isWebhook(
	value: unknown,
): value is { match: Function; handler: Function } {
	return (
		value !== null &&
		typeof value === 'object' &&
		'match' in value &&
		'handler' in value &&
		typeof (value as Record<string, unknown>).match === 'function' &&
		typeof (value as Record<string, unknown>).handler === 'function'
	);
}

// Errors from reading an account's own webhook key. A hook can throw the same
// kind of error for another app, and only this set tells the two apart.
const webhookKeyErrors = new WeakSet<Error>();

/** The account has no key to handle webhooks with, so sending the event again can't help. */
export const isWebhookKeyMissing = (error: unknown): boolean =>
	error instanceof Error &&
	webhookKeyErrors.has(error) &&
	// Most plugins write this message themselves instead of throwing the class.
	(error instanceof AuthMissingError ||
		error.message.includes('[auth-missing:'));

/**
 * Recursively binds webhooks in a tree structure with context and hooks.
 * Handles both flat (key -> webhook) and nested (key -> { key -> webhook }) structures.
 * Each webhook is an object with { match, handler }.
 * @param webhooks - The webhook tree to bind
 * @param hooks - Optional hooks to apply to webhook handlers
 * @param ctx - The context to bind to webhook handlers
 * @param webhooksTree - The output tree to populate with bound webhooks
 */
export function bindWebhooksRecursively({
	webhooks,
	hooks,
	ctx,
	webhooksTree,
	keyBuilder,
}: {
	webhooks: Record<string, unknown>;
	hooks: Record<string, unknown> | undefined;
	ctx: Record<string, unknown>;
	webhooksTree: Record<string, unknown>;
	keyBuilder?: CorsairKeyBuilderBase;
}): void {
	for (const [key, value] of Object.entries(webhooks)) {
		// we have to retype this now because it's nested webhooks
		const nodeHooks = hooks?.[key] as Record<string, unknown> | undefined;

		if (isWebhook(value)) {
			// it's a webhook object with match and handler - bind the handler with context
			const webhookHooks = nodeHooks as WebhookHooks | undefined;

			const boundHandler = async (request: unknown) => {
				const call = (callCtx: Record<string, unknown>, callRequest: unknown) =>
					value.handler(callCtx, callRequest);

				// A hub-verified event skips signature verification, but the key may be
				// the account's OAuth token the handler needs (Gmail, Calendar, Drive,
				// Outlook). A missing signing secret must not fail such an event.
				let key: unknown;
				if (keyBuilder) {
					try {
						key = await keyBuilder(ctx, 'webhook');
					} catch (err) {
						if (err instanceof Error) webhookKeyErrors.add(err);
						if ((request as { hubVerified?: boolean })?.hubVerified !== true)
							throw err;
					}
				}

				if (!webhookHooks?.before && !webhookHooks?.after) {
					return call({ ...ctx, key }, request);
				}

				return (async () => {
					const ctxWithKey = { ...ctx, key };

					const beforeResult = webhookHooks.before
						? await webhookHooks.before(ctxWithKey, request)
						: {
								ctx: ctxWithKey,
								args: request,
								continue: true as const,
								passToAfter: undefined,
							};
					// An intentional skip acknowledges the delivery without triggering a retry.
					if (beforeResult.continue === false) return { success: true };
					const res = await call(beforeResult.ctx, beforeResult.args);
					if (res?.success === true) {
						await webhookHooks.after?.(
							beforeResult.ctx,
							res,
							beforeResult.passToAfter,
						);
					}
					return res;
				})();
			};

			// return the bound webhook with both match and bound handler
			webhooksTree[key] = {
				match: value.match,
				handler: boundHandler,
			};
		} else if (value && typeof value === 'object') {
			// it's a nested object - recurse into it
			const nestedWebhooksTree: Record<string, unknown> = {};

			bindWebhooksRecursively({
				webhooks: value as Record<string, unknown>,
				hooks: nodeHooks as Record<string, unknown> | undefined,
				ctx,
				webhooksTree: nestedWebhooksTree,
				keyBuilder,
			});

			webhooksTree[key] = nestedWebhooksTree;
		}
	}
}
