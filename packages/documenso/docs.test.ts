import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// api.mdx, plus the api/<resource>.mdx pages when the reference is split.
function apiDocsPages(): string[] {
	const dir = join(__dirname, '../../docs/plugins/documenso');
	const split = join(dir, 'api');
	return [
		join(dir, 'api.mdx'),
		...(existsSync(split)
			? readdirSync(split)
					.filter((f) => f.endsWith('.mdx'))
					.sort()
					.map((f) => join(split, f))
			: []),
	];
}

// MDX reads a bare `{...}` in prose as a JavaScript expression, so a route like
// GET /document/{documentId} outside a code span breaks the generated page.
function proseOutsideCode(mdx: string): string[] {
	const withoutFences = mdx.replace(/^```[\s\S]*?^```/gm, '');
	return withoutFences.split('\n').map((line) => line.replace(/`[^`]*`/g, ''));
}

describe('generated Documenso API docs', () => {
	it('has no bare braces in prose', () => {
		const offending = apiDocsPages().flatMap((page) =>
			proseOutsideCode(readFileSync(page, 'utf8')).filter((line) =>
				/[{}]/.test(line),
			),
		);
		expect(offending).toEqual([]);
	});
});
