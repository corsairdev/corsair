/**
 * What becomes of each tool in a saved tools/list: left out, or an operation
 * with a name and a risk level. Whatever the vendor's marks don't settle goes on
 * a list for a person, whose answers live in the plugin's mcp/decisions.json.
 */

import { pointTo } from './json-schema-to-zod.ts';

// unknown in this file: the vendor's JSON Schema and marks, and a decisions file
// a person wrote. Any key may hold anything, so each is checked where it is read.

export type SavedTool = {
	name: string;
	title?: string;
	description?: string;
	// JSON Schema as the vendor wrote it; json-schema-to-zod.ts reads it.
	inputSchema: Record<string, unknown>;
	outputSchema?: Record<string, unknown>;
	annotations?: {
		title?: string;
		readOnlyHint?: boolean;
		destructiveHint?: boolean;
		idempotentHint?: boolean;
		openWorldHint?: boolean;
	};
	_meta?: Record<string, unknown>;
};

export type SavedList = {
	plugin: string;
	appName: string;
	url: string;
	/** The day the list was read (YYYY-MM-DD). */
	fetched: string;
	tools: SavedTool[];
};

export type RiskLevel = 'read' | 'write' | 'destructive';

/** mcp/decisions.json: a person's answers, each with why. */
export type Decisions = {
	/** Tool name to why it isn't an operation. */
	leftOut?: Record<string, string>;
	/** Tool name to why it is one, where the rules would leave it out, or why it needs no argument. */
	keep?: Record<string, string>;
	/** Tool name to its risk level and why. */
	risk?: Record<string, { level: RiskLevel; why: string }>;
	/** Tool name to the operation's name, where the usual one won't do. */
	names?: Record<string, string>;
	/**
	 * Tool name to the arguments a call must give although the vendor calls them
	 * optional: the switch or the list that decides what the change does.
	 */
	require?: Record<string, { arguments: string[]; why: string }>;
	/** Optional argument to why no tool should have it, such as one that asks for the user's own words. */
	dropArguments?: Record<string, string>;
	/** Tool name to true when it can't be undone. */
	irreversible?: Record<string, true>;
};

export type PlannedTool = {
	saved: SavedTool;
	name: string;
	riskLevel: RiskLevel;
	irreversible: boolean;
};

export type Plan = {
	tools: PlannedTool[];
	leftOut: { tool: string; why: string }[];
	/** Tools a person has to settle before anything is written. */
	open: { tool: string; why: string }[];
	/** Decisions about tools the list no longer has, and other mistakes in the file. */
	stale: string[];
};

export const words = (name: string): string[] =>
	name
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
		.split(/[^A-Za-z0-9]+/)
		.filter(Boolean)
		.map((w) => w.toLowerCase());

/** `search-notes` to `searchNotes`, without the app's own name in front. */
export function operationName(tool: string, plugin: string): string {
	let parts = words(tool);
	let prefix = '';
	for (let i = 0; i < parts.length - 1; i++) {
		prefix += parts[i];
		if (prefix === plugin) {
			parts = parts.slice(i + 1);
			break;
		}
	}
	const name = parts
		.map((w, i) => (i ? w.charAt(0).toUpperCase() + w.slice(1) : w))
		.join('');
	return /^\d/.test(name) ? `tool${name}` : name;
}

const READING_VERB =
	/^(?:get|list|search|find|read|fetch|show|check|count|view|describe|lookup|query|estimate|recommend)$/;

/**
 * Whether a tool's name says it, with or without the app's own name in front.
 * Some vendors put the verb last (`notes-delete`), so the last word is tried as
 * the first one too, unless the name starts by reading (`get-order`).
 */
const has = (name: string, plugin: string, pattern: RegExp) => {
	const own = words(operationName(name, plugin));
	const reads = READING_VERB.test(own[0] ?? '');
	return [words(name), own].some(
		(said) =>
			pattern.test(said.join(' ')) ||
			(!reads && pattern.test([said.at(-1), ...said.slice(0, -1)].join(' '))),
	);
};

// Tools that reach other people, spend money or change who may do what. Verbs
// first, since "list invoices" does none of that.
const REACHES_OUT =
	/^(?:send|publish|unpublish|share|unshare|invite|pay|purchase|buy|order|book|charge|refund|transfer|withdraw|payout|grant|revoke|deploy|launch|run|execute|trigger|start|submit|generate|render|train|broadcast|post|reply|forward|schedule|assign|unassign|enable|disable|connect)\b/;
const CHANGES_ACCESS =
	/\b(?:permissions?|roles?|members?|collaborators?|invites?|invitations?|access|visibility|sharing|webhooks?|domains?|billing|subscriptions?|payments?)\b/;
const REACHES_OUT_SAYS =
	/\b(?:notif(?:y|ies|ied)|e-?mails? (?:the|them|every|a )|sends?|publish(?:es)?|shares? |invites?|charges?|costs?|billed|credits?|public(?:ly)?|permanent(?:ly)?|cannot be (?:undone|restored|reverted)|irreversibl[ey])\b/i;
const CHANGING_VERB =
	/^(?:create|add|update|edit|set|delete|remove|archive|restore|move|rename|upload|write|save|send|publish|run|execute|submit|start|stop|cancel|import|merge|approve|reject|reset)\b/;

// Some vendors put the noun first (`api_keys_create`), so a verb counts anywhere.
const KEY =
	/\b(?:api keys?|sdk keys?|access keys?|private keys?|signing keys?|keys|tokens?|secrets?|credentials?|passwords?)\b/;
const MAKES =
	/\b(?:create|generate|issue|mint|rotate|roll|reset|regenerate|refresh|exchange)\b/;
const REMOVES = /\b(?:delete|remove|revoke|disable)\b/;

function leaveOut(tool: SavedTool, plugin: string): string | undefined {
	const ui = tool._meta?.ui as
		| { visibility?: unknown; resourceUri?: unknown }
		| undefined;
	if (
		Array.isArray(ui?.visibility) &&
		ui.visibility.length > 0 &&
		!ui.visibility.includes('model')
	)
		return "for the vendor's own screen, not for an agent";
	if (
		ui?.resourceUri &&
		has(tool.name, plugin, /^(?:open|show|display|render)\b/)
	)
		return 'only opens a screen';
	if (has(tool.name, plugin, /\bfeedback\b|\breport (?:bug|issue|problem)\b/))
		return 'sends feedback to the vendor about its MCP server';
	if (has(tool.name, plugin, KEY) && has(tool.name, plugin, MAKES))
		return 'makes a key';
	return undefined;
}

/** The level the marks and the name settle, or what is in doubt. */
function riskOf(
	tool: SavedTool,
	plugin: string,
): { level: RiskLevel } | { doubt: string } {
	const { readOnlyHint: reads, destructiveHint: destroys } =
		tool.annotations ?? {};
	if (has(tool.name, plugin, KEY) && !has(tool.name, plugin, REMOVES))
		return { doubt: 'may show a key (its name)' };
	if (reads === true) {
		if (destroys === true)
			return { doubt: 'marked read-only and destructive at once' };
		if (
			has(tool.name, plugin, CHANGING_VERB) ||
			has(tool.name, plugin, REACHES_OUT)
		)
			return { doubt: 'marked read-only, but its name says it does something' };
		return { level: 'read' };
	}
	if (destroys === true) return { level: 'destructive' };
	if (reads !== false || destroys !== false)
		return { doubt: 'the vendor marked it incompletely' };
	if (has(tool.name, plugin, REACHES_OUT))
		return { doubt: 'may reach other people or spend money (its name)' };
	if (has(tool.name, plugin, CHANGES_ACCESS))
		return { doubt: 'may change access or billing (its name)' };
	const says = REACHES_OUT_SAYS.exec(tool.description ?? '');
	if (says)
		return {
			doubt: `may reach other people, spend money or be final (its description: "${says[0].trim()}")`,
		};
	return { level: 'write' };
}

const propertiesOf = (tool: SavedTool): Record<string, unknown> =>
	(tool.inputSchema.properties as Record<string, unknown> | undefined) ?? {};

const requiredOf = (tool: SavedTool): string[] =>
	(tool.inputSchema.required as string[] | undefined) ?? [];

function requiring(tool: SavedTool, names: string[]): SavedTool {
	return names.length
		? {
				...tool,
				inputSchema: {
					...tool.inputSchema,
					required: [...new Set([...requiredOf(tool), ...names])],
				},
			}
		: tool;
}

// Values of a status that delete, and switches that reach other people or change
// who may do what: a plain write with one goes around the approval on the
// operation made for it.
const FINAL_VALUES =
	/^(?:deleted?|removed?|merged?|cancell?ed|void(?:ed)?|purged?)$/i;
const RISKY_ARGUMENT =
	/^(?:(?:is )?(?:public|admin|published)|roles?|permissions?|visibility|access level|(?:send|notify)(?: \w+){0,3}|(?:invite|share)(?: \w+){0,3})$/;

/** A definition of the tool's own that `$ref` names. */
function definitionOf(tool: SavedTool, $ref: unknown): unknown {
	if (typeof $ref !== 'string') return undefined;
	try {
		return pointTo(tool.inputSchema as never, $ref);
	} catch {
		// Not a pointer into this schema. For a tool that becomes an operation the
		// converter stops on it; one left out must not stop a comparison.
		return undefined;
	}
}

/** A schema with the ones it refers to, joins or chooses between. */
function partsOf(tool: SavedTool, schema: unknown): Record<string, unknown>[] {
	const found = new Set<Record<string, unknown>>();
	const visit = (node: unknown) => {
		if (!node || typeof node !== 'object') return;
		const part = node as Record<string, unknown>;
		if (found.has(part)) return;
		found.add(part);
		visit(definitionOf(tool, part.$ref));
		for (const group of ['allOf', 'anyOf', 'oneOf'])
			if (Array.isArray(part[group])) part[group].forEach(visit);
	};
	visit(schema);
	return [...found];
}

type Argument = { name: string; path: string; schema: unknown };

/**
 * Every argument, also the ones inside objects and lists. What several of them
 * share is looked into once: it holds the same names wherever it is used, and a
 * definition can hold itself.
 */
function argumentsIn(tool: SavedTool): Argument[] {
	const found: Argument[] = [];
	const seen = new Set<unknown>();
	const visit = (schema: unknown, at: string) => {
		for (const part of partsOf(tool, schema)) {
			if (seen.has(part)) continue;
			seen.add(part);
			for (const [name, item] of Object.entries(part.properties ?? {})) {
				found.push({ name, path: at + name, schema: item });
				visit(item, `${at}${name}.`);
			}
			for (const item of [part.items, part.prefixItems].flat()) visit(item, at);
		}
	};
	visit(tool.inputSchema, '');
	return found;
}

/** What in a plain write's arguments a person should look at. */
function argumentDoubts(tool: SavedTool, plugin: string): string[] {
	const required = alwaysRequired(tool);
	const doubts: string[] = [];
	for (const { name, path, schema } of argumentsIn(tool)) {
		const parts = partsOf(tool, schema);
		const final = parts
			.flatMap((p) => [...(Array.isArray(p.enum) ? p.enum : []), p.const])
			.find((v) => FINAL_VALUES.test(String(v)));
		if (final) doubts.push(`"${path}" can be "${final}"`);
		if (RISKY_ARGUMENT.test(words(name).join(' ')))
			doubts.push(`"${path}" may reach other people or change access`);
		if (
			has(tool.name, plugin, /^(?:set|toggle|replace|switch)\b/) &&
			path === name &&
			parts.some((p) => p.type === 'boolean' || p.type === 'array') &&
			!required.has(name)
		)
			doubts.push(`"${name}" decides what it does and is optional`);
	}
	return doubts;
}

/**
 * What the vendor's marks and words say about a tool's risk. When this changes,
 * the risk level a person or the rules settled on may no longer hold.
 */
export const riskSigns = (tool: SavedTool, plugin: string): string =>
	JSON.stringify([
		riskOf(tool, plugin),
		// Every warning word, not only the first: "public" can hide "publishes".
		[
			...new Set(
				(tool.description ?? '')
					.match(new RegExp(REACHES_OUT_SAYS, 'gi'))
					?.map((said) => said.trim().toLowerCase()),
			),
		].sort(),
		argumentDoubts(tool, plugin),
		// A change that needs no argument waits for a decision (planTools).
		alwaysRequired(tool).size === 0,
	]);

/** The arguments every call must give: named at the top or in an `allOf`. */
function alwaysRequired(tool: SavedTool): Set<string> {
	const found = new Set<string>();
	const seen = new Set<unknown>();
	const visit = (schema: unknown) => {
		if (!schema || typeof schema !== 'object' || seen.has(schema)) return;
		seen.add(schema);
		const { required, allOf, $ref } = schema as Record<string, unknown>;
		if (Array.isArray(required)) for (const r of required) found.add(String(r));
		if (Array.isArray(allOf)) allOf.forEach(visit);
		visit(definitionOf(tool, $ref));
	};
	visit(tool.inputSchema);
	return found;
}

function without(tool: SavedTool, names: string[]): SavedTool {
	const properties = Object.fromEntries(
		Object.entries(propertiesOf(tool)).filter(([key]) => !names.includes(key)),
	);
	return names.length && tool.inputSchema.properties
		? { ...tool, inputSchema: { ...tool.inputSchema, properties } }
		: tool;
}

export function planTools(list: SavedList, decisions: Decisions): Plan {
	const plan: Plan = { tools: [], leftOut: [], open: [], stale: [] };
	const known = new Set(list.tools.map((t) => t.name));
	for (const [part, entries] of Object.entries(decisions)) {
		if (Array.isArray(entries)) continue;
		if (part === 'dropArguments') {
			for (const [argument, why] of Object.entries(entries)) {
				const uses = list.tools.filter((t) => argument in propertiesOf(t));
				if (!uses.length) plan.stale.push(`${part}: no argument "${argument}"`);
				if (!why) plan.stale.push(`${part}: "${argument}" says no why`);
				for (const tool of uses) {
					if (alwaysRequired(tool).has(argument))
						plan.stale.push(`${part}: ${tool.name} requires "${argument}"`);
				}
			}
			continue;
		}
		for (const [tool, answer] of Object.entries(entries)) {
			if (!known.has(tool)) plan.stale.push(`${part}: no tool "${tool}"`);
			const why =
				part === 'risk' || part === 'require'
					? (answer as { why?: unknown }).why
					: answer;
			if (part !== 'names' && !why)
				plan.stale.push(`${part}: "${tool}" says no why`);
		}
	}
	// An empty or half-read list must not pass for a server without tools.
	if (list.tools.length === 0) plan.stale.push('tools.json has no tools');
	const names = new Map<string, string>();
	for (const saved of list.tools) {
		const tool = saved.name;
		const suggested = decisions.keep?.[tool]
			? undefined
			: leaveOut(saved, list.plugin);
		const why = decisions.leftOut?.[tool] ?? suggested;
		if (why) {
			plan.leftOut.push({ tool, why });
			continue;
		}
		const name = decisions.names?.[tool] ?? operationName(tool, list.plugin);
		const clash = names.get(name);
		if (clash) {
			plan.open.push({ tool, why: `"${name}" is already ${clash}: name one` });
			continue;
		}
		names.set(name, tool);
		const mustGive = decisions.require?.[tool]?.arguments ?? [];
		for (const argument of mustGive) {
			if (!(argument in propertiesOf(saved)))
				plan.stale.push(`require: ${tool} has no argument "${argument}"`);
		}
		const shaped = requiring(
			without(saved, Object.keys(decisions.dropArguments ?? {})),
			mustGive,
		);
		const decided = decisions.risk?.[tool]?.level;
		const risk = decided ? { level: decided } : riskOf(saved, list.plugin);
		if ('doubt' in risk) {
			plan.open.push({ tool, why: risk.doubt });
			continue;
		}
		// `{}` would pass as a change, and the vendor's defaults decide what it does.
		if (
			risk.level !== 'read' &&
			Object.keys(propertiesOf(shaped)).length > 0 &&
			alwaysRequired(shaped).size === 0 &&
			!shaped.inputSchema.anyOf &&
			!shaped.inputSchema.oneOf &&
			!decisions.keep?.[tool]
		) {
			plan.open.push({ tool, why: 'a change that requires no argument' });
			continue;
		}
		const doubt =
			risk.level === 'write' && !decided
				? argumentDoubts(shaped, list.plugin)[0]
				: undefined;
		if (doubt) {
			plan.open.push({ tool, why: doubt });
			continue;
		}
		plan.tools.push({
			saved: shaped,
			name,
			riskLevel: risk.level,
			irreversible: decisions.irreversible?.[tool] === true,
		});
	}
	return plan;
}
