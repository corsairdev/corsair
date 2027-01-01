import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	connectBadge,
	connectMethodFor,
	connectStep,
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
		// Dribbble's plugin also takes a key; Corsair's sign-in app is on, so it is one click.
		assert.equal(
			connectMethodFor('dribbble', ['api_key', 'oauth_2'], index),
			'one_click',
		);
		// ScrapeCreators takes a key, but runs on Corsair's account with no key at all.
		assert.equal(
			connectMethodFor('scrapecreators', ['api_key'], index),
			'corsair_account',
		);
	});

	it('says so where a sign-in and a key run different tools, and promises neither way alone', () => {
		const method = connectMethodFor('garmin', ['api_key', 'oauth_2'], index);
		assert.equal(method, 'one_click_or_key');
		assert.equal(needsNothingFromVendor(method), false);
		for (const said of [
			connectBadge(method, 'Garmin'),
			connectStep(method, 'Garmin'),
			permissionsAnswer(method, 'Garmin', ['api_key', 'oauth_2']),
		]) {
			assert.match(said ?? '', /sign(ing)? in to Garmin/i);
			assert.match(said ?? '', /your own Garmin API key/);
			assert.match(said ?? '', /different tools/);
			assert.doesNotMatch(said ?? '', /^No\b|No API key/);
		}
	});

	it("keeps an app on Corsair's account there when its sign-in is on too", () => {
		const both = readConnectMethods({
			oneClick: ['garmin'],
			corsairAccount: ['garmin'],
		});
		assert.equal(connectMethodFor('garmin', [], both), 'corsair_account');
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
		for (const said of [
			connectBadge('no_key', 'Wikipedia'),
			permissionsAnswer('no_key', 'Wikipedia', ['api_key']),
		])
			assert.doesNotMatch(said ?? '', /Needs your own|^Yes/);
		assert.match(
			permissionsAnswer('key_optional', 'Zotero', ['api_key']) ?? '',
			/^Not for public data/,
		);
		assert.equal(needsNothingFromVendor('no_key'), true);
	});

	it('asks for a contact and not for a key where the app only wants to know who calls', () => {
		assert.equal(connectMethodFor('secedgar', ['api_key'], index), 'contact');
		for (const said of [
			connectBadge('contact', 'SEC EDGAR'),
			connectStep('contact', 'SEC EDGAR'),
			permissionsAnswer('contact', 'SEC EDGAR', ['api_key']),
		]) {
			assert.match(said ?? '', /contact/);
			assert.doesNotMatch(said ?? '', /Needs your own|^Yes|[Pp]aste/);
		}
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
		assert.equal(connectBadge(null, 'Garmin'), null);
		assert.equal(permissionsAnswer(null, 'Garmin', ['api_key']), null);
		assert.doesNotMatch(connectStep(null, 'Garmin'), /one click|one-click/i);
	});
});

describe('copy', () => {
	it('promises one click only for one_click', () => {
		for (const m of [
			'api_key',
			'bot_token',
			'own_oauth_app',
			'corsair_account',
		] as const) {
			assert.doesNotMatch(connectBadge(m, 'X') ?? '', /one-click sign-in/i, m);
			assert.doesNotMatch(
				permissionsAnswer(m, 'X', ['api_key']) ?? '',
				/connecting is one click/i,
				m,
			);
		}
		assert.match(
			connectBadge('one_click', 'Dribbble') ?? '',
			/One-click sign-in/,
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

	it('tells Corsair-account apps that no vendor account is needed', () => {
		assert.match(
			connectBadge('corsair_account', 'ScrapeCreators') ?? '',
			/No ScrapeCreators account needed/,
		);
		assert.match(
			permissionsAnswer('corsair_account', 'ScrapeCreators', ['api_key']) ?? '',
			/^No\./,
		);
	});

	it('says a free app costs no credits, everywhere it is described', () => {
		assert.match(connectBadge('corsair_account_free', 'Pexels') ?? '', /free/);
		for (const text of [
			connectStep('corsair_account_free', 'Pexels'),
			permissionsAnswer('corsair_account_free', 'Pexels', ['api_key']) ?? '',
		]) {
			assert.match(text, /no credits/);
			assert.doesNotMatch(text, /uses Corsair credits/);
		}
		assert.equal(needsNothingFromVendor('corsair_account_free'), true);
	});

	it("says an own OAuth app isn't one-click and takes time", () => {
		assert.match(
			connectBadge('own_oauth_app', 'Fitbit') ?? '',
			/Not one-click yet.+20 minutes/,
		);
	});

	it('handles sign-in only when nothing comes from the vendor', () => {
		assert.equal(needsNothingFromVendor('one_click'), true);
		assert.equal(needsNothingFromVendor('corsair_account'), true);
		assert.equal(needsNothingFromVendor('api_key'), false);
		assert.equal(needsNothingFromVendor(null), false);
	});
});
