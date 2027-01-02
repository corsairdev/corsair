import { randomUUID } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import type { FileInput, ResolvedFile } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Change, SunoReply, SunoResult } from '../client';
import {
	callSuno,
	isObject,
	refused,
	SunoUnconfirmedError,
	sendFile,
	waitForSuno,
} from '../client';
import type { SunoContext, SunoEndpoints } from '../index';
import type { SunoTool } from '../tools';
import { refusals } from './reply';
import type {
	SunoEndpointInputs,
	SunoEndpointOutputs,
	SunoOperation,
} from './types';
import { SunoEndpointInputSchemas, SunoEndpointOutputSchemas } from './types';

// unknown in this file: replies of Suno's server. `operation` checks each one
// against its output schema before it returns it.
type Args = Record<string, unknown>;

type Suno = {
	call(tool: SunoTool, args?: Args, change?: Change): Promise<SunoReply>;
	/** With the pictures that came beside the answer. */
	result(tool: SunoTool, args: Args): Promise<SunoResult>;
	/** Nothing when it isn't finished in time. */
	wait(tool: SunoTool, args: Args): Promise<SunoReply | undefined>;
};

function operation<K extends SunoOperation>(
	name: K,
	run: (suno: Suno, input: SunoEndpointInputs[K]) => Promise<SunoReply>,
): SunoEndpoints[K] {
	const endpoint = async (
		ctx: SunoContext,
		raw: SunoEndpointInputs[K],
	): Promise<SunoEndpointOutputs[K]> => {
		const input = SunoEndpointInputSchemas[name].parse(
			raw ?? {},
		) as SunoEndpointInputs[K];
		let sent: Change | undefined;
		const suno: Suno = {
			async call(tool, args = {}, change) {
				sent = change;
				return (await callSuno(ctx.key, tool, args, change)).reply;
			},
			result: (tool, args) => callSuno(ctx.key, tool, args),
			wait: (tool, args) => waitForSuno(ctx.key, tool, args),
		};
		const reply = await run(suno, input);
		const lacks = refusals(SunoEndpointOutputSchemas[name], reply);
		if (lacks.length > 0)
			// A change that went out is not reported as failed: it may be in place.
			throw sent
				? new SunoUnconfirmedError(sent)
				: refused(502, `Suno's answer had no ${lacks.join(', ')}.`);
		const { limit } = input as { limit?: number };
		// Event history keeps what was called, and none of the user's words or songs.
		await logEventFromContext(
			ctx,
			`suno.${name}`,
			limit === undefined ? {} : { limit },
			'completed',
		);
		// Safe: the reply has every part its output schema requires.
		return reply as SunoEndpointOutputs[K];
	};
	return endpoint as SunoEndpoints[K];
}

/** An operation that is one read of one tool, with the same arguments. */
const reads = <K extends SunoOperation>(name: K, tool: SunoTool) =>
	operation(name, (suno, input) => suno.call(tool, input as Args));

/** One change with one tool. `lookAt` is where its outcome can be seen. */
const changes = <K extends SunoOperation>(
	name: K,
	tool: SunoTool,
	lookAt: string,
) =>
	operation(name, (suno, input) => suno.call(tool, input as Args, { lookAt }));

/**
 * Something new. Suno makes it once for each key, so a call whose answer got lost
 * can be repeated with the key that the error names.
 */
const makes = <K extends SunoOperation>(name: K, tool: SunoTool) =>
	operation(name, (suno, input) => {
		const { idempotency_key = randomUUID(), ...rest } = input as Args;
		const key = String(idempotency_key);
		return suno.call(tool, { ...rest, idempotency_key: key }, { key });
	});

/** The price of a run, which Suno gives for the same arguments without starting it. */
const quotes = <K extends SunoOperation>(name: K, tool: SunoTool) =>
	operation(name, async (suno, input) => {
		const reply = await suno.call(tool, {
			...(input as Args),
			idempotency_key: randomUUID(),
			dry_run: true,
		});
		// Anything else would mean that Suno started it.
		if (reply.dry_run !== true)
			throw refused(502, "Suno's answer wasn't a price. See visuals.list.");
		return reply;
	});

// ── Account ─────────────────────────────────────────────────────────────────

export const accountMe = reads('account.me', 'account-me');
export const accountUsage = reads('account.usage', 'account-usage');
export const accountCosts = reads('account.costs', 'audio-costs');
export const accountUpgrade = reads('account.upgrade', 'account-upgrade');

// ── Songs ───────────────────────────────────────────────────────────────────

export const songsCreate = makes('songs.create', 'audio-create');
export const songsCover = makes('songs.cover', 'audio-covers-create');
export const songsExtend = makes('songs.extend', 'audio-extensions-create');
export const songsMashup = makes('songs.mashup', 'audio-mashups-create');
export const songsJoin = makes('songs.join', 'audio-full-song');
export const songsGet = reads('songs.get', 'audio-retrieve');

export const songsWait = operation(
	'songs.wait',
	async (suno, { ids, until }) => {
		const reply = await suno.wait('audio-wait', {
			ids,
			...(until ? { until } : {}),
		});
		if (!reply) return { done: false, songs: ids.map((id) => ({ id })) };
		const songs = (Array.isArray(reply.clips) ? reply.clips : [reply]).filter(
			isObject,
		);
		if (!ids.every((id) => songs.some((song) => song.id === id)))
			throw refused(
				502,
				"Suno's answer left out a song. Look at each with songs.get.",
			);
		const ended = ['complete', 'error'];
		if (until !== 'complete') ended.push('streaming');
		return {
			// One that Suno couldn't read has an error and no status.
			done: songs.every((song) =>
				ended.includes(String(song.status ?? 'error')),
			),
			songs,
		};
	},
);

export const songsEdit = changes('songs.edit', 'audio-edit', 'songs.get');
/**
 * Suno sets can_remix first and can then refuse to publish. Sent one by one, it is
 * known which of them is in place, and a refusal never hides a change that was made.
 */
export const songsSettings = operation(
	'songs.settings',
	async (suno, { id, can_remix, visibility }) => {
		const lookAt = 'library.list';
		const set = async (setting: Args, done?: string) => {
			const change = { lookAt, ...(done ? { done } : {}) };
			const reply = await suno.call(
				'audio-settings',
				{ id, ...setting },
				change,
			);
			// Each answer confirms its own setting. Merged, one could pass for the other.
			if (refusals(SunoEndpointOutputSchemas['songs.settings'], reply).length)
				throw new SunoUnconfirmedError(change);
			return reply;
		};
		if (visibility === undefined)
			return set(can_remix === undefined ? {} : { can_remix });
		if (can_remix === undefined) return set({ visibility });
		const remix = await set({ can_remix });
		try {
			return {
				...remix,
				...(await set({ visibility }, 'can_remix was changed.')),
			};
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			throw new SunoUnconfirmedError(
				{ lookAt, done: 'can_remix was changed, and visibility was not.' },
				// True of the second call alone, and here it would deny the first.
				error.message.replace(' Nothing was done.', ''),
			);
		}
	},
);
export const songsLike = changes('songs.like', 'audio-like', 'library.liked');
export const songsUnlike = changes(
	'songs.unlike',
	'audio-unlike',
	'library.liked',
);

export const songsDownload = operation(
	'songs.download',
	async (suno, { format = 'mp3', id }) => {
		const reply = await suno.wait('audio-download', { id, format });
		if (!reply) return { status: 'processing', format };
		// Suno's own message names an argument that only songs.unlockDownload has.
		return reply.status === 'requires_credit'
			? {
					...reply,
					message:
						'This song is not unlocked yet. Ask the user first: songs.unlockDownload spends one download credit for it.',
				}
			: reply;
	},
);

// Once a song is unlocked, its download costs nothing more: so that is what to look at.
export const songsUnlockDownload = operation(
	'songs.unlockDownload',
	(suno, { format = 'mp3', id }) =>
		suno.call(
			'audio-download',
			{ id, format, confirm: true },
			{ lookAt: 'songs.download' },
		),
);

export const songsAnalysis = reads('songs.analysis', 'audio-analysis');
export const songsLyricsTiming = reads(
	'songs.lyricsTiming',
	'audio-lyrics-alignment',
);
export const songsAsk = reads('songs.ask', 'audio-listen');

export const songsAnswer = operation(
	'songs.answer',
	async (suno, { id }) =>
		(await suno.wait('audio-listen-wait', { id })) ?? {
			id,
			status: 'processing',
		},
);

export const songsSplitStems = makes('songs.splitStems', 'audio-stems-create');
export const songsGetStems = reads('songs.getStems', 'audio-stems-retrieve');
// Suno charges a song once and then serves the file for free, so a call without an
// answer can simply be repeated.
export const songsToMidi = reads('songs.toMidi', 'audio-midi');

export const soundsCreate = makes('sounds.create', 'sounds-create');
export const speechCreate = makes('speech.create', 'speech-create');

// ── Uploads ─────────────────────────────────────────────────────────────────

const MB = 1024 * 1024;

/** The user's file. When it can't be read nothing was sent, which a 4xx says. */
async function open(
	file: FileInput,
	maxBytes: number,
	fallbackName: string,
): Promise<ResolvedFile> {
	try {
		return await resolveFileInput(file, { maxBytes, fallbackName });
	} catch (error) {
		throw refused(
			400,
			error instanceof Error ? error.message : 'The file could not be read.',
		);
	}
}

/** A step before the file is in place. When it fails nothing was added, which a 4xx says. */
async function prepare(step: Promise<SunoReply>): Promise<SunoReply> {
	try {
		return await step;
	} catch (error) {
		if (error instanceof ApiError && error.status >= 500)
			throw refused(424, `${error.message} Nothing was added.`);
		throw error;
	}
}

/** The form that Suno's storage takes: its own fields first, and the file last. */
function form(fields: unknown, file: File): FormData {
	const body = new FormData();
	for (const [name, value] of Object.entries(isObject(fields) ? fields : {}))
		body.append(name, String(value));
	body.append('file', file);
	return body;
}

export const uploadsAudio = operation(
	'uploads.audio',
	async (suno, { file, title }) => {
		const opened = await open(file, 90 * MB, 'Upload');
		const named = title ?? opened.filename.replace(/\.[a-z0-9]{2,4}$/i, '');
		const { id, upload_url } = await prepare(
			suno.call('audio-upload-create', { title: named.slice(0, 256) }),
		);
		await sendFile(upload_url, {
			method: 'PUT',
			body: new Uint8Array(opened.bytes),
		});
		return suno.call(
			'audio-upload-complete',
			{ id },
			{ lookAt: 'library.list' },
		);
	},
);

export const uploadsAudioLink = reads(
	'uploads.audioLink',
	'audio-upload-create',
);
export const uploadsCompleteAudio = changes(
	'uploads.completeAudio',
	'audio-upload-complete',
	'library.list',
);

export const uploadsMidi = operation('uploads.midi', async (suno, { file }) => {
	const opened = await open(file, 256 * 1024, 'score.mid');
	const { midi_upload_id, upload_url, upload_fields } = await prepare(
		suno.call('midi-upload-create'),
	);
	await sendFile(upload_url, {
		method: 'POST',
		body: form(upload_fields, opened.file),
	});
	// Finishing twice gives the same answer, so this is no change to look up.
	return suno.call('midi-upload-complete', { id: midi_upload_id });
});

const VISUAL_TYPES: Record<string, string> = {
	jpg: 'image/jpeg',
	jpeg: 'image/jpeg',
	png: 'image/png',
	webp: 'image/webp',
	bmp: 'image/bmp',
	mp4: 'video/mp4',
	mov: 'video/quicktime',
	webm: 'video/webm',
	avi: 'video/x-msvideo',
	mkv: 'video/x-matroska',
	wmv: 'video/x-ms-wmv',
};

export const uploadsVisual = operation(
	'uploads.visual',
	async (suno, { file }) => {
		const opened = await open(file, 90 * MB, 'upload');
		const stated = opened.contentType.split(';')[0]?.trim().toLowerCase() ?? '';
		const ending = opened.filename.split('.').pop()?.toLowerCase() ?? '';
		const content_type = Object.values(VISUAL_TYPES).includes(stated)
			? stated
			: VISUAL_TYPES[ending];
		if (!content_type)
			throw refused(
				400,
				'Suno takes JPEG, PNG, WebP and BMP images, and MP4, MOV, WebM, AVI, MKV and WMV videos. Give contentType or a filename with its ending.',
			);
		const { asset_id, upload_url, upload_fields } = await prepare(
			suno.call('visuals-upload-create', {
				content_type,
				bytes: opened.bytes.byteLength,
			}),
		);
		await sendFile(upload_url, {
			method: 'POST',
			body: form(upload_fields, opened.file),
		});
		return suno.call(
			'visuals-upload-complete',
			{ id: asset_id },
			{ lookAt: 'visuals.list' },
		);
	},
);

// ── Library, albums, playlists, workspaces ──────────────────────────────────

export const libraryList = reads('library.list', 'library-list');
export const librarySearch = reads('library.search', 'library-search');
export const libraryLiked = reads('library.liked', 'library-liked');
export const albumsList = reads('albums.list', 'albums-list');
export const albumsListSongs = reads('albums.listSongs', 'albums-list-clips');
export const playlistsList = reads('playlists.list', 'playlists-list');
export const playlistsListSongs = reads(
	'playlists.listSongs',
	'playlists-list-clips',
);

const PLAYLISTS: Change = { lookAt: 'playlists.list' };
export const playlistsCreate = operation('playlists.create', (suno, input) =>
	suno.call('playlists-create', { ...input, visibility: 'private' }, PLAYLISTS),
);
export const playlistsCreatePublic = operation(
	'playlists.createPublic',
	(suno, input) =>
		suno.call(
			'playlists-create',
			{ ...input, visibility: 'public' },
			PLAYLISTS,
		),
);
export const playlistsAddSongs = changes(
	'playlists.addSongs',
	'playlists-add-clips',
	'playlists.listSongs',
);
export const playlistsRemoveSongs = changes(
	'playlists.removeSongs',
	'playlists-remove-clips',
	'playlists.listSongs',
);

export const workspacesList = reads('workspaces.list', 'workspaces-list');
export const workspacesCreate = changes(
	'workspaces.create',
	'workspaces-create',
	'workspaces.list',
);
export const workspacesUpdateSongs = changes(
	'workspaces.updateSongs',
	'workspaces-update-clips',
	'library.list with its workspace_id',
);

export const voicesList = reads('voices.list', 'voices-list');
export const voicesStart = reads('voices.start', 'voices-start');
export const customModelsList = reads(
	'customModels.list',
	'custom-models-list',
);

// ── Images and videos ───────────────────────────────────────────────────────

export const visualsModels = reads('visuals.models', 'visuals-models');
export const visualsList = reads('visuals.list', 'visuals-library');

export const visualsGet = operation(
	'visuals.get',
	async (suno, { id, ids = id ? [id] : [], view }) =>
		(await suno.wait('visuals-wait', {
			ids: ids.join(','),
			...(view ? { view } : {}),
		})) ?? {
			status: 'processing',
			jobs: ids.map((one) => ({ id: one, status: 'processing' })),
		},
);

export const visualsShow = operation(
	'visuals.show',
	async (suno, { ids, at }) => {
		const { reply, images } = await suno.result('visuals-show', {
			ids: ids.join(','),
			...(at ? { at: at.join(',') } : {}),
		});
		return {
			...reply,
			files: images.map(({ data, mimeType }) =>
				toFileOutput(new Uint8Array(Buffer.from(data, 'base64')), mimeType),
			),
		};
	},
);

export const visualsDownload = operation(
	'visuals.download',
	async (suno, { id }) =>
		(await suno.wait('visuals-download', { id })) ?? { status: 'processing' },
);

export const charactersList = reads('characters.list', 'characters-list');
export const charactersSave = changes(
	'characters.save',
	'characters-save',
	'characters.list',
);

export const imagesCreate = makes('images.create', 'image-create');
export const imagesQuote = quotes('images.quote', 'image-create');
export const videosCreate = makes('videos.create', 'video-create');
export const videosQuote = quotes('videos.quote', 'video-create');
export const videosAssemble = makes('videos.assemble', 'video-assemble');

export const sequencesCreate = makes('sequences.create', 'sequence-create');
export const sequencesGet = reads('sequences.get', 'sequence-get');
export const sequencesList = reads('sequences.list', 'sequence-list');
export const sequencesUpdate = makes('sequences.update', 'sequence-update');
// Suno can take some shots and not others, and a shot sent again with another key is
// made and charged again. So the key comes back with the answer.
export const sequencesGenerate = operation(
	'sequences.generate',
	async (suno, { idempotency_key = randomUUID(), ...input }) => ({
		...(await suno.call(
			'sequence-generate',
			{ ...input, idempotency_key },
			{ key: idempotency_key },
		)),
		idempotency_key,
	}),
);
export const sequencesQuote = quotes('sequences.quote', 'sequence-generate');
// Exporting the same sequence again returns the same video.
export const sequencesExport = changes(
	'sequences.export',
	'sequence-export',
	'visuals.list',
);
