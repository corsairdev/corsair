// How the site writes numbers and what they count.
export const number = (n: number) => n.toLocaleString('en-US');
export const plural = (n: number, one: string, many = one + 's') =>
	n === 1 ? one : many;
export const count = (n: number, one: string, many?: string) =>
	number(n) + ' ' + plural(n, one, many);
