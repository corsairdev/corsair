import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createContext, runInContext } from 'node:vm';

import {
	CAMPAIGN_INIT,
	CAMPAIGN_MAX_AGE_MS,
	CAMPAIGN_STORE_KEY,
	campaignFrom,
	campaignParams,
	handoffCampaign,
	storedCampaign,
	withCampaign,
} from './claim-campaign';

// Ported from lug.dev (hub apps/lug/src/lib/campaign.test.ts).

const NOW = Date.UTC(2026, 10, 17, 12);
// `unknown`: these tests store deliberately wrong shapes too.
const saved = (c: unknown, at = NOW) => JSON.stringify({ c, at });

// Runs the inline script the way the browser does, against a fake location and storage.
function runInit(
	search: string,
	store: Map<string, string>,
	opts: { throws?: boolean } = {},
) {
	const localStorage = {
		setItem(key: string, value: string) {
			if (opts.throws) throw new Error('SecurityError');
			store.set(key, value);
		},
	};
	// The script is a fixed string from this repo, not user input. It runs in a
	// locked-down context: only these three globals, no eval or new Function
	// inside it, no WebAssembly, and a time limit.
	const context = createContext(
		{ location: { search }, localStorage, URLSearchParams },
		{ codeGeneration: { strings: false, wasm: false } },
	);
	runInContext(CAMPAIGN_INIT, context, { timeout: 1000 });
}

describe('campaignFrom', () => {
	it('reads the three tags Hub records and nothing else', () => {
		assert.deepEqual(
			campaignFrom(
				'?utm_source=piyushgarg_youtube&utm_medium=video&utm_campaign=gateway&utm_term=x&ref=y&step=pick',
			),
			{
				utm_source: 'piyushgarg_youtube',
				utm_medium: 'video',
				utm_campaign: 'gateway',
			},
		);
	});

	it('drops empty values and clips long ones to 200', () => {
		const c = campaignFrom(
			`?utm_source=%20%20&utm_campaign=${'a'.repeat(500)}`,
		);
		assert.equal(c.utm_source, undefined);
		assert.equal(c.utm_campaign?.length, 200);
	});
});

describe('storedCampaign', () => {
	it('reads back a saved visit', () => {
		assert.deepEqual(storedCampaign(saved({ utm_source: 'x' }), NOW + 1000), {
			utm_source: 'x',
		});
	});

	it('forgets a visit older than a week, or from the future', () => {
		assert.deepEqual(
			storedCampaign(
				saved({ utm_source: 'x' }, NOW - CAMPAIGN_MAX_AGE_MS - 1),
				NOW,
			),
			{},
		);
		assert.deepEqual(
			storedCampaign(saved({ utm_source: 'x' }, NOW + 60_000), NOW),
			{},
		);
	});

	it('survives garbage', () => {
		for (const raw of [
			null,
			'',
			'{',
			'[]',
			'null',
			'{"c":"x","at":1}',
			JSON.stringify({ c: { utm_source: 7 }, at: NOW }),
		]) {
			assert.deepEqual(storedCampaign(raw, NOW), {}, String(raw));
		}
	});
});

describe('handoffCampaign', () => {
	it("prefers the page's own tags", () => {
		assert.deepEqual(
			handoffCampaign('?utm_source=now', saved({ utm_source: 'before' }), NOW),
			{
				utm_source: 'now',
			},
		);
	});

	it('falls back to the saved visit once the flow has rewritten the query', () => {
		assert.deepEqual(
			handoffCampaign(
				'?step=review',
				saved({ utm_source: 'before', utm_medium: 'm' }),
				NOW,
			),
			{ utm_source: 'before', utm_medium: 'm' },
		);
	});
});

describe('campaignParams', () => {
	it('encodes each tag in a fixed order', () => {
		assert.equal(
			campaignParams({ utm_campaign: 'a b&c=d', utm_source: 'x' }),
			'&utm_source=x&utm_campaign=a%20b%26c%3Dd',
		);
	});

	it('is empty without tags', () => {
		assert.equal(campaignParams(undefined), '');
		assert.equal(campaignParams({}), '');
	});
});

describe('CAMPAIGN_INIT', () => {
	it('saves a tagged landing in the shape storedCampaign reads', () => {
		const store = new Map<string, string>();
		runInit(
			'?utm_source=piyushgarg_youtube&utm_campaign=gateway&step=pick',
			store,
		);
		assert.deepEqual(
			storedCampaign(store.get(CAMPAIGN_STORE_KEY) ?? null, Date.now()),
			{
				utm_source: 'piyushgarg_youtube',
				utm_campaign: 'gateway',
			},
		);
	});

	it('leaves the last tagged visit in place on an untagged one', () => {
		const store = new Map([
			[CAMPAIGN_STORE_KEY, saved({ utm_source: 'before' })],
		]);
		runInit('?step=review', store);
		assert.equal(
			store.get(CAMPAIGN_STORE_KEY),
			saved({ utm_source: 'before' }),
		);
	});

	it('never throws when storage is blocked', () => {
		assert.doesNotThrow(() =>
			runInit('?utm_source=x', new Map(), { throws: true }),
		);
	});

	it('clips like campaignFrom', () => {
		const store = new Map<string, string>();
		runInit(`?utm_source=${'a'.repeat(500)}`, store);
		assert.equal(
			storedCampaign(store.get(CAMPAIGN_STORE_KEY) ?? null, Date.now())
				.utm_source?.length,
			200,
		);
	});
});

describe('campaign edge cases', () => {
	it('never splits an emoji at the 200-character cut', () => {
		const value = `${'a'.repeat(199)}🙂`;
		const c = campaignFrom(`?utm_source=${encodeURIComponent(value)}`);
		assert.equal(c.utm_source, 'a'.repeat(199));
		assert.doesNotThrow(() => campaignParams(c));
		const store = new Map<string, string>();
		runInit(`?utm_source=${encodeURIComponent(value)}`, store);
		const saved = JSON.parse(store.get(CAMPAIGN_STORE_KEY) ?? '{}');
		assert.equal(saved.c.utm_source, 'a'.repeat(199));
	});

	it('falls back to the tags the page opened with when storage had none', () => {
		const landing = { utm_source: 'video' };
		assert.deepEqual(
			handoffCampaign('?step=review', null, 0, landing),
			landing,
		);
		// Tags on the URL and stored tags still come first.
		assert.deepEqual(handoffCampaign('?utm_source=post', null, 0, landing), {
			utm_source: 'post',
		});
	});
});

describe('withCampaign', () => {
	const HUBS = ['https://hub.corsair.dev'];
	const tags = { utm_source: 'maya_x', utm_campaign: 'jan test' };

	it('tags our own /start, which blog posts link to', () => {
		const site = ['https://corsair.dev'];
		const tags = { utm_source: 'video' };
		const start = 'https://corsair.dev/start';
		assert.equal(
			withCampaign(start, HUBS, tags, site),
			`${start}?utm_source=video`,
		);
		assert.equal(
			withCampaign(`${start}?apps=fal`, HUBS, tags, site),
			`${start}?apps=fal&utm_source=video`,
		);
		// Its own tags win, and another site's /start is not ours.
		for (const left of [
			`${start}?utm_source=blog`,
			'https://example.com/start',
			'https://corsair.dev/pricing',
		]) {
			assert.equal(withCampaign(left, HUBS, tags, site), left);
		}
	});

	it('adds the tags to a hub sign-in link', () => {
		assert.equal(
			withCampaign(
				'https://hub.corsair.dev/login?mode=lug&redirect=%2Fme',
				HUBS,
				tags,
			),
			'https://hub.corsair.dev/login?mode=lug&redirect=%2Fme&utm_source=maya_x&utm_campaign=jan%20test',
		);
		assert.equal(
			withCampaign('https://hub.corsair.dev/login', HUBS, tags),
			'https://hub.corsair.dev/login?utm_source=maya_x&utm_campaign=jan%20test',
		);
	});

	it('leaves the rest of the link byte for byte', () => {
		const href =
			'https://hub.corsair.dev/login?mode=www&plugins=gmail,slack#top';
		assert.equal(
			withCampaign(href, HUBS, { utm_source: 'x' }),
			'https://hub.corsair.dev/login?mode=www&plugins=gmail,slack&utm_source=x#top',
		);
	});

	it('keeps a link that carries tags of its own', () => {
		const href = 'https://hub.corsair.dev/login?mode=lug&utm_source=video';
		assert.equal(withCampaign(href, HUBS, tags), href);
	});

	it('leaves other links alone', () => {
		for (const href of [
			'https://hub.corsair.dev/me',
			'https://docs.corsair.dev/login',
			'https://github.com/corsairdev/corsair',
			'/start',
			'not a url',
		]) {
			assert.equal(withCampaign(href, HUBS, tags), href);
		}
	});

	it('changes nothing without tags', () => {
		const href = 'https://hub.corsair.dev/login?mode=lug';
		assert.equal(withCampaign(href, HUBS, {}), href);
	});
});
