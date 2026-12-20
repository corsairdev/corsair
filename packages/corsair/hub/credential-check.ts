import { randomUUID } from 'node:crypto';
import { createMemoryAccountKeyManager } from '../core/auth/key-manager';
import { buildCorsairClient } from '../core/client';
import { runReadonly } from '../core/permissions';
import type { CorsairPlugin } from '../core/plugins';
import { walkToBoundFn } from '../core/utils/callable';
import { getPluginAuthType } from '../core/utils/plugin-auth';
import { credentialFields } from './credentials-delivery';

/**
 * Run one catalog read with the submitted fields. The caller supplies a fresh
 * plugin with its auth type and no inline credentials. Only failures escape.
 */
export async function runCredentialCheck(
	plugin: CorsairPlugin,
	input: {
		// Cloud loads the plugin dynamically. credentialFields validates these
		// names against its authConfig before constructing any getters.
		credentials: Record<string, string>;
		op: string;
		// Each catalog read has a different input schema, selected by op at runtime.
		args?: Record<string, unknown>;
	},
): Promise<void> {
	const authType = getPluginAuthType(plugin);
	if (
		(authType !== 'api_key' && authType !== 'bot_token') ||
		plugin.options?.key
	) {
		throw new Error('Expected a key or bot token plugin without an inline key');
	}
	const { accountFields, fields } = credentialFields(
		plugin,
		authType,
		input.credentials,
	);
	const keys = createMemoryAccountKeyManager<typeof authType>(
		[...accountFields],
		Object.fromEntries(fields),
	);
	// A provider error can quote a secret. The worker classifies it once.
	// Normal handlers can log it or repeat a call that costs credits.
	const isolated = {
		...plugin,
		errorHandlers: {
			DEFAULT: { match: () => true, handler: async () => ({ maxRetries: 0 }) },
		},
	};
	const client = buildCorsairClient([isolated], {
		database: undefined,
		kek: undefined,
		tenantId: randomUUID(),
		connectLinks: false,
		credentialCheck: { plugin: isolated, keys },
	});
	const read = walkToBoundFn(client[plugin.id]?.api, input.op);
	if (!read) throw new Error('Unknown credential check operation');
	await runReadonly(() => read(input.args ?? {}));
}
