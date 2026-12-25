import { createHash } from 'node:crypto';
import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { unshaped } from './client';

const hook = z.object({
	id: z.string().min(1),
	attributes: z.object({
		title: z.string(),
		url: z.string(),
		active: z.boolean(),
		triggers: z.array(z.string()),
		responses: z.array(z.string()),
		secret: z.string().min(1),
	}),
});
type Hook = z.output<typeof hook>;
const one = z.object({ data: hook });
const many = z.object({
	data: z.array(hook),
	meta: z.object({ pagination: z.object({ total_pages: z.number() }) }),
});
const SETTINGS = {
	triggers: ['ANY'],
	responses: ['RELEVANT'],
	deliveries: ['JSON'],
	active: true,
};
const mark = (url: string) =>
	createHash('sha256').update(url).digest('hex').slice(0, 16);
const name = (url: string) => `Corsair ${mark(url)}`;
// The saved ID knows the address too, so a webhook of someone else is never touched.
const save = ({ id, attributes }: Hook) => `${id}-${mark(attributes.url)}`;
const armed = ({ attributes }: Hook, target: string) =>
	attributes.active &&
	attributes.url === target &&
	attributes.triggers.join() === 'ANY' &&
	attributes.responses.join() === 'RELEVANT';

async function all(key: string) {
	const found: Hook[] = [];
	for (let page = 1; ; page++) {
		const { data, meta } = many.parse(
			await unshaped(key, 'webhooks.list', { page, limit: 100 }),
		);
		found.push(...data);
		if (!data.length || page >= meta.pagination.total_pages) return found;
	}
}

/** One webhook gets every event. The server makes its secret. */
export async function subscribe(
	ctx: { key: string },
	{ target, current }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	try {
		const same = (await all(ctx.key)).filter(
			({ attributes }) => attributes.url === target,
		);
		const kept =
			same.find((one) => save(one) === current?.vendorId) ??
			// One that was made before its ID was saved. A webhook with another title is not ours.
			same.find(({ attributes }) => attributes.title === name(target));
		if (kept && armed(kept, target))
			return { vendorId: save(kept), secret: kept.attributes.secret };
		const { data } = one.parse(
			kept
				? await unshaped(ctx.key, 'webhooks.update', {
						webhookId: kept.id,
						...SETTINGS,
					})
				: await unshaped(ctx.key, 'webhooks.create', {
						title: name(target),
						url: target,
						...SETTINGS,
					}),
		);
		if (!armed(data, target))
			throw new Error(
				'Firefly III did not switch the webhook on. Check webhooks.list before retrying.',
			);
		return { vendorId: save(data), secret: data.attributes.secret };
	} catch (error) {
		if (error instanceof ApiError && error.status === 404)
			throw new WebhookSubscribeError(
				'needs_admin',
				undefined,
				'Webhooks are switched off in this Firefly III. Whoever runs the server sets ALLOW_WEBHOOKS=true',
			);
		throw error;
	}
}

export async function unsubscribe(
	ctx: { key: string },
	{ vendorId }: { vendorId: string },
): Promise<void> {
	const find = async () => {
		try {
			return (await all(ctx.key)).find((one) => save(one) === vendorId);
		} catch (error) {
			// It sends nothing now, but would again once webhooks are switched on.
			if (error instanceof ApiError && error.status === 404)
				error.message =
					'Webhooks are switched off in this Firefly III, so the webhook of Corsair could not be removed. Remove it there, or try again when they are on';
			throw error;
		}
	};
	const ours = await find();
	if (!ours) return;
	try {
		await unshaped(ctx.key, 'webhooks.delete', { webhookId: ours.id });
	} catch (error) {
		// One that someone else removed in the meantime gets a 401 here, so the list decides.
		const unsure =
			error instanceof ApiError && [401, 404].includes(error.status);
		if (!unsure || (await find())) throw error;
	}
}
