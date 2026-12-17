import { apps, categories, date, operations } from './catalog.json';

const rounded = (n: number, step: number) =>
	(Math.floor(n / step) * step).toLocaleString('en-US') + '+';
// The public integrations database can lag the SDK catalog.
export const counts = {
	apps: rounded(apps.length, 500),
	operations: rounded(operations, 1000),
	categories: String(categories),
	date,
};
