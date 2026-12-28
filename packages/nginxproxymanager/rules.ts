import type { Loose } from './shapes';

type Range = { six: boolean; from: bigint; to: bigint };
const EVERYBODY: Range[] = [
	{ six: false, from: 0n, to: (1n << 32n) - 1n },
	{ six: true, from: 0n, to: (1n << 128n) - 1n },
];

const joined = (parts: number[], bits: bigint) =>
	parts.reduce((all, one) => (all << bits) + BigInt(one), 0n);

/** The first and the last address of a rule. Gives none for what is no address. */
export function ranges(address: string): Range[] {
	if (address === 'all') return EVERYBODY;
	const [ip = '', length] = address.split('/');
	const six = ip.includes(':');
	let number: bigint;
	try {
		// This writes each address in one way only.
		const { hostname } = new URL(`http://${six ? `[${ip}]` : ip}/`);
		if (six) {
			const [start = '', end] = hostname.slice(1, -1).split('::');
			const [one, two] = [start, end ?? ''].map((text) =>
				text ? text.split(':').map((part) => Number.parseInt(part, 16)) : [],
			) as [number[], number[]];
			number = joined(
				[...one, ...Array<number>(8 - one.length - two.length).fill(0), ...two],
				16n,
			);
		} else {
			const parts = hostname.split('.').map(Number);
			if (
				parts.length !== 4 ||
				parts.some((part) => !(part >= 0 && part <= 255))
			)
				return [];
			number = joined(parts, 8n);
		}
	} catch {
		return [];
	}
	const all = six ? 128 : 32;
	const free = BigInt(
		all - Math.min(all, Math.max(0, Number(length ?? all) || 0)),
	);
	const from = (number >> free) << free;
	return [{ six, from, to: from + (1n << free) - 1n }];
}

/** Whether these ranges together hold all addresses of this one. */
function covered({ six, from, to }: Range, by: Range[]) {
	let next = from;
	for (const one of by
		.filter((other) => other.six === six)
		.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0))) {
		if (one.from > next) break;
		if (one.to >= next) next = one.to + 1n;
	}
	return next > to;
}

/** Whether these rules let anybody in. The first one that fits an address counts. */
export function lets(rules: Loose[]) {
	const denied: Range[] = [];
	for (const { directive, address } of rules) {
		const found = ranges(String(address));
		// Something that cannot be read may let somebody in.
		if (
			directive === 'allow' &&
			(!found.length || found.some((one) => !covered(one, denied)))
		)
			return true;
		if (directive === 'deny') denied.push(...found);
	}
	return false;
}
