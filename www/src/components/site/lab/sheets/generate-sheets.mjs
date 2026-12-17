// Builds the drawing set's paperwork from the real catalog and the repo's
// history. Run from this folder with `node generate-sheets.mjs` after
// explorer/data/catalog.json is refreshed. Writes:
//   sheets-meta.json  totals, disciplines, issue dates, the keying schedule
//                     and the sheets shown before anyone searches (small,
//                     rendered on the server)
//   sheets-all.json   every sheet in the set (loaded only when someone
//                     searches or opens a discipline)
//
// A sheet number is the discipline's code and the sheet's place in it, in the
// order the sheets were issued (first commit of packages/<id>), so a new app
// takes the next number and no existing number moves.
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../../../../../../', import.meta.url);
const catalog = JSON.parse(
	readFileSync(new URL('explorer/data/catalog.json', root), 'utf8'),
);

/** Discipline codes, the way a drawing set names its disciplines. */
const CODES = {
	ai: 'AI',
	chat: 'CH',
	email: 'EM',
	calendar: 'CA',
	projects: 'PJ',
	docs: 'DN',
	files: 'FD',
	crm: 'CR',
	marketing: 'MK',
	social: 'SO',
	support: 'SU',
	developer: 'DV',
	cloud: 'CL',
	databases: 'DB',
	analytics: 'AN',
	web: 'WB',
	commerce: 'CP',
	finance: 'FA',
	hr: 'HR',
	design: 'DM',
	forms: 'FS',
	security: 'SI',
	data: 'ND',
	education: 'ED',
	other: 'X',
};

/** The sheets shown before a search: apps most people know, in this order. */
const SHOWN = [
	'gmail',
	'slack',
	'github',
	'stripe',
	'notion',
	'linear',
	'googlecalendar',
	'hubspot',
	'salesforce',
	'googledrive',
	'jira',
	'figma',
	'shopify',
	'airtable',
	'zendesk',
	'neon',
];

/** The keying schedule's doors, with one real write and one real can't-undo op each. */
const KEYED = [
	['gmail', 'messages.send', 'drafts.delete'],
	['slack', 'messages.post', 'messages.delete'],
	['github', 'issues.create', 'pullRequests.merge'],
	['stripe', 'invoices.create', 'refunds.create'],
	['linear', 'issues.update', 'issues.delete'],
	['notion', 'pages.createPage', 'blocks.delete'],
	['googlecalendar', 'events.create', 'events.delete'],
	['hubspot', 'contacts.create', 'contacts.delete'],
];

/** The issues shown as columns of the drawing list. */
const ISSUE_DAYS = 5;

// first and last commit date of each package, and every date it changed
const log = execSync(
	"git log HEAD --format='@%ad' --date=short --name-only -- packages/",
	{ cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
);
const first = new Map();
const last = new Map();
const days = new Map();
let date = '';
for (const line of log.split('\n')) {
	if (line.startsWith('@')) {
		date = line.slice(1);
		continue;
	}
	const m = /^packages\/([^/]+)\//.exec(line);
	if (!m) continue;
	const id = m[1];
	if (!last.has(id)) last.set(id, date);
	first.set(id, date);
	if (!days.has(id)) days.set(id, new Set());
	days.get(id).add(date);
}

const asOf = catalog.generatedAt.slice(0, 10);
const issues = [];
for (let i = ISSUE_DAYS - 1; i >= 0; i--) {
	const d = new Date(`${asOf}T12:00:00Z`);
	d.setUTCDate(d.getUTCDate() - i);
	issues.push(d.toISOString().slice(0, 10));
}

const plugins = catalog.plugins.filter((p) => !p.deprecated);
const disciplines = catalog.categories.map((c) => {
	if (!CODES[c.id]) throw new Error(`no code for discipline ${c.id}`);
	return { id: c.id, code: CODES[c.id], label: c.label, sheets: 0, ops: 0 };
});
const dIndex = new Map(disciplines.map((d, i) => [d.id, i]));

/** [number, id, name, operations, discipline index, last revised, marks] */
const rows = [];
for (const d of disciplines) {
	const mine = plugins
		.filter((p) => (p.category ?? 'other') === d.id)
		.sort((a, b) => {
			const fa = first.get(a.id) ?? '9999';
			const fb = first.get(b.id) ?? '9999';
			return fa === fb ? a.id.localeCompare(b.id) : fa.localeCompare(fb);
		});
	mine.forEach((p, i) => {
		const changed = days.get(p.id) ?? new Set();
		// n = first issued that day, r = revised that day
		const marks = issues
			.map((day) =>
				first.get(p.id) === day ? 'n' : changed.has(day) ? 'r' : '.',
			)
			.join('');
		rows.push([
			`${d.code}-${101 + i}`,
			p.id,
			p.displayName,
			p.counts.api,
			dIndex.get(d.id),
			last.get(p.id) ?? null,
			marks,
		]);
		d.sheets += 1;
		d.ops += p.counts.api;
	});
}

const byId = new Map(rows.map((r) => [r[1], r]));
const shown = SHOWN.map((id) => {
	const r = byId.get(id);
	if (!r) throw new Error(`no sheet for ${id}`);
	return r;
});

const keys = KEYED.map(([id, write, undo]) => {
	const file = JSON.parse(
		readFileSync(new URL(`explorer/data/plugins/${id}.json`, root), 'utf8'),
	);
	const risk = { read: 0, write: 0, destructive: 0 };
	const level = new Map();
	for (const op of file.api) {
		risk[op.riskLevel] = (risk[op.riskLevel] ?? 0) + 1;
		level.set(op.shortPath, op.riskLevel);
	}
	if (level.get(write) !== 'write')
		throw new Error(`${id}.${write} is ${level.get(write)}, not write`);
	if (level.get(undo) !== 'destructive')
		throw new Error(`${id}.${undo} is ${level.get(undo)}, not destructive`);
	return {
		id,
		number: byId.get(id)[0],
		name: file.displayName,
		auth: file.authTypes,
		ops: file.api.length,
		read: risk.read,
		write: risk.write,
		undo: risk.destructive,
		writeOp: write,
		undoOp: undo,
	};
});

const meta = {
	asOf,
	apps: rows.length,
	ops: rows.reduce((n, r) => n + r[3], 0),
	issues,
	/** Sheets first issued in those days. */
	issued: rows.filter((r) => r[6].includes('n')).length,
	disciplines,
	shown,
	keys,
};

writeFileSync(
	new URL('sheets-meta.json', import.meta.url),
	`${JSON.stringify(meta, null, '\t')}\n`,
);
writeFileSync(
	new URL('sheets-all.json', import.meta.url),
	`[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`,
);
console.log(
	`${rows.length} sheets, ${meta.ops} operations, issues ${issues[0]} to ${issues.at(-1)}`,
);
