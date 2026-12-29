import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { agent37Error, callExec } from '../client';
import { ExecAnswer } from './exec';
import { defineOperation, idField, parseAnswer, userField } from './shared';

// No file API works on every template, so files go through exec, as Agent37's
// own guide does it. An answer cuts stdout at 512 KB and base64 adds a third.
export const MAX_FILE_BYTES = 380_000;
// sh -c takes a command as one argument, and Linux allows 128 KB for one.
const PART_BYTES = 90_000;

// Exit codes of the read script. Others come from the shell or its tools.
const NOT_FOUND = 44;
const TOO_LARGE = 45;

const FileInput = z.object({
	id: idField,
	path: z
		.string()
		.regex(/^\/[^\0]*$/, 'Use an absolute path, such as /home/node/notes.txt')
		.max(4096)
		.describe('Absolute path. /home/node is on the disk that is always kept.'),
	encoding: z
		.enum(['utf8', 'base64'])
		.default('utf8')
		.describe('Use base64 for binary files.'),
	user: userField,
});

function quote(value: string): string {
	return `'${value.replaceAll("'", `'\\''`)}'`;
}

export const writeFile = defineOperation({
	group: 'files',
	name: 'write',
	description:
		'Write a file of up to 380,000 bytes. It makes missing folders and replaces a file that exists. It wakes a sleeping sandbox.',
	riskLevel: 'write',
	input: FileInput.extend({
		content: z.string().describe('The whole file, in the given encoding.'),
	}),
	output: z.object({ path: z.string(), bytes: z.number() }),
	run: async (key, { id, path, encoding, user, content }) => {
		if (encoding === 'base64' && !z.base64().safeParse(content).success) {
			throw agent37Error({
				status: 400,
				code: 'invalid_base64',
				message: 'content is not valid base64. Nothing was written',
			});
		}
		const data = Buffer.from(content, encoding);
		if (data.length > MAX_FILE_BYTES) {
			throw agent37Error({
				status: 413,
				code: 'file_too_large',
				message: `the file has ${data.length} bytes and the limit is ${MAX_FILE_BYTES}. Nothing was written`,
			});
		}
		// The parts go to a second file, which takes the place of the first at the
		// end: a write that breaks off leaves the old file as it was. It starts as
		// a copy, to keep the owner and mode. A link keeps pointing at its file.
		const names = [
			`f=${quote(path)}`,
			'[ ! -L "$f" ] || f=$(readlink -f "$f") || exit 1',
			'd="${f%/*}/"',
			`t="$d.agent37-${randomUUID()}"`,
		].join('; ');
		const start = [
			'mkdir -p "$d"',
			'{ [ ! -e "$f" ] || { [ -f "$f" ] && [ -w "$f" ] && cp -p "$f" "$t" && : > "$t"; }; }',
		];
		const parts = Math.max(1, Math.ceil(data.length / PART_BYTES));
		for (let i = 0; i < parts; i++) {
			const part = data.subarray(i * PART_BYTES, (i + 1) * PART_BYTES);
			const steps = [
				...(i === 0 ? start : []),
				`printf %s '${part.toString('base64')}' | base64 -d >> "$t"`,
				...(i === parts - 1 ? ['mv -f "$t" "$f"'] : []),
			];
			const { exit_code } = parseAnswer(
				ExecAnswer,
				await callExec(key, id, {
					command: `${names}; ${steps.join(' && ')} || { rm -f "$t"; exit 1; }`,
					user,
				}).catch(async (error) => {
					// No result, so the parts that were sent before would stay.
					if (i > 0) {
						const command = `${names}; rm -f "$t"`;
						await callExec(key, id, { command, user }, 30_000).catch(() => {});
					}
					throw error;
				}),
			);
			if (exit_code !== 0) {
				throw agent37Error({
					status: 422,
					code: 'write_failed',
					message: `the file could not be written (exit code ${exit_code}). Check that the user may write there and that the disk has room`,
				});
			}
		}
		return { path, bytes: data.length };
	},
});

export const readFile = defineOperation({
	group: 'files',
	name: 'read',
	description:
		'Read a file of up to 380,000 bytes. It wakes a sleeping sandbox.',
	riskLevel: 'read',
	input: FileInput,
	output: z.object({
		path: z.string(),
		content: z.string().describe('The whole file, in the given encoding.'),
		bytes: z.number(),
	}),
	run: async (key, { id, path, encoding, user }) => {
		const command = [
			`f=${quote(path)}`,
			`[ -f "$f" ] || exit ${NOT_FOUND}`,
			's=$(wc -c < "$f") || exit 1',
			`[ "$s" -le ${MAX_FILE_BYTES} ] || exit ${TOO_LARGE}`,
			// Not one pipeline: sh gives only the exit code of its last command.
			'b=$(base64 < "$f") || exit 1',
			`printf %s "$b" | tr -d '\\n'`,
		].join('\n');
		const { exit_code, stdout, truncated } = parseAnswer(
			ExecAnswer,
			await callExec(key, id, { command, user }),
		);
		if (exit_code === NOT_FOUND) {
			throw agent37Error({
				status: 404,
				code: 'file_not_found',
				message: 'there is no file at that path',
			});
		}
		const data = Buffer.from(stdout, 'base64');
		if (exit_code === TOO_LARGE || truncated || data.length > MAX_FILE_BYTES) {
			throw agent37Error({
				status: 413,
				code: 'file_too_large',
				message: `the file is over the limit of ${MAX_FILE_BYTES} bytes. Read a part of it with sandboxes.exec`,
			});
		}
		if (exit_code !== 0) {
			throw agent37Error({
				status: 422,
				code: 'read_failed',
				message: `the file could not be read (exit code ${exit_code})`,
			});
		}
		if (encoding === 'utf8') {
			try {
				const content = new TextDecoder('utf-8', {
					fatal: true,
					ignoreBOM: true,
				}).decode(data);
				return { path, content, bytes: data.length };
			} catch {
				throw agent37Error({
					status: 422,
					code: 'not_utf8',
					message: 'the file is not UTF-8 text. Read it with encoding base64',
				});
			}
		}
		return { path, content: data.toString('base64'), bytes: data.length };
	},
});
