import {
	magicpatternsEndpointMeta,
	magicpatternsEndpointSchemas,
	magicpatternsEndpointsNested,
} from './endpoints/catalog';
import {
	getMagicpatternsInputSchema,
	getMagicpatternsOutputSchema,
	magicpatternsOperationFor,
} from './endpoints/json-schema';
import {
	MagicpatternsManifestSchema,
	magicpatternsManifest,
	magicpatternsOperations,
} from './endpoints/manifest';
import { MAGICPATTERNS_OPERATION_IDS } from './endpoints/operation-types';
import {
	MagicpatternsEndpointInputSchemas,
	MagicpatternsEndpointOutputSchemas,
} from './endpoints/types';
import { MagicpatternsSchema } from './schema';
import { magicpatternsEntities } from './schema/database';

const ids = magicpatternsOperations.map((operation) => operation.id);
describe('Magicpatterns schema', () => {
	it('declares a semver version and no entities', () => {
		expect(MagicpatternsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(MagicpatternsSchema.entities).toBe(magicpatternsEntities);
		expect(MagicpatternsSchema.entities).toEqual({});
	});
});

describe('magicpatterns-manifest.json', () => {
	it('matches the manifest schema', () => {
		const result = MagicpatternsManifestSchema.safeParse(magicpatternsManifest);
		expect(result.error?.issues ?? []).toEqual([]);
	});

	it('has 47 operations with unique ids and MCP tool names', () => {
		expect(ids).toHaveLength(47);
		expect(new Set(ids).size).toBe(ids.length);
		const tools = magicpatternsOperations.map((operation) => operation.tool);
		expect(new Set(tools).size).toBe(tools.length);
		expect([...MAGICPATTERNS_OPERATION_IDS].sort()).toEqual([...ids].sort());
	});

	it('maps operation ids to MCP tool names and back to their manifest entries', () => {
		const toolsByName = new Map(
			magicpatternsOperations.map((operation) => [operation.tool, operation]),
		);
		const examples = [
			['files.list', 'list_files'],
			['projects.list', 'list_os'],
			['projects.importClaudeDesign', 'import-claude-design-from-url'],
			['files.runCommand', 'bash'],
		] as const;
		for (const [id, tool] of examples) {
			const operation = magicpatternsOperationFor(id);
			expect(operation.tool).toBe(tool);
			expect(toolsByName.get(tool)).toBe(operation);
		}
		expect(() => magicpatternsOperationFor('files.nope')).toThrow(
			'Magic Patterns operation is unavailable',
		);
	});

	it('drops JSON Schema keywords the plugin does not use', () => {
		const json = JSON.stringify(magicpatternsManifest);
		expect(json).not.toContain('"$schema":');
		expect(json).not.toContain('"default":');
		// The pattern keyword is a string. files.grep and files.glob have an input property named pattern.
		expect(json).not.toContain('"pattern":"');
		expect(json).not.toContain('9007199254740991');
	});

	it('uses one output schema for all text results', () => {
		const list = magicpatternsOperationFor('projects.list');
		expect(list.result).toBe('text');
		const textOperations = magicpatternsOperations.filter(
			(operation) => operation.result === 'text',
		);
		expect(textOperations).toHaveLength(27);
		for (const operation of textOperations) {
			expect(operation.output).toEqual(list.output);
		}
		expect(magicpatternsOperationFor('legacy.getDesignStatus').result).toBe(
			'structured',
		);
		expect(magicpatternsOperationFor('legacy.listDesignSystems').result).toBe(
			'structured',
		);
	});
});

describe('Magicpatterns endpoint registry', () => {
	const registered = Object.entries(magicpatternsEndpointsNested)
		.flatMap(([group, actions]) =>
			Object.keys(actions).map((action) => `${group}.${action}`),
		)
		.sort();

	it('registers every manifest operation with schemas and meta', () => {
		expect(registered).toEqual([...ids].sort());
		expect(Object.keys(magicpatternsEndpointSchemas).sort()).toEqual(
			registered,
		);
		expect(Object.keys(magicpatternsEndpointMeta).sort()).toEqual(registered);
	});

	it('gives every operation a description', () => {
		for (const meta of Object.values(magicpatternsEndpointMeta)) {
			expect(meta.description.length).toBeGreaterThan(10);
		}
	});

	it('marks 24 operations as reads', () => {
		expect(
			Object.values(magicpatternsEndpointMeta).filter(
				(meta) => meta.riskLevel === 'read',
			),
		).toHaveLength(24);
		for (const id of [
			'projects.list',
			'files.read',
			'designs.preview',
			'legacy.getDesignStatus',
		] as const) {
			expect(magicpatternsEndpointMeta[id].riskLevel).toBe('read');
		}
	});

	it('marks 13 operations as writes', () => {
		expect(
			Object.values(magicpatternsEndpointMeta).filter(
				(meta) => meta.riskLevel === 'write',
			),
		).toHaveLength(13);
		for (const id of [
			'projects.create',
			'projects.setStatus',
			'projects.importClaudeDesign',
			'files.write',
			'legacy.publishArtifact',
		] as const) {
			expect(magicpatternsEndpointMeta[id].riskLevel).toBe('write');
		}
	});

	it('classifies feedback, paid generation, shell commands, deletes and design-system publishing as destructive', () => {
		const destructive = Object.entries(magicpatternsEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === 'destructive')
			.map(([id]) => id)
			.sort();
		expect(destructive).toEqual([
			'feedback.send',
			'files.delete',
			'files.runCommand',
			'images.generate',
			'legacy.createDesign',
			'legacy.createSlideDeck',
			'legacy.publishDesignSystem',
			'legacy.sendPrompt',
			'magicos.ask',
			'osFiles.delete',
		]);
	});

	it('marks only deletes, shell commands and design-system publishing as irreversible', () => {
		const irreversible = Object.entries(magicpatternsEndpointMeta)
			.filter(
				([, meta]) => 'irreversible' in meta && meta.irreversible === true,
			)
			.map(([id]) => id)
			.sort();
		expect(irreversible).toEqual([
			'files.delete',
			'files.runCommand',
			'legacy.publishDesignSystem',
			'osFiles.delete',
		]);
	});

	it('exposes the same cached schema objects through lazy getters', () => {
		const id = 'designs.preview';
		const entry = magicpatternsEndpointSchemas[id];
		for (const key of ['input', 'output']) {
			expect(Object.getOwnPropertyDescriptor(entry, key)?.get).toEqual(
				expect.any(Function),
			);
		}
		expect(entry.input).toBe(getMagicpatternsInputSchema(id));
		expect(entry.output).toBe(getMagicpatternsOutputSchema(id));
		expect(MagicpatternsEndpointInputSchemas[id]).toBe(entry.input);
		expect(MagicpatternsEndpointOutputSchemas[id]).toBe(entry.output);
		expect(Object.keys(MagicpatternsEndpointOutputSchemas).sort()).toEqual(
			[...ids].sort(),
		);
	});

	it('builds an input and output schema for every operation', () => {
		for (const id of ids) {
			expect(typeof getMagicpatternsInputSchema(id).safeParse).toBe('function');
			expect(typeof getMagicpatternsOutputSchema(id).safeParse).toBe(
				'function',
			);
		}
	});
});

describe('request schemas', () => {
	const osId = 'project-123';
	const previewArgs = { osId, osFile: 'checkout.frame' };

	it('requires a project id when reading a file', () => {
		const read = getMagicpatternsInputSchema('files.read');
		expect(read.safeParse({ path: 'package.json' }).success).toBe(false);
		expect(read.safeParse({ osId }).success).toBe(true);
	});

	it('requires both a project id and a summary to set status', () => {
		const setStatus = getMagicpatternsInputSchema('projects.setStatus');
		const summary = 'Updating checkout';
		expect(setStatus.safeParse({ osId, summary }).success).toBe(true);
		expect(setStatus.safeParse({ osId }).success).toBe(false);
		expect(setStatus.safeParse({ summary }).success).toBe(false);
	});

	it('requires both feedback fields and rejects extras on the closed schema', () => {
		const send = getMagicpatternsInputSchema('feedback.send');
		const feedback = 'The preview worked.';
		const args = { feedback, from: 'agent' };
		expect(send.safeParse(args).success).toBe(true);
		expect(send.safeParse({ feedback }).success).toBe(false);
		expect(send.safeParse({ from: 'agent' }).success).toBe(false);
		expect(send.safeParse({ ...args, from: 'guest' }).success).toBe(false);
		expect(send.safeParse({ ...args, extra: true }).success).toBe(false);
	});

	it('keeps viewport and density enums closed', () => {
		const preview = getMagicpatternsInputSchema('designs.preview');
		for (const viewport of ['desktop', 'tablet', 'mobile']) {
			for (const density of [1, 2]) {
				expect(
					preview.safeParse({ ...previewArgs, viewport, density }).success,
				).toBe(true);
			}
		}
		expect(
			preview.safeParse({ ...previewArgs, viewport: 'watch' }).success,
		).toBe(false);
		for (const density of [3, 1.5, '2']) {
			expect(preview.safeParse({ ...previewArgs, density }).success).toBe(
				false,
			);
		}
	});

	it('validates nested preview element and interaction fields', () => {
		const preview = getMagicpatternsInputSchema('designs.preview');
		const element = { path: 'index.tsx', line: 12, mode: 'highlight' };
		const interact = { action: 'hover', selector: 'button' };
		expect(
			preview.safeParse({ ...previewArgs, element, interact }).success,
		).toBe(true);
		expect(
			preview.safeParse({ ...previewArgs, element: { ...element, line: 12.5 } })
				.success,
		).toBe(false);
		expect(
			preview.safeParse({
				...previewArgs,
				interact: { ...interact, action: 'drag' },
			}).success,
		).toBe(false);
	});

	it('accepts at most six preview steps and requires each step to have an action', () => {
		const preview = getMagicpatternsInputSchema('designs.preview');
		const step = { action: 'wait', ms: 150 };
		const steps = Array.from({ length: 6 }, () => step);
		const args = { ...previewArgs, record: { durationMs: 2000 } };
		expect(preview.safeParse({ ...args, steps }).success).toBe(true);
		expect(
			preview.safeParse({ ...args, steps: [...steps, step] }).success,
		).toBe(false);
		expect(preview.safeParse({ ...args, steps: [{ ms: 150 }] }).success).toBe(
			false,
		);
	});

	it('limits the thread list to an integer from 1 through 20', () => {
		const list = getMagicpatternsInputSchema('magicos.listThreads');
		for (const limit of [1, 20]) {
			expect(list.safeParse({ osId, limit }).success).toBe(true);
		}
		for (const limit of [0, 21, 2.5]) {
			expect(list.safeParse({ osId, limit }).success).toBe(false);
		}
	});
});

describe('response schemas', () => {
	it('accepts missing and nullable fields in a structured design status', () => {
		const status = getMagicpatternsOutputSchema('legacy.getDesignStatus');
		expect(status.parse({})).toEqual({});
		const result = {
			isGenerating: true,
			activeArtifactId: null,
			availableFiles: ['App.tsx'],
		};
		expect(status.parse(result)).toEqual(result);
		expect(status.parse({ activeArtifactId: 'artifact-123' })).toEqual({
			activeArtifactId: 'artifact-123',
		});
		expect(
			status.safeParse({ isGenerating: null, availableFiles: null }).success,
		).toBe(true);
	});

	it('still checks the declared types in a structured design status', () => {
		const status = getMagicpatternsOutputSchema('legacy.getDesignStatus');
		for (const result of [
			{ isGenerating: 'yes' },
			{ activeArtifactId: 123 },
			{ availableFiles: [42] },
			null,
		]) {
			expect(status.safeParse(result).success).toBe(false);
		}
	});

	it('preserves extra fields on the structured design systems object and its rows', () => {
		const list = getMagicpatternsOutputSchema('legacy.listDesignSystems');
		const result = {
			designSystems: [{ id: 'ds-123', name: null, tags: ['internal'] }],
			nextCursor: 'page-2',
		};
		expect(list.parse(result)).toEqual(result);
		expect(
			list.safeParse({ designSystems: [{ isActive: 'yes' }] }).success,
		).toBe(false);
	});

	it('accepts new string values for a structured response enum', () => {
		const inspiration = getMagicpatternsOutputSchema(
			'legacy.getInspirationDocument',
		);
		expect(inspiration.parse({ status: 'ready' })).toEqual({ status: 'ready' });
		expect(inspiration.parse({ status: 'queued' })).toEqual({
			status: 'queued',
		});
		expect(inspiration.safeParse({ status: 3 }).success).toBe(false);
	});

	it('parses text results and checks their image metadata types', () => {
		const list = getMagicpatternsOutputSchema('projects.list');
		const result = { text: 'No projects found.', images: [] };
		expect(list.parse(result)).toEqual(result);
		expect(list.safeParse({ ...result, text: 123 }).success).toBe(false);

		const preview = getMagicpatternsOutputSchema('designs.preview');
		const image = { mimeType: 'image/png', byteLength: 1024 };
		expect(preview.parse({ text: 'Preview ready.', images: [image] })).toEqual({
			text: 'Preview ready.',
			images: [image],
		});
		expect(
			preview.safeParse({ images: [{ ...image, byteLength: 1.5 }] }).success,
		).toBe(false);
	});
});
