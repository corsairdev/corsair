import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Field names are Suno's own. Replies are loose: Suno may add fields, and only the
// part an operation rests on has to be there.

// A field Suno doesn't know is refused here, before credits are spent.
const fields = <T extends z.ZodRawShape>(shape: T) => z.object(shape).strict();

const id = (what: string) => z.string().trim().min(1).max(200).describe(what);
const song = id('The song, from songs.create, library.list or library.search.');
const sequence = id(
	'The sequence_id, from sequences.create or sequences.list.',
);
const asset = (what: string) => id(what);
const songs = (max: number) => z.array(song).min(1).max(max);
const seconds = z.number().min(0);
const cursor = z
	.string()
	.min(1)
	.optional()
	.describe('next_cursor of the previous page.');
const upTo = (max: number, standard: number) =>
	z
		.number()
		.int()
		.min(1)
		.max(max)
		.optional()
		.describe(`How many, up to ${max}. Default ${standard}.`);
const named = (what: string) =>
	z.string().max(200).optional().describe(`Only ${what} whose name has this.`);

const idempotency_key = z
	.string()
	.trim()
	.min(1)
	.max(255)
	.optional()
	.describe(
		'Only to repeat a call that Suno did not confirm: the key that error names. Otherwise leave it out, and each call makes something new.',
	);

// ── What songs are made with ────────────────────────────────────────────────

const controls = (influence: string) =>
	fields({
		audio_influence: z.number().min(0).max(1).optional().describe(influence),
		style_influence: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('How closely style is followed.'),
		variety: z
			.number()
			.int()
			.min(0)
			.max(4)
			.optional()
			.describe(
				'How freely style is read: 0 as written, 1 normal, 4 a radical departure.',
			),
		weirdness: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('0 is conventional, 1 experimental.'),
	})
		.optional()
		.describe(
			'Sliders. Leave one out to keep the default of the model: 0 is a setting too.',
		);

const style = (what: string) => z.string().max(1000).optional().describe(what);
const title = (what: string) => z.string().max(256).optional().describe(what);
const lyrics = (what: string) => z.string().max(5000).optional().describe(what);
const duration = z
	.number()
	.int()
	.min(15)
	.max(360)
	.optional()
	.describe('Length to aim for, in seconds. Default: the model decides.');
const duration_guidance = z
	.boolean()
	.optional()
	.describe(
		'With duration: write words that fit it. On by default. Your own words are never changed.',
	);
const duration_strict = z
	.boolean()
	.optional()
	.describe(
		'With duration: never run longer, even if it ends abruptly. On by default.',
	);
const voice_id = id(
	'A voice of the user, from voices.list. It always sings, whatever instrumental says.',
).optional();
const vocal_gender = z
	.enum(['male', 'female'])
	.optional()
	.describe('Ignored with voice_id.');
const workspace_id = id(
	'File the new one in this workspace, from workspaces.list. Users may call it a project.',
).optional();
const negative_style = style('Styles to avoid, such as "polka, accordion".');

const madeWith = {
	model: id(
		'One of allowed_models from account.usage. Default: the one of the plan.',
	).optional(),
	custom_model_id: id(
		'A model the user trained, from customModels.list, in place of model.',
	).optional(),
	max_mode: z
		.boolean()
		.optional()
		.describe(
			'Max Mode costs several times the credits, on plans that have it. Only when the user asks for it by name.',
		),
	workspace_id,
	idempotency_key,
};

const filters = {
	workspace_id: id(
		'Only songs in this workspace, those of other members included.',
	).optional(),
	visibility: z.enum(['public', 'private']).optional(),
	origin: z
		.enum(['upload', 'cover', 'extension', 'remaster'])
		.optional()
		.describe('Only songs made this way.'),
	liked: z.boolean().optional().describe('Only their own songs they like.'),
	downloaded: z.boolean().optional().describe('Only songs they downloaded.'),
	limit: upTo(50, 10),
	cursor,
};

// ── What images and videos are made with ────────────────────────────────────

const imageShape = z.enum(['1:1', '9:16', '16:9']);
const videoShape = z.enum(['21:9', '16:9', '4:3', '1:1', '3:4', '9:16']);
const speed = z
	.enum(['turbo', 'standard'])
	.optional()
	.describe(
		'standard is slower and cheaper on models with standard_discount_percent. Default turbo.',
	);
const shot = {
	sequence_id: id('The sequence that shot_id belongs to.').optional(),
	shot_id: id(
		'Make it for this shot of a sequence: the first one ready is put there. Needs sequence_id.',
	).optional(),
};

const Image = {
	prompt: z.string().min(1).describe('What the image shows.'),
	model: id(
		'An image model, from visuals.models. Default: the first choice there.',
	).optional(),
	aspect: imageShape.optional().describe('Default 1:1.'),
	...shot,
};

const Video = {
	prompt: z
		.string()
		.min(1)
		.describe(
			'What happens and how the camera moves. Where someone sings, name the words without quote marks: quoted words are drawn as text.',
		),
	model: id(
		'A video model, from visuals.models. Default: the first choice there.',
	).optional(),
	duration_s: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('One of durations of the model. Price goes by the second.'),
	resolution: z
		.string()
		.max(20)
		.optional()
		.describe('One of resolutions of the model. Higher costs more.'),
	aspect: videoShape.optional().describe('One of aspects of the model.'),
	speed,
	song_id: id(
		'Make it for this song and play the song under it. Most models hear the song.',
	).optional(),
	song_start_s: seconds
		.optional()
		.describe('Where in the song it starts. Default 0.'),
	lip_sync: z
		.boolean()
		.optional()
		.describe('false: nobody on screen sings along. Needs song_id.'),
	first_frame_asset_id: asset(
		'Image it opens on, or a preset from characters.list.',
	).optional(),
	last_frame_asset_id: asset(
		'Image it ends on. Needs first_frame_asset_id or continues_asset_id.',
	).optional(),
	continues_asset_id: asset(
		'A video of the user to carry on from its last frame. Not with first_frame_asset_id or shot_id.',
	).optional(),
	reference_asset_ids: z
		.array(asset('An image.'))
		.min(1)
		.max(9)
		.optional()
		.describe(
			'Images to make it from. prompt calls them "Image 1", "Image 2". Needs a model with the task reference_to_video, and none of the other image fields.',
		),
	...shot,
};

const Shots = {
	id: sequence,
	step: z
		.enum(['keyframes', 'clips'])
		.describe(
			'keyframes makes the opening image of each shot, clips its video. Make keyframes first.',
		),
	shots: z
		.array(
			fields({
				shot_id: id('From sequences.get.'),
				prompt: z
					.string()
					.min(1)
					.describe(
						'For a keyframe the image, for a clip what happens in it. Name its characters and set.',
					),
				first_frame_asset_id: asset(
					'For a clip: open on this image, not on the keyframe.',
				).optional(),
				last_frame_asset_id: asset('For a clip: end on this image.').optional(),
				continues_shot_id: id(
					'For a clip: carry on from the shot before it, as one take. That shot must have its clip already.',
				).optional(),
				leads_into_shot_id: id(
					'For a clip: end where the shot after it begins, as one take.',
				).optional(),
				lip_sync: z
					.boolean()
					.optional()
					.describe('false: nobody on screen sings along.'),
			}),
		)
		.min(1)
		.max(8),
	model: id(
		'From visuals.models: an image model for keyframes, a video model for clips.',
	).optional(),
	resolution: z.string().max(20).optional().describe('For clips.'),
	aspect: imageShape.optional().describe('Default: the one of the sequence.'),
	speed,
};

const castName = z.string().trim().min(1).max(60);
const look = z
	.array(asset('A ready image, or a preset from characters.list.'))
	.min(1)
	.max(3);
const cast = (what: string) =>
	z
		.array(
			fields({
				name: castName.describe('What shots and prompts call it.'),
				asset_ids: look,
				description: z
					.string()
					.max(500)
					.optional()
					.describe('What to keep of it, such as "red coat, silver bob".'),
			}),
		)
		.max(12)
		.optional()
		.describe(what);
const castChange = (what: string) =>
	z
		.array(
			fields({
				name: castName,
				asset_ids: look.optional().describe('Needed unless delete is set.'),
				description: z.string().max(500).optional(),
				delete: z
					.boolean()
					.optional()
					.describe('Refused while a shot uses it.'),
			}),
		)
		.optional()
		.describe(what);
const notes = z.string().max(1000).optional();
// unknown: Suno keeps this object as it is sent and gives its keys no meaning.
const look_rules = z
	.record(z.string(), z.unknown())
	.optional()
	.describe(
		'Any object that says how it should look, such as {look, palette}.',
	);

const nothing = fields({});

export const SunoEndpointInputSchemas = {
	'account.me': nothing,
	'account.usage': nothing,
	'account.costs': nothing,
	'account.upgrade': nothing,
	'songs.create': fields({
		description: z
			.string()
			.max(3000)
			.optional()
			.describe(
				'The song in plain words. Suno writes lyrics and style. Not together with lyrics or style.',
			),
		lyrics: lyrics(
			'Words to sing, with parts marked like [Verse] and [Chorus].',
		),
		style: style('With lyrics: genre, mood and instruments, no artist names.'),
		title: title('Default: Suno names it.'),
		instrumental: z.boolean().optional().describe('No vocals. Default false.'),
		vocal_gender,
		voice_id,
		negative_style,
		duration,
		duration_guidance,
		duration_strict,
		controls: controls(
			'How closely the vocals follow voice_id, which it needs.',
		),
		reference_audio_ids: z
			.array(song)
			.min(1)
			.max(10)
			.optional()
			.describe(
				'Songs to work from, with description saying what to do: remix, sample, or change a line or a part of one. Changing one makes a new song and leaves the old one. Leave out duration, instrumental and vocal_gender for such a change.',
			),
		midi_upload_id: id(
			'A melody to play, from uploads.midi. With description or alone, on the models v6-wild, v6.1-wild and v6.1.',
		).optional(),
		...madeWith,
	}).superRefine((input, ctx) => {
		const say = (path: string, message: string) =>
			ctx.addIssue({ code: 'custom', path: [path], message });
		const written = input.lyrics !== undefined || input.style !== undefined;
		if (input.description !== undefined) {
			if (input.style !== undefined)
				say('style', 'Put the style in description, or send lyrics with style');
			if (input.lyrics !== undefined && !input.instrumental)
				say('lyrics', 'Send description or lyrics, not both');
		} else if (
			!written &&
			!input.instrumental &&
			!input.midi_upload_id &&
			!input.reference_audio_ids
		)
			say('description', 'Say what to make: description, or lyrics and style');
	}),
	'songs.cover': fields({
		id: song,
		style: style('The new style.'),
		lyrics: lyrics(
			'Words to sing. Without them the cover is instrumental, so pass the lyrics of the song (songs.get) to keep them.',
		),
		title: title('Default: the title of the song.'),
		voice_id,
		negative_style,
		duration,
		controls: controls('How close it stays to the sound of the song.'),
		...madeWith,
	}),
	'songs.extend': fields({
		id: song,
		continue_at: z
			.number()
			.min(0.4)
			.describe('Second of the song to go on from.'),
		lyrics: lyrics('Words for the new part. Default: Suno goes on by itself.'),
		style: style('Style of the new part.'),
		title: title('Default: the title of the song.'),
		instrumental: z
			.boolean()
			.optional()
			.describe('No vocals in the new part. Default: as in the song.'),
		voice_id,
		negative_style,
		duration,
		controls: controls('How close it stays to the sound of the song.'),
		...madeWith,
	}),
	'songs.mashup': fields({
		id: song,
		additional_audio_id: id('The other song.'),
		lyrics: lyrics('Words to sing.'),
		style: style('Style of the mashup.'),
		title: title('Default: Suno names it.'),
		negative_style,
		duration,
		controls: controls('How close it stays to the sound of both.'),
		...madeWith,
	}),
	'songs.join': fields({
		id: id('The last part, from songs.extend. Suno finds the ones before it.'),
		idempotency_key,
	}),
	'songs.get': fields({ id: song }),
	'songs.wait': fields({
		ids: songs(12).describe('All clip_ids of the call that made them.'),
		until: z
			.enum(['playable', 'complete'])
			.optional()
			.describe(
				'playable (default): it can be heard at song_url. complete: it is finished, as covers and extensions of it need.',
			),
	}),
	'songs.edit': fields({
		id: song,
		title: title('New title.'),
		lyrics: z
			.string()
			.optional()
			.describe(
				'The words shown with the song, all of them. It still sings the old ones.',
			),
		caption: z
			.string()
			.max(500)
			.optional()
			.describe('Text on the page of the song. Empty clears it.'),
		cover_image_id: asset(
			'A ready image of the user as its cover, from visuals.list.',
		).optional(),
	}),
	'songs.settings': fields({
		id: song,
		visibility: z
			.enum(['public', 'private'])
			.optional()
			.describe('public: anyone can find it on the profile and in search.'),
		can_remix: z
			.boolean()
			.optional()
			.describe('Whether others may cover, extend or mash it up.'),
	}),
	'songs.like': fields({
		id: id('Any song the user can open.'),
		dislike: z.boolean().optional().describe('Dislike it. Default false.'),
	}),
	'songs.unlike': fields({ id: id('Any song the user can open.') }),
	'songs.download': fields({
		id: song,
		format: z
			.enum(['mp3', 'wav'])
			.optional()
			.describe('Default mp3. WAV needs a plan that has it.'),
	}),
	'songs.unlockDownload': fields({
		id: song,
		format: z.enum(['mp3', 'wav']).optional().describe('Default mp3.'),
	}),
	'songs.analysis': fields({ id: song }),
	'songs.lyricsTiming': fields({ id: song }),
	'songs.ask': fields({
		id: song,
		question: z
			.string()
			.trim()
			.min(1)
			.max(2000)
			.describe(
				'About anything that can be heard: instruments, mood, chords, notes. Ask for JSON and name the fields to get data.',
			),
	}),
	'songs.answer': fields({ id: id('The id from songs.ask.') }),
	'songs.splitStems': fields({
		id: song,
		mode: z
			.enum(['two', 'twelve'])
			.describe(
				'two: vocals and instrumental. twelve: each instrument group. account.costs has both prices.',
			),
		idempotency_key,
	}),
	'songs.getStems': fields({
		id: song,
		group_id: id('The id from songs.splitStems.'),
	}),
	'songs.toMidi': fields({ id: song }),
	'uploads.audio': fields({
		file: FileInputSchema.describe(
			'The audio file, up to 90 MB: a public URL, {url, filename?, contentType?}, or {base64, filename?, contentType?} for a small one. On Corsair, a fileId (fil_…) works too.',
		),
		title: title('Default: the name of the file.'),
	}),
	'uploads.audioLink': fields({ title: title('Name for the upload.') }),
	'uploads.completeAudio': fields({
		id: id('The id from uploads.audioLink.'),
		title: title('In place of the name given before.'),
	}),
	'uploads.midi': fields({
		file: FileInputSchema.describe(
			'The MIDI file (.mid), up to 256 KB: a public URL, or {base64}. On Corsair, a fileId (fil_…) works too.',
		),
	}),
	'uploads.visual': fields({
		file: FileInputSchema.describe(
			'An image (JPEG, PNG, WebP, BMP, up to 10 MB) or a video (MP4, MOV, WebM, AVI, MKV, WMV, up to 90 MB): a public URL, or {base64, filename?, contentType?} for a small one. On Corsair, a fileId (fil_…) works too.',
		),
	}),
	'sounds.create': fields({
		description: z
			.string()
			.trim()
			.min(1)
			.max(500)
			.describe('Such as "rain on a tin roof" or "boom bap drums".'),
		loop: z.boolean().optional().describe('A seamless loop. Default false.'),
		tempo: z.number().int().min(1).max(300).optional().describe('In BPM.'),
		key: z
			.string()
			.regex(/^(?:[CDFGA]#?|[EB])m?$/, 'Such as C, F# or Am')
			.optional()
			.describe('Such as C, F# or Am.'),
		title: title('Default: the description.'),
		idempotency_key,
	}),
	'speech.create': fields({
		script: z
			.string()
			.max(5000)
			.optional()
			.describe('The words to say, exactly. This or prompt.'),
		prompt: z
			.string()
			.max(2947)
			.optional()
			.describe('What it should be about. Suno writes the words.'),
		style: style(
			'With script: how it is spoken, such as "calm narrator, warm".',
		),
		title: title('Default: Suno names it.'),
		voice_id: id('A voice of the user, from voices.list.').optional(),
		vocal_gender,
		backing_music: z
			.boolean()
			.optional()
			.describe('Music under the voice. Default false.'),
		negative_style,
		duration,
		duration_guidance,
		duration_strict,
		workspace_id,
		idempotency_key,
	}).superRefine((input, ctx) => {
		if ((input.script === undefined) === (input.prompt === undefined))
			ctx.addIssue({
				code: 'custom',
				path: ['script'],
				message: 'Send script or prompt, one of them',
			});
		if (input.prompt !== undefined && input.style !== undefined)
			ctx.addIssue({
				code: 'custom',
				path: ['style'],
				message: 'style goes with script. Say it in prompt',
			});
	}),
	'library.list': fields(filters),
	'library.search': fields({
		query: z
			.string()
			.trim()
			.min(1)
			.max(200)
			.describe('Text in the title or the style.'),
		...filters,
	}),
	'library.liked': fields({ limit: upTo(50, 10), cursor }),
	'albums.list': fields({
		query: named('albums'),
		limit: upTo(50, 25),
		cursor,
	}),
	'albums.listSongs': fields({
		id: id('The album, from albums.list.'),
		limit: upTo(50, 10),
		cursor,
	}),
	'playlists.list': fields({
		query: named('playlists'),
		limit: upTo(50, 25),
		cursor,
	}),
	'playlists.listSongs': fields({
		id: id(
			'The playlist, from playlists.list. b5adcaec-2cb5-4c26-93f3-adb91037bc95 is the collection of holiday classics that anyone may cover.',
		),
		limit: upTo(50, 10),
		cursor,
	}),
	'playlists.create': fields({
		name: z.string().trim().min(1).max(100),
		description: z.string().max(2000).optional(),
	}),
	'playlists.createPublic': fields({
		name: z.string().trim().min(1).max(100),
		description: z.string().max(2000).optional(),
	}),
	'playlists.addSongs': fields({
		id: id('The playlist, from playlists.list.'),
		clip_ids: songs(100),
	}),
	'playlists.removeSongs': fields({
		id: id('The playlist, from playlists.list.'),
		clip_ids: songs(100),
	}),
	'workspaces.list': fields({ query: named('workspaces'), cursor }),
	'workspaces.create': fields({
		name: z.string().trim().min(1).max(100),
		description: z.string().max(2000).optional(),
	}),
	'workspaces.updateSongs': fields({
		id: id('The workspace, from workspaces.list.'),
		add: songs(50)
			.optional()
			.describe('Songs to put in. Each leaves the workspace it was in.'),
		remove: songs(50).optional().describe('Songs to take out.'),
	}),
	'voices.list': fields({
		collection: z
			.enum(['own', 'loved'])
			.optional()
			.describe('own (default), or the ones they saved from others.'),
		query: named('voices'),
		limit: upTo(100, 20),
		cursor,
	}),
	'voices.start': nothing,
	'customModels.list': fields({
		collection: z
			.enum(['own', 'shared'])
			.optional()
			.describe('own (default), or the ones shared with them.'),
		query: named('models'),
		limit: upTo(100, 20),
		cursor,
	}),
	'visuals.models': nothing,
	'visuals.list': fields({
		song_id: id(
			'Only what was made for this song. Not together with the other filters.',
		).optional(),
		media_type: z.enum(['image', 'video']).optional(),
		liked: z.boolean().optional(),
		sequence_id: sequence.optional(),
		limit: upTo(50, 20),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('cursor of the previous page.'),
	}),
	'visuals.get': fields({
		id: id(
			'From images.create, videos.create, videos.assemble, sequences.export or uploads.visual.',
		).optional(),
		ids: z
			.array(id('One of them.'))
			.min(1)
			.max(8)
			.optional()
			.describe('Several at once, in place of id.'),
		view: z
			.enum(['full', 'summary'])
			.optional()
			.describe('summary leaves out prompts and files. Default full.'),
	}).superRefine((input, ctx) => {
		if ((input.id === undefined) === (input.ids === undefined))
			ctx.addIssue({
				code: 'custom',
				path: ['id'],
				message: 'Send id or ids, one of them',
			});
	}),
	'visuals.show': fields({
		ids: z
			.array(asset('An asset_id, or a preset from characters.list.'))
			.min(1)
			.max(10),
		at: z
			.array(seconds)
			.min(1)
			.max(4)
			.optional()
			.describe('For one video alone: the seconds to show frames of.'),
	}),
	'visuals.download': fields({ id: asset('The asset_id.') }),
	'characters.list': fields({
		presets: z
			.boolean()
			.optional()
			.describe('Add the characters and backgrounds that Suno offers.'),
	}),
	'characters.save': fields({ id: asset('The asset_id of a ready image.') }),
	'images.create': fields({ ...Image, idempotency_key }),
	'images.quote': fields(Image),
	'videos.create': fields({ ...Video, idempotency_key }),
	'videos.quote': fields(Video),
	'videos.assemble': fields({
		song_id: song,
		clips: z
			.array(
				fields({
					asset_id: asset('A ready video or image, from visuals.list.'),
					duration_s: z
						.number()
						.positive()
						.optional()
						.describe('For an image: how long it stays. Needed there.'),
					trim_start_s: seconds.optional().describe('For a video.'),
					trim_end_s: seconds.optional().describe('For a video.'),
				}),
			)
			.min(1)
			.max(40)
			.describe('In the order they play.'),
		song_start_s: seconds.optional().describe('Default 0.'),
		aspect: videoShape.optional().describe('Default: as the first clip.'),
		lyrics: z.boolean().optional().describe('Show the words as they are sung.'),
		idempotency_key,
	}),
	'sequences.create': fields({
		title: z.string().optional().describe('Default "Music video".'),
		song_id: song.optional(),
		song_start_s: seconds
			.optional()
			.describe('Where in the song the first shot starts. Default 0.'),
		shots: z
			.array(
				fields({
					duration_s: z.number().positive().describe('How long it plays.'),
					notes: notes.describe('What it shows, framing and camera.'),
					characters: z
						.array(castName)
						.optional()
						.describe('Who is in it, by name.'),
					set: castName.optional().describe('Where it is, by name.'),
				}),
			)
			.min(1)
			.max(200)
			.describe('In the order they play. Suno advises 40 at most.'),
		characters: cast('The people in it.'),
		sets: cast('The places in it.'),
		style: look_rules,
		aspect: imageShape.optional(),
		lyrics: z
			.boolean()
			.optional()
			.describe('Show the words as they are sung. Needs song_id.'),
		idempotency_key,
	}),
	'sequences.get': fields({
		id: sequence,
		view: z
			.enum(['full', 'summary'])
			.optional()
			.describe('summary only says where each shot stands. Default full.'),
	}),
	'sequences.list': fields({
		query: z.string().optional().describe('Text in the title.'),
		limit: upTo(20, 20),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('cursor of the previous page.'),
	}),
	'sequences.update': fields({
		id: sequence,
		shots: z
			.array(
				fields({
					shot_id: id('From sequences.get.'),
					asset_id: asset('A ready image or video to put in it.').optional(),
					notes: notes.describe('Replaces its notes.'),
					characters: z
						.array(castName)
						.optional()
						.describe('Replaces who is in it. Empty for nobody.'),
					set: z
						.string()
						.max(60)
						.optional()
						.describe('Replaces where it is. Empty for nowhere.'),
				}),
			)
			.optional(),
		ops: z
			.array(
				fields({
					action: z.enum(['move', 'delete', 'trim', 'split', 'add']),
					shot_id: id('The shot to move, delete, trim or split.').optional(),
					after_shot_id: id(
						'For move and add: the shot it goes after. Left out: to the start.',
					).optional(),
					asset_id: asset('For add: a ready image or video.').optional(),
					at_s: seconds
						.optional()
						.describe('For split: where to cut, in seconds of the shot.'),
					duration_s: z
						.number()
						.positive()
						.optional()
						.describe('For add and trim of an image or an empty shot.'),
					trim_start_s: seconds.optional().describe('For a video.'),
					trim_end_s: seconds.optional().describe('For a video.'),
					notes: notes.describe('For add.'),
				}),
			)
			.max(49)
			.optional()
			.describe('Changes to the order and length of shots, done after shots.'),
		characters: castChange('Adds or replaces people, by name.'),
		sets: castChange('Adds or replaces places, by name.'),
		style: look_rules.describe('Only the keys that change. null deletes one.'),
		view: z
			.enum(['full', 'changed'])
			.optional()
			.describe('changed answers only the shots that changed. Default full.'),
		idempotency_key,
	}),
	'sequences.generate': fields({
		...Shots,
		idempotency_key: idempotency_key.describe(
			'To send shots again that came back rate_limited or unknown, or after an error: the key of that answer or error. For anything new leave it out.',
		),
	}),
	'sequences.quote': fields(Shots),
	'sequences.export': fields({ id: sequence }),
} as const;

// ── Replies ─────────────────────────────────────────────────────────────────

const text = z.string().nullish();
const num = z.number().nullish();
const flag = z.boolean().nullish();
const texts = z.array(z.string()).nullish();
const row = <T extends z.ZodRawShape>(shape: T) => z.object(shape).loose();

const Song = row({
	id: z.string(),
	status: z
		.string()
		.describe(
			'submitted, queued, streaming (it can be heard), complete or error.',
		),
	title: text,
	song_url: text.describe('Its page on suno.com, where it plays.'),
	error: text,
	moderation_warning: text.describe(
		'Set when Suno put genre words in place of an artist name.',
	),
	visibility: text,
	created_at: text,
	cover_image_url: text,
	cover_image_large_url: text,
	handle: text.describe('Who made it.'),
	liked: flag,
	play_count: num,
	like_count: num,
	comment_count: num,
	metadata: row({
		duration: num.describe('In seconds. Null until it is complete.'),
		lyrics: text.describe('Not in lists.'),
		style: text,
		description: text,
		model: text,
		type: text,
	}).nullish(),
});
const Started = row({
	id: z.string(),
	status: z.string(),
	clip_ids: texts.describe(
		'One per song: a call usually makes two. id is the first of them.',
	),
	created_at: text,
	idempotency_replayed: flag.describe(
		'true: the key was used before, and this is what that call made.',
	),
});
const songList = row({ items: z.array(Song), next_cursor: text });
const Playlist = row({
	id: z.string(),
	name: text,
	playlist_url: text,
	visibility: text,
	clip_count: num,
});
const Workspace = row({
	id: z.string(),
	name: text,
	description: text,
	clip_count: num,
	shared: flag,
});
const Asset = row({
	asset_id: text,
	status: text,
	media_type: text,
	suno_url: text.describe('Its page on suno.com.'),
	thumbnail_url: text,
	url: text.describe('Only for their own uploads. Else visuals.download.'),
	label: text,
	duration_s: num,
	width: num,
	height: num,
	error: text,
	failure_reason: text,
	hint: text,
});
const Job = row({
	id: z.string(),
	status: z.string().describe('processing, ready, failed or unread.'),
	assets: z.array(Asset).nullish(),
	model: text,
	prompt: text,
	eta_s: num,
	credits_reserved: num,
	credits_charged: num,
	credits_refunded: num,
	visuals_credits_remaining: num,
	song_id: text,
	sequence_id: text,
	shot_id: text,
	editor_url: text,
	error: text,
	failure_reason: text,
	hint: text,
	note: text,
});
const Quote = row({
	credits: z
		.number()
		.describe('Price in Visuals credits. Nothing was started.'),
	items: z
		.array(
			row({
				task: text,
				model: text,
				model_label: text,
				takes: num,
				credits: num,
				duration_s: num,
				resolution: text,
				shot_id: text,
			}),
		)
		.nullish(),
	visuals_credits_remaining: num,
	notes: texts,
});
const Shot = row({
	shot_id: z.string(),
	shot_number: num,
	status: text.describe('gap, processing, failed or ready.'),
	start_s: num,
	duration_s: num,
	song_start_s: num,
	notes: text,
	characters: texts,
	set: text,
	media_type: text,
	asset_id: text,
	generation_id: text,
	label: text,
	failure_reason: text,
	hint: text,
});
const Cast = z
	.array(row({ name: text, asset_ids: texts, description: text }))
	.nullish();
const Sequence = row({
	sequence_id: z.string(),
	title: text,
	editor_url: text.describe('Where the user can edit it on suno.com.'),
	song_id: text,
	duration_s: num,
	aspect: text,
	lyrics: flag,
	style: z.record(z.string(), z.unknown()).nullish(),
	characters: Cast,
	sets: Cast,
	shots: z.array(Shot),
	progress: row({
		shots: num,
		gap: num,
		processing: num,
		failed: num,
		ready_image: num,
		ready_video: num,
	}).nullish(),
});
const Liked = row({ id: z.string(), liked: flag, disliked: flag });
const Download = row({
	status: z
		.string()
		.describe(
			'ok: url has the file. processing: call again. requires_credit: songs.unlockDownload would use one download credit.',
		),
	url: text,
	format: text,
	credits_remaining: num,
	message: text,
});
const Page = row({ url: z.string(), message: text });
const Preset = row({ ref: text, label: text, image_url: text });

export const SunoEndpointOutputSchemas = {
	'account.me': row({
		handle: z.string(),
		display_name: text,
		profile_url: text,
		avatar_url: text,
	}),
	'account.usage': row({
		suno_account: row({
			credits_remaining: num.describe('Song credits.'),
			monthly_limit: num,
			monthly_usage: num,
			download_credits_remaining: num,
			visuals_credits_remaining: num.describe('For images and videos.'),
			renews_on: text,
			plan: row({ name: text, period: text }).nullish(),
		}),
		allowed_models: texts,
		features: texts,
	}),
	// unknown: one price entry per operation, whose names Suno may add to.
	'account.costs': z.record(z.string(), z.unknown()),
	'account.upgrade': Page,
	'songs.create': Started,
	'songs.cover': Started,
	'songs.extend': Started,
	'songs.mashup': Started,
	'songs.join': Started,
	'songs.get': Song,
	'songs.wait': z.object({
		done: z.boolean().describe('false: call again with the same ids.'),
		songs: z.array(
			row({
				id: z.string(),
				status: text,
				title: text,
				song_url: text,
				error: text,
			}),
		),
	}),
	'songs.edit': row({
		id: z.string(),
		title: text,
		lyrics: text,
		caption: text,
	}),
	'songs.settings': row({
		id: z.string(),
		visibility: text,
		can_remix: flag,
		publish_pending: flag.describe('true: it goes public once it is finished.'),
	}),
	'songs.like': Liked,
	'songs.unlike': Liked,
	'songs.download': Download,
	'songs.unlockDownload': Download,
	'songs.analysis': row({
		status: z
			.string()
			.describe('processing: call again in a minute. complete or unavailable.'),
		bpm: num,
		key: text,
		time_signature: num,
		duration_s: num,
		terms: texts.describe('What it sounds like.'),
		labels: z.array(row({ label: text, probability: num })).nullish(),
		sections: z
			.array(row({ label: text, start_s: num, end_s: num }))
			.nullish()
			.describe('Parts with the same label repeat, such as the chorus.'),
		beats: z.array(row({ time_s: num, bar_position: num })).nullish(),
	}),
	'songs.lyricsTiming': row({
		status: z
			.string()
			.describe('processing: call again in a minute. complete or unavailable.'),
		words: z
			.array(row({ word: text, start_s: num, end_s: num, success: flag }))
			.nullish(),
	}),
	'songs.ask': row({ id: z.string(), status: text, audio_id: text }),
	'songs.answer': row({
		status: z
			.string()
			.describe('processing: call again with the same id. complete or error.'),
		answer: text,
		error: text,
	}),
	'songs.splitStems': row({
		id: z.string().describe('For songs.getStems.'),
		status: text,
	}),
	'songs.getStems': row({
		status: z.string().describe('pending, complete, partial or error.'),
		stems: z
			.array(row({ audio_id: text, status: text, take: num }))
			.nullish()
			.describe('Each is a song of its own.'),
	}),
	'songs.toMidi': row({
		status: z
			.string()
			.describe('processing: call again with the same id. ok or failed.'),
		url: text.describe('The .mid file.'),
		instruments: z.array(z.unknown()).nullish(),
	}),
	'uploads.audio': Started,
	'uploads.audioLink': row({
		id: z.string(),
		upload_page_url: z
			.string()
			.describe('Page where the user picks the file. Only for that person.'),
		upload_url: text.describe('Takes the bytes of the file in one PUT.'),
		expires_at: text,
	}),
	'uploads.completeAudio': Started,
	'uploads.midi': row({ midi_upload_id: z.string() }),
	'uploads.visual': Job,
	'sounds.create': Started,
	'speech.create': Started,
	'library.list': songList,
	'library.search': songList,
	'library.liked': songList,
	'albums.list': row({
		albums: z.array(
			row({ id: text, name: text, status: text, album_url: text }),
		),
		next_cursor: text,
	}),
	'albums.listSongs': songList,
	'playlists.list': row({
		playlists: z.array(Playlist),
		next_cursor: text,
	}),
	'playlists.listSongs': songList,
	'playlists.create': Playlist,
	'playlists.createPublic': Playlist,
	'playlists.addSongs': row({
		added: z.array(z.string()),
		failed: z
			.array(row({ id: text, code: text, message: text }))
			.nullish()
			.describe('Songs that were not added, and why.'),
	}),
	'playlists.removeSongs': row({ removed: z.array(z.string()) }),
	'workspaces.list': row({
		workspaces: z.array(Workspace),
		next_cursor: text,
	}),
	'workspaces.create': Workspace,
	'workspaces.updateSongs': row({
		added: texts,
		removed: texts,
		// unknown: an id, or an object that also says why.
		skipped: z
			.array(z.unknown())
			.nullish()
			.describe('Songs left where they are.'),
	}),
	'voices.list': row({
		voices: z.array(row({ id: text, name: text, status: text })),
		next_cursor: text,
	}),
	'voices.start': Page,
	'customModels.list': row({
		custom_models: z.array(row({ id: text, name: text, can_use: flag })),
		next_cursor: text,
	}),
	'visuals.models': row({
		defaults: z
			.record(z.string(), z.string())
			.describe('The model each task uses when none is named.'),
		models: z.array(
			row({
				id: z.string(),
				label: text.describe('What to call it to the user.'),
				description: text,
				media_type: text,
				tasks: texts,
				durations: z.array(z.number()).nullish(),
				resolutions: texts,
				aspects: texts,
				audio: text.describe('Whether it hears the song.'),
				credits_per_second: z.record(z.string(), z.number()).nullish(),
				credits_per_generation: num,
				standard_discount_percent: num,
				guidance: text,
			}),
		),
	}),
	'visuals.list': row({ jobs: z.array(Job), cursor: text }),
	'visuals.get': row({
		status: z
			.string()
			.describe('processing: call again with the same ids. done: see jobs.'),
		jobs: z.array(Job),
	}),
	'visuals.show': row({
		images: z.array(
			row({ id: text, media_type: text, url: text, suno_url: text }),
		),
		files: z
			.array(FileOutputSchema)
			.describe('The pictures, in the order of images.'),
		note: text,
	}),
	'visuals.download': row({
		status: z
			.string()
			.describe('ok: url has the file. processing: call again.'),
		url: text,
		format: text,
		title: text,
	}),
	'characters.list': row({
		characters: z.array(row({ asset_id: text, thumbnail_url: text })),
		preset_characters: z.array(Preset).nullish(),
		preset_backgrounds: z.array(Preset).nullish(),
	}),
	'characters.save': row({
		asset_id: z.string(),
		thumbnail_url: text,
		used_at: num,
	}),
	'images.create': Job,
	'images.quote': Quote,
	'videos.create': Job,
	'videos.quote': Quote,
	'videos.assemble': Job,
	'sequences.create': Sequence,
	'sequences.get': Sequence,
	'sequences.list': row({
		sequences: z.array(
			row({
				sequence_id: z.string(),
				title: text,
				editor_url: text,
				duration_s: num,
				created_at: num,
				updated_at: num,
			}),
		),
		cursor: text,
	}),
	'sequences.update': Sequence,
	'sequences.generate': row({
		sequence_id: text,
		idempotency_key: z
			.string()
			.describe(
				'To send the shots again that are rate_limited (after retry_after_seconds) or unknown, and only those, use this key. With another key Suno makes and charges them again.',
			),
		shots: z.array(
			row({
				shot_id: z.string(),
				status: z
					.string()
					.describe(
						'started, refused, rate_limited, moderation_limited or unknown.',
					),
				generation_id: text.describe('For visuals.get.'),
				error: text,
				note: text,
				credits_reserved: num,
				eta_s: num,
			}),
		),
		retry_after_seconds: num.describe(
			'How long to wait before rate_limited shots are sent again.',
		),
		visuals_credits_remaining: num,
	}),
	'sequences.quote': Quote,
	'sequences.export': Job,
} as const;

export type SunoOperation = keyof typeof SunoEndpointInputSchemas;
export type SunoEndpointInputs = {
	[K in SunoOperation]: z.input<(typeof SunoEndpointInputSchemas)[K]>;
};
export type SunoEndpointOutputs = {
	[K in SunoOperation]: z.output<(typeof SunoEndpointOutputSchemas)[K]>;
};
