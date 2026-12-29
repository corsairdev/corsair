import type { CorsairKeyBuilderBase } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { NotionKeyBuilderContext, NotionPluginOptions } from './index';

// Shared by the plugin keyBuilder and webhook handlers, which need the account
// credential ('endpoint') while ctx.key holds the signing secret.
export async function resolveNotionKey(
	options: NotionPluginOptions,
	ctx: NotionKeyBuilderContext,
	source: Parameters<CorsairKeyBuilderBase>[1],
): Promise<string> {
	const authType = ctx.authType;

	if (source === 'webhook' && options.webhookSecret) {
		return options.webhookSecret;
	}

	if (source === 'webhook') {
		const res = await ctx.keys.get_webhook_signature();

		if (!res) {
			throw new Error(
				'[auth-missing:notion:webhook_signature]: Notion webhook signature is missing',
			);
		}

		return res;
	}

	if (source === 'endpoint' && options.key) {
		return options.key;
	}

	if (source === 'endpoint' && ctx.authType === 'api_key') {
		const res = await ctx.keys.get_api_key();

		if (!res) {
			throw new AuthMissingError('notion', 'api_key');
		}

		return res;
	}

	if (source === 'endpoint' && ctx.authType === 'oauth_2') {
		const accessToken = await ctx.keys.get_access_token();

		if (!accessToken) {
			throw new AuthMissingError('notion', 'oauth_2');
		}

		return accessToken;
	}

	if (ctx.authType === 'managed') {
		if (!ctx.hub) {
			throw new Error(
				'[auth-missing:notion:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
			);
		}

		const managedContext = {
			keys: ctx.keys,
			hub: ctx.hub,
			plugin: 'notion',
			tenantId: ctx.tenantId,
		};

		const result = await getManagedAccessToken(managedContext);
		await attachManagedRefreshAuth(ctx, managedContext);
		return result.accessToken;
	}

	throw new AuthMissingError('notion', 'oauth_2');
}
