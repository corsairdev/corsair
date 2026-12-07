import { z } from 'zod';
import { expandedContracts } from './generated';
import { pathSegment as segment } from './path-segment';

const text = z.string().trim().min(1);
const scope = z.object({ projectId: text, environment: text });
const location = scope.extend({ secretPath: text.optional() });
const folderLocation = scope.extend({ path: text.optional() });
const folderName = z
	.string()
	.regex(/^[a-zA-Z0-9_-]+$/)
	.max(255);
const namedSecret = location.extend({ secretName: segment });
const mutableSecretName = segment.refine(
	(value) => value !== 'batch',
	'This name resolves to the Infisical batch endpoint',
);
const creatableSecretName = mutableSecretName.refine(
	(value) =>
		!['move', 'duplicate', 'backfill-secret-references'].includes(value),
	'This name resolves to a reserved Infisical endpoint',
);
const secretType = z.enum(['shared', 'personal']).optional();
const secretOptions = {
	type: secretType,
	secretComment: z.string().optional(),
	tagIds: z.array(z.string().uuid()).optional(),
	skipMultilineEncoding: z.boolean().optional(),
};
const readOptions = {
	viewSecretValue: z.boolean().optional(),
	expandSecretReferences: z.boolean().optional(),
	includeImports: z.boolean().optional(),
};
const secret = z.looseObject({
	id: z.string(),
	secretKey: z.string(),
	secretValue: z.string(),
	version: z.number(),
	environment: z.string(),
	secretPath: z.string().optional(),
	secretValueHidden: z.boolean().optional(),
});
const singleSecret = z.object({ secret });
const changedSecret = z.union([
	singleSecret,
	z.object({ approval: z.looseObject({ id: z.string() }) }),
]);
const folder = z.looseObject({
	id: z.string(),
	name: z.string(),
	path: z.string().optional(),
});
const singleFolder = z.object({ folder });
const importEnvironment = z.looseObject({
	id: z.string(),
	slug: z.string(),
	name: z.string(),
});
const secretImport = z.looseObject({
	id: z.string(),
	importPath: z.string(),
	position: z.number(),
	importEnv: importEnvironment,
});
const singleImport = z.object({ secretImport, message: z.string().optional() });
const importSource = z.object({
	environment: text,
	path: text,
	sourceProjectId: text.optional(),
});
const folderFields = {
	name: folderName,
	description: z.string().max(255).nullish(),
};
const importLocation = folderLocation.extend({ secretImportId: segment });

const existingSchemas = {
	'secrets.list': {
		input: location.extend({
			...readOptions,
			viewSecretValue: z.boolean().default(false),
			recursive: z.boolean().optional(),
			includePersonalOverrides: z.boolean().optional(),
			tagSlugs: z.string().optional(),
			metadataFilter: z.string().optional(),
		}),
		output: z.object({
			secrets: z.array(secret),
			imports: z
				.array(
					z.looseObject({
						secretPath: z.string(),
						environment: z.string(),
						secrets: z.array(secret),
					}),
				)
				.optional(),
		}),
	},
	'secrets.get': {
		input: namedSecret.extend({
			...readOptions,
			type: secretType,
			version: z.number().int().positive().optional(),
		}),
		output: singleSecret,
	},
	'secrets.getById': {
		input: z.object({
			secretId: segment,
			viewSecretValue: readOptions.viewSecretValue,
		}),
		output: singleSecret,
	},
	'secrets.create': {
		input: namedSecret.extend({
			...secretOptions,
			secretName: creatableSecretName,
			secretValue: z.string(),
		}),
		output: changedSecret,
	},
	'secrets.update': {
		input: namedSecret.extend({
			...secretOptions,
			secretName: mutableSecretName,
			secretValue: z.string().optional(),
			newSecretName: segment.optional(),
		}),
		output: changedSecret,
	},
	'secrets.delete': {
		input: namedSecret.extend({
			type: secretType,
			secretName: mutableSecretName,
		}),
		output: changedSecret,
	},
	'folders.list': {
		input: folderLocation.extend({
			path: text.default('/'),
			recursive: z.boolean().optional(),
			lastSecretModified: z.string().optional(),
		}),
		output: z.object({ folders: z.array(folder) }),
	},
	'folders.get': {
		input: z.object({ folderId: segment }),
		output: singleFolder,
	},
	'folders.create': {
		input: folderLocation.extend(folderFields),
		output: singleFolder,
	},
	'folders.update': {
		input: folderLocation.extend({ ...folderFields, folderId: segment }),
		output: singleFolder,
	},
	'folders.delete': {
		input: folderLocation.extend({
			folderIdOrName: segment,
			forceDelete: z.boolean().optional(),
		}),
		output: singleFolder,
	},
	'imports.list': {
		input: folderLocation,
		output: z.object({
			secretImports: z.array(secretImport),
			message: z.string(),
		}),
	},
	'imports.get': {
		input: z.object({ secretImportId: segment }),
		output: singleImport,
	},
	'imports.create': {
		input: folderLocation.extend({
			import: importSource,
			isReplication: z.boolean().optional(),
		}),
		output: singleImport,
	},
	'imports.update': {
		input: importLocation.extend({
			import: z.object({
				environment: text.optional(),
				path: text.optional(),
				position: z.number().int().optional(),
			}),
		}),
		output: singleImport,
	},
	'imports.delete': { input: importLocation, output: singleImport },
} as const;

type ExpandedSchemas = {
	[K in keyof typeof expandedContracts]: Pick<
		(typeof expandedContracts)[K],
		'input' | 'output'
	>;
};
const publicSchemas = Object.fromEntries(
	Object.entries(expandedContracts).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as ExpandedSchemas;
export const infisicalEndpointSchemas: typeof existingSchemas &
	ExpandedSchemas = {
	...existingSchemas,
	...publicSchemas,
};

type SchemaMap = typeof infisicalEndpointSchemas;
type SchemaSide<S extends 'input' | 'output'> = {
	[Id in keyof SchemaMap]: SchemaMap[Id][S];
};
function schemaMap<K extends 'input' | 'output'>(side: K) {
	// Object.entries loses the association between the operation and its schema.
	return Object.fromEntries(
		Object.entries(infisicalEndpointSchemas).map(([id, schemas]) => [
			id,
			schemas[side],
		]),
	) as {
		[Id in keyof SchemaMap]: SchemaMap[Id][K];
	};
}

export const InfisicalEndpointInputSchemas: SchemaSide<'input'> =
	schemaMap('input');
export const InfisicalEndpointOutputSchemas: SchemaSide<'output'> =
	schemaMap('output');
export type InfisicalEndpointInputs = {
	[Id in keyof SchemaMap]: z.input<(typeof InfisicalEndpointInputSchemas)[Id]>;
};
export type InfisicalEndpointOutputs = {
	[Id in keyof SchemaMap]: z.output<
		(typeof InfisicalEndpointOutputSchemas)[Id]
	>;
};
