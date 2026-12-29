// Run pnpm generate:types in this package after editing the provider manifest.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const prefix = 'CoinGecko';
const name = prefix.toLowerCase();
const root = new URL('../', import.meta.url);
const manifest = JSON.parse(
	readFileSync(new URL(name + '-manifest.json', root), 'utf8'),
);
const jsonValue = prefix + 'JsonValue';
const propertiesKey = (key) =>
	/^[a-zA-Z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
const doc = (text) => {
	if (!text) return '';
	const brief =
		text.length > 300 ? text.slice(0, 297).replace(/\s+\S*$/, '') + '…' : text;
	return '/** ' + brief.replaceAll('*/', '*\\/') + ' */\n';
};
function render(schema, input) {
	const inner = (value) => render(value, input);
	let result;
	if (schema.oneOf || schema.anyOf) {
		result =
			'(' +
			[...new Set((schema.oneOf ?? schema.anyOf).map(inner))].join(' | ') +
			')';
	} else if (schema.allOf) {
		const parts = schema.allOf.map(inner);
		if (schema.properties) parts.push(objectType(schema, input));
		result = '(' + parts.join(' & ') + ')';
	} else if (Array.isArray(schema.type)) {
		result =
			'(' +
			schema.type
				.map((type) => inner({ ...schema, type, nullable: false }))
				.join(' | ') +
			')';
	} else if (schema.$ref) {
		result = prefix + schema.$ref;
	} else if (input && schema.enum) {
		result = schema.enum.map((value) => JSON.stringify(value)).join(' | ');
	} else if (schema.type === 'array') {
		const item = inner(schema.items ?? {});
		result =
			schema.minItems !== undefined && schema.minItems === schema.maxItems
				? '[' + Array(schema.minItems).fill(item).join(', ') + ']'
				: 'Array<' + item + '>';
	} else if (
		schema.type === 'object' ||
		schema.properties ||
		schema.additionalProperties
	) {
		result = objectType(schema, input);
	} else {
		const primitive = schema.type || (schema.enum && typeof schema.enum[0]);
		result =
			{
				integer: 'number',
				number: 'number',
				string: 'string',
				boolean: 'boolean',
				null: 'null',
			}[primitive] ?? jsonValue;
	}
	return schema.nullable ? result + ' | null' : result;
}
function objectType(schema, input) {
	const properties = schema.properties ?? schema.items?.properties ?? {};
	const entries = Object.entries(properties).filter(
		([, s]) => !(input && s.readOnly),
	);
	const additional = schema.additionalProperties;
	const extraType =
		additional && typeof additional === 'object'
			? render(additional, input)
			: undefined;
	if (!entries.length)
		return 'Record<string, ' + (extraType ?? jsonValue) + '>';
	const indexTypes = new Set();
	if (extraType)
		indexTypes.add(render({ ...additional, nullable: false }, input));
	const fields = entries.map(([name, field]) => {
		const optional = !input || !schema.required?.includes(name);
		let type = render(field, input);
		if (!input && !type.endsWith(' | null') && type !== 'null')
			type += ' | null';
		if (extraType) indexTypes.add(render({ ...field, nullable: false }, input));
		return (
			doc(field.description) +
			propertiesKey(name) +
			(optional ? '?' : '') +
			': ' +
			type +
			';'
		);
	});
	if (extraType) {
		if (
			!input ||
			additional.nullable ||
			entries.some(([, field]) => field.nullable)
		)
			indexTypes.add('null');
		indexTypes.add('undefined');
		fields.push('[key: string]: ' + [...indexTypes].join(' | ') + ';');
	}
	return '{\n' + fields.join('\n') + '\n}';
}
const operations = manifest.operations;
const ids = prefix.toUpperCase() + '_OPERATION_IDS';
const sections = [
	`// Generated from ${name}-manifest.json. Edit the manifest, then run pnpm generate:types.`,
	`export type ${jsonValue} = null | boolean | number | string | ${jsonValue}[] | { [key: string]: ${jsonValue} | undefined };`,
	`export const ${ids} = ${JSON.stringify(operations.map((op) => op.id))} as const;`,
	`export type ${prefix}OperationId = (typeof ${ids})[number];`,
];

for (const name of Object.keys(manifest.definitions).sort()) {
	const schema = manifest.definitions[name];
	const type = render(schema, false);
	// A lookup can omit a requested ID or symbol that the provider does not recognize.
	const output =
		schema.additionalProperties && !schema.properties
			? `Partial<${type}>`
			: type;
	sections.push(
		`${doc(schema.description)}export type ${prefix}${name} = ${output};`,
	);
}
for (const input of [true, false]) {
	const direction = input ? 'Inputs' : 'Outputs';
	const fields = operations.map((op) => {
		const schema = input ? op.input : op.output;
		const type =
			input && !Object.keys(schema.properties ?? {}).length
				? 'Record<string, never>'
				: render(schema, input);
		return `${JSON.stringify(op.id)}: ${type};`;
	});
	sections.push(
		`export type ${prefix}Operation${direction} = {\n${fields.join('\n')}\n};`,
	);
}
const destination = new URL('endpoints/operation-types.ts', root);
const biome = createRequire(import.meta.url).resolve(
	'@biomejs/biome/bin/biome',
);
const formatted = execFileSync(
	process.execPath,
	[biome, 'format', '--stdin-file-path', fileURLToPath(destination)],
	{
		cwd: root,
		input: sections.join('\n\n') + '\n',
		encoding: 'utf8',
	},
);
if (process.argv.includes('--check')) {
	// Git may use CRLF when it checks out the committed declaration.
	const committed = readFileSync(destination, 'utf8').replaceAll('\r\n', '\n');
	if (committed !== formatted.replaceAll('\r\n', '\n')) {
		throw new Error(
			'Generated endpoint types are stale. Run pnpm generate:types.',
		);
	}
} else {
	writeFileSync(destination, formatted);
}
