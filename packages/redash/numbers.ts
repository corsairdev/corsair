import type { Raw } from './transport';

const TOKEN = /"[^"\\]*(?:\\.[^"\\]*)*"|-?\d[\d.]*(?:[eE][+-]?\d+)?/g;

/**
 * Reads JSON without changing a number. Databases hold longer ones than JavaScript can: those
 * come out as text.
 */
// Any JSON. It is checked where it is used.
export function exactly(text: string): Raw {
	if (!/\d[\d.]{15}/.test(text)) return JSON.parse(text);
	return JSON.parse(
		text.replace(TOKEN, (token) =>
			token[0] === '"' ||
			token.replace(/[eE].*|\D/g, '').length < 16 ||
			String(Number(token)) === token
				? token
				: `"${token}"`,
		),
	);
}

/** Whether every whole number arrived as it was meant. Over 15 digits it can be another one by now. */
export function exact(value: Raw): boolean {
	return typeof value === 'object' && value !== null
		? Object.values(value).every(exact)
		: !Number.isInteger(value) || Number.isSafeInteger(value);
}
