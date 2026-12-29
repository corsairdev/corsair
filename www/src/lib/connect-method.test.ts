import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	connectMethodFor,
	needsNothingFromVendor,
	permissionsAnswer,
	readConnectMethods,
} from './connect-method';

const index = readConnectMethods({
	oneClick: ['dribbble', 'garmin'],
	corsairAccount: ['scrapecreators', 'pexels'],
	free: ['pexels'],
});

describe('readConnectMethods', () => {
	it('takes only lists of ids, and reads anything else as unknown', () => {
		assert.ok(index?.oneClick.has('garmin'));
		assert.equal(readConnectMethods(null), null);
		assert.equal(readConnectMethods({ oneClick: 'garmin' }), null);
		assert.equal(
			readConnectMethods({ oneClick: [1], corsairAccount: [] }),
			null,
		);
	});
});

describe('connectMethodFor', () => {
	it("trusts Hub's lists over the catalog's auth types", () => {
		// Garmin's plugin also takes a key; Corsair's sign-in app is on, so it is one click.
		assert.equal(
			connectMethodFor('garmin', ['api_key', 'oauth_2'], index),
			'one_click',
		);
		// ScrapeCreators takes a key, but runs on Corsair's account with no key at all.
		assert.equal(
			connectMethodFor('scrapecreators', ['api_key'], index),
			'corsair_account',
		);
	});

	it('knows an app that costs no credits, and reads a Hub that does not say as paid', () => {
		assert.equal(
			connectMethodFor('pexels', ['api_key'], index),
			'corsair_account_free',
		);
		const older = readConnectMethods({
			oneClick: [],
			corsairAccount: ['pexels'],
		});
		assert.equal(
			connectMethodFor('pexels', ['api_key'], older),
			'corsair_account',
		);
	});

	it('asks for no key where the app runs without one, and trusts an older Hub that does not say', () => {
		const body = { oneClick: [], corsairAccount: [] };
		const hub = readConnectMethods({
			...body,
			noKey: ['wikipedia'],
			keyOptional: ['zotero'],
		});
		assert.equal(connectMethodFor('wikipedia', ['api_key'], hub), 'no_key');
		assert.equal(connectMethodFor('zotero', ['api_key'], hub), 'key_optional');
		assert.equal(
			connectMethodFor('wikipedia', ['api_key'], readConnectMethods(body)),
			'api_key',
		);
		assert.match(
			permissionsAnswer('no_key', 'Wikipedia', ['api_key']) ?? '',
			/^No\./,
		);
		assert.match(
			permissionsAnswer('key_optional', 'Zotero', ['api_key']) ?? '',
			/^Not for public data/,
		);
		assert.equal(needsNothingFromVendor('no_key'), true);
	});

	it('asks for a contact and not for a key where the app only wants to know who calls', () => {
		assert.equal(connectMethodFor('secedgar', ['api_key'], index), 'contact');
		const said = permissionsAnswer('contact', 'SEC EDGAR', ['api_key']) ?? '';
		assert.match(said, /^No\..+contact/);
		assert.doesNotMatch(said, /[Pp]aste/);
	});

	it('falls back to what the person must bring', () => {
		assert.equal(connectMethodFor('kling', ['api_key'], index), 'api_key');
		// Fitbit's Google sign-in isn't stored in production: the person's own OAuth app.
		assert.equal(
			connectMethodFor('fitbit', ['oauth_2'], index),
			'own_oauth_app',
		);
		assert.equal(
			connectMethodFor('discordbot', ['bot_token'], index),
			'bot_token',
		);
		assert.equal(connectMethodFor('weather', [], index), 'nothing');
	});

	it('claims nothing when Hub could not be asked', () => {
		assert.equal(connectMethodFor('garmin', ['oauth_2'], null), null);
		assert.equal(permissionsAnswer(null, 'Garmin', ['api_key']), null);
	});
});

describe('permissionsAnswer', () => {
	it('promises one click only for one_click', () => {
		for (const m of [
			'api_key',
			'bot_token',
			'own_oauth_app',
			'corsair_account',
		] as const)
			assert.doesNotMatch(
				permissionsAnswer(m, 'X', ['api_key']) ?? '',
				/connecting is one click/i,
				m,
			);
		assert.match(
			permissionsAnswer('one_click', 'X', ['api_key']) ?? '',
			/one click/,
		);
	});

	it('offers the way in a one-click app really has beside its sign-in', () => {
		const said = (authTypes: Parameters<typeof permissionsAnswer>[2]) =>
			permissionsAnswer('one_click', 'X', authTypes) ?? '';
		assert.match(said(['api_key', 'oauth_2']), /your own OAuth app instead/);
		// PostHog and Perplexity: no own OAuth app to bring.
		assert.match(said(['api_key']), /your own API key instead/);
		assert.doesNotMatch(said(['api_key']), /OAuth app/);
		assert.doesNotMatch(said([]), /instead/);
	});

	it('says that an app on our account needs no account of yours', () => {
		assert.match(
			permissionsAnswer('corsair_account', 'X', ['api_key']) ?? '',
			/^No\./,
		);
		const free =
			permissionsAnswer('corsair_account_free', 'X', ['api_key']) ?? '';
		assert.match(free, /no credits/);
		assert.doesNotMatch(free, /uses Corsair credits/);
	});

	it('says that your own OAuth app takes time', () => {
		assert.match(
			permissionsAnswer('own_oauth_app', 'X', ['api_key']) ?? '',
			/20 minutes/,
		);
	});
});

describe('needsNothingFromVendor', () => {
	it('is true only when nothing comes from the vendor', () => {
		assert.equal(needsNothingFromVendor('one_click'), true);
		assert.equal(needsNothingFromVendor('corsair_account'), true);
		assert.equal(needsNothingFromVendor('corsair_account_free'), true);
		assert.equal(needsNothingFromVendor('api_key'), false);
		assert.equal(needsNothingFromVendor(null), false);
	});
});
