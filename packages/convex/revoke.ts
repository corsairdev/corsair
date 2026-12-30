import { z } from 'zod';
import { CONVEX_MANAGEMENT_API_BASE } from './client';

const TokenDetailsSchema = z.object({ teamId: z.number().int() });

/**
 * Deletes a sign-in's team token at Convex. The delete call wants the team ID,
 * which only the token itself can tell. Never throws for a refusal, and never
 * puts the token in a message.
 * https://docs.convex.dev/management-api/delete-team-access-token
 */
export async function deleteConvexToken(
	token: string | undefined,
	signal?: AbortSignal,
): Promise<'revoked' | 'failed' | 'noToken'> {
	if (!token) return 'noToken';
	const send = (path: string, init: RequestInit = {}) =>
		fetch(`${CONVEX_MANAGEMENT_API_BASE}${path}`, {
			...init,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			...(signal ? { signal } : {}),
		});
	const details = await send('/token_details');
	// Convex no longer knows the token: the person already removed the app.
	if (details.status === 401) return 'revoked';
	if (!details.ok) return 'failed';
	const team = TokenDetailsSchema.safeParse(
		await details.json().catch(() => null),
	);
	if (!team.success) return 'failed';
	const deleted = await send(`/teams/${team.data.teamId}/delete_access_token`, {
		method: 'POST',
		body: JSON.stringify({ id: token }),
	});
	return deleted.ok ? 'revoked' : 'failed';
}
