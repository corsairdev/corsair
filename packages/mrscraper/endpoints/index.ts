import { ownKeyOnly } from '../client';
import { get as accountGet } from './account';
import { proxyBandwidth, statuses } from './analytics';
import { get as resultsGet, list as resultsList } from './results';
import {
	fetchPage,
	json,
	listing,
	markdown,
	screenshot,
	sitemap,
} from './scrape';
import {
	aiInit,
	aiRerun,
	aiRerunBulk,
	cancelBulkByResult,
	cancelBulkByScraper,
	manualHeal,
	manualRerun,
	manualRerunBulk,
} from './scrapers';

// Account, saved scrapers, results and analytics belong to the account behind
// the key, so they are refused on Corsair's account (managed pricing).
export const Account = {
	get: ownKeyOnly('account.get', accountGet),
};

export const Scrapers = {
	aiInit: ownKeyOnly('scrapers.aiInit', aiInit),
	aiRerun: ownKeyOnly('scrapers.aiRerun', aiRerun),
	aiRerunBulk: ownKeyOnly('scrapers.aiRerunBulk', aiRerunBulk),
	manualRerun: ownKeyOnly('scrapers.manualRerun', manualRerun),
	manualRerunBulk: ownKeyOnly('scrapers.manualRerunBulk', manualRerunBulk),
	manualHeal: ownKeyOnly('scrapers.manualHeal', manualHeal),
	cancelBulkByScraper: ownKeyOnly(
		'scrapers.cancelBulkByScraper',
		cancelBulkByScraper,
	),
	cancelBulkByResult: ownKeyOnly(
		'scrapers.cancelBulkByResult',
		cancelBulkByResult,
	),
};

export const Results = {
	list: ownKeyOnly('results.list', resultsList),
	get: ownKeyOnly('results.get', resultsGet),
};

export const Analytics = {
	statuses: ownKeyOnly('analytics.statuses', statuses),
	proxyBandwidth: ownKeyOnly('analytics.proxyBandwidth', proxyBandwidth),
};

// Scrape operations run on any key; under managed pricing they are billed per
// MrScraper token (`token_usage` in the result), except scrape.fetch, whose
// raw-HTML reply reports no usage.

export const Scrape = {
	fetch: fetchPage,
	markdown,
	json,
	screenshot,
	listing,
	sitemap,
};

export * from './types';
