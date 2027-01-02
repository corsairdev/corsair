import type { RemoteToolCoverage } from '../core/plugins/coverage';

/** What a plugin's README prints of its `remoteTools`. A test holds the two together. */
export function coverageTable({ operations }: RemoteToolCoverage): string {
	const cell = (text: string) => text.replace(/[\\|]/g, '\\$&');
	return [
		'| Operation | Google tool | What differs | What it refuses |',
		'|-----------|-------------|--------------|-----------------|',
		...Object.entries(operations).map(([operation, c]) => {
			const tools = c.tool?.split(', ').map((t) => `\`${t}\``);
			return `| \`${operation}\` | ${tools?.join(', ') ?? '**none**'} | ${cell(c.differs ?? (c.tool ? 'nothing' : ''))} | ${cell(c.refuses ?? '')} |`;
		}),
	].join('\n');
}
