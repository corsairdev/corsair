// Generated with endpoints/operation-types.ts from Magic Patterns' MCP tool list: one
// entry per tool in magicpatterns-manifest.json.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { magicpatternsSchemaEntry } from './json-schema';
import { createMagicpatternsOperation as op } from './operations';

export const magicpatternsEndpointsNested = {
	designs: {
		grep: op('designs.grep'),
		preview: op('designs.preview'),
		read: op('designs.read'),
		readFiles: op('designs.readFiles'),
	},
	feedback: {
		send: op('feedback.send'),
	},
	files: {
		copy: op('files.copy'),
		delete: op('files.delete'),
		edit: op('files.edit'),
		glob: op('files.glob'),
		grep: op('files.grep'),
		list: op('files.list'),
		read: op('files.read'),
		runCommand: op('files.runCommand'),
		write: op('files.write'),
	},
	images: {
		generate: op('images.generate'),
	},
	legacy: {
		createArtifact: op('legacy.createArtifact'),
		createDesign: op('legacy.createDesign'),
		createDesignSystem: op('legacy.createDesignSystem'),
		createSlideDeck: op('legacy.createSlideDeck'),
		getArtifact: op('legacy.getArtifact'),
		getDesignStatus: op('legacy.getDesignStatus'),
		getDesignSystem: op('legacy.getDesignSystem'),
		getEditorIdFromUrl: op('legacy.getEditorIdFromUrl'),
		getInspirationDocument: op('legacy.getInspirationDocument'),
		listDesignSystems: op('legacy.listDesignSystems'),
		listVersionHistory: op('legacy.listVersionHistory'),
		publishArtifact: op('legacy.publishArtifact'),
		publishDesignSystem: op('legacy.publishDesignSystem'),
		readArtifactFiles: op('legacy.readArtifactFiles'),
		readDesignSystemFiles: op('legacy.readDesignSystemFiles'),
		readMessageHistory: op('legacy.readMessageHistory'),
		sendPrompt: op('legacy.sendPrompt'),
		writeArtifactFiles: op('legacy.writeArtifactFiles'),
		writeDesignSystemFiles: op('legacy.writeDesignSystemFiles'),
	},
	magicos: {
		ask: op('magicos.ask'),
		listThreads: op('magicos.listThreads'),
	},
	osFiles: {
		create: op('osFiles.create'),
		delete: op('osFiles.delete'),
	},
	projects: {
		check: op('projects.check'),
		create: op('projects.create'),
		done: op('projects.done'),
		guide: op('projects.guide'),
		importClaudeDesign: op('projects.importClaudeDesign'),
		list: op('projects.list'),
		setStatus: op('projects.setStatus'),
	},
	threads: {
		read: op('threads.read'),
		search: op('threads.search'),
	},
} as const;

export const magicpatternsEndpointSchemas = {
	'designs.grep': magicpatternsSchemaEntry('designs.grep'),
	'designs.preview': magicpatternsSchemaEntry('designs.preview'),
	'designs.read': magicpatternsSchemaEntry('designs.read'),
	'designs.readFiles': magicpatternsSchemaEntry('designs.readFiles'),
	'feedback.send': magicpatternsSchemaEntry('feedback.send'),
	'files.copy': magicpatternsSchemaEntry('files.copy'),
	'files.delete': magicpatternsSchemaEntry('files.delete'),
	'files.edit': magicpatternsSchemaEntry('files.edit'),
	'files.glob': magicpatternsSchemaEntry('files.glob'),
	'files.grep': magicpatternsSchemaEntry('files.grep'),
	'files.list': magicpatternsSchemaEntry('files.list'),
	'files.read': magicpatternsSchemaEntry('files.read'),
	'files.runCommand': magicpatternsSchemaEntry('files.runCommand'),
	'files.write': magicpatternsSchemaEntry('files.write'),
	'images.generate': magicpatternsSchemaEntry('images.generate'),
	'legacy.createArtifact': magicpatternsSchemaEntry('legacy.createArtifact'),
	'legacy.createDesign': magicpatternsSchemaEntry('legacy.createDesign'),
	'legacy.createDesignSystem': magicpatternsSchemaEntry(
		'legacy.createDesignSystem',
	),
	'legacy.createSlideDeck': magicpatternsSchemaEntry('legacy.createSlideDeck'),
	'legacy.getArtifact': magicpatternsSchemaEntry('legacy.getArtifact'),
	'legacy.getDesignStatus': magicpatternsSchemaEntry('legacy.getDesignStatus'),
	'legacy.getDesignSystem': magicpatternsSchemaEntry('legacy.getDesignSystem'),
	'legacy.getEditorIdFromUrl': magicpatternsSchemaEntry(
		'legacy.getEditorIdFromUrl',
	),
	'legacy.getInspirationDocument': magicpatternsSchemaEntry(
		'legacy.getInspirationDocument',
	),
	'legacy.listDesignSystems': magicpatternsSchemaEntry(
		'legacy.listDesignSystems',
	),
	'legacy.listVersionHistory': magicpatternsSchemaEntry(
		'legacy.listVersionHistory',
	),
	'legacy.publishArtifact': magicpatternsSchemaEntry('legacy.publishArtifact'),
	'legacy.publishDesignSystem': magicpatternsSchemaEntry(
		'legacy.publishDesignSystem',
	),
	'legacy.readArtifactFiles': magicpatternsSchemaEntry(
		'legacy.readArtifactFiles',
	),
	'legacy.readDesignSystemFiles': magicpatternsSchemaEntry(
		'legacy.readDesignSystemFiles',
	),
	'legacy.readMessageHistory': magicpatternsSchemaEntry(
		'legacy.readMessageHistory',
	),
	'legacy.sendPrompt': magicpatternsSchemaEntry('legacy.sendPrompt'),
	'legacy.writeArtifactFiles': magicpatternsSchemaEntry(
		'legacy.writeArtifactFiles',
	),
	'legacy.writeDesignSystemFiles': magicpatternsSchemaEntry(
		'legacy.writeDesignSystemFiles',
	),
	'magicos.ask': magicpatternsSchemaEntry('magicos.ask'),
	'magicos.listThreads': magicpatternsSchemaEntry('magicos.listThreads'),
	'osFiles.create': magicpatternsSchemaEntry('osFiles.create'),
	'osFiles.delete': magicpatternsSchemaEntry('osFiles.delete'),
	'projects.check': magicpatternsSchemaEntry('projects.check'),
	'projects.create': magicpatternsSchemaEntry('projects.create'),
	'projects.done': magicpatternsSchemaEntry('projects.done'),
	'projects.guide': magicpatternsSchemaEntry('projects.guide'),
	'projects.importClaudeDesign': magicpatternsSchemaEntry(
		'projects.importClaudeDesign',
	),
	'projects.list': magicpatternsSchemaEntry('projects.list'),
	'projects.setStatus': magicpatternsSchemaEntry('projects.setStatus'),
	'threads.read': magicpatternsSchemaEntry('threads.read'),
	'threads.search': magicpatternsSchemaEntry('threads.search'),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof magicpatternsEndpointsNested
>;

// R8: sending feedback, paid generation (MagicOS runs, images, legacy prompts), shell
// commands, deletes and publishing an immutable design-system version are destructive;
// other changes to a project are writes.
export const magicpatternsEndpointMeta = {
	'designs.grep': {
		riskLevel: 'read',
		description: 'Search the files of another Magic Patterns design',
	},
	'designs.preview': {
		riskLevel: 'read',
		description:
			'Take a live screenshot or short GIF of a design as it is on the canvas',
	},
	'designs.read': {
		riskLevel: 'read',
		description:
			'Get the file list and entry preview of another Magic Patterns design',
	},
	'designs.readFiles': {
		riskLevel: 'read',
		description: 'Read files from another Magic Patterns design',
	},
	'feedback.send': {
		riskLevel: 'destructive',
		description: 'Send feedback to the Magic Patterns team',
	},
	'files.copy': {
		riskLevel: 'write',
		description: 'Copy files byte for byte inside a project',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one file inside an OS file',
	},
	'files.edit': {
		riskLevel: 'write',
		description: 'Replace exact text in a file in a project',
	},
	'files.glob': {
		riskLevel: 'read',
		description: 'Find files in an OS file by glob pattern',
	},
	'files.grep': {
		riskLevel: 'read',
		description: 'Search file contents in a project with a regex',
	},
	'files.list': {
		riskLevel: 'read',
		description: "List a project's OS files, or the files inside one OS file",
	},
	'files.read': {
		riskLevel: 'read',
		description: 'Read a file in a project, with line numbers',
	},
	'files.runCommand': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Run a shell command in a project's workspace",
	},
	'files.write': {
		riskLevel: 'write',
		description: 'Create or overwrite a file in a project',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description: 'Generate up to 5 images from a description and get CDN URLs',
	},
	'legacy.createArtifact': {
		riskLevel: 'write',
		description: 'Create a working branch (artifact) of a legacy design',
	},
	'legacy.createDesign': {
		riskLevel: 'destructive',
		description:
			'Create a legacy editor design, optionally generating it from a prompt',
	},
	'legacy.createDesignSystem': {
		riskLevel: 'write',
		description: 'Create a legacy design system',
	},
	'legacy.createSlideDeck': {
		riskLevel: 'destructive',
		description: 'Generate a legacy slide deck from a prompt',
	},
	'legacy.getArtifact': {
		riskLevel: 'read',
		description: "Get a legacy design's active artifact and its files",
	},
	'legacy.getDesignStatus': {
		riskLevel: 'read',
		description: "Get a legacy design's generation status and active artifact",
	},
	'legacy.getDesignSystem': {
		riskLevel: 'read',
		description: 'Get a legacy design system and its files',
	},
	'legacy.getEditorIdFromUrl': {
		riskLevel: 'read',
		description: 'Resolve a legacy Magic Patterns URL to its editor id',
	},
	'legacy.getInspirationDocument': {
		riskLevel: 'read',
		description: 'Read an existing legacy inspiration document',
	},
	'legacy.listDesignSystems': {
		riskLevel: 'read',
		description: 'List the design systems available to legacy editor designs',
	},
	'legacy.listVersionHistory': {
		riskLevel: 'read',
		description: 'List the version history of a legacy design',
	},
	'legacy.publishArtifact': {
		riskLevel: 'write',
		description:
			"Compile a legacy artifact and make it the design's active version",
	},
	'legacy.publishDesignSystem': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Publish a legacy design system as a new immutable version',
	},
	'legacy.readArtifactFiles': {
		riskLevel: 'read',
		description: 'Read source files from a legacy design artifact',
	},
	'legacy.readDesignSystemFiles': {
		riskLevel: 'read',
		description: 'Read source files from a legacy design system',
	},
	'legacy.readMessageHistory': {
		riskLevel: 'read',
		description: 'Read recent chat messages of a legacy design',
	},
	'legacy.sendPrompt': {
		riskLevel: 'destructive',
		description: 'Send a prompt to the AI on a legacy design',
	},
	'legacy.writeArtifactFiles': {
		riskLevel: 'write',
		description: 'Write source files to a legacy design artifact',
	},
	'legacy.writeDesignSystemFiles': {
		riskLevel: 'write',
		description: 'Write source files to a legacy design system',
	},
	'magicos.ask': {
		riskLevel: 'destructive',
		description:
			"Send a prompt to MagicOS, the project's own design agent (spends credits)",
	},
	'magicos.listThreads': {
		riskLevel: 'read',
		description: 'List MagicOS threads in a project and follow their progress',
	},
	'osFiles.create': {
		riskLevel: 'write',
		description:
			'Add a prototype, frame, canvas, slide, document, image or note to a project canvas',
	},
	'osFiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a whole OS file and its placements from a project canvas',
	},
	'projects.check': {
		riskLevel: 'read',
		description:
			"Type-check and build a project's designs and report what is broken",
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new, empty MagicOS project',
	},
	'projects.done': {
		riskLevel: 'write',
		description:
			'Mark the current request finished and get links and pictures of the changed designs',
	},
	'projects.guide': {
		riskLevel: 'read',
		description:
			"Read a project's workflow and conventions before creating or writing in it",
	},
	'projects.importClaudeDesign': {
		riskLevel: 'write',
		description:
			'Import a Claude Design HTML bundle from a public URL as a new prototype',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List the MagicOS projects you can reach, with their ids and your access',
	},
	'projects.setStatus': {
		riskLevel: 'write',
		description:
			'Show the people watching a project what the agent is working on',
	},
	'threads.read': {
		riskLevel: 'read',
		description: 'Read the messages and actions in one project thread',
	},
	'threads.search': {
		riskLevel: 'read',
		description: "Search a project's past conversation threads",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof magicpatternsEndpointsNested
>;
