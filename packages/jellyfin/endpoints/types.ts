import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

/** The server reads the empty id as its root folder, so that one does not pass. */
const guid = z
	.string()
	.regex(
		/^(?![0-]+$)[0-9a-f]{8}-?([0-9a-f]{4}-?){3}[0-9a-f]{12}$/i,
		'Give the id as the server shows it: 32 hex digits',
	);

const activityLogEntryReply = z.looseObject({
	Id: id.nullish(),
	Name: text.nullish(),
	Overview: text.nullish(),
	ShortOverview: text.nullish(),
	Type: text.nullish(),
	ItemId: id.nullish(),
	Date: text.nullish(),
	UserId: id.nullish(),
	UserPrimaryImageTag: text.nullish(),
	Severity: text.nullish(),
});
const mediaSourceInfoReply = z.looseObject({
	Id: id.nullish(),
	Path: text.nullish(),
	Container: text.nullish(),
	Size: count.nullish(),
	Name: text.nullish(),
	RunTimeTicks: count.nullish(),
	Bitrate: count.nullish(),
});
const baseItemPersonReply = z.looseObject({
	Name: text.nullish(),
	Id: id.nullish(),
	Role: text.nullish(),
	Type: text.nullish(),
	PrimaryImageTag: text.nullish(),
	ImageBlurHashes: z
		.looseObject({
			Primary: z.record(z.string(), text).nullish(),
			Art: z.record(z.string(), text).nullish(),
			Backdrop: z.record(z.string(), text).nullish(),
			Banner: z.record(z.string(), text).nullish(),
			Logo: z.record(z.string(), text).nullish(),
			Thumb: z.record(z.string(), text).nullish(),
			Disc: z.record(z.string(), text).nullish(),
			Box: z.record(z.string(), text).nullish(),
			Screenshot: z.record(z.string(), text).nullish(),
			Menu: z.record(z.string(), text).nullish(),
			Chapter: z.record(z.string(), text).nullish(),
			BoxRear: z.record(z.string(), text).nullish(),
			Profile: z.record(z.string(), text).nullish(),
		})
		.nullish(),
});
const nameGuidPairReply = z.looseObject({
	Name: text.nullish(),
	Id: id.nullish(),
});
const userItemDataReply = z.looseObject({
	Rating: count.nullish(),
	PlayedPercentage: count.nullish(),
	UnplayedItemCount: count.nullish(),
	PlaybackPositionTicks: count.nullish(),
	PlayCount: count.nullish(),
	IsFavorite: flag.nullish(),
	Likes: flag.nullish(),
	LastPlayedDate: text.nullish(),
	Played: flag.nullish(),
	Key: text.nullish(),
	ItemId: id.nullish(),
});
const mediaStreamReply = z.looseObject({
	Codec: text.nullish(),
	Language: text.nullish(),
	Title: text.nullish(),
	DisplayTitle: text.nullish(),
	BitRate: count.nullish(),
	Channels: count.nullish(),
	IsDefault: flag.nullish(),
	IsForced: flag.nullish(),
	IsHearingImpaired: flag.nullish(),
	Height: count.nullish(),
	Width: count.nullish(),
	Type: text.nullish(),
	Index: count.nullish(),
	IsExternal: flag.nullish(),
	Path: text.nullish(),
});
const baseItemReply = z.looseObject({
	Name: text.nullish(),
	OriginalTitle: text.nullish(),
	Id: id.nullish(),
	PlaylistItemId: id.nullish(),
	DateCreated: text.nullish(),
	Container: text.nullish(),
	ForcedSortName: text.nullish(),
	PremiereDate: text.nullish(),
	MediaSources: z.array(mediaSourceInfoReply).nullish(),
	CriticRating: count.nullish(),
	Path: text.nullish(),
	OfficialRating: text.nullish(),
	CustomRating: text.nullish(),
	ChannelId: id.nullish(),
	ChannelName: text.nullish(),
	Overview: text.nullish(),
	Taglines: z.array(text).nullish(),
	Genres: z.array(text).nullish(),
	CommunityRating: count.nullish(),
	RunTimeTicks: count.nullish(),
	ProductionYear: count.nullish(),
	IndexNumber: count.nullish(),
	IndexNumberEnd: count.nullish(),
	ParentIndexNumber: count.nullish(),
	ProviderIds: z.record(z.string(), text).nullish(),
	IsFolder: flag.nullish(),
	ParentId: id.nullish(),
	Type: text.nullish(),
	People: z.array(baseItemPersonReply).nullish(),
	Studios: z.array(nameGuidPairReply).nullish(),
	UserData: userItemDataReply.nullish(),
	RecursiveItemCount: count.nullish(),
	ChildCount: count.nullish(),
	SeriesName: text.nullish(),
	SeriesId: id.nullish(),
	SeasonId: id.nullish(),
	Status: text.nullish(),
	AirTime: text.nullish(),
	AirDays: z.array(text).nullish(),
	Tags: z.array(text).nullish(),
	Artists: z.array(text).nullish(),
	Album: text.nullish(),
	CollectionType: text.nullish(),
	AlbumId: id.nullish(),
	AlbumArtist: text.nullish(),
	SeasonName: text.nullish(),
	MediaStreams: z.array(mediaStreamReply).nullish(),
	ImageTags: z.record(z.string(), text).nullish(),
	MediaType: text.nullish(),
	EndDate: text.nullish(),
	LockedFields: z.array(text).nullish(),
	LockData: flag.nullish(),
	SeriesTimerId: id.nullish(),
	StartDate: text.nullish(),
	EpisodeTitle: text.nullish(),
	IsSeries: flag.nullish(),
	IsLive: flag.nullish(),
	TimerId: id.nullish(),
});
const deviceInfoReply = z.looseObject({
	Name: text.nullish(),
	CustomName: text.nullish(),
	Id: id.nullish(),
	LastUserName: text.nullish(),
	AppName: text.nullish(),
	AppVersion: text.nullish(),
	LastUserId: id.nullish(),
	DateLastActivity: text.nullish(),
});
const nameValuePairReply = z.looseObject({
	Name: text.nullish(),
	Value: text.nullish(),
});
const queryFiltersReply = z.looseObject({
	Genres: z.array(nameGuidPairReply).nullish(),
	Tags: z.array(text).nullish(),
	AudioLanguages: z.array(nameValuePairReply).nullish(),
	SubtitleLanguages: z.array(nameValuePairReply).nullish(),
});
const imageInfoReply = z.looseObject({
	ImageType: text.nullish(),
	ImageIndex: count.nullish(),
	ImageTag: text.nullish(),
	Path: text.nullish(),
	BlurHash: text.nullish(),
	Height: count.nullish(),
	Width: count.nullish(),
	Size: count.nullish(),
});
const remoteSearchResultReply = z.looseObject({
	Name: text.nullish(),
	ProviderIds: z.record(z.string(), text).nullish(),
	ProductionYear: count.nullish(),
	IndexNumber: count.nullish(),
	IndexNumberEnd: count.nullish(),
	ParentIndexNumber: count.nullish(),
	PremiereDate: text.nullish(),
	ImageUrl: text.nullish(),
	SearchProviderName: text.nullish(),
	Overview: text.nullish(),
	AlbumArtist: open.nullish(),
	Artists: z.array(open).nullish(),
});
const itemCountsReply = z.looseObject({
	MovieCount: count.nullish(),
	SeriesCount: count.nullish(),
	EpisodeCount: count.nullish(),
	ArtistCount: count.nullish(),
	ProgramCount: count.nullish(),
	TrailerCount: count.nullish(),
	SongCount: count.nullish(),
	AlbumCount: count.nullish(),
	MusicVideoCount: count.nullish(),
	BoxSetCount: count.nullish(),
	BookCount: count.nullish(),
	ItemCount: count.nullish(),
});
const mediaPathInfoReply = z.looseObject({ Path: text.nullish() });
const libraryOptionsReply = z.looseObject({
	Enabled: flag.nullish(),
	EnableRealtimeMonitor: flag.nullish(),
	PathInfos: z.array(mediaPathInfoReply).nullish(),
	SaveLocalMetadata: flag.nullish(),
	EnableInternetProviders: flag.nullish(),
	AutomaticRefreshIntervalDays: count.nullish(),
	PreferredMetadataLanguage: text.nullish(),
	MetadataCountryCode: text.nullish(),
});
const virtualFolderInfoReply = z.looseObject({
	Name: text.nullish(),
	Locations: z.array(text).nullish(),
	CollectionType: text.nullish(),
	LibraryOptions: libraryOptionsReply.nullish(),
	ItemId: id.nullish(),
	PrimaryImageItemId: id.nullish(),
	RefreshProgress: count.nullish(),
	RefreshStatus: text.nullish(),
});
const guideInfoReply = z.looseObject({
	StartDate: text.nullish(),
	EndDate: text.nullish(),
});
const liveTvServiceInfoReply = z.looseObject({
	Name: text.nullish(),
	HomePageUrl: text.nullish(),
	Status: text.nullish(),
	StatusMessage: text.nullish(),
	Version: text.nullish(),
	HasUpdateAvailable: flag.nullish(),
	IsVisible: flag.nullish(),
	Tuners: z.array(text).nullish(),
});
const liveTvInfoReply = z.looseObject({
	Services: z.array(liveTvServiceInfoReply).nullish(),
	IsEnabled: flag.nullish(),
	EnabledUsers: z.array(text).nullish(),
});
const seriesTimerInfoReply = z.looseObject({
	Id: id.nullish(),
	ChannelId: id.nullish(),
	ChannelName: text.nullish(),
	ProgramId: id.nullish(),
	Name: text.nullish(),
	Overview: text.nullish(),
	StartDate: text.nullish(),
	EndDate: text.nullish(),
	Priority: count.nullish(),
	PrePaddingSeconds: count.nullish(),
	PostPaddingSeconds: count.nullish(),
	KeepUntil: text.nullish(),
	RecordAnyTime: flag.nullish(),
	SkipEpisodesInLibrary: flag.nullish(),
	RecordAnyChannel: flag.nullish(),
	KeepUpTo: count.nullish(),
	RecordNewOnly: flag.nullish(),
	Days: z.array(text).nullish(),
});
const timerInfoReply = z.looseObject({
	Id: id.nullish(),
	ChannelId: id.nullish(),
	ChannelName: text.nullish(),
	ProgramId: id.nullish(),
	Name: text.nullish(),
	Overview: text.nullish(),
	StartDate: text.nullish(),
	EndDate: text.nullish(),
	Priority: count.nullish(),
	PrePaddingSeconds: count.nullish(),
	PostPaddingSeconds: count.nullish(),
	KeepUntil: text.nullish(),
	Status: text.nullish(),
	SeriesTimerId: id.nullish(),
});
const lyricMetadataReply = z.looseObject({
	Artist: text.nullish(),
	Album: text.nullish(),
	Title: text.nullish(),
	Author: text.nullish(),
	Length: count.nullish(),
	By: text.nullish(),
	Offset: count.nullish(),
	Creator: text.nullish(),
	Version: text.nullish(),
	IsSynced: flag.nullish(),
});
const lyricLineCueReply = z.looseObject({
	Position: count.nullish(),
	EndPosition: count.nullish(),
	Start: count.nullish(),
	End: count.nullish(),
});
const lyricLineReply = z.looseObject({
	Text: text.nullish(),
	Start: count.nullish(),
	Cues: z.array(lyricLineCueReply).nullish(),
});
const lyricReply = z.looseObject({
	Metadata: lyricMetadataReply.nullish(),
	Lyrics: z.array(lyricLineReply).nullish(),
});
const remoteLyricInfoReply = z.looseObject({
	Id: id.nullish(),
	ProviderName: text.nullish(),
	Lyrics: lyricReply.nullish(),
});
const mediaSegmentReply = z.looseObject({
	Id: id.nullish(),
	ItemId: id.nullish(),
	Type: text.nullish(),
	StartTicks: count.nullish(),
	EndTicks: count.nullish(),
});
const recommendationReply = z.looseObject({
	Items: z.array(baseItemReply).nullish(),
	RecommendationType: text.nullish(),
	BaselineItemName: text.nullish(),
	CategoryId: id.nullish(),
});
const pluginInfoReply = z.looseObject({
	Name: text.nullish(),
	Version: text.nullish(),
	ConfigurationFileName: text.nullish(),
	Description: text.nullish(),
	Id: id.nullish(),
	CanUninstall: flag.nullish(),
	HasImage: flag.nullish(),
	Status: text.nullish(),
});
const remoteImageInfoReply = z.looseObject({
	ProviderName: text.nullish(),
	Url: text.nullish(),
	ThumbnailUrl: text.nullish(),
	Height: count.nullish(),
	Width: count.nullish(),
	CommunityRating: count.nullish(),
	VoteCount: count.nullish(),
	Language: text.nullish(),
	Type: text.nullish(),
	RatingType: text.nullish(),
});
const taskResultReply = z.looseObject({
	StartTimeUtc: text.nullish(),
	EndTimeUtc: text.nullish(),
	Status: text.nullish(),
	Name: text.nullish(),
	Key: text.nullish(),
	Id: id.nullish(),
	ErrorMessage: text.nullish(),
	LongErrorMessage: text.nullish(),
});
const taskTriggerInfoReply = z.looseObject({
	Type: text.nullish(),
	TimeOfDayTicks: count.nullish(),
	IntervalTicks: count.nullish(),
	DayOfWeek: text.nullish(),
	MaxRuntimeTicks: count.nullish(),
});
const taskInfoReply = z.looseObject({
	Name: text.nullish(),
	State: text.nullish(),
	CurrentProgressPercentage: count.nullish(),
	Id: id.nullish(),
	LastExecutionResult: taskResultReply.nullish(),
	Triggers: z.array(taskTriggerInfoReply).nullish(),
	Description: text.nullish(),
	Category: text.nullish(),
	IsHidden: flag.nullish(),
	Key: text.nullish(),
});
const searchHintReply = z.looseObject({
	ItemId: id.nullish(),
	Id: id.nullish(),
	Name: text.nullish(),
	MatchedTerm: text.nullish(),
	IndexNumber: count.nullish(),
	ProductionYear: count.nullish(),
	ParentIndexNumber: count.nullish(),
	PrimaryImageTag: text.nullish(),
	ThumbImageTag: text.nullish(),
	ThumbImageItemId: id.nullish(),
	BackdropImageTag: text.nullish(),
	BackdropImageItemId: id.nullish(),
	Type: text.nullish(),
	IsFolder: flag.nullish(),
	RunTimeTicks: count.nullish(),
	MediaType: text.nullish(),
	StartDate: text.nullish(),
	EndDate: text.nullish(),
	Series: text.nullish(),
	Status: text.nullish(),
	Album: text.nullish(),
	AlbumId: id.nullish(),
	AlbumArtist: text.nullish(),
	Artists: z.array(text).nullish(),
	SongCount: count.nullish(),
	EpisodeCount: count.nullish(),
	ChannelId: id.nullish(),
	ChannelName: text.nullish(),
	PrimaryImageAspectRatio: count.nullish(),
});
const playerStateInfoReply = z.looseObject({
	PositionTicks: count.nullish(),
	CanSeek: flag.nullish(),
	IsPaused: flag.nullish(),
	IsMuted: flag.nullish(),
	VolumeLevel: count.nullish(),
	AudioStreamIndex: count.nullish(),
	SubtitleStreamIndex: count.nullish(),
	MediaSourceId: id.nullish(),
	PlayMethod: text.nullish(),
	RepeatMode: text.nullish(),
	PlaybackOrder: text.nullish(),
	LiveStreamId: id.nullish(),
});
const sessionInfoReply = z.looseObject({
	PlayState: playerStateInfoReply.nullish(),
	RemoteEndPoint: text.nullish(),
	PlayableMediaTypes: z.array(text).nullish(),
	Id: id.nullish(),
	UserId: id.nullish(),
	UserName: text.nullish(),
	Client: text.nullish(),
	LastActivityDate: text.nullish(),
	DeviceName: text.nullish(),
	DeviceType: text.nullish(),
	NowPlayingItem: baseItemReply.nullish(),
	DeviceId: id.nullish(),
	ApplicationVersion: text.nullish(),
	IsActive: flag.nullish(),
	SupportsMediaControl: flag.nullish(),
	SupportsRemoteControl: flag.nullish(),
	SupportedCommands: z.array(text).nullish(),
});
const remoteSubtitleInfoReply = z.looseObject({
	ThreeLetterISOLanguageName: text.nullish(),
	Id: id.nullish(),
	ProviderName: text.nullish(),
	Name: text.nullish(),
	Format: text.nullish(),
	Author: text.nullish(),
	Comment: text.nullish(),
	DateCreated: text.nullish(),
	CommunityRating: count.nullish(),
	FrameRate: count.nullish(),
	DownloadCount: count.nullish(),
	IsHashMatch: flag.nullish(),
	AiTranslated: flag.nullish(),
	MachineTranslated: flag.nullish(),
	Forced: flag.nullish(),
	HearingImpaired: flag.nullish(),
});
const folderStorageReply = z.looseObject({
	Path: text.nullish(),
	FreeSpace: count.nullish(),
	UsedSpace: count.nullish(),
	StorageType: text.nullish(),
	DeviceId: id.nullish(),
});
const libraryStorageReply = z.looseObject({
	Id: id.nullish(),
	Name: text.nullish(),
	Folders: z.array(folderStorageReply).nullish(),
});
const logFileReply = z.looseObject({
	DateCreated: text.nullish(),
	DateModified: text.nullish(),
	Size: count.nullish(),
	Name: text.nullish(),
});
const accessScheduleReply = z.looseObject({
	Id: id.nullish(),
	UserId: id.nullish(),
	DayOfWeek: text.nullish(),
	StartHour: count.nullish(),
	EndHour: count.nullish(),
});
const userPolicyReply = z.looseObject({
	IsAdministrator: flag.nullish(),
	IsHidden: flag.nullish(),
	EnableCollectionManagement: flag.nullish(),
	EnableSubtitleManagement: flag.nullish(),
	EnableLyricManagement: flag.nullish(),
	IsDisabled: flag.nullish(),
	MaxParentalRating: count.nullish(),
	MaxParentalSubRating: count.nullish(),
	BlockedTags: z.array(text).nullish(),
	AllowedTags: z.array(text).nullish(),
	EnableUserPreferenceAccess: flag.nullish(),
	AccessSchedules: z.array(accessScheduleReply).nullish(),
	BlockUnratedItems: z.array(text).nullish(),
	EnableRemoteControlOfOtherUsers: flag.nullish(),
	EnableSharedDeviceControl: flag.nullish(),
	EnableRemoteAccess: flag.nullish(),
	EnableLiveTvManagement: flag.nullish(),
	EnableLiveTvAccess: flag.nullish(),
	EnableMediaPlayback: flag.nullish(),
	EnableAudioPlaybackTranscoding: flag.nullish(),
	EnableVideoPlaybackTranscoding: flag.nullish(),
	EnablePlaybackRemuxing: flag.nullish(),
	ForceRemoteSourceTranscoding: flag.nullish(),
	EnableContentDeletion: flag.nullish(),
	EnableContentDeletionFromFolders: z.array(text).nullish(),
	EnableContentDownloading: flag.nullish(),
	EnableSyncTranscoding: flag.nullish(),
	EnableMediaConversion: flag.nullish(),
	EnabledDevices: z.array(text).nullish(),
	EnableAllDevices: flag.nullish(),
	EnabledChannels: z.array(text).nullish(),
	EnableAllChannels: flag.nullish(),
	EnabledFolders: z.array(text).nullish(),
	EnableAllFolders: flag.nullish(),
	InvalidLoginAttemptCount: count.nullish(),
	LoginAttemptsBeforeLockout: count.nullish(),
	MaxActiveSessions: count.nullish(),
	EnablePublicSharing: flag.nullish(),
	BlockedMediaFolders: z.array(text).nullish(),
	BlockedChannels: z.array(text).nullish(),
	RemoteClientBitrateLimit: count.nullish(),
	AuthenticationProviderId: id.nullish(),
	PasswordResetProviderId: id.nullish(),
	SyncPlayAccess: text.nullish(),
});
const userReply = z.looseObject({
	Name: text.nullish(),
	Id: id.nullish(),
	HasPassword: flag.nullish(),
	LastLoginDate: text.nullish(),
	LastActivityDate: text.nullish(),
	Policy: userPolicyReply.nullish(),
});

export const jellyfinEndpointInputSchemas = {
	'activity.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		minDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only entries from this time on'),
		maxDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only entries up to this time'),
		hasUserId: z
			.boolean()
			.optional()
			.describe('true gives only entries about a user'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only entries with this in the title'),
		username: z
			.string()
			.min(1)
			.optional()
			.describe('Only entries about this user, by name'),
	}),
	'artists.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
		genres: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these genres, by name'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		sortBy: z
			.array(
				z.enum([
					'SortName',
					'Random',
					'DateCreated',
					'PremiereDate',
					'DatePlayed',
					'PlayCount',
					'CommunityRating',
					'CriticRating',
					'ProductionYear',
					'OfficialRating',
					'Runtime',
					'Album',
					'AlbumArtist',
					'Artist',
					'DateLastContentAdded',
					'ParentIndexNumber',
					'IndexNumber',
					'AiredEpisodeOrder',
					'IsFavoriteOrLiked',
					'Name',
					'StartDate',
				]),
			)
			.min(1)
			.optional()
			.describe('What to sort by, the first one first'),
		sortOrder: z
			.array(z.enum(['Ascending', 'Descending']))
			.min(1)
			.optional()
			.describe('Ascending or Descending, one for each sortBy'),
	}),
	'collections.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		ids: z.array(guid).min(1).describe('Items to put in it'),
	}),
	'collections.addItems': z.strictObject({
		collectionId: guid.describe('Id of the collection'),
		ids: z.array(guid).min(1).describe('Items to add'),
	}),
	'collections.removeItems': z.strictObject({
		collectionId: guid.describe('Id of the collection'),
		ids: z.array(guid).min(1).describe('Items to take out'),
	}),
	'devices.list': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'devices.delete': z.strictObject({
		id: z
			.array(z.string().min(1))
			.min(1)
			.max(20)
			.describe('Ids of the devices, from devices.list'),
	}),
	'items.getFilters': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
	}),
	'genres.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'images.list': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'images.get': z.strictObject({
		itemId: guid.describe('Id of the item'),
		imageType: z
			.enum([
				'Primary',
				'Art',
				'Backdrop',
				'Banner',
				'Logo',
				'Thumb',
				'Disc',
				'Box',
				'BoxRear',
				'Menu',
			])
			.describe('Kind of picture. Primary is the poster or cover'),
	}),
	'images.upload': z.strictObject({
		itemId: guid.describe('Id of the item'),
		imageType: z
			.enum([
				'Primary',
				'Art',
				'Backdrop',
				'Banner',
				'Logo',
				'Thumb',
				'Disc',
				'Box',
				'BoxRear',
				'Menu',
			])
			.describe('Kind of picture. Primary is the poster or cover'),
		image: FileInputSchema.describe('The picture: JPEG, PNG, WebP or GIF'),
	}),
	'images.delete': z
		.strictObject({
			itemId: guid.describe('Id of the item'),
			imageType: z
				.enum([
					'Primary',
					'Art',
					'Backdrop',
					'Banner',
					'Logo',
					'Thumb',
					'Disc',
					'Box',
					'BoxRear',
					'Menu',
				])
				.describe('Kind of picture. Primary is the poster or cover'),
			imageIndex: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Which backdrop, from 0. After a delete the others move up'),
		})
		.refine(
			({ imageType, imageIndex }) =>
				imageType !== 'Backdrop' || imageIndex !== undefined,
			'Give imageIndex: an item can have several backdrops',
		),
	'items.listInstantMix': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
	}),
	'metadata.identify': z.strictObject({
		itemId: guid.describe('Id of the item'),
		replaceAllImages: z
			.boolean()
			.describe(
				'true also replaces all pictures. The server does that when nothing is said, so it has to be said',
			),
		ProviderIds: z
			.record(z.string().min(1), z.string().min(1))
			.refine((ids) => Object.keys(ids).length > 0, 'Give the ids of the match')
			.describe('Ids of the match in other databases, as the search gave them'),
		Name: z.string().min(1).optional().describe('Title'),
		ProductionYear: z.number().int().optional().describe('Year'),
		SearchProviderName: z
			.string()
			.min(1)
			.optional()
			.describe('Source of the match, as the search gave it'),
	}),
	'metadata.searchMovies': z
		.strictObject({
			ItemId: guid
				.optional()
				.describe(
					'Item to find the right match for. Its file name is used too',
				),
			Name: z.string().min(1).optional().describe('Title to look for'),
			Year: z.number().int().optional().describe('Year it came out'),
			ProviderIds: z
				.record(z.string().min(1), z.string().min(1))
				.optional()
				.describe('Ids to look up, such as an Imdb one'),
			IncludeDisabledProviders: z
				.boolean()
				.optional()
				.describe('true also asks sources that are turned off for the library'),
		})
		.refine(
			({ Name, ProviderIds, ItemId }) => Boolean(Name || ProviderIds || ItemId),
			'Give Name, ProviderIds or ItemId',
		),
	'metadata.searchShows': z
		.strictObject({
			ItemId: guid
				.optional()
				.describe(
					'Item to find the right match for. Its file name is used too',
				),
			Name: z.string().min(1).optional().describe('Title to look for'),
			Year: z.number().int().optional().describe('Year it came out'),
			ProviderIds: z
				.record(z.string().min(1), z.string().min(1))
				.optional()
				.describe('Ids to look up, such as an Imdb one'),
			IncludeDisabledProviders: z
				.boolean()
				.optional()
				.describe('true also asks sources that are turned off for the library'),
		})
		.refine(
			({ Name, ProviderIds, ItemId }) => Boolean(Name || ProviderIds || ItemId),
			'Give Name, ProviderIds or ItemId',
		),
	'metadata.refresh': z.strictObject({
		itemId: guid.describe('Id of the item'),
	}),
	'metadata.replace': z.strictObject({
		itemId: guid.describe('Id of the item'),
		replaceAllImages: z.boolean().describe('true also replaces all pictures'),
	}),
	'items.search': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		hasSubtitles: z
			.boolean()
			.optional()
			.describe('true gives only items with subtitles'),
		is4K: z.boolean().optional().describe('true gives only 4K video'),
		isMissing: z
			.boolean()
			.optional()
			.describe('true gives episodes that are not on the server'),
		isUnaired: z
			.boolean()
			.optional()
			.describe('true gives episodes that have not aired yet'),
		minCommunityRating: z
			.number()
			.optional()
			.describe('Lowest community rating, from 0 to 10'),
		minCriticRating: z
			.number()
			.optional()
			.describe('Lowest critic rating, from 0 to 100'),
		minDateLastSaved: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only what was changed since then'),
		hasOverview: z
			.boolean()
			.optional()
			.describe('false finds items without a description'),
		hasImdbId: z
			.boolean()
			.optional()
			.describe('false finds items without an IMDb id'),
		hasTmdbId: z
			.boolean()
			.optional()
			.describe('false finds items without a TMDb id'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		recursive: z
			.boolean()
			.optional()
			.describe(
				'true looks in folders below too. Without it only the top level is searched, so set it with searchTerm or includeItemTypes',
			),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		sortOrder: z
			.array(z.enum(['Ascending', 'Descending']))
			.min(1)
			.optional()
			.describe('Ascending or Descending, one for each sortBy'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		excludeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Not these kinds of item'),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		filters: z
			.array(
				z.enum([
					'IsFolder',
					'IsNotFolder',
					'IsUnplayed',
					'IsPlayed',
					'IsFavorite',
					'IsResumable',
					'Likes',
					'Dislikes',
					'IsFavoriteOrLikes',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'States such as IsUnplayed, IsPlayed, IsFavorite or IsResumable. They need userId',
			),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
		mediaTypes: z
			.array(z.enum(['Unknown', 'Video', 'Audio', 'Photo', 'Book']))
			.min(1)
			.optional()
			.describe('Only Video, Audio, Photo or Book'),
		sortBy: z
			.array(
				z.enum([
					'SortName',
					'Random',
					'DateCreated',
					'PremiereDate',
					'DatePlayed',
					'PlayCount',
					'CommunityRating',
					'CriticRating',
					'ProductionYear',
					'OfficialRating',
					'Runtime',
					'Album',
					'AlbumArtist',
					'Artist',
					'DateLastContentAdded',
					'ParentIndexNumber',
					'IndexNumber',
					'AiredEpisodeOrder',
					'IsFavoriteOrLiked',
					'Name',
					'StartDate',
				]),
			)
			.min(1)
			.optional()
			.describe('What to sort by, the first one first'),
		isPlayed: z
			.boolean()
			.optional()
			.describe(
				'true gives watched items, false what is not watched. It needs userId',
			),
		genres: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these genres, by name'),
		officialRatings: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these age ratings, such as PG-13'),
		tags: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only items with one of these tags'),
		years: z
			.array(z.number().int().min(1).max(9999))
			.min(1)
			.optional()
			.describe('Only items from these years'),
		person: z
			.string()
			.min(1)
			.optional()
			.describe('Only items with this person, by name'),
		studios: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only from these studios, by name'),
		artists: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only by these artists, by name'),
		albums: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only from these albums, by name'),
		ids: z.array(guid).min(1).optional().describe('Only these items'),
		seriesStatus: z
			.array(z.enum(['Continuing', 'Ended', 'Unreleased']))
			.min(1)
			.optional()
			.describe('Only shows that are Continuing, Ended or Unreleased'),
		nameStartsWith: z
			.string()
			.min(1)
			.optional()
			.describe('Only names that start with this'),
	}),
	'items.getUserData': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'items.setUserData': z
		.strictObject({
			itemId: guid.describe('Id of the item'),
			userId: guid.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
			PlaybackPositionTicks: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Where to go on, in ticks: 600,000,000 are one minute. 0 starts over',
				),
			PlayCount: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How often it was watched'),
			LastPlayedDate: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When it was last watched'),
		})
		.refine(
			({ itemId: _0, userId: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'items.listResumable': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		mediaTypes: z
			.array(z.enum(['Unknown', 'Video', 'Audio', 'Photo', 'Book']))
			.min(1)
			.optional()
			.describe('Only Video, Audio, Photo or Book'),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
	}),
	'items.get': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'metadata.update': z
		.strictObject({
			itemId: guid.describe('Id of the item'),
			Name: z.string().min(1).optional().describe('Title'),
			ForcedSortName: z
				.string()
				.optional()
				.describe('Name to sort by, where it differs from the title'),
			OriginalTitle: z
				.string()
				.optional()
				.describe('Title in the original language'),
			Overview: z.string().optional().describe('Description'),
			Taglines: z
				.array(z.string())
				.min(0)
				.max(1)
				.optional()
				.describe('One tagline in a list. An empty list removes it'),
			Genres: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('All genres. They replace the ones it has'),
			Studios: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('All studios, by name. They replace the ones it has'),
			People: z
				.array(
					z.object({
						Name: z.string().min(1),
						Type: z.enum([
							'Actor',
							'Director',
							'Writer',
							'Producer',
							'GuestStar',
							'Composer',
							'Conductor',
							'Lyricist',
							'Arranger',
							'Engineer',
							'Mixer',
							'Remixer',
							'Creator',
							'Artist',
							'AlbumArtist',
							'Author',
							'Illustrator',
							'Penciller',
							'Inker',
							'Colorist',
							'Letterer',
							'CoverArtist',
							'Editor',
							'Translator',
							'Narrator',
							'Unknown',
						]),
						Role: z.string().nullable().optional(),
					}),
				)
				.optional()
				.describe(
					'All people. They replace the ones it has, so to add one send the list of items.get with it. Its other fields are left out',
				),
			ProductionYear: z
				.number()
				.int()
				.min(1)
				.max(9999)
				.nullable()
				.optional()
				.describe('Year it came out. null removes it'),
			PremiereDate: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('Day it came out. null removes it'),
			CommunityRating: z
				.number()
				.min(0)
				.max(10)
				.nullable()
				.optional()
				.describe('Rating from 0 to 10. null removes it'),
			CriticRating: z
				.number()
				.min(0)
				.max(100)
				.nullable()
				.optional()
				.describe('Critic rating from 0 to 100. null removes it'),
			IndexNumber: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Number of the episode, season or song'),
			ParentIndexNumber: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Number of the season or disc'),
			ProviderIds: z
				.partialRecord(
					z.enum([
						'Tmdb',
						'Imdb',
						'Tvdb',
						'MusicBrainzAlbum',
						'MusicBrainzArtist',
						'MusicBrainzTrack',
						'TmdbCollection',
					]),
					z.string(),
				)
				.refine((ids) => Object.keys(ids).length > 0, 'Give at least one id')
				.optional()
				.describe(
					'Ids in other databases to set, such as Tmdb. The others stay, and an empty text removes one',
				),
			LockData: z
				.boolean()
				.optional()
				.describe(
					'true keeps the metadata as it is when the server refreshes it. On a folder or show it counts for everything in it',
				),
		})
		.refine(
			({ itemId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'metadata.setRatingAndTags': z
		.strictObject({
			itemId: guid.describe('Id of the item'),
			OfficialRating: z
				.string()
				.optional()
				.describe('Age rating, such as PG-13. An empty text removes it'),
			Tags: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('All tags. They replace the ones it has'),
		})
		.refine(
			({ itemId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'items.delete': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'items.listAncestors': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'items.listCollections': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
	}),
	'items.download': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'items.listSimilar': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
	}),
	'items.count': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
	}),
	'libraries.scan': z.strictObject({}),
	'libraries.list': z.strictObject({}),
	'libraries.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		collectionType: z
			.enum([
				'movies',
				'tvshows',
				'music',
				'musicvideos',
				'homevideos',
				'books',
				'mixed',
			])
			.describe('Kind of library'),
		paths: z.array(z.string().min(1)).min(1).describe('Folders on the server'),
		refreshLibrary: z
			.boolean()
			.optional()
			.describe('true scans the libraries afterwards'),
		PreferredMetadataLanguage: z
			.string()
			.min(1)
			.optional()
			.describe('Language for descriptions, such as en'),
		MetadataCountryCode: z
			.string()
			.min(1)
			.optional()
			.describe('Country for age ratings, such as US'),
		EnableRealtimeMonitor: z
			.boolean()
			.optional()
			.describe('true notices new files by itself'),
	}),
	'libraries.delete': z.strictObject({
		name: z.string().trim().min(1).describe('Name of the library'),
		refreshLibrary: z
			.boolean()
			.optional()
			.describe('true scans the libraries afterwards'),
	}),
	'libraries.rename': z.strictObject({
		name: z.string().trim().min(1).describe('Name it has now'),
		newName: z.string().trim().min(1).describe('New name'),
		refreshLibrary: z
			.boolean()
			.optional()
			.describe('true scans the libraries afterwards'),
	}),
	'libraries.addPath': z.strictObject({
		refreshLibrary: z
			.boolean()
			.optional()
			.describe('true scans the libraries afterwards'),
		Name: z.string().min(1).describe('Name of the library'),
		Path: z.string().min(1).describe('Folder on the server'),
	}),
	'libraries.removePath': z.strictObject({
		name: z.string().trim().min(1).describe('Name of the library'),
		path: z.string().trim().min(1).describe('Folder to take out'),
		refreshLibrary: z
			.boolean()
			.optional()
			.describe('true scans the libraries afterwards'),
	}),
	'liveTv.listChannels': z.strictObject({
		type: z.enum(['TV', 'Radio']).optional().describe('TV or Radio'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
	}),
	'liveTv.getGuideInfo': z.strictObject({}),
	'liveTv.getInfo': z.strictObject({}),
	'liveTv.listPrograms': z.strictObject({
		channelIds: z.array(guid).min(1).optional().describe('Only these channels'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		minStartDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only what starts at this time or later'),
		isAiring: z.boolean().optional().describe('true gives only what is on now'),
		maxStartDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only what starts at this time or earlier'),
		minEndDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only what ends at this time or later'),
		isMovie: z.boolean().optional().describe('true gives only movies'),
		isSeries: z.boolean().optional().describe('true gives only shows'),
		isNews: z.boolean().optional().describe('true gives only news'),
		isKids: z
			.boolean()
			.optional()
			.describe('true gives only programs for children'),
		isSports: z.boolean().optional().describe('true gives only sports'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		sortBy: z
			.array(
				z.enum([
					'SortName',
					'Random',
					'DateCreated',
					'PremiereDate',
					'DatePlayed',
					'PlayCount',
					'CommunityRating',
					'CriticRating',
					'ProductionYear',
					'OfficialRating',
					'Runtime',
					'Album',
					'AlbumArtist',
					'Artist',
					'DateLastContentAdded',
					'ParentIndexNumber',
					'IndexNumber',
					'AiredEpisodeOrder',
					'IsFavoriteOrLiked',
					'Name',
					'StartDate',
				]),
			)
			.min(1)
			.optional()
			.describe('What to sort by, the first one first'),
		sortOrder: z
			.array(z.enum(['Ascending', 'Descending']))
			.min(1)
			.optional()
			.describe('Ascending or Descending, one for each sortBy'),
		genres: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these genres, by name'),
		seriesTimerId: id.optional().describe('Only from this series recording'),
	}),
	'liveTv.getProgram': z.strictObject({
		programId: segment.describe('Id of the program, from liveTv.listPrograms'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'liveTv.listRecommended': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		isAiring: z.boolean().optional().describe('true gives only what is on now'),
		isSeries: z.boolean().optional().describe('true gives only shows'),
		isMovie: z.boolean().optional().describe('true gives only movies'),
		isNews: z.boolean().optional().describe('true gives only news'),
		isKids: z
			.boolean()
			.optional()
			.describe('true gives only programs for children'),
		isSports: z.boolean().optional().describe('true gives only sports'),
	}),
	'liveTv.listRecordings': z.strictObject({
		channelId: id.optional().describe('Only this channel'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		isInProgress: z
			.boolean()
			.optional()
			.describe('true gives only what is being recorded now'),
		seriesTimerId: id.optional().describe('Only from this series recording'),
	}),
	'liveTv.listSeriesTimers': z.strictObject({
		sortOrder: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe('Ascending or Descending'),
	}),
	'liveTv.recordSeries': z.strictObject({
		ProgramId: id.describe(
			'Any program of the series, from liveTv.listPrograms',
		),
		PrePaddingSeconds: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Seconds to start early'),
		PostPaddingSeconds: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Seconds to go on after the end'),
		RecordAnyTime: z
			.boolean()
			.optional()
			.describe('true records it at any time of day'),
		RecordAnyChannel: z
			.boolean()
			.optional()
			.describe('true records it on any channel'),
		RecordNewOnly: z
			.boolean()
			.optional()
			.describe('true records only new episodes'),
		SkipEpisodesInLibrary: z
			.boolean()
			.optional()
			.describe('true skips episodes the library has'),
		Days: z
			.array(
				z.enum([
					'Sunday',
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
					'Saturday',
				]),
			)
			.min(1)
			.optional()
			.describe('Days to record on'),
	}),
	'liveTv.updateSeriesTimer': z
		.strictObject({
			timerId: segment.describe('Id of the planned recording'),
			PrePaddingSeconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Seconds to start early'),
			PostPaddingSeconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Seconds to go on after the end'),
			RecordAnyTime: z
				.boolean()
				.optional()
				.describe('true records it at any time of day'),
			RecordAnyChannel: z
				.boolean()
				.optional()
				.describe('true records it on any channel'),
			RecordNewOnly: z
				.boolean()
				.optional()
				.describe('true records only new episodes'),
			SkipEpisodesInLibrary: z
				.boolean()
				.optional()
				.describe('true skips episodes the library has'),
			KeepUpTo: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Most recordings to keep, older ones are deleted. 0 keeps all',
				),
			Days: z
				.array(
					z.enum([
						'Sunday',
						'Monday',
						'Tuesday',
						'Wednesday',
						'Thursday',
						'Friday',
						'Saturday',
					]),
				)
				.min(1)
				.optional()
				.describe('Days to record on'),
		})
		.refine(
			({ timerId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'liveTv.cancelSeriesTimer': z.strictObject({
		timerId: segment.describe('Id of the planned recording'),
	}),
	'liveTv.listTimers': z.strictObject({
		channelId: id.optional().describe('Only this channel'),
		seriesTimerId: id.optional().describe('Only from this series recording'),
		isActive: z
			.boolean()
			.optional()
			.describe('true gives only recordings that run now'),
		isScheduled: z
			.boolean()
			.optional()
			.describe('true gives only recordings that are still to come'),
	}),
	'liveTv.recordProgram': z.strictObject({
		ProgramId: id.describe('Program to record, from liveTv.listPrograms'),
		PrePaddingSeconds: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Seconds to start early'),
		PostPaddingSeconds: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Seconds to go on after the end'),
	}),
	'liveTv.getTimer': z.strictObject({
		timerId: segment.describe('Id of the planned recording'),
	}),
	'liveTv.updateTimer': z
		.strictObject({
			timerId: segment.describe('Id of the planned recording'),
			PrePaddingSeconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Seconds to start early'),
			PostPaddingSeconds: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Seconds to go on after the end'),
		})
		.refine(
			({ timerId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'liveTv.cancelTimer': z.strictObject({
		timerId: segment.describe('Id of the planned recording'),
	}),
	'lyrics.get': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'lyrics.delete': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'lyrics.search': z.strictObject({ itemId: guid.describe('Id of the item') }),
	'lyrics.download': z.strictObject({
		itemId: guid.describe('Id of the item'),
		lyricId: segment.describe('Id of the match, from lyrics.search'),
	}),
	'items.listSegments': z.strictObject({
		itemId: guid.describe('Id of the item'),
		includeSegmentTypes: z
			.array(
				z.enum(['Unknown', 'Commercial', 'Preview', 'Recap', 'Outro', 'Intro']),
			)
			.min(1)
			.optional()
			.describe('Optional filter of requested segment types.'),
	}),
	'movies.listRecommendations': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		categoryLimit: z.number().int().optional().describe('Most groups'),
		itemLimit: z.number().int().optional().describe('Most movies in a group'),
	}),
	'people.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		isFavorite: z
			.boolean()
			.optional()
			.describe('true gives favorites. It needs userId'),
		personTypes: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only these kinds of people, such as Actor or Director'),
		appearsInItemId: guid.optional().describe('Only people in this item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'playlists.create': z.strictObject({
		Name: z.string().min(1).describe('Name'),
		UserId: guid.describe('User it belongs to, from users.list'),
		Ids: z
			.array(guid)
			.min(1)
			.max(100)
			.optional()
			.describe('Items to put on it, in order'),
	}),
	'playlists.listItems': z.strictObject({
		playlistId: guid.describe('Id of the playlist'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
	}),
	'playlists.addItems': z.strictObject({
		playlistId: guid.describe('Id of the playlist'),
		ids: z.array(guid).min(1).describe('Items to add'),
		position: z
			.number()
			.int()
			.optional()
			.describe('Place on the playlist, from 0. Left out, at the end'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'playlists.removeItems': z.strictObject({
		playlistId: guid.describe('Id of the playlist'),
		entryIds: z
			.array(guid)
			.min(1)
			.max(100)
			.describe(
				'PlaylistItemId of each one to take off, from playlists.listItems',
			),
		userId: guid.describe(
			'User who sees the playlist, from users.list. The playlist is read as that user first',
		),
	}),
	'items.markPlayed': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe('User it counts for, from users.list'),
		datePlayed: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it was watched. Left out, now'),
	}),
	'items.markUnplayed': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'plugins.list': z.strictObject({}),
	'images.searchRemote': z.strictObject({
		itemId: guid.describe('Id of the item'),
		type: z
			.enum([
				'Primary',
				'Art',
				'Backdrop',
				'Banner',
				'Logo',
				'Thumb',
				'Disc',
				'Box',
				'Screenshot',
				'Menu',
				'Chapter',
				'BoxRear',
				'Profile',
			])
			.optional()
			.describe('Only this kind of picture'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		providerName: z
			.string()
			.min(1)
			.optional()
			.describe('Only from this source'),
		includeAllLanguages: z
			.boolean()
			.optional()
			.describe('true also gives pictures in other languages'),
	}),
	'images.setRemote': z.strictObject({
		itemId: guid.describe('Id of the item'),
		type: z
			.enum([
				'Primary',
				'Art',
				'Backdrop',
				'Banner',
				'Logo',
				'Thumb',
				'Disc',
				'Box',
				'Screenshot',
				'Menu',
				'Chapter',
				'BoxRear',
				'Profile',
			])
			.describe('Kind of picture. Primary is the poster or cover'),
		imageUrl: z
			.url({ protocol: /^https$/ })
			.describe('Address of the picture, from images.searchRemote'),
	}),
	'tasks.list': z.strictObject({
		isHidden: z.boolean().optional().describe('true gives only hidden tasks'),
		isEnabled: z
			.boolean()
			.optional()
			.describe('true gives only tasks that are on'),
	}),
	'tasks.start': z.strictObject({
		taskId: segment.describe('Id of the task, from tasks.list'),
	}),
	'tasks.stop': z.strictObject({
		taskId: segment.describe('Id of the task, from tasks.list'),
	}),
	'items.quickSearch': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		searchTerm: z.string().min(1).describe('Words to look for in the name'),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
	}),
	'sessions.list': z.strictObject({
		activeWithinSeconds: z
			.number()
			.int()
			.optional()
			.describe('Only players that were active in this many seconds'),
	}),
	'sessions.sendCommand': z.strictObject({
		sessionId: segment.describe('Id of the player, from sessions.list'),
		command: z
			.enum([
				'VolumeUp',
				'VolumeDown',
				'Mute',
				'Unmute',
				'ToggleMute',
				'GoHome',
				'GoToSettings',
				'GoToSearch',
				'Back',
				'Select',
				'MoveUp',
				'MoveDown',
				'MoveLeft',
				'MoveRight',
			])
			.describe('What the player should do'),
	}),
	'sessions.sendMessage': z.strictObject({
		sessionId: segment.describe('Id of the player, from sessions.list'),
		Text: z.string().min(1).describe('Message to show'),
		Header: z.string().min(1).optional().describe('Title above it'),
		TimeoutMs: z
			.number()
			.int()
			.min(1000)
			.optional()
			.describe(
				'How long it stays, in milliseconds. Left out, until they close it',
			),
	}),
	'sessions.play': z.strictObject({
		sessionId: segment.describe('Id of the player, from sessions.list'),
		playCommand: z
			.enum([
				'PlayNow',
				'PlayNext',
				'PlayLast',
				'PlayInstantMix',
				'PlayShuffle',
			])
			.describe(
				'PlayNow starts at once, PlayNext and PlayLast add to the queue',
			),
		itemIds: z.array(guid).min(1).max(100).describe('What to play, in order'),
		startPositionTicks: z
			.number()
			.int()
			.optional()
			.describe('Where to start, in ticks'),
		audioStreamIndex: z.number().int().optional().describe('Which sound track'),
		subtitleStreamIndex: z
			.number()
			.int()
			.optional()
			.describe('Which subtitles'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Which of the items to start with, from 0'),
	}),
	'sessions.control': z
		.strictObject({
			sessionId: segment.describe('Id of the player, from sessions.list'),
			command: z
				.enum([
					'Pause',
					'Unpause',
					'PlayPause',
					'Stop',
					'NextTrack',
					'PreviousTrack',
					'Seek',
					'Rewind',
					'FastForward',
				])
				.describe('What the player should do'),
			seekPositionTicks: z
				.number()
				.int()
				.optional()
				.describe('Where to jump to with Seek, in ticks'),
		})
		.refine(
			({ command, seekPositionTicks }) =>
				(command === 'Seek') === (seekPositionTicks !== undefined),
			'Give seekPositionTicks for Seek, and only then',
		),
	'studios.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'subtitles.search': z.strictObject({
		itemId: guid.describe('Id of the item'),
		language: z
			.string()
			.regex(/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i)
			.describe('Language code of three letters, such as eng'),
		isPerfectMatch: z
			.boolean()
			.optional()
			.describe('true gives only subtitles made for exactly this file'),
	}),
	'subtitles.download': z.strictObject({
		itemId: guid.describe('Id of the item'),
		subtitleId: segment.describe('Id of the match, from subtitles.search'),
	}),
	'subtitles.upload': z.strictObject({
		itemId: guid.describe('Id of the item'),
		Language: z
			.string()
			.regex(/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/i)
			.describe('Language code, such as eng'),
		Format: z
			.enum(['srt', 'vtt', 'ass', 'ssa', 'sub'])
			.describe('Format of the text'),
		content: z.string().min(1).describe('The subtitles as text'),
		IsForced: z
			.boolean()
			.optional()
			.describe('true for subtitles that show only foreign speech'),
		IsHearingImpaired: z
			.boolean()
			.optional()
			.describe('true for subtitles that also describe sounds'),
	}),
	'subtitles.delete': z.strictObject({
		itemId: guid.describe('Id of the item'),
		index: z
			.number()
			.int()
			.min(0)
			.describe(
				'Index of the subtitle in the MediaStreams of the item, from items.get',
			),
	}),
	'subtitles.get': z.strictObject({
		routeItemId: guid.describe('Id of the video'),
		routeMediaSourceId: guid.describe(
			'Id of the MediaSource of the video, from items.get. Mostly the id of the video without dashes',
		),
		routeIndex: z
			.number()
			.int()
			.min(0)
			.describe(
				'Index of the subtitle in the MediaStreams of the item, from items.get',
			),
		routeFormat: z
			.enum(['srt', 'vtt', 'ass', 'ssa', 'json'])
			.describe('Format to give them in'),
	}),
	'items.suggest': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		mediaType: z
			.array(z.enum(['Unknown', 'Video', 'Audio', 'Photo', 'Book']))
			.min(1)
			.optional()
			.describe('Only Video, Audio, Photo or Book'),
		type: z
			.array(
				z.enum([
					'AggregateFolder',
					'Audio',
					'AudioBook',
					'BasePluginFolder',
					'Book',
					'BoxSet',
					'Channel',
					'ChannelFolderItem',
					'CollectionFolder',
					'Episode',
					'Folder',
					'Genre',
					'ManualPlaylistsFolder',
					'Movie',
					'LiveTvChannel',
					'LiveTvProgram',
					'MusicAlbum',
					'MusicArtist',
					'MusicGenre',
					'MusicVideo',
					'Person',
					'Photo',
					'PhotoAlbum',
					'Playlist',
					'PlaylistsFolder',
					'Program',
					'Recording',
					'Season',
					'Series',
					'Studio',
					'Trailer',
					'TvChannel',
					'TvProgram',
					'UserRootFolder',
					'UserView',
					'Video',
					'Year',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
	}),
	'server.getInfo': z.strictObject({}),
	'server.getStorage': z.strictObject({}),
	'server.listLogs': z.strictObject({}),
	'server.getLog': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Name of the log file, from server.listLogs'),
	}),
	'server.restart': z.strictObject({}),
	'shows.listEpisodes': z.strictObject({
		seriesId: guid.describe('Id of the show'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		season: z.number().int().optional().describe('Number of the season'),
		seasonId: guid.optional().describe('Only this season, by its id'),
		isMissing: z
			.boolean()
			.optional()
			.describe('true gives episodes that are not on the server'),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
	}),
	'shows.listSeasons': z.strictObject({
		seriesId: guid.describe('Id of the show'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		isSpecialSeason: z
			.boolean()
			.optional()
			.describe('true gives only the season of specials'),
		isMissing: z
			.boolean()
			.optional()
			.describe('true gives episodes that are not on the server'),
	}),
	'shows.listNextUp': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		seriesId: guid.optional().describe('Only this show'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		enableRewatching: z
			.boolean()
			.optional()
			.describe('true also gives shows people watch again'),
	}),
	'shows.listUpcoming': z.strictObject({
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
	}),
	'users.list': z.strictObject({
		isHidden: z
			.boolean()
			.optional()
			.describe('true gives only hidden users, false only the others'),
		isDisabled: z
			.boolean()
			.optional()
			.describe('Filter by IsDisabled=true or false.'),
	}),
	'users.get': z.strictObject({
		userId: guid.describe('Id of the user, from users.list'),
	}),
	'users.delete': z.strictObject({
		userId: guid.describe('Id of the user, from users.list'),
	}),
	'users.setAccess': z
		.strictObject({
			userId: guid.describe('Id of the user, from users.list'),
			IsDisabled: z
				.boolean()
				.optional()
				.describe('true signs the person out everywhere and blocks them'),
			IsHidden: z
				.boolean()
				.optional()
				.describe('true hides the name on the sign-in page'),
			EnableAllFolders: z
				.boolean()
				.optional()
				.describe('true shows every library. false shows only EnabledFolders'),
			EnabledFolders: z
				.array(guid)
				.min(0)
				.optional()
				.describe(
					'All libraries they may see, by ItemId from libraries.list. They replace the ones set before. They count only when EnableAllFolders is false, and an empty list shows none',
				),
			MaxParentalRating: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Highest age rating they may see, as the score Jellyfin gives it. In the US: G and TV-G 0, TV-Y7 7, PG and TV-PG 10, PG-13 13, TV-14 14, R and TV-MA 17. null removes the limit. Items without a rating stay visible, see BlockUnratedItems',
				),
			BlockUnratedItems: z
				.array(
					z.enum([
						'Movie',
						'Trailer',
						'Series',
						'Music',
						'Book',
						'LiveTvChannel',
						'LiveTvProgram',
						'ChannelContent',
						'Other',
					]),
				)
				.min(0)
				.optional()
				.describe(
					'Kinds of item that are hidden from them when they have no age rating or one the server does not know. They replace the ones set before',
				),
			BlockedTags: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe(
					'Items with one of these tags are hidden from them. They replace the ones set before',
				),
			EnableContentDeletion: z
				.boolean()
				.optional()
				.describe('true lets them delete media files from any library'),
			EnableContentDownloading: z
				.boolean()
				.optional()
				.describe('true lets them download files'),
			EnableRemoteAccess: z
				.boolean()
				.optional()
				.describe('false lets them in only from the local network'),
			EnableMediaPlayback: z
				.boolean()
				.optional()
				.describe('false stops them from playing anything'),
			EnableVideoPlaybackTranscoding: z
				.boolean()
				.optional()
				.describe('false stops converting video for them'),
			EnableLiveTvAccess: z
				.boolean()
				.optional()
				.describe('true lets them watch live TV'),
			EnableLiveTvManagement: z
				.boolean()
				.optional()
				.describe('true lets them record TV'),
			EnableSubtitleManagement: z
				.boolean()
				.optional()
				.describe('true lets them change subtitles'),
			EnableLyricManagement: z
				.boolean()
				.optional()
				.describe(
					'true lets them change lyrics. The server does not tell if it is on, and each change of rights turns it off unless this is true',
				),
			EnableCollectionManagement: z
				.boolean()
				.optional()
				.describe('true lets them change collections'),
			EnableRemoteControlOfOtherUsers: z
				.boolean()
				.optional()
				.describe('true lets them control the players of others'),
			MaxActiveSessions: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Most players at the same time. 0 is no limit'),
		})
		.refine(
			({ userId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'users.create': z.strictObject({
		Name: z.string().min(1).describe('Name to sign in with'),
		Password: z
			.string()
			.min(8)
			.describe(
				'Password. Without one anybody could sign in, so it is required',
			),
		IsDisabled: z
			.boolean()
			.optional()
			.describe('true signs the person out everywhere and blocks them'),
		IsHidden: z
			.boolean()
			.optional()
			.describe('true hides the name on the sign-in page'),
		EnableAllFolders: z
			.boolean()
			.optional()
			.describe('true shows every library. false shows only EnabledFolders'),
		EnabledFolders: z
			.array(guid)
			.min(0)
			.optional()
			.describe(
				'All libraries they may see, by ItemId from libraries.list. They replace the ones set before. They count only when EnableAllFolders is false, and an empty list shows none',
			),
		MaxParentalRating: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Highest age rating they may see, as the score Jellyfin gives it. In the US: G and TV-G 0, TV-Y7 7, PG and TV-PG 10, PG-13 13, TV-14 14, R and TV-MA 17. null removes the limit. Items without a rating stay visible, see BlockUnratedItems',
			),
		BlockUnratedItems: z
			.array(
				z.enum([
					'Movie',
					'Trailer',
					'Series',
					'Music',
					'Book',
					'LiveTvChannel',
					'LiveTvProgram',
					'ChannelContent',
					'Other',
				]),
			)
			.min(0)
			.optional()
			.describe(
				'Kinds of item that are hidden from them when they have no age rating or one the server does not know. They replace the ones set before',
			),
		BlockedTags: z
			.array(z.string().min(1))
			.min(0)
			.optional()
			.describe(
				'Items with one of these tags are hidden from them. They replace the ones set before',
			),
		EnableContentDeletion: z
			.boolean()
			.optional()
			.describe('true lets them delete media files from any library'),
		EnableContentDownloading: z
			.boolean()
			.optional()
			.describe('true lets them download files'),
		EnableRemoteAccess: z
			.boolean()
			.optional()
			.describe('false lets them in only from the local network'),
		EnableMediaPlayback: z
			.boolean()
			.optional()
			.describe('false stops them from playing anything'),
		EnableVideoPlaybackTranscoding: z
			.boolean()
			.optional()
			.describe('false stops converting video for them'),
		EnableLiveTvAccess: z
			.boolean()
			.optional()
			.describe('true lets them watch live TV'),
		EnableLiveTvManagement: z
			.boolean()
			.optional()
			.describe('true lets them record TV'),
		EnableSubtitleManagement: z
			.boolean()
			.optional()
			.describe('true lets them change subtitles'),
		EnableLyricManagement: z
			.boolean()
			.optional()
			.describe(
				'true lets them change lyrics. The server does not tell if it is on, and each change of rights turns it off unless this is true',
			),
		EnableCollectionManagement: z
			.boolean()
			.optional()
			.describe('true lets them change collections'),
		EnableRemoteControlOfOtherUsers: z
			.boolean()
			.optional()
			.describe('true lets them control the players of others'),
		MaxActiveSessions: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Most players at the same time. 0 is no limit'),
	}),
	'users.setPassword': z.strictObject({
		userId: guid.describe('User who gets the new password, from users.list'),
		NewPw: z.string().min(8).describe('The new password'),
	}),
	'items.listSpecialFeatures': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
	'items.listLatest': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		fields: z
			.array(
				z.enum([
					'Overview',
					'Genres',
					'People',
					'Tags',
					'ProviderIds',
					'Path',
					'MediaSources',
					'MediaStreams',
					'DateCreated',
					'ChildCount',
					'RecursiveItemCount',
					'Studios',
					'Taglines',
					'OriginalTitle',
					'SortName',
					'ParentId',
					'ProductionLocations',
					'CustomRating',
					'CumulativeRunTimeTicks',
					'DateLastMediaAdded',
					'ExternalUrls',
					'Settings',
					'Etag',
					'CanDelete',
					'ItemCounts',
					'MediaSourceCount',
				]),
			)
			.min(1)
			.optional()
			.describe('More to give with each item than its name, type and dates'),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		isPlayed: z
			.boolean()
			.optional()
			.describe(
				'true gives watched items, false what is not watched. It needs userId',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		groupItems: z
			.boolean()
			.optional()
			.describe(
				'false gives single episodes and songs. Left out, they are grouped into shows and albums',
			),
	}),
	'items.addFavorite': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'items.removeFavorite': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'items.setLike': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
		likes: z.boolean().describe('true for like, false for dislike'),
	}),
	'items.clearLike': z.strictObject({
		itemId: guid.describe('Id of the item'),
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'libraries.listForUser': z.strictObject({
		userId: guid.describe(
			'User to look with, from users.list. Their rights and watched items count',
		),
	}),
	'videos.splitVersions': z.strictObject({
		itemId: guid.describe('Id of the item'),
	}),
	'videos.mergeVersions': z.strictObject({
		ids: z.array(guid).min(2).max(20).describe('The videos, at least two'),
	}),
	'years.list': z.strictObject({
		startIndex: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Number of items to skip, for the next page'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Most items to give back'),
		sortOrder: z
			.array(z.enum(['Ascending', 'Descending']))
			.min(1)
			.optional()
			.describe('Ascending or Descending'),
		parentId: guid
			.optional()
			.describe(
				'Only what is in this library, folder, series, album or collection, by its id',
			),
		includeItemTypes: z
			.array(
				z.enum([
					'Movie',
					'Series',
					'Season',
					'Episode',
					'Audio',
					'MusicAlbum',
					'MusicArtist',
					'MusicVideo',
					'BoxSet',
					'Playlist',
					'Book',
					'AudioBook',
					'Photo',
					'PhotoAlbum',
					'Trailer',
					'Video',
					'Folder',
					'Person',
					'Recording',
					'LiveTvChannel',
					'LiveTvProgram',
				]),
			)
			.min(1)
			.optional()
			.describe('Only these kinds of item'),
		userId: guid
			.optional()
			.describe(
				'User to look with, from users.list. Their rights and watched items count',
			),
	}),
};

export const jellyfinEndpointOutputSchemas = {
	'activity.list': z.looseObject({
		Items: z.array(activityLogEntryReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'artists.list': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'collections.create': z.looseObject({ Id: id }),
	'collections.addItems': z.null(),
	'collections.removeItems': z.null(),
	'devices.list': z.looseObject({
		Items: z.array(deviceInfoReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'devices.delete': z.null(),
	'items.getFilters': queryFiltersReply,
	'genres.list': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'images.list': z.array(imageInfoReply),
	'images.get': FileOutputSchema,
	'images.upload': z.null(),
	'images.delete': z.null(),
	'items.listInstantMix': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'metadata.identify': z.null(),
	'metadata.searchMovies': z.array(remoteSearchResultReply),
	'metadata.searchShows': z.array(remoteSearchResultReply),
	'metadata.refresh': z.null(),
	'metadata.replace': z.null(),
	'items.search': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'items.getUserData': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.setUserData': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.listResumable': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'items.get': baseItemReply,
	'metadata.update': z.null(),
	'metadata.setRatingAndTags': z.null(),
	'items.delete': z.null(),
	'items.listAncestors': z.array(baseItemReply),
	'items.listCollections': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'items.download': FileOutputSchema,
	'items.listSimilar': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'items.count': itemCountsReply,
	'libraries.scan': z.null(),
	'libraries.list': z.array(virtualFolderInfoReply),
	'libraries.create': z.null(),
	'libraries.delete': z.null(),
	'libraries.rename': z.null(),
	'libraries.addPath': z.null(),
	'libraries.removePath': z.null(),
	'liveTv.listChannels': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.getGuideInfo': guideInfoReply,
	'liveTv.getInfo': liveTvInfoReply,
	'liveTv.listPrograms': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.getProgram': baseItemReply,
	'liveTv.listRecommended': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.listRecordings': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.listSeriesTimers': z.looseObject({
		Items: z.array(seriesTimerInfoReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.recordSeries': z.null(),
	'liveTv.updateSeriesTimer': z.null(),
	'liveTv.cancelSeriesTimer': z.null(),
	'liveTv.listTimers': z.looseObject({
		Items: z.array(timerInfoReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'liveTv.recordProgram': z.null(),
	'liveTv.getTimer': timerInfoReply,
	'liveTv.updateTimer': z.null(),
	'liveTv.cancelTimer': z.null(),
	'lyrics.get': lyricReply,
	'lyrics.delete': z.null(),
	'lyrics.search': z.array(remoteLyricInfoReply),
	'lyrics.download': z.looseObject({
		Metadata: lyricMetadataReply.nullish(),
		Lyrics: z.array(lyricLineReply),
	}),
	'items.listSegments': z.looseObject({
		Items: z.array(mediaSegmentReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'movies.listRecommendations': z.array(recommendationReply),
	'people.list': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'playlists.create': z.looseObject({ Id: id }),
	'playlists.listItems': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'playlists.addItems': z.null(),
	'playlists.removeItems': z.null(),
	'items.markPlayed': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.markUnplayed': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'plugins.list': z.array(pluginInfoReply),
	'images.searchRemote': z.looseObject({
		Images: z.array(remoteImageInfoReply).nullable(),
		TotalRecordCount: count.nullish(),
		Providers: z.array(text).nullish(),
	}),
	'images.setRemote': z.null(),
	'tasks.list': z.array(taskInfoReply),
	'tasks.start': z.looseObject({ changed: flag }),
	'tasks.stop': z.looseObject({ changed: flag }),
	'items.quickSearch': z.looseObject({
		SearchHints: z.array(searchHintReply),
		TotalRecordCount: count.nullish(),
	}),
	'sessions.list': z.array(sessionInfoReply),
	'sessions.sendCommand': z.null(),
	'sessions.sendMessage': z.null(),
	'sessions.play': z.null(),
	'sessions.control': z.null(),
	'studios.list': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'subtitles.search': z.array(remoteSubtitleInfoReply),
	'subtitles.download': z.null(),
	'subtitles.upload': z.null(),
	'subtitles.delete': z.null(),
	'subtitles.get': text,
	'items.suggest': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'server.getInfo': z.looseObject({
		LocalAddress: text.nullish(),
		ServerName: text.nullish(),
		Version: text.nullable(),
		OperatingSystem: text.nullish(),
		Id: id.nullish(),
		StartupWizardCompleted: flag.nullish(),
		HasPendingRestart: flag.nullish(),
		IsShuttingDown: flag.nullish(),
		CanSelfRestart: flag.nullish(),
		HasUpdateAvailable: flag.nullish(),
	}),
	'server.getStorage': z.looseObject({
		ProgramDataFolder: folderStorageReply.nullish(),
		WebFolder: folderStorageReply.nullish(),
		ImageCacheFolder: folderStorageReply.nullish(),
		CacheFolder: folderStorageReply.nullish(),
		LogFolder: folderStorageReply.nullish(),
		InternalMetadataFolder: folderStorageReply.nullish(),
		TranscodingTempFolder: folderStorageReply.nullish(),
		Libraries: z.array(libraryStorageReply),
	}),
	'server.listLogs': z.array(logFileReply),
	'server.getLog': text,
	'server.restart': z.null(),
	'shows.listEpisodes': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'shows.listSeasons': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'shows.listNextUp': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'shows.listUpcoming': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'users.list': z.array(userReply),
	'users.get': userReply,
	'users.delete': z.null(),
	'users.setAccess': z.null(),
	'users.create': z.looseObject({
		Name: text.nullable(),
		Id: id,
		HasPassword: flag.nullish(),
		LastLoginDate: text.nullish(),
		LastActivityDate: text.nullish(),
		Policy: userPolicyReply.nullable(),
	}),
	'users.setPassword': z.null(),
	'items.listSpecialFeatures': z.array(baseItemReply),
	'items.listLatest': z.array(baseItemReply),
	'items.addFavorite': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.removeFavorite': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.setLike': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'items.clearLike': z.looseObject({
		Rating: count.nullish(),
		PlayedPercentage: count.nullish(),
		UnplayedItemCount: count.nullish(),
		PlaybackPositionTicks: count.nullish(),
		PlayCount: count.nullish(),
		IsFavorite: flag.nullish(),
		Likes: flag.nullish(),
		LastPlayedDate: text.nullish(),
		Played: flag.nullish(),
		Key: text.nullish(),
		ItemId: id,
	}),
	'libraries.listForUser': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
	'videos.splitVersions': z.null(),
	'videos.mergeVersions': z.null(),
	'years.list': z.looseObject({
		Items: z.array(baseItemReply),
		TotalRecordCount: count.nullish(),
		StartIndex: count.nullish(),
	}),
};
