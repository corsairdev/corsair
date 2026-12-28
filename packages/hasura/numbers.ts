import type { Raw } from './transport';

const TOKEN = /"[^"\\]*(?:\\.[^"\\]*)*"|-?\d[\d.]*(?:[eE][+-]?\d+)?/g;

/** Whether JavaScript can hold a number as it is written. */
function holds(token: string) {
	const value = Number(token);
	const digits = token.replace(/[eE].*|\D/g, '').replace(/^0+/, '');
	// Whole numbers over 15 digits can be another one by now, and tiny ones can be 0.
	if (!exact(value) || (value === 0 && digits)) return false;
	return digits.length < 16 || String(value) === token;
}

/**
 * Reads JSON without changing a number. Databases hold longer ones than JavaScript can: those
 * come out as text.
 */
// Any JSON. It is checked where it is used.
export function exactly(text: string): Raw {
	if (!/\d[\d.]{15}|\d[eE]/.test(text)) return JSON.parse(text);
	return JSON.parse(
		text.replace(TOKEN, (token) =>
			token[0] === '"' || holds(token) ? token : `"${token}"`,
		),
	);
}

/** Whether every whole number arrived as it was meant. Over 15 digits it can be another one by now. */
export function exact(value: Raw): boolean {
	return typeof value === 'object' && value !== null
		? Object.values(value).every(exact)
		: typeof value !== 'number' ||
				(Number.isFinite(value) &&
					(!Number.isInteger(value) || Number.isSafeInteger(value)));
}
