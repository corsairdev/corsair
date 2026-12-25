import { randomUUID } from 'node:crypto';
import { withoutRequestRetries } from '../async-core/request';
import { createMemoryAccountKeyManager } from '../core/auth/key-manager';
import type { AccountFieldNames } from '../core/auth/types';
import { buildCorsairClient } from '../core/client';
import { runReadonly } from '../core/permissions';
import type { CorsairPlugin } from '../core/plugins';
import { walkToBoundFn } from '../core/utils/callable';
import { getPluginAuthType } from '../core/utils/plugin-auth';
import type { ProcessAuthCredentialsDeliveryOptions } from './credentials-delivery';
import { credentialFields } from './credentials-delivery';

// Known plugins expose their declared fields. Cloud loads the plugin by name,
// so its delivery payload still needs the runtime check below.
type CheckCredentials<P extends CorsairPlugin> = CorsairPlugin extends P
	? ProcessAuthCredentialsDeliveryOptions['credentials']
	: Partial<
			Record<
				AccountFieldNames<'api_key' | 'bot_token', P['authConfig']>,
				string
			>
		>;

/**
 * Run one catalog read with the submitted fields. The caller supplies a fresh
 * plugin with its auth type and no inline credentials. Resolves to the app's
 * reply, so the caller can read who the key belongs to; nothing here keeps it.
 */
export async function runCredentialCheck<P extends CorsairPlugin>(
	plugin: P,
	input: {
		credentials: CheckCredentials<P>;
		op: string;
		// Each catalog read has a different input schema, selected by op at runtime.
		args?: Record<string, unknown>;
	},
	// Each catalog read has its own reply too. The caller picks the fields it knows.
): Promise<unknown> {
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
		fields,
	);
	// Hooks can skip the read. Normal handlers can log secrets from a provider
	// error or repeat a call that costs credits. Let the worker classify it once.
	const isolated: CorsairPlugin = {
		...plugin,
		hooks: undefined,
		refreshOnUnauthorized: false,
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
	return withoutRequestRetries(() => runReadonly(() => read(input.args ?? {})));
}
