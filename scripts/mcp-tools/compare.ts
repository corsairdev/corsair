import type { SavedList, SavedTool } from './plan.ts';
import { riskSigns } from './plan.ts';

export type Difference = {
	tool: string;
	/** `breaking` when a call that works today may stop working, or its risk moved. */
	weight: 'breaking' | 'minor';
	what: string;
};

// unknown in this file: JSON Schema the vendor wrote, with any keyword and any
// value under it. isObject and Array.isArray say what a value is before use.
type Json = Record<string, unknown>;
const isObject = (value: unknown): value is Json =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// Lists in which the order says nothing.
const SETS = ['required', 'enum', 'type'];
// A value and not a schema, whatever keys it has.
const VALUES = ['const', 'default'];

/** The same schema with its keys sorted and its words for people left out. */
function shape(value: unknown, inNames = false): unknown {
	if (Array.isArray(value)) return value.map((v) => shape(v));
	if (!isObject(value)) return value;
	return Object.fromEntries(
		Object.keys(value)
			.filter(
				(k) =>
					inNames ||
					!['description', 'title', 'examples', '$schema', '$comment'].includes(
						k,
					),
			)
			.sort()
			.map((k) => [
				k,
				VALUES.includes(k) && !inNames
					? JSON.stringify(value[k])
					: SETS.includes(k) && Array.isArray(value[k]) && !inNames
						? value[k].map((v) => JSON.stringify(v)).sort()
						: shape(
								value[k],
								!inNames &&
									[
										'properties',
										'patternProperties',
										'$defs',
										'definitions',
									].includes(k),
							),
			]),
	);
}
const same = (a: unknown, b: unknown) =>
	JSON.stringify(shape(a)) === JSON.stringify(shape(b));

const properties = (tool: SavedTool): Json =>
	isObject(tool.inputSchema.properties) ? tool.inputSchema.properties : {};
const required = (tool: SavedTool): string[] =>
	Array.isArray(tool.inputSchema.required)
		? tool.inputSchema.required.map(String)
		: [];

const besideArguments = (tool: SavedTool): Json => {
	const {
		properties: _p,
		required: _r,
		$defs: _d,
		definitions: _o,
		...rest
	} = tool.inputSchema;
	return rest;
};

function inputChanges(was: SavedTool, now: SavedTool): Difference[] {
	const out: Difference[] = [];
	const add = (weight: Difference['weight'], what: string) =>
		out.push({ tool: now.name, weight, what });
	const before = properties(was);
	const after = properties(now);
	for (const key of Object.keys(before)) {
		if (!Object.hasOwn(after, key)) add('breaking', `argument ${key} is gone`);
		else if (!same(before[key], after[key]))
			add('breaking', `argument ${key} changed`);
	}
	for (const key of Object.keys(after)) {
		if (!Object.hasOwn(before, key) && !required(now).includes(key))
			add('minor', `new optional argument ${key}`);
	}
	for (const key of required(now)) {
		if (!required(was).includes(key))
			add('breaking', `argument ${key} is now required`);
	}
	for (const group of ['$defs', 'definitions']) {
		const [a, b] = [was.inputSchema[group], now.inputSchema[group]];
		if (!isObject(a)) continue;
		for (const name of Object.keys(a)) {
			// One that is gone shows where it was used.
			if (isObject(b) && Object.hasOwn(b, name) && !same(a[name], b[name]))
				add('breaking', `the definition ${name} changed`);
		}
	}
	// What stands beside the arguments: a condition, whether others are welcome.
	if (!same(besideArguments(was), besideArguments(now)))
		add('breaking', 'a rule for the whole input changed');
	return out;
}

/** What a vendor changed between the saved list and a fresh one. */
export function compareTools(
	saved: Pick<SavedList, 'tools' | 'plugin'>,
	fresh: Pick<SavedList, 'tools'>,
): Difference[] {
	const out: Difference[] = [];
	const now = new Map(fresh.tools.map((t) => [t.name, t]));
	const was = new Map(saved.tools.map((t) => [t.name, t]));
	for (const [tool, before] of was) {
		const after = now.get(tool);
		if (!after) {
			out.push({ tool, weight: 'breaking', what: 'the tool is gone' });
			continue;
		}
		out.push(...inputChanges(before, after));
		let marked = false;
		for (const hint of ['readOnlyHint', 'destructiveHint'] as const) {
			const [a, b] = [before.annotations?.[hint], after.annotations?.[hint]];
			if (a === b) continue;
			marked = true;
			out.push({
				tool,
				weight: 'breaking',
				what: `${hint} went from ${a} to ${b}`,
			});
		}
		// A plain write that now says it notifies people keeps its old level until
		// someone looks, so new words count when they change what they warn of.
		if (
			!marked &&
			riskSigns(before, saved.plugin) !== riskSigns(after, saved.plugin)
		)
			out.push({
				tool,
				weight: 'breaking',
				what: 'its words or arguments say something else about its risk: settle it again',
			});
		if (!same(before.outputSchema, after.outputSchema))
			out.push({ tool, weight: 'minor', what: 'the output schema changed' });
		if (before.description !== after.description)
			out.push({ tool, weight: 'minor', what: 'the description changed' });
	}
	for (const tool of now.keys()) {
		if (!was.has(tool)) out.push({ tool, weight: 'minor', what: 'new tool' });
	}
	return out;
}
