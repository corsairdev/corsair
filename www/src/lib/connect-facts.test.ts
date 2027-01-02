import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { APP_FAQS } from '@/data/app-faqs';
import {
	connectFacts,
	connectFactsChecked,
	connectFactsLastModified,
} from './connect-facts';
import { integrationAsks } from './integration-asks';
import { shutDownApp } from './shut-down-apps';

describe('connectFacts', () => {
	it('gives each written app 2 to 5 facts, most from a page of the app', () => {
		for (const id of [
			'fitbit',
			'whoop',
			'kalshi',
			'microsoftplanner',
			'wave',
			'alpaca',
			'revolutbusiness',
			'tripo',
			'coinranking',
			'linear',
			'gmail',
			'outlook',
			'googlesheets',
			'quickbooks',
			'squarespace',
			'googlecalendar',
			'googledrive',
			'jira',
			'stripe',
		]) {
			const facts = connectFacts(id);
			assert.ok(facts.length >= 2 && facts.length <= 5, id);
			const labels = facts.map((fact) => fact.label);
			assert.equal(new Set(labels).size, labels.length, id);
			assert.ok(
				facts.some((fact) => fact.source),
				id,
			);
			for (const { text, source } of facts) {
				assert.ok(!text.includes('—'), text);
				// A new account's first link starts in Open, so Cautious never stands alone.
				if (/Corsair asks you/.test(text))
					assert.match(text, /starts in Open mode/);
				if (source) assert.equal(new URL(source).protocol, 'https:');
			}
		}
	});

	it('has none for an app nobody wrote, so its page has no section', () => {
		assert.deepEqual(connectFacts('notion'), []);
	});

	it('dates each app by the day its pages were read', () => {
		assert.equal(connectFactsChecked('kalshi'), '26 December 2026');
		assert.equal(connectFactsChecked('linear'), '28 December 2026');
	});

	it('gives the sitemap the day the page changed, and nothing for an unchanged page', () => {
		assert.equal(
			connectFactsLastModified('promptlayer')?.toISOString(),
			'2026-12-29T00:00:00.000Z',
		);
		assert.equal(connectFactsLastModified('notion'), undefined);
	});

	it('has a day for each page with words of its own, not before its facts were read', () => {
		const { plugins } = JSON.parse(
			readFileSync(
				join(process.cwd(), '..', 'explorer', 'data', 'catalog.json'),
				'utf8',
			),
		) as { plugins: { id: string }[] };
		for (const { id } of plugins) {
			const changed = connectFactsLastModified(id);
			if (APP_FAQS[id] || integrationAsks(id).length || shutDownApp(id))
				assert.ok(changed, id);
			if (connectFacts(id).length)
				assert.ok(
					changed && changed >= new Date(`${connectFactsChecked(id)} UTC`),
					id,
				);
		}
	});

	// One-click Fitbit sign-in is read-only, for activity, health metrics and sleep.
	it('asks Fitbit only for what its sign-in can read', () => {
		for (const ask of integrationAsks('fitbit'))
			assert.ok(!/\b(log|add|update|delete|devices?)\b/i.test(ask), ask);
	});
});
