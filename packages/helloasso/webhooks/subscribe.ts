import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { request } from '../client';

type Context = { key: string };

const mine = z.array(z.looseObject({ organizationSlug: z.string().min(1) }));
const made = z.looseObject({ signatureKey: z.string().min(1) });

/** Only a partner gets signed notifications, and a partner acts through a sign-in of the association. */
function partner(ctx: Context) {
	if (!('token' in JSON.parse(ctx.key)))
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'HelloAsso signs notifications only for partners. Connect through a partner app to get events.',
		);
}

/** The association someone signed in for. */
async function organization(ctx: Context) {
	const found = mine.safeParse(
		await request(ctx.key, 'organizations.listMine', {}),
	);
	if (!found.success || found.data.length !== 1)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'HelloAsso did not name one association for this sign-in.',
		);
	return found.data[0]!.organizationSlug;
}

export async function subscribe(
	ctx: Context,
	{ target }: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	partner(ctx);
	const organizationSlug = await organization(ctx);
	try {
		// One address for all types. Setting it again keeps a single one, and the reply has its key.
		const reply = made.safeParse(
			await request(ctx.key, 'partner.setOrganizationNotifications', {
				organizationSlug,
				url: target,
			}),
		);
		if (!reply.success)
			throw new Error('HelloAsso gave no signing key for the notifications.');
		return { vendorId: organizationSlug, secret: reply.data.signatureKey };
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('needs_admin');
		throw error;
	}
}

export async function unsubscribe(
	ctx: Context,
	{ vendorId }: { vendorId: string },
) {
	partner(ctx);
	// After a new sign-in or a new name the association can be another one, whose address is not ours to remove.
	if ((await organization(ctx)) !== vendorId)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'This sign-in is for another association now, so the old notification address was left in place. Remove it in HelloAsso.',
		);
	try {
		await request(ctx.key, 'partner.deleteOrganizationNotifications', {
			organizationSlug: vendorId,
		});
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}
