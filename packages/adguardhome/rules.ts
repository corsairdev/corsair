import { isIP } from 'node:net';
import { fitsAll } from './expressions';

/** A rule as AdGuard Home reads it: what it fits, and the options after the last $. */
function split(rule: string) {
	const text = rule.replace(/^@@/, '');
	if (/^\/.+\/$/.test(text)) return { pattern: text, options: [] };
	for (let at = text.length - 2; at >= 0; at -= 1)
		if (text[at] === '$' && text[at - 1] !== '\\')
			return {
				pattern: text.slice(0, at),
				options: text.slice(at + 1).split(/(?<!\\),/),
			};
	return { pattern: text, options: [] };
}

export const isComment = (rule: string) => /^(!|#)/.test(rule);
/** A line of a hosts file: an address, and the names that lead to it. */
const isHosts = (rule: string) => {
	const [address = '', ...names] = rule
		.replace(/\s#.*$/, '')
		.trim()
		.split(/\s+/);
	return isIP(address) > 0 && names.length > 0;
};

/** Whether an option keeps the rule to some clients or to some types of query. */
function narrows(option: string) {
	const [name = '', value = ''] = option.split(/=(.*)/s);
	const values = value.split('|').map((one) => one.trim());
	const named = values.filter((one) => one && !one.startsWith('~'));
	if (name === 'ctag') return named.length > 0;
	if (name === 'client')
		return named.length > 0 && !named.some((one) => /\/0+$/.test(one));
	if (name !== 'dnstype') return false;
	// It is about every name when it holds for A, the usual type.
	const usual = (one: string) => /^~?A$/i.test(one);
	return named.length ? !named.some(usual) : values.some(usual);
}

/** Whether a rule is sure to fit every name, for the whole network. False can also mean that it is not sure. */
export function fitsEveryName(rule: string) {
	if (isComment(rule) || isHosts(rule)) return false;
	const { pattern, options } = split(rule);
	if (options.some(narrows)) return false;
	const expression = /^\/(.+)\/$/.exec(pattern);
	// Without these signs nothing is left that a name could fail to have.
	return expression ? fitsAll(expression[1]!) : !/[^|*^.\s]/.test(pattern);
}

/**
 * AdGuard Home saves a line it cannot read, and it then does nothing. Only the name of a client and the
 * answer of a rewrite can have spaces. One before | or @@ means that a second rule begins.
 */
export function isUnreadable(rule: string) {
	if (isComment(rule) || isHosts(rule)) return false;
	const { pattern, options } = split(rule);
	return (
		/\s/.test(pattern) ||
		options.some(
			(one) =>
				/\s/.test(one) &&
				(!/^(client|dnsrewrite)=/.test(one) || /\s(\||@@)/.test(one)),
		)
	);
}
