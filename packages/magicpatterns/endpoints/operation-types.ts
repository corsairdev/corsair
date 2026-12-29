// Generated from Magic Patterns' MCP tool list (https://mcp.magicpatterns.com/mcp, tools/list);
// magicpatterns-manifest.json is the same contract as JSON. Inputs are the tool input
// schemas as published. Outputs make every field optional and nullable and keep
// unknown fields, matching how the zod output schemas parse.

export type MagicpatternsJsonValue =
	| null
	| boolean
	| number
	| string
	| MagicpatternsJsonValue[]
	| { [key: string]: MagicpatternsJsonValue | undefined };

export const MAGICPATTERNS_OPERATION_IDS = [
	'projects.list',
	'projects.create',
	'projects.guide',
	'projects.check',
	'projects.setStatus',
	'projects.done',
	'projects.importClaudeDesign',
	'osFiles.create',
	'osFiles.delete',
	'files.list',
	'files.read',
	'files.grep',
	'files.glob',
	'files.write',
	'files.edit',
	'files.copy',
	'files.delete',
	'files.runCommand',
	'designs.preview',
	'designs.read',
	'designs.grep',
	'designs.readFiles',
	'images.generate',
	'magicos.ask',
	'magicos.listThreads',
	'threads.search',
	'threads.read',
	'feedback.send',
	'legacy.listDesignSystems',
	'legacy.getEditorIdFromUrl',
	'legacy.getInspirationDocument',
	'legacy.getDesignStatus',
	'legacy.readMessageHistory',
	'legacy.listVersionHistory',
	'legacy.getArtifact',
	'legacy.readArtifactFiles',
	'legacy.getDesignSystem',
	'legacy.readDesignSystemFiles',
	'legacy.createDesign',
	'legacy.createSlideDeck',
	'legacy.sendPrompt',
	'legacy.createArtifact',
	'legacy.writeArtifactFiles',
	'legacy.publishArtifact',
	'legacy.createDesignSystem',
	'legacy.writeDesignSystemFiles',
	'legacy.publishDesignSystem',
] as const;

export type MagicpatternsOperationId =
	(typeof MAGICPATTERNS_OPERATION_IDS)[number];

export type MagicpatternsProjectsListInput = Record<string, never>;

export type MagicpatternsProjectsListOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsCreateInput = {
	/** What to call it. Defaults to "Untitled". */
	name?: string;
};

export type MagicpatternsProjectsCreateOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsGuideInput = {
	/** The id of the project to run against. */
	osId: string;
	/** One part of the guide. Leave it out for the default. */
	topic?:
		| 'variants'
		| 'conventions'
		| 'addressing'
		| 'linking'
		| 'tools'
		| 'collaboration';
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsProjectsGuideOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsCheckInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsProjectsCheckOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsSetStatusInput = {
	/** The id of the project to run against. */
	osId: string;
	/** One short line, in plain language, about what you are doing right now — "rewriting the checkout flow", not "calling edit_file". It is shown to a person, not parsed. */
	summary: string;
	/** The OS file ids this work is about, if you know them up front. Their frames are marked as being worked on. Optional: the files you actually touch are picked up on their own. */
	osFiles?: Array<string>;
	/** True when you are starting on a new request from your user, rather than moving to the next step of the one you are on. Your work is shown on the project grouped by request, and this starts the next group, headed by this summary. */
	newRequest?: boolean;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsProjectsSetStatusOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsDoneInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsProjectsDoneOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsProjectsImportClaudeDesignInput = {
	/** Public HTTPS URL to the design file. Valid for ~1 hour. Fetch it server-side. */
	url: string;
	/** Suggested title for the imported design. */
	title?: string;
	/** Access token for the design file, given separately from url. Pass it through unchanged; never extract one from url or alter url. */
	download_token?: string;
	/** Stable identifier of the design; identical on every re-send. Use it to update an existing import instead of creating a new one. */
	claude_design_project_id?: string;
};

export type MagicpatternsProjectsImportClaudeDesignOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsOsFilesCreateInput = {
	/** The id of the project to run against. */
	osId: string;
	/** What to create. Required unless `copyFrom` is set, in which case the source kind is preserved. */
	kind?:
		| 'canvas'
		| 'prototype'
		| 'frame'
		| 'slide'
		| 'slideDeck'
		| 'markdown'
		| 'json'
		| 'image'
		| 'text-annotation';
	/** A short human label for the canvas, e.g. "Checkout flow". Not a filename. */
	name: string;
	/** The id of the file to make this under in the tree. Optional for anything but a "text-annotation" or a "slide", and any top-level OS file will do: filing is organisation, so it never changes how either builds, except that a prototype plays a frame filed under it, and a slide made under a slide deck is added to the end of `slides` in its `deck.json`, which is what the deck plays, in that order. A slide the deck plays requires the deck as `parent`; one made with no parent is refused. A variant of a slide is a slide too: copy it with `copyFrom` and the variations canvas as `parent`, and it stays a slide and is not added to `slides`. A copy of a slide with no parent is a frame. A deck holds slides only. The deck plays a slide only while that list names it. A canvas as `parent` places the new file on that canvas in the same step, as the next column of the last row it draws, which is what puts it under the canvas: a file is under the canvas that places it, and placed on one canvas only. To show a file on a second canvas, copy it with `copyFrom` and place the copy. Without one, it sits at the top of the tree, which is where work on something new belongs: a file the user mentioned only as context is not a parent, and neither is an option on a canvas for a new canvas or prototype. With `copyFrom`, omit it to file the copy where its source is. */
	parent?: string;
	/** Design or prototype only: the device it is built for. A prototype's frames draw at it. "web" (the default) is a 1280 × 900 desktop page; use "mobile", a 390 × 844 phone screen, when the user asked for a mobile or phone design or app. */
	preset?: 'web' | 'mobile';
	/** Only with `copyFrom` naming a design, to change the layout the copy inherits. No new file takes one: never send it when creating a prototype, frame or anything else. "app" is one screen that fits the viewport, such as a dashboard or an app shell whose regions scroll inside it; its canvas node keeps its preset size. "page" is read top to bottom, such as a landing page or an article; its canvas node grows with the content while you write it, so size nothing with viewport units (`h-screen`, `min-h-screen`, `vh`). */
	layout?: 'app' | 'page';
	/** The id of an existing OS file to copy exactly. Its kind, every file in its bundle, and its layout are preserved; `layout` overrides the last. */
	copyFrom?: string;
	/** Only when copying a prototype in an OS whose guide lays it out as pages: which of its frames come with the copy, by id. Each comes as a copy of its own, filed under the new prototype, and the copy imports it in place of the original, all in the same step. Omit to bring every frame it has; pass just the screens the copy is about to leave the rest out. */
	frames?: Array<string>;
	/** Only for a "canvas" in an OS whose guide lays it out as pages: the page the new one is listed right after among the pages, by its id or the id of a file on it. For a page of options on a prototype, pass that prototype, so the options follow the page the work is on; when a page of options on the same work already follows it, pass that page instead, so they stay in the order made. Omit for a page on something new, which goes last. */
	after?: string;
	/** Only with a canvas as `parent`: where that canvas places the new file, in its own coordinates, as `place()` takes them. Read the canvas first and pass the spot you would otherwise move it to, such as the next column of its options at the gap they keep, so it appears there the moment it is made. Omit to have it placed as the next column of the last row. */
	canvasPlacement?: {
		/** Its placement `id`, short kebab-case and unique within the canvas, e.g. "split-hero". Omit for one made up. */
		id?: string;
		/** Its left edge. */
		x: number;
		/** Its top edge. */
		y: number;
	};
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsOsFilesCreateOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsOsFilesDeleteInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file to remove. */
	osFile: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsOsFilesDeleteOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesListInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of an OS file to look inside. Omit to list the OS files themselves. */
	osFile?: string;
	/** A directory inside `osFile` to list, e.g. "components". Requires `osFile`. Omit to list the whole OS file. */
	path?: string;
	/** Inside an OS file, how many levels deep to show (1 = direct children only); deeper files collapse into their directory. Default: every level. */
	depth?: number;
	/** Case-insensitive regex. Inside an OS file it is applied to each file path relative to `path`, e.g. "\\.css$"; at the OS level, to each OS file id and canvas name. */
	filter?: string;
	/** Skip this many entries, to page through a long listing. Default: 0. */
	offset?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesListOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesReadInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file that holds this file. Omit to read a project file at the OS root, such as "package.json". */
	osFile?: string;
	/** Path within the OS file, e.g. "App.tsx". Omit for a markdown file, which is its one `index.md`, or for an image, which comes back as its pointer with the picture attached. With no `osFile`, a path from the OS root. */
	path?: string;
	/** A file the user attached in chat, by the `upload` path its message listed, e.g. "abc123/pricing.html". Read-only, and not part of the OS. Cannot be combined with `osFile` or `path`. */
	upload?: string;
	/** First line to return, 1-based. Defaults to 1. */
	offset?: number;
	/** Maximum lines to return. Defaults to 1500. */
	limit?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesReadOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesGrepInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A regular expression, in ripgrep syntax. */
	pattern: string;
	/** Restrict the search to one OS file. Omit to search the whole OS. */
	osFile?: string;
	/** Narrow the search inside `osFile`: a directory searches everything under it, a file searches just that file. Requires `osFile`. */
	path?: string;
	/** A file the user attached in chat, by the `upload` path its message listed, e.g. "abc123/pricing.html". Read-only, and not part of the OS. Cannot be combined with `osFile` or `path`. */
	upload?: string;
	/** Only search paths matching this glob, e.g. "*.tsx". */
	glob?: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesGrepOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesGlobInput = {
	/** The id of the project to run against. */
	osId: string;
	/** Glob matched against each file path, e.g. "**∕*.stories.*". */
	pattern: string;
	/** The id of the OS file to look inside. */
	osFile: string;
	/** A directory inside `osFile` to search under, e.g. "sources". Paths come back relative to it. */
	path?: string;
	/** Skip this many matches, to page through a long result. Default: 0. */
	offset?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesGlobOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesWriteInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file to write into. Omit to write a project file at the OS root, such as "package.json". */
	osFile?: string;
	/** Path within the OS file, e.g. "components/Card.tsx". Omit for a markdown file. With no `osFile`, a path from the OS root. */
	path?: string;
	/** The full file contents. */
	content: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesWriteOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesEditInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file that holds this file. Omit to edit a project file at the OS root, such as "package.json". */
	osFile?: string;
	/** Path within the OS file. Omit for a markdown file. With no `osFile`, a path from the OS root. */
	path?: string;
	/** The replacements, applied in order, e.g. [{"old_string":"<h1>Old","new_string":"<h1>New"},{"old_string":"text-red-500","new_string":"text-blue-500"}]. PREFERRED whenever you have more than one change to this file. Write each `old_string` as the file reads; edits must not overlap — an earlier `new_string` must not create or remove a later `old_string`. */
	edits?: Array<{
		/** The exact text to replace. Must be unique in the file unless `replace_all` is set. */
		old_string: string;
		/** The replacement text. */
		new_string: string;
		/** Replace every occurrence instead of requiring a unique match. */
		replace_all?: boolean;
	}>;
	/** The exact text to replace, for a single replacement only. For more than one, use `edits`. */
	old_string?: string;
	/** The replacement text, used with `old_string`. */
	new_string?: string;
	/** With `old_string`: replace every occurrence instead of requiring a unique match. */
	replace_all?: boolean;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesEditOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesCopyInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file to copy into. Omit to copy into project files at the OS root. */
	osFile?: string;
	/** The id of the OS file to copy from. Omit to copy from `osFile` itself, e.g. from its `sources/` into one of its folders. */
	fromOsFile?: string;
	/** The copies, e.g. [{"src":"sources/github/acme-ui/src/Logo.svg","dest":"components/Header/Logo.svg"}]. */
	files: Array<{
		/** Path of the file to copy, inside `fromOsFile`. */
		src: string;
		/** Path to write the copy to, inside `osFile`. */
		dest: string;
	}>;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesCopyOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesDeleteInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the OS file that holds this file. Omit to delete a project file at the OS root. */
	osFile?: string;
	/** Path within the OS file, or from the OS root when `osFile` is omitted. */
	path: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesDeleteOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFilesRunCommandInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The command to run. */
	command: string;
	/** What this command does, in plain words anyone could follow: start with a bare verb, keep it under six words, and leave out commands, flags, file paths and code names, e.g. 'Check the page fits the screen'. The user sees it as the step's label both while it runs and after it finishes, so do not write 'Checks', 'Checking' or 'Checked'. */
	purpose: string;
	/** Run inside this OS file rather than at the OS root. Paths in the command are then relative to it. */
	osFile?: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsFilesRunCommandOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsDesignsPreviewInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The id of the design, prototype, frame or slide deck to look at, as `list_files` lists it. */
	osFile: string;
	/** For a prototype: the id of the frame to open it on, as `start.frame` names one. Omit to open it where it starts. */
	frame?: string;
	/** The props that frame is drawn with, as `start.args` gives them — or, previewing a frame itself, the frame's own props. */
	args?: { [key: string]: MagicpatternsJsonValue };
	/** The window to draw it in: desktop 1280×900 (default), tablet 768×1024, mobile 390×844. */
	viewport?: 'desktop' | 'tablet' | 'mobile';
	/** Shoot the whole page at full size rather than one window of it: up to 18,750px tall at desktop width and 20,000px narrower, less at `density` 2, and the result says how much of a longer page was left out. A page too tall for one legible picture comes back in numbered segments, top to bottom, each attached, plus the whole page joined into one picture for your user. Without it, a page up to half again as tall as the window is zoomed out to fit it, down to 67%, and a longer one shows only its top. Default false. */
	fullPage?: boolean;
	/** 2 for a 2x picture, drawn as a high-density screen draws it: the same layout, twice as many pixels each way, sharper for your user. You are attached a 1x copy, which shows you as much as you would see of the 2x one. Not with `record`. Default 1. */
	density?: 1 | 2;
	/** Show one element rather than the whole screen. Name it by source — `path` and `line` (or `text`) — or, failing that, by a CSS `selector`. */
	element?: {
		/** The OS file whose source `path` is in, when it is not the one being previewed — a frame, say, previewing its prototype. */
		osFile?: string;
		/** The file the element is written in, within that OS file, as `read_file` takes it, e.g. "index.tsx". */
		path?: string;
		/** The 1-based line its opening tag starts on, as `read_file` numbers it. */
		line?: number;
		/** Instead of `line`: a snippet of that file inside the element, e.g. its heading text. The innermost element around its first occurrence is the one meant. */
		text?: string;
		/** Instead of `path`: a CSS selector the element matches on the page. */
		selector?: string;
		/** Which match is meant when several are, from 0 — one item of a list a `.map` draws, say. Default 0. */
		instance?: number;
		/** `crop` (default): just the element and a little around it, with anything inside it that is drawn outside it, such as a tooltip or menu: to show a button with its tooltip, crop to the element holding both, with `interact` hovering over the button. `highlight`: the whole screen with the element outlined. */
		mode?: 'crop' | 'highlight';
	};
	/** Hover over or focus one element before the shot, to show what only appears then: a tooltip, a menu, a hover colour, a focus ring. Never edit the design to force such a state into view. Name it as `element` names one. With `element` too, the crop or outline is of that element in this state: to show a button's tooltip, hover over the button and crop to the element holding both. */
	interact?: {
		/** `hover` (default): the mouse over its middle. `focus`: keyboard focus, as Tab gives it. `click`: one click, to show what it opens — a menu, a dialog, an expanded section, or the next screen of a prototype. */
		action?: 'hover' | 'focus' | 'click';
		/** The OS file whose source `path` is in, when it is not the one being previewed — a frame, say, previewing its prototype. */
		osFile?: string;
		/** The file the element is written in, within that OS file, as `read_file` takes it, e.g. "index.tsx". */
		path?: string;
		/** The 1-based line its opening tag starts on, as `read_file` numbers it. */
		line?: number;
		/** Instead of `line`: a snippet of that file inside the element, e.g. its heading text. The innermost element around its first occurrence is the one meant. */
		text?: string;
		/** Instead of `path`: a CSS selector the element matches on the page. */
		selector?: string;
		/** Which match is meant when several are, from 0 — one item of a list a `.map` draws, say. Default 0. */
		instance?: number;
	};
	/** Use it when what you made or changed is how something moves; for how it looks, take a picture. Record the design moving instead of taking a picture: a short animated GIF that loops, for your user to watch, of its entrance animation from when it has painted, or, with `interact`, of what the hover, focus or click does, or, with `steps`, of a short path through it. With `element` it is cropped to that element, and to everything it shows across the animation, such as a menu it opens. You get its URL, not the animation, and a picture of its last frame to check where it ends up: show your user the animation, by putting it in your reply as a markdown image, ![<name>](<url>): it is an image, not a video, so a markdown image shows it playing. Not with `fullPage`. */
	record?: {
		/** How long to record, 300–5000 (10000 with `steps`). Default 1500, or 10000 with `steps`. It stops sooner once what moved has held still. */
		durationMs?: number;
		/** Frames per second, 5–30. Default 20. */
		fps?: number;
	};
	/** With `record`, instead of `interact`: up to 6 steps played in order on one page while it records, for a short path you are sure of — a few clicks and some typing to show a sign-up step, or moving from one screen of a prototype to the next. Each step waits for what it acts on to be on the page and still, up to 3 seconds. Not for finding out whether something works: a step that cannot be done ends the animation there, and the result says which and why. Open a prototype on the screen the path starts from with `frame`. */
	steps?: Array<{
		/** `click`, `hover` or `focus` an element, named as `element` names one. `type`: click an element, then type `text` into it. `press`: press `key` on whatever has focus. `wait`: let `ms` pass, for something to play out. */
		action: 'click' | 'hover' | 'focus' | 'type' | 'press' | 'wait';
		/** The OS file whose source `path` is in, when it is not the one being previewed — a frame, say, previewing its prototype. */
		osFile?: string;
		/** The file the element is written in, within that OS file, as `read_file` takes it, e.g. "index.tsx". */
		path?: string;
		/** The 1-based line its opening tag starts on, as `read_file` numbers it. */
		line?: number;
		/** For `type`: what to type, up to 80 characters. Also, for any step naming an element by `path`, the snippet that finds it, as for `element`; a `type` step names its element by `line` or `selector`. */
		text?: string;
		/** Instead of `path`: a CSS selector the element matches on the page. */
		selector?: string;
		/** Which match is meant when several are, from 0 — one item of a list a `.map` draws, say. Default 0. */
		instance?: number;
		/** For `press`: the key, as Playwright names it, e.g. "Enter", "Tab", "Escape". */
		key?: string;
		/** For `wait`: how long, 100–2000. */
		ms?: number;
	}>;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsDesignsPreviewOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsDesignsReadInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A Magic Patterns design URL, or a Magic OS file URL (/os/<osId>?file=<fileId>). */
	url?: string;
	/** A Magic Patterns design editor id. */
	editorId?: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsDesignsReadOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsDesignsGrepInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A Magic Patterns design URL, or a Magic OS file URL (/os/<osId>?file=<fileId>). */
	url?: string;
	/** A Magic Patterns design editor id. */
	editorId?: string;
	/** Regex pattern to search for in file contents. */
	query: string;
	/** Optional case-insensitive substring filter for file names. */
	filePattern?: string;
	/** Optional maximum number of matches to return. */
	head_limit?: number;
	/** Optional number of matches to skip. */
	offset?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsDesignsGrepOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsDesignsReadFilesInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A Magic Patterns design URL, or a Magic OS file URL (/os/<osId>?file=<fileId>). */
	url?: string;
	/** A Magic Patterns design editor id. */
	editorId?: string;
	files: Array<{
		/** Exact file name to read. */
		fileName: string;
		/** Optional 1-indexed start line; negative values count from the end. */
		offset?: number;
		/** Optional number of lines to read. */
		limit?: number;
	}>;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsDesignsReadFilesOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsImagesGenerateInput = {
	/** The id of the project to run against. */
	osId: string;
	/** Every image to generate, up to 5, produced concurrently. */
	images: Array<{
		/** A short label for this one, e.g. "hero" or "warm palette". It is how the result is reported back, and the canvas label when `addToCanvas` is set. */
		name: string;
		/** What to draw, described in full. Say the subject, the composition, the lighting and the style — a bare noun gets a stock-photo answer. Do not ask for text in the image; it comes out garbled. */
		prompt: string;
		/** Shape of the output, matched to where it goes: `16:9` for a hero band, `1:1` for a tile or avatar, `9:16` for a phone screen. Defaults to `1:1`. */
		aspectRatio?:
			| '1:1'
			| '1:4'
			| '4:1'
			| '1:8'
			| '8:1'
			| '2:3'
			| '3:2'
			| '3:4'
			| '4:3'
			| '4:5'
			| '5:4'
			| '9:16'
			| '16:9'
			| '21:9';
		/** Pictures to generate from — the id of an image OS file on this canvas, or a Magic Patterns CDN URL. Use for a style to match, a subject to keep, or an image to edit. Omit to generate from the prompt alone. */
		referenceImages?: Array<string>;
	}>;
	/** Also add each image to the canvas as its own image file. For images that are the deliverable. Leave it off for assets a design will reference by URL. */
	addToCanvas?: boolean;
	/** Prototypes layout only: the id of the file to file each image under in the tree, as its own image file — a prototype, or any other top-level OS file. Implies `addToCanvas`. */
	parent?: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsImagesGenerateOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsMagicosAskInput = {
	/** The id of the project to run against. */
	osId: string;
	/** What the user wants, in their words, as they would type it to MagicOS. Include what they said about it; add nothing they did not ask for. Name OS files by their canvas names. */
	message: string;
	/** The thread to continue, from an earlier ask_magicos or list_magicos_threads. Leave it out to start a new thread. */
	threadId?: string;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsMagicosAskOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsMagicosListThreadsInput = {
	/** The id of the project to run against. */
	osId: string;
	/** How many threads to list, from 1 to 20. Defaults to 20. */
	limit?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsMagicosListThreadsOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsThreadsSearchInput = {
	/** The id of the project to run against. */
	osId: string;
	/** A few distinctive words to find. Omit to list the most recent threads. */
	query?: string;
	/** How many threads to return. Defaults to 5, at most 20. */
	limit?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsThreadsSearchOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsThreadsReadInput = {
	/** The id of the project to run against. */
	osId: string;
	/** The thread to read, as search_threads names it. */
	threadId: string;
	/** Read messages older than this one. Pass the "before" value the previous page ended with. */
	before?: string;
	/** How many messages to read. Defaults to 40, at most 100. */
	limit?: number;
	/** A short name for this conversation, which you choose once and pass unchanged on every call in it: a chat id, or any two random words. Without it every conversation you run on this project counts as one writer, so another window's files are treated as yours. */
	conversation?: string;
};

export type MagicpatternsThreadsReadOutput = {
	/** The tool's text reply. Picture and design links are in here. */
	text?: string | null;
	/** Pictures the tool attached, without their bytes; the text gives each one's URL. */
	images?: Array<{
		mimeType?: string | null;
		/** Size of the attached picture in bytes. */
		byteLength?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsFeedbackSendInput = {
	/** The feedback, in plain language. For a problem: what you were trying to do, what you expected, what happened, and any workaround, with the ids or links involved. */
	feedback: string;
	/** "agent" for something you ran into yourself; "user" when relaying what your user said. */
	from: 'agent' | 'user';
	/** What kind of feedback this is. */
	category?: 'bug' | 'confusing' | 'feature_request' | 'praise' | 'other';
	/** The Magic Patterns tool this is about, if any. */
	toolName?: string;
};

export type MagicpatternsFeedbackSendOutput = {
	/** Whether the feedback was sent. */
	ok?: boolean | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyListDesignSystemsInput = Record<string, never>;

export type MagicpatternsLegacyListDesignSystemsOutput = {
	/** The design systems available to the authenticated user. */
	designSystems?: Array<{
		/** The design system ID to pass to legacy_create_design. */
		id?: string | null;
		/** The human-readable name. */
		name?: string | null;
		/** Whether it is a built-in preset (e.g. Base, Shadcn, MUI). */
		isReserved?: boolean | null;
		/** Whether this is the user's currently active design system. */
		isActive?: boolean | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyGetEditorIdFromUrlInput = {
	/** The Magic Patterns URL. Supported formats: - Design: "magicpatterns.com/c/<id>" or "https://www.magicpatterns.com/c/<id>" - Published: "project-<slug>.magicpatterns.app" - Canvas: "magicpatterns.com/s/<canvasId>?nodeIds=<nodeId>" */
	url: string;
};

export type MagicpatternsLegacyGetEditorIdFromUrlOutput = {
	/** The resolved editor ID for use with editor-scoped tools. */
	editorId?: string | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyGetInspirationDocumentInput = {
	/** The Magic Patterns inspiration document id (the <id> in magicpatterns.com/inspiration/<id>). */
	inspirationId: string;
};

export type MagicpatternsLegacyGetInspirationDocumentOutput = {
	/** The inspiration document id. */
	id?: string | null;
	/** Short label for what the concepts explore. */
	title?: string | null;
	/** The original request the concepts explore. */
	userPrompt?: string | null;
	/** 'generating' while concepts are still being produced, else 'ready'/'error'. */
	status?: string | null;
	/** The baseline the variants diverge from, if provided. */
	baseline?: {
		/** The UI surface being explored. */
		focus?: string | null;
		/** The real content the variants render verbatim. */
		sharedCopy?: string | null;
		/** The shared aesthetic every variant honors. */
		baselineStyle?: string | null;
		/** Faithful self-contained HTML recreation of the current UI. */
		html?: string | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	} | null;
	/** The canvas the concepts were authored against (absent = 1280x800 desktop). */
	viewport?: {
		/** Canvas width in px. */
		width?: number | null;
		/** Canvas height in px. */
		height?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	} | null;
	/** The concepts, in order (Concept A = variants[0]). */
	variants?: Array<{
		/** The concept id. */
		id?: string | null;
		/** The concept name. */
		name?: string | null;
		/** One-line description of the design direction. */
		description?: string | null;
		/** Prompt to use when implementing this concept. */
		implementationPrompt?: string | null;
		/** The concept's self-contained HTML (empty/partial until status is 'ready'). */
		html?: string | null;
		/** Only use a concept once its status is 'ready'. */
		status?: string | null;
		/** Error details when status is 'error'. */
		errorMessage?: string | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyGetDesignStatusInput = {
	/** The editor ID from legacy_create_design or legacy_get_editor_id_from_url. */
	editorId: string;
};

export type MagicpatternsLegacyGetDesignStatusOutput = {
	/** True if AI generation is still in progress — wait 60 seconds and poll again. */
	isGenerating?: boolean | null;
	/** The current active artifact ID, or null if none. */
	activeArtifactId?: string | null;
	/** File names in the active artifact. */
	availableFiles?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyReadMessageHistoryInput = {
	/** The editor ID of the design. */
	editorId: string;
	/** Number of recent items to skip (for pagination). Defaults to 0 (most recent). */
	skip?: number;
};

export type MagicpatternsLegacyReadMessageHistoryOutput = {
	/** The recent chat items. */
	items?: Array<{
		/** The chat item id. */
		id?: string | null;
		/** Who produced the item (e.g. user, assistant). */
		role?: string | null;
		/** The app the item came from, if any. */
		app?: string | null;
		/** The item content (code contents omitted). */
		content?: Array<MagicpatternsJsonValue> | null;
		/** Creation timestamp (ms since epoch). */
		timeCreated?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	/** Whether older items exist (paginate with skip). */
	hasMore?: boolean | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyListVersionHistoryInput = {
	/** The editor ID of the design. */
	editorId: string;
	/** Number of recent versions to skip (for pagination). Defaults to 0 (most recent). */
	skip?: number;
};

export type MagicpatternsLegacyListVersionHistoryOutput = {
	/** The most recent versions, newest first. */
	versions?: Array<{
		/** The artifact ID for this version. */
		artifactId?: string | null;
		/** The version label. */
		versionLabel?: string | null;
		/** The version title. */
		title?: string | null;
		/** What changed in this version, if whoever shipped it said. */
		description?: string | null;
		/** Creation timestamp (ms since epoch). */
		timeCreated?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	/** Whether older versions exist (paginate with skip). */
	hasMore?: boolean | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyGetArtifactInput = {
	/** The editor ID of the design. */
	editorId: string;
};

export type MagicpatternsLegacyGetArtifactOutput = {
	/** The active artifact ID. */
	artifactId?: string | null;
	/** File names in the active artifact. */
	files?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyReadArtifactFilesInput = {
	/** The artifact ID to read files from. */
	artifactId: string;
	/** Array of file names/paths to read. */
	fileNames: Array<string>;
};

export type MagicpatternsLegacyReadArtifactFilesOutput = {
	/** The requested files with their contents. */
	files?: Array<{
		/** The file name/path. */
		name?: string | null;
		/** The full file contents. */
		content?: string | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyGetDesignSystemInput = {
	/** The design system ID (ds-...). Use legacy_list_design_systems to discover available design systems. */
	designSystemId: string;
};

export type MagicpatternsLegacyGetDesignSystemOutput = {
	/** The design system ID (ds-...). */
	designSystemId?: string | null;
	/** The design system name. */
	name?: string | null;
	/** The current active artifact. Pass as baseArtifactId to legacy_write_design_system_files to detect drift. */
	artifactId?: string | null;
	/** The persisted file names. */
	files?: Array<string> | null;
	/** Whether the active artifact differs from the latest published version. */
	hasUnpublishedChanges?: boolean | null;
	/** Pointer to the design_system_authoring_guide prompt. */
	guide?: string | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyReadDesignSystemFilesInput = {
	/** The design system ID (ds-...). */
	designSystemId: string;
	/** Array of file names/paths to read (as listed by legacy_get_design_system). */
	fileNames: Array<string>;
};

export type MagicpatternsLegacyReadDesignSystemFilesOutput = {
	/** The requested files with their contents. */
	files?: Array<{
		/** The file name/path. */
		name?: string | null;
		/** The full file contents. */
		content?: string | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	}> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyCreateDesignInput = {
	/** Optional name for the design. Defaults to "Untitled". */
	name?: string;
	/** Optional natural language prompt for AI generation. If omitted, a blank design with scaffold files is created instantly. */
	prompt?: string;
	/** Optional image URLs as visual references (only used with prompt). */
	imageUrls?: Array<string>;
	/** Optional design system ID. Use legacy_list_design_systems to discover IDs. */
	designSystemId?: string;
	/** Optional design system name (e.g. "Shadcn", "MUI"). Resolved case-insensitively. designSystemId takes precedence if both provided. */
	designSystem?: string;
	/** Optional editor ID of an existing design to use as a template. The design will be forked first, then any prompt is applied to the fork. Get the ID from the design URL (magicpatterns.com/c/<id>) or via legacy_get_editor_id_from_url. */
	templateId?: string;
};

export type MagicpatternsLegacyCreateDesignOutput = {
	/** The editor ID — pass to legacy_get_design_status, legacy_send_prompt, and other editor-scoped tools. */
	editorId?: string | null;
	/** URL of the design editor. */
	editorUrl?: string | null;
	/** URL of the live preview, if available. */
	previewUrl?: string | null;
	/** The active artifact ID, or null if none yet. */
	activeArtifactId?: string | null;
	/** File names in the active artifact. */
	availableFiles?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyCreateSlideDeckInput = {
	/** Natural language description of the slide deck to generate (e.g. "A 10-slide startup pitch deck for a fintech company"). */
	prompt: string;
	/** Optional name for the slide deck. Defaults to "Untitled". */
	name?: string;
	/** Optional image URLs as visual references. */
	imageUrls?: Array<string>;
	/** Optional design system ID. Use legacy_list_design_systems to discover IDs. */
	designSystemId?: string;
	/** Optional design system name (e.g. "Shadcn", "MUI"). Resolved case-insensitively. designSystemId takes precedence if both provided. */
	designSystem?: string;
};

export type MagicpatternsLegacyCreateSlideDeckOutput = {
	/** The editor ID — pass to legacy_get_design_status, legacy_send_prompt, and other editor-scoped tools. */
	editorId?: string | null;
	/** URL of the deck editor. */
	editorUrl?: string | null;
	/** URL of the live preview, if available. */
	previewUrl?: string | null;
	/** The active artifact ID, or null if none yet. */
	activeArtifactId?: string | null;
	/** File names in the active artifact. */
	availableFiles?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacySendPromptInput = {
	/** The editor ID of the design to update. */
	editorId: string;
	/** A natural language description of what to create or change. */
	prompt: string;
};

export type MagicpatternsLegacySendPromptOutput = {
	/** The ID of the kicked-off generation request. */
	requestId?: string | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyCreateArtifactInput = {
	/** The artifact ID to clone from (typically the active artifact from legacy_get_artifact or legacy_get_design_status). */
	artifactId: string;
	/** A short title for this version, phrased as the change you are about to make (e.g. "Swap hero CTA to solid variant"). Shown in the design timeline and the versions dropdown, so keep it to a few words. */
	name: string;
	/** Optional longer note on what you are about to change and why, shown above the version in chat. Prefer describing what actually shipped via legacy_publish_artifact instead — use this for a session that may not reach publish. */
	description?: string;
};

export type MagicpatternsLegacyCreateArtifactOutput = {
	/** The new artifact ID. */
	artifactId?: string | null;
	/** File names in the new artifact. */
	files?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyWriteArtifactFilesInput = {
	/** The artifact ID to write files to. */
	artifactId: string;
	/** Array of files to write */
	files: Array<{
		/** The file name/path (e.g. "App.tsx", "utils/helpers.ts") */
		fileName: string;
		/** The full file contents to write */
		content: string;
	}>;
};

export type MagicpatternsLegacyWriteArtifactFilesOutput = {
	/** All file names now in the artifact. */
	files?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyPublishArtifactInput = {
	/** The artifact ID to compile and publish. */
	artifactId: string;
	/** The editor ID of the design this artifact belongs to. */
	editorId: string;
	/** A summary of what changed in this version, written like a commit message — a sentence or two, in the past tense, describing what actually shipped (e.g. "Swapped the hero CTA to the solid Button variant and dropped the legacy grid"). Always provide this: collaborators open the design without having seen your session, and this is the only prose explaining what you did. */
	description?: string;
};

export type MagicpatternsLegacyPublishArtifactOutput = {
	/** The new published artifact ID. */
	artifactId?: string | null;
	/** The file names that were compiled. */
	compiledFiles?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyCreateDesignSystemInput = {
	/** The name of the new design system. */
	name: string;
	/** Optional logo URL. Defaults to a placeholder. */
	logo?: string;
};

export type MagicpatternsLegacyCreateDesignSystemOutput = {
	/** The new design system ID (ds-...). */
	designSystemId?: string | null;
	/** The design system name. */
	name?: string | null;
	/** URL of the design system editor. */
	editorUrl?: string | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyWriteDesignSystemFilesInput = {
	/** The design system ID (ds-...). */
	designSystemId: string;
	/** Array of files to create or overwrite. */
	files: Array<{
		/** The file path, e.g. "components/Button/index.tsx", "index.css", "rules/setup.md". */
		fileName: string;
		/** The full file contents to write. */
		content: string;
	}>;
	/** The artifactId from legacy_get_design_system. If the active artifact has since changed, the write is rejected (409) so you can re-read. */
	baseArtifactId?: string;
};

export type MagicpatternsLegacyWriteDesignSystemFilesOutput = {
	/** The new active artifact ID after the write. */
	artifactId?: string | null;
	/** All file names now in the design system. */
	files?: Array<string> | null;
	/** Non-blocking validation errors — fix before legacy_publish_design_system. */
	validationErrors?: Array<string> | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsLegacyPublishDesignSystemInput = {
	/** The design system ID (ds-...). */
	designSystemId: string;
};

export type MagicpatternsLegacyPublishDesignSystemOutput = {
	/** The newly published version. */
	version?: {
		/** Major version (bumped on breaking changes). */
		major?: number | null;
		/** Minor version. */
		minor?: number | null;
		[key: string]: MagicpatternsJsonValue | undefined;
	} | null;
	/** Whether the new version is backwards-compatible with the previously published version. */
	isBackwardsCompatible?: boolean | null;
	/** Explanation when the change is breaking. */
	reason?: string | null;
	[key: string]: MagicpatternsJsonValue | undefined;
};

export type MagicpatternsOperationInputs = {
	'projects.list': MagicpatternsProjectsListInput;
	'projects.create': MagicpatternsProjectsCreateInput;
	'projects.guide': MagicpatternsProjectsGuideInput;
	'projects.check': MagicpatternsProjectsCheckInput;
	'projects.setStatus': MagicpatternsProjectsSetStatusInput;
	'projects.done': MagicpatternsProjectsDoneInput;
	'projects.importClaudeDesign': MagicpatternsProjectsImportClaudeDesignInput;
	'osFiles.create': MagicpatternsOsFilesCreateInput;
	'osFiles.delete': MagicpatternsOsFilesDeleteInput;
	'files.list': MagicpatternsFilesListInput;
	'files.read': MagicpatternsFilesReadInput;
	'files.grep': MagicpatternsFilesGrepInput;
	'files.glob': MagicpatternsFilesGlobInput;
	'files.write': MagicpatternsFilesWriteInput;
	'files.edit': MagicpatternsFilesEditInput;
	'files.copy': MagicpatternsFilesCopyInput;
	'files.delete': MagicpatternsFilesDeleteInput;
	'files.runCommand': MagicpatternsFilesRunCommandInput;
	'designs.preview': MagicpatternsDesignsPreviewInput;
	'designs.read': MagicpatternsDesignsReadInput;
	'designs.grep': MagicpatternsDesignsGrepInput;
	'designs.readFiles': MagicpatternsDesignsReadFilesInput;
	'images.generate': MagicpatternsImagesGenerateInput;
	'magicos.ask': MagicpatternsMagicosAskInput;
	'magicos.listThreads': MagicpatternsMagicosListThreadsInput;
	'threads.search': MagicpatternsThreadsSearchInput;
	'threads.read': MagicpatternsThreadsReadInput;
	'feedback.send': MagicpatternsFeedbackSendInput;
	'legacy.listDesignSystems': MagicpatternsLegacyListDesignSystemsInput;
	'legacy.getEditorIdFromUrl': MagicpatternsLegacyGetEditorIdFromUrlInput;
	'legacy.getInspirationDocument': MagicpatternsLegacyGetInspirationDocumentInput;
	'legacy.getDesignStatus': MagicpatternsLegacyGetDesignStatusInput;
	'legacy.readMessageHistory': MagicpatternsLegacyReadMessageHistoryInput;
	'legacy.listVersionHistory': MagicpatternsLegacyListVersionHistoryInput;
	'legacy.getArtifact': MagicpatternsLegacyGetArtifactInput;
	'legacy.readArtifactFiles': MagicpatternsLegacyReadArtifactFilesInput;
	'legacy.getDesignSystem': MagicpatternsLegacyGetDesignSystemInput;
	'legacy.readDesignSystemFiles': MagicpatternsLegacyReadDesignSystemFilesInput;
	'legacy.createDesign': MagicpatternsLegacyCreateDesignInput;
	'legacy.createSlideDeck': MagicpatternsLegacyCreateSlideDeckInput;
	'legacy.sendPrompt': MagicpatternsLegacySendPromptInput;
	'legacy.createArtifact': MagicpatternsLegacyCreateArtifactInput;
	'legacy.writeArtifactFiles': MagicpatternsLegacyWriteArtifactFilesInput;
	'legacy.publishArtifact': MagicpatternsLegacyPublishArtifactInput;
	'legacy.createDesignSystem': MagicpatternsLegacyCreateDesignSystemInput;
	'legacy.writeDesignSystemFiles': MagicpatternsLegacyWriteDesignSystemFilesInput;
	'legacy.publishDesignSystem': MagicpatternsLegacyPublishDesignSystemInput;
};

export type MagicpatternsOperationOutputs = {
	'projects.list': MagicpatternsProjectsListOutput;
	'projects.create': MagicpatternsProjectsCreateOutput;
	'projects.guide': MagicpatternsProjectsGuideOutput;
	'projects.check': MagicpatternsProjectsCheckOutput;
	'projects.setStatus': MagicpatternsProjectsSetStatusOutput;
	'projects.done': MagicpatternsProjectsDoneOutput;
	'projects.importClaudeDesign': MagicpatternsProjectsImportClaudeDesignOutput;
	'osFiles.create': MagicpatternsOsFilesCreateOutput;
	'osFiles.delete': MagicpatternsOsFilesDeleteOutput;
	'files.list': MagicpatternsFilesListOutput;
	'files.read': MagicpatternsFilesReadOutput;
	'files.grep': MagicpatternsFilesGrepOutput;
	'files.glob': MagicpatternsFilesGlobOutput;
	'files.write': MagicpatternsFilesWriteOutput;
	'files.edit': MagicpatternsFilesEditOutput;
	'files.copy': MagicpatternsFilesCopyOutput;
	'files.delete': MagicpatternsFilesDeleteOutput;
	'files.runCommand': MagicpatternsFilesRunCommandOutput;
	'designs.preview': MagicpatternsDesignsPreviewOutput;
	'designs.read': MagicpatternsDesignsReadOutput;
	'designs.grep': MagicpatternsDesignsGrepOutput;
	'designs.readFiles': MagicpatternsDesignsReadFilesOutput;
	'images.generate': MagicpatternsImagesGenerateOutput;
	'magicos.ask': MagicpatternsMagicosAskOutput;
	'magicos.listThreads': MagicpatternsMagicosListThreadsOutput;
	'threads.search': MagicpatternsThreadsSearchOutput;
	'threads.read': MagicpatternsThreadsReadOutput;
	'feedback.send': MagicpatternsFeedbackSendOutput;
	'legacy.listDesignSystems': MagicpatternsLegacyListDesignSystemsOutput;
	'legacy.getEditorIdFromUrl': MagicpatternsLegacyGetEditorIdFromUrlOutput;
	'legacy.getInspirationDocument': MagicpatternsLegacyGetInspirationDocumentOutput;
	'legacy.getDesignStatus': MagicpatternsLegacyGetDesignStatusOutput;
	'legacy.readMessageHistory': MagicpatternsLegacyReadMessageHistoryOutput;
	'legacy.listVersionHistory': MagicpatternsLegacyListVersionHistoryOutput;
	'legacy.getArtifact': MagicpatternsLegacyGetArtifactOutput;
	'legacy.readArtifactFiles': MagicpatternsLegacyReadArtifactFilesOutput;
	'legacy.getDesignSystem': MagicpatternsLegacyGetDesignSystemOutput;
	'legacy.readDesignSystemFiles': MagicpatternsLegacyReadDesignSystemFilesOutput;
	'legacy.createDesign': MagicpatternsLegacyCreateDesignOutput;
	'legacy.createSlideDeck': MagicpatternsLegacyCreateSlideDeckOutput;
	'legacy.sendPrompt': MagicpatternsLegacySendPromptOutput;
	'legacy.createArtifact': MagicpatternsLegacyCreateArtifactOutput;
	'legacy.writeArtifactFiles': MagicpatternsLegacyWriteArtifactFilesOutput;
	'legacy.publishArtifact': MagicpatternsLegacyPublishArtifactOutput;
	'legacy.createDesignSystem': MagicpatternsLegacyCreateDesignSystemOutput;
	'legacy.writeDesignSystemFiles': MagicpatternsLegacyWriteDesignSystemFilesOutput;
	'legacy.publishDesignSystem': MagicpatternsLegacyPublishDesignSystemOutput;
};
