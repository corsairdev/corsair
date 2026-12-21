import type {
	IntegrationCapabilityAction,
	IntegrationCapabilityGroup,
} from '@/lib/integration-page.types';

// Plumbing a visitor can't use: Slack's URL verification handshake arrives as
// a "challenge" event, but it only proves the webhook address to Slack.
const HIDDEN_TRIGGER_RESOURCES = new Set(['challenge']);

// Resources that are admin or API scaffolding rather than everyday work. They
// stay on the page, after the rest, so a visitor first sees messages, issues
// and deals rather than Slack Enterprise Grid admin calls.
const LATE_RESOURCES = new Set([
	'admin',
	'composite',
	'jobs',
	'metadata',
	'testhelpers',
	'uiapi',
]);

export type CapabilityCard = IntegrationCapabilityAction & {
	resource: string;
	resourceLabel: string;
};

export function visibleTriggerGroups(
	groups: IntegrationCapabilityGroup[],
): IntegrationCapabilityGroup[] {
	return groups.filter(
		(group) => !HIDDEN_TRIGGER_RESOURCES.has(group.resource.toLowerCase()),
	);
}

/**
 * Groups in the order a visitor should meet them: the ones holding operations
 * the use cases rely on first (in that order), then the biggest groups, with
 * admin and API scaffolding last. Inside a group, featured operations lead and
 * the rest stay alphabetical.
 */
export function orderCapabilityGroups(
	groups: IntegrationCapabilityGroup[],
	featuredIds: readonly string[] = [],
): IntegrationCapabilityGroup[] {
	const rank = new Map(featuredIds.map((id, index) => [id, index]));
	const firstFeatured = (group: IntegrationCapabilityGroup) =>
		Math.min(...group.actions.map((action) => rank.get(action.id) ?? Infinity));
	const isLate = (group: IntegrationCapabilityGroup) =>
		LATE_RESOURCES.has(group.resource.toLowerCase());

	return [...groups]
		.sort(
			(a, b) =>
				Number(isLate(a)) - Number(isLate(b)) ||
				firstFeatured(a) - firstFeatured(b) ||
				b.actions.length - a.actions.length ||
				a.resourceLabel.localeCompare(b.resourceLabel),
		)
		.map((group) => ({
			...group,
			actions: [...group.actions].sort(
				(a, b) =>
					(rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) ||
					a.label.localeCompare(b.label),
			),
		}));
}

export function countActions(groups: IntegrationCapabilityGroup[]): number {
	return groups.reduce((n, group) => n + group.actions.length, 0);
}

/**
 * The first `limit` actions in page order, dropping groups left empty. Every
 * action is rendered into the HTML and sent again as client props, so a few
 * apps with thousands of operations (Cloudflare, AWS) would otherwise ship
 * megabytes and push their setup steps past what crawlers read.
 */
export function limitCapabilityGroups(
	groups: IntegrationCapabilityGroup[],
	limit: number,
): IntegrationCapabilityGroup[] {
	let left = limit;
	const limited: IntegrationCapabilityGroup[] = [];
	for (const group of groups) {
		if (left <= 0) break;
		const actions = group.actions.slice(0, left);
		left -= actions.length;
		limited.push(
			actions.length === group.actions.length ? group : { ...group, actions },
		);
	}
	return limited;
}

// "Messages" -> "Message", "Activities" -> "Activity", "Branches" -> "Branch",
// "Addresses" -> "Address"; leaves "Status", "Address" and "Analysis" alone.
function singular(word: string): string {
	if (/ies$/i.test(word)) return `${word.slice(0, -3)}y`;
	if (/(ch|sh|x|ss)es$/i.test(word)) return word.slice(0, -2);
	if (/(ss|us|is)$/i.test(word) || !/s$/i.test(word)) return word;
	return word.slice(0, -1);
}

/**
 * Trigger names in the catalog are only the verb ("Opened", "Created"), which
 * reads as nothing on a card of its own. Prefix the resource, singular, in
 * sentence case: "Issue opened", "File shared", "Pull request ready for review".
 */
export function triggerLabel(resourceLabel: string, label: string): string {
	const words = resourceLabel.trim().split(/\s+/).filter(Boolean);
	const resource = words
		.map((word, i) => (i === words.length - 1 ? singular(word) : word))
		.join(' ');
	const verb = label.trim();
	const phrase =
		!resource || verb.toLowerCase().startsWith(resource.toLowerCase())
			? verb
			: `${resource} ${verb}`;
	const lower = phrase.toLowerCase();
	return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function flattenCapabilityGroups(
	groups: IntegrationCapabilityGroup[],
	kind: 'tools' | 'triggers',
): CapabilityCard[] {
	return groups.flatMap((group) =>
		group.actions.map((action) => ({
			...action,
			label:
				kind === 'triggers'
					? triggerLabel(group.resourceLabel, action.label)
					: action.label,
			resource: group.resource,
			resourceLabel: group.resourceLabel,
		})),
	);
}

export function matchesCapabilityQuery(
	card: CapabilityCard,
	query: string,
	/** The name the row shows, when it differs from the catalog label. */
	shownLabel = '',
): boolean {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	if (words.length === 0) return true;
	const haystack =
		`${card.label} ${shownLabel} ${card.description ?? ''} ${card.id} ${card.resourceLabel}`.toLowerCase();
	return words.every((word) => haystack.includes(word));
}

// Verbs that act on many records keep the plural ("List credit reversals");
// the rest act on one ("Create credit reversal", "Fund customer cash balance").
const MANY_RECORD_VERBS = new Set([
	'batch',
	'bulk',
	'count',
	'export',
	'find',
	'list',
	'query',
	'search',
	'sync',
]);

// Plurals the trigger-label singular() gets wrong, and words that are the
// same in both numbers.
const NOUN_SINGULAR: Record<string, string> = {
	cookies: 'cookie',
	movies: 'movie',
	zombies: 'zombie',
};
const SAME_IN_BOTH = new Set([
	'analytics',
	'data',
	'details',
	'metadata',
	'news',
	'series',
	'settings',
	'species',
	'status',
]);

function singularNoun(word: string): string {
	const lower = word.toLowerCase();
	if (SAME_IN_BOTH.has(lower)) return word;
	if (NOUN_SINGULAR[lower]) return NOUN_SINGULAR[lower];
	return singular(word);
}

/**
 * A catalog tool label as a sentence-case verb phrase, the way the client
 * pages name tools: "Credit Reversals.Create" -> "Create credit reversal",
 * "Add Tag" -> "Add tag". Words that are names keep their case: the app's
 * own name, acronyms and mixed-case words such as GitHub.
 */
export function toolDisplayLabel(label: string, appName: string): string {
	const name = appName.toLowerCase();
	const appWords = new Set([...name.split(/\s+/), ...name.split(/[\s.]+/)]);
	let words = label.trim().split(/\s+/);
	// Only "Resource.Verb" dots: a dot between two words with a capital after
	// it. "Node.js" and "Cal.com" are names, not separators.
	const parts = label.trim().split(/(?<=\S)\.(?=[A-Z])/);
	if (parts.length > 1) {
		const noun = parts.slice(0, -1).join(' ').split(/\s+/);
		const [verb = '', ...rest] = (parts.at(-1) ?? '').trim().split(/\s+/);
		if (!MANY_RECORD_VERBS.has(verb.toLowerCase()) && noun.length > 0) {
			noun[noun.length - 1] = singularNoun(noun[noun.length - 1]);
		}
		words = [verb, ...noun, ...rest].filter(Boolean);
	}
	const keepsCase = (word: string) =>
		/[A-Z].*[A-Z]/.test(word) ||
		/\d/.test(word) ||
		appWords.has(word.toLowerCase());
	return words
		.map((word, index) => {
			if (index === 0) return word.charAt(0).toUpperCase() + word.slice(1);
			return keepsCase(word) ? word : word.toLowerCase();
		})
		.join(' ');
}

// A description reads as a request only when it is a short sentence that
// starts with what to do: "List all tables in an application." Notes written
// for the model ("Returns thread id and snippet only...") are left out.
const NOT_A_REQUEST = /^(returns?|use|this|the|a|an|deprecated)\b/i;

// "Retrieves a user's status" reads as a request once its verb is imperative.
// ponytail: suffix rules, not a dictionary; "Has"/"Is" are too short to change.
function imperative(verb: string) {
	if (verb.length < 4 || /(ss|us|is)$/i.test(verb)) return verb;
	if (/ies$/i.test(verb)) return `${verb.slice(0, -3)}y`;
	if (/(ch|sh|x|ss)es$/i.test(verb)) return verb.slice(0, -2);
	return verb.replace(/s$/i, '');
}

function asRequest(description: string | undefined, appName: string) {
	const raw =
		description
			?.trim()
			.split(/\.(\s|$)/)[0]
			?.trim() ?? '';
	const words = raw.split(/\s+/).length;
	if (words < 4 || words > 16 || !/^[A-Z][a-z]+\s/.test(raw)) return null;
	if (NOT_A_REQUEST.test(raw)) return null;
	const [verb, ...rest] = raw.split(' ');
	const sentence = [imperative(verb), ...rest].join(' ');
	if (NOT_A_REQUEST.test(sentence)) return null;
	// "Read the Adrapid API version" already names the app.
	if (sentence.toLowerCase().includes(appName.toLowerCase()))
		return `${sentence}.`;
	return `In ${appName}, ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}.`;
}

export type OperationSummary = {
	total: number;
	areas: { label: string; count: number }[];
	/** Tool ids, as the Tools section and the agent name them. */
	reads: string[];
	changes: string[];
	/** Destructive tools: the default Cautious mode waits for approval on these. */
	approval: string[];
	examples: { request: string; id: string }[];
};

/**
 * What an app's tools do, from its own catalog data: areas, reads against
 * changes, what asks first by default, and up to three example requests from
 * tool descriptions, each from another area and starting with another verb, in
 * page order. Pass groups already ordered for the page so featured tools lead.
 */
export function summarizeOperations(
	groups: IntegrationCapabilityGroup[],
	appName: string,
): OperationSummary {
	const cards = flattenCapabilityGroups(groups, 'tools');
	const examples: OperationSummary['examples'] = [];
	const used = new Set<string>();
	for (const card of cards) {
		if (examples.length === 3) break;
		const request = asRequest(card.description, appName);
		const verb = imperative(
			card.description?.trim().split(/\s+/)[0] ?? '',
		).toLowerCase();
		const area = `area:${card.resource}`;
		if (!request || used.has(area) || used.has(verb)) continue;
		used.add(area).add(verb);
		examples.push({ request, id: card.id });
	}
	return {
		total: cards.length,
		areas: groups.map((group) => ({
			label: group.resourceLabel,
			count: group.actions.length,
		})),
		reads: cards.filter((c) => c.riskLevel === 'read').map((c) => c.id),
		// No risk level runs as a write (countToolsByRisk).
		changes: cards.filter((c) => c.riskLevel !== 'read').map((c) => c.id),
		approval: cards
			.filter((c) => c.riskLevel === 'destructive')
			.map((c) => c.id),
		examples,
	};
}
