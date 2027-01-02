import { runInNewContext } from 'node:vm';

// A small stand-in for the project that Framer's server runs programs in. It does
// what Framer did on 2027-01-02 wherever the programs rest on it: ids can be asked
// for once, a wrong value is left out and reported, and a reading program may not
// change anything.

// unknown: attributes of nodes, as in Framer.
type Node = { id: string; type: string; children: Node[] } & Record<
	string,
	unknown
>;
type Field = { id: string; name: string; type: string } & Record<
	string,
	unknown
>;
type Output = Record<string, unknown>;

const FIELD = '$control__';

export class FakeFramer {
	files: Record<string, string> = {};
	plan: 'free' | 'paid' = 'paid';
	published: string[] = [];
	status = 'ready';
	offline = false;
	installed: string[] = [];
	target = 'production';
	members = [{ id: 'user-1', status: 'member', name: 'Ada' }];
	threads = [{ id: 'thread-1', resolved: false, comments: [] }];
	queries: { sql: string; range: { from: Date; to?: Date } }[] = [];
	private last = 0;
	private all = new Map<string, Node>();
	readonly root = this.node('RootNode', { metadata: { title: 'My site' } });
	private asked = new Set<string>();
	private changed = 0;
	private errors: Record<string, string[]> = {};
	private renamed: Record<string, string> = {};
	private reading = false;

	private node(type: string, attributes: object = {}): Node {
		this.last++;
		const made: Node = {
			id: `node-${this.last}`,
			type,
			children: [],
			...attributes,
		};
		this.all.set(made.id, made);
		return made;
	}

	page(path: string, text: string[] = []): Node {
		const page = this.node('WebPageNode', {
			path,
			name: path,
			$breakpoints: [],
		});
		const desktop = this.node('FrameNode', { name: 'Desktop' });
		(page.$breakpoints as object[]).push({ id: desktop.id, name: 'Desktop' });
		page.children.push(desktop);
		for (const words of text) {
			const layer = this.node('RichTextNode', { text: words });
			desktop.children.push(layer);
			// The same layer on a smaller screen repeats the first one.
			desktop.children.push(
				this.node('RichTextNode', { text: words, $originalId: layer.id }),
			);
		}
		this.root.children.push(page);
		return page;
	}

	byPath(path: string): Node | undefined {
		return this.of('WebPageNode').find((page) => page.path === path);
	}

	private of(...types: string[]): Node[] {
		return [...this.all.values()].filter(({ type }) => types.includes(type));
	}

	private under(node: Node): Node[] {
		return node.children.flatMap((child) => [child, ...this.under(child)]);
	}

	private find(target: unknown): Node | undefined {
		const id = typeof target === 'string' ? target : (target as Node).id;
		return this.all.get(id);
	}

	private write(what: string) {
		if (this.reading)
			throw new Error(
				`Cannot call api.${what} in a read-only program because it changes something. Run it with exec instead.`,
			);
		this.changed++;
	}

	private set(node: Node, key: string, value: unknown) {
		const [first, second] = key.split('.') as [string, string?];
		if (second) {
			const group = { ...((node[first] as object) ?? {}) } as Output;
			if (value === null) delete group[second];
			else group[second] = value;
			node[first] = group;
			return;
		}
		if (key.startsWith(FIELD)) {
			const field = this.of('CollectionNode')
				.flatMap(({ variables }) => variables as Field[])
				.find(({ id }) => id === key.slice(FIELD.length));
			if (field?.type === 'richtext') {
				node[key] = [];
				return;
			}
			if (field?.type === 'color' && !String(value).startsWith('#')) {
				const what = `Invalid value \`{ ${key}: "${value}" }\`. Expected a valid color.`;
				(this.errors[what] ??= []).push(node.id);
				return;
			}
		}
		if (key === 'code' && String(value).startsWith('<div')) {
			(this.errors['A <div> is not for the head.'] ??= []).push(node.id);
			return;
		}
		if (value === null) delete node[key];
		else node[key] = value;
	}

	private shown(node: Node | undefined): Node | null {
		return node
			? ({ ...node, $itemCount: node.children.length } as Node)
			: null;
	}

	private tree() {
		const self = this;
		return {
			get root() {
				return self.root;
			},
			get title() {
				return String(self.root.projectTitle ?? 'Test');
			},
			updateTitle: (title: string) => {
				// At once, as in Framer: a program need not wait for it to be refused.
				this.write('tree.updateTitle');
				this.root.projectTitle = title;
				return Promise.resolve();
			},
			get: (target: unknown) => this.shown(this.find(target)),
			getNodesOfTypes: (...types: string[]) =>
				this.of(...types).map((node) => this.shown(node)),
			getDescendantsOfTypes: (target: unknown, ...types: string[]) =>
				this.under(this.find(target)!).filter(({ type }) =>
					types.includes(type),
				),
			getScopeNodeFor: (target: unknown) =>
				this.of('WebPageNode').find((page) =>
					this.under(page).some(({ id }) => id === this.find(target)?.id),
				) ?? null,
			getInnerText: (target: unknown) => String(this.find(target)?.text ?? ''),
			insert: (
				type: string,
				asked: string,
				{ parent, index, ...attributes }: Output,
			) => {
				if (this.asked.has(asked))
					throw new Error('The requested id already exists.');
				this.asked.add(asked);
				if (type === 'RedirectNode' && this.plan === 'free')
					throw new Error(
						`api.tree.insert failed with {"type":"RedirectNode","id":"${asked}"}: Cannot add or change redirects because this project’s plan does not include redirects. Tell the user how to upgrade as the Redirects guidance says, instead of retrying.`,
					);
				this.write('tree.insert');
				const node = this.node(
					type,
					type === 'CollectionNode' ? { variables: [] } : {},
				);
				this.renamed[asked] = node.id;
				for (const [key, value] of Object.entries(attributes))
					this.set(node, key, value);
				if (type === 'WebPageNode') node.$breakpoints = [];
				if (type === 'CollectionItemNode') this.slug(this.find(parent)!, node);
				const [item, field] =
					typeof parent === 'string' && parent.includes('/')
						? parent.split('/')
						: [];
				const into = item
					? (this.all.get(item)![`${FIELD}${field}`] as Node[])
					: ((parent ? this.find(parent) : this.root) ?? this.root).children;
				into.splice(Number(index ?? into.length), 0, node);
				return node;
			},
			patch: (target: unknown, attributes: object) => {
				this.write('tree.patch');
				const node = this.find(target)!;
				for (const [key, value] of Object.entries(attributes))
					this.set(node, key, value);
				return node;
			},
			remove: (target: unknown) => {
				this.write('tree.remove');
				const { id } = this.find(target)!;
				this.all.delete(id);
				for (const node of this.all.values())
					node.children = node.children.filter((child) => child.id !== id);
				this.root.children = this.root.children.filter(
					(child) => child.id !== id,
				);
			},
			var: (target: unknown, definition: Output) => {
				this.write('tree.var');
				const collection = this.find(target)!;
				const field = { ...definition, id: `field-${++this.last}` } as Field;
				(collection.variables as Field[]).push(field);
				return field;
			},
			replaceText: (target: unknown, find: string, replace: string) => {
				this.write('tree.replaceText');
				const node = this.find(target)!;
				node.text = String(node.text).replaceAll(find, replace);
				return true;
			},
			assetReference: async (url: string) => {
				if (url.includes('missing'))
					throw new Error(`could not get asset, response code 404`);
				return `data:framer/asset-reference,${url.split('/').pop()}?originalFilename=a`;
			},
			installComponent: async (id: string) => {
				this.write('tree.installComponent');
				this.installed.push(id);
				return `module:${id}`;
			},
			screenshot: async (target: unknown) =>
				`https://framerusercontent.com/${this.find(target)!.id}.jpg`,
			getActiveBranch: () => ({ id: 'main', title: 'main', joined: true }),
			listBranches: () => [
				{ id: 'main', title: 'main', joined: true },
				{ id: 'b1', title: 'Redesign', baseId: 'main', joined: false },
			],
			createBranch: ({ title }: { title: string }) => {
				if (this.plan === 'free')
					throw new Error(
						'BranchingError: Branching is not included in this project’s plan Updates may have partially applied.',
					);
				return { id: 'b2', title, baseId: 'main', joined: true };
			},
			joinBranch: (id: string) => ({ id }),
			mergeBranch: async () => ({ id: 'main', title: 'main', joined: true }),
			deleteBranch: () => undefined,
			switchBranch: async (id: string) => ({ id }),
			getBranchChanges: async () => ({
				branch: { id: 'b1', title: 'Redesign' },
				lineage: [{ id: 'b1' }, { id: 'main', title: 'main' }],
				changes: [{ type: 'page', name: '/about' }],
			}),
		};
	}

	private slug(collection: Node, item: Node) {
		const field = (collection.variables as Field[]).find(
			({ type }) => type === 'slug',
		);
		if (!field) return;
		const own = item[`${FIELD}${field.id}`];
		const title = item[`${FIELD}${field.associatedStringVariable}`];
		item[`${FIELD}${field.id}`] = String(own ?? title ?? '')
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-');
	}

	private api() {
		const { files } = this;
		return {
			tree: this.tree(),
			files: {
				read: async (path: string) => {
					if (!(path in files)) throw new Error(`Code file not found: ${path}`);
					return { source: files[path] };
				},
				create: async (path: string, content: string) => {
					files[path] = content;
					return { components: [], diagnostics: [] };
				},
				write: async (path: string, content: string) => {
					files[path] = content;
					return { components: [], diagnostics: [] };
				},
				delete: async (path: string) => {
					delete files[path];
				},
				searchFiles: async () => '1:match',
			},
			components: {
				list: async () => ({
					project: {
						code: Object.fromEntries(Object.keys(files).map((p) => [p, []])),
					},
					external: [],
					additional: [{ id: 'code-1', displayName: 'Code Block' }],
				}),
			},
			publishing: {
				status: async (version?: string) =>
					version
						? { id: version, status: 'ready' }
						: {
								status: this.status,
								stagingEnabled: this.target === 'staging',
								target: this.target,
								urls: {},
								errors: [{ title: 'A page has no path' }],
								warnings: [],
								changes: [],
								changesCount: 0,
								versions: [{ id: 'v1', status: 'optimizing' }],
							},
				publish: async () => {
					this.published.push(this.target);
					return {
						target: this.target,
						version: { id: 'v2' },
						versions: [],
						urls: { published: 'https://test.framer.app' },
					};
				},
				deployToProduction: async (id: string) => {
					this.published.push(id);
					return { target: 'production', version: { id }, urls: {} };
				},
				unpublish: async () => ({
					status: 'confirmInFramer',
					url: 'https://framer.com/confirm',
				}),
				getStaging: async () => ({ staging: false, protectedStaging: false }),
				setStaging: async () => {
					throw new Error(
						'Cannot change staging because the site has no custom domain. Ask the user to connect a domain first.',
					);
				},
			},
			analytics: {
				query: async (sql: string, range: { from: Date; to?: Date }) => {
					this.queries.push({ sql, range });
					return [{ visitors: 3 }];
				},
				getFunnelResults: async (id: string) => ({ id, steps: [] }),
				getAbTestResults: async (id: string) => ({ id, variants: [] }),
			},
			comments: {
				list: async () => this.threads,
				resolve: async (id: string) => {
					this.threads = this.threads.filter((thread) => thread.id !== id);
				},
			},
			members: {
				list: async () => this.members,
				add: async ({ email }: { email: string }) => {
					if (email.startsWith('lost')) throw new Error('Something broke.');
					return { email, permissions: [], status: 'invited' };
				},
				update: async () => ({ permissions: [], status: 'updated' }),
				remove: async ({ id }: { id: string }) => ({ id, status: 'removed' }),
			},
			domains: {
				list: async () =>
					this.published.length > 0
						? [
								{
									hostname: 'test.framer.app',
									kind: 'framer',
									status: 'ready',
									// Framer keeps the address of a site that was taken offline.
									version: this.offline ? null : { id: this.published.at(-1) },
								},
							]
						: [],
				getAddOptions: async () => ({ freeDomains: ['framer.website'] }),
				add: async (hostname: string) => ({ hostname, domain: {} }),
				remove: async (hostname: string) => ({ hostname, status: 'removed' }),
			},
			project: {
				get: async () => ({
					url: 'https://framer.com/projects/Test',
					linkAccess: 'anyoneCanView',
					folder: {},
				}),
			},
			getCapabilities: async () => ({ canPublish: true }),
		};
	}

	/** What `exec` and `read_only_exec` answer. */
	async run(program: string, reading: boolean): Promise<{ output: Output }> {
		this.asked.clear();
		this.changed = 0;
		this.errors = {};
		this.renamed = {};
		this.reading = reading;
		const tree = () => ({
			changedNodeCount: this.changed,
			...(Object.keys(this.renamed).length > 0
				? { renamedIds: this.renamed }
				: {}),
			...(Object.keys(this.errors).length > 0 ? { errors: this.errors } : {}),
		});
		try {
			// A context of its own: a program that reached for anything here would fail.
			const result = await runInNewContext(
				`(async () => {${program}\n})()`,
				{ api: this.api() },
				{ contextCodeGeneration: { strings: false, wasm: false } },
			);
			return {
				output: {
					result: JSON.parse(JSON.stringify(result ?? null)),
					tree: tree(),
				},
			};
		} catch (error) {
			return {
				output: {
					error: `Agent script line 1, column 1: AgentScriptApiError: ${(error as Error).message}`,
					errorType: 'script_error',
					tree: tree(),
				},
			};
		}
	}
}
