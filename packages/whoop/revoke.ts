import { WHOOP_API_BASE } from './target';

export type WhoopRevokeResult = 'revoked' | 'failed' | 'noToken';

/**
 * Ends the app's access for the member the token belongs to (`DELETE
 * /v2/user/access`), as WHOOP asks of an app the member disconnects:
 * https://developer.whoop.com/docs/developing/oauth ("Revoking an Access
 * Token"). WHOOP then stops sending that member's webhooks. The grant is one
 * per member and app, so it ends for every tenant connected as that member.
 * Never throws for a refusal, and never puts the token in a message.
 */
export async function revokeWhoopAccess(
	key: string | undefined,
	signal?: AbortSignal,
): Promise<WhoopRevokeResult> {
	if (!key) return 'noToken';
	const response = await fetch(`${WHOOP_API_BASE}/v2/user/access`, {
		method: 'DELETE',
		headers: { Accept: 'application/json', Authorization: `Bearer ${key}` },
		...(signal ? { signal } : {}),
	});
	return response.ok ? 'revoked' : 'failed';
}
