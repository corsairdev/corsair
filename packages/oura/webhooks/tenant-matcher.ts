import type { RawWebhookRequest, WebhookTenantMatch } from 'corsair/core';
import { firstString, getOAuthAccessToken, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { makeOuraRequest, ouraTokenUrl } from '../client';
import type { OuraContext } from '../index';

const identity = z.object({ id: z.string().min(1) });

export async function resolveOuraUser(token: string) {
	// Read only the identifier. Bypass profile hooks and legacy local persistence.
	return identity.parse(
		await makeOuraRequest('usercollection/personal_info', token),
	).id;
}

// The callback writes the routing link separately from the grant. An interrupted
// reconnect can leave the previous user's link attached to the account.
export async function matchesCurrentLogin(ctx: OuraContext, userId: string) {
	const keys = ctx.keys;
	if (!keys || !('get_integration_credentials' in keys)) return false;
	const token = await getOAuthAccessToken(
		{ keys, tenantId: ctx.tenantId ?? 'default' },
		{
			plugin: 'oura',
			tokenUrl: ouraTokenUrl,
			tokenAuthMethod: 'body',
		},
	);
	const owner = await resolveOuraUser(token);
	if ((await keys.get_access_token()) !== token)
		throw new Error('Oura login changed during verification');
	return owner === userId && (await keys.get_user_id()) === userId;
}

// Oura webhook callbacks include user_id for the subscribed ring owner.
// See https://cloud.ouraring.com/v2/docs
export function matchOuraTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = readBodyRecord(request);
	if (!body) return null;

	const userId = firstString([body.user_id]);
	if (!userId) return null;

	return { linkType: 'user_id', externalId: userId };
}
