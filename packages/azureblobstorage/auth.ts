import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { azureBlobError, readBounded } from './client';

export const azureblobstorageAccountFields = [
	'storage_account',
	'directory_tenant',
	'client_id',
	'client_secret',
] as const;
export type AzureBlobStorageAuthOptions = {
	accountName?: string;
	directoryTenant?: string;
	clientId?: string;
	clientSecret?: string;
};

type Keys = {
	[Field in (typeof azureblobstorageAccountFields)[number] as `get_${Field}`]?: () => Promise<
		string | null | undefined
	>;
};

export async function stored(
	getter?: () => Promise<string | null | undefined>,
) {
	try {
		return (await getter?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function validateAccount(value?: string): string {
	if (!value || !/^[a-z0-9]{3,24}$/.test(value)) {
		throw new AuthMissingError(
			'azureblobstorage',
			'storage_account',
			'Set the Azure storage account name.',
		);
	}
	return value;
}

function validateTenant(tenant?: string): string {
	if (!tenant || !z.uuid().safeParse(tenant).success) {
		throw new AuthMissingError(
			'azureblobstorage',
			'directory_tenant',
			'Set the Microsoft Entra directory tenant UUID.',
		);
	}
	return tenant;
}

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

type Credentials = {
	directoryTenant: string;
	clientId: string;
	clientSecret: string;
};
type Token = { token: string; renewAt: number };

async function exchange({
	directoryTenant,
	clientId,
	clientSecret,
}: Credentials): Promise<Token> {
	const path = '/oauth2/v2.0/token';
	const response = await fetch(
		new URL(`https://login.microsoftonline.com/${directoryTenant}${path}`),
		{
			method: 'POST',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				accept: 'application/json',
			},
			body: new URLSearchParams({
				grant_type: 'client_credentials',
				scope: 'https://storage.azure.com/.default',
				client_id: clientId,
				client_secret: clientSecret,
			}),
			redirect: 'error',
			signal: AbortSignal.timeout(15_000),
		},
	).catch(() => {
		throw new Error('Could not reach the Azure Blob Storage token endpoint');
	});
	const body: unknown = await readBounded(response, 64 * 1024)
		.then((buffer) => JSON.parse(buffer.toString('utf8')))
		.catch(() => undefined);
	if (!response.ok)
		throw azureBlobError({ method: 'POST', url: path }, response, body, [
			clientId,
			clientSecret,
		]);
	const result = tokenResponse.safeParse(body);
	if (!result.success)
		throw new Error(
			'Azure Blob Storage token response is missing access_token or expires_in',
		);
	const lifetime = result.data.expires_in * 1000;
	return {
		token: result.data.access_token,
		renewAt: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
	};
}

export function createAzureBlobStorageTokenResolver() {
	const cache = new Map<
		string,
		{ credentials: Credentials; exchange: Promise<Token> }
	>();
	return async (
		tenant: string,
		options: AzureBlobStorageAuthOptions,
		keys?: Keys,
	) => {
		const useOptions =
			tenant === 'default' &&
			Boolean(
				options.accountName ||
					options.directoryTenant ||
					options.clientId ||
					options.clientSecret,
			);
		const [account, directory, clientId, clientSecret] = useOptions
			? [
					options.accountName,
					options.directoryTenant,
					options.clientId,
					options.clientSecret,
				]
			: await Promise.all([
					stored(keys?.get_storage_account),
					stored(keys?.get_directory_tenant),
					stored(keys?.get_client_id),
					stored(keys?.get_client_secret),
				]);
		const accountName = validateAccount(account);
		const directoryTenant = validateTenant(directory);
		if (!clientId || !clientSecret)
			throw new AuthMissingError(
				'azureblobstorage',
				'client_secret',
				'Set the API client ID and secret together.',
			);
		const credentials = { directoryTenant, clientId, clientSecret };
		const existing = cache.get(tenant);
		if (
			existing?.credentials.directoryTenant === directoryTenant &&
			existing.credentials.clientId === clientId &&
			existing.credentials.clientSecret === clientSecret
		) {
			const token = await existing.exchange;
			if (token.renewAt > Date.now())
				return JSON.stringify({ accountName, token: token.token });
		}
		const latest = cache.get(tenant);
		const pending =
			latest &&
			latest !== existing &&
			latest.credentials.directoryTenant === directoryTenant &&
			latest.credentials.clientId === clientId &&
			latest.credentials.clientSecret === clientSecret
				? latest.exchange
				: exchange(credentials);
		cache.delete(tenant);
		cache.set(tenant, { credentials, exchange: pending });
		if (cache.size > 256) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		try {
			return JSON.stringify({ accountName, token: (await pending).token });
		} catch (error) {
			if (cache.get(tenant)?.exchange === pending) cache.delete(tenant);
			throw error;
		}
	};
}
