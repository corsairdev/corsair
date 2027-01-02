import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	EndpointMetaEntry,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { sunoEndpointsNested } from './endpoints';
import type {
	SunoEndpointInputs,
	SunoEndpointOutputs,
	SunoOperation,
} from './endpoints/types';
import {
	SunoEndpointInputSchemas,
	SunoEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SunoSchema } from './schema';

export { SunoUnconfirmedError } from './client';
export type {
	SunoEndpointInputs,
	SunoEndpointOutputs,
	SunoOperation,
} from './endpoints/types';

export type SunoPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** An access token of Suno's MCP server, for the default tenant. It lasts 15 minutes. */
	key?: string;
	hooks?: InternalSunoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sunoEndpointsNested>;
};

export type SunoContext = CorsairPluginContext<
	typeof SunoSchema,
	SunoPluginOptions
>;
export type SunoKeyBuilderContext = KeyBuilderContext<SunoPluginOptions>;
export type SunoBoundEndpoints = BindEndpoints<typeof sunoEndpointsNested>;
export type SunoEndpoints = {
	[K in SunoOperation]: CorsairEndpoint<
		SunoContext,
		SunoEndpointInputs[K],
		SunoEndpointOutputs[K]
	>;
};

const schemas = <K extends SunoOperation>(operation: K) =>
	({
		input: SunoEndpointInputSchemas[operation],
		output: SunoEndpointOutputSchemas[operation],
	}) as const;

export const sunoEndpointSchemas = {
	'account.me': schemas('account.me'),
	'account.usage': schemas('account.usage'),
	'account.costs': schemas('account.costs'),
	'account.upgrade': schemas('account.upgrade'),
	'songs.create': schemas('songs.create'),
	'songs.cover': schemas('songs.cover'),
	'songs.extend': schemas('songs.extend'),
	'songs.mashup': schemas('songs.mashup'),
	'songs.join': schemas('songs.join'),
	'songs.get': schemas('songs.get'),
	'songs.wait': schemas('songs.wait'),
	'songs.edit': schemas('songs.edit'),
	'songs.settings': schemas('songs.settings'),
	'songs.like': schemas('songs.like'),
	'songs.unlike': schemas('songs.unlike'),
	'songs.download': schemas('songs.download'),
	'songs.unlockDownload': schemas('songs.unlockDownload'),
	'songs.analysis': schemas('songs.analysis'),
	'songs.lyricsTiming': schemas('songs.lyricsTiming'),
	'songs.ask': schemas('songs.ask'),
	'songs.answer': schemas('songs.answer'),
	'songs.splitStems': schemas('songs.splitStems'),
	'songs.getStems': schemas('songs.getStems'),
	'songs.toMidi': schemas('songs.toMidi'),
	'uploads.audio': schemas('uploads.audio'),
	'uploads.audioLink': schemas('uploads.audioLink'),
	'uploads.completeAudio': schemas('uploads.completeAudio'),
	'uploads.midi': schemas('uploads.midi'),
	'uploads.visual': schemas('uploads.visual'),
	'sounds.create': schemas('sounds.create'),
	'speech.create': schemas('speech.create'),
	'library.list': schemas('library.list'),
	'library.search': schemas('library.search'),
	'library.liked': schemas('library.liked'),
	'albums.list': schemas('albums.list'),
	'albums.listSongs': schemas('albums.listSongs'),
	'playlists.list': schemas('playlists.list'),
	'playlists.listSongs': schemas('playlists.listSongs'),
	'playlists.create': schemas('playlists.create'),
	'playlists.createPublic': schemas('playlists.createPublic'),
	'playlists.addSongs': schemas('playlists.addSongs'),
	'playlists.removeSongs': schemas('playlists.removeSongs'),
	'workspaces.list': schemas('workspaces.list'),
	'workspaces.create': schemas('workspaces.create'),
	'workspaces.updateSongs': schemas('workspaces.updateSongs'),
	'voices.list': schemas('voices.list'),
	'voices.start': schemas('voices.start'),
	'customModels.list': schemas('customModels.list'),
	'visuals.models': schemas('visuals.models'),
	'visuals.list': schemas('visuals.list'),
	'visuals.get': schemas('visuals.get'),
	'visuals.show': schemas('visuals.show'),
	'visuals.download': schemas('visuals.download'),
	'characters.list': schemas('characters.list'),
	'characters.save': schemas('characters.save'),
	'images.create': schemas('images.create'),
	'images.quote': schemas('images.quote'),
	'videos.create': schemas('videos.create'),
	'videos.quote': schemas('videos.quote'),
	'videos.assemble': schemas('videos.assemble'),
	'sequences.create': schemas('sequences.create'),
	'sequences.get': schemas('sequences.get'),
	'sequences.list': schemas('sequences.list'),
	'sequences.update': schemas('sequences.update'),
	'sequences.generate': schemas('sequences.generate'),
	'sequences.quote': schemas('sequences.quote'),
	'sequences.export': schemas('sequences.export'),
} as const satisfies RequiredPluginEndpointSchemas<typeof sunoEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
// Spends the user's credits, shows something to other people or can't be taken back.
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

/** Songs, sounds and speech: started at once, ready in a minute or so. */
const song = <T extends EndpointMetaEntry>(meta: T) =>
	({
		...meta,
		job: {
			idPath: 'id',
			status: {
				op: 'songs.get',
				idArg: 'id',
				statusPath: 'status',
				// A streaming song can be heard already.
				done: ['streaming', 'complete'],
				failed: ['error'],
			},
		},
	}) as const;
/** Images and videos: a quote has no id, so it never counts as one. */
const visual = <T extends EndpointMetaEntry>(meta: T) =>
	({
		...meta,
		job: {
			idPath: 'id',
			status: {
				op: 'visuals.get',
				idArg: 'id',
				statusPath: 'jobs.0.status',
				done: ['ready'],
				failed: ['failed'],
			},
		},
	}) as const;

const CREDITS =
	"Spends the user's song credits: 10 for two songs when last measured.";
const VISUALS_CREDITS =
	"Spends the user's Visuals credits, which are separate from song credits.";

export const sunoEndpointMeta = {
	'account.me': read('Who is signed in: name, handle and profile page.'),
	'account.usage': read(
		'Plan, song credits, download credits and Visuals credits left, and the models the plan may use.',
	),
	'account.costs': read(
		'Song credits that stems, MIDI files and sounds cost now.',
	),
	'account.upgrade': read(
		'The page where the user can get more song credits or another plan.',
	),
	'songs.create': song(
		destructive(
			`Make a song: from a description, from your own lyrics and style, or from up to 10 songs of the user, to remix them or to change a part of one. Usually two versions. ${CREDITS}`,
		),
	),
	'songs.cover': song(
		destructive(
			`Make a new version of a song in another style or voice. Pass its lyrics to keep the vocals. ${CREDITS}`,
		),
	),
	'songs.extend': song(
		destructive(
			`Go on from a second of a song. The result is the new part alone: songs.join puts it together with the start. ${CREDITS}`,
		),
	),
	'songs.mashup': song(destructive(`Blend two songs into one. ${CREDITS}`)),
	'songs.join': song(
		write(
			'Put an extension and everything before it together as one song. Free.',
		),
	),
	'songs.get': read(
		'One song: whether it is ready, its page, length, lyrics, style and what it was made from.',
	),
	'songs.wait': read(
		'Wait up to 15 seconds for new songs, several at once. When done is false, call it again.',
	),
	'songs.edit': write(
		'Change the title, caption, cover or shown lyrics of a song. The recording stays: songs.create with reference_audio_ids changes what it sings.',
	),
	'songs.settings': destructive(
		'Make a song public or private, and let others remix it or not. A public song can be found by anyone.',
	),
	'songs.like': write('Like a song, or dislike it.'),
	'songs.unlike': write('Take back a like or dislike.'),
	'songs.download': read(
		'A link to the MP3 or WAV of a song, if it is unlocked. Otherwise it says so and spends nothing.',
	),
	'songs.unlockDownload': destructive(
		'Spend one download credit to unlock a song and all its stems for download, and get the link.',
	),
	'songs.analysis': read(
		'What a song sounds like: tempo, key, sections, every beat, instruments and mood.',
	),
	'songs.lyricsTiming': read(
		'When each word of a song is sung, for captions or karaoke.',
	),
	'songs.ask': read(
		'Ask Suno to listen to a song and answer a question about it, such as its chords or how the mix sounds. Free, 200 a day. songs.answer has the answer.',
	),
	'songs.answer': read(
		'The answer to songs.ask. Waits up to 15 seconds for it.',
	),
	'songs.splitStems': destructive(
		"Split a song into vocals and instrumental, or into 12 parts. Spends the user's song credits, see account.costs. Needs a paid plan.",
	),
	'songs.getStems': read(
		'The stems of a split, and whether they are ready. Usually a minute or two.',
	),
	'songs.toMidi': destructive(
		"Write a song down as a MIDI file. Call it again with the same id until status is ok: it is charged once, see account.costs. Needs Suno's Premier plan.",
	),
	'sounds.create': song(
		destructive(
			"Make two short sound effects or loops from a description. Spends the user's song credits, see account.costs. Needs a paid plan.",
		),
	),
	'speech.create': song(
		destructive(
			`Have a voice speak a text, or words that Suno writes. Usually two versions. ${CREDITS}`,
		),
	),
	'uploads.audio': song(
		write(
			'Add an audio file to the library, such as a voice memo or a loop, to cover, extend or remix it. Free.',
		),
	),
	'uploads.audioLink': write(
		'A page where the user picks an audio file on their own device. Call uploads.completeAudio once they have.',
	),
	'uploads.completeAudio': song(
		write('Add the file that was sent with uploads.audioLink to the library.'),
	),
	'uploads.midi': write(
		'Send a MIDI file as the melody of a new song. Gives the midi_upload_id for songs.create.',
	),
	'uploads.visual': visual(
		write(
			'Add an image or a video to use in music videos or as a cover. The user has to accept a notice of Suno once before the first one.',
		),
	),
	'library.list': read(
		"The user's songs, newest first, with filters for a workspace, public, liked or uploaded ones.",
	),
	'library.search': read(
		"Find the user's songs by words in the title or style.",
	),
	'library.liked': read('Songs the user likes, by anyone.'),
	'albums.list': read("The user's albums, drafts included."),
	'albums.listSongs': read('The songs of an album, in order.'),
	'playlists.list': read("The user's playlists."),
	'playlists.listSongs': read('The songs of a playlist, in order.'),
	'playlists.create': write('Create a private playlist.'),
	'playlists.createPublic': destructive(
		'Create a playlist that anyone can see.',
	),
	'playlists.addSongs': write('Add songs to a playlist.'),
	'playlists.removeSongs': write(
		'Take songs out of a playlist. They stay in the library.',
	),
	'workspaces.list': read(
		'Workspaces: folders of songs, which users may call projects.',
	),
	'workspaces.create': write('Create a workspace.'),
	'workspaces.updateSongs': write(
		'Put songs in a workspace or take them out. A song is in one workspace at most, and members of a shared one see it.',
	),
	'voices.list': read('Voices the user can sing or speak with.'),
	'voices.start': read(
		'The page where the user records their own voice. It is in voices.list afterwards.',
	),
	'customModels.list': read('Models the user trained on their own songs.'),
	'visuals.models': read(
		'Image and video models, with lengths, resolutions, shapes and prices in Visuals credits.',
	),
	'visuals.list': read(
		"The user's images and videos, newest first, or the ones made for one song.",
	),
	'visuals.get': read(
		'Whether images and videos are ready, and their pages. Waits up to 15 seconds.',
	),
	'visuals.show': read(
		'The pictures themselves, or frames from a video, to look at.',
	),
	'visuals.download': read(
		'A link to the file of an image or video. A video with a song needs that song unlocked.',
	),
	'characters.list': read(
		'Images saved as characters, and the characters and backgrounds that Suno offers.',
	),
	'characters.save': write('Save an image as a character for videos.'),
	'images.create': visual(
		destructive(
			`Make images from a prompt. images.quote has the price. ${VISUALS_CREDITS}`,
		),
	),
	'images.quote': read('What images.create would cost. Starts nothing.'),
	'videos.create': visual(
		destructive(
			`Make a video clip from a prompt, with images and a song if you like. videos.quote has the price. ${VISUALS_CREDITS}`,
		),
	),
	'videos.quote': read('What videos.create would cost. Starts nothing.'),
	'videos.assemble': visual(
		write('Cut ready clips and images into one video over a song. Free.'),
	),
	'sequences.create': write(
		'Plan a music video as a list of shots over a song. Free.',
	),
	'sequences.get': read(
		'A planned video: its style, people, places and where each shot stands.',
	),
	'sequences.list': read("The user's planned videos."),
	'sequences.update': destructive(
		'Change a planned video: notes, people, places, and the order, length and content of its shots. It can delete shots. Free.',
	),
	'sequences.generate': destructive(
		`Make the opening images or the clips of up to 8 shots. sequences.quote has the price. Shots that come back rate_limited or unknown can be sent again with the idempotency_key of the answer, rate_limited ones after retry_after_seconds. ${VISUALS_CREDITS}`,
	),
	'sequences.quote': read(
		'What sequences.generate would cost. Starts nothing.',
	),
	'sequences.export': visual(
		write(
			'Turn a planned video into one MP4 with its song, images held and empty shots black. Free.',
		),
	),
} as const satisfies RequiredPluginEndpointMeta<typeof sunoEndpointsNested>;

const defaultAuthType = 'oauth_2' as const;

export const sunoAuthConfig = {
	oauth_2: { account: [] as const },
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseSunoPlugin<T extends SunoPluginOptions> = CorsairPlugin<
	'suno',
	typeof SunoSchema,
	typeof sunoEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalSunoPlugin = BaseSunoPlugin<SunoPluginOptions>;
export type ExternalSunoPlugin<T extends SunoPluginOptions> = BaseSunoPlugin<T>;

const OAUTH = 'https://studio-api-prod.suno.com/api/v2/external/oauth';
const AUTHORIZE_URL = `${OAUTH}/authorize/`;
const TOKEN_URL = `${OAUTH}/token/`;
const RESOURCE = 'https://api.suno.com/mcp';
const SCOPES = [
	'api:v0',
	'credits:spend',
	'download',
	'library:read',
	'library:search',
	'library:write',
	'offline_access',
	'profile:read',
];

export function suno<const T extends SunoPluginOptions>(
	// Safe: every option is optional, so an empty object satisfies the type.
	incomingOptions: SunoPluginOptions & T = {} as SunoPluginOptions & T,
): ExternalSunoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'suno',
		authConfig: sunoAuthConfig,
		// Clients register themselves at `${OAUTH}/register/` with their redirect
		// addresses. An access token lasts 15 minutes, and each renewal gives a new
		// refresh token.
		oauthConfig: {
			providerName: 'Suno',
			authUrl: AUTHORIZE_URL,
			tokenUrl: TOKEN_URL,
			scopes: SCOPES,
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { resource: RESOURCE },
		},
		schema: SunoSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: sunoEndpointsNested,
		webhooks: {} as const,
		endpointMeta: sunoEndpointMeta,
		endpointSchemas: sunoEndpointSchemas,
		webhookSchemas: {} as const,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
			DEFAULT: options.errorHandlers?.DEFAULT ?? errorHandlers.DEFAULT,
		},
		keyBuilder: async (ctx: SunoKeyBuilderContext, source) => {
			if (source !== 'endpoint') throw new AuthMissingError('suno', 'oauth_2');
			if (
				options.key &&
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false
			)
				return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, {
					plugin: 'suno',
					tokenUrl: TOKEN_URL,
				});
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'suno');
			throw new AuthMissingError('suno', 'oauth_2');
		},
	} satisfies InternalSunoPlugin;
}
