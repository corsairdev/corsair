import type { Loose } from './shapes';
import { list } from './shapes';
import type { Raw } from './transport';

/**
 * "Not this category", "not this tag" or "not this account" counts only while the name exists.
 * Once it is gone, the server drops the condition, and the rule takes in everything it left out.
 */
type Kind = 'category' | 'tag' | 'account';
type Out = {
	at: string;
	kind: Kind;
	side: string;
	how: 'is' | 'contains' | 'starts' | 'ends';
	value: string;
};
export type Names = {
	/** Every record of a kind whose name has this text in it. */
	find: (kind: Kind, text: string) => Promise<Loose[]>;
	/** Every rule, or those of one group. */
	rules: (ruleGroupId?: Raw) => Promise<Loose[]>;
	stop: (why: string) => never;
};

// The server has several words for some operators.
const SAME: Record<string, string> = {
	tag: 'tag_is',
	category: 'category_contains',
	source: 'source_account_contains',
	from: 'source_account_contains',
	destination: 'destination_account_contains',
	to: 'destination_account_contains',
};
const NAMED =
	/^(category|tag|account|source_account|destination_account)_(is|contains|starts|ends)$/;

/** What a trigger leaves out by its name. */
function leftOut(
	{ type, value, prohibited, active }: Loose,
	index: number,
): Out | undefined {
	const given = String(type);
	const not = given === 'tag_is_not';
	const root = not
		? 'tag_is'
		: (SAME[given] ??
			given.replace(/^from_/, 'source_').replace(/^to_/, 'destination_'));
	const [, side, how] = NAMED.exec(root) ?? [];
	if (!side || !how || active === false || (prohibited === true) === not)
		return undefined;
	return {
		// Names stay out of errors, so an error points to the trigger.
		at: `trigger ${index + 1} (${given})`,
		kind: side === 'category' || side === 'tag' ? side : 'account',
		side,
		how: how as Out['how'],
		value: String(value ?? ''),
	};
}

const TEST = {
	is: (name: string, value: string) => name === value,
	contains: (name: string, value: string) => name.includes(value),
	starts: (name: string, value: string) => name.startsWith(value),
	ends: (name: string, value: string) => name.endsWith(value),
};
// Outside a to z the database may tell capitals apart.
const plain = (text: string) =>
	text.replace(/[A-Z]/g, (letter) => letter.toLowerCase());
/** Whether the server surely finds this name. SQLite and PostgreSQL tell capitals apart in a whole category or tag. */
const finds = ({ kind, how, value }: Out, name: string) =>
	how === 'is' && kind !== 'account'
		? name === value
		: TEST[how](plain(name), plain(value));
/** Whether the server could mean this name. */
const means = ({ how, value }: Out, name: string) =>
	TEST[how](name.toLowerCase(), value.toLowerCase());

const triggersOf = (rule: Loose, stop: Names['stop']) => {
	if (!Array.isArray(rule.triggers)) stop('the rules could not be read');
	return list(rule.triggers).flatMap((one, index) => leftOut(one, index) ?? []);
};

/** Refuses a rule that leaves out a name that is not there. */
export async function namesExist(rule: Loose, { find, stop }: Names) {
	for (const out of triggersOf(rule, stop)) {
		const { kind, side, value } = out;
		const there = (await find(kind, value)).some(
			({ name, type }) =>
				typeof name === 'string' &&
				finds(out, name) &&
				// Money never comes from an expense account, nor goes to a revenue account.
				type !==
					(side === 'source_account'
						? 'expense'
						: side === 'destination_account'
							? 'revenue'
							: ''),
		);
		if (!there)
			stop(
				`${rule.id === undefined ? '' : `rule ${rule.id}, `}${out.at}: it leaves out a ${side.replace('_', ' ')} by its name, and there is none with that name. The server would drop this condition, and the rule would run on far more. Write the name exactly as ${kind === 'category' ? 'categories' : `${kind}s`}.list shows it, with rules.setTriggers`,
			);
	}
}

/** Refuses a new name, or a delete, that would make an active rule take in what it leaves out. */
export async function namesStay(
	kind: Kind,
	name: Raw,
	next: string | undefined,
	{ rules, stop }: Names,
) {
	if (typeof name !== 'string') return stop(`the ${kind} could not be read`);
	for (const rule of await rules()) {
		if (rule.active === false) continue;
		for (const out of triggersOf(rule, stop))
			if (
				out.kind === kind &&
				means(out, name) &&
				(next === undefined || !finds(out, next))
			)
				stop(
					`the active rule ${rule.id} leaves out this ${kind} by its name (${out.at}), and would then take it in. Do it in this order: switch the rule off with rules.update, ${next === undefined ? `delete the ${kind}, give the rule other triggers` : `change the name, give the rule the new name`} with rules.setTriggers, and switch it on again`,
				);
	}
}
