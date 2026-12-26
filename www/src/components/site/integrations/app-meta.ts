import type { ConnectMethod } from '@/lib/connect-method';
import { needsNothingFromVendor } from '@/lib/connect-method';
import {
	integrationMetaDescription,
	integrationMetaTitle,
} from '@/lib/integration-seo';
import { meta } from '../shell/metadata';
import type { App } from './data';
import { signInLine } from './sign-in';

// The title and description are the ones Google already has for these pages.
export async function appMeta(app: App) {
	const { method } = await signInLine(app.id, app.name, app.authTypes);
	return meta(
		'/integrations/' + app.id,
		app.sdkOnly
			? app.name + ' SDK integration'
			: integrationMetaTitle(app.name, app.id),
		app.sdkOnly
			? app.description
			: integrationMetaDescription(app.name, app.count, searchLine(method)),
	);
}

/** What the description in a search result says about signing in. */
function searchLine(method: ConnectMethod | null) {
	switch (method) {
		case 'corsair_account':
		case 'corsair_account_free':
		case 'contact':
			return 'no_account';
		case 'no_key':
			return 'no_key';
		default:
			return needsNothingFromVendor(method) ? 'handled' : 'yours';
	}
}
