import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { promptlayer } from './index';

const read = (...path: string[]) =>
	readFileSync(join(__dirname, ...path), 'utf8');

/** The migration table in plugin-docs.yaml: [PromptLayer groups, Langfuse groups]. */
const rows = read('plugin-docs.yaml')
	.split('\n')
	.filter((line) => line.startsWith('  | `'))
	.map((line) =>
		line
			.split('|')
			.slice(1, 3)
			.map((cell) => [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1] ?? '')),
	);

describe('deprecation', () => {
	it('names every operation group in the docs table once', () => {
		const groups = new Set(
			Object.keys(promptlayer().endpointMeta ?? {}).map(
				(op) => op.split('.')[0],
			),
		);
		expect(rows.flatMap(([from]) => from).sort()).toEqual([...groups].sort());
	});

	it('names only operation groups Langfuse has', () => {
		const langfuse = read('..', 'langfuse', 'README.md');
		const missing = rows
			.flatMap(([, to]) => to ?? [])
			.filter((group) => !langfuse.includes(`| \`${group}.`));
		expect(missing).toEqual([]);
	});

	it('keeps the plugin id existing connections use', () => {
		expect(promptlayer().id).toBe('promptlayer');
	});

	it('marks the package and docs deprecated', () => {
		const pkg = JSON.parse(read('package.json')) as { description: string };
		expect(pkg.description).toMatch(/^Deprecated: use @corsair-dev\/langfuse/);
		const docs = read('plugin-docs.yaml');
		expect(docs).toMatch(/^deprecated: true$/m);
		expect(docs).toMatch(/^replacedBy: langfuse$/m);
		expect(docs).toMatch(/^shutDownOn: '2026-12-20'$/m);
	});
});
