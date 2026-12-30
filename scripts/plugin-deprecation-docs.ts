import { readShutDownOn } from './shut-down-date.mjs';

/**
 * The deprecation warning at the top of a deprecated plugin's overview page,
 * written by scripts/generate-plugin-docs.ts from the plugin's
 * plugin-docs.yaml (`deprecated: true`, `replacedBy: <plugin id>`). There,
 * `shutDownOn: 'YYYY-MM-DD'` says the vendor's service is gone, so the page
 * doesn't promise that connections keep working. The migration table goes in
 * the same file's `overviewNote`, so regenerating the page keeps both
 * (.github/PLUGIN_PR_RULES.md, R10).
 */
export type ReplacementInfo = {
	id: string;
	title: string;
	npmPackageName: string;
};

/** "19 December 2026" for "2026-12-19". */
function longDate(isoDate: string): string {
	return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

/**
 * The fields are `unknown` because they come straight from plugin-docs.yaml: a
 * stricter type would claim a check nobody has made yet. This function and
 * readShutDownOn check them.
 */
export function deprecationWarningMdx(
	docs: { deprecated?: unknown; shutDownOn?: unknown },
	replacement: ReplacementInfo | undefined,
): string {
	const shutDownOn = readShutDownOn(docs);
	if (docs.deprecated !== true) return '';
	const use = replacement
		? ` Use the [${replacement.title} plugin](/plugins/${replacement.id}/overview) (\`${replacement.npmPackageName}\`) instead.`
		: '';
	if (shutDownOn) {
		return `<Warning>\nThis plugin no longer works: the service behind it shut down on ${longDate(shutDownOn)}.${use}\n</Warning>\n`;
	}
	return `<Warning>\nThis plugin is deprecated.${use} This package stays published, and connections made with it keep working.\n</Warning>\n`;
}
