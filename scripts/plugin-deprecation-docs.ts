/**
 * The deprecation warning at the top of a deprecated plugin's overview page,
 * written by scripts/generate-plugin-docs.ts from the plugin's
 * plugin-docs.yaml (`deprecated: true`, `replacedBy: <plugin id>`). The
 * migration table goes in the same file's `overviewNote`, so regenerating the
 * page keeps both (.github/PLUGIN_PR_RULES.md, R10).
 */
export type ReplacementInfo = {
	id: string;
	title: string;
	npmPackageName: string;
};

export function deprecationWarningMdx(
	docs: { deprecated?: unknown },
	replacement: ReplacementInfo | undefined,
): string {
	if (docs.deprecated !== true) return '';
	const use = replacement
		? ` Use the [${replacement.title} plugin](/plugins/${replacement.id}/overview) (\`${replacement.npmPackageName}\`) instead.`
		: '';
	return `<Warning>\nThis plugin is deprecated.${use} This package stays published, and connections made with it keep working.\n</Warning>\n`;
}
