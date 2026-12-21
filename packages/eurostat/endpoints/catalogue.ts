import { SaxesParser } from 'saxes';
import { text } from '../client';

type Filters = {
	lang?: 'EN' | 'FR' | 'DE';
	query?: string;
	offset?: number;
	limit?: number;
};
type Label = { id: string; name?: string };
type Dimension = {
	id: string;
	role: 'Dimension' | 'TimeDimension' | 'Attribute';
	position?: number;
	codelist?: string;
	version?: string;
};

export function page<T>(items: T[], { limit = 100, offset = 0 }: Filters) {
	const end = offset + limit;
	return {
		items: items.slice(offset, end),
		total: items.length,
		nextOffset: end < items.length ? end : null,
	};
}
function matches(query: string | undefined, ...values: (string | undefined)[]) {
	return (
		!query ||
		values.some((value) => value?.toLowerCase().includes(query.toLowerCase()))
	);
}

export async function catalogue(
	input: Filters & { type?: 'dataset' | 'table' },
) {
	const data = await text(
		'catalogue/toc/txt?lang=' + (input.lang ?? 'EN'),
		'text/plain',
	);
	const [header, ...lines] = data.trimEnd().split(/\r?\n/);
	if (!header?.startsWith('"title"\t"code"\t"type"\t'))
		throw new Error('Invalid Eurostat catalogue');
	const items = [];
	const seen = new Set<string>();
	for (const line of lines) {
		const columns = line
			.split('\t')
			.map((value) => value.replace(/^"|"$/g, '').replaceAll('""', '"').trim());
		const [title, code, type, updated, structureUpdated, start, end, values] =
			columns;
		if (columns.length !== 8 || !title || !code || !type)
			throw new Error('Invalid Eurostat catalogue row');
		if (type === 'folder' || seen.has(code)) continue;
		if (!values?.match(/^\d+$/) || !['dataset', 'table'].includes(type))
			throw new Error('Invalid Eurostat catalogue entry');
		seen.add(code);
		if (input.type && type !== input.type) continue;
		if (matches(input.query, code, title))
			items.push({
				code,
				title,
				type,
				updated: updated || null,
				structureUpdated: structureUpdated || null,
				start: start || null,
				end: end || null,
				values: Number(values),
			});
	}
	return page(items, input);
}

type Kind = 'Codelist' | 'Dataflow' | 'DataStructure';
type StructureInput = Filters & { id: string; version?: string };

// Capture only the selected SDMX resource and its direct language labels.
// Never resolve external XML resources or follow a product's links.
export async function structure(kind: Kind, input: StructureInput) {
	const path =
		'sdmx/3.0/structure/' +
		kind.toLowerCase() +
		'/ESTAT/' +
		input.id.toUpperCase() +
		(input.version ? '/' + input.version : '') +
		'?compress=false';
	const xml = await text(
		path,
		'application/vnd.sdmx.structure+xml;version=3.0.0',
	);
	const parser = new SaxesParser();
	const lang = (input.lang ?? 'EN').toLowerCase();
	const stack: string[] = [];
	const dimensions: Dimension[] = [];
	const codes: Label[] = [];
	let resource:
		| {
				id: string;
				version: string;
				name?: string;
				description?: string;
				structure?: string;
		  }
		| undefined;
	let code: Label | undefined;
	let dimension: Dimension | undefined;
	let value = '';
	let locale: string | undefined;
	try {
		parser.on('doctype', () => {
			throw new Error();
		});
		parser.on('opentag', (tag) => {
			const name = tag.name.split(':').pop()!;
			stack.push(name);
			if (stack.length > 32) throw new Error();
			const { id, version, position } = tag.attributes;
			locale = tag.attributes['xml:lang'];
			value = '';
			if (name === kind) {
				if (
					resource ||
					!id ||
					!version ||
					id.toUpperCase() !== input.id.toUpperCase()
				)
					throw new Error();
				resource = { id, version };
			} else if (name === 'Code' && stack.at(-2) === 'Codelist') {
				if (!id) throw new Error();
				code = { id };
			} else if (
				(name === 'Dimension' ||
					name === 'TimeDimension' ||
					name === 'Attribute') &&
				stack.includes('DataStructure')
			) {
				if (!id) throw new Error();
				dimension = { id, role: name };
				if (position) dimension.position = Number(position);
			}
		});
		const append = (s: string) => {
			value += s;
		};
		parser.on('text', append);
		parser.on('cdata', append);
		parser.on('closetag', () => {
			const name = stack.pop();
			const parent = stack.at(-1);
			if (name === 'Name' && locale === lang) {
				if (parent === kind && resource) resource.name = value;
				if (parent === 'Code' && code) code.name = value;
			}
			if (
				name === 'Description' &&
				locale === lang &&
				parent === kind &&
				resource
			)
				resource.description = value;
			if (name === 'Structure' && parent === 'Dataflow' && resource)
				resource.structure = value.trim();
			if (name === 'Enumeration' && dimension) {
				const match = /\.Codelist=ESTAT:([^()]+)\(([^()]+)\)$/.exec(
					value.trim(),
				);
				if (match) {
					dimension.codelist = match[1];
					dimension.version = match[2];
				}
			}
			if (name === 'Code' && code) {
				if (matches(input.query, code.id, code.name)) codes.push(code);
				code = undefined;
			}
			if (dimension && name === dimension.role) {
				dimensions.push(dimension);
				dimension = undefined;
			}
		});
		parser.write(xml).close();
		if (!resource) throw new Error();
	} catch {
		throw new Error('Invalid Eurostat structure response');
	}
	if (kind === 'DataStructure') return { ...resource, dimensions };
	if (kind === 'Codelist') return { ...resource, ...page(codes, input) };
	return resource;
}
