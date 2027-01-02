/**
 * Which operation runs each tool of Suno's MCP server. Suno's error texts name its
 * tools, and an agent knows only ours. test-data/tools.json is Suno's own list, and a
 * test compares the two. To read it again, with a token in MCP_TOKEN:
 * pnpm mcp-tools fetch suno --name Suno --url https://api.suno.com/mcp --out packages/suno/test-data/tools.json
 */
export const TOOLS = {
	'account-me': 'account.me',
	'account-upgrade': 'account.upgrade',
	'account-usage': 'account.usage',
	'albums-list': 'albums.list',
	'albums-list-clips': 'albums.listSongs',
	'audio-analysis': 'songs.analysis',
	'audio-costs': 'account.costs',
	'audio-covers-create': 'songs.cover',
	'audio-create': 'songs.create',
	'audio-download': 'songs.download',
	'audio-edit': 'songs.edit',
	'audio-extensions-create': 'songs.extend',
	'audio-full-song': 'songs.join',
	'audio-like': 'songs.like',
	'audio-listen': 'songs.ask',
	'audio-listen-wait': 'songs.answer',
	'audio-lyrics-alignment': 'songs.lyricsTiming',
	'audio-mashups-create': 'songs.mashup',
	'audio-midi': 'songs.toMidi',
	'audio-retrieve': 'songs.get',
	'audio-settings': 'songs.settings',
	'audio-stems-create': 'songs.splitStems',
	'audio-stems-retrieve': 'songs.getStems',
	'audio-unlike': 'songs.unlike',
	'audio-upload-complete': 'uploads.completeAudio',
	'audio-upload-create': 'uploads.audioLink',
	'audio-wait': 'songs.wait',
	'characters-list': 'characters.list',
	'characters-save': 'characters.save',
	'custom-models-list': 'customModels.list',
	'image-create': 'images.create',
	'library-liked': 'library.liked',
	'library-list': 'library.list',
	'library-search': 'library.search',
	'midi-upload-complete': 'uploads.midi',
	'midi-upload-create': 'uploads.midi',
	'playlists-add-clips': 'playlists.addSongs',
	'playlists-create': 'playlists.create',
	'playlists-list': 'playlists.list',
	'playlists-list-clips': 'playlists.listSongs',
	'playlists-remove-clips': 'playlists.removeSongs',
	'sequence-create': 'sequences.create',
	'sequence-export': 'sequences.export',
	'sequence-generate': 'sequences.generate',
	'sequence-get': 'sequences.get',
	'sequence-list': 'sequences.list',
	'sequence-update': 'sequences.update',
	'sounds-create': 'sounds.create',
	'speech-create': 'speech.create',
	'video-assemble': 'videos.assemble',
	'video-create': 'videos.create',
	'visuals-download': 'visuals.download',
	'visuals-library': 'visuals.list',
	'visuals-models': 'visuals.models',
	'visuals-show': 'visuals.show',
	'visuals-upload-complete': 'uploads.visual',
	'visuals-upload-create': 'uploads.visual',
	'visuals-wait': 'visuals.get',
	'voices-list': 'voices.list',
	'voices-start': 'voices.start',
	'workspaces-create': 'workspaces.create',
	'workspaces-list': 'workspaces.list',
	'workspaces-update-clips': 'workspaces.updateSongs',
} as const;

export type SunoTool = keyof typeof TOOLS;

/** Tools without an operation, and why. */
export const LEFT_OUT = {
	'visuals-upload-consent':
		"Only Suno's own uploader may call it, when the person presses Accept.",
} as const;

// Longest first, so that audio-listen-wait isn't read as audio-listen.
const NAMES = Object.keys(TOOLS).sort((a, b) => b.length - a.length);
const TOOL_NAME = new RegExp(
	`(?<![\\w-])(?:${NAMES.join('|')})(?![\\w-])`,
	'g',
);

/** Suno's words with our operation names in place of its tool names. */
export const withOurNames = (text: string): string =>
	text.replace(TOOL_NAME, (name) => TOOLS[name as SunoTool]);
