import type { CorsairWebhook, WebhookRequest } from 'corsair/core';
import type { Channel3Context, InternalChannel3Plugin } from '../index';
import { channel3Webhooks } from './index';

type Hooks = InternalChannel3Plugin['webhookHooks'];
type Delivery = WebhookRequest<Record<string, unknown>>;
type Before = (
	ctx: Channel3Context,
	args: Delivery,
) =>
	| {
			ctx: Channel3Context;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }
	| Promise<{
			ctx: Channel3Context;
			args: Delivery;
			continue?: boolean;
			passToAfter?: string;
	  }>;

export function guardChannel3Hooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	// The provider tree uses known event types. A dynamic group/action lookup needs
	// the common webhook envelope so the corresponding validator can be called.
	const events = channel3Webhooks as unknown as Record<
		string,
		Record<
			string,
			CorsairWebhook<Channel3Context, Record<string, unknown>, unknown>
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
							before: async (ctx: Channel3Context, args: Delivery) => {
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
