import { number } from '../kit/numbers';
import appCatalogData from './catalog.json';

const { apps, categories, date, operations } = appCatalogData;

const rounded = (n: number, step: number) =>
	number(Math.floor(n / step) * step) + '+';
export const counts = {
	apps: rounded(apps.length, 100),
	operations: rounded(operations, 1000),
	categories: String(categories),
	date,
};
