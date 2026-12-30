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
		.refine((p) => !/\/\.{0,2}$/.test(p), 'The path must end in a file name')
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

/** Builds the whole file next to its place, checks it and renames it. */
function replaceScript(write: {
	path: string;
	name: string;
	staged: string;
	parts: number;
	decode: string;
	data: Buffer;
}): string {
	const { path, name, staged, parts, decode, data } = write;
	const earlier = Array.from({ length: parts - 1 }, (_, i) => `${staged}/${i}`);
	return [
		'set -e',
		`f=${quote(path)}`,
		// Empty first: the image may have a t of its own.
		't=',
		`trap 'rm -rf "$t" ${parts > 1 ? staged : ''} || :' EXIT`,
		// A link keeps pointing at its file. $() drops newlines at the end of a
		// name, so an x stands behind it.
		'if [ -L "$f" ]; then f=$(readlink -f "$f" && echo x); f=${f%?x}; fi',
		'd="${f%/*}/"',
		`t="$d${name}"`,
		'mkdir -p "$d"',
		'o=',
		'if [ -e "$f" ]; then',
		'[ -f "$f" ]',
		'[ -w "$f" ]',
		// The second form is for a Mac, where the tests run this too.
		`o=$(stat -c '%u:%g %a' "$f" 2>/dev/null || stat -f '%u:%g %Lp' "$f")`,
		'(umask 077; : > "$t")',
		'fi',
		'{',
		...(earlier.length > 0 ? [`cat ${earlier.join(' ')}`] : []),
		decode,
		'} >> "$t"',
		`[ "$(wc -c < "$t")" -eq ${data.length} ]`,
		'if [ -n "$o" ]; then',
		// Only root can give a file to another owner, but a user may keep a group
		// they are in. The new content does not get the setuid and setgid bits.
		'g=${o% *}',
		'chown "$g" "$t" 2>/dev/null || chown ":${g#*:}" "$t" 2>/dev/null || :',
		'chmod "$(printf %o "$((0${o#* } & 0777))")" "$t"',
		'fi',
		'mv -f "$t" "$f"',
	].join('\n');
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
		// The old file stays as it was until all data is there. The parts wait in a
		// private folder. One last command puts the new file together next to the
		// old one and renames it, so a part that runs late can't end up in a file.
		const name = `.agent37-${randomUUID()}`;
		// Its own ending: for a file directly in /tmp the new file waits there too.
		const staged = `/tmp/${name}.parts`;
		const parts = Math.max(1, Math.ceil(data.length / PART_BYTES));
		const send = async (command: string) => {
			const raw = await callExec(key, id, { command, user });
			const { exit_code } = parseAnswer(ExecAnswer, raw);
			if (exit_code !== 0) {
				throw agent37Error({
					status: 422,
					code: 'write_failed',
					message: `the file could not be written (exit code ${exit_code}). Check that the user may write to the file, its folder and /tmp, and that the disk has room`,
				});
			}
		};
		try {
			for (let i = 0; i < parts; i++) {
				const part = data
					.subarray(i * PART_BYTES, (i + 1) * PART_BYTES)
					.toString('base64');
				const decode = `printf %s '${part}' | base64 -d`;
				if (i === parts - 1) {
					await send(
						replaceScript({ path, name, staged, parts, decode, data }),
					);
				} else {
					const folder = i === 0 ? `mkdir -m 700 ${staged} && ` : '';
					await send(
						`${folder}${decode} > ${staged}/${i} || { rm -rf ${staged}; exit 1; }`,
					);
				}
			}
		} catch (error) {
			// A last command that got no answer may still run. It then writes the whole
			// file, or misses its parts and leaves the old one.
			if (parts > 1) {
				const command = `rm -rf ${staged}`;
				await callExec(key, id, { command, user }, 30_000).catch(() => {});
			}
			throw error;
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
			// Opened by itself: a failure in the pipeline below would stay hidden, and
			// for an empty file the size could not tell.
			'exec 3< "$f" || exit 1',
			'echo "$s"',
			// It ends at the size from above, also when the file grows. sh hides a
			// failure in a pipeline, but then the bytes don't add up to that size.
			'head -c "$s" <&3 | base64 | tr -d "\\n"',
		].join('\n');
		const { exit_code, stdout } = parseAnswer(
			ExecAnswer,
			await callExec(key, id, { command, user }),
		);
		if (exit_code === NOT_FOUND) {
			throw agent37Error({
				status: 404,
				code: 'file_not_found',
				message: 'there is no file at that path, or the user may not see it',
			});
		}
		if (exit_code === TOO_LARGE) {
			throw agent37Error({
				status: 413,
				code: 'file_too_large',
				message: `the file is over the limit of ${MAX_FILE_BYTES} bytes. Read a part of it with sandboxes.exec`,
			});
		}
		const [size, body = ''] = stdout.split('\n');
		const data = Buffer.from(body, 'base64');
		if (exit_code !== 0 || !size || data.length !== Number(size)) {
			throw agent37Error({
				status: 422,
				code: 'read_failed',
				message:
					'the file could not be read whole. Check that the user may read it and that no program is changing it',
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
