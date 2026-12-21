/**
 * The deprecation warning at the top of a deprecated plugin's overview page,
 * written by scripts/generate-plugin-docs.ts from the plugin's
 * plugin-docs.yaml (`deprecated: true`, `replacedBy: <plugin id>`). The
 * `shutDownOn: 'YYYY-MM-DD'` says the vendor's service is gone, so the page
 * doesn't promise that connections keep working. The
 * migration table goes in the same file's `overviewNote`, so regenerating the
 * page keeps both (.github/PLUGIN_PR_RULES.md, R10).
 */
export type ReplacementInfo = {
	id: string;
	title: string;
	npmPackageName: string;
};

/** "19 December 2026" for `shutDownOn: '2026-12-19'`; undefined when it is not a date. */
export function shutDownDate(value: unknown): string | undefined {
	if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
		return undefined;
	}
	const date = new Date(`${value}T00:00:00Z`);
	if (Number.isNaN(date.getTime())) return undefined;
	if (date.toISOString().slice(0, 10) !== value) return undefined;
	return date.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

export function deprecationWarningMdx(
	docs: { deprecated?: unknown; shutDownOn?: unknown },
	replacement: ReplacementInfo | undefined,
): string {
	if (docs.deprecated !== true) return '';
	const use = replacement
		? ` Use the [${replacement.title} plugin](/plugins/${replacement.id}/overview) (\`${replacement.npmPackageName}\`) instead.`
		: '';
	const shutDown = shutDownDate(docs.shutDownOn);
	if (shutDown) {
		return `<Warning>\nThis plugin no longer works: the service behind it shut down on ${shutDown}.${use}\n</Warning>\n`;
	}
	return `<Warning>\nThis plugin is deprecated.${use} This package stays published, and connections made with it keep working.\n</Warning>\n`;
}
