import type { CorsairWebhook, WebhookRequest } from 'corsair/core';
import type { FinmoContext, InternalFinmoPlugin } from '../index';
import { finmoWebhooks } from './index';

type Hooks = InternalFinmoPlugin['webhookHooks'];
type Delivery = WebhookRequest<Record<string, unknown>>;
type Before = (
	ctx: FinmoContext,
	args: Delivery,
) =>
	| {
			ctx: FinmoContext;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }
	| Promise<{
			ctx: FinmoContext;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }>;

export function guardFinmoHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	// The provider tree uses known event types. A dynamic group/action lookup needs
	// the common webhook envelope so the corresponding validator can be called.
	const events = finmoWebhooks as unknown as Record<
		string,
		Record<
			string,
			CorsairWebhook<FinmoContext, Record<string, unknown>, unknown>
		>
	>;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					// The matching event validator checks the specific payload before this hook runs.
					const before = hook?.before as Before | undefined;
					const event = events[group]?.[action];
					if (!before || !event) return [action, hook];
					return [
						action,
						{
							...hook,
							before: async (ctx: FinmoContext, args: Delivery) => {
								const verified = await event.handler(ctx, {
									...args,
									payload: { ...args.payload },
								});
								if (!verified?.success) return { ctx, args, continue: true };
								return before(ctx, args);
							},
						},
					];
				}),
			),
		]),
	);
}
