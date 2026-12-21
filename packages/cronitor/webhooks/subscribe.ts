import { createHash } from 'node:crypto';
import type { WebhookSubscribeRequest } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';

const row = z.object({
	label: z.string(),
	service: z.literal('webhook'),
	signing_enabled: z.boolean(),
});
const page = z.object({ integrations: z.array(row) });
const made = row.extend({
	signing_enabled: z.literal(true),
	signing_secret: z.string().regex(/^whsec_[A-Za-z0-9+/]+={0,2}$/),
});
type Context = { key: string };
// The vendor hides webhook URLs after creation and never returns the
// signing key again. Bind the label to the target, and never rotate or
// adopt a pre-existing destination whose signing key Hub does not hold.
const labelFor = (target: string) =>
	'Corsair-' + createHash('sha256').update(target).digest('hex').slice(0, 24);
export async function subscribe(ctx: Context, req: WebhookSubscribeRequest) {
	let url: URL;
	try {
		url = new URL(req.target);
	} catch {
		throw new Error('Invalid Monitor.io target');
	}
	if (url.protocol !== 'https:' || url.username || url.password || url.hash)
		throw new Error('Invalid Monitor.io target');
	const label = labelFor(req.target);
	if (req.current && req.current.vendorId !== label)
		throw new Error(
			'Monitor.io receiver changed. Remove the previous integration first.',
		);
	const existing = page.safeParse(
		await send(ctx.key, 'integrations.list', { service: 'webhook', label }),
	);
	if (!existing.success)
		throw new Error('Invalid Monitor.io integration response');
	if (existing.data.integrations.length) {
		const match = existing.data.integrations[0];
		if (
			req.current &&
			match?.label === label &&
			match.signing_enabled &&
			existing.data.integrations.length === 1
		)
			return { vendorId: label };
		throw new Error(
			'Check the existing Monitor.io destination before registering it again.',
		);
	}
	const response = await send(ctx.key, 'subscription.create', {
		body: {
			service: 'webhook',
			name: label,
			fields: { key: req.target },
			signing: true,
		},
	});
	const parsed = made.safeParse(response);
	if (!parsed.success || parsed.data.label !== label)
		throw new Error('Check the Monitor.io receiver before retrying.');
	return { vendorId: label, secret: parsed.data.signing_secret };
}
export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	if (!/^Corsair-[a-f0-9]{24}$/.test(vendorId))
		throw new Error('Invalid Monitor.io subscription ID');
	try {
		const reply = await send(ctx.key, 'subscription.remove', {
			service: 'webhook',
			label: vendorId,
		});
		if (!z.object({ deleted: z.literal(true) }).safeParse(reply).success)
			throw new Error('Check the Monitor.io destination before retrying.');
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
