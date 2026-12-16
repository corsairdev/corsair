import type { CorsairWebhook, WebhookRequest } from 'corsair/core';
import type { DigitsContext, InternalDigitsPlugin } from '../index';
import { digitsWebhooks } from './index';

type Hooks = InternalDigitsPlugin['webhookHooks'];
type Delivery = WebhookRequest<Record<string, unknown>>;
type Before = (
	ctx: DigitsContext,
	args: Delivery,
) =>
	| {
			ctx: DigitsContext;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }
	| Promise<{
			ctx: DigitsContext;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }>;

export function guardDigitsHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	// The provider tree uses known event types. A dynamic group/action lookup needs
	// the common webhook envelope so the corresponding validator can be called.
	const events = digitsWebhooks as unknown as Record<
		string,
		Record<
			string,
			CorsairWebhook<DigitsContext, Record<string, unknown>, unknown>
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
							before: async (ctx: DigitsContext, args: Delivery) => {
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
