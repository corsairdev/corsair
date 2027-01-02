import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sunoEndpointMeta, sunoEndpointSchemas } from './index';
import type { SunoTool } from './tools';
import { LEFT_OUT, TOOLS, withOurNames } from './tools';

// Suno's own list (see tools.ts for how to read it again).
type Listed = {
	name: string;
	inputSchema: { properties?: Record<string, object>; required?: string[] };
};
const listed = (
	JSON.parse(readFileSync(join(__dirname, 'test-data/tools.json'), 'utf8')) as {
		tools: Listed[];
	}
).tools;

type Operation = keyof typeof sunoEndpointSchemas;
// unknown: zod gives each input its own object type, and an index into 67 of them has
// no common `shape`. All are made with z.object, so each has one.
const shapeOf = (operation: Operation) =>
	(
		sunoEndpointSchemas[operation].input as unknown as {
			shape: Record<string, { safeParse(v: unknown): { success: boolean } }>;
		}
	).shape;

/** Arguments an operation doesn't pass on, and why. */
const NOT_OFFERED: Record<string, string[]> = {
	// Filled in by ChatGPT alone. uploads.* take a file of any kind.
	'audio-upload-create': ['file', 'files'],
	'midi-upload-create': ['file'],
	'visuals-upload-create': ['file', 'files', 'bytes', 'content_type'],
	// Each of these has an operation of its own.
	'audio-download': ['confirm'],
	'image-create': ['dry_run'],
	'video-create': ['dry_run'],
	'sequence-generate': ['dry_run'],
	'playlists-create': ['visibility'],
	// songs.wait takes one song as a list of one.
	'audio-wait': ['id'],
};
const WITH_A_FILE = new Set<string>(['uploads.midi', 'uploads.visual']);

it('has an operation for every tool of Suno but the ones left out', () => {
	expect(listed.map(({ name }) => name).sort()).toEqual(
		[...Object.keys(TOOLS), ...Object.keys(LEFT_OUT)].sort(),
	);
	for (const operation of Object.values(TOOLS))
		expect(Object.keys(sunoEndpointMeta)).toContain(operation);
});

it.each(
	listed.filter(
		({ name }) =>
			name in TOOLS && !WITH_A_FILE.has(TOOLS[name as SunoTool] as string),
	),
)('$name: takes the arguments that Suno does', ({ name, inputSchema }) => {
	const shape = shapeOf(TOOLS[name as SunoTool]);
	const theirs = Object.keys(inputSchema.properties ?? {}).filter(
		(argument) => !NOT_OFFERED[name]?.includes(argument),
	);
	// visuals.get takes id beside ids, which the job card needs.
	const ours = Object.keys(shape).filter(
		(argument) => !(name === 'visuals-wait' && argument === 'id'),
	);
	expect(ours.sort()).toEqual(theirs.sort());
	for (const argument of inputSchema.required ?? [])
		expect([
			argument,
			shape[argument]?.safeParse(undefined).success ?? false,
		]).toEqual([argument, argument === 'idempotency_key']);
});

it('marks what spends credits or others can see, and only that, as destructive', () => {
	const level = (wanted: string) =>
		Object.entries(sunoEndpointMeta)
			.filter(([, { riskLevel }]) => riskLevel === wanted)
			.map(([operation]) => operation);
	expect(level('destructive')).toEqual([
		'songs.create',
		'songs.cover',
		'songs.extend',
		'songs.mashup',
		'songs.settings',
		'songs.unlockDownload',
		'songs.splitStems',
		'songs.toMidi',
		'sounds.create',
		'speech.create',
		'playlists.createPublic',
		'images.create',
		'videos.create',
		'sequences.update',
		'sequences.generate',
	]);
	expect(level('read')).not.toContain('songs.edit');
});

it('names jobs by an operation that exists and takes the id alone', () => {
	for (const meta of Object.values(sunoEndpointMeta)) {
		if (!('job' in meta)) continue;
		const { op, idArg } = meta.job.status;
		expect(
			sunoEndpointSchemas[op].input.safeParse({ [idArg]: 'x' }).success,
		).toBe(true);
	}
});

it("puts our names in Suno's words, the longest match first", () => {
	expect(
		withOurNames('call audio-listen-wait, not audio-listen or my-audio-wait'),
	).toBe('call songs.answer, not songs.ask or my-audio-wait');
});
