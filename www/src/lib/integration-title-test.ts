import { integrationMetaTitle, withMcp } from '@/lib/integration-seo';

// Title test, started with the release that adds this file: the pages in
// TEST_SLUGS get the new pattern, the other app pages keep the old one. The
// list was picked once from Search Console (28 days to 2026-12-13, app pages
// with 100+ impressions): pairs of neighbours by impressions, one page of each
// pair in the test. Never change it during the test.
const TEST_SLUGS = new Set([
	'ahrefs',
	'apininjas',
	'asana',
	'ashby',
	'betterstack',
	'blackbaud',
	'boltiot',
	'bonsai',
	'bouncer',
	'breathehr',
	'clockify',
	'cloudflarebrowserrendering',
	'coda',
	'coinbase',
	'contextdev',
	'daffy',
	'dataforseo',
	'dopplermarketingautomation',
	'dovetail',
	'epicgames',
	'excel',
	'fal',
	'fathomai',
	'finage',
	'fireworks',
	'garmin',
	'giphy',
	'gong',
	'googlemaps',
	'googlesheets',
	'helpscout',
	'heypocket',
	'instabox',
	'instantly',
	'intercom',
	'jira',
	'junglescout',
	'kalshi',
	'keenable',
	'kit',
	'kofi',
	'mailchimp',
	'merriamwebsterdict',
	'microsoftclarity',
	'needle',
	'newrelic',
	'ninox',
	'notion',
	'onedrive',
	'openrouter',
	'openseo',
	'outlook',
	'pipedrive',
	'placid',
	'polygon',
	'pushover',
	'radar',
	'reducto',
	'rocketlane',
	'scrapingant',
	'servicenow',
	'shopify',
	'smsalert',
	'sourcegraph',
	'splitwise',
	'squarespace',
	'storyblok',
	'stripe',
	'superchat',
	'surf',
	'theoddsapi',
	'ticketmaster',
	'ticktick',
	'tinyfish',
	'twelvedata',
	'twentyfirst',
	'twocaptcha',
	'twochat',
	'unipile',
	'vercel',
	'worldnewsapi',
	'xero',
	'ynab',
	'youtube',
	'zoom',
]);

const MAX_TITLE_LENGTH = 50;

export function integrationTestTitle(displayName: string) {
	const name = withMcp(displayName);
	const candidates = [
		`${name}: connect to Claude, ChatGPT, Cursor`,
		`${name}: connect to Claude & ChatGPT`,
		`${name}: connect to Claude`,
	];
	return candidates.find((title) => title.length <= MAX_TITLE_LENGTH);
}

export function integrationPageTitle(displayName: string, slug: string) {
	const test = TEST_SLUGS.has(slug) ? integrationTestTitle(displayName) : null;
	return test ?? integrationMetaTitle(displayName);
}
