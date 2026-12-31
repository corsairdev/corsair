import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dictionary } from './index';

/** Each operation of this plugin, and the one in `@corsair-dev/merriamwebsterdict` that replaces it. */
const REPLACEMENTS: Record<string, string> = {
	'words.define': 'words.get',
};

const read = (...path: string[]) =>
	readFileSync(join(__dirname, ...path), 'utf8');

describe('deprecation', () => {
	it('names a replacement for every operation, and the other plugin has it', () => {
		expect(Object.keys(dictionary().endpointMeta ?? {}).sort()).toEqual(
			Object.keys(REPLACEMENTS).sort(),
		);
		const replacement = read('..', 'merriamwebsterdict', 'index.ts');
		for (const operation of Object.values(REPLACEMENTS))
			expect(replacement).toContain(`'${operation}': {`);
	});

	it('keeps the plugin id existing connections use', () => {
		expect(dictionary().id).toBe('dictionary');
	});

	it('marks the package and docs deprecated', () => {
		// JSON.parse gives no type. Only the description is read, and checked below.
		const pkg = JSON.parse(read('package.json')) as { description: string };
		expect(pkg.description).toMatch(
			/^Deprecated: use @corsair-dev\/merriamwebsterdict/,
		);
		const docs = read('plugin-docs.yaml');
		expect(docs).toMatch(/^deprecated: true$/m);
		expect(docs).toMatch(/^replacedBy: merriamwebsterdict$/m);
	});
});
