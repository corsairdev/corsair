import type { Raw } from './transport';

/** Whether every whole number arrived as it was meant. Over 15 digits it can be another one by now. */
export function exact(value: Raw): boolean {
	return typeof value === 'object' && value !== null
		? Object.values(value).every(exact)
		: !Number.isInteger(value) || Number.isSafeInteger(value);
}
