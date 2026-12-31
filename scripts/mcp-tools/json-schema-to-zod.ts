/**
 * JSON Schema, as an MCP server gives it for a tool, to zod source.
 *
 * Checks that zod can't express are listed in `NOT_CHECKED` and left to the
 * vendor, so no documented call is refused here that the vendor would take. A keyword
 * in none of the lists throws: a new one is a decision, not something to drop
 * without a word.
 */

// JSON: a schema is `true`, `false` or an object of keywords.
type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type Schema = { [key: string]: Json };

export type ZodSource = {
	/** The expression for the schema itself. */
	code: string;
	/** Shared definitions it uses, in the order they must be declared. */
	definitions: { name: string; code: string; recursive: boolean }[];
	/** Keywords left to the vendor, with where they stood. */
	notChecked: string[];
};

export type Options = {
	/** Prefix of the shared definitions' names. */
	name: string;
	/**
	 * `input` refuses a field the schema doesn't name, unless it says others are
	 * welcome: a misspelt field would otherwise be dropped by the vendor without a
	 * word. `output` lets them through.
	 */
	side: 'input' | 'output';
	/** Rewrites a description, such as the names of other tools in it. */
	describe?: (text: string) => string;
	/** Definition names other schemas in the same file already have. */
	taken?: ReadonlySet<string>;
};

// Words for people and generators, with no effect on what is valid.
const NOTES = new Set([
	'$schema',
	'$id',
	'$comment',
	'$defs',
	'definitions',
	'title',
	'description',
	'default',
	'example',
	'examples',
	'deprecated',
	'readOnly',
	'writeOnly',
	'discriminator',
	'contentEncoding',
	'contentMediaType',
]);

const NOT_CHECKED = new Set([
	'if',
	'then',
	'else',
	'not',
	'dependentRequired',
	'dependentSchemas',
	'uniqueItems',
	'propertyNames',
	'patternProperties',
	'minProperties',
	'maxProperties',
]);

const CHECKED = new Set([
	'$ref',
	'type',
	'enum',
	'const',
	'anyOf',
	'oneOf',
	'allOf',
	'nullable',
	'properties',
	'required',
	'additionalProperties',
	'items',
	'prefixItems',
	'additionalItems',
	'minItems',
	'maxItems',
	'minLength',
	'maxLength',
	'pattern',
	'format',
	'minimum',
	'maximum',
	'exclusiveMinimum',
	'exclusiveMaximum',
	'multipleOf',
]);

const isSchema = (value: Json | undefined): value is Schema =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const list = (value: Json | undefined): Json[] =>
	Array.isArray(value) ? value : [];
const quote = (value: Json) => JSON.stringify(value);

/** False when the members only say which fields go together ("a or b"). */
const addsShape = (members: Json | undefined): boolean =>
	list(members).some(
		(member) =>
			!isSchema(member) ||
			Object.keys(member).some(
				(k) => k !== 'required' && !NOT_CHECKED.has(k) && !NOTES.has(k),
			),
	);

/** One line: listings and generated comments are read by the line. */
export const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** What a local `$ref` such as `#/$defs/Note` names. Throws when that isn't there. */
export function pointTo(root: Json, ref: string): Json {
	if (ref === '#') return root;
	if (!ref.startsWith('#/')) throw new Error(`Unsupported $ref ${ref}`);
	let node: Json | undefined = root;
	for (const part of ref.slice(2).split('/')) {
		const key = decodeURIComponent(part)
			.replaceAll('~1', '/')
			.replaceAll('~0', '~');
		node = Array.isArray(node)
			? node[Number(key)]
			: isSchema(node)
				? node[key]
				: undefined;
	}
	if (node === undefined) throw new Error(`$ref ${ref} points nowhere`);
	return node;
}

export function jsonSchemaToZod(root: Json, options: Options): ZodSource {
	const definitions: ZodSource['definitions'] = [];
	const names = new Map<string, string>();
	const open = new Set<string>();
	const recursive = new Set<string>();
	const notChecked: string[] = [];
	// Inside schemas that apply together, where each would refuse the other's fields.
	let joined = 0;

	const describe = (schema: Schema, extra: string[] = []): string => {
		const words =
			typeof schema.description === 'string' ? oneLine(schema.description) : '';
		const said = options.describe ? options.describe(words) : words;
		const notes = [...extra];
		// The vendor applies its default, so it is said and not sent.
		if (schema.default !== undefined && !/\bdefault/i.test(said)) {
			const value = quote(schema.default);
			if (value.length <= 60) notes.push(`Default: ${value}`);
		}
		const text = [said, notes.join('; ')]
			.filter(Boolean)
			.join(said && !/[.!?:;]$/.test(said) ? '. ' : ' ');
		return text ? `.describe(${quote(text)})` : '';
	};

	const reference = (ref: string): string => {
		// One used where schemas apply together lets the others' fields through, so
		// it is a definition of its own beside the strict one.
		const use = joined ? `${ref} joined` : ref;
		const known = names.get(use);
		if (known) {
			if (!open.has(use)) return known;
			recursive.add(use);
			return `z.lazy(() => ${known})`;
		}
		const words = (ref.split('/').pop() || 'root').match(/[A-Za-z0-9]+/g) ?? [
			'part',
		];
		const base =
			options.name +
			words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
		const taken = new Set([...names.values(), ...(options.taken ?? [])]);
		let name = base;
		for (let n = 2; taken.has(name); n++) name = base + n;
		names.set(use, name);
		open.add(use);
		const code = convert(pointTo(root, ref), ref);
		open.delete(use);
		definitions.push({ name, code, recursive: recursive.has(use) });
		return name;
	};

	const literal = (value: Json): string => {
		if (value !== null && typeof value === 'object') {
			throw new Error(`An object or array as a fixed value: ${quote(value)}`);
		}
		return `z.literal(${quote(value)})`;
	};
	const union = (parts: string[]): string => {
		const unique = [...new Set(parts)];
		return unique.length === 1 ? unique[0]! : `z.union([${unique.join(', ')}])`;
	};

	const string = (schema: Schema, at: string): [string, string[]] => {
		let code = 'z.string()';
		const notes: string[] = [];
		if (typeof schema.minLength === 'number' && schema.minLength > 0)
			code += `.min(${schema.minLength})`;
		if (typeof schema.pattern === 'string') {
			try {
				// As JSON Schema validators read one: an emoji is one character.
				new RegExp(schema.pattern, 'u');
				code += `.regex(new RegExp(${quote(schema.pattern)}, 'u'))`;
			} catch {
				notChecked.push(`${at}: pattern`);
			}
		}
		// zod counts an emoji as two characters and JSON Schema as one, so `.max()`
		// would refuse text the vendor takes. (`.min()` can only be too kind.)
		if (typeof schema.maxLength === 'number') {
			const most = `At most ${schema.maxLength} characters`;
			code += `.refine((s) => [...s].length <= ${schema.maxLength}, ${quote(most)})`;
			notes.push(most);
		}
		// Vendors differ on what a date or an address may look like: say it only.
		if (typeof schema.format === 'string') {
			const words = String(schema.description ?? '').toLowerCase();
			if (!words.includes(schema.format))
				notes.push(`Format: ${schema.format}`);
		}
		return [code, notes];
	};
	const number = (schema: Schema, integer: boolean): string => {
		let code = integer ? 'z.number().int()' : 'z.number()';
		const add = (keyword: string, method: string) => {
			const value = schema[keyword];
			// JSON has no safe way past 2^53, and `.int()` refuses it already.
			if (
				typeof value === 'number' &&
				Math.abs(value) < Number.MAX_SAFE_INTEGER
			)
				code += `.${method}(${value})`;
		};
		// Draft 4 writes `exclusiveMinimum: true` beside `minimum`.
		add('minimum', schema.exclusiveMinimum === true ? 'gt' : 'min');
		add('maximum', schema.exclusiveMaximum === true ? 'lt' : 'max');
		add('exclusiveMinimum', 'gt');
		add('exclusiveMaximum', 'lt');
		add('multipleOf', 'multipleOf');
		return code;
	};
	const array = (schema: Schema, at: string): string => {
		// Before 2020 a tuple was a list under `items`, and `additionalItems` the rest.
		const older = Array.isArray(schema.items);
		const tuple = older ? schema.items : schema.prefixItems;
		if (Array.isArray(tuple)) {
			// JSON Schema lets a tuple be shorter than its items unless minItems says.
			const least = typeof schema.minItems === 'number' ? schema.minItems : 0;
			const items = tuple.map(
				(s, i) =>
					`${convert(s, `${at}/${older ? 'items' : 'prefixItems'}/${i}`)}${i < least ? '' : '.optional()'}`,
			);
			const more = older ? schema.additionalItems : schema.items;
			const rest =
				more === false ? '' : `.rest(${convert(more ?? true, `${at}/items`)})`;
			return `z.tuple([${items.join(', ')}])${rest}`;
		}
		let code = `z.array(${convert(schema.items ?? true, `${at}/items`)})`;
		if (typeof schema.minItems === 'number' && schema.minItems > 0)
			code += `.min(${schema.minItems})`;
		if (typeof schema.maxItems === 'number') code += `.max(${schema.maxItems})`;
		return code;
	};
	const object = (schema: Schema, at: string): string => {
		const properties = isSchema(schema.properties) ? schema.properties : {};
		const required = new Set(list(schema.required).map(String));
		const extra = schema.additionalProperties;
		const keys = [...new Set([...Object.keys(properties), ...required])];
		// A tool without arguments still takes an object, not a map of anything.
		if (
			keys.length === 0 &&
			extra !== false &&
			(at !== '#' || extra !== undefined)
		) {
			return `z.record(z.string(), ${convert(extra ?? true, `${at}/additionalProperties`)})`;
		}
		const fields = keys.map((key) => {
			const code = convert(properties[key] ?? true, `${at}/properties/${key}`);
			return `${quote(key)}: ${code}${required.has(key) ? '' : '.optional()'}`;
		});
		const body = `{${fields.join(', ')}}`;
		if (
			extra === false ||
			(extra === undefined && options.side === 'input' && !joined)
		)
			return `z.strictObject(${body})`;
		return isSchema(extra)
			? `z.object(${body}).catchall(${convert(extra, `${at}/additionalProperties`)})`
			: `z.looseObject(${body})`;
	};

	const ofType = (
		schema: Schema,
		type: string,
		at: string,
	): [string, string[]] => {
		if (type === 'string') return string(schema, at);
		if (type === 'number') return [number(schema, false), []];
		if (type === 'integer') return [number(schema, true), []];
		if (type === 'boolean') return ['z.boolean()', []];
		if (type === 'null') return ['z.null()', []];
		if (type === 'array') return [array(schema, at), []];
		if (type === 'object') return [object(schema, at), []];
		throw new Error(`${at}: unknown type ${type}`);
	};

	const convert = (input: Json, at: string): string => {
		if (input === true) return 'z.unknown()';
		if (input === false) return 'z.never()';
		if (!isSchema(input)) throw new Error(`${at}: not a schema`);
		const schema = input;
		for (const keyword of Object.keys(schema)) {
			if (NOTES.has(keyword) || CHECKED.has(keyword)) continue;
			if (keyword.startsWith('x-')) continue;
			if (!NOT_CHECKED.has(keyword)) {
				throw new Error(`${at}: unknown keyword "${keyword}"`);
			}
			// `{ type: 'string' }` for every key says nothing.
			const names = schema.propertyNames;
			if (
				keyword === 'propertyNames' &&
				isSchema(names) &&
				Object.keys(names).every((k) => k === 'type')
			)
				continue;
			notChecked.push(`${at}: ${keyword}`);
		}

		const together =
			(schema.$ref ? 1 : 0) +
				(schema.properties ? 1 : 0) +
				(addsShape(schema.anyOf) ? 1 : 0) +
				(addsShape(schema.oneOf) ? 1 : 0) +
				list(schema.allOf).filter((part) => addsShape([part])).length >
			1;
		if (together) joined++;
		const parts: string[] = [];
		const notes: string[] = [];
		if (typeof schema.$ref === 'string') parts.push(reference(schema.$ref));
		if (schema.const !== undefined) parts.push(literal(schema.const));
		else if (Array.isArray(schema.enum)) {
			const strings = schema.enum.filter((v) => typeof v === 'string');
			const others = schema.enum.filter((v) => typeof v !== 'string');
			parts.push(
				union([
					...(strings.length ? [`z.enum(${quote(strings)})`] : []),
					...others.map(literal),
				]),
			);
		} else {
			const types = Array.isArray(schema.type)
				? schema.type.map(String)
				: typeof schema.type === 'string'
					? [schema.type]
					: schema.properties || schema.additionalProperties
						? ['object']
						: schema.items
							? ['array']
							: [];
			const hasChoice = schema.anyOf || schema.oneOf || schema.allOf;
			const bare = !schema.properties && !schema.items;
			// `type: object` beside a choice between objects adds nothing.
			if (types.length && !(hasChoice && bare)) {
				const made = types.map((type) => ofType(schema, type, at));
				parts.push(union(made.map(([code]) => code)));
				notes.push(...new Set(made.flatMap(([, n]) => n)));
			}
		}
		for (const keyword of ['anyOf', 'oneOf'] as const) {
			const choices = list(schema[keyword]);
			if (!choices.length) continue;
			if (!addsShape(choices)) notChecked.push(`${at}: ${keyword}`);
			else {
				parts.push(
					union(choices.map((c, i) => convert(c, `${at}/${keyword}/${i}`))),
				);
			}
		}
		for (const [i, part] of list(schema.allOf).entries()) {
			if (!addsShape([part])) notChecked.push(`${at}: allOf/${i}`);
			else parts.push(convert(part, `${at}/allOf/${i}`));
		}

		if (together) joined--;

		const [first = 'z.unknown()', ...rest] = parts;
		const code = rest.reduce((a, b) => `z.intersection(${a}, ${b})`, first);
		return `${code}${schema.nullable === true ? '.nullable()' : ''}${describe(schema, notes)}`;
	};

	const code = convert(root, '#');
	return { code, definitions, notChecked };
}
