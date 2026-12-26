import 'server-only';
import type { ConnectMethod } from '@/lib/connect-method';
import { connectMethodFor } from '@/lib/connect-method';
import type { IntegrationAuthType } from '@/lib/integrations-catalog.types';
import { getConnectMethods } from '@/server/connect-methods';

// How someone connects this app today, from Hub's live list. Without an
// answer from Hub the page makes no promise about one-click sign-in.
export async function signInLine(
	id: string,
	name: string,
	authTypes: readonly string[],
): Promise<{ method: ConnectMethod | null; line: string }> {
	const method = connectMethodFor(
		id,
		authTypes as readonly IntegrationAuthType[],
		await getConnectMethods(),
	);
	return { method, line: line(method, name) };
}

function line(method: ConnectMethod | null, name: string) {
	switch (method) {
		case 'one_click':
			return `Sign in to ${name} and approve. You need no API key.`;
		case 'corsair_account':
			return `${name} runs on Corsair’s own account. You pay for each call from your Corsair balance.`;
		case 'corsair_account_free':
			return `${name} runs on Corsair’s own account and costs nothing. There is a limit on calls.`;
		case 'no_key':
			return `${name}’s public data is free. You need no account and no key.`;
		case 'key_optional':
			return `${name}’s public data needs no key. For your own account, paste your ${name} key one time.`;
		case 'contact':
			return `You need no ${name} account and no key. ${name} asks who calls, so give your email address, and your name where the form asks for it.`;
		case 'api_key':
			return `Paste your ${name} API key one time. You get it from your ${name} account.`;
		case 'bot_token':
			return `Create a bot in ${name} and paste its token one time.`;
		case 'own_oauth_app':
			return `Register your own ${name} developer app, then paste its client ID and secret. The connect page shows the redirect URL. Allow about 20 minutes.`;
		case 'nothing':
			return `There is nothing to sign in to. Add ${name} and use it.`;
		default:
			return `Connect ${name} one time in Corsair. The connect page says what it needs.`;
	}
}
