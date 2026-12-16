/**
 * "What should your agent do?" on the landing: turn a sentence into the
 * Corsair calls it would take, from the real catalog. No model: words in the
 * sentence pick the apps (by name or a common word, "invoice" -> Stripe) and
 * then each app's operations, scored by the words they share with it.
 */

export type TryApp = {
	id: string;
	name: string;
	aliases: string[];
	/** [shortPath, risk r|w|d, description] */
	ops: [string, 'r' | 'w' | 'd', string][];
};

export type TryStep = {
	app: string;
	appName: string;
	op: string;
	description: string;
	risk: 'read' | 'write' | 'destructive';
};

const RISK = { r: 'read', w: 'write', d: 'destructive' } as const;

// Words a person uses for an action -> words found in operation names.
const VERBS: Record<string, string[]> = {
	send: ['send', 'create'],
	email: ['send'],
	reply: ['reply', 'send'],
	post: ['post', 'create', 'send'],
	tell: ['post', 'send'],
	notify: ['post', 'send'],
	share: ['post', 'share', 'create'],
	create: ['create'],
	add: ['create', 'add'],
	make: ['create'],
	open: ['create'],
	file: ['create'],
	log: ['create'],
	schedule: ['create'],
	book: ['create'],
	invite: ['create'],
	update: ['update'],
	edit: ['update'],
	change: ['update'],
	move: ['update', 'move'],
	assign: ['update', 'assign'],
	close: ['update', 'close'],
	merge: ['merge'],
	delete: ['delete', 'remove'],
	remove: ['delete', 'remove'],
	cancel: ['delete', 'cancel'],
	archive: ['archive', 'delete'],
	refund: ['refund', 'create'],
	void: ['void'],
	chase: ['list'],
	find: ['search', 'list'],
	search: ['search'],
	check: ['list', 'get', 'search'],
	list: ['list'],
	summarize: ['list', 'search'],
	read: ['list', 'get'],
	review: ['list', 'get'],
	look: ['search', 'list'],
	get: ['get', 'list'],
	track: ['list'],
	unpaid: ['list'],
	overdue: ['list'],
};

const WRITES = new Set([
	'send',
	'post',
	'create',
	'update',
	'merge',
	'delete',
	'remove',
	'refund',
	'void',
	'cancel',
	'archive',
	'reply',
	'share',
	'add',
	'move',
	'assign',
	'close',
]);

function words(text: string): string[] {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9#\s.-]/g, ' ')
		.split(/[\s.]+/)
		.filter(Boolean);
}

/** "sendInvoice" -> ["send", "invoice"], "issues.create" -> ["issues", "create"] */
function opWords(path: string): string[] {
	return path
		.replace(/([a-z])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[\s._-]+/)
		.filter(Boolean);
}

const stem = (w: string) => w.replace(/(ies|es|s)$/, '');

/** The apps the sentence names, in the order it names them. */
export function appsIn(text: string, index: TryApp[]): TryApp[] {
	const lower = ` ${text.toLowerCase()} `;
	const found: { app: TryApp; at: number }[] = [];
	for (const app of index) {
		let at = -1;
		for (const alias of [app.name.toLowerCase(), ...app.aliases]) {
			const i = lower.search(
				new RegExp(
					`[^a-z]${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z]`,
				),
			);
			if (i >= 0 && (at < 0 || i < at)) at = i;
		}
		if (at >= 0) found.push({ app, at });
	}
	// A named app beats a word that only implies one ("teams" in "my teams").
	return found.sort((a, b) => a.at - b.at).map((f) => f.app);
}

function bestOp(
	app: TryApp,
	wanted: string[],
	wantWrite: boolean,
	nouns: string[],
): TryApp['ops'][number] | undefined {
	let best: TryApp['ops'][number] | undefined;
	let bestScore = 0;
	for (const op of app.ops) {
		const isWrite = op[1] !== 'r';
		if (wantWrite !== isWrite) continue;
		const parts = opWords(op[0]).map(stem);
		let score = 0;
		// the first word for an action counts most ("post" -> post before create)
		wanted.forEach((w, i) => {
			if (parts.includes(stem(w))) score += i === 0 ? 3 : 1.5;
		});
		for (const n of nouns) if (parts.includes(stem(n))) score += 1;
		if (COMMON.has(op[0].split('.')[0].toLowerCase())) score += 1.2;
		// prefer short, common operations over exotic ones
		score -= op[0].length / 60;
		if (score > bestScore) {
			best = op;
			bestScore = score;
		}
	}
	return best;
}

// The resources people mean most of the time, ahead of an app's long tail
// (Notion pages, not views; Gmail messages, not drafts).
const COMMON = new Set([
	'messages',
	'message',
	'pages',
	'issues',
	'events',
	'refunds',
	'invoices',
	'customers',
	'charges',
	'contacts',
	'deals',
	'tickets',
	'pullrequests',
	'files',
	'records',
	'orders',
	'tasks',
	'emails',
	'chat',
]);

const SLACK_CHANNEL = /(^|\s)#[a-z0-9-]+/i;

/**
 * At most five steps. The sentence is read in parts ("..., send the invite
 * and tell #design"): an action applies to the app in its own part, or to the
 * next part that names one.
 */
export function planFor(text: string, index: TryApp[]): TryStep[] {
	const parts = text.split(/,|;|\band\b|\bthen\b/i).filter((p) => p.trim());
	const allApps = appsIn(text, index);
	const last = allApps.at(-1);
	const slack = index.find((a) => a.id === 'slack');
	const steps: TryStep[] = [];
	let pending: string[] = [];

	for (const part of parts) {
		const said = words(part);
		let apps = appsIn(part, index);
		if (!apps.length && slack && SLACK_CHANNEL.test(part)) apps = [slack];
		const actions = [...pending, ...said.filter((w) => w in VERBS)];
		if (!apps.length) {
			pending = actions;
			continue;
		}
		pending = [];
		const nouns = said.filter((w) => !(w in VERBS) && w.length > 2);
		for (const app of apps.slice(0, 2)) {
			const writeWords = actions
				.filter((w) => VERBS[w].some((v) => WRITES.has(v)))
				.flatMap((w) => VERBS[w]);
			let readWords = actions
				.filter((w) => !VERBS[w].some((v) => WRITES.has(v)))
				.flatMap((w) => VERBS[w]);
			// "summarize them in Notion": the last app named is where it lands
			if (
				allApps.length > 1 &&
				app === last &&
				!writeWords.length &&
				(actions.includes('summarize') || /\bsummary\b/i.test(part))
			) {
				writeWords.push('create', 'post');
				readWords = [];
			}
			// "from Gmail": the app the data comes from is only read
			if (
				new RegExp(
					`\\bfrom\\s+(${[app.name, ...app.aliases].join('|').toLowerCase()})\\b`,
				).test(part.toLowerCase())
			) {
				writeWords.length = 0;
				if (!readWords.length) readWords = ['list', 'search'];
			}
			if (!writeWords.length && !readWords.length)
				readWords = ['list', 'search'];
			const read = readWords.length
				? bestOp(app, readWords, false, nouns)
				: undefined;
			const write = writeWords.length
				? bestOp(app, writeWords, true, nouns)
				: undefined;
			for (const op of [read, write]) {
				if (!op || steps.some((x) => x.app === app.id && x.op === op[0]))
					continue;
				steps.push({
					app: app.id,
					appName: app.name,
					op: op[0],
					description: op[2],
					risk: RISK[op[1]],
				});
			}
		}
	}
	// what it looks up comes before what it changes
	steps.sort((a, b) => Number(a.risk !== 'read') - Number(b.risk !== 'read'));
	return steps.slice(0, 5);
}
