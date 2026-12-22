import { z } from 'zod';
import magicpatternsManifestJson from '../magicpatterns-manifest.json';

/**
 * magicpatterns-manifest.json is Magic Patterns' MCP tool list (`tools/list` on
 * https://mcp.magicpatterns.com/mcp) cut down to what this plugin uses: one entry per
 * tool with its Corsair name (`files.list`), the MCP tool name
 * (`list_files`), and its published input and output JSON Schemas.
 *
 * The manifest is not run through zod at import: that would copy ~300 KB of
 * JSON into a second object graph on every load. `MagicpatternsManifestSchema`
 * checks the file in schema.test.ts instead.
 */

// `unknown` is necessary because JSON Schema documents contain provider-defined keywords.
const JsonSchemaDocument = z.record(z.string(), z.unknown());

const OperationSchema = z
	.object({
		id: z.string().regex(/^[a-z][A-Za-z0-9]*\.[a-z][A-Za-z0-9]*$/),
		// One tool name has hyphens (`import-claude-design-from-url`).
		tool: z.string().regex(/^[a-z][a-z0-9_-]*$/),
		title: z.string(),
		description: z.string(),
		// `structured`: the tool publishes an output schema and answers with
		// structuredContent. `text`: it answers with text (and pictures) only.
		result: z.enum(['structured', 'text']),
		input: JsonSchemaDocument,
		output: JsonSchemaDocument,
	})
	.strict();

export const MagicpatternsManifestSchema = z
	.object({
		source: z.string().url(),
		operations: z.array(OperationSchema),
	})
	.strict();

export type MagicpatternsOperationDefinition = z.infer<typeof OperationSchema>;
export type MagicpatternsJsonSchema = z.infer<typeof JsonSchemaDocument>;
type MagicpatternsManifest = z.infer<typeof MagicpatternsManifestSchema>;

// Typed by MagicpatternsManifestSchema; schema.test.ts parses the file with it.
export const magicpatternsManifest =
	// `unknown` is necessary because a JSON import's inferred type is too wide to assign directly; schema.test.ts parses the file with MagicpatternsManifestSchema.
	magicpatternsManifestJson as unknown as MagicpatternsManifest;

export const magicpatternsOperations: readonly MagicpatternsOperationDefinition[] =
	magicpatternsManifest.operations;
