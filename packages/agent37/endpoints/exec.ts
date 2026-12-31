import { z } from 'zod';
import { callExec, MAX_REQUEST_MS } from '../client';
import { defineOperation, idField, parseAnswer, userField } from './shared';

export const ExecAnswer = z.object({
	exit_code: z.number(),
	stdout: z.string(),
	stderr: z.string(),
	truncated: z.boolean(),
});

const MAX_WAIT_SECONDS = MAX_REQUEST_MS / 1000;

export const execSandbox = defineOperation({
	group: 'sandboxes',
	name: 'exec',
	description:
		'Run a shell command and get its exit code, stdout and stderr. It wakes a sleeping sandbox.',
	riskLevel: 'destructive',
	input: z.object({
		id: idField,
		command: z
			.string()
			.min(1)
			.refine((c) => !c.includes('\0'), 'A command cannot hold a null byte')
			.describe('Shell line, run with sh -c.'),
		user: userField,
		background: z
			.boolean()
			.default(false)
			.describe(
				'Return the process id at once and let the command run on. Its output is lost unless you send it to a file.',
			),
		timeout_seconds: z
			.number()
			.int()
			.min(1)
			.max(MAX_WAIT_SECONDS)
			.default(MAX_WAIT_SECONDS)
			.describe(
				`How long to wait for the answer (1-${MAX_WAIT_SECONDS}). The command is not stopped after it.`,
			),
	}),
	output: z.object({
		exit_code: z
			.number()
			.nullable()
			.describe('A command that fails is not an error. Null in background.'),
		stdout: z.string().nullable(),
		stderr: z.string().nullable(),
		truncated: z
			.boolean()
			.describe(
				'True when stdout or stderr was over 512 KB and its middle was cut.',
			),
		pid: z.number().nullable().describe('Process id, in background only.'),
	}),
	run: async (key, { id, command, user, background, timeout_seconds }) => {
		const raw = await callExec(
			key,
			id,
			{ command, user, ...(background ? { background } : {}) },
			timeout_seconds * 1000,
		);
		if (!background) return { ...parseAnswer(ExecAnswer, raw), pid: null };
		const { pid } = parseAnswer(z.object({ pid: z.number() }), raw);
		return {
			exit_code: null,
			stdout: null,
			stderr: null,
			truncated: false,
			pid,
		};
	},
});
