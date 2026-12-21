import { z } from 'zod';

const text = z.string().min(1);
const segment = text.max(128).regex(/^[a-z0-9_][a-z0-9 ._()+-]*$/i);
const version = text.max(255).regex(/^[a-zA-Z0-9_][a-zA-Z0-9._+-]*$/);
const npmInput = z.object({
	package: text
		.max(214)
		.regex(/^(?:@[a-z0-9_~-][a-z0-9_.~-]*\/)?[a-z0-9_~-][a-z0-9_.~-]*$/i),
});
const githubInput = z.object({
	user: text.max(100).regex(/^[a-z0-9-]+$/i),
	repo: text.max(128).regex(/^(?!\.{1,2}$)[a-z0-9_.-]+$/i),
});
const page = z.number().int().min(1).max(100).optional();
const paging = { page, limit: page };
const calendar = text.regex(
	/^(?:s-(?:month|quarter|year)|\d{4}(?:-(?:0[1-9]|1[0-2]|Q[1-4]))?)$/,
);
const period = {
	period: z
		.union([calendar, z.enum(['day', 'week', 'month', 'quarter', 'year'])])
		.optional(),
};
const ranking = {
	...period,
	...paging,
	by: z.enum(['hits', 'bandwidth']).optional(),
};
const geo = {
	continent: z.enum(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']).optional(),
	country: z
		.string()
		.regex(/^[A-Z]{2}$/)
		.optional(),
};
const report = { ...geo, period: calendar.optional(), ...paging };
const region = (a: { continent?: string; country?: string }) =>
	!(a.continent && a.country);
const count = z.number().int().nonnegative();
const strings = z.record(z.string(), z.string());
const pkg = z.object({ type: z.enum(['npm', 'gh']), name: text });
const metadata = pkg.extend({
	tags: strings,
	versions: z.array(z.object({ version: text, links: strings })),
	links: strings,
});
const resolved = pkg.extend({ version: text.nullable(), links: strings });
const file = z.object({ name: text, hash: text, size: count });
const treeFile = file.extend({ type: z.literal('file') });
type TreeItem =
	| z.output<typeof treeFile>
	| { type: 'directory'; name: string; files: TreeItem[] };
const treeItem: z.ZodType<TreeItem> = z.lazy(() =>
	z.union([
		treeFile,
		z.object({
			type: z.literal('directory'),
			name: text,
			files: z.array(treeItem),
		}),
	]),
);
const fileList = pkg.extend({
	version: text,
	default: z.string().nullable(),
	files: z.union([z.array(treeItem), z.array(file)]),
	links: strings.optional(),
});
const entry = z.object({ file: text, guessed: z.boolean() });
const entrypoints = z.object({
	entrypoints: z
		.object({ css: entry.optional(), js: entry.optional() })
		.optional(),
});
const periods = z.array(
	z.object({ period: text, periodType: text, links: strings }),
);
const totals = z.object({ hits: count, bandwidth: count });
const topPackages = z.array(
	pkg.extend({ ...totals.shape, prev: totals, links: strings }),
);
const total = z.object({ total: count });
const dates = total.extend({ dates: z.record(text, count) });
const versionStats = z.object({
	hits: dates,
	bandwidth: dates,
	links: strings,
});
const rank = { rank: count.nullish(), typeRank: count.nullish() };
const ranked = dates.extend({ ...rank, prev: total.extend(rank) });
const packageStats = z.object({
	hits: ranked,
	bandwidth: ranked,
	links: strings,
});
const topVersions = z.array(versionStats.extend({ type: text, version: text }));
const topFiles = z.array(
	z.object({ name: text, hits: dates, bandwidth: dates }),
);
const previous = total.extend({ prev: total });
const extended = previous.extend({ dates: z.record(text, total) });
const identity = { name: text, code: text };
const providers = previous.extend({
	providers: z.array(extended.extend(identity)),
});
const network = z.object({ hits: providers, bandwidth: providers });
const split = previous.extend({
	packages: extended,
	proxies: extended,
	other: extended,
});
const content = z.object({ hits: split, bandwidth: split });
const countryStats = previous.extend({
	countries: z.array(
		previous.extend({
			...identity,
			providers: z.array(total.extend(identity)),
		}),
	),
});
const countries = z.object({ hits: countryStats, bandwidth: countryStats });
const share = z.object({
	share: z.number(),
	prev: z.object({ share: z.number().nullable() }),
	links: strings,
});
const byName = z.array(share.extend({ name: text }));
const byCountry = z.array(share.extend({ country: text }));
const byRelease = z.array(
	share.extend({ version: z.string(), versionName: z.string().nullish() }),
);
const byVersion = z.array(
	share.extend({
		name: text,
		version: z.string(),
		versionName: z.string().nullish(),
	}),
);
const proxyMetric = dates.extend({ prev: total });
const proxyStats = z.object({
	hits: proxyMetric,
	bandwidth: proxyMetric,
	links: strings,
});
const proxyFiles = z.array(
	z.object({ name: text, hits: total, bandwidth: total }),
);

export const JsDelivrEndpointInputSchemas = {
	'npm.get': npmInput,
	'npm.resolve': npmInput.extend({ specifier: text.max(255) }),
	'npm.files': npmInput.extend({
		version,
		structure: z.enum(['tree', 'flat']).optional(),
	}),
	'npm.entrypoints': npmInput.extend({ version }),
	'npm.stats': npmInput.extend(period),
	'npm.topVersions': npmInput.extend(ranking),
	'npm.versionStats': npmInput.extend({ version, ...period }),
	'npm.topFiles': npmInput.extend({ version, ...ranking }),
	'github.get': githubInput,
	'github.resolve': githubInput.extend({ specifier: text.max(255) }),
	'github.files': githubInput.extend({
		version,
		structure: z.enum(['tree', 'flat']).optional(),
	}),
	'github.stats': githubInput.extend(period),
	'github.topVersions': githubInput.extend(ranking),
	'github.versionStats': githubInput.extend({ version, ...period }),
	'github.topFiles': githubInput.extend({ version, ...ranking }),
	'stats.periods': z.object(paging),
	'stats.packages': z.object({
		...ranking,
		type: z.enum(['gh', 'npm']).optional(),
	}),
	'network.overview': z.object({ ...geo, ...period }).refine(region),
	'network.content': z.object(period),
	'network.countries': z.object(period),
	'browsers.list': z.object({ ...report }).refine(region),
	'browsers.versions': z.object({ ...report }).refine(region),
	'browsers.countries': z.object({ name: segment, ...report }).refine(region),
	'browsers.platforms': z.object({ name: segment, ...report }).refine(region),
	'browsers.releases': z.object({ name: segment, ...report }).refine(region),
	'browsers.releaseCountries': z
		.object({ name: segment, version: segment, ...report })
		.refine(region),
	'platforms.list': z.object({ ...report }).refine(region),
	'platforms.versions': z.object({ ...report }).refine(region),
	'platforms.countries': z.object({ name: segment, ...report }).refine(region),
	'platforms.browsers': z.object({ name: segment, ...report }).refine(region),
	'platforms.releases': z.object({ name: segment, ...report }).refine(region),
	'platforms.releaseCountries': z
		.object({ name: segment, version: segment, ...report })
		.refine(region),
	'proxies.stats': z.object({ name: segment, ...period }),
	'proxies.topFiles': z.object({ name: segment, ...ranking }),
	'files.lookup': z.object({ hash: z.string().regex(/^[a-fA-F0-9]{64}$/) }),
} as const;
export const JsDelivrEndpointOutputSchemas = {
	'npm.get': metadata,
	'npm.resolve': resolved,
	'npm.files': fileList,
	'npm.entrypoints': entrypoints,
	'npm.stats': packageStats,
	'npm.topVersions': topVersions,
	'npm.versionStats': versionStats,
	'npm.topFiles': topFiles,
	'github.get': metadata,
	'github.resolve': resolved,
	'github.files': fileList,
	'github.stats': packageStats,
	'github.topVersions': topVersions,
	'github.versionStats': versionStats,
	'github.topFiles': topFiles,
	'stats.periods': periods,
	'stats.packages': topPackages,
	'network.overview': network,
	'network.content': content,
	'network.countries': countries,
	'browsers.list': byName,
	'browsers.versions': byVersion,
	'browsers.countries': byCountry,
	'browsers.platforms': byName,
	'browsers.releases': byRelease,
	'browsers.releaseCountries': byCountry,
	'platforms.list': byName,
	'platforms.versions': byVersion,
	'platforms.countries': byCountry,
	'platforms.browsers': byName,
	'platforms.releases': byRelease,
	'platforms.releaseCountries': byCountry,
	'proxies.stats': proxyStats,
	'proxies.topFiles': proxyFiles,
	'files.lookup': z.object({
		type: text,
		name: text,
		version: text,
		file: text,
	}),
} as const satisfies Record<
	keyof typeof JsDelivrEndpointInputSchemas,
	z.ZodType
>;
export type JsDelivrOperation = keyof typeof JsDelivrEndpointInputSchemas;
export type JsDelivrEndpointInputs = {
	[K in JsDelivrOperation]: z.input<(typeof JsDelivrEndpointInputSchemas)[K]>;
};
export type JsDelivrEndpointOutputs = {
	[K in JsDelivrOperation]: z.output<(typeof JsDelivrEndpointOutputSchemas)[K]>;
};
