import { z } from 'zod';
import { boxdApiError } from '../client';
import { defineOperation, machineIdField, regionField } from './shared';

const EntryTypeSchema = z
	.string()
	.describe('"file", "directory", "symlink", or another file type.');

const FileEntrySchema = z.object({
	name: z.string(),
	path: z.string(),
	type: EntryTypeSchema,
	isDir: z.boolean().describe('A directory, or a symlink to one.'),
	size: z.number().describe('Size in bytes.'),
	mode: z.number().describe('Permission bits, e.g. 420 for 0644.'),
	modifiedAt: z.string().nullable(),
	symlinkTarget: z.string().nullable(),
});

type FileEntryLike = {
	name: string;
	path: string;
	type: string;
	isDir: boolean;
	size: number;
	mode: number;
	mtime?: Date | null;
	symlinkTarget?: string | null;
};

function entryToJson(entry: FileEntryLike): z.output<typeof FileEntrySchema> {
	return {
		name: entry.name,
		path: entry.path,
		type: entry.type,
		isDir: entry.isDir,
		size: entry.size,
		mode: entry.mode,
		modifiedAt: entry.mtime ? entry.mtime.toISOString() : null,
		symlinkTarget: entry.symlinkTarget ?? null,
	};
}

const pathField = z
	.string()
	.min(1)
	.describe('Absolute path on the machine, e.g. /home/boxd/app/main.py.');

const encodingField = z
	.enum(['utf8', 'base64'])
	.default('utf8')
	.describe('"utf8" for text, "base64" for binary content.');

// Padded base64: a multiple of four characters, with = only at the end.
// (Checked without a repeated group, which large uploads would overflow.)
function isBase64(content: string): boolean {
	const text = content.replace(/\s/g, '');
	return text.length % 4 === 0 && /^[A-Za-z0-9+/]*={0,2}$/.test(text);
}

const FileInput = z.object({
	machineId: machineIdField,
	path: pathField,
	region: regionField,
});

export const uploadFile = defineOperation({
	group: 'files',
	name: 'upload',
	description:
		'Write a file on a machine, replacing any file at that path. Missing parent directories are created.',
	riskLevel: 'write',
	input: FileInput.extend({
		content: z
			.string()
			.describe('File content: text, or padded base64 with encoding "base64".'),
		encoding: encodingField,
		mode: z
			.number()
			.int()
			.min(0)
			.max(0o7777)
			.optional()
			.describe(
				'Permission bits for the file, e.g. 493 (0755) for a script. A new file gets 420 (0644) by default; an existing file keeps its mode unless this is set.',
			),
	}).refine((input) => input.encoding !== 'base64' || isBase64(input.content), {
		message: 'content is not valid base64.',
	}),
	output: FileEntrySchema,
	run: async (runtime, input) => {
		const data =
			input.encoding === 'base64'
				? new Uint8Array(Buffer.from(input.content, 'base64'))
				: input.content;
		const entry = await runtime.client.machines.fs.write(
			input.machineId,
			input.path,
			data,
			input.mode !== undefined ? { mode: input.mode } : {},
		);
		return entryToJson(entry);
	},
});

export const downloadFile = defineOperation({
	group: 'files',
	name: 'download',
	description:
		'Read a file from a machine, as UTF-8 text or base64 for binary files.',
	riskLevel: 'read',
	input: FileInput.extend({
		encoding: encodingField,
		maxBytes: z
			.number()
			.int()
			.positive()
			.max(20_000_000)
			.default(5_000_000)
			.describe(
				'Fail with 413 instead of returning a file larger than this (default 5000000).',
			),
	}),
	output: z.object({
		path: z.string(),
		encoding: z.enum(['utf8', 'base64']),
		content: z.string(),
		size: z.number(),
	}),
	run: async (runtime, input) => {
		const fs = runtime.client.machines.fs;
		const info = await fs.stat(input.machineId, input.path);
		if (info.size > input.maxBytes) {
			throw boxdApiError(
				'files.download',
				413,
				'FileTooLarge',
				`boxd files.download failed: the file is ${info.size} bytes, more than maxBytes (${input.maxBytes})`,
			);
		}
		// Read one byte past the limit, so a file that grew after the stat
		// still can't come back larger than maxBytes.
		const bytes = Buffer.from(
			await fs.read(input.machineId, input.path, {
				length: input.maxBytes + 1,
			}),
		);
		if (bytes.length > input.maxBytes) {
			throw boxdApiError(
				'files.download',
				413,
				'FileTooLarge',
				`boxd files.download failed: the file is larger than maxBytes (${input.maxBytes})`,
			);
		}
		return {
			path: input.path,
			encoding: input.encoding,
			content:
				input.encoding === 'base64'
					? bytes.toString('base64')
					: bytes.toString('utf8'),
			size: bytes.length,
		};
	},
});

export const listFiles = defineOperation({
	group: 'files',
	name: 'list',
	description: 'List a directory on a machine (not recursive).',
	riskLevel: 'read',
	input: FileInput.extend({
		limit: z
			.number()
			.int()
			.min(1)
			.max(10_000)
			.default(1000)
			.describe('Most entries to return (1-10000, default 1000).'),
	}),
	output: z.object({
		entries: z.array(FileEntrySchema),
		truncated: z
			.boolean()
			.describe('True when the directory has more entries than `limit`.'),
	}),
	run: async (runtime, input) => {
		const entries: z.output<typeof FileEntrySchema>[] = [];
		for await (const entry of runtime.client.machines.fs.listIter(
			input.machineId,
			input.path,
		)) {
			if (entries.length >= input.limit) {
				return { entries, truncated: true };
			}
			entries.push(entryToJson(entry));
		}
		return { entries, truncated: false };
	},
});

export const statFile = defineOperation({
	group: 'files',
	name: 'stat',
	description:
		'Get the type, size, mode and modification time of a path on a machine. 404 if it does not exist.',
	riskLevel: 'read',
	input: FileInput,
	output: FileEntrySchema,
	run: async (runtime, input) =>
		entryToJson(
			await runtime.client.machines.fs.stat(input.machineId, input.path),
		),
});

export const makeDirectory = defineOperation({
	group: 'files',
	name: 'makeDirectory',
	description:
		'Create a directory on a machine, with any missing parents. An existing directory is fine.',
	riskLevel: 'write',
	input: FileInput,
	output: z.object({ path: z.string(), created: z.literal(true) }),
	run: async (runtime, input) => {
		await runtime.client.machines.fs.mkdir(input.machineId, input.path);
		return { path: input.path, created: true as const };
	},
});

export const removeFile = defineOperation({
	group: 'files',
	name: 'remove',
	description:
		'Delete a file, or a directory with `recursive`. 404 if the path does not exist.',
	riskLevel: 'destructive',
	irreversible: true,
	input: FileInput.extend({
		recursive: z
			.boolean()
			.default(false)
			.describe(
				'Delete a directory and everything in it. Without it a directory fails with 400.',
			),
	}),
	output: z.object({ path: z.string(), removed: z.literal(true) }),
	run: async (runtime, input) => {
		await runtime.client.machines.fs.remove(input.machineId, input.path, {
			recursive: input.recursive,
		});
		return { path: input.path, removed: true as const };
	},
});
