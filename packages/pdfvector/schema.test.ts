import { pdfvectorEndpointMeta } from './endpoints/catalog';
import {
	PdfVectorManifestSchema,
	pdfvectorDefinitions,
	pdfvectorManifest,
	pdfvectorOperations,
} from './endpoints/manifest';
import {
	getPdfVectorInputSchema,
	getPdfVectorOutputSchema,
} from './endpoints/openapi-schema';
import { PDFVECTOR_OPERATION_IDS } from './endpoints/operation-types';

const ids = pdfvectorOperations.map((operation) => operation.id);
const OPERATION_COUNT = 19;

describe('pdfvector-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			PdfVectorManifestSchema.safeParse(pdfvectorManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...PDFVECTOR_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			pdfvectorOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in pdfvectorDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(pdfvectorManifest);
		expect([...missing]).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getPdfVectorInputSchema(id);
				getPdfVectorOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of pdfvectorOperations.filter(
			(item) => item.response === 'json',
		)) {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (pdfvectorDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			checked++;
			const parsed = getPdfVectorOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(checked).toBeGreaterThan(0);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('requires destructive approval for paid document processing', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts: string[] = [
			'academic.fetch',
			'academic.findCitations',
			'academic.paperGraph',
			'academic.search',
			'academic.searchGrants',
			'academic.similarPapers',
		];
		const wrong = pdfvectorOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					pdfvectorEndpointMeta[o.id as keyof typeof pdfvectorEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					pdfvectorEndpointMeta[id as keyof typeof pdfvectorEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
