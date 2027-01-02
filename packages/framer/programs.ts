// The programs that run inside a Framer project. Framer's server takes JavaScript
// as text, so each one is a function that is sent as its own source: it may use
// its parameters and nothing else of this file.

import type { Block, Span } from './markdown';

// unknown: attributes of Framer's nodes, which the programs check where they matter.
export type FramerNode = {
	id: string;
	type: string;
	name?: string | null;
	path?: string;
	draft?: boolean;
	variables?: Field[];
	metadata?: Record<string, unknown>;
	children?: FramerNode[];
	$breakpoints?: { id: string; name: string }[];
	$itemCount?: number;
	$originalId?: string;
	[key: string]: unknown;
};
export type Field = {
	id: string;
	type: string;
	name: string;
	cases?: { id: string; name: string }[];
	collection?: string;
	associatedStringVariable?: string | null;
	required?: boolean;
	itemVariables?: Field[];
	allowedFileTypes?: { id: string; extension: string }[];
	[key: string]: unknown;
};
type Target = FramerNode | string;
type BranchInfo = {
	id: string;
	title: string;
	baseId?: string;
	joined: boolean;
	lastEditedAt?: string;
};
type Range = { from: Date; to?: Date };

/** The part of Framer's own API that the programs use. */
export type Framer = {
	tree: {
		readonly root: FramerNode;
		readonly title: string;
		updateTitle(title: string): Promise<void>;
		get(target: Target): FramerNode | null;
		getNodesOfTypes(...types: string[]): FramerNode[];
		getDescendantsOfTypes(target: Target, ...types: string[]): FramerNode[];
		getScopeNodeFor(target: Target): FramerNode | null;
		getInnerText(target: Target): string;
		insert(type: string, id: string, attributes: object): FramerNode;
		patch(target: Target, attributes: object): FramerNode;
		remove(target: Target): void;
		var(parent: Target, definition: object): Field;
		replaceText(target: Target, find: string, replace: string): boolean;
		assetReference(url: string): Promise<string>;
		installComponent(id: string): Promise<string>;
		screenshot(target: Target, options?: object): Promise<string>;
		getActiveBranch(): BranchInfo;
		listBranches(): readonly BranchInfo[];
		createBranch(options: object): BranchInfo;
		joinBranch(id: string): BranchInfo;
		mergeBranch(id: string): Promise<BranchInfo>;
		deleteBranch(id: string): void;
		switchBranch(id: string): Promise<BranchInfo>;
		getBranchChanges(id?: string): Promise<{
			branch: BranchInfo;
			lineage: readonly BranchInfo[];
			changes: readonly object[];
		}>;
	};
	files: {
		read(path: string): Promise<{ source: string }>;
		create(path: string, content: string): Promise<CodeResult>;
		write(path: string, content: string): Promise<CodeResult>;
		delete(path: string): Promise<void>;
		searchFiles(input: object): Promise<string>;
	};
	components: {
		list(): Promise<{
			project: {
				code: Record<
					string,
					{ id: string; displayName: string; type: string }[]
				>;
			};
			external: { id: string; displayName: string }[];
			additional: { id: string; displayName: string }[];
		}>;
	};
	publishing: {
		status(): Promise<PublishStatus>;
		status(version: string): Promise<object>;
		publish(): Promise<object>;
		deployToProduction(version: string): Promise<object>;
		unpublish(): Promise<object>;
		getStaging(): Promise<object>;
		setStaging(settings: object): Promise<object>;
	};
	analytics: {
		query(sql: string, range: Range): Promise<Record<string, unknown>[]>;
		getFunnelResults(id: string, range: Range): Promise<object>;
		getAbTestResults(id: string): Promise<object>;
	};
	comments: {
		list(options: object): Promise<{ id: string }[]>;
		resolve(id: string): Promise<void>;
	};
	members: {
		list(): Promise<{ id: string }[]>;
		add(input: object): Promise<object>;
		update(input: object): Promise<object>;
		remove(input: object): Promise<object>;
	};
	domains: {
		/** `version` is null for a domain that shows nothing. */
		list(): Promise<{ hostname: string; version?: object | null }[]>;
		getAddOptions(): Promise<{ freeDomains: string[] }>;
		add(hostname: string): Promise<object>;
		remove(hostname: string): Promise<object>;
	};
	project: {
		get(): Promise<{ url: string; linkAccess: string; folder: object }>;
	};
	getCapabilities(): Promise<object>;
};
type CodeResult = {
	components: readonly { id: string; displayName: string; type: string }[];
	diagnostics: readonly string[];
};
type PublishStatus = {
	status: string;
	message?: string;
	target: string;
	stagingEnabled: boolean;
	errors: readonly { title: string }[];
	versions?: readonly { id: string; status: string }[];
	[key: string]: unknown;
};

export type NewField = {
	name: string;
	type: string;
	required?: boolean;
	options?: string[];
	collection?: string;
	extensions?: string[];
};

// ── Shared by the programs, and sent along with them ────────────────────────

const shared = {
	branch: (
		branches: readonly BranchInfo[],
		wanted: string,
		refuse: (status: number, message: string) => never,
	) =>
		branches.find(({ id }) => id === wanted) ??
		branches.find(
			({ title }) => title.trim().toLowerCase() === wanted.trim().toLowerCase(),
		) ??
		refuse(
			404,
			`There is no branch "${wanted}". There is: ${branches.map(({ title }) => title).join(', ')}.`,
		),
	/** Ends the program before it changed anything. */
	refuse: (status: number, message: string): never => {
		throw Object.assign(new Error(message), { refused: { status, message } });
	},
	same: (a: unknown, b: unknown) =>
		String(a ?? '')
			.trim()
			.toLowerCase() ===
		String(b ?? '')
			.trim()
			.toLowerCase(),
	page: (node: FramerNode) => {
		const { title, description, noIndex, socialImage } = node.metadata ?? {};
		const collection = /:([\w-]{6,})(?:\/|$)/.exec(node.path ?? '')?.[1];
		return {
			id: node.id,
			name: node.name ?? null,
			path: node.path ?? null,
			draft: node.draft === true,
			title: title ?? null,
			description: description ?? null,
			noIndex: noIndex === true,
			...(socialImage ? { socialImage } : {}),
			...(collection ? { collectionId: collection } : {}),
			breakpoints: (node.$breakpoints ?? []).map(({ id, name }) => ({
				id,
				name,
			})),
		};
	},
	field: (field: Field) => ({
		id: field.id,
		name: field.name,
		type: field.type,
		...(field.required ? { required: true } : {}),
		...(field.cases ? { options: field.cases.map(({ name }) => name) } : {}),
		...(field.collection ? { collectionId: field.collection } : {}),
		...(field.allowedFileTypes
			? { extensions: field.allowedFileTypes.map((type) => type.extension) }
			: {}),
		...(field.itemVariables
			? {
					itemFields: field.itemVariables.map(({ id, name, type }) => ({
						id,
						name,
						type,
					})),
				}
			: {}),
	}),
};
type Shared = typeof shared;

type Ids = { last: number };

/** An item, ready to be written: nothing about it can be refused any more. */
type Values = {
	attributes: Record<string, unknown>;
	texts: { key: string; blocks: Block[] }[];
};

/**
 * What the CMS programs share. Each function gets the others through `cms`, and a
 * function inside another has no name: some build tools wrap named ones in a helper
 * of their own, which Framer doesn't have.
 */
type Cms = {
	collection(framer: Framer, shared: Shared, wanted: string): FramerNode;
	fieldsOf(collection: FramerNode): Field[];
	item(collection: FramerNode, item: FramerNode, only?: string[]): object;
	/** An item by its id, and by its slug when no item has that id. */
	find(
		shared: Shared,
		collection: FramerNode | undefined,
		wanted: unknown,
	): FramerNode | undefined;
	file(
		tree: Framer['tree'],
		shared: Shared,
		name: string,
		url: unknown,
	): Promise<string>;
	image(
		tree: Framer['tree'],
		shared: Shared,
		cms: Cms,
		name: string,
		value: unknown,
	): Promise<unknown>;
	reference(
		tree: Framer['tree'],
		shared: Shared,
		cms: Cms,
		field: Field,
		value: unknown,
	): string;
	hasCode(cms: Cms, blocks: Block[]): boolean;
	loadImages(
		tree: Framer['tree'],
		shared: Shared,
		cms: Cms,
		blocks: Block[],
	): Promise<void>;
	/** Everything about the values is checked here, before the first item is written. */
	values(
		framer: Framer,
		shared: Shared,
		cms: Cms,
		collection: FramerNode,
		wanted: Record<string, unknown>,
		/** The same text values, read as Markdown, for the fields that hold formatted text. */
		markdown: Record<string, Block[]>,
	): Promise<Values>;
	/**
	 * The component that Framer shows code in. A project has to have it first, so it
	 * is installed when all items are checked and one of them has code.
	 */
	codeBlock(
		framer: Framer,
		cms: Cms,
		ready: Values[],
	): Promise<string | undefined>;
	/** New fields as Framer defines them. `gallery` is a list of images. */
	definitions(
		shared: Shared,
		collectionId: (wanted: string) => string,
		fields: NewField[],
	): object[];
	/** Framer wants a working id for everything new, each of them once in a program. */
	add(
		tree: Framer['tree'],
		ids: Ids,
		type: string,
		attributes: object,
	): FramerNode;
	line(
		tree: Framer['tree'],
		ids: Ids,
		cms: Cms,
		parent: Target,
		tag: string,
		spans: Span[],
	): void;
	/** Writes blocks into an empty formatted text field, or into a block that holds others. */
	put(
		tree: Framer['tree'],
		ids: Ids,
		cms: Cms,
		parent: Target,
		blocks: Block[],
		codeBlock?: string,
	): void;
};

const cms: Cms = {
	collection: ({ tree }: Framer, { refuse, same }: Shared, wanted: string) => {
		const all = tree.getNodesOfTypes('CollectionNode');
		const byId = all.find(({ id }) => id === wanted);
		if (byId) return byId;
		const named = all.filter(({ name }) => same(name, wanted));
		if (named.length === 1) return named[0]!;
		return refuse(
			named.length > 1 ? 409 : 404,
			named.length > 1
				? `There are ${named.length} collections named "${wanted}". Use the id of one: ${named.map(({ id }) => id).join(', ')}.`
				: `There is no collection "${wanted}". There is: ${all.map(({ name }) => name).join(', ') || 'none yet'}.`,
		);
	},
	fieldsOf: (collection: FramerNode) =>
		(collection.variables ?? []).filter(({ type }) => type !== 'divider'),
	item: (collection: FramerNode, item: FramerNode, only?: string[]) => {
		const fields: Record<string, { type: string; value: unknown }> = {};
		const leftOut: string[] = [];
		let slug: unknown = null;
		for (const field of collection.variables ?? []) {
			if (field.type === 'divider') continue;
			const value = item[`$control__${field.id}`];
			if (field.type === 'slug') {
				slug = value ?? null;
				continue;
			}
			const asked = only?.some(
				(name) =>
					name === field.id ||
					name.trim().toLowerCase() === field.name.trim().toLowerCase(),
			);
			if (only ? !asked : field.type === 'richtext') {
				if (!only) leftOut.push(field.name);
				continue;
			}
			fields[field.name] = {
				type: field.type,
				value:
					field.type === 'enum'
						? (field.cases?.find(({ id }) => id === value)?.name ?? null)
						: (value ?? null),
			};
		}
		return {
			id: item.id,
			slug,
			draft: item.draft === true,
			fields,
			...(leftOut.length > 0 ? { leftOut } : {}),
		};
	},
	find: ({ same }, collection, wanted) => {
		const items = collection?.children ?? [];
		const slug = collection?.variables?.find(({ type }) => type === 'slug');
		return (
			items.find(({ id }) => id === wanted) ??
			(slug && items.find((item) => same(item[`$control__${slug.id}`], wanted)))
		);
	},
	file: async (tree, { refuse }, name, url) => {
		try {
			return await tree.assetReference(String(url));
		} catch (error) {
			const code = /response code (\d+)/.exec(String((error as Error).message));
			return refuse(
				400,
				`Framer could not load the file for "${name}"${code ? ` (${code[1]})` : ''}. Its address has to be one that everyone can open.`,
			);
		}
	},
	image: async (tree, shared, { file }, name, value) => {
		if (typeof value === 'string') return file(tree, shared, name, value);
		const { url, alt } = (value ?? {}) as { url?: unknown; alt?: unknown };
		if (
			(url === undefined && alt === undefined) ||
			(url !== undefined && typeof url !== 'string')
		)
			return shared.refuse(
				400,
				`"${name}" takes the address of a picture, or its url and alt.`,
			);
		return {
			...(url ? { src: await file(tree, shared, name, url) } : {}),
			...(alt === undefined ? {} : { alt: String(alt) }),
		};
	},
	reference: (tree, shared, { find }, field, value) => {
		const target = tree.get(String(field.collection));
		const found = find(shared, target ?? undefined, value);
		return (
			found?.id ??
			shared.refuse(
				404,
				`"${field.name}" points to an item of ${target?.name ?? 'another collection'}, and there is none with the id or slug "${String(value)}".`,
			)
		);
	},
	hasCode: (cms, blocks) =>
		blocks.some(
			(block) =>
				block.kind === 'code' ||
				(block.kind === 'list' &&
					block.items.some((item) => cms.hasCode(cms, item))) ||
				(block.kind === 'quote' && cms.hasCode(cms, block.blocks)),
		),
	loadImages: async (tree, shared, cms, blocks) => {
		for (const block of blocks) {
			if (block.kind === 'image')
				block.src = await cms.file(
					tree,
					shared,
					'an image in the text',
					block.src,
				);
			if (block.kind === 'list')
				for (const item of block.items)
					await cms.loadImages(tree, shared, cms, item);
			if (block.kind === 'quote')
				await cms.loadImages(tree, shared, cms, block.blocks);
		}
	},
	values: async (framer, shared, cms, collection, wanted, markdown) => {
		const { tree } = framer;
		const { refuse, same } = shared;
		const attributes: Record<string, unknown> = {};
		const texts: { key: string; blocks: Block[] }[] = [];
		const fields = cms.fieldsOf(collection);
		for (const [name, value] of Object.entries(wanted)) {
			const field =
				fields.find(({ id }) => id === name) ??
				fields.find((candidate) => candidate.name === name) ??
				fields.find((candidate) => same(candidate.name, name)) ??
				refuse(
					400,
					`${collection.name} has no field "${name}". It has: ${fields.map((known) => known.name).join(', ')}.`,
				);
			const key = `$control__${field.id}`;
			const isText = typeof value === 'string';
			const list = Array.isArray(value) ? (value as unknown[]) : undefined;
			// What the field takes, when this value is something else.
			let takes: string | undefined;
			if (value === null) {
				if (field.type === 'richtext') texts.push({ key, blocks: [] });
				else attributes[key] = null;
				continue;
			}
			switch (field.type) {
				case 'richtext':
					if (isText) texts.push({ key, blocks: markdown[name] ?? [] });
					else takes = 'text, in Markdown';
					break;
				case 'number':
					if (typeof value === 'number') attributes[key] = value;
					else takes = 'a number';
					break;
				case 'boolean':
					if (typeof value === 'boolean') attributes[key] = value;
					else takes = 'true or false';
					break;
				case 'date': {
					const date = new Date(isText ? value : Number.NaN);
					// JavaScript reads February 30 as March 2.
					const [, year, month, day] =
						/^(\d{4})-(\d\d)-(\d\d)(?:T|$)/.exec(String(value)) ?? [];
					const onThatDay = new Date(
						Date.UTC(Number(year), Number(month) - 1, Number(day)),
					).getUTCDate();
					if (Number.isNaN(date.getTime()) || onThatDay !== Number(day))
						takes = 'a date such as 2027-01-31 or 2027-01-31T09:00:00Z';
					else attributes[key] = date.toISOString();
					break;
				}
				case 'enum': {
					const options = field.cases ?? [];
					const option = options.find(
						(known) => known.id === value || same(known.name, value),
					);
					if (option) attributes[key] = option.id;
					else
						takes = `one of: ${options.map((known) => known.name).join(', ')}`;
					break;
				}
				case 'image':
					attributes[key] = await cms.image(
						tree,
						shared,
						cms,
						field.name,
						value,
					);
					break;
				case 'file':
					if (isText)
						attributes[key] = await cms.file(tree, shared, field.name, value);
					else takes = 'the address of a file';
					break;
				case 'collectionreference':
					attributes[key] = cms.reference(tree, shared, cms, field, value);
					break;
				case 'multicollectionreference':
					if (list)
						attributes[key] = list.map((entry) =>
							cms.reference(tree, shared, cms, field, entry),
						);
					else takes = 'a list of ids or slugs';
					break;
				case 'array': {
					const inner = field.itemVariables ?? [];
					const gallery = inner.length === 1 && inner[0]!.type === 'image';
					if (!list) takes = 'a list';
					else
						attributes[key] = gallery
							? await Promise.all(
									list.map((entry) =>
										cms.image(tree, shared, cms, field.name, entry),
									),
								)
							: list;
					break;
				}
				default:
					if (isText) attributes[key] = value;
					else takes = 'text';
			}
			if (takes) refuse(400, `"${field.name}" takes ${takes}.`);
		}
		for (const { blocks } of texts)
			await cms.loadImages(tree, shared, cms, blocks);
		return { attributes, texts };
	},
	codeBlock: async ({ components, tree }, cms, ready) => {
		if (
			!ready.some(({ texts }) =>
				texts.some(({ blocks }) => cms.hasCode(cms, blocks)),
			)
		)
			return undefined;
		const { external, additional } = await components.list();
		const [installed, offered] = [external, additional].map((list) =>
			list.find(({ displayName }) => displayName === 'Code Block'),
		);
		return (
			installed?.id ?? (offered && (await tree.installComponent(offered.id)))
		);
	},
	definitions: (
		{ refuse, same }: Shared,
		collectionId: (wanted: string) => string,
		fields: NewField[],
	) => {
		const twice = fields.find(
			({ name }, index) =>
				fields.findIndex((other) => same(other.name, name)) !== index,
		);
		if (twice)
			return refuse(
				400,
				`There are two fields named "${twice.name}" in this call. Nothing was changed.`,
			);
		return fields.map(
			({ name, type, required, options, collection: to, extensions }) => {
				const definition: Record<string, unknown> = {
					name,
					...(required ? { required } : {}),
				};
				switch (type) {
					case 'gallery':
						return {
							...definition,
							type: 'array',
							itemVariables: [{ id: 'image', name: 'Image', type: 'image' }],
							initialValue: [],
						};
					case 'enum':
						if (!options?.length)
							return refuse(400, `"${name}" needs its options.`);
						return {
							...definition,
							type,
							cases: options.map((option, index) => ({
								id: `option-${index}`,
								name: option,
							})),
							initialValue: 'option-0',
						};
					case 'collectionreference':
					case 'multicollectionreference':
						if (!to)
							return refuse(
								400,
								`"${name}" needs the collection it points to.`,
							);
						return { ...definition, type, collection: collectionId(to) };
					case 'file':
						if (!extensions?.length)
							return refuse(
								400,
								`"${name}" needs the file extensions it takes, such as pdf.`,
							);
						return {
							...definition,
							type,
							allowedFileTypes: extensions.map((extension) => ({
								id: extension,
								extension,
							})),
						};
					case 'number':
						return { ...definition, type, initialValue: 0 };
					case 'boolean':
						return { ...definition, type, initialValue: false };
					case 'color':
						return { ...definition, type, initialValue: '#000000' };
					case 'string':
						return { ...definition, type, initialValue: '' };
					default:
						return { ...definition, type };
				}
			},
		);
	},
	add: (tree, ids, type, attributes) =>
		tree.insert(type, `corsair-${++ids.last}`, attributes),
	line: (tree, ids, cms, parent, tag, spans) => {
		const block = cms.add(tree, ids, 'TextBlock', { parent, tag });
		for (const span of spans) {
			if ('lineBreak' in span) {
				cms.add(tree, ids, 'TextLineBreak', { parent: block });
				continue;
			}
			const { href, ...run } = span;
			cms.add(tree, ids, 'TextRun', {
				parent: block,
				...run,
				...(href ? { link: { href } } : {}),
			});
		}
	},
	put: (tree, ids, cms, parent, blocks, codeBlock) => {
		for (const block of blocks)
			switch (block.kind) {
				case 'text':
					cms.line(tree, ids, cms, parent, block.tag, block.spans);
					break;
				case 'list': {
					const list = cms.add(
						tree,
						ids,
						block.ordered ? 'TextNumberedList' : 'TextBulletList',
						{ parent },
					);
					for (const item of block.items)
						cms.put(
							tree,
							ids,
							cms,
							cms.add(tree, ids, 'TextListItem', { parent: list }),
							item,
							codeBlock,
						);
					break;
				}
				case 'quote':
					cms.put(
						tree,
						ids,
						cms,
						cms.add(tree, ids, 'TextBlockquote', { parent }),
						block.blocks,
						codeBlock,
					);
					break;
				case 'table': {
					const table = cms.add(tree, ids, 'TextTable', { parent });
					for (const { header, cells } of block.rows) {
						const row = cms.add(tree, ids, 'TextTableRow', {
							parent: table,
						});
						for (const spans of cells)
							cms.line(
								tree,
								ids,
								cms,
								cms.add(tree, ids, 'TextTableCell', {
									parent: row,
									...(header ? { cellType: 'header' } : {}),
								}),
								'p',
								spans,
							);
					}
					break;
				}
				case 'image':
					cms.add(tree, ids, 'TextMediaBlock', {
						parent,
						media: { src: block.src, alt: block.alt },
					});
					break;
				case 'code':
					if (codeBlock)
						cms.add(tree, ids, 'TextComponentInstance', {
							parent,
							component: codeBlock,
							$control__code: block.code,
							$control__language: block.language,
						});
					else
						for (const text of block.code.split('\n'))
							cms.line(tree, ids, cms, parent, 'p', [
								{ text: text || ' ', inlineCode: true },
							]);
			}
	},
};

type Body<I> = (framer: Framer, input: I, shared: Shared, cms: Cms) => unknown;

/** The program as Framer gets it: the function, what it shares, and its input as data. */
export function source<I>(body: Body<I>, input: I): string {
	const text = (parts: Record<string, unknown>) =>
		`{${Object.entries(parts)
			.map(([name, part]) => `${JSON.stringify(name)}:${String(part)}`)
			.join(',')}}`;
	// Parsed from a string, so no value of the input can be read as code.
	const data = JSON.stringify(JSON.stringify(input));
	return [
		`const shared = ${text(shared)};`,
		`const cms = ${text(cms)};`,
		'try {',
		`return { done: await (${String(body)})(api, JSON.parse(${data}), shared, cms) };`,
		'} catch (error) {',
		'if (error && error.refused) return { refused: error.refused };',
		'throw error;',
		'}',
	].join('\n');
}

const program = <I>(body: Body<I>) => body;

// ── Project and site ────────────────────────────────────────────────────────

export const projectGet = program(async ({ tree, ...framer }) => {
	const { root } = tree;
	const [project, domains, can] = await Promise.all([
		framer.project.get(),
		framer.domains.list(),
		framer.getCapabilities(),
	]);
	return {
		title: tree.title,
		url: project.url,
		linkAccess: project.linkAccess,
		site: root.metadata ?? {},
		domains,
		pages: tree.getNodesOfTypes('WebPageNode').length,
		collections: tree
			.getNodesOfTypes('CollectionNode')
			.map(({ id, name, $itemCount }) => ({
				id,
				name: name ?? null,
				items: $itemCount ?? 0,
			})),
		baseLocale: root.baseLocale ?? null,
		locales: root.locales ?? [],
		branch: tree.getActiveBranch(),
		can,
	};
});

export const projectRename = program<{ title: string }>(
	async ({ tree }, { title }) => {
		await tree.updateTitle(title);
		return { title: tree.title };
	},
);

type Seo = {
	title?: string | null;
	description?: string | null;
	socialImage?: string | null;
};
export const siteUpdate = program<
	Seo & { favicon?: string | null; googleAnalyticsId?: string | null }
>(async ({ tree }, input) => {
	const changes: Record<string, unknown> = {};
	if (input.title !== undefined) changes['metadata.title'] = input.title;
	if (input.description !== undefined)
		changes['metadata.description'] = input.description;
	if (input.googleAnalyticsId !== undefined)
		changes['metadata.googleAnalyticsTrackingId'] = input.googleAnalyticsId;
	for (const key of ['socialImage', 'favicon'] as const) {
		const url = input[key];
		if (url !== undefined)
			changes[`metadata.${key}`] = url && (await tree.assetReference(url));
	}
	tree.patch(tree.root, changes);
	return { site: tree.root.metadata ?? {} };
});

// ── Pages and text ──────────────────────────────────────────────────────────

export const pagesList = program<{ limit: number; offset: number }>(
	({ tree }, { limit, offset }, { page }) => {
		const all = tree.getNodesOfTypes('WebPageNode');
		return {
			total: all.length,
			pages: all.slice(offset, offset + limit).map(page),
		};
	},
);

export const pagesGet = program<{ pageId: string }>(
	({ tree }, { pageId }, { page, refuse }) => {
		const node = tree.get(pageId);
		if (node?.type !== 'WebPageNode')
			return refuse(404, `There is no page ${pageId}. See pages.list.`);
		// A layer on a smaller breakpoint repeats the one it comes from.
		const text = tree
			.getDescendantsOfTypes(node, 'RichTextNode')
			.filter(({ $originalId }) => !$originalId)
			.map((layer) => ({
				id: layer.id,
				name: layer.name ?? null,
				text: tree.getInnerText(layer),
			}))
			.filter((layer) => layer.text.trim() !== '');
		return {
			...page(node),
			layoutTemplateId: node.$layoutTemplateId ?? null,
			text: text.slice(0, 300),
			textTotal: text.length,
		};
	},
);

export const pagesCreate = program<{ path: string; name?: string } & Seo>(
	({ tree }, { path, name, title, description }, { page, refuse }) => {
		if (
			tree.getNodesOfTypes('WebPageNode').some((known) => known.path === path)
		)
			return refuse(409, `There is a page at ${path} already.`);
		const made = tree.insert('WebPageNode', 'corsair-page', {
			parent: tree.root,
			path,
			name: name ?? title ?? path.split('/').pop(),
		});
		if (tree.get(made.id)?.path !== path) {
			tree.remove(made.id);
			return { undone: true };
		}
		const metadata = {
			...(title ? { title } : {}),
			...(description ? { description } : {}),
		};
		if (Object.keys(metadata).length > 0) tree.patch(made.id, { metadata });
		return page(tree.get(made.id)!);
	},
);

export const pagesUpdate = program<
	{
		pageId: string;
		name?: string;
		path?: string;
		noIndex?: boolean;
		draft?: boolean;
	} & Seo
>(async ({ tree }, input, { page, refuse }) => {
	const { pageId, path } = input;
	const node = tree.get(pageId);
	if (node?.type !== 'WebPageNode')
		return refuse(404, `There is no page ${pageId}. See pages.list.`);
	if (path !== undefined && path !== node.path) {
		if (node.path === '/')
			return refuse(400, "The home page's path is / and can't be changed.");
		if (
			tree.getNodesOfTypes('WebPageNode').some((known) => known.path === path)
		)
			return refuse(409, `There is a page at ${path} already.`);
	}
	const changes: Record<string, unknown> = {};
	if (input.name !== undefined) changes.name = input.name;
	if (path !== undefined) changes.path = path;
	if (input.draft !== undefined) changes.draft = input.draft ? true : null;
	if (input.title !== undefined) changes['metadata.title'] = input.title;
	if (input.description !== undefined)
		changes['metadata.description'] = input.description;
	if (input.noIndex !== undefined) changes['metadata.noIndex'] = input.noIndex;
	if (input.socialImage !== undefined)
		changes['metadata.socialImage'] =
			input.socialImage && (await tree.assetReference(input.socialImage));
	tree.patch(pageId, changes);
	return page(tree.get(pageId)!);
});

export const pagesDelete = program<{ pageId: string }>(
	({ tree }, { pageId }, { page, refuse }) => {
		const node = tree.get(pageId);
		if (node?.type !== 'WebPageNode')
			return refuse(404, `There is no page ${pageId}. See pages.list.`);
		if (node.path === '/')
			return refuse(400, "The home page can't be deleted.");
		const { id, name, path } = page(node);
		tree.remove(pageId);
		return { deleted: { id, name, path } };
	},
);

export const pagesScreenshot = program<{
	id: string;
	breakpoint?: string;
	theme?: string;
	collectionItemId?: string;
}>(async ({ tree }, input, { refuse, same }) => {
	const node = tree.get(input.id);
	if (!node)
		return refuse(404, `There is no page or layer ${input.id}. See pages.get.`);
	const sizes = node.$breakpoints ?? [];
	const size = input.breakpoint
		? sizes.find(
				({ id, name }) =>
					id === input.breakpoint || same(name, input.breakpoint),
			)
		: sizes[0];
	if (input.breakpoint && !size)
		return refuse(
			404,
			`There is no breakpoint "${input.breakpoint}". There is: ${sizes.map(({ name }) => name).join(', ') || 'none'}.`,
		);
	const url = await tree.screenshot(size?.id ?? node.id, {
		...(input.theme ? { theme: input.theme } : {}),
		...(input.collectionItemId
			? { collectionItemId: input.collectionItemId }
			: {}),
	});
	return { url, ...(size ? { breakpoint: size.name } : {}) };
});

export const textSearch = program<{
	query: string;
	pageId?: string;
	limit: number;
}>(({ tree }, { query, pageId, limit }, { refuse }) => {
	if (pageId && !tree.get(pageId))
		return refuse(404, `There is no page ${pageId}. See pages.list.`);
	const wanted = query.toLowerCase();
	const found = (
		pageId
			? tree.getDescendantsOfTypes(pageId, 'RichTextNode')
			: tree.getNodesOfTypes('RichTextNode')
	)
		.filter(({ $originalId }) => !$originalId)
		.map((layer) => ({ layer, text: tree.getInnerText(layer) }))
		.filter(({ text }) => text.toLowerCase().includes(wanted));
	return {
		total: found.length,
		layers: found.slice(0, limit).map(({ layer, text }) => {
			const scope = tree.getScopeNodeFor(layer);
			return {
				id: layer.id,
				text,
				in: {
					id: scope?.id ?? null,
					type: scope?.type ?? null,
					name: scope?.name ?? null,
					path: scope?.path ?? null,
				},
			};
		}),
	};
});

export const textReplace = program<{
	find: string;
	replace: string;
	in?: string;
}>(({ tree }, { find, replace, in: within }, { refuse }) => {
	const target = within === undefined ? undefined : tree.get(within);
	if (target === null)
		return refuse(404, `There is no page or layer ${within}. See text.search.`);
	const layers = (
		target === undefined
			? tree.getNodesOfTypes('RichTextNode')
			: target.type === 'RichTextNode'
				? [target]
				: tree.getDescendantsOfTypes(target, 'RichTextNode')
	).filter(
		(layer) => !layer.$originalId && tree.getInnerText(layer).includes(find),
	);
	const changed = [];
	for (const { id } of layers)
		if (tree.replaceText(id, find, replace))
			changed.push({ id, text: tree.getInnerText(id) });
	if (changed.length === 0)
		return refuse(
			404,
			layers.length > 0
				? 'The text stands across two styles there, such as half of it in bold. Replace each part by itself.'
				: 'That text is nowhere there. It must match exactly, with capitals. See text.search.',
		);
	return { changed };
});

// ── CMS ─────────────────────────────────────────────────────────────────────

export const collectionsList = program(
	({ tree }, _input, _shared, { fieldsOf }) => ({
		collections: tree.getNodesOfTypes('CollectionNode').map((collection) => ({
			id: collection.id,
			name: collection.name ?? null,
			items: collection.$itemCount ?? collection.children?.length ?? 0,
			fields: fieldsOf(collection).map(({ name, type }) => ({ name, type })),
		})),
	}),
);

export const collectionsGet = program<{ collection: string }>(
	(framer, { collection: wanted }, shared, { collection, fieldsOf }) => {
		const found = collection(framer, shared, wanted);
		return {
			id: found.id,
			name: found.name ?? null,
			items: found.$itemCount ?? found.children?.length ?? 0,
			fields: fieldsOf(found).map(shared.field),
			pages: framer.tree
				.getNodesOfTypes('WebPageNode')
				.filter(({ path }) => path?.includes(`:${found.id}`))
				.map(({ id, path }) => ({ id, path })),
		};
	},
);

export const collectionsCreate = program<{ name: string; fields: NewField[] }>(
	(framer, { name, fields }, shared, { collection, definitions }) => {
		const { tree } = framer;
		const { refuse, same, field } = shared;
		if (
			tree
				.getNodesOfTypes('CollectionNode')
				.some((known) => same(known.name, name))
		)
			return refuse(409, `There is a collection named "${name}" already.`);
		if (fields.some((wanted) => same(wanted.name, 'Slug')))
			return refuse(400, 'Framer adds the field Slug by itself. Leave it out.');
		const first = fields.findIndex(({ type }) => type === 'string');
		if (first < 0)
			return refuse(
				400,
				'A collection needs one field of type string, which its slugs are made from.',
			);
		const made = definitions(
			shared,
			(wanted) => collection(framer, shared, wanted).id,
			fields,
		);
		const node = tree.insert('CollectionNode', 'corsair-collection', {
			parent: tree.root,
			name,
		});
		for (const [index, definition] of made.entries()) {
			const { id } = tree.var(node.id, definition);
			if (index === first)
				tree.var(node.id, {
					type: 'slug',
					name: 'Slug',
					initialValue: '',
					associatedStringVariable: id,
				});
		}
		const now = tree.get(node.id)!;
		return {
			id: now.id,
			name: now.name ?? null,
			items: 0,
			fields: (now.variables ?? []).map(field),
		};
	},
);

export const collectionsAddFields = program<{
	collection: string;
	fields: NewField[];
}>((framer, { collection: wanted, fields }, shared, cms) => {
	const { tree } = framer;
	const { refuse, same, field } = shared;
	const found = cms.collection(framer, shared, wanted);
	const taken = fields.find(({ name }) =>
		cms.fieldsOf(found).some((known) => same(known.name, name)),
	);
	if (taken)
		return refuse(409, `${found.name} has a field "${taken.name}" already.`);
	const made = cms.definitions(
		shared,
		(name) => cms.collection(framer, shared, name).id,
		fields,
	);
	for (const definition of made) tree.var(found.id, definition);
	const now = tree.get(found.id)!;
	return {
		id: now.id,
		name: now.name ?? null,
		items: now.$itemCount ?? now.children?.length ?? 0,
		fields: cms.fieldsOf(now).map(field),
	};
});

export const collectionsDelete = program<{ collection: string }>(
	(framer, { collection: wanted }, shared, { collection }) => {
		const found = collection(framer, shared, wanted);
		const deleted = {
			id: found.id,
			name: found.name ?? null,
			items: found.$itemCount ?? found.children?.length ?? 0,
		};
		framer.tree.remove(found.id);
		return { deleted };
	},
);

export const itemsList = program<{
	collection: string;
	limit: number;
	offset: number;
	query?: string;
	fields?: string[];
}>((framer, input, shared, { collection, fieldsOf, item }) => {
	const { refuse, same } = shared;
	const found = collection(framer, shared, input.collection);
	const fields = fieldsOf(found);
	const unknown = input.fields?.find(
		(name) =>
			!fields.some((field) => field.id === name || same(field.name, name)),
	);
	if (unknown)
		return refuse(
			400,
			`${found.name} has no field "${unknown}". It has: ${fields.map(({ name }) => name).join(', ')}.`,
		);
	const words = input.query?.toLowerCase();
	const searched = fields
		.filter(({ type }) => type === 'string' || type === 'slug')
		.map(({ id }) => `$control__${id}`);
	const all = (found.children ?? []).filter(
		(node) =>
			words === undefined ||
			searched.some((key) =>
				String(node[key] ?? '')
					.toLowerCase()
					.includes(words),
			),
	);
	return {
		collection: { id: found.id, name: found.name ?? null },
		total: all.length,
		items: all
			.slice(input.offset, input.offset + input.limit)
			.map((node) => item(found, node, input.fields)),
	};
});

export const itemsGet = program<{ collection: string; item: string }>(
	(
		framer,
		{ collection: wanted, item: id },
		shared,
		{ collection, fieldsOf, item, find },
	) => {
		const found = collection(framer, shared, wanted);
		const node = find(shared, found, id);
		if (!node)
			return shared.refuse(
				404,
				`${found.name} has no item with the id or slug "${id}". See items.list.`,
			);
		return item(
			found,
			node,
			fieldsOf(found).map((field) => field.id),
		);
	},
);

type NewItem = {
	fields: Record<string, unknown>;
	markdown: Record<string, Block[]>;
	slug?: string;
	draft?: boolean;
};
export const itemsCreate = program<{
	collection: string;
	items: NewItem[];
	position: string;
}>(async (framer, input, shared, cms) => {
	const { tree } = framer;
	const found = cms.collection(framer, shared, input.collection);
	const slugs = cms.fieldsOf(found).find(({ type }) => type === 'slug');
	const ready = [];
	for (const { fields, markdown, slug, draft } of input.items) {
		const values = await cms.values(
			framer,
			shared,
			cms,
			found,
			fields,
			markdown,
		);
		if (slug !== undefined && slugs)
			values.attributes[`$control__${slugs.id}`] = slug;
		if (draft) values.attributes.draft = true;
		ready.push(values);
	}
	const codeBlock = await cms.codeBlock(framer, cms, ready);
	const last = found.children?.length ?? 0;
	const ids = { last: 0 };
	const made = [];
	for (const [index, { attributes, texts }] of ready.entries()) {
		const { id } = tree.insert('CollectionItemNode', `corsair-item-${index}`, {
			parent: found.id,
			index: input.position === 'end' ? last + index : index,
			...attributes,
		});
		for (const { key, blocks } of texts) {
			tree.patch(id, { [key]: '' });
			cms.put(
				tree,
				ids,
				cms,
				`${id}/${key.slice('$control__'.length)}`,
				blocks,
				codeBlock,
			);
		}
		made.push(id);
	}
	const now = tree.get(found.id)!;
	return {
		collection: { id: found.id, name: found.name ?? null },
		items: made.map((id) => cms.item(now, tree.get(id)!)),
		names: cms.fieldsOf(now).map(({ id, name }) => ({ id, name })),
	};
});

export const itemsUpdate = program<{
	collection: string;
	items: (NewItem & { item: string })[];
}>(async (framer, input, shared, cms) => {
	const { tree } = framer;
	const found = cms.collection(framer, shared, input.collection);
	const slugs = cms.fieldsOf(found).find(({ type }) => type === 'slug');
	const ready = [];
	for (const { item, fields, markdown, slug, draft } of input.items) {
		const node = cms.find(shared, found, item);
		if (!node)
			return shared.refuse(
				404,
				`${found.name} has no item with the id or slug "${item}". Nothing was changed.`,
			);
		const values = await cms.values(
			framer,
			shared,
			cms,
			found,
			fields,
			markdown,
		);
		if (slug !== undefined && slugs)
			values.attributes[`$control__${slugs.id}`] = slug;
		if (draft !== undefined) values.attributes.draft = draft ? true : null;
		ready.push({ id: node.id, ...values });
	}
	const codeBlock = await cms.codeBlock(framer, cms, ready);
	const ids = { last: 0 };
	for (const { id, attributes, texts } of ready) {
		if (Object.keys(attributes).length > 0) tree.patch(id, attributes);
		for (const { key, blocks } of texts) {
			tree.patch(id, { [key]: '' });
			cms.put(
				tree,
				ids,
				cms,
				`${id}/${key.slice('$control__'.length)}`,
				blocks,
				codeBlock,
			);
		}
	}
	const now = tree.get(found.id)!;
	return {
		collection: { id: found.id, name: found.name ?? null },
		items: ready.map(({ id }) => cms.item(now, tree.get(id)!)),
		names: cms.fieldsOf(now).map(({ id, name }) => ({ id, name })),
	};
});

export const itemsDelete = program<{ collection: string; items: string[] }>(
	(framer, { collection: wanted, items }, shared, cms) => {
		const found = cms.collection(framer, shared, wanted);
		const slugs = cms.fieldsOf(found).find(({ type }) => type === 'slug');
		const gone = items.map((item) => {
			const node = cms.find(shared, found, item);
			return node
				? { id: node.id, slug: slugs ? node[`$control__${slugs.id}`] : null }
				: shared.refuse(
						404,
						`${found.name} has no item with the id or slug "${item}". Nothing was deleted.`,
					);
		});
		for (const id of new Set(gone.map((item) => item.id)))
			framer.tree.remove(id);
		return { deleted: gone };
	},
);

// ── Publishing and branches ─────────────────────────────────────────────────

export const publishingStatus = program(async ({ publishing, tree }) => {
	const [status, staging] = await Promise.all([
		publishing.status(),
		publishing.getStaging(),
	]);
	return {
		...status,
		versions: (status.versions ?? []).slice(0, 5),
		staging,
		branch: tree.getActiveBranch(),
	};
});

export const publishingGetVersion = program<{ version: string }>(
	({ publishing }, { version }) => publishing.status(version),
);

export const publishingPublish = program<{ target?: string }>(
	async ({ publishing }, { target }, { refuse }) => {
		const now = await publishing.status();
		if (now.status === 'unavailable')
			return refuse(
				403,
				now.message ?? 'The user may not publish this project.',
			);
		if (now.status === 'blocked')
			return refuse(
				409,
				`Framer can't publish it yet: ${now.errors.map(({ title }) => title).join('; ')}.`,
			);
		if (target && target !== now.target)
			return refuse(
				409,
				`This would publish to ${now.target}, not to ${target}. Nothing was published.`,
			);
		const { versions, ...done } = (await publishing.publish()) as {
			versions?: unknown;
		};
		return done;
	},
);

export const publishingDeploy = program<{ version: string }>(
	async ({ publishing }, { version }, { refuse }) => {
		const now = await publishing.status();
		if (now.status === 'unavailable')
			return refuse(
				403,
				now.message ?? 'The user may not publish this project.',
			);
		if (!now.stagingEnabled)
			return refuse(
				409,
				'This site has no staging, so publishing.publish puts it live directly.',
			);
		const known = now.versions?.find(({ id }) => id === version);
		if (known && known.status !== 'ready')
			return refuse(
				409,
				`That version is ${known.status}, not ready. Nothing was deployed.`,
			);
		const { versions, ...done } = (await publishing.deployToProduction(
			version,
		)) as { versions?: unknown };
		return done;
	},
);

export const publishingUnpublish = program(
	async ({ publishing, domains }, _input, { refuse }) =>
		(await domains.list()).some(({ version }) => version)
			? publishing.unpublish()
			: refuse(409, "The site isn't published."),
);

export const publishingSetStaging = program<{
	staging?: boolean;
	protectedStaging?: boolean;
}>(({ publishing }, settings) => publishing.setStaging(settings));

export const branchesList = program(({ tree }) => ({
	branches: tree.listBranches(),
}));

export const branchesGetChanges = program<{ branch: string }>(
	async ({ tree }, { branch: wanted }, { branch, refuse }) => {
		const { id } = branch(tree.listBranches(), wanted, refuse);
		const found = await tree.getBranchChanges(id);
		return {
			branch: found.branch,
			into: found.lineage[1] ?? null,
			changes: found.changes,
		};
	},
);

export const branchesCreate = program<{ title: string; from?: string }>(
	({ tree }, { title, from }, { branch, refuse }) => {
		const base = from && branch(tree.listBranches(), from, refuse).id;
		return tree.createBranch({ title, ...(base ? { baseId: base } : {}) });
	},
);

export const branchesMerge = program<{ branch: string }>(
	async ({ tree }, { branch: wanted }, { branch, refuse }) => {
		const found = branch(tree.listBranches(), wanted, refuse);
		if (!found.baseId)
			return refuse(400, `${found.title} is not a branch that can be merged.`);
		if (!found.joined) tree.joinBranch(found.id);
		const into = await tree.mergeBranch(found.id);
		return { merged: { id: found.id, title: found.title }, into };
	},
);

export const branchesDelete = program<{ branch: string }>(
	async ({ tree }, { branch: wanted }, { branch, refuse }) => {
		const found = branch(tree.listBranches(), wanted, refuse);
		if (!found.baseId) return refuse(400, `${found.title} can't be deleted.`);
		if (!found.joined) tree.joinBranch(found.id);
		if (tree.getActiveBranch().id === found.id)
			await tree.switchBranch(found.baseId);
		tree.deleteBranch(found.id);
		return { deleted: { id: found.id, title: found.title } };
	},
);

// ── Redirects and custom code ───────────────────────────────────────────────

type Kind = 'RedirectNode' | 'CustomCodeNode';
const WHAT = { RedirectNode: 'redirect', CustomCodeNode: 'custom code' };

export const redirectsList = program(({ tree }) => ({
	redirects: tree
		.getNodesOfTypes('RedirectNode')
		.map(({ id, from, to }) => ({ id, from: from ?? null, to: to ?? null })),
}));

export const redirectsCreate = program<{
	redirects: { from: string; to: string }[];
}>(({ tree }, { redirects }, { refuse }) => {
	const known = tree.getNodesOfTypes('RedirectNode').map(({ from }) => from);
	const twice = redirects.find(
		({ from }, index) =>
			redirects.findIndex((other) => other.from === from) !== index,
	);
	if (twice)
		return refuse(
			400,
			`There are two redirects from ${twice.from} in this call. Nothing was created.`,
		);
	const taken = redirects.find(({ from }) => known.includes(from));
	if (taken)
		return refuse(
			409,
			`There is a redirect from ${taken.from} already. Change it with redirects.update.`,
		);
	return {
		redirects: redirects.map(({ from, to }, index) => ({
			id: tree.insert('RedirectNode', `corsair-redirect-${index}`, { from, to })
				.id,
			from,
			to,
		})),
	};
});

export const customCodeList = program(({ tree }) => ({
	snippets: tree.getNodesOfTypes('CustomCodeNode').map((node) => ({
		id: node.id,
		name: node.name ?? null,
		code: node.code ?? '',
		placement: node.placement ?? null,
		loadMode: node.loadMode ?? null,
		pageIds: node.pageIds ?? [],
		disabled: node.disabled === true,
	})),
}));

export const customCodeCreate = program<Record<string, unknown>>(
	({ tree }, attributes) => {
		const { id } = tree.insert('CustomCodeNode', 'corsair-code', attributes);
		const node = tree.get(id)!;
		if (!node.code) {
			tree.remove(id);
			return { undone: true };
		}
		return {
			id,
			name: node.name ?? null,
			code: node.code ?? '',
			placement: node.placement ?? null,
			loadMode: node.loadMode ?? null,
			pageIds: node.pageIds ?? [],
			disabled: node.disabled === true,
		};
	},
);

/** Changes a redirect or a snippet, both of which are lists of plain settings. */
export const settingUpdate = program<{
	kind: Kind;
	what: string;
	id: string;
	changes: Record<string, unknown>;
}>(({ tree }, { kind, what, id, changes }, { refuse }) => {
	if (tree.get(id)?.type !== kind)
		return refuse(404, `There is no ${what} ${id}.`);
	const other =
		kind === 'RedirectNode' &&
		changes.from !== undefined &&
		tree
			.getNodesOfTypes(kind)
			.find((known) => known.from === changes.from && known.id !== id);
	if (other)
		return refuse(
			409,
			`There is a redirect from ${other.from} already. Nothing was changed.`,
		);
	tree.patch(id, changes);
	const node = tree.get(id)!;
	return {
		id,
		...Object.fromEntries(Object.keys(changes).map((key) => [key, node[key]])),
	};
});

export const settingsDelete = program<{
	kind: Kind;
	what: string;
	ids: string[];
}>(({ tree }, { kind, what, ids }, { refuse }) => {
	const missing = ids.find((id) => tree.get(id)?.type !== kind);
	if (missing)
		return refuse(404, `There is no ${what} ${missing}. Nothing was deleted.`);
	for (const id of new Set(ids)) tree.remove(id);
	return { deleted: ids };
});
export const settingOf = (kind: Kind) => ({ kind, what: WHAT[kind] });

// ── Code files ──────────────────────────────────────────────────────────────

export const codeList = program(async ({ components }) => {
	const { project } = await components.list();
	return {
		files: Object.entries(project.code).map(([path, exported]) => ({
			path,
			exports: exported.map(({ id, displayName, type }) => ({
				id,
				name: displayName,
				type,
			})),
		})),
	};
});

export const codeRead = program<{ path: string }>(
	async ({ files }, { path }) => {
		const { source: code } = await files.read(path);
		return { path, code };
	},
);

export const codeSearch = program<{
	pattern: string;
	flags?: string;
	paths?: string[];
	limit: number;
}>(async ({ files }, { paths, ...input }) => ({
	matches: await files.searchFiles({
		...input,
		...(paths ? { filePaths: paths } : {}),
	}),
}));

export const codeCreate = program<{ path: string; code: string }>(
	async ({ files, components }, { path, code }, { refuse }) => {
		// Framer would keep both, the new one under another name.
		const { project } = await components.list();
		if (Object.keys(project.code).includes(path))
			return refuse(
				409,
				`There is a code file ${path} already. Change it with code.update.`,
			);
		const made = await files.create(path, code);
		return {
			path,
			exports: made.components.map(({ id, displayName, type }) => ({
				id,
				name: displayName,
				type,
			})),
			diagnostics: made.diagnostics,
		};
	},
);

export const codeUpdate = program<{
	path: string;
	code?: string;
	find?: string;
	replace?: string;
}>(async ({ files }, { path, code, find, replace }, { refuse }) => {
	const { source: before } = await files.read(path);
	const times = find === undefined ? 0 : before.split(find).length - 1;
	if (find !== undefined && times !== 1)
		return refuse(
			times === 0 ? 404 : 409,
			times === 0
				? `${path} doesn't have that text. It must match exactly.`
				: `${path} has that text ${times} times. Give more of what is around it.`,
		);
	const after =
		find === undefined ? code! : before.split(find).join(replace ?? '');
	const made = await files.write(path, after);
	return {
		path,
		exports: made.components.map(({ id, displayName, type }) => ({
			id,
			name: displayName,
			type,
		})),
		diagnostics: made.diagnostics,
	};
});

export const codeDelete = program<{ path: string }>(
	async ({ files, components }, { path }, { refuse }) => {
		const { project } = await components.list();
		if (!Object.keys(project.code).includes(path))
			return refuse(404, `There is no code file ${path}.`);
		await files.delete(path);
		return { deleted: path };
	},
);

// ── Comments, members and domains ───────────────────────────────────────────

export const commentsList = program<{
	pageId?: string;
	includeResolved?: boolean;
}>(async ({ comments }, { pageId, includeResolved }) => ({
	threads: await comments.list({
		...(pageId ? { node: pageId } : {}),
		...(includeResolved ? { includeResolved } : {}),
	}),
}));

export const commentsResolve = program<{ threadId: string }>(
	async ({ comments }, { threadId }, { refuse }) => {
		const open = await comments.list({});
		if (!open.some(({ id }) => id === threadId))
			return refuse(404, `There is no open comment thread ${threadId}.`);
		await comments.resolve(threadId);
		return { resolved: threadId };
	},
);

export const membersList = program(async ({ members }) => ({
	members: await members.list(),
}));
export const membersAdd = program<{ email: string; permissions: string[] }>(
	({ members }, input) => members.add(input),
);
export const membersUpdate = program<{ id: string; permissions: string[] }>(
	async ({ members }, input, { refuse }) =>
		(await members.list()).some(({ id }) => id === input.id)
			? members.update(input)
			: refuse(404, `There is no member or invite ${input.id}.`),
);
export const membersRemove = program<{ id: string }>(
	async ({ members }, input, { refuse }) =>
		(await members.list()).some(({ id }) => id === input.id)
			? members.remove(input)
			: refuse(404, `There is no member or invite ${input.id}.`),
);

export const domainsList = program(async ({ domains }) => {
	const [list, { freeDomains }] = await Promise.all([
		domains.list(),
		domains.getAddOptions(),
	]);
	return { domains: list, freeDomains };
});
export const domainsAdd = program<{ hostname: string }>(
	({ domains }, { hostname }) => domains.add(hostname),
);
export const domainsRemove = program<{ hostname: string }>(
	async ({ domains }, { hostname }, { refuse }) =>
		(await domains.list()).some((known) => known.hostname === hostname)
			? domains.remove(hostname)
			: refuse(404, `The site has no domain ${hostname}.`),
);

// ── Analytics ───────────────────────────────────────────────────────────────

type Days = { from: string; to?: string };

export const analyticsOverview = program<
	Days & { timeZone: string; limit: number }
>(async ({ analytics }, { from, to, timeZone, limit }) => {
	const range = { from: new Date(from), ...(to ? { to: new Date(to) } : {}) };
	const [totals, byDay, pages, sources, countries, devices] = await Promise.all(
		[
			"SELECT uniqIf(dailyVisitorIdHash, eventType = 'pageview') AS visitors, countIf(eventType = 'pageview') AS pageviews, countIf(eventType = 'click') AS clicks, countIf(eventType = 'form_submit') AS formSubmits FROM events_v2",
			`SELECT formatDateTime(toStartOfDay(timestamp, '${timeZone}'), '%F', '${timeZone}') AS day, uniq(dailyVisitorIdHash) AS visitors, count() AS pageviews FROM events_v2 WHERE eventType = 'pageview' GROUP BY day ORDER BY day LIMIT 400`,
			...[
				['pathname', 'path'],
				['referrer', 'source'],
				['countryCode', 'country'],
				['device', 'device'],
			].map(
				([column, name]) =>
					`SELECT ${column} AS ${name}, uniq(dailyVisitorIdHash) AS visitors, count() AS pageviews FROM events_v2 WHERE eventType = 'pageview' AND ${column} != '' GROUP BY ${name} ORDER BY visitors DESC, pageviews DESC LIMIT ${limit}`,
			),
		].map((sql) => analytics.query(sql, range)),
	);
	return {
		totals: totals?.[0] ?? {},
		byDay,
		pages,
		sources,
		countries,
		devices,
	};
});

export const analyticsQuery = program<Days & { sql: string }>(
	async ({ analytics }, { sql, from, to }) => ({
		rows: await analytics.query(sql, {
			from: new Date(from),
			...(to ? { to: new Date(to) } : {}),
		}),
	}),
);

export const analyticsListFunnels = program(({ tree }) => ({
	funnels: tree.getNodesOfTypes('FunnelNode').map((node) => ({
		id: node.id,
		name: node.name ?? null,
		type: node.abTestingParentId ? 'abTest' : 'funnel',
		...(node.abTestingParentId ? { pageId: node.abTestingParentId } : {}),
		startedAt: node.startedAt ?? null,
		stoppedAt: node.stoppedAt ?? null,
	})),
}));

export const analyticsGetFunnel = program<Days & { id: string }>(
	({ analytics }, { id, from, to }) =>
		analytics.getFunnelResults(id, {
			from: new Date(from),
			...(to ? { to: new Date(to) } : {}),
		}),
);

export const analyticsGetAbTest = program<{ id: string }>(
	({ analytics }, { id }) => analytics.getAbTestResults(id),
);
