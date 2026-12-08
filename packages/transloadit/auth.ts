import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import type { Credentials } from './token';
import { getTransloaditToken } from './token';

export const transloaditAccountFields = [
	'auth_secret',
	'webhook_signature',
] as const;
export type TransloaditAuthOptions = {
	authSecret?: string;
	webhookSecret?: string;
	webhookSecrets?: readonly string[];
};
export type TransloaditStoredKeys = {
	get_api_key?: () => Promise<string | null | undefined>;
};

const credentialsSchema = z.object({
	authKey: z.string().min(1),
	authSecret: z.string().min(1),
});
export function transloaditCredentials(key: string): Credentials {
	try {
		const credentials = credentialsSchema.safeParse(JSON.parse(key));
		if (credentials.success) return credentials.data;
	} catch {
		/* Ask Corsair for a complete workspace key and secret. */
	}
	throw new AuthMissingError('transloadit', 'api_key');
}

export async function resolveTransloaditTarget(
	ctx: { key: string; tenantId?: string },
	host: string | undefined,
	method: string,
	path: string,
) {
	if (host) throw new Error('Unknown Transloadit host');
	const capability =
		(/^\/assemblies\/\{assemblyId\}$/.test(path) &&
			(method === 'GET' || method === 'DELETE')) ||
		(path === '/assembly_notifications/{assemblyId}' && method === 'GET');
	const accessToken = capability
		? undefined
		: await getTransloaditToken(
				ctx.tenantId ?? 'default',
				transloaditCredentials(ctx.key),
			);
	const headers: Record<string, string> = accessToken
		? { Authorization: `Bearer ${accessToken}` }
		: {};
	return {
		base: 'https://api2.transloadit.com',
		headers,
		accessToken,
		query: {},
		secrets: accessToken ? [accessToken] : [],
	};
}
