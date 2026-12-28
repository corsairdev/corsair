import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { clientPageParams, getClientPage } from './client-pages';
import {
	integrationApprovalSummary,
	integrationMcpFaqs,
} from './integration-seo';
import { asksInOpen, CAUTIOUS_PLUGINS, nameApprovalMode } from './link-modes';

const ROOT = join(import.meta.dirname, '../../..');

// Pages about the SDK or the API, where Cautious can be the default.
const NOT_ABOUT_A_NEW_LINK = new Set([
	'docs/concepts/permissions.mdx',
	'docs/v1/quickstart.mdx',
]);

const CLAIMS = [
	/cautious[^.;{}<>|]{0,60}default/i,
	/default[^.;{}<>|]{0,30}cautious/i,
	/start(s|ing)? (in|on) cautious/i,
	/\bdefault mode\b/i,
	/new (link|URL)s? asks?\b/i,
];
// An account an agent made, and a link made with the API, do start in Cautious.
const STARTS_IN_CAUTIOUS = new Set([
	'docs/cloud/agent-signup.mdx',
	'docs/cloud/mcp.mdx',
]);

function claims(text: string) {
	const line = text.replace(/\s+/g, ' ');
	return CLAIMS.flatMap((claim) => line.match(claim)?.[0] ?? []);
}

function files(dir: string, types: RegExp, skip: RegExp): string[] {
	return readdirSync(join(ROOT, dir), { recursive: true, encoding: 'utf8' })
		.map((file) => `${dir}/${file}`)
		.filter((file) => types.test(file) && !skip.test(file));
}

describe('what a page says about a new link', () => {
	it('knows the claim when it sees it', () => {
		for (const text of [
			'In the default Cautious mode, deletes wait.',
			'Cautious, the default, asks you before a delete.',
			"{ name: 'Cautious',\n\ttag: 'Default' }",
			"{ mode: 'Cautious', isDefault: true }",
			'A new link starts in Cautious.',
			'Orders wait for you in the default mode.',
			'A new link asks before each delete.',
		])
			assert.notDeepEqual(claims(text), [], text);
		assert.deepEqual(
			claims("{ name: 'Cautious' }, { name: 'Open', isDefault: true }"),
			[],
		);
	});

	it('never calls Cautious the default', () => {
		const pages = [
			...files('www/src', /\.(tsx?|json)$/, /\.test\.tsx?$|link-modes\.ts$/),
			...files('www/public', /\.(md|txt)$/, /^$/),
			// Plugin pages describe the plugin's own default (checked below).
			...files('docs', /\.mdx$/, /^docs\/(plugins|node_modules)\//),
		];
		assert.ok(pages.length > 500, `${pages.length} files`);
		const wrong = pages
			.filter((page) => !NOT_ABOUT_A_NEW_LINK.has(page))
			.flatMap((page) =>
				claims(readFileSync(join(ROOT, page), 'utf8'))
					.filter(
						(claim) => !(STARTS_IN_CAUTIOUS.has(page) && /^start/i.test(claim)),
					)
					.map((claim) => `${page}: ${claim}`),
			);
		assert.deepEqual(wrong, []);
	});

	it('names the mode wherever a client page promises an approval', async () => {
		const promise =
			/((?<!can )waits?|held) for (your )?approval|after (your )?approval|(after|once) you approve|with approval|waits? for you\b|\basks? (you )?(first|before)/i;
		for (const { slug, client } of clientPageParams()) {
			const page = await getClientPage(slug, client);
			assert.ok(page);
			for (const text of [
				page.pair.desc,
				page.pair.hero,
				...page.pair.faq.map((f) => f.a),
			]) {
				if (
					!promise.test(text) ||
					/(if|where) you want it|approval modes/.test(text)
				)
					continue;
				assert.match(text, /Cautious|Strict/, `${slug}/${client}: ${text}`);
			}
			assert.match(page.client.approvalSub, /starts in Open/);
		}
	});
});

describe('nameApprovalMode', () => {
	it('says in which mode an operation needs approval', () => {
		assert.equal(
			nameApprovalMode('Delete a bill. Needs approval: it is permanent.'),
			'Delete a bill. Needs approval in Cautious mode: it is permanent.',
		);
		assert.equal(
			nameApprovalMode('Requires approval in the default cautious mode.'),
			'Requires approval.',
		);
		const other = 'List bills that need approval from a manager.';
		assert.equal(nameApprovalMode(other), other);
	});
});

describe('apps that ask on an Open link too', () => {
	it('lists the plugins that set Cautious themselves', () => {
		const packages = join(ROOT, 'packages');
		const found = readdirSync(packages).filter((id) => {
			const index = join(packages, id, 'index.ts');
			return (
				id !== 'corsair' &&
				existsSync(index) &&
				/^(?!\s*\*).*\bmode: .*'cautious'/m.test(readFileSync(index, 'utf8'))
			);
		});
		assert.deepEqual(
			found.sort(),
			[...CAUTIOUS_PLUGINS].sort(),
			'a plugin sets or dropped its own Cautious mode: update CAUTIOUS_PLUGINS in lib/link-modes.ts',
		);
	});

	it('says so on their pages, and says Open does not ask on the others', () => {
		const risk = { read: 1, write: 2, destructive: 3 };
		const text = (id: string) =>
			`${integrationApprovalSummary(id, 'App', risk)} ${integrationMcpFaqs(id, 'App', risk)[2].answer}`;

		assert.equal(asksInOpen('gmail'), null);
		assert.match(text('gmail'), /starts in Open mode, which doesn't ask/);
		assert.match(text('gmail'), /Set the link to Cautious/);

		assert.equal(asksInOpen('hlrlookup'), 'destructive');
		assert.match(text('hlrlookup'), /wait for your approval, even in Open/);
		assert.doesNotMatch(text('hlrlookup'), /doesn't ask/);

		assert.equal(asksInOpen('youtube'), 'changes');
		assert.match(text('youtube'), /Every change in App waits .* in Open/);
		assert.doesNotMatch(text('youtube'), /doesn't ask|run right away/);
	});
});
