import { z } from 'zod';

export const twitchTokenUrl = 'https://id.twitch.tv/oauth2/token';

const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().int().positive(),
});

export function createTwitchAppAuth(clientId: string, clientSecret: string) {
	let cached: { token: string; expiresAt: number } | undefined;
	let pending: Promise<string> | undefined;

	async function acquire(): Promise<string> {
		const response = await fetch(twitchTokenUrl, {
			method: 'POST',
			body: new URLSearchParams({
				client_id: clientId,
				client_secret: clientSecret,
				grant_type: 'client_credentials',
			}),
			signal: AbortSignal.timeout(15_000),
		});
		if (!response.ok) {
			throw new Error(`Twitch app token request failed (${response.status})`);
		}
		const result = tokenSchema.safeParse(await response.json());
		if (!result.success) {
			throw new Error(
				'Twitch app token response lacks a valid access_token or expires_in',
			);
		}
		const { access_token: token, expires_in: expiresIn } = result.data;
		cached = { token, expiresAt: Date.now() + expiresIn * 1_000 };
		return token;
	}

	return (rejectedToken?: string) => {
		if (cached?.token === rejectedToken) cached = undefined;
		if (cached && cached.expiresAt > Date.now() + 30_000) {
			return Promise.resolve(cached.token);
		}
		pending ??= acquire().finally(() => {
			pending = undefined;
		});
		return pending;
	};
}
