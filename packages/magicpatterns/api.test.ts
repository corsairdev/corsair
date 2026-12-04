// Live Magic Patterns tests. Excluded from the default run by the test:live
// script's path filter; run them with:
//
//   MAGICPATTERNS_API_KEY=mp_... pnpm test:live
//   MAGICPATTERNS_LIVE_PAID=1 ...   also generates one image (spends credits)
//
// Writes go to a project named "Corsair plugin tests" (made on the first run):
// each run adds a prototype there, works on its files and deletes it again.
// Nothing here sends a prompt to MagicOS, sends feedback, or touches another
// project. Calls go through createCorsair, so the plugin's error handlers and
// core's retries apply as in production.
import { createCorsair } from 'corsair/core';
import type { MagicpatternsTextResult } from './client';
import { magicpatterns } from './index';

const key = process.env.MAGICPATTERNS_API_KEY?.trim() ?? '';
const hasKey = key.length > 0;
if (!hasKey) {
	console.warn(
		'[magicpatterns] live API tests skipped: set MAGICPATTERNS_API_KEY to enable them.',
	);
}
const live = hasKey ? describe : describe.skip;
const paid =
	hasKey && process.env.MAGICPATTERNS_LIVE_PAID === '1' ? it : it.skip;

const TEST_PROJECT = 'Corsair plugin tests';
const conversation = `corsair-live-${Date.now().toString(36)}`;

// `unknown` because the table calls every operation through one signature.
type AnyEndpoint = (input: unknown) => Promise<unknown>;

function bind(apiKey: string) {
	return createCorsair({
		plugins: [magicpatterns({ key: apiKey })],
		// `unknown` is necessary because the bound API tree is indexed by operation names at runtime.
	}).magicpatterns.api as unknown as Record<
		string,
		Record<string, AnyEndpoint>
	>;
}

live('Magic Patterns live API', () => {
	jest.setTimeout(5 * 60_000);
	const api = bind(key);

	// `unknown` is necessary because each operation takes its own input type.
	function call(id: string, input: unknown): Promise<unknown> {
		const [group, action] = id.split('.') as [string, string];
		const endpoint = api[group]?.[action];
		if (!endpoint) throw new Error(`no endpoint ${id}`);
		return endpoint(input);
	}

	async function text(id: string, input: object): Promise<string> {
		const result = (await call(id, {
			conversation,
			...input,
		})) as MagicpatternsTextResult;
		expect(typeof result.text).toBe('string');
		expect(Array.isArray(result.images)).toBe(true);
		return result.text;
	}

	let osId = '';
	let osFile = '';

	it('projects.list finds (or projects.create makes) the test project', async () => {
		const listing = await text('projects.list', {});
		// Lines read `<osId>  <name>  (<access>)`.
		const line = listing
			.split('\n')
			.find((row) => row.includes(`  ${TEST_PROJECT}  `));
		osId = line?.trim().split(/\s+/)[0] ?? '';
		if (!osId) {
			const created = await text('projects.create', { name: TEST_PROJECT });
			osId = created.match(/osId is ([A-Za-z0-9]+)/)?.[1] ?? '';
		}
		expect(osId).toMatch(/^[A-Za-z0-9]{10,}$/);
	});

	it('projects.guide returns the project conventions', async () => {
		expect((await text('projects.guide', { osId })).length).toBeGreaterThan(
			500,
		);
	});

	it('projects.setStatus tells the canvas what is happening', async () => {
		await text('projects.setStatus', {
			osId,
			summary: 'Running the Corsair plugin live test',
			newRequest: true,
		});
	});

	it('osFiles.create adds a prototype', async () => {
		const created = await text('osFiles.create', {
			osId,
			kind: 'prototype',
			name: `Live test ${conversation}`,
		});
		osFile = created.match(/osFile: "([A-Za-z0-9]+)"/)?.[1] ?? '';
		expect(osFile).not.toBe('');
	});

	it('files.list lists the project and the prototype', async () => {
		expect(await text('files.list', { osId })).toContain(osFile);
		expect(await text('files.list', { osId, osFile })).toContain('index.tsx');
	});

	it('files.write, files.read and files.edit change a file', async () => {
		await text('files.write', {
			osId,
			osFile,
			path: 'LiveBadge.tsx',
			content:
				'export function LiveBadge() {\n\treturn <span>Corsair live badge</span>;\n}\n',
		});
		expect(
			await text('files.read', { osId, osFile, path: 'LiveBadge.tsx' }),
		).toContain('Corsair live badge');
		await text('files.edit', {
			osId,
			osFile,
			path: 'LiveBadge.tsx',
			old_string: 'Corsair live badge',
			new_string: 'Corsair edited badge',
		});
		expect(
			await text('files.read', { osId, osFile, path: 'LiveBadge.tsx' }),
		).toContain('Corsair edited badge');
	});

	it('files.grep and files.glob find it', async () => {
		expect(
			await text('files.grep', { osId, osFile, pattern: 'edited badge' }),
		).toContain('LiveBadge.tsx');
		expect(
			await text('files.glob', { osId, osFile, pattern: '*.tsx' }),
		).toContain('LiveBadge.tsx');
	});

	it('files.copy and files.delete copy and remove a file', async () => {
		await text('files.copy', {
			osId,
			osFile,
			files: [{ src: 'LiveBadge.tsx', dest: 'LiveBadgeCopy.tsx' }],
		});
		expect(
			await text('files.glob', { osId, osFile, pattern: '*.tsx' }),
		).toContain('LiveBadgeCopy.tsx');
		await text('files.delete', { osId, osFile, path: 'LiveBadgeCopy.tsx' });
		expect(
			await text('files.glob', { osId, osFile, pattern: '*.tsx' }),
		).not.toContain('LiveBadgeCopy.tsx');
	});

	it('files.runCommand runs a read-only command', async () => {
		expect(
			await text('files.runCommand', {
				osId,
				osFile,
				command: 'ls',
				purpose: 'List the prototype files',
			}),
		).toContain('LiveBadge.tsx');
	});

	it('projects.check type-checks the project', async () => {
		expect((await text('projects.check', { osId })).length).toBeGreaterThan(0);
	});

	it('designs.preview returns a picture URL and the picture size, not its bytes', async () => {
		const result = (await call('designs.preview', {
			osId,
			osFile,
			viewport: 'mobile',
			conversation,
		})) as MagicpatternsTextResult;
		expect(result.text).toContain('https://cdn.magicpatterns.com/');
		expect(result.images[0]?.mimeType).toMatch(/^image\//);
		expect(result.images[0]?.byteLength).toBeGreaterThan(1000);
		expect(JSON.stringify(result).length).toBeLessThan(10_000);
	});

	it('threads.search and magicos.listThreads read project threads', async () => {
		await text('threads.search', { osId });
		await text('magicos.listThreads', { osId });
	});

	paid('images.generate makes one image and returns its URL', async () => {
		expect(
			await text('images.generate', {
				osId,
				images: [
					{
						name: 'Live test swatch',
						prompt: 'A flat teal square on a white background',
						aspectRatio: '1:1',
					},
				],
			}),
		).toContain('https://');
	});

	it('projects.done closes the request', async () => {
		await text('projects.done', { osId });
	});

	it('osFiles.delete removes the prototype again', async () => {
		await text('osFiles.delete', { osId, osFile });
		expect(await text('files.list', { osId })).not.toContain(osFile);
	});

	it('legacy.listDesignSystems and legacy.getDesignSystem return structured data', async () => {
		const { designSystems } = (await call('legacy.listDesignSystems', {})) as {
			designSystems: Array<{ id: string; name: string }>;
		};
		expect(Array.isArray(designSystems)).toBe(true);
		// Every account has Magic Patterns' built-in systems (Base, Shadcn, MUI),
		// but nothing here depends on that: the lookup runs only with an id.
		const first = designSystems[0];
		if (!first) return;
		const system = (await call('legacy.getDesignSystem', {
			designSystemId: first.id,
		})) as { designSystemId?: string; files?: unknown[] };
		expect(system.designSystemId).toBe(first.id);
	});

	it('an unknown project fails with Magic Patterns text', async () => {
		await expect(
			call('files.list', { osId: 'doesnotexist', conversation }),
		).rejects.toThrow('Project not found.');
	});

	it('a bad key fails with an authentication error', async () => {
		const bad = bind('mp_not_a_real_key');
		await expect(bad.projects?.list?.({})).rejects.toThrow(
			'Authentication failed',
		);
	});
});
